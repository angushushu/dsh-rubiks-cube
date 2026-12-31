/**
 * CMLL trainer — shared UI primitives.
 * Rendered as React elements; no dependency on Harness Client packages.
 */

const ICON_PATHS = {
  cube: [
    'M12 2.6 21 7v10l-9 4.4L3 17V7l9-4.4Z',
    'M3 7l9 4.4L21 7',
    'M12 11.4V21.4',
  ],
  target: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z', 'M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z'],
  bolt: ['M13.2 2.5 5.6 13.2h4.9l-1.7 8.3 7.6-10.7h-4.9l1.7-8.3Z'],
  calendar: ['M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z', 'M8 3v4M16 3v4M4 9h16', 'M8 13h3M13 13h3M8 17h3'],
  chart: ['M4 20V10M10 20V4M16 20v-7M22 20H2'],
  gear: ['M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Z', 'M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.9 19.3a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.7 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15.1 4.7a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.09a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09A1.7 1.7 0 0 0 19.4 15Z'],
  play: ['M8 5.2v13.6L19 12 8 5.2Z'],
  pause: ['M8 5h3v14H8zM13 5h3v14h-3z'],
  check: ['M4.5 12.5l5 5 10-11'],
  copy: ['M9 9h9.5v11H9z', 'M6 15H4.5V4H13v2.5'],
  close: ['M6 6l12 12M18 6L6 18'],
  flame: ['M12 22c4.4 0 7-2.7 7-6.4 0-2.5-1.3-4.7-3-6.4-.4 1.4-1.2 2.4-2.3 3 .2-2.7-.9-6-3.4-8.2 0 3-1.1 4.6-2.6 6.4-1.2 1.4-1.7 3-1.7 5.2C6 19.3 8.6 22 12 22Z'],
  star: ['M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.3 6.5 20.2l1.1-6.2L3 9.6l6.3-.9L12 3Z'],
  clock: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M12 7.5V12l3.2 2'],
  arrow: ['M5 12h14M13 6l6 6-6 6'],
  skip: ['M6 5l9 7-9 7V5Z', 'M18 5v14'],
  volume: ['M4 9v6h3.5L13 20V4L7.5 9H4Z', 'M16.5 8.5a5 5 0 0 1 0 7', 'M19 6a8.5 8.5 0 0 1 0 12'],
  download: ['M12 3v12M7 10l5 5 5-5', 'M4 20h16'],
  upload: ['M12 21V9M7 14l5-5 5 5', 'M4 4h16'],
  refresh: ['M20 11a8 8 0 1 0-2.3 5.7', 'M20 5v6h-6'],
  trophy: ['M8 4h8v5a4 4 0 0 1-8 0V4Z', 'M8 5H4.5v2A3.5 3.5 0 0 0 8 10.5M16 5h3.5v2A3.5 3.5 0 0 1 16 10.5', 'M12 13v4M8.5 21h7M10 17h4v4h-4z'],
  sparkles: ['M12 3l1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1L6.5 8.5l4.1-1.4L12 3Z', 'M18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z', 'M5.5 14.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6.6-1.7Z'],
  keyboard: ['M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z', 'M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M7 14h10'],
  shuffle: ['M3 7h4l3 5 3 5h5', 'M3 17h4l3-5 3-5h5', 'M18 3l3 4-3 4M18 13l3 4-3 4'],
  info: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M12 11v6M12 7.5h.01'],
  moon: ['M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z'],
  dot: ['M12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z'],
};

function Icon(props) {
  const name = props.name || 'cube';
  const size = props.size || 18;
  const paths = ICON_PATHS[name] || ICON_PATHS.cube;
  const filled = name === 'play' || name === 'pause' || name === 'flame' || name === 'star' || name === 'bolt' || name === 'skip' || name === 'trophy';
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: filled ? 'currentColor' : 'none',
      stroke: 'currentColor',
      strokeWidth: filled ? 0 : 1.8,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': true,
      style: { display: 'block', flex: '0 0 auto' },
    },
    paths.map((d, i) => React.createElement('path', { key: i, d })),
  );
}

