import catalog, { CATEGORIES } from "@/data/catalog";

// A slow, quiet ticker of the tools K·AI covers (names only, no logos)
const Coverage = () => {
    const names = catalog.map((t) => t.name);
    return (
        <section className="kai-coverage" aria-label="Tools covered">
            <p className="kai-coverage__label">{catalog.length} tools across {CATEGORIES.length} categories, checked by hand</p>
            <div className="kai-marquee">
                <ul className="kai-marquee__track">
                    {names.map((n) => <li key={n}>{n}</li>)}
                </ul>
                <ul className="kai-marquee__track" aria-hidden="true">
                    {names.map((n) => <li key={n}>{n}</li>)}
                </ul>
            </div>
        </section>
    );
};

export default Coverage;
