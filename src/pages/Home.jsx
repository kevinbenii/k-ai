import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import AskBox, { briefPath } from "../components/AskBox";
import Icon from "../components/Icons";
import { Monogram } from "../components/ToolCard";
import guides, { QUICK_ASKS } from "../data/guides";
import catalog, { CATEGORIES } from "../data/catalog";
import { answerLocally } from "../lib/answer";
import { evaluate } from "../lib/evaluate";
import { LENSES } from "../lib/search";
import { stripMarkers } from "../components/Cite";

const PREVIEW_Q = "Which tools can translate or transcribe Twi?";

const FLOW = [
    { title: "Parse", text: "Reads what you asked: a search, a comparison, alternatives, or a follow-up on the last brief.", code: "intent · tools · limits" },
    { title: "Retrieve", text: `Ranks all ${catalog.length} catalog cards with BM25 search, synonyms and field weights, right in your browser.`, code: "bm25(question)" },
    { title: "Lens", text: "Re-weights the shortlist for who is asking. A lens can lift a tool, never hide one.", code: "student · builder · …" },
    { title: "Brief", text: "Writes a bottom line, key points and a decision matrix. Every claim is numbered to a source card.", code: "claim → [n] → card" }
];

const LENS_CARDS = {
    student: { icon: "study", who: "For students", text: "Free tiers first, short learning curve, tools that help you study and ship class projects.", q: "Free tools to transcribe lectures and quiz me on them" },
    builder: { icon: "code", who: "For engineers", text: "APIs, open weights and tools that run locally. What you can wire into your own code.", q: "Open source speech to text I can run locally" },
    analyst: { icon: "chart", who: "For data roles", text: "Dashboards, SQL, spreadsheets and research tools that show their evidence.", q: "Tools to analyze a spreadsheet and build charts" },
    strategist: { icon: "compass", who: "For consulting", text: "Team plans, cost, risk and rollout. The questions a client asks before buying.", q: "Which AI assistant should a small business team use?" }
};

const CHECKS = [
    ["No claim without a receipt.", "Sentences that cite nothing are dropped before you see them."],
    ["Nothing leaves your browser.", "Local mode has no server, no cookies and no trackers."],
    ["Your key, your tab.", "Claude mode uses your own Anthropic key, kept for this tab unless you choose otherwise."],
    ["Measured, not claimed.", "A fixed benchmark runs live on the Method page every time you open it."]
];

// A live, miniature brief that shows what an answer looks like
const Anatomy = () => {
    const brief = useMemo(() => answerLocally(PREVIEW_Q, { lens: "builder" }), []);
    return (
        <Link to={briefPath(PREVIEW_Q, "builder")} className="kai-anatomy kai-glass" aria-label={`Open the sample brief: ${PREVIEW_Q}`}>
            <span className="kai-anatomy__scan" aria-hidden="true" />
            <span className="kai-anatomy__top">
                <span className="kai-anatomy__label">Sample brief · Builder lens</span>
                <span className="kai-anatomy__live">computed live</span>
            </span>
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
                            <span className="kai-anatomy__n">0{i + 1}</span>
                            <Monogram tool={r.tool} small />
                            <span className="kai-anatomy__name">{r.tool.name}</span>
                            <span className="kai-fit__bar" aria-hidden="true"><i style={{ width: `${r.fit}%` }} /></span>
                        </li>
                    ))}
                </ol>
            </div>
            <div className="kai-anatomy__part">
                <span className="kai-anatomy__tag">Receipts</span>
                <p>{brief.sources.length} catalog cards, each linked to the official site</p>
            </div>
        </Link>
    );
};

