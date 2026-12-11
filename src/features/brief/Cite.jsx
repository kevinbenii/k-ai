// Numbered citation chip. Scrolls to the matching receipt (hash routing owns the URL hash, so no #anchors).
const Cite = ({ n, scope, onFocusSource }) => {
    const go = () => {
        const el = document.getElementById(`${scope}-src-${n}`);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "nearest" });
            el.focus({ preventScroll: true });
        }
    };
    return (
        <button type="button" className="kai-cite" onClick={go}
            onMouseEnter={() => onFocusSource && onFocusSource(n)} onMouseLeave={() => onFocusSource && onFocusSource(null)}
            aria-label={`Source ${n}`}>{n}</button>
    );
};

export const Cites = ({ list, scope, onFocusSource }) => (
    <span className="kai-cites">{list.map((n) => <Cite key={n} n={n} scope={scope} onFocusSource={onFocusSource} />)}</span>
);

// Removes "[3]" markers from composed text (the chips show them)
export const stripMarkers = (text) => String(text).replace(/\s*\[\d+\]/g, "");

export default Cite;

// Text with inline chips where "[n]" markers are; any listed source not marked inline goes at the end
export const CitedText = ({ text, cites = [], scope, onFocusSource }) => {
    const parts = String(text).split(/\s*\[(\d+)\]/);
    const inline = new Set();
    const out = parts.map((part, i) => {
        if (i % 2 === 1) {
            inline.add(Number(part));
            return <Cite key={i} n={Number(part)} scope={scope} onFocusSource={onFocusSource} />;
        }
        return <span key={i}>{part}</span>;
    });
    const rest = cites.filter((n) => !inline.has(n));
    return <>{out}{rest.length > 0 && <> <Cites list={rest} scope={scope} onFocusSource={onFocusSource} /></>}</>;
};
