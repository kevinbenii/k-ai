import { Link, useNavigate } from "react-router-dom";
import AskBox, { briefPath } from "@/features/ask/AskBox";
import Icon from "@/components/ui/Icon";
import { QUICK_ASKS } from "@/data/guides";

const Hero = ({ bench }) => {
    const navigate = useNavigate();
    return (
        <section className="kai-hero" aria-labelledby="hero-title">
            <div className="kai-hero__glow" aria-hidden="true" />
            <div className="kai-wrap kai-hero__inner">
                <Link to="/method" className="kai-announce">
                    <span className="kai-announce__tag">Benchmarked</span>
                    <span>{bench.core.hit1}% of answers rank the right tool first</span>
                    <Icon name="arrow" />
                </Link>
                <h1 id="hero-title" className="kai-display">
                    Pick the right AI tool.<br /><span className="kai-display__soft">Get a brief with receipts.</span>
                </h1>
                <p className="kai-lede">
                    Ask in plain words. K·AI answers with a bottom line, a shortlist and a decision matrix, and every claim
                    points back to a checked source.
                </p>
                <div className="kai-hero__ask">
                    <AskBox big autoFocus id="ask-home" placeholder="Which AI tool should I use to…" />
                </div>
                <div className="kai-quick" aria-label="Try a question">
                    {QUICK_ASKS.map((q) => (
                        <button key={q} type="button" className="kai-quick__item" onClick={() => navigate(briefPath(q, "student"))}>{q}</button>
                    ))}
                </div>
                <ul className="kai-hero__meta" aria-label="At a glance">
                    <li>No sign-up</li>
                    <li>Runs in your browser</li>
                    <li>Every claim cited</li>
                </ul>
            </div>
        </section>
    );
};

export default Hero;
