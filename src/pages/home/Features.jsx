import { useMemo, useState } from "react";
import Section from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";
import { Monogram } from "@/features/catalog/ToolCard";
import { LENSES, LENS_IDS, search } from "@/lib/search";
import { answerLocally } from "@/lib/answer";

const LENS_Q = "Build a chatbot for my website";
const FOLLOW = ["Which tools design marketing images?", "Which of these are free?"];

// Interactive: the same question, re-ranked live for each lens
const LensDemo = () => {
    const [lens, setLens] = useState("builder");
    const results = useMemo(() => search(LENS_Q, { lens, limit: 3 }), [lens]);
    return (
        <div className="kai-lensdemo">
            <div className="kai-seg" role="tablist" aria-label="Lens">
                {LENS_IDS.map((id) => (
                    <button key={id} type="button" role="tab" aria-selected={lens === id} className={lens === id ? "is-on" : undefined} onClick={() => setLens(id)}>
                        {LENSES[id].label}
                    </button>
                ))}
            </div>
            <p className="kai-lensdemo__q">“{LENS_Q}”</p>
            <ol className="kai-lensdemo__list" aria-live="polite">
                {results.map((r, i) => (
                    <li key={r.tool.id}>
                        <span className="kai-lensdemo__n">{i + 1}</span>
                        <Monogram tool={r.tool} small />
                        <span>{r.tool.name}</span>
                        <span className="kai-fit__bar" aria-hidden="true"><i style={{ width: `${r.fit}%` }} /></span>
                    </li>
                ))}
            </ol>
            <p className="kai-lensdemo__hint">{LENSES[lens].hint}</p>
        </div>
    );
};

const FollowDemo = () => {
    const first = useMemo(() => answerLocally(FOLLOW[0], { lens: "student" }), []);
    const second = useMemo(() => answerLocally(FOLLOW[1], { lens: "student", previous: first }), [first]);
    return (
        <div className="kai-follow">
            <p className="kai-follow__q">{FOLLOW[0]}</p>
            <p className="kai-follow__a">{first.results.length} tools found</p>
            <p className="kai-follow__q is-next">{FOLLOW[1]}</p>
            <p className="kai-follow__a">Narrowed to {second.results.map((r) => r.tool.name).slice(0, 3).join(", ")}</p>
        </div>
    );
};

const Features = () => (
    <Section id="features" center eyebrow="Built for decisions" title="Answers you can check, not chat you have to trust"
        lede="Every brief follows the same format a consultant would hand a client, and every line shows where it came from.">
        <div className="kai-bento">
            <article className="kai-tile kai-tile--wide">
                <div className="kai-tile__copy">
                    <span className="kai-tile__icon"><Icon name="check" /></span>
                    <h3>Receipts for every claim</h3>
                    <p>Each sentence carries numbered citations. Click one and the source card lights up, with a link to the tool's official site. Sentences with no source are dropped, and a decision matrix lines the shortlist up on cost, platform, offline use and API access.</p>
                </div>
                <div className="kai-receiptdemo" aria-hidden="true">
                    <p>Otter.ai <span className="kai-cite kai-cite--static">1</span> is the quickest way to get meeting notes; Whisper <span className="kai-cite kai-cite--static is-on">2</span> runs privately on your own machine.</p>
                    <div className="kai-receiptdemo__card">
                        <span className="kai-receipts__n">2</span>
                        <span><strong>Whisper</strong><small>Open-source speech to text · OpenAI</small></span>
                    </div>
                </div>
            </article>
            <article className="kai-tile">
                <span className="kai-tile__icon"><Icon name="compass" /></span>
                <h3>Four lenses</h3>
                <p>Student, Builder, Analyst or Strategist. A lens re-ranks the shortlist, it never hides a tool.</p>
                <LensDemo />
            </article>
            <article className="kai-tile">
                <span className="kai-tile__icon"><Icon name="spark" /></span>
                <h3>Follow-ups that remember</h3>
                <p>Ask “which of these are free?” and K·AI looks only within your last answer.</p>
                <FollowDemo />
            </article>
            <article className="kai-tile">
                <span className="kai-tile__icon"><Icon name="shield" /></span>
                <h3>Private by default</h3>
                <p>No accounts, cookies or trackers. Your questions stay in this tab and disappear when you close it.</p>
            </article>
            <article className="kai-tile">
                <span className="kai-tile__icon"><Icon name="key" /></span>
                <h3>Claude, if you want it</h3>
                <p>Add your own Anthropic key and Claude rewrites the brief in plain prose, still citing the same sources.</p>
            </article>
        </div>
    </Section>
);

export default Features;
