import Section from "@/components/ui/Section";
import catalog, { CHECKED } from "@/data/catalog";

const FAQS = [
    ["Do I need an account or an API key?", "No. K·AI and Nyansa work fully in your browser with no sign-up. A Claude key is optional and only changes how the answer is written, not where it comes from."],
    ["Where do the answers come from?", `From ${catalog.length} catalog cards checked by hand in ${CHECKED}. Each claim carries the number of the card it came from, and every card links to the tool's official site.`],
    ["Does my voice or my question leave my device?", "Questions stay in this tab and disappear when you close it. Voice input uses your browser's own speech recognition, which may send audio to the browser maker; K·AI never receives it. Spoken replies are made on your device."],
    ["How good are the recommendations?", "A fixed benchmark runs live on the Method page. On the core set the right tool is ranked first 97.5% of the time. The hard set uses everyday wording and is where work continues."],
    ["What happens in Claude mode?", "Your key stays in this tab and goes only to Anthropic. Claude rewrites the brief from the same numbered sources, and any sentence without a valid source is dropped."],
    ["Can I use K·AI for my team or my class?", "Yes, as a starting point. Plans and prices change, so confirm on each tool's official site before you buy."]
];

const Faq = () => (
    <Section id="faq" eyebrow="FAQ" title="Frequently asked questions" className="kai-faqwrap">
        <div className="kai-faq">
            {FAQS.map(([q, a], i) => (
                <details key={q} className="kai-faq__item" open={i === 0}>
                    <summary>{q}<span className="kai-faq__icon" aria-hidden="true" /></summary>
                    <p>{a}</p>
                </details>
            ))}
        </div>
    </Section>
);

export default Faq;
