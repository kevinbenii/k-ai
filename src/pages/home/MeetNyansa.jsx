import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import ContourOrb from "@/components/art/ContourOrb";
import { NAME } from "@/features/assistant/nyansa";

const POINTS = [
    ["Always ready", "Open it and talk. Voice in and voice out where your browser supports it, or just type."],
    ["Remembers the thread", "Ask “which of these are free?” or “compare the top two” and it works from your last answer."],
    ["Grounded, never guessing", "Every tool it names links to a catalog card and the official site. With your own Claude key it writes in fuller prose, still cited."]
];

const MeetNyansa = () => (
    <Section id="nyansa" className="kai-meet">
        <div className="kai-meet__grid">
            <div className="kai-meet__art" aria-hidden="true">
                <ContourOrb rings={48} seed={2.4} tilt={0.42} />
            </div>
            <div className="kai-meet__copy">
                <p className="kai-eyebrow">Meet {NAME}</p>
                <h2 id="nyansa-title" className="kai-h2">An assistant that answers like an advisor</h2>
                <p className="kai-section__lede">{NAME} means wisdom in Akan. It's the conversational side of K·AI: ask out loud, get a spoken short answer, and keep going.</p>
                <ol className="kai-numbered">
                    {POINTS.map(([title, text], i) => (
                        <li key={title}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{text}</p></div></li>
                    ))}
                </ol>
                <Button to="/assistant" variant="primary" size="lg"><Icon name="mic" /> Talk to {NAME}</Button>
            </div>
        </div>
    </Section>
);

export default MeetNyansa;
