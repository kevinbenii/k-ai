import { useSearchParams, Link } from "react-router-dom";
import catalog, { toolById } from "@/data/catalog";
import Matrix from "@/features/brief/Matrix";

const SLOTS = 3;
const DEFAULT = ["otter", "whisper", "descript"];

const Compare = () => {
    const [params, setParams] = useSearchParams();
    const fromUrl = (params.get("ids") || "").split(",").filter((id) => toolById(id)).slice(0, SLOTS);
    const ids = fromUrl.length ? fromUrl : DEFAULT;
    const tools = ids.map(toolById);
    const sorted = [...catalog].sort((a, b) => a.name.localeCompare(b.name));

    const setSlot = (slot, id) => {
        const next = [...ids];
        if (id) next[slot] = id; else next.splice(slot, 1);
        setParams({ ids: [...new Set(next.filter(Boolean))].join(",") });
    };

    return (
        <div className="kai-wrap kai-section">
            <header className="kai-pagehead">
                <p className="kai-eyebrow">Side by side</p>
                <h1 className="kai-h1">Compare tools</h1>
                <p className="kai-lede">Pick up to three. Or just ask, for example “Compare Canva vs Gamma”.</p>
            </header>
            <div className="kai-filters">
                {Array.from({ length: SLOTS }).map((_, slot) => (
                    <label key={slot} className="kai-field">
                        <span>Tool {slot + 1}</span>
                        <select value={ids[slot] || ""} onChange={(event) => setSlot(slot, event.target.value)}>
                            <option value="">{slot < 2 ? "Choose a tool" : "None"}</option>
                            {sorted.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                        </select>
                    </label>
                ))}
            </div>
            <Matrix rows={tools.map((tool) => ({ tool, fit: 100 }))} showFit={false} caption="Comparison" />
            <div className="kai-compare">
                {tools.map((tool) => (
                    <section key={tool.id} className="kai-panel kai-glass">
                        <h2 className="kai-h3"><Link to={`/tool/${tool.id}`}>{tool.name}</Link></h2>
                        <p>{tool.summary}</p>
                        <p className="kai-muted"><strong>Best for:</strong> {tool.goodFor.join(", ")}.</p>
                        <p className="kai-muted"><strong>Watch out:</strong> {tool.watchOut}</p>
                    </section>
                ))}
            </div>
        </div>
    );
};

export default Compare;
