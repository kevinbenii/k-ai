import { Link } from "react-router-dom";

// One button style for links and buttons: variant = primary | secondary | ghost, size = md | lg | sm
const Button = ({ to, href, variant = "secondary", size = "md", className = "", children, ...rest }) => {
    const cls = `kai-btn kai-btn--${variant}${size !== "md" ? ` kai-btn--${size}` : ""}${className ? ` ${className}` : ""}`;
    if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
    if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
    return <button type="button" className={cls} {...rest}>{children}</button>;
};

export default Button;
