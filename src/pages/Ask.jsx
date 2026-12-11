import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import AskBox, { briefPath } from "@/features/ask/AskBox";
import { QUICK_ASKS } from "@/data/guides";
import catalog from "@/data/catalog";
import { loadThread } from "@/lib/thread";

// A focused command page: just the ask box, quick asks and this tab's briefs
const Ask = () => {
    const navigate = useNavigate();
    const recent = useMemo(() => loadThread().slice(-6).reverse(), []);

    return (
        <div className="kai-wrap kai-section">
            <div className="kai-askpage">
                <p className="kai-eyebrow">Ask K·AI</p>
                <h1 className="kai-display">What do you need <span className="kai-display__soft">an AI tool for?</span></h1>
                <p className="kai-lede">Describe the job, your budget or the tools you are weighing. K·AI searches {catalog.length} checked tools and answers with receipts.</p>
                <AskBox big autoFocus id="ask-page" placeholder="e.g. Compare Canva vs Gamma for a class pitch deck" />
                <div className="kai-quick" aria-label="Quick questions">
                    {QUICK_ASKS.map((q) => (
                        <button key={q} type="button" className="kai-quick__item" onClick={() => navigate(briefPath(q, "student"))}>{q}</button>
                    ))}
                </div>
                {recent.length > 0 && (
                    <section className="kai-section" aria-labelledby="recent-title">
                        <h2 id="recent-title" className="kai-h3">Your briefs in this tab</h2>
                        <ul className="kai-recent">
                            {recent.map((t, i) => (
                                <li key={i}><Link to={briefPath(t.q, t.lens)}>{t.q}</Link></li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </div>
    );
};

export default Ask;
