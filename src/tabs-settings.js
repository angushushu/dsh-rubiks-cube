/**
 * CMLL trainer — "设置" tab.
 */

function downloadTextFile(text, filename, mime) {
  try {
    const blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return true;
  } catch (e) {
    return false;
  }
}

function customIssueText(err, t) {
  const code = err && err.code ? err.code : 'unknown';
  const key = 'custom.err.' + code;
  let msg = t(key);
  if (!msg || msg === key) msg = (err && (err.message || err.detail)) || code;
  ['token', 'max', 'other', 'name', 'index', 'tokenIndex', 'detail'].forEach((field) => {
    if (err && err[field] != null) msg = msg.split(`{${field}}`).join(String(err[field]));
  });
  let where = '';
  if (err && err.line) where = t('custom.linePrefix').replace('{n}', String(err.line));
  else if (err && err.index) where = t('custom.itemPrefix').replace('{n}', String(err.index));
  return (where ? `${where} · ` : '') + msg;
}

function CustomImportModal(props) {
  const { store, setStore, t, pushToast, onClose } = props;
  const fileRef = React.useRef(null);
  const [nameInput, setNameInput] = React.useState('');
  const [text, setText] = React.useState('');
  const [fileName, setFileName] = React.useState('');
  // When a list carrying its own name is pasted, surface that name in the field
  // (only while the field is empty; typing a custom name still overrides it).
  React.useEffect(() => {
    if (nameInput.trim()) return;
    const probe = CMLLCore.parseCustomAlgList(text, { fileName });
    if (probe.name) setNameInput(probe.name);
  }, [text, fileName]);
  const hasText = text.trim().length > 0;
  const parsed = React.useMemo(
    () => (hasText ? CMLLCore.parseCustomAlgList(text, { name: nameInput.trim(), fileName }) : null),
    [hasText, text, nameInput, fileName],
  );
  const customSets = store.customSets || [];
  const existing = parsed && parsed.name
    ? customSets.find((set) => set.name.trim().toLowerCase() === parsed.name.trim().toLowerCase() || (parsed.id && set.id === parsed.id)) || null
    : null;

  const chooseFile = () => {
    if (fileRef.current) fileRef.current.click();
  };

  const onFile = (event) => {
    const file = event.target.files && event.target.files[0];
    event.target.value = '';
    if (!file) return;
    let reader;
    try {
      reader = new FileReader();
    } catch (e) {
      if (pushToast) pushToast(t('custom.fileReadFailed'), 'bad');
      return;
    }
    reader.onload = () => {
      const content = String(reader.result || '');
      setText(content);
      setFileName(file.name || '');
      if (!nameInput.trim()) {
        const probe = CMLLCore.parseCustomAlgList(content, { fileName: file.name || '' });
        if (probe.name) setNameInput(probe.name);
      }
    };
    reader.onerror = () => {
      if (pushToast) pushToast(t('custom.fileReadFailed'), 'bad');
    };
    reader.readAsText(file);
  };

  const downloadTemplate = () => {
    if (!downloadTextFile(CMLLCore.customAlgTemplate(), 'alg-list-template.txt')) {
      if (pushToast) pushToast(t('custom.templateFailed'), 'bad');
    }
  };

  const doImport = () => {
    if (!parsed || !parsed.ok) return;
    const result = CMLLCore.importCustomSet(store, {
      id: parsed.id,
      name: parsed.name,
      description: parsed.description,
      cases: parsed.cases,
    });
    if (!result.ok) {
      if (pushToast) pushToast(`${t('custom.importFailedToast')} ${customIssueText(result.error, t)}`, 'bad');
      return;
    }
    setStore(result.store);
    if (pushToast) {
      const key = result.replaced ? 'custom.replacedToast' : 'custom.importedToast';
      pushToast(t(key).replace('{name}', result.set.name).replace('{n}', String(result.total)), 'good', 'upload');
    }
    onClose();
  };

  const preview = parsed ? h('div', { className: 'cmll-import-preview' },
    h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
      h('span', { className: 'cmll-badge-soft ' + (parsed.ok ? 'good' : 'bad') },
        parsed.ok ? t('custom.previewReady').replace('{n}', String(parsed.validCount)) : t('custom.previewBlocked')),
      h('span', { className: 'cmll-badge-soft' }, `${parsed.format.toUpperCase()} · ${parsed.validCount}/${parsed.validCount + parsed.invalidCount} ${t('custom.validUnit')}`),
      parsed.name ? h('span', { className: 'cmll-badge-soft' }, parsed.name) : null,
      parsed.groups.slice(0, 4).map((group) => h('span', { key: group, className: 'cmll-badge-soft' }, group)),
      existing ? h('span', { className: 'cmll-badge-soft warn' }, t('custom.willReplace').replace('{name}', existing.name)) : null),
    parsed.description ? h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 6 } }, parsed.description) : null,
    parsed.errors.length
      ? h('div', { className: 'cmll-import-issues bad' },
        parsed.errors.slice(0, 8).map((err, index) => h('div', { key: index }, customIssueText(err, t))),
        parsed.errors.length > 8 ? h('div', { className: 'cmll-tiny cmll-muted' }, t('custom.moreIssues').replace('{n}', String(parsed.errors.length - 8))) : null)
      : null,
    parsed.warnings.length
      ? h('div', { className: 'cmll-import-issues warn' },
        parsed.warnings.slice(0, 4).map((err, index) => h('div', { key: index }, customIssueText(err, t))),
        parsed.warnings.length > 4 ? h('div', { className: 'cmll-tiny cmll-muted' }, t('custom.moreIssues').replace('{n}', String(parsed.warnings.length - 4))) : null)
      : null,
    parsed.cases.length
      ? h('div', { className: 'cmll-import-sample' },
        parsed.cases.slice(0, 4).map((item, index) => h('div', { key: index, className: 'cmll-import-row' },
          h('span', { className: 'cmll-import-name' }, item.name),
          h('code', null, item.alg),
          item.group ? h('span', { className: 'cmll-badge-soft' }, item.group) : null)),
        parsed.cases.length > 4
          ? h('div', { className: 'cmll-tiny cmll-muted' }, t('custom.moreCases').replace('{n}', String(parsed.cases.length - 4)))
          : null)
      : null) : null;

  const importLabel = parsed && parsed.ok
    ? t(existing ? 'custom.replaceBtn' : 'custom.importBtn').replace('{n}', String(parsed.validCount))
    : t('custom.importBtn').replace('{n}', '0');

  return h(Modal, { onClose, className: 'wide' },
    h('div', { className: 'cmll-row', style: { alignItems: 'flex-start', gap: 12 } },
      h('div', { className: 'cmll-grow' },
        h('div', { className: 'cmll-kicker' }, t('custom.modalKicker')),
        h('h3', { className: 'cmll-h2' }, t('custom.modalTitle')),
        h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 4 } }, t('custom.modalDesc'))),
      h(Btn, { variant: 'icon', icon: 'close', onClick: onClose, 'aria-label': t('common.close') })),
    h('div', { className: 'cmll-import-body' },
      h('div', { className: 'cmll-field' },
        h('label', null, t('custom.nameLabel')),
        h('input', {
          className: 'cmll-input',
          value: nameInput,
          placeholder: t('custom.namePlaceholder'),
          onChange: (e) => setNameInput(e.target.value),
        })),
      h('div', { className: 'cmll-field' },
        h('label', null, t('custom.fileLabel')),
        h('div', { className: 'cmll-import-upload-row' },
          h('input', {
            ref: fileRef,
            type: 'file',
            accept: '.json,.txt,.csv,.tsv,application/json,text/plain,text/csv',
            style: { display: 'none' },
            onChange: onFile,
          }),
          h(Btn, { variant: 'soft', icon: 'upload', onClick: chooseFile }, t('custom.chooseFile')),
          h(Btn, { variant: 'ghost', icon: 'download', onClick: downloadTemplate }, t('custom.templateBtn')),
          fileName ? h('span', { className: 'cmll-tiny cmll-muted', title: fileName, style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 220 } }, fileName) : null)),
      h('div', { className: 'cmll-field' },
        h('label', null, t('custom.textLabel')),
        h('textarea', {
          className: 'cmll-textarea',
          rows: 8,
          spellCheck: false,
          value: text,
          placeholder: t('custom.placeholder'),
          onChange: (e) => { setText(e.target.value); setFileName(''); },
        })),
      preview || h('div', { className: 'cmll-import-empty' }, t('custom.emptyHint')),
      h('div', { className: 'cmll-import-footer' },
        h('span', { className: 'cmll-tiny cmll-muted' }, t('custom.keepLocalHint')),
        h('div', { className: 'cmll-row', style: { gap: 8 } },
          h(Btn, { variant: 'ghost', onClick: onClose }, t('common.cancel')),
          h(Btn, { variant: 'primary', icon: 'upload', disabled: !(parsed && parsed.ok), onClick: doImport }, importLabel)))));
}

