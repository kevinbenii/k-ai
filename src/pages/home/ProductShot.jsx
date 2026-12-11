import { useMemo } from "react";
import { Link } from "react-router-dom";
import { briefPath } from "@/features/ask/AskBox";
import { Monogram } from "@/features/catalog/ToolCard";
import { answerLocally } from "@/lib/answer";
import { PRICING } from "@/data/catalog";

const SAMPLE_Q = "Which tools can translate or transcribe Twi?";

// Splits "text [1] more [2]" into text and citation chips (display only)
const Cited = ({ text }) => text.split(/(\[\d+\])/).map((part, i) => {
    const m = part.match(/^\[(\d+)\]$/);
    return m ? <span key={i} className="kai-cite kai-cite--static">{m[1]}</span> : <span key={i}>{part}</span>;
});

// A real brief, computed live, framed like an app window
const ProductShot = () => {
    const brief = useMemo(() => answerLocally(SAMPLE_Q, { lens: "builder" }), []);
    return (
        <div className="kai-wrap kai-shot">
            <Link to={briefPath(SAMPLE_Q, "builder")} className="kai-window" aria-label={`Open this sample brief: ${SAMPLE_Q}`}>
                <span className="kai-window__bar" aria-hidden="true">
                    <i /><i /><i />
                    <span className="kai-window__url">k-ai / brief</span>
                </span>
                <span className="kai-window__body">
                    <span className="kai-window__main">
                        <span className="kai-window__chips">
                            <span className="kai-chip">Shortlist</span>
                            <span className="kai-chip kai-chip--lens">Builder lens</span>
                            <span className="kai-chip kai-chip--ground">{brief.grounding.cited}/{brief.grounding.total} claims cited</span>
                        </span>
                        <span className="kai-window__q">{SAMPLE_Q}</span>
                        <span className="kai-bl">
                            <span className="kai-bl__label">Bottom line</span>
                            <span className="kai-bl__text"><Cited text={brief.bottomLine.text} /></span>
                        </span>
                        <span className="kai-window__rows">
                            {brief.results.slice(0, 4).map((r) => (
                                <span key={r.tool.id} className="kai-window__row">
                                    <Monogram tool={r.tool} small />
                                    <span className="kai-window__name">{r.tool.name}</span>
                                    <span className={`kai-price kai-price--${r.tool.pricing}`}>{PRICING[r.tool.pricing]}</span>
                                    <span className="kai-fit__bar"><i style={{ width: `${r.fit}%` }} /></span>
                                </span>
                            ))}
                        </span>
                    </span>
                    <span className="kai-window__side">
                        <span className="kai-window__label">Receipts</span>
                        {brief.sources.slice(0, 4).map((tool, i) => (
                            <span key={tool.id} className="kai-window__receipt">
                                <span className="kai-receipts__n">{i + 1}</span>
                                <span><strong>{tool.name}</strong><small>{tool.maker}</small></span>
                            </span>
                        ))}
                    </span>
                </span>
            </Link>
        </div>
    );
};

export default ProductShot;
