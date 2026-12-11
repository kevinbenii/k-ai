import { Link } from "react-router-dom";
import { PRICING } from "../data/catalog";

export const Monogram = ({ tool, small = false }) => (
    <span className={`kai-mono kai-mono--${categoryKey(tool.category)}${small ? " kai-mono--sm" : ""}`} aria-hidden="true">
        {tool.name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
    </span>
);

export const categoryKey = (category) => category.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "");

// Catalog card
const ToolCard = ({ tool }) => (
    <article className="kai-card kai-glass">
        <header>
            <Monogram tool={tool} />
            <div>
                <h3><Link to={`/tool/${tool.id}`}>{tool.name}</Link></h3>
                <p className="kai-card__maker">{tool.maker} · {tool.category}</p>
            </div>
        </header>
        <p>{tool.summary}</p>
        <footer>
            <span className={`kai-price kai-price--${tool.pricing}`}>{PRICING[tool.pricing]}</span>
            {tool.local && <span className="kai-tag">Offline</span>}
            {tool.api && <span className="kai-tag">API</span>}
        </footer>
    </article>
);

export default ToolCard;
