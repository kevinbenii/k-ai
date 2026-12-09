import "./Hero.css";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

// Hero
const Hero = () => {
    return (
        <section className="hero container">
            <span className="hero-eyebrow"><span className="hero-eyebrow-dot" aria-hidden="true" />AI tool directory · try four tools live on Claude</span>
            <h1 className="hero-title">One hub for <span className="hero-gradient">every AI tool.</span></h1>
            <p className="hero-subhead">Find AI tools for education, coding, business, writing, and more — all in one place.</p>
            <div className="cta-row">
                <Link to="/directory" className="btn btn-primary">Explore the AI Directory</Link>
                <HashLink smooth to="/#how-it-works" className="btn btn-secondary">How K·AI works</HashLink>
            </div>
        </section>
    );
};

export default Hero;
