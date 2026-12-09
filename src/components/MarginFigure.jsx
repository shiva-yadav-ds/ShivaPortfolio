import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  describeModel,
  fitLinearSVM,
  lerpGeometry,
  toGeometry,
} from "../lib/svm";
import { useMotionPreference } from "../hooks/useMotionPreference";

// Standardized features (z-scores), the same preprocessing the AI Clinical
// Suite applies before its linear SVMs. Hand-placed so the first fit has a
// clear margin and three support vectors.
const SEED = [
  [-2.1, 1.4, 1], [-1.6, 2.2, 1], [-1.2, 0.9, 1], [-2.4, 0.2, 1],
  [-0.7, 1.8, 1], [-1.8, -0.4, 1], [-1.0, 0.2, 1], [-0.2, 2.5, 1],
  [-2.6, 2.1, 1], [-1.4, 1.5, 1], [0.1, 1.4, 1],
  [1.9, -1.2, -1], [1.2, -0.3, -1], [2.4, 0.5, -1], [0.8, -1.9, -1],
  [1.6, -2.4, -1], [2.6, -0.7, -1], [0.4, -0.8, -1], [1.5, 0.9, -1],
  [2.2, 1.9, -1], [-0.3, -2.3, -1], [0.9, -1.0, -1],
].map(([x, y, label]) => ({ x, y, label }));

const MAX_POINTS = 80;
const RANGE = 3;
const BOX = { left: 44, top: 14, size: 452 };
const VIEW = 520;
const VIEW_H = BOX.top + BOX.size + 30;
const sx = (x) => BOX.left + ((x + RANGE) / (2 * RANGE)) * BOX.size;
const sy = (y) => BOX.top + ((RANGE - y) / (2 * RANGE)) * BOX.size;
const fx = (px) => ((px - BOX.left) / BOX.size) * 2 * RANGE - RANGE;
const fy = (py) => RANGE - ((py - BOX.top) / BOX.size) * 2 * RANGE;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const round = (v, step = 0.05) => Math.round(v / step) * step;
const fmt = (v, digits = 2) =>
  (v < 0 ? "−" : "") + Math.abs(v).toFixed(digits);
const classes = { 1: "A", "-1": "B" };

// Points of the line n·x = k/norm − offset, extended far past the plot;
// the plot's clip path trims them.
function lineAt(g, k) {
  const nx = Math.cos(g.theta);
  const ny = Math.sin(g.theta);
  const c = k / g.norm - g.offset;
  const px = nx * c;
  const py = ny * c;
  const L = 12;
  return [
    [px - ny * L, py + nx * L],
    [px + ny * L, py - nx * L],
  ];
}
const toPath = (pts) =>
  pts.map(([x, y], i) => `${i ? "L" : "M"}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`).join("") + "Z";

function Marker({ point, support, index, seed }) {
  const cx = sx(point.x);
  const cy = sy(point.y);
  const style = seed ? { "--i": index } : undefined;
  return (
    <g className={`pt pt-${classes[point.label]}`} style={style}>
      {point.label === 1 ? (
        <circle cx={cx} cy={cy} r="6.5" />
      ) : (
        <rect x={cx - 5.6} y={cy - 5.6} width="11.2" height="11.2" transform={`rotate(45 ${cx} ${cy})`} />
      )}
      {support && <circle className="sv-ring" cx={cx} cy={cy} r="11.5" />}
    </g>
  );
}

