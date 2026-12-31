/**
 * CMLL trainer — "自由训练" tab: Anki-style adaptive learn + spaced review.
 */

function schemeLabel(settings, t) {
  if (settings && settings.palette === 'custom') return t('settings.paletteCustom');
  if (settings && settings.palette === 'standard') return t('settings.paletteStandard');
  return t('settings.paletteAnki');
}

function reasonBadgeInfo(reason, t) {
  if (reason === 'new') return { label: t('train.reasonNew'), cls: 'cmll-badge-soft brand' };
  if (reason === 'relearn') return { label: t('train.reasonRelearn'), cls: 'cmll-badge-soft bad' };
  if (reason === 'due') return { label: t('train.reasonDue'), cls: 'cmll-badge-soft warn' };
  if (reason === 'consolidate') return { label: t('train.reasonConsolidate'), cls: 'cmll-badge-soft good' };
  if (reason === 'manual') return { label: t('train.reasonManual'), cls: 'cmll-badge-soft' };
  return { label: t('train.reasonPractice'), cls: 'cmll-badge-soft' };
}

function TrainTopBar(props) {
  const {
    store, setStore, summary, casesById, t,
    mode, poolMode, pickMode, view,
    showOptions, onToggleOptions, onToggleAuf,
    onChangeMode, onChangePool, onChangePickMode, onChangeView,
    onAction, actionLabel, actionIcon, actionPrimary,
  } = props;
  const settings = store.settings;
  const customSets = store.customSets || [];
  const toggleGroup = (key) => {
    const has = settings.groups.indexOf(key) >= 0;
    const next = has
      ? settings.groups.filter((g) => g !== key)
      : settings.groups.concat(key);
    setStore((prev) => Object.assign({}, prev, { settings: Object.assign({}, prev.settings, { groups: next }) }));
  };
  const groupButtons = CMLLCore.GROUPS.map((group) => h('button', {
    key: group.key,
    type: 'button',
    className: 'cmll-group-toggle' + (settings.groups.indexOf(group.key) >= 0 ? ' on' : ''),
    onClick: () => toggleGroup(group.key),
    title: t('group.' + group.key + '.hint'),
  }, group.key));

  const nextLearnCase = summary && summary.nextLearnId ? casesById[summary.nextLearnId] : null;
  const queueChips = summary ? [
    Chip({ icon: 'cube', children: `${t('train.queueLearned')} ${summary.learned}/${summary.total}` }),
    summary.due > 0 ? Chip({ tone: 'gold', icon: 'clock', children: `${t('train.queueDue')} ${summary.due}` }) : null,
    summary.wrong > 0 ? Chip({ icon: 'flame', children: `${t('train.wrongPool')} ${summary.wrong}` }) : null,
    nextLearnCase
      ? Chip({ icon: 'sparkles', children: `${t('train.nextLearn')}: ${nextLearnCase.name}` })
      : (summary.total > 0 ? Chip({ icon: 'check', children: t('train.allUnlocked') }) : null),
  ] : [];

  const hasCustomFilter = settings.groups.length < CMLLCore.GROUPS.length || customSets.length > 0 || settings.auf || mode !== 'exec';

  return h('section', { className: 'cmll-card flat cmll-train-bar' },
    h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
      h('div', { className: 'cmll-row wrap', style: { gap: 6 } }, queueChips),
      h('span', { className: 'cmll-grow' }),
      h(Seg, {
        value: poolMode,
        onChange: onChangePool,
        options: [
          { value: 'auto', label: t('train.poolAuto') },
          { value: 'learned', label: t('train.poolLearned') },
          { value: 'all', label: t('train.poolAll') },
        ],
      }),
      h(Seg, {
        value: view,
        onChange: onChangeView,
        options: [{ value: 'net', label: t('view.net') }, { value: '3d', label: t('view.cube3d') }],
      }),
      h(Btn, {
        variant: actionPrimary ? 'primary' : 'ghost',
        icon: actionIcon,
        onClick: onAction,
      }, actionLabel),
      h(Btn, {
        variant: showOptions || hasCustomFilter ? 'secondary' : 'ghost',
        icon: 'gear',
        onClick: onToggleOptions,
        title: t('train.filterToggle'),
      }, t('train.filterToggle'))),
    showOptions
      ? h('div', { className: 'cmll-train-bar-drawer' },
        h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
          h('span', { className: 'cmll-kicker' }, t('train.groups')),
          h('div', { className: 'cmll-group-grid' }, groupButtons),
          h('span', { className: 'cmll-grow' }),
          h(Btn, {
            variant: settings.auf ? 'secondary' : 'ghost',
            icon: 'shuffle',
            onClick: onToggleAuf,
          }, `AUF ${settings.auf ? 'ON' : 'OFF'}`),
          h('span', { className: 'cmll-small cmll-muted' }, schemeLabel(settings, t))),
        customSets.length
          ? h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
            h('span', { className: 'cmll-kicker' }, t('train.customSets')),
            h('div', { className: 'cmll-group-grid' },
              customSets.map((set) => h('button', {
                key: set.id,
                type: 'button',
                className: 'cmll-group-toggle' + (set.enabled !== false ? ' on' : ''),
                title: set.description || set.name,
                onClick: () => setStore((prev) => CMLLCore.setCustomSetEnabled(prev, set.id, set.enabled === false)),
              }, `${set.name} · ${set.cases.length}`))))
          : null,
        h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
          h('span', { className: 'cmll-kicker' }, t('train.modeLabel')),
          h(Seg, {
            value: mode,
            onChange: onChangeMode,
            options: [
              { value: 'exec', label: t('train.modeExec') },
              { value: 'self', label: t('train.modeSelf') },
              { value: 'choice', label: t('train.modeChoice') },
            ],
          }),
          poolMode !== 'auto'
            ? h(Seg, {
              value: pickMode,
              onChange: onChangePickMode,
              options: [{ value: 'smart', label: t('train.pickSmart') }, { value: 'random', label: t('train.pickRandom') }],
            })
            : null,
          h('span', { className: 'cmll-tiny cmll-muted' },
            poolMode === 'auto'
              ? t('train.autoHint')
              : (pickMode === 'smart' ? t('train.smartHint') : t('train.randomHint')))))
      : null);
}

