import { useState } from "react";
import { Link } from "react-router-dom";
import { evaluate } from "@/lib/evaluate";
import { LENSES, LENS_IDS } from "@/lib/search";
import catalog, { CHECKED } from "@/data/catalog";
import { MODEL } from "@/lib/ai";

const STEPS = [
    ["Parse", "Spot tool names (\"Otter vs Whisper\"), intent (shortlist, compare, alternatives, profile) and limits such as free, offline, open source or API."],
    ["Retrieve", "BM25 ranking over every catalog card, with field weights (name > tags > summary) and an everyday-words dictionary, all in your browser."],
    ["Lens", "Re-rank for the reader: Student, Builder, Analyst or Strategist. A lens changes order, never hides a tool."],
    ["Compose", "Build the brief from card fields: bottom line, key points, decision matrix, watch-outs. Every sentence carries its source number."],
    ["Optional: Claude", `With your own key, ${MODEL} rewrites the prose from the same numbered cards. Claims without a valid source number are dropped and counted.`]
];

const Method = () => {
    const [lens, setLens] = useState("student");
    const [result, setResult] = useState(() => evaluate({ lens: "student" }));

    const run = (next) => {
        setLens(next);
        setResult(evaluate({ lens: next }));
    };

    return (
        <div className="kai-wrap kai-section">
            <header className="kai-pagehead">
                <p className="kai-eyebrow">Method</p>
                <h1 className="kai-h1">How a brief is built</h1>
                <p className="kai-lede">K·AI is an answer engine you can audit. Answers come only from {catalog.length} catalog cards (checked {CHECKED}), and each claim points back to one.</p>
            </header>

            <ol className="kai-method-steps">
                {STEPS.map(([title, text], i) => (
                    <li key={title} className="kai-glass"><span className="kai-method-steps__n">{String(i + 1).padStart(2, "0")}</span><h2 className="kai-h3">{title}</h2><p>{text}</p></li>
                ))}
            </ol>

            <section className="kai-section" aria-labelledby="bench-title">
                <div className="kai-section__head">
                    <h2 id="bench-title" className="kai-h2">Benchmark</h2>
                    <p className="kai-section__lede">{result.questions} questions with known good answers, scored live in your browser. The hard set uses everyday wording that avoids the catalog's own words, and shows where keyword search falls short.</p>
                </div>
                <div className="kai-seg kai-bench__lens" role="group" aria-label="Lens for the benchmark">
                    {LENS_IDS.map((id) => (
                        <button key={id} type="button" className={lens === id ? "is-on" : undefined} aria-pressed={lens === id} onClick={() => run(id)}>{LENSES[id].label}</button>
                    ))}
                </div>
                <dl className="kai-stats">
                    <div className="kai-glass"><dt>Core set: top-1</dt><dd className="num">{result.core.hit1}%</dd><span>{result.core.questions} questions</span></div>
                    <div className="kai-glass"><dt>Core set: top-3</dt><dd className="num">{result.core.hit3}%</dd><span>MRR {result.core.mrr}</span></div>
                    <div className="kai-glass"><dt>Hard set: top-3</dt><dd className="num">{result.hard.hit3}%</dd><span>{result.hard.questions} questions, MRR {result.hard.mrr}</span></div>
                    <div className="kai-glass"><dt>Holdout: top-3</dt><dd className="num">{result.holdout.hit3}%</dd><span>{result.holdout.questions} unseen questions, MRR {result.holdout.mrr}</span></div>
                    <div className="kai-glass"><dt>Holdout v2: top-3</dt><dd className="num">{result.holdout2.hit3}%</dd><span>{result.holdout2.questions} newer unseen questions, MRR {result.holdout2.mrr}</span></div>
                    <div className="kai-glass"><dt>Time for all</dt><dd className="num">{result.ms} ms</dd><span>in this browser</span></div>
                </dl>
                <details className="kai-details">
                    <summary>See every question and the top 3 results</summary>
                    <div className="kai-matrix" tabIndex={0} role="region" aria-label="Benchmark results">
                        <table>
                            <thead><tr><th scope="col">Question</th><th scope="col">Set</th><th scope="col">Rank of first good answer</th><th scope="col">Top 3</th></tr></thead>
                            <tbody>
                                {result.rows.map((r) => (
                                    <tr key={r.q}>
                                        <th scope="row">{r.q}</th>
                                        <td>{r.holdout2 ? "Holdout v2" : r.holdout ? "Holdout" : r.hard ? "Hard" : "Core"}</td>
                                        <td className={r.rank === 1 ? "is-good" : r.rank ? "" : "is-bad"}>{r.rank || "Not in top 10"}</td>
                                        <td>{r.top.join(", ")}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </details>
            </section>

            <section className="kai-section kai-two">
                <div className="kai-panel kai-glass">
                    <h2 className="kai-h3">Privacy</h2>
                    <ul className="kai-points">
                        <li>No accounts, cookies, analytics or server. Local answers never leave your browser.</li>
                        <li>Your questions are kept in this tab's session storage so follow-ups work, and are gone when the tab closes.</li>
                        <li>In Claude mode, your question and the matching catalog cards go to Anthropic with your own key, which stays in your browser.</li>
                    </ul>
                </div>
                <div className="kai-panel kai-glass">
                    <h2 className="kai-h3">Limits</h2>
                    <ul className="kai-points">
                        <li>The catalog is small and hand-made, so it can miss tools and its facts can go out of date. Confirm on the official site.</li>
                        <li>Keyword search struggles with wording far from the catalog's (see the hard set). Embeddings or Claude query rewriting are next.</li>
                        <li>Not advice. Check your school's or employer's AI policy before using a tool for graded or client work.</li>
                    </ul>
                </div>
            </section>
            <p><Link to="/" className="kai-btn kai-btn--primary">Ask a question</Link></p>
        </div>
    );
};

export default Method;
