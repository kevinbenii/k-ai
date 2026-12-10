import "./ToolList.css";
import { useState, useEffect } from "react";
import axios from "axios";
import ToolCard from "../toolcard/ToolCard";
import ToolDialog from "../tooldialog/ToolDialog";
import ToolForm from "../toolform/ToolForm";
import DeleteToolDialog from "../deletetooldialog/DeleteToolDialog";
import { categories, filterTools, sortOptions } from "../../lib/tools";

import config from "../../config.json";

// K·AI server on Render
const server = config.apiUrl;

// Tools loaded from the server
const ToolList = (props) => {
    const [tools, setTools] = useState([]);
    const [message, setMessage] = useState("Loading tools...");

    // Tool that was clicked (null = no dialog)
    const [selected, setSelected] = useState(null);

    // Add a tool form open or closed
    const [showAdd, setShowAdd] = useState(false);

    // Tool being edited or deleted (null = none)
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);

    // Search, category and sort (only when the list is searchable)
    const [query, setQuery] = useState("");
    const [pickCategory, setPickCategory] = useState("");
    const [sort, setSort] = useState("featured");

    // Bumping this number loads the tools again (Try again button)
    const [attempt, setAttempt] = useState(0);

    // Get the tools when the page loads (and on retry)
    useEffect(() => {
        (async () => {
            try {
                const response = await axios.get(server + "/api/tools");
                setTools(Array.isArray(response.data) ? response.data.filter((tool) => tool && tool._id && tool.name) : []);
                setMessage("");
            } catch (error) {
                setMessage("Sorry, the tools could not be loaded.");
            }
        })();
    }, [attempt]);

    const retry = () => {
        setMessage("Loading tools...");
        setAttempt((n) => n + 1);
    };

    // New tool from the server goes into the list right away
    const addTool = (tool) => {
        setTools((current) => [...current, tool]);
    };

    // Edited tool from the server replaces the old one right away
    const updateTool = (updated) => {
        setTools((current) => current.map((tool) => (tool._id === updated._id ? updated : tool)));
    };

    // Deleted tool comes out of the list right away
    const removeTool = (id) => {
        setTools((current) => current.filter((tool) => tool._id !== id));
    };

    // Open the edit form or delete box from the details dialog
    const startEdit = () => {
        setEditing(selected);
        setSelected(null);
    };

    const startDelete = () => {
        setDeleting(selected);
        setSelected(null);
    };

    // Only one category (if given)
    let shown = tools;
    if (props.category) {
        shown = shown.filter((tool) => tool.category === props.category);
    }

    // Search box, category picker and sort (AI Directory page)
    const filtering = props.searchable && (query.trim() || pickCategory);
    if (props.searchable) {
        shown = filterTools(shown, { query, category: pickCategory, sort });
    }

    // Only the first few (if given)
    if (props.limit) {
        shown = shown.slice(0, props.limit);
    }

    // Loading: skeleton cards in the same grid as the real ones
    if (message === "Loading tools...") {
        return (
            <>
                <p className="tool-list-message tool-list-message--sr" role="status">{message}</p>
                {Array.from({ length: Math.min(props.limit || 6, 6) }, (_, i) => (
                    <div key={i} className="k-skeleton tool-skeleton" aria-hidden="true" />
                ))}
            </>
        );
    }

    // Error: friendly message with a retry (the free API host can take ~30 s to wake up)
    if (message) {
        return (
            <div className="tool-list-message k-empty" role="alert">
                <div className="k-empty__icon" aria-hidden="true">⟳</div>
                <p className="k-empty__title">{message}</p>
                <p>The directory server may be waking up. This usually takes under a minute.</p>
                <button type="button" className="btn btn-secondary" onClick={retry}>Try again</button>
            </div>
        );
    }

    // Empty category
    if (shown.length === 0 && !props.canAdd && !props.searchable) {
        return (
            <div className="tool-list-message k-empty">
                <div className="k-empty__icon" aria-hidden="true">✦</div>
                <p className="k-empty__title">No tools here yet</p>
                <p>Be the first to add one from the AI Directory.</p>
            </div>
        );
    }

    return (
        <>
            {props.searchable && (
                <div className="tool-filters" role="search">
                    <label className="tool-filters__search">
                        <span className="tool-filters__label">Search tools</span>
                        <input
                            type="search"
                            value={query}
                            maxLength={80}
                            placeholder="Try “quiz”, “free” or “web”"
                            onChange={(e) => setQuery(e.target.value)} />
                    </label>
                    <label>
                        <span className="tool-filters__label">Category</span>
                        <select value={pickCategory} onChange={(e) => setPickCategory(e.target.value)}>
                            <option value="">All categories</option>
                            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </label>
                    <label>
                        <span className="tool-filters__label">Sort by</span>
                        <select value={sort} onChange={(e) => setSort(e.target.value)}>
                            {sortOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                        </select>
                    </label>
                    <p className="tool-filters__count" role="status">
                        {shown.length} {shown.length === 1 ? "tool" : "tools"}{filtering ? " match" : ""}
                    </p>
                </div>
            )}

            {filtering && shown.length === 0 && (
                <div className="tool-list-message k-empty">
                    <div className="k-empty__icon" aria-hidden="true">⌕</div>
                    <p className="k-empty__title">No tools match</p>
                    <p>Try another word or pick “All categories”.</p>
                    <button type="button" className="btn btn-secondary" onClick={() => { setQuery(""); setPickCategory(""); }}>Clear search</button>
                </div>
            )}

            {shown.map((tool) => (
                <ToolCard
                    key={tool._id}
                    image={server + "/" + tool.img_name}
                    name={tool.name}
                    category={tool.category}
                    description={tool.description}
                    price={tool.price}
                    platform={tool.platform}
                    onClick={() => setSelected(tool)} />
            ))}

            {/* Add a tool card (only where allowed) */}
            {props.canAdd && (
                <button type="button" className="add-tool-card" onClick={() => setShowAdd(true)}>
                    <span className="plus">+</span>
                    <span className="title">Add a tool</span>
                    <span className="text">Share an AI tool with K·AI</span>
                </button>
            )}

            {selected && (
                <ToolDialog
                    tool={selected}
                    image={server + "/" + selected.img_name}
                    onEdit={startEdit}
                    onDelete={startDelete}
                    close={() => setSelected(null)} />
            )}

            {showAdd && (
                <ToolForm
                    server={server}
                    onSaved={addTool}
                    close={() => setShowAdd(false)} />
            )}

            {editing && (
                <ToolForm
                    server={server}
                    tool={editing}
                    onSaved={updateTool}
                    close={() => setEditing(null)} />
            )}

            {deleting && (
                <DeleteToolDialog
                    server={server}
                    tool={deleting}
                    onDeleted={removeTool}
                    close={() => setDeleting(null)} />
            )}
        </>
    );
};

export default ToolList;
