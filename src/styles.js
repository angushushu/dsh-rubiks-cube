/**
 * CMLL trainer — stylesheet (injected as a React <style> element by the page,
 * so it disappears with the panel; all class names live under `.cmll`).
 *
 * Visual language: calm, Apple-like minimalism. Flat neutral surfaces, hairline
 * borders, a single accent (brand token), generous whitespace. Cube stickers and
 * confetti are the only saturated artwork; motion is kept but slowed and softened.
 */

const CSS = `
.cmll{--cmll-accent:var(--dsw-alias-brand-primary);--cmll-good:#34c759;--cmll-bad:#ff3b30;
  --cmll-gold:#ff9500;--cmll-rad:18px;--cmll-fill:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 90%,var(--dsw-alias-label-primary) 10%);--cmll-fill-soft:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 95%,var(--dsw-alias-label-primary) 5%);--cmll-surface:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 97%,var(--dsw-alias-label-primary) 3%);--cmll-font:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","PingFang SC","Hiragino Sans GB","Microsoft YaHei","Segoe UI",sans-serif;
  box-sizing:border-box;position:relative;display:flex;flex-direction:column;flex:1 1 0;min-width:0;min-height:0;
  height:100%;overflow:hidden;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-base);
  font-family:var(--cmll-font);font-size:13px;line-height:1.5;-webkit-font-smoothing:antialiased;
  container-type:inline-size;isolation:isolate;}
.cmll *{box-sizing:border-box;}
.cmll .cmll-bg{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none;}
.cmll .cmll-bg::before{content:"";position:absolute;left:50%;top:-120px;width:min(980px,120%);height:420px;transform:translateX(-50%);
  background:radial-gradient(ellipse at center,color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,transparent),transparent 68%);
  opacity:.9;}
.cmll .cmll-scroll{position:relative;flex:1 1 0;min-height:0;overflow-y:auto;overflow-x:hidden;padding:18px 20px 32px;}
.cmll-scroll::-webkit-scrollbar{width:8px;}
.cmll-scroll::-webkit-scrollbar-thumb{background:var(--dsw-alias-border-l2);border-radius:8px;border:2px solid transparent;background-clip:padding-box;}
.cmll-wrap{max-width:1000px;margin:0 auto;display:flex;flex-direction:column;gap:18px;}

/* ---------- header ---------- */
.cmll-head{position:relative;z-index:2;display:flex;align-items:center;gap:14px;padding:14px 20px 10px;flex-wrap:wrap;
  border-bottom:1px solid var(--dsw-alias-border-l1);
  background:color-mix(in srgb,var(--dsw-alias-bg-base) 78%,transparent);backdrop-filter:saturate(180%) blur(18px);}
.cmll-brand{display:flex;align-items:center;gap:10px;min-width:0;}
.cmll-brand .cmll-logo{width:32px;height:32px;border-radius:9px;display:grid;place-items:center;color:var(--dsw-alias-label-primary);
  background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);}
.cmll-brand h1{margin:0;font-size:15px;font-weight:650;letter-spacing:-.01em;white-space:nowrap;}
.cmll-brand p{margin:0;font-size:11.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.cmll-head-chips{display:flex;align-items:center;gap:8px;margin-left:auto;flex-wrap:wrap;justify-content:flex-end;}
.cmll-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:550;
  color:var(--dsw-alias-label-secondary);background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);white-space:nowrap;}
.cmll-chip.gold,.cmll-chip.cyan,.cmll-chip.violet,.cmll-chip.flame{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l1);}
.cmll-chip .cmll-flame{display:inline-block;animation:cmll-flicker 2.4s ease-in-out infinite;transform-origin:50% 90%;}
.cmll-xp{display:flex;flex-direction:column;gap:4px;min-width:118px;}
.cmll-xp-top{display:flex;justify-content:space-between;gap:8px;font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.cmll-xp-bar{height:4px;border-radius:999px;background:var(--cmll-fill);overflow:hidden;}
.cmll-xp-bar>i{display:block;height:100%;border-radius:999px;background:var(--dsw-alias-brand-primary);transition:width .7s cubic-bezier(.22,1,.36,1);}

/* ---------- tabs (segmented control) ---------- */
.cmll-tabs{display:inline-flex;gap:2px;padding:3px;margin:12px 20px 0;align-self:flex-start;max-width:calc(100% - 40px);
  background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);border-radius:11px;overflow-x:auto;scrollbar-width:none;}
.cmll-tabs::-webkit-scrollbar{display:none;}
.cmll-tab{display:inline-flex;align-items:center;gap:6px;border:0;cursor:pointer;white-space:nowrap;
  padding:6px 12px;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;font-weight:550;
  transition:color .18s,background .18s,box-shadow .18s;}
.cmll-tab:hover{color:var(--dsw-alias-label-primary);}
.cmll-tab.active{color:var(--dsw-alias-label-primary);background:var(--cmll-surface);box-shadow:0 1px 3px rgba(0,0,0,.06),0 0 0 .5px rgba(0,0,0,.04);}
.cmll-tab .cmll-badge{min-width:16px;height:16px;padding:0 4px;border-radius:999px;font-size:9px;display:grid;place-items:center;
  background:var(--cmll-bad);color:#fff;font-weight:700;}

/* ---------- surfaces ---------- */
.cmll-card{position:relative;border-radius:var(--cmll-rad);border:1px solid var(--dsw-alias-border-l1);
  background:var(--cmll-surface);padding:20px;overflow:hidden;}
.cmll-card.flat{background:transparent;border-color:transparent;padding:12px 2px;}
.cmll-card.glow{background:var(--dsw-alias-bg-layer-1);}
.cmll-row{display:flex;gap:12px;align-items:center;}
.cmll-row.wrap{flex-wrap:wrap;}
.cmll-grow{flex:1 1 0;min-width:0;}
.cmll-muted{color:var(--dsw-alias-label-secondary);}
.cmll-small{font-size:12px;}
.cmll-tiny{font-size:11px;}
.cmll-num{font-variant-numeric:tabular-nums;font-feature-settings:"tnum";}
.cmll-h2{margin:0 0 2px;font-size:15px;font-weight:650;letter-spacing:-.01em;}
.cmll-h3{margin:0;font-size:13px;font-weight:600;}
.cmll-kicker{font-size:10.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
.cmll-split{height:1px;background:var(--dsw-alias-border-l1);margin:14px 0;}
.cmll-empty{padding:28px;text-align:center;color:var(--dsw-alias-label-secondary);}

/* ---------- buttons ---------- */
.cmll-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border-radius:999px;cursor:pointer;font:inherit;
  font-size:12.5px;font-weight:550;padding:8px 15px;border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-fill-soft);
  color:var(--dsw-alias-label-primary);transition:transform .16s cubic-bezier(.22,1,.36,1),opacity .16s,background .16s;user-select:none;}
.cmll-btn:hover:not(:disabled){opacity:.9;}
.cmll-btn:active:not(:disabled){transform:scale(.97);}
.cmll-btn:disabled{opacity:.4;cursor:not-allowed;}
.cmll-btn.primary{border:0;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-foreground);}
.cmll-btn.violet{border:0;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-foreground);}
.cmll-btn.big{padding:12px 24px;font-size:13.5px;font-weight:600;}
.cmll-btn.ghost{background:var(--cmll-fill);border-color:transparent;color:var(--dsw-alias-label-primary);}
.cmll-btn.soft{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);border-color:transparent;color:var(--dsw-alias-brand-primary);}
.cmll-btn.good{background:color-mix(in srgb,var(--cmll-good) 14%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
.cmll-btn.bad{background:color-mix(in srgb,var(--cmll-bad) 14%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
.cmll-btn.icon{padding:7px;border-radius:9px;background:transparent;border-color:transparent;color:var(--dsw-alias-label-secondary);}
.cmll-btn.icon:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);}
.cmll-key{display:inline-block;padding:1px 6px;border-radius:5px;font-size:10px;font-weight:600;letter-spacing:.02em;
  background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);}
.cmll-btn.primary .cmll-key,.cmll-btn.violet .cmll-key{background:color-mix(in srgb,var(--dsw-alias-label-primary-foreground) 16%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary-foreground);}

/* ---------- hero ---------- */
.cmll-hero{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(190px,.9fr);gap:24px;padding:28px;align-items:center;}
.cmll-hero-copy{min-width:0;}
.cmll-greeting{font-size:12px;font-weight:500;color:var(--dsw-alias-label-secondary);}
.cmll-hero h2{margin:6px 0 6px;font-size:28px;line-height:1.15;font-weight:650;letter-spacing:-.025em;}
.cmll-hero .cmll-sub{color:var(--dsw-alias-label-secondary);font-size:13px;max-width:46ch;}
.cmll-hero-stats{display:flex;gap:0;flex-wrap:wrap;margin:20px 0 22px;}
.cmll-hero-stat{min-width:84px;padding:0 18px;border-left:1px solid var(--dsw-alias-border-l1);}
.cmll-hero-stat:first-child{padding-left:0;border-left:0;}
.cmll-hero-stat b{display:block;font-size:20px;line-height:1.2;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
.cmll-hero-stat span{font-size:11px;color:var(--dsw-alias-label-secondary);}
.cmll-hero-actions{display:flex;gap:10px;flex-wrap:wrap;align-items:center;}
.cmll-hero-art{position:relative;display:grid;place-items:center;min-height:200px;}
.cmll-cube-stage{position:relative;width:100%;max-width:260px;filter:drop-shadow(0 20px 22px rgba(2,8,23,.16));animation:cmll-bob 8s ease-in-out infinite;}
.cmll-cube-stage::before{content:"";position:absolute;inset:-10%;border-radius:50%;
  background:radial-gradient(circle,color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent),transparent 64%);}
.cmll-case-label{position:absolute;left:50%;bottom:-2px;transform:translateX(-50%);font-size:10.5px;font-weight:550;letter-spacing:.02em;
  color:var(--dsw-alias-label-secondary);background:var(--cmll-surface);border:1px solid var(--dsw-alias-border-l1);
  padding:2px 9px;border-radius:999px;white-space:nowrap;}
.cmll-block-row{padding:11px 13px;border-radius:12px;background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);}
.cmll-block-icon{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;flex:0 0 auto;
  background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);}
.cmll-block-icon.big{width:56px;height:56px;border-radius:16px;margin-bottom:10px;}
.cmll-check-badge{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;
  background:color-mix(in srgb,var(--cmll-good) 14%,transparent);color:var(--dsw-alias-label-primary);}

/* ---------- progress ring ---------- */
.cmll-ring{position:relative;display:grid;place-items:center;color:var(--dsw-alias-brand-primary);}
.cmll-ring svg{transform:rotate(-90deg);overflow:visible;}
.cmll-ring .cmll-ring-val{position:absolute;text-align:center;line-height:1.15;color:var(--dsw-alias-label-primary);}
.cmll-ring .cmll-ring-val b{display:block;font-size:19px;font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:-.02em;}
.cmll-ring .cmll-ring-val span{font-size:10px;color:var(--dsw-alias-label-secondary);}
.cmll-ring circle{transition:stroke-dashoffset .8s cubic-bezier(.22,1,.36,1);}

/* ---------- session ---------- */
.cmll-session{display:flex;flex-direction:column;gap:14px;}
.cmll-session-top{display:flex;align-items:center;gap:16px;padding:16px 18px;flex-wrap:wrap;}
.cmll-session-top .cmll-time{font-size:24px;font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:-.02em;}
.cmll-block-dots{display:flex;gap:4px;flex-wrap:wrap;}
.cmll-block-dot{height:4px;border-radius:999px;background:var(--cmll-fill);flex:1 1 24px;min-width:20px;overflow:hidden;}
.cmll-block-dot>i{display:block;height:100%;width:0;background:var(--dsw-alias-brand-primary);transition:width .5s cubic-bezier(.22,1,.36,1);}
.cmll-block-dot.done>i{width:100%;opacity:.35;}
.cmll-block-dot.active>i{width:100%;}
.cmll-stage{display:grid;grid-template-columns:minmax(220px,.92fr) minmax(0,1.08fr);gap:24px;padding:24px;align-items:start;}
.cmll-case-box{position:relative;display:grid;place-items:center;border-radius:16px;padding:6px;}
.cmll-case-box .cmll-case-svg{width:100%;max-width:320px;filter:drop-shadow(0 14px 16px rgba(2,8,23,.14));animation:cmll-bob 9s ease-in-out infinite;}
.cmll-case-box.reveal .cmll-case-svg{animation:cmll-case-pop .5s cubic-bezier(.22,1.2,.36,1);}
.cmll-question-side{display:flex;flex-direction:column;gap:12px;min-width:0;}
.cmll-timer-big{font-size:38px;font-weight:600;font-variant-numeric:tabular-nums;line-height:1;letter-spacing:-.03em;}
.cmll-timer-big small{font-size:12px;font-weight:500;color:var(--dsw-alias-label-secondary);margin-left:3px;}
.cmll-timer-row{display:flex;align-items:baseline;gap:18px;flex-wrap:wrap;}
.cmll-timer-label{font-size:10.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
.cmll-options{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
.cmll-option{position:relative;display:flex;align-items:center;gap:10px;text-align:left;padding:12px 14px;border-radius:12px;cursor:pointer;
  border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-fill-soft);color:var(--dsw-alias-label-primary);
  font:inherit;font-size:13px;font-weight:550;transition:transform .16s,background .16s,border-color .16s;overflow:hidden;}
.cmll-option .cmll-opt-key{width:18px;height:18px;border-radius:5px;display:grid;place-items:center;font-size:10px;font-weight:600;
  background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);flex:0 0 auto;}
.cmll-option .cmll-opt-name{font-size:13.5px;font-weight:600;letter-spacing:-.01em;}
.cmll-option .cmll-opt-group{margin-left:auto;font-size:10px;font-weight:500;color:var(--dsw-alias-label-secondary);}
.cmll-option:hover:not(:disabled){transform:translateY(-1px);border-color:var(--dsw-alias-border-l2);}
.cmll-option:disabled{cursor:default;}
.cmll-option.correct{border-color:color-mix(in srgb,var(--cmll-good) 55%,transparent);background:color-mix(in srgb,var(--cmll-good) 12%,var(--dsw-alias-bg-layer-2));animation:cmll-pop .32s cubic-bezier(.22,1.3,.36,1);}
.cmll-option.wrong{border-color:color-mix(in srgb,var(--cmll-bad) 55%,transparent);background:color-mix(in srgb,var(--cmll-bad) 12%,var(--dsw-alias-bg-layer-2));animation:cmll-shake .4s;}
.cmll-option.faded{opacity:.4;}
.cmll-reveal{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:14px;
  background:color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,var(--dsw-alias-bg-layer-2));border:1px solid var(--dsw-alias-border-l1);
  animation:cmll-slide-up .32s cubic-bezier(.22,1,.36,1);}
.cmll-reveal.bad{background:color-mix(in srgb,var(--cmll-bad) 7%,var(--dsw-alias-bg-layer-2));}
.cmll-answer-head{display:flex;align-items:center;gap:9px;flex-wrap:wrap;}
.cmll-answer-name{font-size:20px;font-weight:650;letter-spacing:-.01em;}
.cmll-answer-auf{font-size:10.5px;font-weight:600;padding:2px 8px;border-radius:999px;background:var(--cmll-fill-soft);
  color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l1);}
.cmll-alg{display:flex;gap:7px;flex-wrap:wrap;align-items:center;}
.cmll-alg-chunk{display:inline-flex;align-items:center;gap:5px;padding:3px 7px;border-radius:10px;background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);}
.cmll-alg-chunk.is-trigger{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 34%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,var(--dsw-alias-bg-layer-2));}
.cmll-alg-chunk.is-auf{border-color:color-mix(in srgb,var(--cmll-warn) 45%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--cmll-warn) 10%,var(--dsw-alias-bg-layer-2));}
.cmll-chunk-tag{font-size:9.5px;font-weight:700;letter-spacing:.03em;color:var(--dsw-alias-brand-primary);padding:1px 5px;border-radius:5px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);white-space:nowrap;}
.cmll-alg-chunk.is-auf .cmll-chunk-tag{color:var(--cmll-warn);background:color-mix(in srgb,var(--cmll-warn) 16%,transparent);}
.cmll-chunk-moves{display:inline-flex;gap:4px;flex-wrap:wrap;align-items:center;}
.cmll-move{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;font-weight:550;padding:2px 7px;border-radius:6px;
  background:var(--cmll-surface);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary);}
.cmll-move.prime,.cmll-move.two{color:var(--dsw-alias-label-primary);}
.cmll-combo{position:absolute;right:10px;top:8px;display:flex;align-items:center;gap:5px;padding:3px 9px;border-radius:999px;
  font-weight:600;font-size:11px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);
  border:1px solid var(--dsw-alias-border-l1);animation:cmll-combo-pop .32s cubic-bezier(.22,1.4,.36,1);}
.cmll-feedback{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);z-index:4;pointer-events:none;font-size:56px;font-weight:800;
  animation:cmll-feedback-rise .9s cubic-bezier(.22,1,.36,1) forwards;}
.cmll-feedback.good{color:var(--cmll-good);}
.cmll-feedback.bad{color:var(--cmll-bad);}

/* ---------- learn ---------- */
.cmll-learn{display:grid;grid-template-columns:minmax(200px,.88fr) minmax(0,1.12fr);gap:24px;padding:24px;}
.cmll-learn h2{margin:6px 0 4px;font-size:24px;font-weight:650;letter-spacing:-.02em;}
.cmll-learn .cmll-group-tag{display:inline-flex;align-items:center;gap:6px;padding:2px 9px;border-radius:999px;font-size:10.5px;font-weight:550;
  color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);}
.cmll-learn .cmll-group-dot{width:7px;height:7px;border-radius:50%;}
.cmll-learn .cmll-tip{font-size:12px;color:var(--dsw-alias-label-secondary);margin-top:8px;line-height:1.55;}
.cmll-learn .cmll-learn-visual{display:grid;place-items:center;gap:10px;}
.cmll-learn .cmll-learn-visual .cmll-case-svg{width:100%;max-width:300px;animation:cmll-bob 10s ease-in-out infinite;}
.cmll-rep-box{display:flex;flex-direction:column;gap:8px;margin-top:12px;}
.cmll-rep-timer{font-size:32px;font-weight:550;font-variant-numeric:tabular-nums;line-height:1;letter-spacing:-.02em;}
.cmll-rep-list{display:flex;gap:5px;flex-wrap:wrap;}
.cmll-rep-pill{font-size:10.5px;font-weight:550;padding:2px 8px;border-radius:999px;background:var(--cmll-fill-soft);
  border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;}
.cmll-learn-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;}

/* ---------- learn self-check gates ---------- */
.cmll-timer-big.over{color:var(--cmll-bad);}
.cmll-check{margin-top:12px;padding:12px;border-radius:12px;background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);transition:border-color .2s;}
.cmll-check.ready{border-color:color-mix(in srgb,var(--cmll-good) 45%,transparent);}
.cmll-check-title{font-size:12.5px;font-weight:600;margin-bottom:2px;}
.cmll-gates{display:flex;flex-direction:column;gap:6px;margin-top:10px;}
.cmll-gate{display:flex;align-items:center;gap:9px;border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-surface);border-radius:10px;
  padding:8px 10px;cursor:pointer;font:inherit;font-size:12px;color:var(--dsw-alias-label-secondary);text-align:left;
  transition:border-color .15s,color .15s,background .15s;}
.cmll-gate:hover{border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary);}
.cmll-gate.done{color:var(--dsw-alias-label-primary);border-color:color-mix(in srgb,var(--cmll-good) 45%,transparent);background:color-mix(in srgb,var(--cmll-good) 10%,var(--cmll-surface));}
.cmll-gate-box{width:18px;height:18px;border-radius:5px;border:1px solid var(--dsw-alias-border-l2);display:grid;place-items:center;flex:0 0 auto;color:var(--cmll-good);}
.cmll-gate.done .cmll-gate-box{background:color-mix(in srgb,var(--cmll-good) 18%,transparent);border-color:transparent;}
.cmll-hidden-alg{display:flex;align-items:center;gap:7px;margin:10px 0 6px;padding:9px 11px;border-radius:10px;
  border:1px dashed var(--dsw-alias-border-l2);background:var(--cmll-fill-soft);font-size:12px;color:var(--dsw-alias-label-secondary);}

/* ---------- 3D view + scramble + palette editor ---------- */
.cmll-case-3d{animation:none!important;filter:drop-shadow(0 16px 18px rgba(2,8,23,.14));}
.cmll-case-3d:active{cursor:grabbing;}
.cmll-scramble{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:12px;background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);}
.cmll-scramble.is-slot{gap:10px;padding:13px 14px;border-radius:14px;min-height:84px;}
.cmll-scramble-head{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:18px;}
.cmll-scramble-label{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
.cmll-scramble-tokens{display:flex;gap:5px;flex-wrap:wrap;align-items:center;}
.cmll-scramble-move{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;font-weight:550;padding:1px 6px;border-radius:5px;
  background:var(--cmll-surface);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary);}
.cmll-scramble.is-slot .cmll-scramble-move{font-size:13px;padding:3px 7px;border-radius:6px;}
.cmll-scramble-copy{display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;cursor:pointer;
  font:inherit;font-size:10.5px;font-weight:550;color:var(--dsw-alias-label-secondary);padding:1px 0;}
.cmll-scramble-copy:hover{color:var(--dsw-alias-label-primary);}
.cmll-scramble-copy.copied{color:var(--cmll-good);}
.cmll-scheme-editor{display:flex;flex-direction:column;gap:10px;margin-top:12px;padding:12px;border-radius:12px;
  background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);}
.cmll-swatches{display:flex;gap:6px;flex-wrap:wrap;}
.cmll-swatch{display:inline-flex;align-items:center;gap:5px;padding:4px 9px 4px 5px;border-radius:999px;cursor:pointer;font:inherit;
  font-size:11px;font-weight:500;color:var(--dsw-alias-label-secondary);background:var(--cmll-surface);border:1px solid var(--dsw-alias-border-l1);transition:border-color .15s,color .15s,opacity .15s;}
.cmll-swatch i{width:14px;height:14px;border-radius:50%;display:inline-block;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12);}
.cmll-swatch:hover{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2);}
.cmll-swatch.on{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary);}
.cmll-swatch.disabled{opacity:.32;cursor:not-allowed;}

/* ---------- solve log ---------- */
.cmll-solve{display:flex;flex-direction:column;gap:12px;padding:24px;}
.cmll-solve-clock{font-size:56px;font-weight:300;font-variant-numeric:tabular-nums;letter-spacing:-.03em;line-height:1;text-align:center;margin:14px 0;}
.cmll-solve-clock.running{color:var(--dsw-alias-brand-primary);}
.cmll-solves{display:flex;gap:8px;flex-wrap:wrap;}
.cmll-solve-pill{font-size:11px;font-weight:550;padding:3px 9px;border-radius:999px;background:var(--cmll-fill-soft);
  border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;}
.cmll-form{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.cmll-field{display:flex;flex-direction:column;gap:5px;min-width:0;}
.cmll-field label{font-size:10.5px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
.cmll-input,.cmll-select{width:100%;padding:9px 11px;border-radius:10px;font:inherit;color:var(--dsw-alias-label-primary);
  background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l2);outline:none;transition:border-color .15s,box-shadow .15s;}
.cmll-input:focus,.cmll-select:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent);}

/* ---------- plan ---------- */
.cmll-plan-hero{display:flex;align-items:center;gap:24px;flex-wrap:wrap;padding:24px;}
.cmll-timeline{display:flex;flex-direction:column;}
.cmll-day{display:grid;grid-template-columns:56px minmax(0,1fr) auto;gap:16px;align-items:center;padding:14px 6px;
  border-top:1px solid var(--dsw-alias-border-l1);transition:background .15s;}
.cmll-timeline>.cmll-day:first-child{border-top:0;}
.cmll-day.current{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 5%,transparent);border-radius:12px;}
.cmll-day.done{opacity:.72;}
.cmll-day-no{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;font-weight:550;font-size:13px;
  background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);}
.cmll-day.done .cmll-day-no{background:color-mix(in srgb,var(--cmll-good) 14%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
.cmll-day.current .cmll-day-no{background:var(--dsw-alias-brand-primary);border-color:transparent;color:var(--dsw-alias-label-primary-foreground);}
.cmll-day-main{min-width:0;}
.cmll-day-title{font-weight:600;font-size:13px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;letter-spacing:-.01em;}
.cmll-day-meta{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:2px;}
.cmll-day-cases{display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;}
.cmll-case-dot{width:18px;height:18px;border-radius:5px;display:grid;place-items:center;font-size:9px;font-weight:550;
  background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);}
.cmll-case-dot.learning{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
.cmll-case-dot.mastered{background:color-mix(in srgb,var(--cmll-good) 16%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
.cmll-case-dot.due{box-shadow:inset 0 0 0 1.5px var(--cmll-gold);}
.cmll-case-dot.next{border:1px dashed var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);}
.cmll-stage-row{display:grid;grid-template-columns:96px minmax(0,1fr);gap:10px;align-items:center;padding:6px 0;border-top:1px solid var(--dsw-alias-border-l1);}
.cmll-stage-row:first-child{border-top:0;}
.cmll-stage-label{display:flex;flex-direction:column;gap:1px;font-size:12px;}
.cmll-day-status{font-size:10.5px;font-weight:550;padding:3px 9px;border-radius:999px;white-space:nowrap;color:var(--dsw-alias-label-secondary);}
.cmll-day-status.done{background:color-mix(in srgb,var(--cmll-good) 14%,transparent);color:var(--dsw-alias-label-primary);}
.cmll-day-status.current{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-foreground);}
.cmll-day-status.pending{background:var(--cmll-fill-soft);color:var(--dsw-alias-label-secondary);}
.cmll-day-status.partial{background:color-mix(in srgb,var(--cmll-gold) 14%,transparent);color:var(--dsw-alias-label-primary);}

/* ---------- stats ---------- */
.cmll-stat-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;}
.cmll-stat{padding:14px 16px;border-radius:14px;border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-surface);}
.cmll-stat .cmll-stat-value{font-size:22px;font-weight:600;line-height:1.2;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
.cmll-stat .cmll-stat-label{font-size:10.5px;color:var(--dsw-alias-label-secondary);margin-top:3px;}
.cmll-bars{display:flex;flex-direction:column;gap:10px;}
.cmll-bar-row{display:grid;grid-template-columns:52px minmax(0,1fr) 84px;gap:12px;align-items:center;}
.cmll-bar{height:5px;border-radius:999px;background:var(--cmll-fill);overflow:hidden;}
.cmll-bar>i{display:block;height:100%;border-radius:999px;transition:width .7s cubic-bezier(.22,1,.36,1);}
.cmll-heat{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;}
.cmll-heat-cell{position:relative;aspect-ratio:1;border-radius:8px;display:grid;place-items:center;font-size:10px;font-weight:550;
  border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-fill-soft);color:var(--dsw-alias-label-secondary);
  cursor:default;transition:transform .14s,opacity .14s;}
.cmll-heat-cell:hover{transform:translateY(-2px);opacity:.92;}
.cmll-heat-legend{display:flex;gap:12px;flex-wrap:wrap;font-size:10.5px;color:var(--dsw-alias-label-secondary);align-items:center;}
.cmll-legend-dot{width:8px;height:8px;border-radius:2px;display:inline-block;margin-right:4px;vertical-align:0;}
.cmll-activity{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:6px;align-items:end;height:92px;}
.cmll-act-col{display:flex;flex-direction:column;justify-content:flex-end;gap:4px;height:100%;}
.cmll-act-bar{min-height:2px;border-radius:4px 4px 2px 2px;background:var(--dsw-alias-brand-primary);opacity:.45;transition:height .6s cubic-bezier(.22,1,.36,1);}
.cmll-act-col.today .cmll-act-bar{opacity:.95;}
.cmll-act-label{font-size:8px;text-align:center;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.cmll-table{width:100%;border-collapse:collapse;font-size:11.5px;}
.cmll-table th{text-align:left;font-size:10px;letter-spacing:.05em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);
  padding:7px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);font-weight:600;}
.cmll-table td{padding:8px;border-bottom:1px solid var(--dsw-alias-border-l1);vertical-align:middle;}
.cmll-table tr:last-child td{border-bottom:0;}
.cmll-table tr:hover td{background:var(--dsw-alias-bg-layer-2);}
.cmll-badge-soft{font-size:10px;font-weight:550;padding:1px 7px;border-radius:999px;background:var(--dsw-alias-bg-layer-2);
  border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.cmll-badge-soft.good{background:color-mix(in srgb,var(--cmll-good) 14%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
.cmll-badge-soft.bad{background:color-mix(in srgb,var(--cmll-bad) 13%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
.cmll-badge-soft.warn{background:color-mix(in srgb,var(--cmll-gold) 14%,transparent);border-color:transparent;color:var(--dsw-alias-label-primary);}
.cmll-badge-soft.brand{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent);border-color:transparent;color:var(--dsw-alias-brand-primary);}

/* ---------- settings ---------- */
.cmll-set-row{display:flex;align-items:center;gap:16px;padding:13px 2px;border-bottom:1px solid var(--dsw-alias-border-l1);}
.cmll-set-row:last-child{border-bottom:0;}
.cmll-set-copy{flex:1 1 0;min-width:0;}
.cmll-set-copy b{display:block;font-size:12.5px;font-weight:550;}
.cmll-set-copy span{font-size:11px;color:var(--dsw-alias-label-secondary);}
.cmll-switch{position:relative;width:44px;height:26px;border-radius:999px;border:0;background:var(--dsw-alias-border-l2);
  cursor:pointer;padding:0;transition:background .2s;flex:0 0 auto;}
.cmll-switch::after{content:"";position:absolute;top:2px;left:2px;width:22px;height:22px;border-radius:50%;background:#fff;
  box-shadow:0 1px 3px rgba(0,0,0,.18);transition:transform .22s cubic-bezier(.22,1,.36,1);}
.cmll-switch[aria-checked="true"]{background:var(--cmll-good);}
.cmll-switch[aria-checked="true"]::after{transform:translateX(18px);}
.cmll-seg{display:inline-flex;padding:2px;border-radius:10px;background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);gap:2px;}
.cmll-seg button{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-weight:550;font-size:11.5px;
  padding:4px 10px;border-radius:8px;cursor:pointer;transition:background .18s,color .18s;}
.cmll-seg button.on{background:var(--cmll-surface);color:var(--dsw-alias-label-primary);box-shadow:0 1px 2px rgba(0,0,0,.08);}
.cmll-group-grid{display:flex;gap:6px;flex-wrap:wrap;}
.cmll-group-toggle{padding:5px 11px;border-radius:8px;font:inherit;font-weight:550;font-size:11.5px;cursor:pointer;
  border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-fill-soft);color:var(--dsw-alias-label-secondary);transition:all .16s;}
.cmll-group-toggle.on{color:var(--dsw-alias-label-primary);background:var(--cmll-surface);border-color:var(--dsw-alias-border-l2);}
.cmll-danger-zone{border-color:color-mix(in srgb,var(--cmll-bad) 40%,var(--dsw-alias-border-l1))!important;}

/* ---------- custom algorithm sets / import ---------- */
.cmll-custom-list{display:flex;flex-direction:column;gap:8px;margin-top:12px;}
.cmll-custom-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:11px 12px;border-radius:12px;
  background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);}
.cmll-custom-main{flex:1 1 240px;min-width:0;}
.cmll-custom-name{font-size:13px;font-weight:600;letter-spacing:-.01em;}
.cmll-custom-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
.cmll-custom-actions .cmll-btn{padding:7px 11px;font-size:11.5px;}
.cmll-custom-empty{margin-top:12px;padding:16px;border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;text-align:center;color:var(--dsw-alias-label-secondary);}
.cmll-custom-stats{display:flex;flex-direction:column;gap:0;margin-top:8px;}
.cmll-custom-stat-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 0;border-bottom:1px solid var(--dsw-alias-border-l1);}
.cmll-custom-stat-row:last-child{border-bottom:0;}
.cmll-custom-stat-nums{display:flex;gap:14px;flex-wrap:wrap;font-size:11px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;}
.cmll-modal.wide{max-width:680px;max-height:calc(100% - 24px);overflow:auto;}
.cmll-import-body{display:flex;flex-direction:column;gap:12px;margin-top:14px;}
.cmll-field{display:flex;flex-direction:column;gap:5px;min-width:0;}
.cmll-field label{font-size:11px;font-weight:600;color:var(--dsw-alias-label-secondary);}
.cmll-textarea{width:100%;min-height:150px;resize:vertical;padding:10px 11px;border-radius:10px;
  border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-fill-soft);color:var(--dsw-alias-label-primary);
  font:11.5px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;}
.cmll-textarea:focus{outline:none;border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent);}
.cmll-import-upload-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.cmll-import-preview{padding:11px 12px;border-radius:12px;background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);}
.cmll-import-issues{margin-top:8px;padding:9px 11px;border-radius:10px;font-size:11px;line-height:1.6;max-height:118px;overflow:auto;}
.cmll-import-issues.bad{background:color-mix(in srgb,var(--cmll-bad) 9%,transparent);border:1px solid color-mix(in srgb,var(--cmll-bad) 28%,transparent);}
.cmll-import-issues.warn{background:color-mix(in srgb,var(--cmll-gold) 10%,transparent);border:1px solid color-mix(in srgb,var(--cmll-gold) 28%,transparent);}
.cmll-import-sample{margin-top:9px;display:flex;flex-direction:column;gap:4px;}
.cmll-import-row{display:flex;align-items:center;gap:8px;min-width:0;font-size:11px;}
.cmll-import-name{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:32%;}
.cmll-import-row code{flex:1;min-width:0;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:var(--dsw-alias-label-secondary);
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.cmll-import-empty{margin-top:2px;padding:18px;border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;text-align:center;
  color:var(--dsw-alias-label-secondary);font-size:12px;}
.cmll-import-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:2px;}
.cmll-import-footer .cmll-btn{padding:8px 14px;}

/* ---------- overlays / toasts / confetti ---------- */
.cmll-overlay{position:absolute;inset:0;z-index:20;display:grid;place-items:center;padding:24px;
  background:color-mix(in srgb,var(--dsw-alias-bg-base) 68%,transparent);backdrop-filter:blur(16px);animation:cmll-fade .22s;}
.cmll-modal{max-width:440px;width:100%;padding:24px;border-radius:20px;background:var(--dsw-alias-bg-layer-1);
  border:1px solid var(--dsw-alias-border-l1);box-shadow:0 30px 80px -30px rgba(2,8,23,.5);animation:cmll-pop .28s cubic-bezier(.22,1.2,.36,1);}
.cmll-center{text-align:center;}
.cmll-celebrate{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:30;}
.cmll-confetti{position:absolute;top:-12px;width:8px;height:12px;border-radius:1.5px;opacity:0;animation:cmll-confetti-fall linear forwards;}
.cmll-levelup{position:absolute;inset:0;z-index:40;display:grid;place-items:center;pointer-events:none;
  background:radial-gradient(circle,color-mix(in srgb,var(--dsw-alias-bg-base) 40%,transparent),transparent 55%);animation:cmll-fade .25s;}
.cmll-levelup-inner{text-align:center;animation:cmll-levelburst .7s cubic-bezier(.22,1.3,.36,1);}
.cmll-levelup-inner b{display:block;font-size:52px;font-weight:750;letter-spacing:-.03em;color:var(--dsw-alias-label-primary);}
.cmll-levelup-inner span{font-weight:600;letter-spacing:.16em;text-transform:uppercase;font-size:11px;color:var(--dsw-alias-label-secondary);}
.cmll-toasts{position:absolute;right:18px;bottom:18px;z-index:50;display:flex;flex-direction:column;gap:8px;align-items:flex-end;}
.cmll-toast{display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:12px;font-size:12px;font-weight:500;
  background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l1);box-shadow:0 12px 40px -18px rgba(2,8,23,.45);
  animation:cmll-toast-in .26s cubic-bezier(.22,1,.36,1);}
.cmll-toast.good,.cmll-toast.bad{border-color:var(--dsw-alias-border-l1);}
.cmll-footer{display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:12px 2px 0;color:var(--dsw-alias-label-secondary);font-size:10.5px;}
.cmll-footer .cmll-key{margin-right:2px;}

/* ---------- animations (kept, softened) ---------- */
@keyframes cmll-bob{0%,100%{transform:translateY(0) rotate(-.3deg);}50%{transform:translateY(-7px) rotate(.3deg);}}
@keyframes cmll-flicker{0%,100%{transform:scale(1) rotate(-1deg);}50%{transform:scale(1.08) rotate(2deg);}}
@keyframes cmll-fade{from{opacity:0;}to{opacity:1;}}
@keyframes cmll-slide-up{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
@keyframes cmll-pop{0%{transform:scale(.94);}60%{transform:scale(1.03);}100%{transform:scale(1);}}
@keyframes cmll-case-pop{0%{transform:scale(.96) rotate(-1deg);}55%{transform:scale(1.02) rotate(.5deg);}100%{transform:scale(1) rotate(0);}}
@keyframes cmll-combo-pop{0%{transform:scale(.7);opacity:0;}70%{transform:scale(1.08);opacity:1;}100%{transform:scale(1);}}
@keyframes cmll-shake{0%,100%{transform:translateX(0);}20%{transform:translateX(-5px);}40%{transform:translateX(4px);}60%{transform:translateX(-2px);}80%{transform:translateX(1px);}}
@keyframes cmll-blink{50%{opacity:.4;}}
@keyframes cmll-feedback-rise{0%{opacity:0;transform:translate(-50%,-30%) scale(.7);}25%{opacity:1;transform:translate(-50%,-52%) scale(1.05);}100%{opacity:0;transform:translate(-50%,-110%) scale(.98);}}
@keyframes cmll-confetti-fall{0%{opacity:0;transform:translate3d(0,-10px,0) rotate(0);}8%{opacity:1;}100%{opacity:1;transform:translate3d(var(--dx,0px),108vh,0) rotate(var(--rot,720deg));}}
@keyframes cmll-levelburst{0%{transform:scale(.7);opacity:0;}55%{transform:scale(1.04);opacity:1;}100%{transform:scale(1);opacity:1;}}
@keyframes cmll-toast-in{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:translateY(0);}}
@keyframes cmll-rotate-hint{from{transform:rotate(0);}to{transform:rotate(360deg);}}

/* ---------- responsive ---------- */
@container (max-width:840px){
  .cmll-hero{grid-template-columns:1fr;padding:22px;}
  .cmll-hero-art{order:-1;min-height:160px;max-height:210px;overflow:hidden;}
  .cmll-stage{grid-template-columns:1fr;gap:16px;padding:18px;}
  .cmll-learn{grid-template-columns:1fr;gap:16px;padding:18px;}
  .cmll-stat-grid{grid-template-columns:repeat(2,minmax(0,1fr));}
  .cmll-activity{height:76px;}
}
@container (max-width:560px){
  .cmll-head{padding:12px 14px 8px;}
  .cmll-brand h1{font-size:14px;}
  .cmll-brand p{display:none;}
  .cmll-tabs{margin:10px 14px 0;max-width:calc(100% - 28px);}
  .cmll-tab{padding:6px 9px;font-size:11.5px;}
  .cmll-tab .cmll-tab-label{display:none;}
  .cmll-scroll{padding:14px 14px 26px;}
  .cmll-wrap{gap:14px;}
  .cmll-hero{padding:18px;}
  .cmll-hero h2{font-size:22px;}
  .cmll-hero-stats{margin:16px 0 18px;}
  .cmll-hero-stat{padding:0 12px;min-width:70px;}
  .cmll-hero-stat b{font-size:17px;}
  .cmll-options{grid-template-columns:1fr;}
  .cmll-timer-big{font-size:32px;}
  .cmll-solve-clock{font-size:44px;}
  .cmll-day{grid-template-columns:44px minmax(0,1fr);gap:12px;padding:12px 2px;}
  .cmll-day .cmll-day-status{grid-column:2;justify-self:start;}
  .cmll-day-no{width:38px;height:38px;font-size:12px;}
  .cmll-form{grid-template-columns:1fr;}
  .cmll-bar-row{grid-template-columns:42px minmax(0,1fr) 66px;gap:8px;}
  .cmll-xp{display:none;}
  .cmll-activity{grid-template-columns:repeat(7,minmax(0,1fr));}
  .cmll-stat{padding:12px;}
  .cmll-stat .cmll-stat-value{font-size:19px;}
}
@media (prefers-reduced-motion: reduce){
  .cmll *{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;}
}
.cmll.reduce-motion *{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;}

/* ---------- execution drill & anchored Anki slots ---------- */
.cmll-drill .cmll-drill-visual{flex:0 0 auto;width:min(240px,40%);}
.cmll-drill-timer{display:flex;gap:20px;align-items:flex-end;margin-top:12px;}
.cmll-drill-timer .cmll-timer-big{font-size:30px;}
.cmll-drill-timer .cmll-timer-label{font-size:11px;color:var(--dsw-alias-label-secondary);margin-bottom:2px;}
.cmll-train-bar{display:flex;flex-direction:column;gap:10px;padding:11px 14px;}
.cmll-train-bar-drawer{display:flex;flex-direction:column;gap:9px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1);}
.cmll-slot-head{display:flex;flex-direction:column;justify-content:center;gap:6px;min-height:58px;}
.cmll-slot-head h2{margin:0;font-size:20px;line-height:1.3;font-weight:650;letter-spacing:-.01em;}
.cmll-slot-head .cmll-answer-head{min-height:26px;}
.cmll-action-slot{display:flex;flex-direction:column;gap:10px;padding:13px 14px;border-radius:14px;min-height:84px;
  border:1px solid var(--dsw-alias-border-l1);background:var(--cmll-fill-soft);}
.cmll-action-slot.is-solve{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 38%,var(--dsw-alias-border-l1));
  background:color-mix(in srgb,var(--dsw-alias-brand-primary) 6%,var(--dsw-alias-bg-layer-2));}
.cmll-slot-tag{font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
.cmll-slot-tag.solve{color:var(--dsw-alias-brand-primary);}
.cmll-slot-sub{display:flex;flex-direction:column;gap:8px;min-height:42px;}
.cmll-cue-box{display:flex;align-items:flex-start;gap:8px;padding:8px 11px;border-radius:10px;
  background:var(--cmll-fill-soft);border:1px solid var(--dsw-alias-border-l1);font-size:12px;line-height:1.45;color:var(--dsw-alias-label-primary);}
.cmll-cue-label{display:inline-flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;color:var(--dsw-alias-brand-primary);white-space:nowrap;margin-top:1px;}
.cmll-mini-setup{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:8px;
  background:var(--cmll-fill-soft);font-size:11px;color:var(--dsw-alias-label-secondary);}
.cmll-mini-setup code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;color:var(--dsw-alias-label-primary);word-break:break-word;}
`;
