import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

const Cta = () => (
    <section className="kai-wrap kai-section" aria-labelledby="cta-title">
        <div className="kai-cta">
            <h2 id="cta-title" className="kai-h2">Have a tool decision to make?</h2>
            <p>Ask in your own words, or browse the catalog and line tools up side by side.</p>
            <div className="kai-row">
                <Button to="/assistant" variant="primary" size="lg">Talk to Nyansa <Icon name="arrow" /></Button>
                <Button to="/ask" size="lg">Ask for a brief</Button>
            </div>
        </div>
    </section>
);

export default Cta;