function TrainStage(props) {
  const { store, casesById, question, t, mode, palette, view, onAnswer, onReveal, onNext, onGrade, recogMs } = props;
  const q = question;
  const caseObj = q ? casesById[q.caseId] : null;
  const isCustom = !!(caseObj && caseObj.custom);
  const shade = React.useMemo(
    () => (q && caseObj && !isCustom ? CMLLCore.aufCorner(cornerOf(caseObj), q.auf || 0) : null),
    [caseObj, isCustom, q ? q.auf : 0],
  );

  if (!q || !caseObj) {
    return h('section', { className: 'cmll-card cmll-center', style: { padding: 40 } },
      h(EmptyState, { icon: 'shuffle', title: t('train.emptyTitle') },
        h('div', { className: 'cmll-small cmll-muted', style: { marginBottom: 12 } }, t('train.emptyBody')),
        h(Btn, { variant: 'primary', icon: 'play', onClick: props.onStart }, t('train.start'))));
  }

  const combo = props.combo || 0;
  const comboBadge = combo >= 2 ? h('div', { className: 'cmll-combo' }, Icon({ name: 'flame', size: 14 }), `x${combo}`) : null;
  const badge = reasonBadgeInfo(q.reason, t);
  const caseBox = h('div', { className: 'cmll-case-box' + (q.revealed ? ' reveal' : '') },
    comboBadge,
    h(CaseSvg, {
      corner: shade,
      facelets: isCustom ? caseObj.facelets : undefined,
      view,
      palette,
      auf: isCustom ? 0 : q.auf,
      label: isCustom ? caseObj.name : 'case',
    }));
  const viewHint = view === '3d'
    ? h('div', { className: 'cmll-tiny cmll-muted cmll-center' }, t('view.dragHint'))
    : null;

  const promptBlock = h('div', { className: 'cmll-row' },
    h('div', { className: 'cmll-grow' },
      h('div', { className: 'cmll-row', style: { gap: 6, marginBottom: 2 } },
        h('span', { className: 'cmll-kicker' }, mode === 'choice' ? t('train.choiceKicker') : t('train.selfKicker')),
        h('span', { className: badge.cls }, badge.label)),
      h('div', { className: 'cmll-small cmll-muted' }, mode === 'choice' ? t('train.choicePrompt') : t('train.selfPrompt'))),
    h('span', { className: 'cmll-badge-soft' }, `${props.stats.asked + (q.graded ? 0 : 1)}`));

  const timerBlock = h('div', { className: 'cmll-timer-row' },
    h('div', null,
      h('div', { className: 'cmll-timer-label' }, t('q.recognition')),
      h('div', { className: 'cmll-timer-big cmll-num' + (!q.graded && !q.revealed && recogMs > CMLLCore.RECOG_TARGET_MS ? ' over' : '') }, ((q.graded ? q.graded.recogMs : recogMs) / 1000).toFixed(2), h('small', null, 's'))),
    q.revealed ? null : h('div', { className: 'cmll-small cmll-muted' }, mode === 'choice' ? t('q.hint') : t('train.selfHint')));

  const optionButtons = mode === 'choice' && !q.graded
    ? q.options.map((id, index) => {
      const optionCase = casesById[id];
      return h('button', {
        key: `${id}-${index}`,
        type: 'button',
        className: 'cmll-option',
        onClick: () => onAnswer(id),
      },
      h('span', { className: 'cmll-opt-key' }, String(index + 1)),
      h('span', { className: 'cmll-opt-name' }, optionCase ? optionCase.name : id),
      h('span', { className: 'cmll-opt-group' }, optionCase ? optionCase.group : ''));
    })
    : null;
  const optionsBlock = optionButtons ? h('div', { className: 'cmll-options' }, optionButtons) : null;

  const selfRevealBlock = mode === 'self' && !q.revealed
    ? h('div', { className: 'cmll-center', style: { padding: '10px 0' } },
      h(Btn, { variant: 'primary big', icon: 'play', onClick: onReveal }, t('train.reveal'), h('span', { className: 'cmll-key' }, 'Space')))
    : null;

  let revealBlock = null;
  if (q.revealed) {
    const head = h('div', { className: 'cmll-answer-head' },
      Icon({ name: q.graded && !q.graded.correct ? 'close' : 'check', size: 18 }),
      h('span', { className: 'cmll-answer-name' }, caseObj.name),
      h('span', { className: 'cmll-badge-soft' }, caseGroupLabel(caseObj)),
      q.auf
        ? h('span', { className: 'cmll-answer-auf' }, `AUF ${CMLLCore.aufLabel(q.auf)}`)
        : (isCustom ? null : h('span', { className: 'cmll-badge-soft good' }, t('auf.none'))),
      h('span', { className: 'cmll-grow' }),
      q.graded && q.graded.slow ? h('span', { className: 'cmll-badge-soft warn' }, t('q.slowBadge')) : null,
      q.graded
        ? h('span', { className: 'cmll-badge-soft' + (q.graded.correct ? ' good' : q.graded.grade === 'hard' ? ' warn' : ' bad') },
          q.graded.correct ? t('q.correct') : q.graded.grade === 'hard' ? t('drill.stuck') : t('q.wrong'))
        : null);

    const selfGradeRow = mode === 'self' && !q.graded
      ? h('div', { className: 'cmll-row wrap', style: { marginTop: 4 } },
        h('span', { className: 'cmll-small cmll-muted' }, t('train.gradePrompt')),
        h(Btn, { variant: 'bad', icon: 'close', onClick: () => onGrade('wrong') }, t('drill.wrong'), h('span', { className: 'cmll-key' }, '1')),
        h(Btn, { variant: 'ghost', icon: 'pause', onClick: () => onGrade('hard') }, t('drill.stuck'), h('span', { className: 'cmll-key' }, '2')),
        h(Btn, { variant: 'good', icon: 'check', onClick: () => onGrade('good') }, t('drill.correct'), h('span', { className: 'cmll-key' }, '3')))
      : null;

    const dueInfo = q.graded && q.graded.dueAt
      ? `${t('train.nextReview')}: ${formatDueText(q.graded.dueAt, t, q.graded.at)}`
      : null;

    const nextRow = h('div', { className: 'cmll-row wrap', style: { marginTop: 6 } },
      q.graded
        ? h('span', { className: 'cmll-small cmll-muted' }, `${t('q.yourRecog')} ${CMLLCore.fmtMs(q.graded.recogMs)}${dueInfo ? ` · ${dueInfo}` : ''}`)
        : h('span', { className: 'cmll-small cmll-muted' }, t('train.selfAfterReveal')),
      q.graded && q.graded.slow ? h('span', { className: 'cmll-tiny cmll-muted' }, t('q.slowTip')) : null,
      h('span', { className: 'cmll-grow' }),
      h(Btn, { variant: 'primary', icon: 'arrow', onClick: onNext }, t('q.next'), h('span', { className: 'cmll-key' }, 'Space')));

    revealBlock = h('div', { className: 'cmll-reveal' + (q.graded && !q.graded.correct ? ' bad' : '') },
      head,
      h(AlgMoves, { alg: caseObj.alg, auf: q.auf }),
      h(ScrambleHint, {
        scramble: q.scramble || CMLLCore.scrambleFor(caseObj, q.auf || 0),
        label: t('scramble.title') + (!isCustom && store.settings.randomEdges ? ` · ${t('scramble.randomTag')}` : ''),
        copyLabel: t('scramble.copy'),
      }),
      !isCustom && store.settings.randomEdges
        ? h('div', { className: 'cmll-tiny cmll-muted' }, t('scramble.scenarioHint'))
        : null,
      selfGradeRow,
      nextRow);
  }

  const footerRow = h('div', { className: 'cmll-row', style: { marginTop: 'auto' } },
    h('span', { className: 'cmll-small cmll-muted cmll-grow' }, t('q.keyboard')),
    Chip({ icon: 'flame', children: `${t('train.combo')} ${Math.max(combo, props.stats.bestCombo || 0)}` }),
    Chip({ icon: 'target', children: `${props.stats.correct}/${props.stats.asked}` }));

  return h('section', { className: 'cmll-card cmll-stage' },
    h('div', null, caseBox, viewHint),
    h('div', { className: 'cmll-question-side' },
      promptBlock,
      timerBlock,
      optionsBlock,
      selfRevealBlock,
      revealBlock,
      footerRow));
}