function SettingsTab(props) {
  const { store, setStore, cases, t, onExport, onImportFile, onReset, algsetVersion, storageBytes, pushToast } = props;
  const settings = store.settings;
  const fileRef = React.useRef(null);
  const [confirm, setConfirm] = React.useState(null);
  const [customImportOpen, setCustomImportOpen] = React.useState(false);
  const [customDelete, setCustomDelete] = React.useState(null);
  const patch = (patchObj) => setStore((prev) => Object.assign({}, prev, {
    settings: Object.assign({}, prev.settings, patchObj),
  }));

  const toggleGroup = (key) => {
    const has = settings.groups.indexOf(key) >= 0;
    const next = has ? settings.groups.filter((g) => g !== key) : settings.groups.concat(key);
    patch({ groups: next });
  };

  const customSets = store.customSets || [];
  const customSummaries = CMLLCore.customSetSummaries(store);
  const exportCustomSet = (setObj) => {
    const ok = downloadTextFile(
      CMLLCore.exportCustomSetJson(setObj),
      `${String(setObj.name || 'algset').replace(/[\\/:*?"<>|]+/g, '-')}.json`,
      'application/json;charset=utf-8',
    );
    if (pushToast) pushToast(ok ? t('custom.exportedToast').replace('{name}', setObj.name) : t('toast.exportFailed'), ok ? 'good' : 'bad', 'download');
  };

  const previewCase = cases.find((c) => c.id === 'CMLL-S1') || cases[0];
  const palette = CMLLCore.paletteFromSettings(settings);
  const colorName = (id) => t('color.' + id);
  const validPair = (top, front) => top !== front && CMLLCore.OPPOSITE_COLOR[top] !== front;
  const chooseTop = (color) => {
    let front = settings.frontColor;
    if (!validPair(color, front)) front = CMLLCore.COLOR_IDS.find((candidate) => validPair(color, candidate)) || 'blue';
    patch({ palette: 'custom', topColor: color, frontColor: front });
  };
  const chooseFront = (color) => {
    if (!validPair(settings.topColor, color)) return;
    patch({ palette: 'custom', frontColor: color });
  };
  const chooseScheme = (value) => {
    if (value === 'custom') {
      patch({ palette: 'custom' });
      return;
    }
    const preset = CMLLCore.PRESET_COLORS[value] || CMLLCore.PRESET_COLORS.anki;
    patch({ palette: value, topColor: preset.top, frontColor: preset.front });
  };
  const colorIdOf = (hex) => CMLLCore.COLOR_IDS.find((id) => CMLLCore.COLOR_HEX[id].toLowerCase() === String(hex).toLowerCase());
  const mappingText = ['U', 'F', 'R', 'B', 'L', 'D']
    .map((face) => `${face} ${colorName(colorIdOf(palette[face]) || 'white')}`)
    .join(' · ');

  const row = (label, desc, control) => h('div', { className: 'cmll-set-row' },
    h('div', { className: 'cmll-set-copy' },
      h('b', null, label),
      h('span', null, desc)),
    control);

  const swatches = (kind, selected, onPick) => h('div', { className: 'cmll-swatches' },
    CMLLCore.COLOR_IDS.map((color) => h('button', {
      key: `${kind}-${color}`,
      type: 'button',
      className: 'cmll-swatch' + (selected === color ? ' on' : '') + (kind === 'front' && !validPair(settings.topColor, color) ? ' disabled' : ''),
      onClick: () => onPick(color),
      title: colorName(color),
    }, h('i', { style: { background: CMLLCore.COLOR_HEX[color] } }), h('span', null, colorName(color)))));

  const groupButtons = CMLLCore.GROUPS.map((group) => h('button', {
    key: group.key,
    type: 'button',
    className: 'cmll-group-toggle' + (settings.groups.indexOf(group.key) >= 0 ? ' on' : ''),
    onClick: () => toggleGroup(group.key),
    title: t('group.' + group.key + '.hint'),
  }, group.key));

  const maxActiveValue = String(settings.maxActiveLearn != null ? settings.maxActiveLearn : 4);

  return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },

    h('section', { className: 'cmll-card' },
      h('div', { className: 'cmll-row' },
        h('div', { className: 'cmll-grow' },
          h('div', { className: 'cmll-kicker' }, t('settings.groupsKicker')),
          h('h3', { className: 'cmll-h2' }, t('settings.groupsTitle'))),
        h('span', { className: 'cmll-small cmll-muted' }, `${settings.groups.length}/8`)),
      h('div', { className: 'cmll-group-grid', style: { marginTop: 10 } }, groupButtons),
      h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 8 } }, t('settings.groupsHint'))),

    h('section', { className: 'cmll-card' },
      h('h3', { className: 'cmll-h2', style: { marginBottom: 4 } }, t('settings.drillTitle')),
      h('div', { className: 'cmll-set-row' },
        h('div', { className: 'cmll-set-copy' },
          h('b', null, t('settings.learnPace')),
          h('span', null, t('settings.learnPaceDesc'))),
        h(Seg, {
          value: maxActiveValue,
          onChange: (v) => patch({ maxActiveLearn: Number(v) }),
          options: [
            { value: '0', label: t('settings.pacePause') },
            { value: '2', label: t('settings.paceSteady') },
            { value: '4', label: t('settings.paceNormal') },
            { value: '6', label: t('settings.paceFast') },
          ],
        })),
      row(t('settings.auf'), t('settings.aufDesc'), Switch({ checked: settings.auf, onChange: (v) => patch({ auf: v }), label: t('settings.auf') })),
      row(t('settings.sound'), t('settings.soundDesc'), Switch({ checked: settings.sound, onChange: (v) => patch({ sound: v }), label: t('settings.sound') })),
      row(t('settings.hints'), t('settings.hintsDesc'), Switch({ checked: settings.showHints, onChange: (v) => patch({ showHints: v }), label: t('settings.hints') })),
      row(t('settings.wrongFirst'), t('settings.wrongFirstDesc'), Switch({ checked: settings.wrongFirst, onChange: (v) => patch({ wrongFirst: v }), label: t('settings.wrongFirst') })),
      row(t('settings.randomEdges'), t('settings.randomEdgesDesc'), Switch({ checked: settings.randomEdges !== false, onChange: (v) => patch({ randomEdges: v }), label: t('settings.randomEdges') })),
      row(t('settings.reduceMotion'), t('settings.reduceMotionDesc'), Switch({ checked: settings.reduceMotion, onChange: (v) => patch({ reduceMotion: v }), label: t('settings.reduceMotion') }))),

    h('section', { className: 'cmll-card' },
      h('h3', { className: 'cmll-h2', style: { marginBottom: 4 } }, t('settings.lookTitle')),
      h('div', { className: 'cmll-set-row' },
        h('div', { className: 'cmll-set-copy' },
          h('b', null, t('settings.view')),
          h('span', null, t('settings.viewDesc'))),
        h(Seg, {
          value: settings.view === 'net' ? 'net' : '3d',
          onChange: (v) => patch({ view: v }),
          options: [{ value: 'net', label: t('view.net') }, { value: '3d', label: t('view.cube3d') }],
        })),
      h('div', { className: 'cmll-set-row', style: { alignItems: 'flex-start' } },
        h('div', { className: 'cmll-set-copy' },
          h('b', null, t('settings.palette')),
          h('span', null, t('settings.paletteDesc'))),
        h(Seg, {
          value: settings.palette,
          onChange: chooseScheme,
          options: [
            { value: 'anki', label: t('settings.paletteAnki') },
            { value: 'standard', label: t('settings.paletteStandard') },
            { value: 'custom', label: t('settings.paletteCustom') },
          ],
        })),
      h('div', { className: 'cmll-scheme-editor' },
        h('div', { className: 'cmll-field' },
          h('label', null, t('settings.topColor')),
          swatches('top', settings.topColor, chooseTop)),
        h('div', { className: 'cmll-field' },
          h('label', null, t('settings.frontColor')),
          swatches('front', settings.frontColor, chooseFront)),
        h('div', { className: 'cmll-tiny cmll-muted' }, mappingText)),
      h('div', { className: 'cmll-row', style: { gap: 16, marginTop: 12, flexWrap: 'wrap' } },
        h('div', { style: { width: 150 } }, h(CaseSvg, { corner: cornerOf(previewCase), view: 'net', palette, label: previewCase.name })),
        h('div', { style: { width: 150 } }, h(CaseSvg, { corner: cornerOf(previewCase), view: '3d', palette, label: previewCase.name, interactive: true })),
        h('div', { className: 'cmll-small cmll-muted', style: { flex: '1 1 200px', minWidth: 180 } },
          h('div', null, `${t('settings.previewCase')}: ${previewCase.name} · ${previewCase.group}`),
          h('div', { style: { marginTop: 6 } }, t('settings.paletteNote')),
          h('div', { style: { marginTop: 6 } }, t('settings.customHint'))))),

    h('section', { className: 'cmll-card' },
      h('div', { className: 'cmll-row wrap' },
        h('div', { className: 'cmll-grow' },
          h('div', { className: 'cmll-kicker' }, t('custom.kicker')),
          h('h3', { className: 'cmll-h2' }, t('custom.title'))),
        h('div', { className: 'cmll-row', style: { gap: 8, flexWrap: 'wrap' } },
          h(Btn, {
            variant: 'ghost',
            icon: 'download',
            onClick: () => {
              const ok = downloadTextFile(CMLLCore.customAlgTemplate(), 'alg-list-template.txt');
              if (pushToast) pushToast(ok ? t('custom.templateDownloadedToast') : t('custom.templateFailed'), ok ? 'good' : 'bad', 'download');
            },
          }, t('custom.templateBtn')),
          h(Btn, { variant: 'primary', icon: 'upload', onClick: () => setCustomImportOpen(true) }, t('custom.importOpen')))),
      h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 5, lineHeight: 1.7 } }, t('custom.intro')),
      customSummaries.length
        ? h('div', { className: 'cmll-custom-list' },
          customSummaries.map((item) => {
            const rawSet = customSets.find((set) => set.id === item.id) || item;
            return h('div', { key: item.id, className: 'cmll-custom-row' },
              h('div', { className: 'cmll-custom-main' },
                h('div', { className: 'cmll-row wrap', style: { gap: 6 } },
                  h('b', { className: 'cmll-custom-name' }, item.name),
                  h('span', { className: 'cmll-badge-soft' }, `${item.total} ${t('custom.casesUnit')}`),
                  h('span', { className: 'cmll-badge-soft ' + (item.enabled ? 'good' : '') }, item.enabled ? t('custom.enabled') : t('custom.disabled')),
                  item.groups.slice(0, 3).map((group) => h('span', { key: group, className: 'cmll-badge-soft' }, group)),
                  item.groups.length > 3 ? h('span', { className: 'cmll-tiny cmll-muted' }, `+${item.groups.length - 3}`) : null),
                item.description ? h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 3 } }, item.description) : null,
                h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 4 } },
                  `${t('custom.progress')} ${item.learned}/${item.total} · ${t('custom.due')} ${item.due}${item.accuracy != null ? ` · ${t('stats.accuracy')} ${item.accuracy}%` : ''}`)),
              h('div', { className: 'cmll-custom-actions' },
                Switch({ checked: item.enabled, onChange: (value) => setStore((prev) => CMLLCore.setCustomSetEnabled(prev, item.id, value)), label: item.name }),
                h(Btn, { variant: 'ghost', icon: 'download', onClick: () => exportCustomSet(rawSet) }, t('custom.exportBtn')),
                h(Btn, { variant: 'ghost', icon: 'close', onClick: () => setCustomDelete(rawSet) }, t('custom.deleteBtn'))));
          }))
        : h('div', { className: 'cmll-custom-empty' },
          h('div', { className: 'cmll-small', style: { fontWeight: 600 } }, t('custom.emptyTitle')),
          h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 3 } }, t('custom.emptyDesc'))),
      h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 9, lineHeight: 1.7 } }, t('custom.priorityHint'))),

    h('section', { className: 'cmll-card' },
      h('h3', { className: 'cmll-h2', style: { marginBottom: 4 } }, t('settings.dataTitle')),
      h('div', { className: 'cmll-set-row' },
        h('div', { className: 'cmll-set-copy' },
          h('b', null, t('settings.export')),
          h('span', null, t('settings.exportDesc'))),
        h(Btn, { variant: 'soft', icon: 'download', onClick: onExport }, t('settings.exportBtn'))),
      h('div', { className: 'cmll-set-row' },
        h('div', { className: 'cmll-set-copy' },
          h('b', null, t('settings.import')),
          h('span', null, t('settings.importDesc'))),
        h(React.Fragment, null,
          h('input', {
            ref: fileRef,
            type: 'file',
            accept: 'application/json,.json',
            style: { display: 'none' },
            onChange: (e) => {
              const file = e.target.files && e.target.files[0];
              if (file) onImportFile(file);
              e.target.value = '';
            },
          }),
          h(Btn, { variant: 'ghost', icon: 'upload', onClick: () => fileRef.current && fileRef.current.click() }, t('settings.importBtn')))),
      h('div', { className: 'cmll-set-row' },
        h('div', { className: 'cmll-set-copy' },
          h('b', null, t('settings.reset')),
          h('span', null, t('settings.resetDesc'))),
        h(Btn, { variant: 'bad', icon: 'refresh', onClick: () => setConfirm('reset') }, t('settings.resetBtn'))),
      h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 8, lineHeight: 1.9 } },
        `${t('settings.storage')}: ${storageBytes != null ? (storageBytes / 1024).toFixed(1) + ' KB' : '—'} · ${t('settings.algset')}: ${algsetVersion || '—'}`,
        h('br'),
        `${t('settings.localOnly')}`)),

    h('section', { className: 'cmll-card' },
      h('h3', { className: 'cmll-h2', style: { marginBottom: 4 } }, t('settings.keysTitle')),
      h('div', { className: 'cmll-row wrap', style: { gap: 10, marginTop: 6 } },
        [['Space', t('settings.keySpace')], ['1 / 2 / 3', t('settings.keyGrade')], ['1–4', t('settings.keyDigits')], ['Esc', t('settings.keyPause')]].map((entry) => h('span', { key: entry[0], className: 'cmll-small cmll-muted', style: { display: 'inline-flex', alignItems: 'center', gap: 6 } },
          h('span', { className: 'cmll-key' }, entry[0]),
          entry[1]))),
      h('div', { className: 'cmll-split' }),
      h('div', { className: 'cmll-small cmll-muted' }, t('settings.about'))),

    confirm === 'reset'
      ? h(Modal, { onClose: () => setConfirm(null) },
        h('h3', { className: 'cmll-h2' }, t('settings.resetConfirmTitle')),
        h('p', { className: 'cmll-small cmll-muted' }, t('settings.resetConfirmBody')),
        h('div', { className: 'cmll-row', style: { justifyContent: 'flex-end', marginTop: 14 } },
          h(Btn, { variant: 'ghost', onClick: () => setConfirm(null) }, t('common.cancel')),
          h(Btn, { variant: 'bad', onClick: () => { setConfirm(null); onReset(); } }, t('settings.resetConfirm'))))
      : null,

    customDelete
      ? h(Modal, { onClose: () => setCustomDelete(null) },
        h('h3', { className: 'cmll-h2' }, t('custom.deleteTitle')),
        h('p', { className: 'cmll-small cmll-muted' }, t('custom.deleteBody').replace('{name}', customDelete.name)),
        h('div', { className: 'cmll-row', style: { justifyContent: 'flex-end', marginTop: 14 } },
          h(Btn, { variant: 'ghost', onClick: () => setCustomDelete(null) }, t('common.cancel')),
          h(Btn, {
            variant: 'bad',
            onClick: () => {
              const removedName = customDelete.name;
              const next = CMLLCore.removeCustomSet(store, customDelete.id);
              setStore(next);
              setCustomDelete(null);
              if (pushToast) pushToast(t('custom.deletedToast').replace('{name}', removedName), 'good', 'refresh');
            },
          }, t('custom.deleteConfirm'))))
      : null,

    customImportOpen
      ? h(CustomImportModal, {
        store,
        setStore,
        t,
        pushToast,
        onClose: () => setCustomImportOpen(false),
      })
      : null);
}