function Btn(props) {
  const variant = props.variant ? ` ${props.variant}` : '';
  const size = props.big ? ' big' : '';
  const cls = `cmll-btn${variant}${size}${props.className ? ` ${props.className}` : ''}`;
  const rest = Object.assign({}, props);
  delete rest.variant;
  delete rest.big;
  delete rest.icon;
  delete rest.className;
  delete rest.children;
  return React.createElement(
    'button',
    Object.assign({ type: 'button', className: cls }, rest),
    props.icon ? Icon({ name: props.icon, size: props.iconSize || 16 }) : null,
    props.children,
  );
}

function Chip(props) {
  const cls = `cmll-chip${props.tone ? ` ${props.tone}` : ''}`;
  return React.createElement('span', { className: cls, title: props.title },
    props.icon ? Icon({ name: props.icon, size: 13 }) : null,
    props.children);
}

/** Resolved sticker palette for the current settings. */
function paletteOf(store) {
  return CMLLCore.paletteFromSettings(store && store.settings);
}

/** Copy text to the clipboard with a legacy fallback; resolves to a boolean. */
function copyText(text) {
  const fallback = () => {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return !!ok;
    } catch (error) {
      return false;
    }
  };
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallback());
    }
  } catch (error) {
    /* fall through */
  }
  return Promise.resolve(fallback());
}

/**
 * Small case illustration.
 * Views:
 *  - `net`  folded top view (U face + the four top side rows)
 *  - `3d`   real cube with perspective; drag to orbit, double-click to reset
 *  - `iso`  legacy pseudo-3D (kept for tests)
 */
