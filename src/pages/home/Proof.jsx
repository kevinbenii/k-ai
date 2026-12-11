import { Link } from "react-router-dom";
import Section from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";
import catalog from "@/data/catalog";

const Proof = ({ bench }) => (
    <Section id="proof" eyebrow="Proof" title="Benchmarked, not just demoed"
        lede={`${bench.questions} fixed questions with known right answers, scored live in your browser in ${bench.ms} ms. The hard set uses everyday wording on purpose.`}>
        <dl className="kai-metrics">
            <div><dt>Right tool ranked first</dt><dd>{bench.core.hit1}%</dd><span>core set, {bench.core.questions} questions</span></div>
            <div><dt>Right tool in the top three</dt><dd>{bench.core.hit3}%</dd><span>core set, MRR {bench.core.mrr}</span></div>
            <div><dt>Top three, everyday wording</dt><dd>{bench.hard.hit3}%</dd><span>hard set, {bench.hard.questions} questions</span></div>
            <div><dt>Tools checked by hand</dt><dd>{catalog.length}</dd><span>each with an official link</span></div>
        </dl>
        <p className="kai-metrics__foot"><Link to="/method">See every question and how it scored <Icon name="arrow" /></Link></p>
    </Section>
);

export default Proof;
