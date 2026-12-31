/**
 * CMLL trainer — "数据统计" tab.
 */

function caseHeatStyle(status) {
  if (status.bucket === 'unseen') {
    return { background: 'var(--dsw-alias-bg-layer-2)', color: 'var(--dsw-alias-label-secondary)' };
  }
  const accuracy = status.accuracy == null ? 0 : status.accuracy / 100;
  const alpha = (0.12 + 0.28 * accuracy).toFixed(2);
  if (status.inWrongPool) return { background: `rgba(255,59,48,${alpha})`, color: 'var(--dsw-alias-label-primary)' };
  if (status.due) return { background: `rgba(255,149,0,${alpha})`, color: 'var(--dsw-alias-label-primary)' };
  if (status.bucket === 'mastered') return { background: `rgba(52,199,89,${alpha})`, color: 'var(--dsw-alias-label-primary)' };
  return { background: `rgba(0,113,227,${alpha})`, color: 'var(--dsw-alias-label-primary)' };
}

function CaseDetailModal(props) {
  const { caseObj, status, store, t, onClose, onPractice, onMarkKnown, onResetCase } = props;
  const isCustom = !!caseObj.custom;
  const scramble = React.useMemo(
    () => CMLLCore.setupScramble(caseObj, 0, { randomEdges: store.settings.randomEdges !== false }).scramble,
    [caseObj.id, store.settings.randomEdges],
  );
  const nowTs = Date.now();
  const isUnseen = !status || status.bucket === 'unseen';
  const stabilityLabel = isUnseen
    ? '—'
    : (status.stabilityDays < 0.2 ? t('stats.shortConsolidate') : `${status.stabilityDays.toFixed(1)} ${t('stats.daysUnit')}`);
  const dueLabel = isUnseen ? '—' : formatDueText(status.dueAt, t, nowTs);
  const retentionLabel = isUnseen ? '—' : `${Math.round((status.retrievability || 0) * 100)}%`;

  const statPairs = status ? [
    { value: t(CMLLCore.BUCKET_LABEL_KEY[status.bucket] || 'bucket.unseen'), label: `${t('stats.successDays')} ${status.successDays || 0}/${CMLLCore.MASTERY_MIN_DAYS}` },
    { value: `${status.attempts}${status.accuracy == null ? '' : ` · ${status.accuracy}%`}`, label: t('stats.attemptsAccuracy') },
    { value: CMLLCore.fmtMs(status.avgExecMs), label: `${t('stats.avgExec')} / ${CMLLCore.fmtMs(status.bestExecMs)}` },
    { value: CMLLCore.fmtMs(status.avgRecogMs), label: `${t('stats.avgRecog')} / ${CMLLCore.fmtMs(status.bestRecogMs)}` },
    { value: stabilityLabel, label: `${t('stats.stability')} · ${t('stats.retention')} ${retentionLabel}` },
    { value: dueLabel, label: t('train.nextReview') },
  ] : [];
  const pairNodes = statPairs.map((pair, index) => h('div', { key: index, className: 'cmll-stat' },
    h('div', { className: 'cmll-stat-value', style: { fontSize: 16 } }, pair.value),
    h('div', { className: 'cmll-stat-label' }, pair.label)));
  return h(Modal, { onClose },
    h('div', { className: 'cmll-row' },
      h('div', { className: 'cmll-grow' },
        h('div', { className: 'cmll-kicker' }, `${caseGroupLabel(caseObj)} · ${t('stats.caseDetail')}`),
        h('h3', { className: 'cmll-h2', style: { fontSize: 22 } }, caseObj.name)),
      status && status.inWrongPool ? h('span', { className: 'cmll-badge-soft bad' }, t('stats.inWrongPool')) : null,
      status && !status.inWrongPool && status.due ? h('span', { className: 'cmll-badge-soft warn' }, t('stats.dueBadge')) : null,
      h(GroupBadge, { group: caseObj.group })),
    h('div', { style: { maxWidth: 230, margin: '8px auto 0' } },
      h(CaseSvg, {
        corner: isCustom ? null : cornerOf(caseObj),
        facelets: isCustom ? caseObj.facelets : undefined,
        view: store.settings.view === '3d' ? '3d' : 'net',
        palette: paletteOf(store),
        label: caseObj.name,
      })),
    h(AlgMoves, { alg: caseObj.alg }),
    h('div', { style: { marginTop: 8 } },
      h(CaseCue, { caseObj, showHints: store.settings.showHints !== false, t })),
    h('div', { style: { marginTop: 8 } },
      h(ScrambleHint, {
        scramble,
        label: t('scramble.setup') + (!isCustom && store.settings.randomEdges ? ` · ${t('scramble.randomTag')}` : ''),
        copyLabel: t('scramble.copy'),
      })),
    statPairs.length
      ? h('div', { className: 'cmll-stat-grid', style: { gridTemplateColumns: 'repeat(2,1fr)', marginTop: 12 } }, pairNodes)
      : null,
    h('div', { className: 'cmll-row wrap', style: { marginTop: 14, justifyContent: 'space-between', gap: 8 } },
      h('div', { className: 'cmll-row', style: { gap: 8 } },
        onPractice ? h(Btn, { variant: 'primary', icon: 'play', onClick: () => { onClose(); onPractice(caseObj.id); } }, t('stats.practiceThis')) : null,
        isUnseen && onMarkKnown
          ? h(Btn, { variant: 'ghost', icon: 'check', onClick: () => onMarkKnown(caseObj.id) }, t('stats.markKnown'))
          : (!isUnseen && onResetCase
            ? h(Btn, { variant: 'ghost', icon: 'refresh', onClick: () => onResetCase(caseObj.id) }, t('stats.resetCase'))
            : null)),
      h(Btn, { variant: 'ghost', onClick: onClose }, t('common.close'))));
}