const Home = () => {
    const navigate = useNavigate();
    const bench = useMemo(() => evaluate({ lens: "student" }), []);

    return (
        <>
            <section className="kai-hero">
                <div className="kai-wrap kai-hero__grid">
                    <div className="kai-hero__copy">
                        <p className="kai-eyebrow"><span lang="ak">Akwaaba</span> · answer engine for AI tools</p>
                        <h1 className="kai-display">Ask which AI tool to use. <em>Get a brief with receipts.</em></h1>
                        <p className="kai-lede">
                            K·AI turns a plain question into a short decision brief: a bottom line, a shortlist, a decision matrix and
                            watch-outs, with every claim numbered back to a hand-checked catalog card and the tool's official site.
                        </p>
                        <AskBox big autoFocus id="ask-home" placeholder="e.g. Free tools to transcribe lectures and quiz me on them" />
                        <div className="kai-quick" aria-label="Quick questions">
                            {QUICK_ASKS.map((q) => (
                                <button key={q} type="button" className="kai-quick__item" onClick={() => navigate(briefPath(q, "student"))}>{q}</button>
                            ))}
                        </div>
                        <ul className="kai-trust" aria-label="At a glance">
                            <li><strong>{catalog.length}</strong> tools · {CATEGORIES.length} categories</li>
                            <li><strong>100%</strong> of claims cited</li>
                            <li><strong>0</strong> servers or trackers</li>
                            <li><strong>{bench.core.hit1}%</strong> top-1 on the benchmark</li>
                        </ul>
                    </div>
                    <Anatomy />
                </div>
            </section>

            <section className="kai-wrap kai-section" aria-labelledby="how-title">
                <div className="kai-section__head">
                    <p className="kai-eyebrow">How it works</p>
                    <h2 id="how-title" className="kai-h2">From question to <span className="kai-grad">cited brief</span> in milliseconds</h2>
                    <p>Four steps, all on your device. Add your own Claude key and a fifth step rewrites the brief in plain prose, still citing the same cards.</p>
                </div>
                <ol className="kai-flow">
                    {FLOW.map((step, i) => (
                        <li key={step.title} className="kai-glass">
                            <span className="kai-flow__n" aria-hidden="true">0{i + 1}</span>
                            <h3>{step.title}</h3>
                            <p>{step.text}</p>
                            <code>{step.code}</code>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="kai-wrap kai-section" aria-labelledby="lenses-title">
                <div className="kai-section__head">
                    <p className="kai-eyebrow">Lenses</p>
                    <h2 id="lenses-title" className="kai-h2">Same question, <span className="kai-grad">four points of view</span></h2>
                    <p>The roles I am preparing for each ask about tools differently. Pick a lens and the brief re-ranks around it.</p>
                </div>
                <div className="kai-lenses">
                    {Object.entries(LENS_CARDS).map(([id, card]) => (
                        <article key={id} className={`kai-lenscard kai-lenscard--${id} kai-glass`}>
                            <span className="kai-lenscard__icon"><Icon name={card.icon} /></span>
                            <p className="kai-lenscard__for">{card.who}</p>
                            <h3>{LENSES[id].label}</h3>
                            <p>{card.text}</p>
                            <button type="button" onClick={() => navigate(briefPath(card.q, id))}>
                                <span>“{card.q}”</span> <Icon name="arrow" />
                            </button>
                        </article>
                    ))}
                </div>
            </section>

            <section className="kai-wrap kai-section" aria-labelledby="guides-title">
                <div className="kai-section__head">
                    <p className="kai-eyebrow">Built from real problems</p>
                    <h2 id="guides-title" className="kai-h2">Field guides</h2>
                    <p>Starting questions from problems I build for, from hurricane readiness in South Carolina to Twi speech, each linked to the project that tackles it.</p>
                </div>
                <div className="kai-guides">
                    {guides.map((g) => (
                        <article key={g.id} className={`kai-guide kai-guide--${g.id} kai-glass`}>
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

            <section className="kai-wrap kai-section" aria-labelledby="proof-title">
                <div className="kai-section__head">
                    <p className="kai-eyebrow">Proof</p>
                    <h2 id="proof-title" className="kai-h2">Benchmarked, <span className="kai-grad">not just demoed</span></h2>
                    <p>{bench.questions} fixed questions with known right answers, scored live in your browser in {bench.ms} ms. The hard set uses everyday wording on purpose.</p>
                </div>
                <div className="kai-proof">
                    <div className="kai-proof__nums kai-glass">
                        <dl>
                            <div><dt>right tool ranked first</dt><dd className="kai-grad">{bench.core.hit1}%</dd><span>core set · {bench.core.questions} questions</span></div>
                            <div><dt>right tool in the top three</dt><dd className="kai-grad">{bench.core.hit3}%</dd><span>core set · MRR {bench.core.mrr}</span></div>
                            <div><dt>top three, everyday wording</dt><dd className="kai-grad">{bench.hard.hit3}%</dd><span>hard set · {bench.hard.questions} questions</span></div>
                            <div><dt>tools, checked by hand</dt><dd className="kai-grad">{catalog.length}</dd><span>{CATEGORIES.length} categories</span></div>
                        </dl>
                        <p className="kai-proof__foot"><Link to="/method">See every question and how it scored <Icon name="arrow" /></Link></p>
                    </div>
                    <div className="kai-proof__trust kai-glass">
                        <h3 className="kai-h3">Trust by design</h3>
                        <ul className="kai-checks">
                            {CHECKS.map(([title, text]) => (
                                <li key={title}><Icon name="check" /><span><strong>{title}</strong> {text}</span></li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="kai-wrap kai-section" aria-labelledby="cta-title">
                <div className="kai-cta kai-glass">
                    <h2 id="cta-title" className="kai-h2">Have a tool decision to make?</h2>
                    <p>Ask in your own words, or browse the catalog and line tools up side by side.</p>
                    <div className="kai-row">
                        <Link to="/ask" className="kai-btn kai-btn--primary kai-btn--lg">Start asking <Icon name="arrow" /></Link>
                        <Link to="/catalog" className="kai-btn kai-btn--ghost kai-btn--lg">Browse the catalog</Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
