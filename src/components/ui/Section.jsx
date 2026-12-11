// A page section with an optional eyebrow, title and lede. "center" for marketing sections.
const Section = ({ id, eyebrow, title, lede, center = false, className = "", children }) => (
    <section className={`kai-wrap kai-section${className ? ` ${className}` : ""}`} aria-labelledby={title ? `${id}-title` : undefined}>
        {title && (
            <header className={`kai-section__head${center ? " is-center" : ""}`}>
                {eyebrow && <p className="kai-eyebrow">{eyebrow}</p>}
                <h2 id={`${id}-title`} className="kai-h2">{title}</h2>
                {lede && <p className="kai-section__lede">{lede}</p>}
            </header>
        )}
        {children}
    </section>
);

export default Section;
