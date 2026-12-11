import { useNavigate } from "react-router-dom";
import Section from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";
import { briefPath } from "@/features/ask/AskBox";
import guides from "@/data/guides";

const Guides = () => {
    const navigate = useNavigate();
    return (
        <Section id="guides" eyebrow="Built from real problems" title="Field guides"
            lede="Starting questions from problems I build for, from hurricane readiness in South Carolina to Twi speech, each linked to the project that tackles it.">
            <div className="kai-guides">
                {guides.map((g) => (
                    <article key={g.id} className={`kai-guide kai-guide--${g.id}`}>
                        <div className="kai-guide__top">
                            <span className="kai-guide__icon"><Icon name={g.icon} /></span>
                            <h3>{g.title}</h3>
                        </div>
                        <p className="kai-guide__blurb">{g.blurb}</p>
                        <button type="button" className="kai-guide__ask" onClick={() => navigate(briefPath(g.question, "analyst"))}>
                            <span>{g.question}</span> <Icon name="arrow" />
                        </button>
                        <p className="kai-guide__proj">Related project: <a href={g.project.url}>{g.project.name}</a></p>
                    </article>
                ))}
            </div>
        </Section>
    );
};

export default Guides;
