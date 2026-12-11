import { useNavigate } from "react-router-dom";
import AskBox, { briefPath } from "@/features/ask/AskBox";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import ContourOrb from "@/components/art/ContourOrb";
import catalog from "@/data/catalog";
import { QUICK_ASKS } from "@/data/guides";

const Hero = ({ bench }) => {
    const navigate = useNavigate();
    return (
        <section className="kai-hero" aria-labelledby="hero-title">
            <div className="kai-hero__art" aria-hidden="true">
                <ContourOrb className="kai-hero__orb" rings={72} />
                <div className="kai-callout kai-callout--a"><strong>{bench.core.hit1}%</strong><span>right tool ranked first</span></div>
                <div className="kai-callout kai-callout--b"><strong>{catalog.length}</strong><span>tools checked by hand</span></div>
                <div className="kai-callout kai-callout--c"><span>Every claim</span><span>cited to a source</span><Icon name="upright" /></div>
            </div>
            <div className="kai-wrap kai-hero__inner">
                <p className="kai-eyebrow">AI tool answer engine</p>
                <h1 id="hero-title" className="kai-display">The right AI tool,<br /><span className="kai-display__soft">with receipts.</span></h1>
                <p className="kai-lede">
                    Ask in plain words, or talk to Nyansa, K·AI's voice assistant. You get a bottom line, a shortlist and
                    a decision matrix, and every claim points back to a checked source.
                </p>
                <div className="kai-hero__ask">
                    <AskBox big autoFocus id="ask-home" placeholder="Which AI tool should I use to…" />
                </div>
                <div className="kai-row kai-hero__cta">
                    <Button to="/assistant" variant="primary" size="lg"><Icon name="mic" /> Talk to Nyansa</Button>
                    <Button to="/catalog" size="lg">Browse the catalog</Button>
                </div>
                <div className="kai-quick" aria-label="Try a question">
                    {QUICK_ASKS.slice(0, 4).map((q) => (
                        <button key={q} type="button" className="kai-quick__item" onClick={() => navigate(briefPath(q, "student"))}>{q}</button>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
