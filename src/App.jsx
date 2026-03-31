import { useState, useEffect, useRef } from "react";

// ── Algorithmes ───────────────────────────────────────────────────────────────
function naifSteps(texte, motif) {
  const n = texte.length, p = motif.length;
  const steps = [];
  let found = false;
  for (let i = 0; i <= n - p && !found; i++) {
    for (let j = 0; j < p; j++) {
      const match = texte[i + j] === motif[j];
      steps.push({ i, j, match, found: false, comparisons: steps.length + 1 });
      if (!match) break;
      if (j === p - 1) {
        found = true;
        steps.push({ i, j, match: true, found: true, comparisons: steps.length });
      }
    }
  }
  if (!found) steps.push({ i: -1, j: -1, match: false, found: false, notFound: true, comparisons: steps.length });
  return steps;
}

function calculeADroite(motif) {
  const d = {};
  for (let k = 0; k < motif.length; k++) d[motif[k]] = k;
  return d;
}

function bmhSteps(texte, motif) {
  const n = texte.length, p = motif.length;
  const dico = calculeADroite(motif);
  const steps = [];
  let i = 0;
  while (i <= n - p) {
    let j = p - 1;
    while (j >= 0 && motif[j] === texte[i + j]) {
      steps.push({ i, j, match: true, found: false, dico, comparisons: steps.length + 1 });
      j--;
    }
    if (j === -1) {
      steps.push({ i, j: 0, match: true, found: true, dico, comparisons: steps.length });
      return steps;
    }
    const x = texte[i + j];
    const shift = dico[x] !== undefined ? Math.max(1, j - dico[x]) : p;
    steps.push({ i, j, match: false, found: false, dico, x, shift, comparisons: steps.length + 1 });
    i += shift;
  }
  steps.push({ i: -1, j: -1, match: false, found: false, notFound: true, dico, comparisons: steps.length });
  return steps;
}

// ── Palette ───────────────────────────────────────────────────────────────────
const BG       = "#f1f5f9";
const CARD     = "#ffffff";
const BORDER   = "#cbd5e1";
const BLUE     = "#0369a1";
const BLUEL    = "#e0f2fe";
const GREEN    = "#15803d";
const GREENL   = "#dcfce7";
const RED      = "#b91c1c";
const REDL     = "#fee2e2";
const YELLOW   = "#92400e";
const YELLOWL  = "#fef9c3";
const GRAY     = "#475569";
const DARK     = "#1e293b";
const MUTED    = "#94a3b8";
const PURPLE   = "#7c3aed";
const INPUTBG  = "#f8fafc";

const CHARW = 18;

