import { Link } from "react-router-dom";

// K·AI wordmark: a "K" block with a gold interpunct
export const Mark = ({ size = 30 }) => (
    <svg className="kai-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <defs>
            <linearGradient id="kai-mark-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#3f3f3f" />
                <stop offset="1" stopColor="#0a0a0a" />
            </linearGradient>
        </defs>
        <rect x=".5" y=".5" width="31" height="31" rx="9" className="kai-mark__bg" />
        <path d="M10 8v16M10 17l8-9M13.5 14.5L20 24" className="kai-mark__k" />
        <circle cx="24.5" cy="16" r="2.3" className="kai-mark__dot" />
    </svg>
);

const Brand = () => (
    <Link to="/" className="kai-brand" aria-label="K·AI home">
        <Mark />
        <span className="kai-brand__word">K<span className="kai-brand__dot">·</span>AI</span>
        <span className="kai-brand__tag">answer desk</span>
    </Link>
);

export default Brand;
