import { Link } from "react-router-dom";
import { PRICING } from "../data/catalog";

const Yes = ({ on, label }) => (
    <span className={`kai-yn ${on ? "is-yes" : "is-no"}`}>{on ? "Yes" : "No"}<span className="kb-sr"> {label}</span></span>
);

// Decision matrix: the consulting-style side-by-side
const Matrix = ({ rows, showFit = true, caption = "Decision matrix" }) => (
    <div className="kai-matrix" role="region" aria-label={caption} tabIndex={0}>
        <table>
            <caption className="kb-sr">{caption}</caption>
            <thead>
                <tr>
                    <th scope="col">Tool</th>
                    <th scope="col">Cost</th>
                    <th scope="col">Runs on</th>
                    <th scope="col">Offline</th>
                    <th scope="col">API</th>
                    {showFit && <th scope="col">Fit</th>}
                </tr>
            </thead>
            <tbody>
                {rows.map(({ tool, fit }) => (
                    <tr key={tool.id}>
                        <th scope="row"><Link to={`/tool/${tool.id}`}>{tool.name}</Link><small>{tool.category}</small></th>
                        <td><span className={`kai-price kai-price--${tool.pricing}`}>{PRICING[tool.pricing]}</span></td>
                        <td>{tool.access.slice(0, 3).join(", ")}</td>
                        <td><Yes on={tool.local} label="runs offline" /></td>
                        <td><Yes on={tool.api} label="has an API" /></td>
                        {showFit && (
                            <td className="kai-fit">
                                <span className="kai-fit__bar" aria-hidden="true"><i style={{ width: `${fit}%` }} /></span>
                                <span className="num">{fit}</span>
                            </td>
                        )}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export default Matrix;