// ── TextDisplay ───────────────────────────────────────────────────────────────
function TextDisplay({ texte, motif, step, mode, containerWidth }) {
  if (!step) return null;
  const p = motif.length;
  const { i, j, match, found } = step;
  const cols = Math.max(10, Math.floor((containerWidth - 16) / CHARW));

  const lines = [];
  for (let r = 0; r < texte.length; r += cols) lines.push(r);

  return (
    <div style={{ fontFamily: "monospace", fontSize: 14, padding: "8px 0", userSelect: "none" }}>
      {lines.map((startIdx, row) => {
        const endIdx = startIdx + cols;
        const chars = texte.slice(startIdx, endIdx).split("");
        let motifSeg = null;
        if (i >= 0 && i < endIdx && i + p > startIdx) {
          motifSeg = {
            fromCol: Math.max(0, i - startIdx),
            mStart: Math.max(0, startIdx - i),
            mEnd: Math.min(p, endIdx - i),
          };
        }
        return (
          <div key={row} style={{ marginBottom: motifSeg ? 4 : 2 }}>
            <div style={{ display: "flex" }}>
              {chars.map((c, col) => {
                const abs = startIdx + col;
                const pos = abs - i;
                let bg = "transparent", color = DARK, fw = "normal";
                if (i >= 0 && abs >= i && abs < i + p) {
                  bg = BLUEL; color = BLUE;
                  if (found) { bg = GREENL; color = GREEN; }
                  else if (mode === "naive") {
                    if (pos < j) { bg = GREENL; color = GREEN; }
                    else if (pos === j) { bg = match ? GREENL : REDL; color = match ? GREEN : RED; fw = "bold"; }
                  } else {
                    if (pos > j && pos < p) { bg = GREENL; color = GREEN; }
                    else if (pos === j) { bg = REDL; color = RED; fw = "bold"; }
                  }
                }
                return (
                  <span key={col} style={{ display: "inline-block", width: CHARW, textAlign: "center", lineHeight: "32px", background: bg, color, fontWeight: fw, borderRadius: 3, transition: "background 0.15s" }}>
                    {c === " " ? "·" : c}
                  </span>
                );
              })}
            </div>
            {motifSeg && (
              <div style={{ display: "flex" }}>
                {Array(motifSeg.fromCol).fill(0).map((_, k) => (
                  <span key={k} style={{ display: "inline-block", width: CHARW }} />
                ))}
                {motif.slice(motifSeg.mStart, motifSeg.mEnd).split("").map((c, k) => {
                  const pos = motifSeg.mStart + k;
                  let bg = BLUEL, color = BLUE;
                  if (found) { bg = GREENL; color = GREEN; }
                  else if (mode === "naive") {
                    if (pos < j) { bg = GREENL; color = GREEN; }
                    else if (pos === j) { bg = match ? GREENL : REDL; color = match ? GREEN : RED; }
                  } else {
                    if (pos > j && pos < p) { bg = GREENL; color = GREEN; }
                    else if (pos === j) { bg = REDL; color = RED; }
                  }
                  return (
                    <span key={k} style={{ display: "inline-block", width: CHARW, textAlign: "center", lineHeight: "24px", background: bg, color, fontWeight: "bold", borderRadius: 3, borderTop: `2px solid ${color}`, transition: "background 0.15s" }}>
                      {c === " " ? "·" : c}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── DicoDisplay ───────────────────────────────────────────────────────────────
function DicoDisplay({ dico, x, p }) {
  if (!dico) return null;
  return (
    <div style={{ marginTop: 14 }}>
      <div style={{ color: GRAY, fontSize: 12, marginBottom: 6, fontWeight: 600 }}>TABLE DES DÉCALAGES</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {Object.entries(dico).map(([k, v]) => (
          <span key={k} style={{ padding: "3px 10px", borderRadius: 6, background: k === x ? YELLOWL : BLUEL, border: `1px solid ${k === x ? "#fbbf24" : "#bae6fd"}`, color: k === x ? YELLOW : BLUE, fontFamily: "monospace", fontSize: 13, fontWeight: k === x ? "bold" : "normal" }}>
            '{k}' → {v}
          </span>
        ))}
        <span style={{ padding: "3px 10px", borderRadius: 6, background: "#f1f5f9", border: `1px solid ${BORDER}`, color: MUTED, fontFamily: "monospace", fontSize: 13 }}>
          autres → {p}
        </span>
      </div>
    </div>
  );
}

// ── StatusBox ─────────────────────────────────────────────────────────────────
function StatusBox({ step, mode, motif, texte }) {
  if (!step) return null;
  const { i, j, match, found, notFound, x, shift } = step;
  const p = motif.length;
  const tc = (i >= 0 && j >= 0) ? texte[i + j] : "?";
  let msg = "", bg = BLUEL, border = "#bae6fd", color = BLUE;

  if (notFound)     { msg = "❌ Motif introuvable dans le texte."; bg = REDL; border = "#fca5a5"; color = RED; }
  else if (found)   { msg = `✅ Motif trouvé à la position i = ${i} !`; bg = GREENL; border = "#86efac"; color = GREEN; }
  else if (mode === "naive") {
    if (!match) { msg = `i=${i}, j=${j} : '${motif[j]}' ≠ '${tc}' → échec, on passe à i=${i+1}`; bg = REDL; border = "#fca5a5"; color = RED; }
    else        { msg = `i=${i}, j=${j} : '${motif[j]}' = '${tc}' ✓ → on continue avec j=${j+1}`; bg = GREENL; border = "#86efac"; color = GREEN; }
  } else {
    if (!match) {
      const inD = x !== undefined && step.dico && step.dico[x] !== undefined;
      const sm = inD ? `'${x}' dans le motif (pos ${step.dico[x]}) → décalage = max(1, ${j}−${step.dico[x]}) = ${shift}` : `'${x}' absent du motif → décalage = p = ${p}`;
      msg = `i=${i}, j=${j} (droite→gauche) : échec sur '${x}'. ${sm} → i=${i+shift}`;
      bg = REDL; border = "#fca5a5"; color = RED;
    } else {
      msg = `i=${i}, j=${j} : '${motif[j]}' = '${tc}' ✓ (droite→gauche)`;
      bg = GREENL; border = "#86efac"; color = GREEN;
    }
  }
  return (
    <div style={{ marginTop: 10, padding: "10px 14px", borderRadius: 8, background: bg, border: `1px solid ${border}`, color, fontSize: 13, fontFamily: "monospace" }}>
      {msg}
    </div>
  );
}

// ── Bouton ────────────────────────────────────────────────────────────────────
function Btn({ onClick, bg, color, children }) {
  return (
    <button onClick={onClick} style={{ padding: "6px 14px", borderRadius: 6, border: `1px solid ${BORDER}`, background: bg, color, cursor: "pointer", fontSize: 13, fontWeight: "bold" }}>
      {children}
    </button>
  );
}

// ── AlgoPanel ─────────────────────────────────────────────────────────────────
function AlgoPanel({ texte, motif, mode }) {
  const steps = mode === "naive" ? naifSteps(texte, motif) : bmhSteps(texte, motif);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(600);
  const timerRef = useRef(null);
  const containerRef = useRef(null);
  const [cw, setCw] = useState(700);

  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(e => setCw(e[0].contentRect.width));
    ro.observe(containerRef.current);
    setCw(containerRef.current.offsetWidth);
    return () => ro.disconnect();
  }, []);

  useEffect(() => { setIdx(0); setPlaying(false); }, [texte, motif, mode]);

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setIdx(prev => {
          if (prev >= steps.length - 1) { setPlaying(false); return prev; }
          return prev + 1;
        });
      }, speed);
    }
    return () => clearInterval(timerRef.current);
  }, [playing, speed, steps.length]);

  const step = steps[idx] || null;

  return (
    <div ref={containerRef}>
      <TextDisplay texte={texte} motif={motif} step={step} mode={mode} containerWidth={cw} />
      <StatusBox step={step} mode={mode} motif={motif} texte={texte} />
      {mode === "bmh" && step && <DicoDisplay dico={step.dico} x={step.x} p={motif.length} />}
      <div style={{ display: "flex", gap: 8, marginTop: 16, alignItems: "center", flexWrap: "wrap" }}>
        <Btn onClick={() => { setPlaying(false); setIdx(0); }} bg="#e2e8f0" color={DARK}>⏮ Début</Btn>
        <Btn onClick={() => setIdx(Math.max(0, idx - 1))} bg="#e2e8f0" color={DARK}>◀ Préc.</Btn>
        <Btn onClick={() => setIdx(Math.min(steps.length - 1, idx + 1))} bg="#e2e8f0" color={DARK}>Suiv. ▶</Btn>
        <Btn onClick={() => setPlaying(p => !p)} bg={playing ? "#ede9fe" : BLUEL} color={playing ? PURPLE : BLUE}>
          {playing ? "⏸ Pause" : "▶ Auto"}
        </Btn>
        <label style={{ color: GRAY, fontSize: 13, marginLeft: 8 }}>
          Vitesse :
          <input type="range" min={100} max={1500} step={100} value={1600 - speed}
            onChange={e => setSpeed(1600 - +e.target.value)}
            style={{ marginLeft: 6, verticalAlign: "middle", accentColor: BLUE }} />
        </label>
        <span style={{ marginLeft: "auto", color: MUTED, fontSize: 13 }}>
          Étape {idx + 1} / {steps.length} — <strong>{step ? step.comparisons : 0}</strong> comparaisons
        </span>
      </div>
      <div style={{ marginTop: 10, height: 6, borderRadius: 3, background: "#e2e8f0" }}>
        <div style={{ height: "100%", borderRadius: 3, background: BLUE, width: `${((idx + 1) / steps.length) * 100}%`, transition: "width 0.2s" }} />
      </div>
    </div>
  );
}

// ── ComparePanel ──────────────────────────────────────────────────────────────
function ComparePanel({ texte, motif }) {
  const naif = naifSteps(texte, motif);
  const bmh  = bmhSteps(texte, motif);
  const cn = naif[naif.length - 1] ? naif[naif.length - 1].comparisons : 0;
  const cb = bmh[bmh.length - 1]   ? bmh[bmh.length - 1].comparisons   : 0;
  const mx = Math.max(cn, cb, 1);

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 8 }}>
        {[["Recherche Naïve", cn, RED, REDL, "#fca5a5", "O(n × p) pire cas"],
          ["Boyer-Moore-Horspool", cb, GREEN, GREENL, "#86efac", "O(n / p) cas moyen"]
        ].map(([name, val, col, bgC, bord, compl]) => (
          <div key={name} style={{ padding: 20, borderRadius: 10, background: CARD, border: `1.5px solid ${bord}` }}>
            <div style={{ color: col, fontWeight: "bold", marginBottom: 8, fontSize: 14 }}>{name}</div>
            <div style={{ fontSize: 38, fontWeight: "bold", color: col, fontFamily: "monospace" }}>{val}</div>
            <div style={{ color: MUTED, fontSize: 13 }}>comparaisons</div>
            <div style={{ marginTop: 10, height: 10, borderRadius: 5, background: "#e2e8f0" }}>
              <div style={{ height: "100%", borderRadius: 5, background: col, width: `${(val / mx) * 100}%` }} />
            </div>
            <div style={{ marginTop: 8, color: GRAY, fontSize: 12 }}>Complexité : {compl}</div>
          </div>
        ))}
      </div>
      {cb < cn ? (
        <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: GREENL, border: "1px solid #86efac", color: GREEN, fontSize: 14 }}>
          🚀 BMH effectue <strong>{cn - cb}</strong> comparaisons de moins ({Math.round((1 - cb / cn) * 100)}% de gain) !
        </div>
      ) : (
        <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: YELLOWL, border: "1px solid #fbbf24", color: YELLOW, fontSize: 14 }}>
          ⚠️ Sur cet exemple, BMH ne fait pas mieux que l'algorithme naïf.
        </div>
      )}
      <div style={{ marginTop: 20, padding: 18, borderRadius: 10, background: BLUEL, border: "1px solid #bae6fd" }}>
        <div style={{ color: BLUE, fontWeight: "bold", marginBottom: 10, fontSize: 15 }}>📖 Pourquoi BMH est plus rapide ?</div>
        <div style={{ color: "#0c4a6e", fontSize: 14, lineHeight: 1.8 }}>
          <p style={{ margin: "0 0 6px" }}>• L'algo <strong>naïf</strong> compare de <em>gauche à droite</em> et avance de <strong>1 seul caractère</strong> en cas d'échec → O(n×p) dans le pire cas.</p>
          <p style={{ margin: "0 0 6px" }}>• <strong>BMH</strong> compare de <em>droite à gauche</em> et utilise la <strong>table des décalages</strong> pour sauter plusieurs positions → O(n/p) en moyenne.</p>
          <p style={{ margin: 0 }}>• Plus le motif est long et ses caractères rares dans le texte, plus les sauts sont grands.</p>
        </div>
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
const TABS = ["Recherche Naïve", "Boyer-Moore-Horspool", "Comparaison"];
const EXEMPLES = [
  ["abracadabra", "dab"],
  ["Le cheval court, le cavalier se vante", "cavalier"],
  ["AABABCABCABCABCABC", "ABCABC"],
  ["Julien Sorel aimait Mathilde", "Mathilde"],
];

