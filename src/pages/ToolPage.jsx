import { Link, useNavigate, useParams } from "react-router-dom";
import { toolById, PRICING, CHECKED } from "@/data/catalog";
import { similarTools } from "@/lib/search";
import { briefPath } from "@/features/ask/AskBox";
import ToolCard, { Monogram } from "@/features/catalog/ToolCard";
import Icon from "@/components/ui/Icon";
import NotFound from "@/pages/NotFound";

const ToolPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const tool = toolById(id);
    if (!tool) return <NotFound />;
    const similar = similarTools(tool.id, { limit: 3 });
    const asks = [`Alternatives to ${tool.name}`, similar[0] ? `Compare ${tool.name} vs ${similar[0].tool.name}` : null, `Is ${tool.name} free?`].filter(Boolean);

    return (
        <div className="kai-wrap kai-section">
            <p className="kai-crumbs"><Link to="/catalog">Catalog</Link> / {tool.category}</p>
            <header className="kai-tool__head">
                <Monogram tool={tool} />
                <div>
                    <h1 className="kai-h1">{tool.name}</h1>
                    <p className="kai-muted">{tool.maker} · {tool.category}</p>
                </div>
                <a className="kai-btn kai-btn--primary" href={tool.url} target="_blank" rel="noopener noreferrer">Official site <Icon name="external" /><span className="kb-sr"> (opens in a new tab)</span></a>
            </header>
            <div className="kai-tool__grid">
                <section className="kai-panel kai-glass">
                    <p className="kai-tool__sum">{tool.summary}</p>
                    <h2 className="kai-h3">Best for</h2>
                    <ul className="kai-points">{tool.goodFor.map((g) => <li key={g}>{g}</li>)}</ul>
                    <h2 className="kai-h3">Watch out</h2>
                    <p>{tool.watchOut}</p>
                </section>
                <aside className="kai-panel kai-glass">
                    <dl className="kai-facts">
                        <div><dt>Cost</dt><dd><span className={`kai-price kai-price--${tool.pricing}`}>{PRICING[tool.pricing]}</span></dd></div>
                        <div><dt>Runs on</dt><dd>{tool.access.join(", ")}</dd></div>
                        <div><dt>Works offline</dt><dd>{tool.local ? "Yes" : "No"}</dd></div>
                        <div><dt>Developer API</dt><dd>{tool.api ? "Yes" : "No"}</dd></div>
                        <div><dt>Checked</dt><dd>{CHECKED}</dd></div>
                    </dl>
                    <h2 className="kai-h3">Ask about it</h2>
                    <div className="kai-next__list">
                        {asks.map((a) => (
                            <button key={a} type="button" className="kai-next__item" onClick={() => navigate(briefPath(a, "student"))}><span>{a}</span><Icon name="arrow" /></button>
                        ))}
                    </div>
                </aside>
            </div>
            {similar.length > 0 && (
                <section className="kai-section">
                    <h2 className="kai-h2">Similar tools</h2>
                    <div className="kai-cards">{similar.map((r) => <ToolCard key={r.tool.id} tool={r.tool} />)}</div>
                </section>
            )}
        </div>
    );
};

export default ToolPage;
