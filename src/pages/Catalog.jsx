import { useMemo, useState } from "react";
import ToolCard from "@/features/catalog/ToolCard";
import catalog, { CATEGORIES, PRICING, CHECKED } from "@/data/catalog";
import { search } from "@/lib/search";

const Catalog = () => {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");
    const [pricing, setPricing] = useState("");

    const shown = useMemo(() => {
        const base = query.trim()
            ? search(query, { limit: catalog.length }).map((r) => r.tool)
            : [...catalog].sort((a, b) => a.name.localeCompare(b.name));
        return base.filter((tool) => (!category || tool.category === category) && (!pricing || tool.pricing === pricing));
    }, [query, category, pricing]);

    return (
        <div className="kai-wrap kai-section">
            <header className="kai-pagehead">
                <p className="kai-eyebrow">The source of every answer</p>
                <h1 className="kai-h1">Catalog</h1>
                <p className="kai-lede">{catalog.length} AI tools across {CATEGORIES.length} categories, each with an official link. Checked {CHECKED}.</p>
            </header>
            <div className="kai-filters">
                <label className="kai-field">
                    <span>Search</span>
                    <input type="search" value={query} maxLength={80} placeholder="e.g. transcription" onChange={(event) => setQuery(event.target.value)} />
                </label>
                <label className="kai-field">
                    <span>Category</span>
                    <select value={category} onChange={(event) => setCategory(event.target.value)}>
                        <option value="">All categories</option>
                        {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                </label>
                <label className="kai-field">
                    <span>Cost</span>
                    <select value={pricing} onChange={(event) => setPricing(event.target.value)}>
                        <option value="">Any cost</option>
                        {Object.entries(PRICING).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                </label>
            </div>
            <p className="kai-count" role="status">{shown.length} {shown.length === 1 ? "tool" : "tools"}</p>
            {shown.length ? (
                <div className="kai-cards">{shown.map((tool) => <ToolCard key={tool.id} tool={tool} />)}</div>
            ) : (
                <div className="kai-empty kai-glass">
                    <p>No tools match. Try another word or clear the filters.</p>
                    <button type="button" className="kai-btn" onClick={() => { setQuery(""); setCategory(""); setPricing(""); }}>Clear filters</button>
                </div>
            )}
        </div>
    );
};

export default Catalog;
