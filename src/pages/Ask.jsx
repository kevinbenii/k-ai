import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import AskBox, { briefPath } from "../components/AskBox";
import Icon from "../components/Icons";
import { Monogram } from "../components/ToolCard";
import guides, { QUICK_ASKS } from "../data/guides";
import catalog, { CATEGORIES } from "../data/catalog";
import { answerLocally } from "../lib/answer";
import { evaluate } from "../lib/evaluate";
import { loadThread } from "../lib/thread";
import { stripMarkers } from "../components/Cite";

const PREVIEW_Q = "Which tools can translate or transcribe Twi?";

// A live, miniature brief that shows what an answer looks like
const Anatomy = () => {
    const brief = useMemo(() => answerLocally(PREVIEW_Q, { lens: "builder" }), []);
    return (
        <Link to={briefPath(PREVIEW_Q, "builder")} className="kai-anatomy" aria-label={`Open the sample brief: ${PREVIEW_Q}`}>
            <span className="kai-anatomy__label">Sample brief · Builder lens</span>
            <p className="kai-anatomy__q">{PREVIEW_Q}</p>
            <div className="kai-anatomy__part">
                <span className="kai-anatomy__tag">Bottom line</span>
                <p>{stripMarkers(brief.bottomLine.text)}</p>
            </div>
            <div className="kai-anatomy__part">
                <span className="kai-anatomy__tag">Shortlist</span>
                <ol className="kai-anatomy__list">
                    {brief.results.slice(0, 3).map((r, i) => (
                        <li key={r.tool.id}>
                            <span className="kai-anatomy__n">{i + 1}</span>
                            <Monogram tool={r.tool} small />
                            <span className="kai-anatomy__name">{r.tool.name}</span>
                            <span className="kai-fit__bar" aria-hidden="true"><i style={{ width: `${r.fit}%` }} /></span>
                        </li>
                    ))}
                </ol>
            </div>
            <div className="kai-anatomy__part kai-anatomy__receipts">
                <span className="kai-anatomy__tag">Receipts</span>
                <p>{brief.sources.length} catalog cards, each linked to the official site</p>
            </div>
        </Link>
    );
};

const Ask = () => {
    const navigate = useNavigate();
    const recent = useMemo(() => loadThread().slice(-4).reverse(), []);
    const bench = useMemo(() => evaluate({ lens: "student" }), []);

    return (
        <>
            <section className="kai-hero">
                <div className="kai-wrap kai-hero__grid">
                    <div className="kai-hero__copy">
                        <p className="kai-eyebrow"><span lang="ak">Akwaaba</span> · AI tool answer desk</p>
                        <h1 className="kai-display">Ask which AI tool to use. <em>Get a brief with receipts.</em></h1>
                        <p className="kai-lede">
                            K·AI answers from a hand-checked catalog of {catalog.length} AI tools. Every claim is numbered back to the
                            card it came from and the tool's official site. No sign-up, no tracking, no server.
                        </p>
                        <AskBox big autoFocus id="ask-home" placeholder="e.g. Free tools to transcribe lectures and quiz me on them" />
                        <div className="kai-quick" aria-label="Quick questions">
                            {QUICK_ASKS.map((q) => (
                                <button key={q} type="button" className="kai-quick__item" onClick={() => navigate(briefPath(q, "student"))}>{q}</button>
                            ))}
                        </div>
                    </div>
                    <Anatomy />
                </div>
            </section>

            <section className="kai-wrap kai-section" aria-labelledby="guides-title">
                <div className="kai-section__head">
                    <h2 id="guides-title" className="kai-h2">Field guides</h2>
                    <p>Starting questions from real problems I build for, each linked to the project that tackles it.</p>
                </div>
                <div className="kai-guides">
                    {guides.map((g) => (
                        <article key={g.id} className={`kai-guide kai-guide--${g.id}`}>
                            <span className="kai-guide__icon"><Icon name={g.icon} /></span>
                            <h3>{g.title}</h3>
                            <p className="kai-guide__blurb">{g.blurb}</p>
                            <button type="button" className="kai-guide__ask" onClick={() => navigate(briefPath(g.question, "analyst"))}>
                                “{g.question}” <Icon name="arrow" />
                            </button>
                            <p className="kai-guide__proj">Related project: <a href={g.project.url}>{g.project.name}</a></p>
                        </article>
                    ))}
                </div>
            </section>

            {recent.length > 0 && (
                <section className="kai-wrap kai-section" aria-labelledby="recent-title">
                    <h2 id="recent-title" className="kai-h2">Your briefs in this tab</h2>
                    <ul className="kai-recent">
                        {recent.map((t, i) => (
                            <li key={i}><Link to={briefPath(t.q, t.lens)}>{t.q}</Link></li>
                        ))}
                    </ul>
                </section>
            )}

            <section className="kai-wrap kai-section">
                <dl className="kai-stats">
                    <div><dt>Tools in the catalog</dt><dd className="num">{catalog.length}</dd></div>
                    <div><dt>Categories</dt><dd className="num">{CATEGORIES.length}</dd></div>
                    <div><dt>Benchmark top-3 hit rate</dt><dd className="num">{bench.hit3}%</dd><Link to="/method">How it's measured</Link></div>
                    <div><dt>Servers and trackers</dt><dd className="num">0</dd></div>
                </dl>
            </section>
        </>
    );
};

export default Ask;
