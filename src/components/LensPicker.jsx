import { LENSES, LENS_IDS } from "../lib/search";

// Who the answer is for. Changes ranking, never hides tools.
const LensPicker = ({ value, onChange, idPrefix = "lens" }) => (
    <fieldset className="kai-lens">
        <legend className="kb-sr">Answer lens</legend>
        {LENS_IDS.map((id) => (
            <label key={id} className={`kai-lens__opt${value === id ? " is-on" : ""}`} title={LENSES[id].hint}>
                <input type="radio" name={idPrefix} value={id} checked={value === id} onChange={() => onChange(id)} />
                <span>{LENSES[id].label}</span>
            </label>
        ))}
    </fieldset>
);

export default LensPicker;
