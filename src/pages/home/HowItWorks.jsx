import Section from "@/components/ui/Section";
import catalog from "@/data/catalog";

const STEPS = [
    { title: "Parse", text: "Works out what you asked: a search, a comparison, alternatives, or a follow-up on your last brief." },
    { title: "Retrieve", text: `Ranks all ${catalog.length} catalog cards with BM25 search, synonyms and field weights, right in your browser.` },
    { title: "Lens", text: "Re-weights the shortlist for who is asking. A lens can lift a tool, never hide one." },
    { title: "Brief", text: "Writes the bottom line, key points and decision matrix, each claim numbered to its source." }
];

const HowItWorks = () => (
    <Section id="how" eyebrow="How it works" title="From question to cited brief in milliseconds"
        lede="Four steps, all on your device. Add a Claude key and a fifth step rewrites the brief in plain prose.">
        <ol className="kai-steps">
            {STEPS.map((step, i) => (
                <li key={step.title}>
                    <span className="kai-steps__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                </li>
            ))}
        </ol>
    </Section>
);

export default HowItWorks;
