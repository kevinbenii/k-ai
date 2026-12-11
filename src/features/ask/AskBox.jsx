import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MAX_QUERY, safeLens } from "@/lib/search";
import LensPicker from "@/features/ask/LensPicker";
import Icon from "@/components/ui/Icon";

export const briefPath = (q, lens) => `/brief?${new URLSearchParams({ q: q.trim().slice(0, MAX_QUERY), lens: safeLens(lens) })}`;

// The question box. "big" on the home page, compact for follow-ups.
const AskBox = ({ initialLens = "student", big = false, placeholder, label = "Ask K·AI", autoFocus = false, id = "ask" }) => {
    const navigate = useNavigate();
    const [text, setText] = useState("");
    const [lens, setLens] = useState(safeLens(initialLens));
    const [error, setError] = useState("");

    const submit = (event) => {
        event.preventDefault();
        if (!text.trim()) {
            setError("Type a question first.");
            return;
        }
        setError("");
        navigate(briefPath(text, lens));
        setText("");
    };

    const onKeyDown = (event) => {
        if (event.key === "Enter" && !event.shiftKey) submit(event);
    };

    return (
        <form className={`kai-ask${big ? " kai-ask--big" : ""}`} onSubmit={submit} role="search">
            <label htmlFor={id} className="kb-sr">{label}</label>
            <textarea
                id={id}
                rows={big ? 3 : 1}
                value={text}
                maxLength={MAX_QUERY}
                autoFocus={autoFocus}
                placeholder={placeholder || "Which AI tool should I use to…"}
                onKeyDown={onKeyDown}
                onChange={(event) => setText(event.target.value)} />
            <div className="kai-ask__bar">
                <LensPicker value={lens} onChange={setLens} idPrefix={`${id}-lens`} />
                <span className="kai-ask__count" aria-hidden="true">{text.length}/{MAX_QUERY}</span>
                <button type="submit" className="kai-btn kai-btn--primary">
                    <span>{big ? "Get the brief" : "Ask"}</span><Icon name="arrow" />
                </button>
            </div>
            {error && <p className="kai-error" role="alert">{error}</p>}
        </form>
    );
};

export default AskBox;