function CaseSvg(props) {
  const corner = props.corner;
  const facelets = props.facelets;
  const faceletKey = typeof facelets === 'string' ? facelets : (Array.isArray(facelets) ? facelets.join('') : '');
  const hasFacelets = faceletKey.length === 54;
  const view = props.view || '3d';
  const palette = props.palette || 'anki';
  const auf = props.auf || 0;
  const interactive = view === '3d' && props.interactive !== false;
  const defaultYaw = typeof props.yaw === 'number' ? props.yaw : -0.55;
  const defaultPitch = typeof props.pitch === 'number' ? props.pitch : 0.5;
  const [orbit, setOrbit] = React.useState(null);
  const [dragging, setDragging] = React.useState(false);
  const dragRef = React.useRef(null);
  const uid = React.useRef(null);
  if (uid.current == null) uid.current = `cmllg${Math.random().toString(36).slice(2, 9)}`;
  const yaw = orbit ? orbit.yaw : defaultYaw;
  const pitch = orbit ? orbit.pitch : defaultPitch;
  const permKey = corner && corner.perm ? corner.perm.join(',') : '';
  const twistKey = corner && corner.twist ? corner.twist.join(',') : '';
  const paletteKey = CMLLCore.paletteKey(palette);
  const layout = React.useMemo(
    () => (hasFacelets
      ? CMLLCore.faceletCaseView(faceletKey, view, palette, { yaw, pitch })
      : CMLLCore.caseView(corner, view, palette, { yaw, pitch })),
    [hasFacelets, faceletKey, permKey, twistKey, view, paletteKey, yaw, pitch],
  );

  React.useEffect(() => {
    if (!props.autoRotate || view !== '3d' || dragging) return undefined;
    let raf = 0;
    let last = 0;
    const loop = (time) => {
      if (time - last > 45) {
        last = time;
        setOrbit((previous) => {
          const base = previous || { yaw: defaultYaw, pitch: defaultPitch };
          return { yaw: base.yaw + 0.0055, pitch: base.pitch };
        });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [props.autoRotate, view, dragging, defaultYaw, defaultPitch]);

  const onPointerDown = (event) => {
    if (!interactive) return;
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch (error) { /* ignore */ }
    dragRef.current = { x: event.clientX, y: event.clientY, yaw, pitch };
    setDragging(true);
  };
  const onPointerMove = (event) => {
    if (!interactive || !dragRef.current) return;
    const dx = event.clientX - dragRef.current.x;
    const dy = event.clientY - dragRef.current.y;
    setOrbit({
      yaw: dragRef.current.yaw + dx * 0.012,
      pitch: CMLLCore.clamp(dragRef.current.pitch + dy * 0.01, -1.25, 1.25),
    });
  };
  const endDrag = (event) => {
    if (!interactive || !dragRef.current) return;
    dragRef.current = null;
    setDragging(false);
    try { event.currentTarget.releasePointerCapture(event.pointerId); } catch (error) { /* ignore */ }
  };
  const resetView = () => setOrbit(null);

  if (!(hasFacelets || corner) || !layout) return null;
  const children = [];
  if (layout.kind === 'cube3d') {
    layout.baseFaces.forEach((face) => {
      children.push(React.createElement('polygon', {
        key: face.key,
        points: face.points,
        fill: face.fill,
        stroke: 'none',
      }));
    });
    layout.stickers.forEach((sticker) => {
      children.push(React.createElement('polygon', {
        key: sticker.key,
        points: sticker.points,
        fill: sticker.fill,
        stroke: 'none',
        strokeLinejoin: 'round',
      }));
    });
  } else if (layout.kind === 'facelet-net') {
    layout.cells.forEach((cell, index) => {
      children.push(React.createElement('rect', {
        key: `fc${index}`,
        x: cell.x,
        y: cell.y,
        width: cell.w,
        height: cell.h,
        rx: cell.rx || 0,
        fill: cell.fill,
        stroke: CMLLCore.STICKER_STROKE,
        strokeWidth: 2.2,
        strokeLinejoin: 'round',
      }));
    });
  } else if (layout.cells) {
    layout.cells.forEach((cell, index) => {
      const unknown = cell.kind !== 'corner';
      children.push(React.createElement('rect', {
        key: `c${index}`,
        x: cell.x,
        y: cell.y,
        width: cell.w,
        height: cell.h,
        rx: 0,
        fill: cell.color,
        stroke: CMLLCore.STICKER_STROKE,
        strokeWidth: 2.4,
        opacity: unknown ? 0.92 : 1,
      }));
    });
  } else if (layout.polys) {
    layout.polys.forEach((poly, index) => {
      children.push(React.createElement('polygon', {
        key: `p${index}`,
        points: poly.points.map((point) => `${point[0].toFixed(1)},${point[1].toFixed(1)}`).join(' '),
        fill: poly.fill,
        stroke: CMLLCore.STICKER_STROKE,
        strokeWidth: 2.2,
        strokeLinejoin: 'round',
        opacity: poly.opacity == null ? 1 : poly.opacity,
      }));
    });
    if (layout.outline) {
      children.push(React.createElement('polygon', {
        key: 'outline',
        points: layout.outline,
        fill: 'none',
        stroke: CMLLCore.STICKER_STROKE,
        strokeWidth: 4,
        strokeLinejoin: 'round',
        opacity: 0.9,
      }));
    }
  }
  if (auf && view !== '3d') {
    children.push(React.createElement('g', {
      key: 'auf',
      className: 'cmll-auf-hint',
      style: { transformOrigin: view === 'net' ? '160px 160px' : '160px 100px', animation: 'cmll-rotate-hint 2.6s linear infinite' },
    }, React.createElement('path', {
      d: view === 'net'
        ? 'M160 34a126 126 0 0 1 86 35'
        : 'M160 20a118 118 0 0 1 78 31',
      fill: 'none',
      stroke: '#ff9500',
      strokeWidth: 4,
      strokeLinecap: 'round',
      strokeDasharray: '3 9',
    })));
  }
  const svgProps = {
    viewBox: layout.viewBox || '0 0 320 320',
    className: `cmll-case-svg cmll-case-${view}${props.className ? ` ${props.className}` : ''}${dragging ? ' is-dragging' : ''}`,
    role: 'img',
    'aria-label': props.label || 'case',
  };
  if (interactive) {
    svgProps.onPointerDown = onPointerDown;
    svgProps.onPointerMove = onPointerMove;
    svgProps.onPointerUp = endDrag;
    svgProps.onPointerCancel = endDrag;
    svgProps.onDoubleClick = resetView;
    svgProps.style = { touchAction: 'none', cursor: dragging ? 'grabbing' : 'grab' };
  }
  return React.createElement('svg', svgProps,
    view !== '3d' ? React.createElement('defs', null,
      React.createElement('linearGradient', { id: `${uid.current}-sheen`, x1: '0', y1: '0', x2: '1', y2: '1' },
        React.createElement('stop', { offset: '0', stopColor: '#fff', stopOpacity: '0.22' }),
        React.createElement('stop', { offset: '0.55', stopColor: '#fff', stopOpacity: '0' }),
        React.createElement('stop', { offset: '1', stopColor: '#fff', stopOpacity: '0.12' }))) : null,
    children);
}

/** One-line scramble with a copy button (variants: default | 'slot' | 'mini'). */
function ScrambleHint(props) {
  const scramble = CMLLCore.simplifyAlgText(props.scramble || '');
  const tokens = scramble.split(/\s+/).filter(Boolean);
  const [copied, setCopied] = React.useState(false);
  const onCopy = () => {
    copyText(scramble).then((ok) => {
      if (!ok) return;
      setCopied(true);
      if (props.onCopied) props.onCopied();
      setTimeout(() => setCopied(false), 1600);
    });
  };
  const copyBtn = React.createElement('button', {
    type: 'button',
    className: 'cmll-scramble-copy' + (copied ? ' copied' : ''),
    onClick: onCopy,
    title: props.copyLabel || 'Copy',
  }, Icon({ name: copied ? 'check' : 'copy', size: 13 }), props.copyLabel || 'Copy');

  if (props.variant === 'mini') {
    return React.createElement('div', { className: 'cmll-mini-setup' },
      React.createElement('span', { style: { minWidth: 0, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' } },
        React.createElement('span', null, props.label || 'Scramble'),
        React.createElement('code', null, scramble)),
      copyBtn);
  }

  return React.createElement('div', { className: 'cmll-scramble' + (props.variant === 'slot' ? ' is-slot' : '') },
    React.createElement('div', { className: 'cmll-scramble-head' },
      React.createElement('span', { className: 'cmll-scramble-label' }, props.label || 'Scramble'),
      copyBtn),
    React.createElement('div', { className: 'cmll-scramble-tokens' },
      tokens.map((token, index) => React.createElement('span', { key: index, className: 'cmll-scramble-move' }, token))));
}

/** Circular progress ring. */
function Ring(props) {
  const size = props.size || 92;
  const stroke = props.stroke || 8;
  const pct = CMLLCore.clamp(props.pct || 0, 0, 100);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return React.createElement('div', {
    className: 'cmll-ring',
    style: { width: size, height: size, color: props.color || 'var(--dsw-alias-brand-primary)' },
  },
  React.createElement('svg', { width: size, height: size, viewBox: `0 0 ${size} ${size}`, 'aria-hidden': true },
    React.createElement('circle', { cx: size / 2, cy: size / 2, r, fill: 'none', stroke: 'var(--dsw-alias-bg-layer-2)', strokeWidth: stroke }),
    React.createElement('circle', {
      cx: size / 2,
      cy: size / 2,
      r,
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: stroke,
      strokeLinecap: 'round',
      strokeDasharray: `${c} ${c}`,
      strokeDashoffset: offset,
    })),
  React.createElement('div', { className: 'cmll-ring-val' }, props.children));
}

function Confetti(props) {
  const run = props.run || 0;
  const count = props.count || 52;
  const pieces = React.useMemo(() => {
    const colors = ['#0071e3', '#34c759', '#ff9500', '#af52de', '#ff2d55', '#5ac8fa', '#ffcc00'];
    const out = [];
    for (let i = 0; i < count; i += 1) {
      out.push({
        left: `${Math.round(Math.random() * 100)}%`,
        delay: `${(Math.random() * 0.5).toFixed(2)}s`,
        duration: `${(1.6 + Math.random() * 1.8).toFixed(2)}s`,
        dx: `${Math.round((Math.random() - 0.5) * 220)}px`,
        rot: `${Math.round(Math.random() * 900 - 450)}deg`,
        color: colors[i % colors.length],
        width: `${6 + Math.round(Math.random() * 6)}px`,
        height: `${9 + Math.round(Math.random() * 9)}px`,
      });
    }
    return out;
  }, [run, count]);
  if (!run) return null;
  return React.createElement('div', { className: 'cmll-celebrate', key: run, 'aria-hidden': true },
    pieces.map((p, i) => React.createElement('i', {
      key: i,
      className: 'cmll-confetti',
      style: {
        left: p.left,
        width: p.width,
        height: p.height,
        background: p.color,
        animationDelay: p.delay,
        animationDuration: p.duration,
        '--dx': p.dx,
        '--rot': p.rot,
      },
    })));
}

/** WebAudio bleeps; created lazily on the first user interaction. */
function useSound(enabled) {
  const ref = React.useRef(null);
  const play = React.useCallback((kind) => {
    if (!enabled) return;
    try {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return;
      if (!ref.current) ref.current = new Ctor();
      const ac = ref.current;
      if (ac.state === 'suspended') ac.resume();
      const now = ac.currentTime;
      const schedule = (freqs, type, dur, gainValue, spread) => {
        freqs.forEach((f, i) => {
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = type || 'sine';
          osc.frequency.setValueAtTime(f, now + i * spread);
          gain.gain.setValueAtTime(0.0001, now + i * spread);
          gain.gain.exponentialRampToValueAtTime(gainValue || 0.08, now + i * spread + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * spread + dur);
          osc.connect(gain).connect(ac.destination);
          osc.start(now + i * spread);
          osc.stop(now + i * spread + dur + 0.02);
        });
      };
      if (kind === 'correct') schedule([880, 1318], 'sine', 0.12, 0.07, 0.055);
      else if (kind === 'wrong') schedule([196, 164], 'sawtooth', 0.16, 0.045, 0.06);
      else if (kind === 'combo') schedule([988, 1244, 1568], 'triangle', 0.1, 0.05, 0.045);
      else if (kind === 'level') schedule([523, 659, 784, 1046], 'sine', 0.2, 0.09, 0.1);
      else if (kind === 'done') schedule([523, 659, 784, 1046, 1318], 'sine', 0.28, 0.08, 0.09);
      else if (kind === 'tick') schedule([1200], 'square', 0.04, 0.03, 0);
    } catch (e) {
      /* audio is optional */
    }
  }, [enabled]);
  React.useEffect(() => () => {
    if (ref.current) {
      try { ref.current.close(); } catch (e) { /* ignore */ }
      ref.current = null;
    }
  }, []);
  return play;
}

/** Redraw clock: returns Date.now() at ~10 fps while active. */
function useTicker(active, fps) {
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    if (!active) return undefined;
    let raf = 0;
    let last = 0;
    const minDelta = 1000 / (fps || 10);
    const loop = () => {
      const t = Date.now();
      if (t - last >= minDelta) {
        last = t;
        setNow(t);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, fps]);
  return now;
}

function Modal(props) {
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && props.onClose) {
        e.stopPropagation();
        props.onClose();
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [props.onClose]);
  return React.createElement('div', {
    className: 'cmll-overlay',
    onMouseDown: (e) => { if (e.target === e.currentTarget && props.onClose) props.onClose(); },
    role: 'dialog',
    'aria-modal': 'true',
  }, React.createElement('div', { className: 'cmll-modal' + (props.className ? ` ${props.className}` : '') }, props.children));
}

function Switch(props) {
  return React.createElement('button', {
    type: 'button',
    role: 'switch',
    'aria-checked': props.checked ? 'true' : 'false',
    'aria-label': props.label,
    className: 'cmll-switch',
    onClick: () => props.onChange(!props.checked),
  });
}

function Seg(props) {
  return React.createElement('div', { className: 'cmll-seg', role: 'tablist' },
    (props.options || []).map((opt) => React.createElement('button', {
      key: opt.value,
      type: 'button',
      role: 'tab',
      'aria-selected': props.value === opt.value,
      className: props.value === opt.value ? 'on' : '',
      onClick: () => props.onChange(opt.value),
    }, opt.label)));
}

/** Compact flat / 3D view switch used on training cards. */
function ViewSwitch(props) {
  const settings = props.settings || {};
  const change = (value) => {
    if (!props.setStore) return;
    props.setStore((prev) => Object.assign({}, prev, {
      settings: Object.assign({}, prev.settings, { view: value }),
    }));
  };
  return React.createElement(Seg, {
    value: settings.view === 'net' ? 'net' : '3d',
    onChange: change,
    options: [
      { value: 'net', label: props.t('view.net') },
      { value: '3d', label: props.t('view.cube3d') },
    ],
  });
}

function GroupBadge(props) {
  const group = CMLLCore.GROUP_BY_KEY[props.group];
  return React.createElement('span', {
    className: 'cmll-group-tag',
    style: { borderColor: group ? `${group.color}66` : undefined },
    title: props.title,
  },
  React.createElement('i', { className: 'cmll-group-dot', style: { background: group ? group.color : '#94a3b8' } }),
  props.group);
}

function AlgMoves(props) {
  const chunks = CMLLCore.algChunks(props.alg || '');
  const aufPrefix = props.auf ? CMLLCore.aufLabel(props.auf) : '';
  return React.createElement('div', { className: 'cmll-alg' },
    aufPrefix
      ? React.createElement('span', { className: 'cmll-alg-chunk is-auf' },
        React.createElement('span', { className: 'cmll-chunk-tag' }, 'AUF'),
        React.createElement('span', { className: 'cmll-chunk-moves' },
          React.createElement('span', { className: 'cmll-move' }, aufPrefix)))
      : null,
    chunks.map((chunk, cIdx) => React.createElement('span', {
      key: cIdx,
      className: 'cmll-alg-chunk' + (chunk.label ? ' is-trigger' : ''),
    },
    chunk.label ? React.createElement('span', { className: 'cmll-chunk-tag' }, chunk.label) : null,
    React.createElement('span', { className: 'cmll-chunk-moves' },
      chunk.tokens.map((m, i) => React.createElement('span', {
        key: i,
        className: `cmll-move${m.indexOf("'") >= 0 ? ' prime' : ''}${/2/.test(m) ? ' two' : ''}`,
      }, m))))));
}

function CaseCue(props) {
  const { caseObj, showHints, t } = props;
  if (showHints === false || !caseObj || !caseObj.name || caseObj.custom) return null;
  const key = `cue.${caseObj.name}`;
  const text = t(key);
  if (!text || text === key) return null;
  return React.createElement('div', { className: 'cmll-cue-box' },
    React.createElement('span', { className: 'cmll-cue-label' }, Icon({ name: 'sparkles', size: 13 }), t('train.cueLabel')),
    React.createElement('span', null, text));
}

function Toasts(props) {
  const items = props.items || [];
  return React.createElement('div', { className: 'cmll-toasts', 'aria-live': 'polite' },
    items.map((toast) => React.createElement('div', {
      key: toast.id,
      className: `cmll-toast${toast.tone ? ` ${toast.tone}` : ''}`,
    }, toast.icon ? Icon({ name: toast.icon, size: 14 }) : null, toast.text)));
}

function EmptyState(props) {
  return React.createElement('div', { className: 'cmll-empty' },
    props.icon ? React.createElement('div', { style: { display: 'grid', placeItems: 'center', marginBottom: 8, opacity: 0.6 } }, Icon({ name: props.icon, size: 30 })) : null,
    React.createElement('div', { style: { fontWeight: 700, marginBottom: 3 } }, props.title || ''),
    props.children);
}

/** A case-tile used in roadmap / queue views. */
function CaseTile(props) {
  const status = props.status || 'unseen';
  return React.createElement('span', {
    className: `cmll-case-dot${status === 'learning' ? ' learning' : status === 'mastered' ? ' mastered' : ''}`,
    title: props.title || props.label,
  }, props.label);
}

function cornerOf(caseObj) {
  return { perm: caseObj.cornerPerm, twist: caseObj.cornerTwist };
}

function caseGroupLabel(caseObj) {
  if (!caseObj) return '';
  if (caseObj.custom) {
    return caseObj.group && caseObj.group !== caseObj.setName ? `${caseObj.setName} · ${caseObj.group}` : caseObj.setName;
  }
  return caseObj.group;
}

function formatDueText(dueAt, t, now) {
  const info = CMLLCore.dueInterval(dueAt, now);
  if (info.unit === 'now') return t('due.now');
  return t(`due.${info.unit}`).replace('{n}', String(info.value));
}