function ExecTrainStage(props) {
  const {
    store, casesById, t, exec, combo,
    onStart, onFlip, onGrade, onLearnDone, onMarkKnown,
  } = props;
  const caseObj = exec ? casesById[exec.caseId] : null;
  if (!exec || !caseObj) {
    return h('section', { className: 'cmll-card cmll-center', style: { padding: 40 } },
      h(EmptyState, { icon: 'cube', title: t('train.noLearnedTitle') },
        h('div', { className: 'cmll-small cmll-muted', style: { marginBottom: 12 } }, t('train.emptyBody')),
        h(Btn, { variant: 'primary', icon: 'play', onClick: onStart }, t('train.start'))));
  }
  const view = store.settings.view === '3d' ? '3d' : 'net';
  const palette = paletteOf(store);
  const stage = exec.stage;
  const isCustom = !!(caseObj && caseObj.custom);
  const badge = reasonBadgeInfo(exec.reason, t);
  const nowTs = Date.now();
  const previews = stage === 'reveal' ? CMLLCore.previewGrades(store, exec.caseId, nowTs) : null;
  const shade = isCustom ? null : (exec.auf ? CMLLCore.aufCorner(cornerOf(caseObj), exec.auf) : cornerOf(caseObj));
  const showHints = store.settings.showHints !== false;

  const visual = h('div', { className: 'cmll-case-box' + (stage === 'reveal' ? ' reveal' : '') },
    combo >= 2 ? h('div', { className: 'cmll-combo' }, Icon({ name: 'flame', size: 14 }), `x${combo}`) : null,
    h(CaseSvg, {
      corner: shade,
      facelets: isCustom ? caseObj.facelets : undefined,
      view,
      palette,
      auf: isCustom ? 0 : exec.auf,
      label: isCustom ? caseObj.name : 'case',
    }));

  const visualCol = h('div', null,
    visual,
    view === '3d' ? h('div', { className: 'cmll-tiny cmll-muted cmll-center' }, t('view.dragHint')) : null);

  if (stage === 'new') {
    return h('section', { className: 'cmll-card cmll-stage' },
      visualCol,
      h('div', { className: 'cmll-question-side' },
        h('div', { className: 'cmll-slot-head' },
          h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
            h('span', { className: 'cmll-kicker' }, t('train.execKicker')),
            h('span', { className: badge.cls }, badge.label),
            exec.auf
              ? h('span', { className: 'cmll-answer-auf' }, `AUF ${CMLLCore.aufLabel(exec.auf)}`)
              : null),
          h('div', { className: 'cmll-answer-head' },
            h('span', { className: 'cmll-answer-name' }, caseObj.name),
            h(GroupBadge, { group: caseObj.group }),
            h('span', { className: 'cmll-small cmll-muted' }, t('train.newSetupTitle')))),
        h('div', { className: 'cmll-action-slot is-solve' },
          h('div', { className: 'cmll-scramble-head' },
            h('span', { className: 'cmll-slot-tag solve' }, t('train.solveSlotLabel')),
            h('span', { className: 'cmll-tiny cmll-muted' }, t('train.newSlotTip'))),
          h(AlgMoves, { alg: caseObj.alg })),
        h('div', { className: 'cmll-slot-sub' },
          h(CaseCue, { caseObj, showHints, t }),
          h(ScrambleHint, { scramble: exec.scramble, label: t('scramble.setup'), copyLabel: t('scramble.copy') }),
          h('div', { className: 'cmll-tiny cmll-muted' }, t('train.newSetupHint'))),
        h('div', { className: 'cmll-learn-actions', style: { marginTop: 4 } },
          h(Btn, { variant: 'primary big', icon: 'check', onClick: onLearnDone }, t('train.newDoneNext'), h('span', { className: 'cmll-key' }, 'Space')),
          onMarkKnown
            ? h(Btn, { variant: 'ghost', icon: 'star', onClick: onMarkKnown }, t('train.alreadyKnown'))
            : null)));
  }

  if (stage === 'front') {
    return h('section', { className: 'cmll-card cmll-stage' },
      visualCol,
      h('div', { className: 'cmll-question-side' },
        h('div', { className: 'cmll-slot-head' },
          h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
            h('span', { className: 'cmll-kicker' }, t('train.execKicker')),
            h('span', { className: badge.cls }, badge.label)),
          h('h2', null, t('drill.setupTitle'))),
        h(ScrambleHint, { variant: 'slot', scramble: exec.scramble, label: t('train.setupSlotLabel'), copyLabel: t('scramble.copy') }),
        h('div', { className: 'cmll-slot-sub' },
          h('div', { className: 'cmll-small cmll-muted' }, t('train.frontNoPeekHint'))),
        h('div', { className: 'cmll-learn-actions', style: { marginTop: 4 } },
          h(Btn, { variant: 'primary big', icon: 'play', onClick: onFlip }, t('train.flipReveal'), h('span', { className: 'cmll-key' }, 'Space')))));
  }

  const goodLabel = previews ? formatDueText(previews.good, t, nowTs) : '';
  const hardLabel = previews ? formatDueText(previews.hard, t, nowTs) : '';
  const wrongLabel = previews ? formatDueText(previews.wrong, t, nowTs) : '';

  const side = h('div', { className: 'cmll-question-side' },
    h('div', { className: 'cmll-slot-head' },
      h('div', { className: 'cmll-row wrap', style: { gap: 8 } },
        h('span', { className: 'cmll-kicker' }, t('train.execKicker')),
        h('span', { className: badge.cls }, badge.label),
        exec.auf
          ? h('span', { className: 'cmll-answer-auf' }, `AUF ${CMLLCore.aufLabel(exec.auf)}`)
          : null),
      h('div', { className: 'cmll-answer-head' },
        h('span', { className: 'cmll-answer-name' }, caseObj.name),
        h(GroupBadge, { group: caseGroupLabel(caseObj) }))),
    h('div', { className: 'cmll-action-slot is-solve' },
      h('div', { className: 'cmll-scramble-head' },
        h('span', { className: 'cmll-slot-tag solve' }, t('train.solveSlotLabel')),
        h('span', { className: 'cmll-tiny cmll-muted' }, t('train.onceBadge'))),
      h(AlgMoves, { alg: caseObj.alg, auf: exec.auf })),
    h('div', { className: 'cmll-slot-sub' },
      h(CaseCue, { caseObj, showHints, t }),
      h(ScrambleHint, { variant: 'mini', scramble: exec.scramble, label: t('train.setupRefLabel'), copyLabel: t('scramble.copy') }),
      h('div', { className: 'cmll-small cmll-muted' }, t('drill.gradeHint'))),
    h('div', { className: 'cmll-learn-actions', style: { marginTop: 4 } },
      h(Btn, { variant: 'bad', icon: 'close', onClick: () => onGrade('wrong') },
        t('drill.wrong'),
        wrongLabel ? h('span', { className: 'cmll-tiny cmll-muted' }, wrongLabel) : null,
        h('span', { className: 'cmll-key' }, '1')),
      h(Btn, { variant: 'ghost', icon: 'pause', onClick: () => onGrade('hard') },
        t('drill.stuck'),
        hardLabel ? h('span', { className: 'cmll-tiny cmll-muted' }, hardLabel) : null,
        h('span', { className: 'cmll-key' }, '2')),
      h(Btn, { variant: 'good', icon: 'check', onClick: () => onGrade('good') },
        t('drill.correct'),
        goodLabel ? h('span', { className: 'cmll-tiny cmll-muted' }, goodLabel) : null,
        h('span', { className: 'cmll-key' }, '3'))));

  return h('section', { className: 'cmll-card cmll-stage' },
    visualCol,
    side);
}

