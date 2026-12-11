import { useState } from "react";
import { Link } from "react-router-dom";
import { CHECKED, PRICING } from "@/data/catalog";
import { LENSES } from "@/lib/search";
import { CitedText } from "@/features/brief/Cite";
import Matrix from "@/features/brief/Matrix";
import { Monogram } from "@/features/catalog/ToolCard";
import Icon from "@/components/ui/Icon";

const INTENT_LABEL = { search: "Shortlist", compare: "Comparison", alternatives: "Alternatives", profile: "Tool profile", none: "No match" };

// One brief: the answer (left) and its receipts (right)
const BriefView = ({ turn, index, onAsk }) => {
    const { brief, claude, status, claudeError } = turn;
    const [focus, setFocus] = useState(null);
    const scope = `t${index}`;
    const useClaude = Boolean(claude);
    const bottomLine = useClaude ? claude.bottomLine : brief.bottomLine;
    const points = useClaude ? claude.points : brief.points;
    const followUps = useClaude && claude.followUps.length ? claude.followUps : brief.followUps;
    const grounding = useClaude ? claude.grounding : brief.grounding;

    return (
        <article className="kai-brief kai-glass" aria-labelledby={`${scope}-q`}>
            <header className="kai-brief__head">
                <p className="kai-brief__meta">
                    <span className="kai-chip">{INTENT_LABEL[brief.intent]}</span>
                    <span className="kai-chip kai-chip--lens">{LENSES[brief.lens].label} lens</span>
                    <span className={`kai-chip ${useClaude ? "kai-chip--claude" : "kai-chip--local"}`}>
                        {useClaude ? "Written by Claude from the sources" : "Local answer, no AI model"}
                    </span>
                    {grounding.total > 0 && (
                        <span className="kai-chip kai-chip--ground" title="Claims that cite at least one source">
                            <Icon name="check" /> {grounding.cited}/{grounding.total} claims cited
                        </span>
                    )}
                </p>
                <h2 id={`${scope}-q`} className="kai-brief__q">{brief.question}</h2>
            </header>

            <div className="kai-brief__grid">
                <div className="kai-brief__main">
                    {status === "thinking" && (
                        <p className="kai-thinking" role="status"><span className="kai-pulse" aria-hidden="true" /> Claude is writing from {brief.sources.length} sources… the local brief is below.</p>
                    )}
                    {claudeError && <p className="kai-note" role="status">{claudeError}</p>}

                    <section className="kai-bl" aria-label="Bottom line">
                        <h3>Bottom line</h3>
                        <p><CitedText text={bottomLine.text} cites={bottomLine.cites} scope={scope} onFocusSource={setFocus} /></p>
                    </section>

                    {points.length > 0 && (
                        <section aria-label="Key points">
                            <h3 className="kai-h3">Key points</h3>
                            <ul className="kai-points">
                                {points.map((point, i) => (
                                    <li key={i}><CitedText text={point.text} cites={point.cites} scope={scope} onFocusSource={setFocus} /></li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {brief.results.length > 1 && (
                        <section aria-label="Decision matrix">
                            <h3 className="kai-h3">Decision matrix</h3>
                            <Matrix rows={brief.results.slice(0, 5)} showFit={brief.intent !== "compare"} />
                        </section>
                    )}

                    {brief.watchOuts.length > 0 && (
                        <section aria-label="Watch-outs" className="kai-watch">
                            <h3 className="kai-h3">Watch-outs</h3>
                            <ul>
                                {brief.watchOuts.map((w, i) => (
                                    <li key={i}><CitedText text={w.text} cites={w.cites} scope={scope} onFocusSource={setFocus} /></li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {brief.notes.length > 0 && <p className="kai-how">{brief.notes.join(" ")}</p>}

                    {followUps.length > 0 && (
                        <section aria-label="Keep digging" className="kai-next">
                            <h3 className="kai-h3">Keep digging</h3>
                            <div className="kai-next__list">
                                {followUps.map((f) => (
                                    <button key={f} type="button" className="kai-next__item" onClick={() => onAsk(f)}>
                                        <span>{f}</span><Icon name="arrow" />
                                    </button>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {brief.sources.length > 0 && (
                    <aside className="kai-receipts" aria-label="Sources">
                        <h3 className="kai-h3">Receipts <span>{brief.sources.length}</span></h3>
                        <ol>
                            {brief.sources.map((tool, i) => (
                                <li key={tool.id} id={`${scope}-src-${i + 1}`} tabIndex={-1} className={focus === i + 1 ? "is-focus" : undefined}>
                                    <span className="kai-receipts__n">{i + 1}</span>
                                    <div>
                                        <p className="kai-receipts__name"><Monogram tool={tool} small /> <Link to={`/tool/${tool.id}`}>{tool.name}</Link></p>
                                        <p className="kai-receipts__sum">{tool.summary}</p>
                                        <p className="kai-receipts__meta">
                                            <span>{PRICING[tool.pricing]}</span>
                                            <a href={tool.url} target="_blank" rel="noopener noreferrer">Official site<Icon name="external" /><span className="kb-sr"> (opens in a new tab)</span></a>
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <p className="kai-receipts__foot">K·AI catalog cards, checked {CHECKED}. Plans change: confirm prices on the official site.</p>
                    </aside>
                )}
            </div>
        </article>
    );
};

export default BriefView;
