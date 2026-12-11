import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "@/components/ui/Icon";
import { briefPath } from "@/features/ask/AskBox";
import { MAX_QUERY } from "@/lib/search";

// The pill search in the header: any question goes straight to a brief
const NavSearch = () => {
    const navigate = useNavigate();
    const [q, setQ] = useState("");
    const submit = (event) => {
        event.preventDefault();
        if (!q.trim()) return;
        navigate(briefPath(q, "student"));
        setQ("");
    };
    return (
        <form className="kai-navsearch" onSubmit={submit} role="search" aria-label="Quick search">
            <label htmlFor="nav-search" className="kb-sr">Search AI tools</label>
            <input id="nav-search" type="search" value={q} maxLength={MAX_QUERY} placeholder="Search tools" onChange={(e) => setQ(e.target.value)} />
            <button type="submit" aria-label="Search"><Icon name="search" /></button>
        </form>
    );
};

export default NavSearch;