function FreeTrainTab(props) {
  const { store, setStore, cases, casesById, t, play, pushToast, sessionRef, queuedCase, onConsumeQueuedCase } = props;
  const saved = (sessionRef && sessionRef.current) || {};
  const palette = paletteOf(store);
  const view = store.settings.view === '3d' ? '3d' : 'net';
  const [mode, setMode] = React.useState(saved.mode || 'exec');
  const [poolMode, setPoolMode] = React.useState(saved.poolMode || 'auto');
  const [pickMode, setPickMode] = React.useState(saved.pickMode || 'smart');
  const [showOptions, setShowOptions] = React.useState(Boolean(saved.showOptions));
  const [question, setQuestion] = React.useState(saved.question || null);
  const [exec, setExec] = React.useState(saved.exec || null);
  const [lastFeedback, setLastFeedback] = React.useState(saved.lastFeedback || null);
  const [stats, setStats] = React.useState(saved.stats || { asked: 0, correct: 0, recogSum: 0, bestCombo: 0 });
  const [combo, setCombo] = React.useState(saved.combo || 0);
  const recentRef = React.useRef(saved.recent || []);
  const lastGroupRef = React.useRef(saved.lastGroup || null);
  const latestStoreRef = React.useRef(store);
  latestStoreRef.current = store;

  React.useEffect(() => {
    if (!sessionRef) return;
    sessionRef.current = {
      mode,
      poolMode,
      pickMode,
      showOptions,
      question,
      exec,
      lastFeedback,
      stats,
      combo,
      recent: recentRef.current,
      lastGroup: lastGroupRef.current,
    };
  }, [sessionRef, mode, poolMode, pickMode, showOptions, question, exec, lastFeedback, stats, combo]);

  const soundOn = store.settings.sound;
  const timerActive = mode !== 'exec' && !!question && !question.revealed;
  const tick = useTicker(timerActive, 12);
  const recogMs = question && !question.revealed ? tick - question.startedAt : 0;

  const summary = React.useMemo(
    () => CMLLCore.adaptiveQueueSummary(store, cases),
    [store, cases],
  );

  const allPool = React.useMemo(() => {
    return cases.filter((c) => CMLLCore.isCaseEnabled(store, c));
  }, [cases, store.settings.groups, store.customSets]);

  const learnedPool = React.useMemo(() => allPool.filter((c) => {
    const status = store.stats[c.id];
    return status && status.bucket !== 'unseen';
  }), [allPool, store.stats]);

  const pool = poolMode === 'learned' ? learnedPool : allPool;

  const selectCaseFor = React.useCallback((targetStore, targetPoolMode, targetPickMode) => {
    const s = targetStore || latestStoreRef.current;
    const enabledAll = cases.filter((c) => CMLLCore.isCaseEnabled(s, c));
    if (!enabledAll.length) return { caseId: null, reason: 'empty' };

    if (targetPoolMode === 'auto') {
      const picked = CMLLCore.pickAdaptiveCase(s, cases, {
        recent: recentRef.current,
        lastGroup: lastGroupRef.current,
        now: Date.now(),
      });
      return { caseId: picked.caseId, reason: picked.reason };
    }

    const candidates = targetPoolMode === 'learned'
      ? enabledAll.filter((c) => s.stats[c.id] && s.stats[c.id].bucket !== 'unseen')
      : enabledAll;
    if (!candidates.length) return { caseId: null, reason: 'empty' };

    let caseId = null;
    if (targetPickMode === 'smart') {
      caseId = CMLLCore.pickSmartCase(s, cases, {
        ids: candidates.map((c) => c.id),
        recent: recentRef.current,
        lastGroup: lastGroupRef.current,
        now: Date.now(),
      });
    } else {
      const recentBlock = recentRef.current.slice(0, Math.min(2, Math.max(0, candidates.length - 1)));
      const filtered = candidates.filter((c) => recentBlock.indexOf(c.id) < 0);
      const list = filtered.length ? filtered : candidates;
      caseId = list[CMLLCore.randInt(list.length)].id;
    }
    if (!caseId) caseId = candidates[CMLLCore.randInt(candidates.length)].id;

    const st = s.stats[caseId];
    const mem = CMLLCore.caseMemory(s, caseId, Date.now());
    let reason = 'practice';
    if (!st || st.bucket === 'unseen') reason = 'new';
    else if (s.wrongPool && s.wrongPool[caseId]) reason = 'relearn';
    else if (mem.dueNow) reason = 'due';
    return { caseId, reason };
  }, [cases]);

  const buildExecItem = React.useCallback((caseId, reason, targetStore) => {
    const s = targetStore || latestStoreRef.current;
    const caseObj = casesById[caseId];
    if (!caseObj) return null;
    lastGroupRef.current = caseObj.group;
    const isNew = reason === 'new';
    const auf = !isNew && s.settings.auf && !caseObj.custom ? CMLLCore.randInt(4) : 0;
    recentRef.current = [caseId].concat(recentRef.current.filter((id) => id !== caseId)).slice(0, 4);
    return {
      caseId,
      reason,
      auf,
      scramble: CMLLCore.scrambleFor(caseObj, auf),
      stage: isNew ? 'new' : 'front',
      startedAt: Date.now(),
    };
  }, [casesById]);

  const changeMode = React.useCallback((nextMode) => {
    setMode(nextMode);
    setQuestion(null);
    setExec(null);
  }, []);

  const changePool = React.useCallback((nextPool) => {
    setPoolMode(nextPool);
    setQuestion(null);
    setExec(null);
  }, []);

  const changeView = React.useCallback((nextView) => {
    setStore((prev) => Object.assign({}, prev, { settings: Object.assign({}, prev.settings, { view: nextView }) }));
  }, [setStore]);

  const next = React.useCallback((storeOverride) => {
    const s = storeOverride || latestStoreRef.current;
    const picked = selectCaseFor(s, poolMode, pickMode);
    if (!picked.caseId) {
      setQuestion(null);
      return;
    }
    const generated = CMLLCore.makeQuestion(s, cases, {
      caseId: picked.caseId,
      aufEnabled: s.settings.auf,
      choices: mode === 'choice',
      optionCount: 4,
    });
    if (!generated) return;
    lastGroupRef.current = casesById[picked.caseId] ? casesById[picked.caseId].group : null;
    const generatedCase = casesById[generated.caseId];
    const scramble = generatedCase
      ? CMLLCore.setupScramble(generatedCase, generated.auf, { randomEdges: s.settings.randomEdges !== false }).scramble
      : '';
    recentRef.current = [generated.caseId].concat(recentRef.current.filter((id) => id !== generated.caseId)).slice(0, 4);
    setQuestion(Object.assign({}, generated, {
      reason: picked.reason,
      startedAt: Date.now(),
      revealed: false,
      graded: null,
      scramble,
    }));
  }, [selectCaseFor, poolMode, pickMode, cases, casesById, mode]);

  const nextExec = React.useCallback((storeOverride) => {
    const s = storeOverride || latestStoreRef.current;
    const picked = selectCaseFor(s, poolMode, pickMode);
    if (!picked.caseId) {
      setExec(null);
      return;
    }
    setExec(buildExecItem(picked.caseId, picked.reason, s));
  }, [selectCaseFor, poolMode, pickMode, buildExecItem]);

  // Handle direct "Practice this case" requests from Stats -> CaseDetailModal.
  React.useEffect(() => {
    if (!queuedCase || !queuedCase.id || !casesById[queuedCase.id]) return;
    setMode('exec');
    setQuestion(null);
    setExec(buildExecItem(queuedCase.id, 'manual', latestStoreRef.current));
    if (onConsumeQueuedCase) onConsumeQueuedCase();
  }, [queuedCase, casesById, buildExecItem, onConsumeQueuedCase]);

  // Auto-load the first scheduled case in Anki observe & solve mode.
  React.useEffect(() => {
    if (mode !== 'exec') return;
    if (queuedCase && queuedCase.id) return;
    if (!pool.length) {
      if (exec && exec.reason !== 'manual') setExec(null);
      return;
    }
    if (!exec) {
      nextExec(latestStoreRef.current);
      return;
    }
    if ((exec.stage === 'front' || exec.stage === 'new') && exec.reason !== 'manual') {
      const c = casesById[exec.caseId];
      const enabledNow = c && CMLLCore.isCaseEnabled(store, c);
      const st = store.stats[exec.caseId];
      const inLearned = !!(st && st.bucket !== 'unseen');
      if (!enabledNow || (poolMode === 'learned' && !inLearned)) {
        nextExec(latestStoreRef.current);
      }
    }
  }, [mode, pool.length, poolMode, store.settings.groups, store.customSets, exec, queuedCase, casesById, nextExec]);

  const start = React.useCallback(() => {
    setStats({ asked: 0, correct: 0, recogSum: 0, bestCombo: 0 });
    setCombo(0);
    setLastFeedback(null);
    recentRef.current = [];
    lastGroupRef.current = null;
    setQuestion(null);
    setExec(null);
    if (mode === 'exec') nextExec(latestStoreRef.current);
    else next(latestStoreRef.current);
  }, [mode, next, nextExec]);

  const commitAttempt = (grade, recog, slow) => {
    const q = question;
    if (!q) return null;
    const nowTs = Date.now();
    const isPass = grade === 'good';
    const nextCombo = isPass && !slow ? combo + 1 : 0;
    const updated = CMLLCore.recordAttempt(latestStoreRef.current, {
      caseId: q.caseId,
      correct: isPass,
      grade,
      recogMs: recog,
      auf: q.auf,
      mode: 'train',
      now: nowTs,
    });
    latestStoreRef.current = updated;
    setStore(updated);
    setStats((prev) => Object.assign({}, prev, {
      asked: prev.asked + 1,
      correct: prev.correct + (isPass ? 1 : 0),
      recogSum: prev.recogSum + recog,
      bestCombo: Math.max(prev.bestCombo || 0, nextCombo),
    }));
    setCombo(nextCombo);
    if (soundOn) play(isPass ? (!slow && nextCombo >= 3 ? 'combo' : 'correct') : 'wrong');
    const st = updated.stats[q.caseId];
    return { dueAt: st ? st.dueAt : null, at: nowTs };
  };

  const answer = (choiceId) => {
    const q = question;
    if (!q || q.graded) return;
    const recog = Date.now() - q.startedAt;
    const correct = choiceId === q.caseId;
    const slow = correct && recog > CMLLCore.RECOG_TARGET_MS;
    const meta = commitAttempt(correct ? 'good' : 'wrong', recog, slow);
    setQuestion(Object.assign({}, q, {
      revealed: true,
      graded: { chosen: choiceId, grade: correct ? 'good' : 'wrong', correct, recogMs: recog, slow, dueAt: meta && meta.dueAt, at: meta && meta.at },
    }));
  };

  const reveal = () => {
    const q = question;
    if (!q || q.revealed) return;
    const recog = Date.now() - q.startedAt;
    setQuestion(Object.assign({}, q, { revealed: true, graded: null, recogMs: recog }));
  };

  const gradeSelf = (grade) => {
    const q = question;
    if (!q || !q.revealed || q.graded) return;
    const recog = q.recogMs || (Date.now() - q.startedAt);
    const isPass = grade === 'good';
    const slow = isPass && recog > CMLLCore.RECOG_TARGET_MS;
    const meta = commitAttempt(grade, recog, slow);
    setQuestion(Object.assign({}, q, {
      graded: { chosen: null, grade, correct: isPass, recogMs: recog, slow, dueAt: meta && meta.dueAt, at: meta && meta.at },
    }));
  };

  const execFlip = React.useCallback(() => {
    const e = exec;
    if (!e || e.stage !== 'front') return;
    setExec(Object.assign({}, e, { stage: 'reveal' }));
  }, [exec]);

  const execGrade = React.useCallback((grade) => {
    const e = exec;
    if (!e || e.stage !== 'reveal') return;
    const nowTs = Date.now();
    const isPass = grade === 'good';
    const nextCombo = isPass ? combo + 1 : 0;
    const activeMs = CMLLCore.clamp(nowTs - (e.startedAt || nowTs), 4000, 60000);
    const updated = CMLLCore.recordAttempt(latestStoreRef.current, {
      caseId: e.caseId,
      correct: isPass,
      grade,
      usedHint: false,
      recogMs: null,
      execMs: null,
      activeMs,
      auf: e.auf,
      mode: 'anki',
      now: nowTs,
    });
    latestStoreRef.current = updated;
    setStore(updated);
    setStats((prev) => Object.assign({}, prev, {
      asked: prev.asked + 1,
      correct: prev.correct + (isPass ? 1 : 0),
      bestCombo: Math.max(prev.bestCombo || 0, nextCombo),
    }));
    setCombo(nextCombo);
    if (soundOn) play(isPass ? (nextCombo >= 3 ? 'combo' : 'correct') : 'wrong');
    const c = casesById[e.caseId];
    const st = updated.stats[e.caseId];
    setLastFeedback({
      caseName: c ? c.name : e.caseId,
      grade,
      dueAt: st ? st.dueAt : null,
      at: nowTs,
    });
    nextExec(updated);
  }, [exec, combo, soundOn, play, setStore, casesById, nextExec]);

  const execLearnDone = React.useCallback(() => {
    const e = exec;
    if (!e || e.stage !== 'new') return;
    const nowTs = Date.now();
    const activeMs = CMLLCore.clamp(nowTs - (e.startedAt || nowTs), 4000, 60000);
    const updated = CMLLCore.recordAttempt(latestStoreRef.current, {
      caseId: e.caseId,
      correct: true,
      grade: 'good',
      usedHint: true,
      recogMs: null,
      execMs: null,
      activeMs,
      auf: e.auf,
      mode: 'anki',
      now: nowTs,
    });
    latestStoreRef.current = updated;
    setStore(updated);
    setStats((prev) => Object.assign({}, prev, {
      asked: prev.asked + 1,
      correct: prev.correct + 1,
      bestCombo: Math.max(prev.bestCombo || 0, combo + 1),
    }));
    setCombo(combo + 1);
    if (soundOn) play('correct');
    const c = casesById[e.caseId];
    const st = updated.stats[e.caseId];
    setLastFeedback({
      caseName: c ? c.name : e.caseId,
      grade: 'new',
      dueAt: st ? st.dueAt : null,
      at: nowTs,
    });
    nextExec(updated);
  }, [exec, combo, soundOn, play, setStore, casesById, nextExec]);

  const markAlreadyKnown = React.useCallback(() => {
    const e = exec;
    if (!e || e.stage !== 'new') return;
    const nowTs = Date.now();
    const updated = CMLLCore.markCaseKnown(latestStoreRef.current, e.caseId, nowTs);
    latestStoreRef.current = updated;
    setStore(updated);
    const c = casesById[e.caseId];
    const st = updated.stats[e.caseId];
    setLastFeedback({
      caseName: c ? c.name : e.caseId,
      grade: 'known',
      dueAt: st ? st.dueAt : null,
      at: nowTs,
    });
    if (pushToast) {
      pushToast(t('train.markedKnownToast').replace('{name}', c ? c.name : e.caseId), 'good', 'check');
    }
    nextExec(updated);
  }, [exec, casesById, nextExec, pushToast, setStore, t]);

  React.useEffect(() => {
    const handler = (event) => {
      if (event.target && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
      if (event.repeat) return;
      if (mode === 'exec') {
        const e = exec;
        if (!e) {
          if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); start(); }
          return;
        }
        if (e.stage === 'new') {
          if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); execLearnDone(); }
          return;
        }
        if (e.stage === 'front') {
          if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); execFlip(); }
          return;
        }
        if (e.stage === 'reveal') {
          if (event.key === '1') { event.preventDefault(); execGrade('wrong'); }
          else if (event.key === '2') { event.preventDefault(); execGrade('hard'); }
          else if (event.key === '3') { event.preventDefault(); execGrade('good'); }
          return;
        }
      }
      const q = question;
      if (!q) {
        if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); start(); }
        return;
      }
      if (!q.revealed && mode === 'choice') {
        const index = Number(event.key) - 1;
        if (index >= 0 && index < q.options.length) { event.preventDefault(); answer(q.options[index]); }
        return;
      }
      if (!q.revealed && mode === 'self') {
        if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); reveal(); }
        return;
      }
      if (q.revealed && mode === 'self' && !q.graded) {
        if (event.key === '1') { event.preventDefault(); gradeSelf('wrong'); }
        else if (event.key === '2') { event.preventDefault(); gradeSelf('hard'); }
        else if (event.key === '3') { event.preventDefault(); gradeSelf('good'); }
        return;
      }
      if (q.revealed) {
        if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); next(latestStoreRef.current); }
      }
    };
    props.keys.current = handler;
    return () => { if (props.keys.current === handler) props.keys.current = null; };
  });

  const accRatio = stats.asked ? Math.round((stats.correct / stats.asked) * 100) : null;
  const toggleAuf = () => {
    const prev = latestStoreRef.current;
    const nextStore = Object.assign({}, prev, {
      settings: Object.assign({}, prev.settings, { auf: !prev.settings.auf }),
    });
    latestStoreRef.current = nextStore;
    setStore(nextStore);
    if (mode === 'exec' && exec) {
      setExec(buildExecItem(exec.caseId, exec.reason, nextStore));
    } else if (question) {
      next(nextStore);
    }
  };
  const isSkipAction = mode === 'exec' && !!exec;
  const topBar = h(TrainTopBar, {
    store,
    setStore,
    summary,
    casesById,
    t,
    mode,
    poolMode,
    pickMode,
    view,
    showOptions,
    onToggleOptions: () => setShowOptions((v) => !v),
    onToggleAuf: toggleAuf,
    onChangeMode: changeMode,
    onChangePool: changePool,
    onChangePickMode: setPickMode,
    onChangeView: changeView,
    onAction: () => (isSkipAction ? nextExec(latestStoreRef.current) : start()),
    actionLabel: isSkipAction ? t('train.skipCase') : (stats.asked ? t('train.restart') : t('train.start')),
    actionIcon: isSkipAction ? 'arrow' : 'play',
    actionPrimary: !isSkipAction,
  });

  const mainStage = (pool.length || (exec && exec.reason === 'manual'))
    ? (mode === 'exec'
      ? h(ExecTrainStage, {
        store,
        casesById,
        t,
        exec,
        combo,
        onStart: start,
        onFlip: execFlip,
        onGrade: execGrade,
        onLearnDone: execLearnDone,
        onMarkKnown: markAlreadyKnown,
      })
      : h(TrainStage, {
        store,
        casesById,
        question,
        t,
        mode,
        palette,
        view,
        stats,
        combo,
        recogMs,
        onStart: start,
        onAnswer: answer,
        onReveal: reveal,
        onGrade: gradeSelf,
        onNext: () => next(latestStoreRef.current),
      }))
    : h('section', { className: 'cmll-card cmll-center', style: { padding: 36 } },
      h(EmptyState, { icon: 'cube', title: t('train.noLearnedTitle') },
        h('div', { className: 'cmll-small cmll-muted' }, t('train.noLearnedBody')),
        h(Btn, { variant: 'primary', icon: 'play', onClick: () => changePool('auto'), style: { marginTop: 10 } }, t('train.switchAuto'))));

  const lastGradeLabel = lastFeedback
    ? (lastFeedback.grade === 'new'
      ? t('train.reasonNew')
      : lastFeedback.grade === 'known'
        ? t('stats.markKnown')
        : lastFeedback.grade === 'hard'
          ? t('drill.stuck')
          : lastFeedback.grade === 'wrong'
            ? t('drill.wrong')
            : t('drill.correct'))
    : null;
  const lastFeedbackText = lastFeedback && lastFeedback.dueAt
    ? `${t('train.lastCard')}: ${lastFeedback.caseName} · ${lastGradeLabel} · ${t('train.nextReview')} ${formatDueText(lastFeedback.dueAt, t, lastFeedback.at)}`
    : null;

  const footerCard = h('div', { className: 'cmll-card flat' },
    h('div', { className: 'cmll-row wrap' },
      h('span', { className: 'cmll-small cmll-muted' }, `${t('train.sessionAsked')} ${stats.asked}`),
      h('span', { className: 'cmll-small cmll-muted' }, `${t('train.sessionAccuracy')} ${accRatio == null ? '—' : accRatio + '%'}`),
      mode !== 'exec'
        ? h('span', { className: 'cmll-small cmll-muted' }, `${t('stats.avgRecog')} ${stats.asked ? (stats.recogSum / stats.asked / 1000).toFixed(2) : '—'}s`)
        : null,
      lastFeedbackText
        ? h('span', { className: 'cmll-badge-soft' }, lastFeedbackText)
        : null,
      h('span', { className: 'cmll-grow' }),
      h('span', { className: 'cmll-small cmll-muted' }, t('train.wrongHint'))));

  return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
    topBar,
    mainStage,
    footerCard);
}