function attemptBadge(attempt, t) {
  if (attempt.usedHint && attempt.grade === 'hint') {
    return h('span', { className: 'cmll-badge-soft warn' }, t('train.peekedBadge'));
  }
  if (attempt.grade === 'hard') {
    return h('span', { className: 'cmll-badge-soft warn' }, t('drill.stuck'));
  }
  if (attempt.correct && attempt.recogMs != null && attempt.recogMs > CMLLCore.RECOG_TARGET_MS) {
    return h('span', { className: 'cmll-badge-soft warn' }, t('q.slowBadge'));
  }
  return h('span', { className: 'cmll-badge-soft ' + (attempt.correct ? 'good' : 'bad') }, attempt.correct ? t('q.correct') : t('q.wrong'));
}

function StatsTab(props) {
  const { store, setStore, cases, casesById, t, goTab, practiceCase, pushToast } = props;
  const ov = React.useMemo(() => CMLLCore.overview(store, cases), [store, cases]);
  const summary = React.useMemo(() => CMLLCore.adaptiveQueueSummary(store, cases), [store, cases]);
  const groups = React.useMemo(() => CMLLCore.groupStats(store, cases), [store, cases]);
  const cmllCases = React.useMemo(() => cases.filter((c) => !c.custom), [cases]);
  const grid = React.useMemo(() => CMLLCore.caseGrid(store, cmllCases), [store, cmllCases]);
  const customSummaries = React.useMemo(() => CMLLCore.customSetSummaries(store), [store]);
  const activity = React.useMemo(() => CMLLCore.activitySeries(store, Date.now(), 14), [store]);
  const wrong = React.useMemo(() => CMLLCore.recentWrong(store, cases, 6), [store, cases]);
  const recent = React.useMemo(() => CMLLCore.recentAttempts(store, cases, 10), [store, cases]);
  const [selected, setSelected] = React.useState(null);
  const solves = (store.solves || []).slice(-8).reverse();
  const ao5 = CMLLCore.solveAverage(store, 5);
  const ao12 = CMLLCore.solveAverage(store, 12);
  const maxQuestions = Math.max(1, ...activity.map((day) => day.questions));
  const totalMinutes = Object.keys(store.days || {}).reduce((acc, key) => acc + (store.days[key].minutes || 0), 0);

  const timeStat = (ov.avgExecMs != null || ov.avgRecogMs != null)
    ? {
      label: ov.avgExecMs != null ? t('stats.avgExec') : t('stats.avgRecog'),
      value: CMLLCore.fmtMs(ov.avgExecMs != null ? ov.avgExecMs : ov.avgRecogMs),
      sub: ov.avgExecMs != null && ov.avgRecogMs != null ? `${t('stats.avgRecog')} ${CMLLCore.fmtMs(ov.avgRecogMs)}` : t('stats.ema'),
    }
    : {
      label: t('stats.timeTrained'),
      value: `${totalMinutes} ${t('stats.minutes')}`,
      sub: t('stats.allTime'),
    };

  const statCards = [
    { label: t('stats.accuracy'), value: ov.accuracy == null ? '—' : `${ov.accuracy}%`, sub: `${ov.correct}/${ov.attempts}` },
    timeStat,
    { label: t('stats.learned'), value: `${ov.learned}/${ov.total}`, sub: `${t('stats.mastered')} ${ov.mastered}` },
    { label: t('stats.dueReviews'), value: String(ov.dueCount || 0), sub: `${t('stats.wrongPool')} ${ov.wrongCount}` },
    { label: t('stats.today'), value: String(ov.today.questions || 0), sub: `${ov.minutesToday} ${t('stats.minutes')}` },
    { label: t('stats.total'), value: String(ov.attempts), sub: `${t('stats.questions')} · ${totalMinutes} ${t('stats.minutes')}` },
    { label: t('stats.streak'), value: String(ov.streak.current), sub: `${t('stats.best')} ${ov.streak.best}` },
    { label: t('stats.wrongPool'), value: String(ov.wrongCount), sub: t('stats.wrongHint') },
  ];
  const statCardNodes = statCards.map((card, index) => h('div', { key: index, className: 'cmll-stat' },
    h('div', { className: 'cmll-stat-value' }, card.value),
    h('div', { className: 'cmll-stat-label' }, card.label, h('span', { style: { opacity: .6 } }, ` · ${card.sub}`))));

  const groupBars = groups.map((group) => {
    const meta = CMLLCore.GROUP_BY_KEY[group.key];
    const percent = group.total ? Math.round((group.learned / group.total) * 100) : 0;
    return h('div', { key: group.key, className: 'cmll-bar-row' },
      h('span', { style: { display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800, fontSize: 11.5 } },
        h('i', { className: 'cmll-group-dot', style: { background: meta.color, width: 8, height: 8, borderRadius: '50%', display: 'inline-block' } }),
        group.key),
      h('div', { className: 'cmll-bar', title: `${group.learned}/${group.total}` },
        h('i', { style: { width: `${percent}%`, background: `linear-gradient(90deg,${meta.color},${meta.color2})` } })),
      h('span', { className: 'cmll-small cmll-muted cmll-num', style: { textAlign: 'right' } },
        `${group.learned}/${group.total}${group.accuracy != null ? ` · ${group.accuracy}%` : ''}`));
  });

  const stageRows = CMLLCore.CURRICULUM_STAGES.map((stage) => {
    const stageCases = stage.cases.map((id) => casesById[id]).filter(Boolean);
    const doneCount = stageCases.filter((c) => store.stats[c.id] && store.stats[c.id].bucket !== 'unseen').length;
    const tiles = stageCases.map((c) => {
      const st = CMLLCore.caseStatus(store, c.id);
      let statusCls = st.bucket === 'mastered' ? 'mastered' : st.bucket === 'learning' ? 'learning' : 'unseen';
      if (st.bucket !== 'unseen' && st.due) statusCls += ' due';
      if (summary.nextLearnId === c.id) statusCls += ' next';
      return h('button', {
        key: c.id,
        type: 'button',
        className: `cmll-case-dot ${statusCls}`,
        style: { width: 'auto', minWidth: 26, height: 22, padding: '0 6px', cursor: 'pointer', font: 'inherit', fontSize: 10 },
        title: `${c.name} · ${c.group}`,
        onClick: () => setSelected(c),
      }, c.name);
    });
    return h('div', { key: stage.key, className: 'cmll-stage-row' },
      h('div', { className: 'cmll-stage-label' },
        h('b', null, stage.key === 'base' ? t('stats.stageBase') : `${stage.key} ${t('stats.group')}`),
        h('span', { className: 'cmll-tiny cmll-muted cmll-num' }, `${doneCount}/${stageCases.length}`)),
      h('div', { className: 'cmll-day-cases', style: { marginTop: 0 } }, tiles));
  });

  const heatCells = grid.map((entry) => h('button', {
    key: entry.case.id,
    type: 'button',
    className: 'cmll-heat-cell',
    style: Object.assign({ border: '1px solid var(--dsw-alias-border-l1)', cursor: 'pointer' }, caseHeatStyle(entry.status)),
    title: `${entry.case.name} · ${entry.case.group} · ${entry.status.attempts} ${t('stats.questions')} · ${entry.status.accuracy == null ? '—' : entry.status.accuracy + '%'} · ${t('drill.exec')} ${CMLLCore.fmtMs(entry.status.avgExecMs)}`,
    onClick: () => setSelected(entry.case),
  }, entry.case.name));

  const activityCols = activity.map((day, index) => {
    const height = Math.max(2, Math.round((day.questions / maxQuestions) * 100));
    const isToday = index === activity.length - 1;
    return h('div', {
      key: day.date,
      className: 'cmll-act-col' + (isToday ? ' today' : ''),
      title: `${day.date} · ${day.questions} ${t('stats.questions')} · ${day.minutes} ${t('stats.minutes')}`,
    },
    h('div', { className: 'cmll-act-bar', style: { height: `${height}%` } }),
    h('div', { className: 'cmll-act-label' }, isToday ? t('stats.todayShort') : day.date.slice(5)));
  });

  const wrongRows = wrong.map((row) => h('tr', { key: row.id },
    h('td', null, h('b', null, row.case.name)),
    h('td', null, row.case.group),
    h('td', null, String(row.entry.count || 0)),
    h('td', null, h('button', {
      type: 'button',
      className: 'cmll-badge-soft',
      style: { cursor: 'pointer' },
      onClick: () => setSelected(row.case),
    }, t('stats.view')))));
  const wrongTable = wrong.length
    ? h('table', { className: 'cmll-table', style: { marginTop: 8 } },
      h('thead', null, h('tr', null,
        h('th', null, t('stats.case')),
        h('th', null, t('stats.group')),
        h('th', null, t('stats.missCount')),
        h('th', null, t('stats.actions')))),
      h('tbody', null, wrongRows))
    : h(EmptyState, { icon: 'check', title: t('stats.noWrong') });

  const solveRows = solves.map((solve, index) => h('tr', { key: `${solve.ts}-${index}` },
    h('td', null, String(index + 1)),
    h('td', null, h('b', null, CMLLCore.fmtMs(solve.totalMs))),
    h('td', null, solve.cmllMs ? CMLLCore.fmtMs(solve.cmllMs) : '—'),
    h('td', null, solve.stuck || '—')));
  const solveCard = solves.length
    ? h('section', { className: 'cmll-card' },
      h('div', { className: 'cmll-row' },
        h('h3', { className: 'cmll-h2 cmll-grow' }, t('stats.solvesTitle')),
        ao5 ? h('span', { className: 'cmll-badge-soft' }, `ao5 ${CMLLCore.fmtMs(ao5)}`) : null,
        ao12 ? h('span', { className: 'cmll-badge-soft' }, `ao12 ${CMLLCore.fmtMs(ao12)}`) : null),
      h('table', { className: 'cmll-table', style: { marginTop: 8 } },
        h('thead', null, h('tr', null,
          h('th', null, '#'),
          h('th', null, t('stats.solveTime')),
          h('th', null, t('stats.cmll')),
          h('th', null, t('stats.stuck')))),
        h('tbody', null, solveRows)))
    : null;

  const recentRows = recent.map((row, index) => h('tr', { key: `${row.attempt.ts}-${index}` },
    h('td', { className: 'cmll-muted' }, new Date(row.attempt.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })),
    h('td', null, h('b', null, row.case.name)),
    h('td', null, attemptBadge(row.attempt, t)),
    h('td', null, CMLLCore.fmtMs(row.attempt.recogMs)),
    h('td', null, row.attempt.execMs == null ? '—' : CMLLCore.fmtMs(row.attempt.execMs)),
    h('td', null, CMLLCore.aufLabel(row.attempt.auf) || '—')));
  const recentTable = recent.length
    ? h('table', { className: 'cmll-table', style: { marginTop: 8 } },
      h('thead', null, h('tr', null,
        h('th', null, t('stats.time')),
        h('th', null, t('stats.case')),
        h('th', null, t('stats.result')),
        h('th', null, t('drill.decision')),
        h('th', null, t('drill.exec')),
        h('th', null, 'AUF'))),
      h('tbody', null, recentRows))
    : h(EmptyState, { icon: 'chart', title: t('stats.noRecent') });

  const nextCaseObj = summary.nextLearnId ? casesById[summary.nextLearnId] : null;

  return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },
    h('section', { className: 'cmll-stat-grid' }, statCardNodes),
    h('section', { className: 'cmll-card' },
      h('div', { className: 'cmll-row wrap' },
        h('div', { className: 'cmll-grow' },
          h('div', { className: 'cmll-kicker' }, t('stats.queueKicker')),
          h('h3', { className: 'cmll-h2' }, t('stats.queueTitle'))),
        nextCaseObj
          ? h('span', { className: 'cmll-badge-soft brand' }, `${t('train.nextLearn')}: ${nextCaseObj.name}`)
          : h('span', { className: 'cmll-badge-soft good' }, t('train.allUnlocked'))),
      h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 4 } }, t('stats.queueHint')),
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 } }, stageRows)),
    h('section', { className: 'cmll-card' },
      h('div', { className: 'cmll-row' },
        h('div', { className: 'cmll-grow' },
          h('div', { className: 'cmll-kicker' }, t('stats.groupsKicker')),
          h('h3', { className: 'cmll-h2' }, t('stats.groupsTitle'))),
        h('span', { className: 'cmll-small cmll-muted' }, t('stats.groupsHint'))),
      h('div', { className: 'cmll-bars', style: { marginTop: 12 } }, groupBars)),
    customSummaries.length
      ? h('section', { className: 'cmll-card' },
        h('div', { className: 'cmll-row wrap' },
          h('div', { className: 'cmll-grow' },
            h('div', { className: 'cmll-kicker' }, t('stats.customKicker')),
            h('h3', { className: 'cmll-h2' }, t('stats.customTitle'))),
          h('span', { className: 'cmll-small cmll-muted' }, t('stats.customHint'))),
        h('div', { className: 'cmll-custom-stats' },
          customSummaries.map((item) => h('div', { key: item.id, className: 'cmll-custom-stat-row' },
            h('div', { className: 'cmll-grow', style: { minWidth: 0 } },
              h('div', { className: 'cmll-row', style: { gap: 8 } },
                h('b', { style: { fontSize: 12.5 } }, item.name),
                h('span', { className: 'cmll-badge-soft ' + (item.enabled ? 'good' : '') }, item.enabled ? t('custom.enabled') : t('custom.disabled')),
                item.groups.length
                  ? h('span', { className: 'cmll-tiny cmll-muted' }, item.groups.slice(0, 4).join(' / ') + (item.groups.length > 4 ? ' …' : ''))
                  : null),
              item.description
                ? h('div', { className: 'cmll-tiny cmll-muted', style: { marginTop: 2 } }, item.description)
                : null),
            h('div', { className: 'cmll-custom-stat-nums' },
              h('span', null, `${t('stats.learned')} ${item.learned}/${item.total}`),
              h('span', null, `${t('stats.dueReviews')} ${item.due}`),
              h('span', null, `${t('stats.accuracy')} ${item.accuracy == null ? '—' : item.accuracy + '%'}`))))))
      : null,
    h('section', { className: 'cmll-card' },
      h('div', { className: 'cmll-row wrap' },
        h('div', { className: 'cmll-grow' },
          h('div', { className: 'cmll-kicker' }, t('stats.heatKicker')),
          h('h3', { className: 'cmll-h2' }, t('stats.heatTitle'))),
        h('div', { className: 'cmll-heat-legend' },
          h('span', null, h('i', { className: 'cmll-legend-dot', style: { background: 'var(--dsw-alias-bg-layer-2)' } }), t('bucket.unseen')),
          h('span', null, h('i', { className: 'cmll-legend-dot', style: { background: 'rgba(0,113,227,.4)' } }), t('bucket.learning')),
          h('span', null, h('i', { className: 'cmll-legend-dot', style: { background: 'rgba(255,149,0,.55)' } }), t('stats.dueBadge')),
          h('span', null, h('i', { className: 'cmll-legend-dot', style: { background: 'rgba(52,199,89,.5)' } }), t('bucket.mastered')),
          h('span', null, h('i', { className: 'cmll-legend-dot', style: { background: 'rgba(255,59,48,.5)' } }), t('stats.inWrongPool')))),
      h('div', { className: 'cmll-heat', style: { marginTop: 12 } }, heatCells)),
    h('section', { className: 'cmll-card' },
      h('div', { className: 'cmll-row' },
        h('div', { className: 'cmll-grow' },
          h('div', { className: 'cmll-kicker' }, t('stats.activityKicker')),
          h('h3', { className: 'cmll-h2' }, t('stats.activityTitle'))),
        h('span', { className: 'cmll-small cmll-muted' }, t('stats.activityHint'))),
      h('div', { className: 'cmll-activity', style: { marginTop: 12 } }, activityCols)),
    h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 14 } },
      h('section', { className: 'cmll-card' },
        h('div', { className: 'cmll-row' },
          h('h3', { className: 'cmll-h2 cmll-grow' }, t('stats.wrongTitle')),
          h('span', { className: 'cmll-badge-soft bad' }, String(Object.keys(store.wrongPool || {}).length))),
        wrongTable,
        h('div', { className: 'cmll-row', style: { marginTop: 10 } },
          h(Btn, { variant: 'soft', icon: 'shuffle', onClick: () => goTab('train') }, t('stats.practiceWrong')))),
      solveCard),
    h('section', { className: 'cmll-card' },
      h('h3', { className: 'cmll-h2' }, t('stats.recentTitle')),
      recentTable),
    selected ? h(CaseDetailModal, {
      caseObj: selected,
      status: CMLLCore.caseStatus(store, selected.id),
      store,
      t,
      onClose: () => setSelected(null),
      onPractice: practiceCase,
      onMarkKnown: (id) => {
        setStore((prev) => CMLLCore.markCaseKnown(prev, id, Date.now()));
        if (pushToast) pushToast(t('train.markedKnownToast').replace('{name}', selected.name), 'good', 'check');
      },
      onResetCase: (id) => {
        setStore((prev) => CMLLCore.resetCaseProgress(prev, id));
        if (pushToast) pushToast(t('stats.caseResetToast').replace('{name}', selected.name), 'good', 'refresh');
      },
    }) : null);
}