export default function MarginFigure() {
  const uid = useId().replace(/:/g, "");
  const reduced = useMotionPreference();
  const svgRef = useRef(null);
  const [points, setPoints] = useState(SEED);
  const [adding, setAdding] = useState(1);
  const [hover, setHover] = useState(null);
  const [announcement, setAnnouncement] = useState("");
  const press = useRef(null);

  const model = useMemo(() => fitLinearSVM(points), [points]);
  const stats = useMemo(() => describeModel(points, model), [points, model]);
  const target = useMemo(() => (model ? toGeometry(model) : null), [model]);

  // Tween the drawn boundary from wherever it is to the newly fitted one.
  const [shown, setShown] = useState(target);
  const shownRef = useRef(target);
  useEffect(() => {
    if (!target) return;
    const from = shownRef.current;
    if (!from || reduced) {
      shownRef.current = target;
      setShown(target);
      return;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 520);
      const eased = 1 - Math.pow(1 - t, 3);
      const g = lerpGeometry(from, target, eased);
      shownRef.current = g;
      setShown(g);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, reduced]);

  const geometry = target ? shown || target : null;
  const score = (x, y) =>
    geometry
      ? geometry.norm * (Math.cos(geometry.theta) * x + Math.sin(geometry.theta) * y + geometry.offset)
      : null;

  function toData(event) {
    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = event.clientX;
    pt.y = event.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    return { x: fx(p.x), y: fy(p.y), inside: p.x >= BOX.left && p.x <= BOX.left + BOX.size && p.y >= BOX.top && p.y <= BOX.top + BOX.size };
  }

  function add(x, y, label) {
    if (points.length >= MAX_POINTS) {
      setAnnouncement(`The plot holds up to ${MAX_POINTS} points. Undo or reset to add more.`);
      return;
    }
    const point = { x: clamp(round(x), -RANGE + 0.1, RANGE - 0.1), y: clamp(round(y), -RANGE + 0.1, RANGE - 0.1), label };
    const next = [...points, point];
    setPoints(next);
    const m = fitLinearSVM(next);
    const d = describeModel(next, m);
    setAnnouncement(
      `Added a class ${classes[label]} point at ${fmt(point.x, 1)}, ${fmt(point.y, 1)}. ` +
        (d
          ? `Margin width ${fmt(d.margin)}, ${d.support} support vectors, training accuracy ${Math.round(d.accuracy * 100)}%.`
          : "Add a point of the other class to fit a boundary."),
    );
  }

  const onPointerDown = (e) => {
    press.current = { x: e.clientX, y: e.clientY, t: e.timeStamp };
  };
  const onPointerUp = (e) => {
    const p = press.current;
    press.current = null;
    if (!p || Math.hypot(e.clientX - p.x, e.clientY - p.y) > 8 || e.timeStamp - p.t > 600) return;
    const d = toData(e);
    if (!d.inside) return;
    add(d.x, d.y, e.shiftKey ? -adding : adding);
  };
  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const d = toData(e);
    setHover(d.inside ? { x: d.x, y: d.y } : null);
  };
  const onKeyDown = (e) => {
    const step = e.shiftKey ? 0.5 : 0.1;
    const h = hover || { x: 0, y: 0 };
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    if (moves[e.key]) {
      e.preventDefault();
      const [dx, dy] = moves[e.key];
      setHover({ x: clamp(h.x + dx, -RANGE, RANGE), y: clamp(h.y + dy, -RANGE, RANGE) });
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      add(h.x, h.y, adding);
      setHover(h);
    } else if (e.key === "Escape") setHover(null);
  };

  const undo = () => {
    if (points.length <= 2) return;
    setPoints(points.slice(0, -1));
    setAnnouncement("Removed the last point.");
  };
  const reset = () => {
    setPoints(SEED);
    setAnnouncement("Reset to the original points.");
  };

  const supportSet = new Set();
  if (model) model.alphas.forEach((a, i) => a > 1e-5 && supportSet.add(i));

  // Pivot for the load-in swing: where the boundary crosses the plot centre line.
  const pivot = geometry ? lineAt(geometry, 0) : null;
  const pivotStyle = pivot
    ? { transformOrigin: `${sx((pivot[0][0] + pivot[1][0]) / 2).toFixed(1)}px ${sy((pivot[0][1] + pivot[1][1]) / 2).toFixed(1)}px` }
    : undefined;

  const hoverScore = hover ? score(hover.x, hover.y) : null;
  const ticks = [-3, -2, -1, 0, 1, 2, 3];
  const clipId = `plot-${uid}`;
  const instructionsId = `fig-help-${uid}`;

  return (
    <figure className="fig" aria-labelledby={`fig-cap-${uid}`}>
      <div className="fig-toolbar">
        <div className="segmented" role="radiogroup" aria-label="Class of the next point">
          {[1, -1].map((label) => (
            <button
              key={label}
              type="button"
              role="radio"
              aria-checked={adding === label}
              tabIndex={adding === label ? 0 : -1}
              onKeyDown={(e) => {
                if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
                  e.preventDefault();
                  const next = -adding;
                  setAdding(next);
                  e.currentTarget.parentElement.querySelector(`.seg-${classes[next]}`).focus();
                }
              }}
              className={`seg seg-${classes[label]}`}
              onClick={() => setAdding(label)}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                {label === 1 ? <circle cx="6" cy="6" r="5" /> : <rect x="2" y="2" width="8" height="8" transform="rotate(45 6 6)" />}
              </svg>
              Class {classes[label]}
            </button>
          ))}
        </div>
        <div className="fig-actions">
          <button type="button" className="chip" onClick={undo} disabled={points.length <= 2}>
            Undo
          </button>
          <button type="button" className="chip" onClick={reset} disabled={points === SEED}>
            Reset
          </button>
        </div>
      </div>

      <svg
        ref={svgRef}
        className="plot"
        viewBox={`0 0 ${VIEW} ${VIEW_H}`}
        tabIndex={0}
        role="group"
        aria-roledescription="interactive plot"
        aria-label={`Scatter plot of ${points.length} points in two classes, separated by a fitted line.`}
        aria-describedby={instructionsId}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHover(null)}
        onKeyDown={onKeyDown}
        onFocus={(e) => {
          if (!hover && e.currentTarget.matches(":focus-visible")) setHover({ x: 0, y: 0 });
        }}
        onBlur={() => setHover(null)}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={BOX.left} y={BOX.top} width={BOX.size} height={BOX.size} />
          </clipPath>
        </defs>
        <rect className="plot-bg" x={BOX.left} y={BOX.top} width={BOX.size} height={BOX.size} />
        <g className="grid" aria-hidden="true">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={sx(t)} x2={sx(t)} y1={BOX.top} y2={BOX.top + BOX.size} className={t === 0 ? "axis" : undefined} />
              <line y1={sy(t)} y2={sy(t)} x1={BOX.left} x2={BOX.left + BOX.size} className={t === 0 ? "axis" : undefined} />
              <text x={sx(t)} y={BOX.top + BOX.size + 22} textAnchor="middle">{fmt(t, 0)}</text>
              <text x={BOX.left - 10} y={sy(t) + 4} textAnchor="end">{fmt(t, 0)}</text>
            </g>
          ))}
        </g>

        {geometry && (
          <g clipPath={`url(#${clipId})`} aria-hidden="true">
            <g className="boundary" style={pivotStyle}>
              <path className="half half-A" d={toPath([...lineAt(geometry, 0), ...lineAt({ ...geometry, offset: geometry.offset - 20 }, 0).reverse()])} />
              <path className="half half-B" d={toPath([...lineAt(geometry, 0), ...lineAt({ ...geometry, offset: geometry.offset + 20 }, 0).reverse()])} />
              <path className="band" d={toPath([...lineAt(geometry, 1), ...lineAt(geometry, -1).reverse()])} />
              {[-1, 1].map((k) => {
                const [[x1, y1], [x2, y2]] = lineAt(geometry, k);
                return <line key={k} className="margin-line" x1={sx(x1)} y1={sy(y1)} x2={sx(x2)} y2={sy(y2)} />;
              })}
              {(() => {
                const [[x1, y1], [x2, y2]] = lineAt(geometry, 0);
                return <line className="decision" x1={sx(x1)} y1={sy(y1)} x2={sx(x2)} y2={sy(y2)} />;
              })()}
            </g>
          </g>
        )}

        <g aria-hidden="true">
          {points.map((p, i) => (
            <Marker key={`${i}-${p.x}-${p.y}`} point={p} index={i} seed={i < SEED.length && points[i] === SEED[i]} support={supportSet.has(i)} />
          ))}
        </g>

        {hover && (
          <g className="readout" aria-hidden="true">
            <line x1={sx(hover.x)} x2={sx(hover.x)} y1={BOX.top} y2={BOX.top + BOX.size} />
            <line y1={sy(hover.y)} y2={sy(hover.y)} x1={BOX.left} x2={BOX.left + BOX.size} />
            {(() => {
              const right = hover.x < 0.9;
              const top = hover.y < 1.8;
              const w = 168;
              const h = hoverScore === null ? 26 : 46;
              const x = sx(hover.x) + (right ? 14 : -14 - w);
              const y = sy(hover.y) + (top ? -14 - h : 14);
              return (
                <g transform={`translate(${x} ${y})`}>
                  <rect width={w} height={h} rx="3" />
                  <text x="10" y="18">
                    x₁ {fmt(hover.x)}   x₂ {fmt(hover.y)}
                  </text>
                  {hoverScore !== null && (
                    <text x="10" y="37" className={hoverScore >= 0 ? "is-A" : "is-B"}>
                      Class {hoverScore >= 0 ? "A" : "B"}, score {fmt(hoverScore)}
                    </text>
                  )}
                </g>
              );
            })()}
          </g>
        )}
        <text className="axis-label" x={BOX.left + BOX.size - 4} y={sy(0) - 8} textAnchor="end" aria-hidden="true">x₁</text>
        <text className="axis-label" x={sx(0) + 8} y={BOX.top + 16} aria-hidden="true">x₂</text>
      </svg>

      <dl className="fig-stats">
        {stats ? (
          <>
            <div><dt>Margin width</dt><dd>{fmt(stats.margin)}</dd></div>
            <div><dt>Support vectors</dt><dd>{stats.support}</dd></div>
            <div><dt>Training accuracy</dt><dd>{Math.round(stats.accuracy * 100)}%</dd></div>
            <div><dt>Points</dt><dd>{points.length}</dd></div>
          </>
        ) : (
          <div className="fig-empty"><dt>No boundary yet</dt><dd>Add a point of the other class.</dd></div>
        )}
      </dl>

      <figcaption id={`fig-cap-${uid}`}>
        <strong>Fig. 1</strong> A linear support vector machine, the model behind my
        AI Clinical Suite, training live in your browser. It looks for the widest
        possible street between the two classes. Ringed points are the support
        vectors: move them and the line moves; move any other point and nothing changes.
      </figcaption>
      <p className="fig-hint" id={instructionsId}>
        <span className="hint-pointer">Click the plot to add a point. Shift-click adds the other class.</span>
        <span className="hint-touch">Tap the plot to add a point.</span>
        <span className="sr-only"> With the keyboard, focus the plot, move with the arrow keys and press Enter to add a point.</span>
      </p>
      <p className="sr-only" aria-live="polite">{announcement}</p>
    </figure>
  );
}
