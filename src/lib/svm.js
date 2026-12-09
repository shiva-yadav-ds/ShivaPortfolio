// A small, dependency-free linear support vector machine.
//
// Trained with simplified SMO (Platt, 1998) on a linear kernel. For the few
// dozen points the hero figure holds, this solves the soft-margin dual exactly
// enough to be drawn, in well under a millisecond. A seeded PRNG keeps every
// fit deterministic, so the same points always give the same line.

function mulberry32(seed) {
  return function next() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * @param {{x: number, y: number, label: 1 | -1}[]} points
 * @param {{C?: number, tol?: number, maxPasses?: number}} [options]
 * @returns {null | {w: [number, number], b: number, alphas: number[]}}
 *   null when the points do not contain both classes.
 */
export function fitLinearSVM(points, { C = 8, tol = 1e-4, maxPasses = 20 } = {}) {
  const n = points.length;
  if (!points.some((p) => p.label === 1) || !points.some((p) => p.label === -1))
    return null;

  const X = points.map((p) => [p.x, p.y]);
  const Y = points.map((p) => p.label);
  const K = X.map((a) => X.map((c) => a[0] * c[0] + a[1] * c[1]));
  const alphas = new Array(n).fill(0);
  const random = mulberry32(n * 7919 + 17);
  let b = 0;
  let passes = 0;
  let iterations = 0;

  const f = (i) => {
    let sum = b;
    for (let k = 0; k < n; k++) if (alphas[k]) sum += alphas[k] * Y[k] * K[k][i];
    return sum;
  };

  while (passes < maxPasses && iterations < 4000) {
    iterations++;
    let changed = 0;
    for (let i = 0; i < n; i++) {
      const Ei = f(i) - Y[i];
      if ((Y[i] * Ei < -tol && alphas[i] < C) || (Y[i] * Ei > tol && alphas[i] > 0)) {
        let j = Math.floor(random() * (n - 1));
        if (j >= i) j++;
        const Ej = f(j) - Y[j];
        const ai = alphas[i];
        const aj = alphas[j];
        let L, H;
        if (Y[i] !== Y[j]) {
          L = Math.max(0, aj - ai);
          H = Math.min(C, C + aj - ai);
        } else {
          L = Math.max(0, ai + aj - C);
          H = Math.min(C, ai + aj);
        }
        if (L === H) continue;
        const eta = 2 * K[i][j] - K[i][i] - K[j][j];
        if (eta >= 0) continue;
        let newAj = aj - (Y[j] * (Ei - Ej)) / eta;
        newAj = Math.min(H, Math.max(L, newAj));
        if (Math.abs(newAj - aj) < 1e-6) continue;
        const newAi = ai + Y[i] * Y[j] * (aj - newAj);
        const b1 = b - Ei - Y[i] * (newAi - ai) * K[i][i] - Y[j] * (newAj - aj) * K[i][j];
        const b2 = b - Ej - Y[i] * (newAi - ai) * K[i][j] - Y[j] * (newAj - aj) * K[j][j];
        alphas[i] = newAi;
        alphas[j] = newAj;
        b = newAi > 0 && newAi < C ? b1 : newAj > 0 && newAj < C ? b2 : (b1 + b2) / 2;
        changed++;
      }
    }
    passes = changed === 0 ? passes + 1 : 0;
  }

  const w = [0, 0];
  for (let i = 0; i < n; i++) {
    w[0] += alphas[i] * Y[i] * X[i][0];
    w[1] += alphas[i] * Y[i] * X[i][1];
  }
  return { w, b, alphas };
}

/** Summary numbers shown under the figure. All are computed, none are staged. */
export function describeModel(points, model) {
  if (!model) return null;
  const [w1, w2] = model.w;
  const norm = Math.hypot(w1, w2) || 1e-9;
  let correct = 0;
  let support = 0;
  points.forEach((p, i) => {
    const score = w1 * p.x + w2 * p.y + model.b;
    if (Math.sign(score) === p.label) correct++;
    if (model.alphas[i] > 1e-5) support++;
  });
  return {
    margin: 2 / norm,
    accuracy: correct / points.length,
    support,
    norm,
  };
}

/** Line geometry (unit normal angle, signed offset, scale) for smooth tweening. */
export function toGeometry(model) {
  const [w1, w2] = model.w;
  const norm = Math.hypot(w1, w2) || 1e-9;
  return { theta: Math.atan2(w2, w1), offset: model.b / norm, norm };
}

export function lerpGeometry(a, c, t) {
  let d = c.theta - a.theta;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  return {
    theta: a.theta + d * t,
    offset: a.offset + (c.offset - a.offset) * t,
    norm: a.norm + (c.norm - a.norm) * t,
  };
}
