/**
 * CMLL trainer — "设置" tab.
 */

function SettingsTab(props) {
  const { store, setStore, cases, t, onExport, onImportFile, onReset, algsetVersion, storageBytes } = props;
  const settings = store.settings;
  const fileRef = React.useRef(null);
  const [confirm, setConfirm] = React.useState(null);
  const patch = (patchObj) => setStore((prev) => Object.assign({}, prev, {
    settings: Object.assign({}, prev.settings, patchObj),
  }));

  const toggleGroup = (key) => {
    const has = settings.groups.indexOf(key) >= 0;
    if (has && settings.groups.length <= 1) return;
    const next = has ? settings.groups.filter((g) => g !== key) : settings.groups.concat(key);
    patch({ groups: next });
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
      : null);
}