export default function App() {
  const [tab, setTab] = useState(0);
  const [ti, setTi] = useState("abracadabra");
  const [mi, setMi] = useState("dab");
  const [texte, setTexte] = useState("abracadabra");
  const [motif, setMotif] = useState("dab");
  const [err, setErr] = useState("");

  const apply = () => {
    if (!mi.length)          { setErr("Le motif ne peut pas être vide."); return; }
    if (mi.length > ti.length) { setErr("Le motif est plus long que le texte."); return; }
    setErr(""); setTexte(ti); setMotif(mi);
  };

  const loadEx = (t, m) => { setTi(t); setMi(m); setTexte(t); setMotif(m); setErr(""); };

  return (
    <div style={{ minHeight: "100vh", background: BG, color: DARK, fontFamily: "system-ui, sans-serif", padding: 16 }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: "bold", color: BLUE, margin: 0 }}>🔍 Recherche Textuelle Interactive</h1>
          <p style={{ color: MUTED, margin: "6px 0 0", fontSize: 14 }}>Algorithme Naïf vs Boyer-Moore-Horspool — NSI Terminale</p>
        </div>

        {/* Saisie */}
        <div style={{ padding: 16, borderRadius: 12, background: CARD, border: `1px solid ${BORDER}`, marginBottom: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[["Texte", ti, setTi], ["Motif à chercher", mi, setMi]].map(([label, val, set]) => (
              <div key={label}>
                <label style={{ color: GRAY, fontSize: 13, display: "block", marginBottom: 4, fontWeight: 600 }}>{label}</label>
                <input value={val} onChange={e => set(e.target.value)}
                  style={{ width: "100%", padding: "8px 10px", borderRadius: 6, background: INPUTBG, border: `1px solid ${BORDER}`, color: DARK, fontFamily: "monospace", fontSize: 14, boxSizing: "border-box" }} />
              </div>
            ))}
          </div>
          {err && <div style={{ color: RED, fontSize: 13, marginTop: 8 }}>{err}</div>}
          <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap", alignItems: "center" }}>
            <button onClick={apply} style={{ padding: "8px 20px", borderRadius: 6, border: "none", background: BLUE, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: "bold" }}>▶ Lancer</button>
            <span style={{ color: MUTED, fontSize: 13 }}>Exemples :</span>
            {EXEMPLES.map(([t, m]) => (
              <button key={m} onClick={() => loadEx(t, m)}
                style={{ padding: "4px 10px", borderRadius: 6, border: `1px solid ${BORDER}`, background: INPUTBG, color: GRAY, cursor: "pointer", fontSize: 12, fontFamily: "monospace" }}>
                "{m}"
              </button>
            ))}
          </div>
        </div>

        {/* Onglets */}
        <div style={{ display: "flex", gap: 2 }}>
          {TABS.map((t, i) => (
            <button key={i} onClick={() => setTab(i)}
              style={{ padding: "9px 18px", borderRadius: "8px 8px 0 0", border: `1px solid ${BORDER}`, borderBottom: i === tab ? `1px solid ${CARD}` : `1px solid ${BORDER}`, background: i === tab ? CARD : "#e2e8f0", color: i === tab ? BLUE : GRAY, cursor: "pointer", fontSize: 13, fontWeight: i === tab ? "bold" : "normal", marginBottom: i === tab ? -1 : 0 }}>
              {t}
            </button>
          ))}
        </div>

        {/* Contenu onglet */}
        <div style={{ padding: 20, borderRadius: "0 12px 12px 12px", background: CARD, border: `1px solid ${BORDER}` }}>
          {tab === 0 && <>
            <div style={{ marginBottom: 14, padding: 12, borderRadius: 8, background: BLUEL, border: "1px solid #bae6fd", color: "#0c4a6e", fontSize: 13 }}>
              💡 <strong>Principe :</strong> La fenêtre glisse de gauche à droite. Pour chaque position <code>i</code>, on compare caractère par caractère. En cas d'échec, on avance de <strong>1 seul cran</strong>.
            </div>
            <AlgoPanel key={texte + motif + "n"} texte={texte} motif={motif} mode="naive" />
          </>}
          {tab === 1 && <>
            <div style={{ marginBottom: 14, padding: 12, borderRadius: 8, background: BLUEL, border: "1px solid #bae6fd", color: "#0c4a6e", fontSize: 13 }}>
              💡 <strong>Principe :</strong> On compare de <strong>droite à gauche</strong>. En cas d'échec sur <code>x</code> : absent du motif → saut de <code>p</code> ; sinon → saut pour aligner les <code>x</code>.
            </div>
            <AlgoPanel key={texte + motif + "b"} texte={texte} motif={motif} mode="bmh" />
          </>}
          {tab === 2 && <ComparePanel key={texte + motif + "c"} texte={texte} motif={motif} />}
        </div>

        {/* Licence */}
        <div style={{ marginTop: 24, padding: "12px 16px", borderRadius: 10, background: CARD, border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>

          <div style={{ fontSize: 13, color: GRAY, lineHeight: 1.6 }}>
            <span style={{ fontWeight: 600, color: DARK }}>© 2026 Fabrice LALLEMAND</span> avec l'aide de{" "}
            <a href="https://claude.ai" target="_blank" rel="noopener noreferrer" style={{ color: BLUE, textDecoration: "none", fontWeight: 500 }}>Claude.ai</a>.{" "}
            Code source sous licence{" "}
            <a href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener noreferrer" style={{ color: BLUE, textDecoration: "none", fontWeight: 500 }}>MIT</a>{" "}—{" "}
            <a href="https://forge.apps.education.fr/lallemandfabrice/recherche-textuelle" target="_blank" rel="noopener noreferrer" style={{ color: BLUE, textDecoration: "none", fontWeight: 500 }}>
              ⌨ Code source sur La Forge
            </a>.
            <span style={{ display: "block", fontSize: 12, color: MUTED, marginTop: 2 }}>
              Utilisation, modification et distribution libres — attribution requise
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}