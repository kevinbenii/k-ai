import "./Footer.css";
import { Link } from "react-router-dom";
import Logo from "../logo/Logo";
import { PROJECTS, HOME, projectHref } from "../../kb/projects.js";

// Footer
const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-top">
                    <div>
                        <Logo />
                        <p className="footer-tagline">A central website hub for AI tools</p>
                    </div>
                    <div className="footer-col">
                        <span className="footer-col-title">DIRECTORY</span>
                        <Link to="/education">Education and Research</Link>
                        <Link to="/coding">Coding and Technology</Link>
                        <Link to="/business">Business and Productivity</Link>
                        <Link to="/writing">Writing and Creativity</Link>
                    </div>
                    <div className="footer-col">
                        <span className="footer-col-title">MORE BY KEVIN BENI</span>
                        {PROJECTS.filter((p) => p.id !== "kai").map((p) => (
                            <a key={p.id} href={projectHref(p)} className="footer-project">
                                <i style={{ background: p.color }} aria-hidden="true" />{p.name}
                            </a>
                        ))}
                    </div>
                    <div className="footer-col">
                        <span className="footer-col-title">SITE</span>
                        <Link to="/directory">AI Directory</Link>
                        <Link to="/help">Help</Link>
                        <Link to="/about">About</Link>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>&copy; {new Date().getFullYear()} <a href={HOME}>Kevin Beni</a>. All rights reserved.</span>
                    <a href="https://github.com/kevinbenii/k-ai/blob/main/LEGAL.md" target="_blank" rel="noopener noreferrer">Legal and privacy</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
