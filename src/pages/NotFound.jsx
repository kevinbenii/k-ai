import { Link } from "react-router-dom";

const NotFound = () => (
    <section className="kai-wrap kai-section kai-empty">
        <h1 className="kai-h2">Page not found</h1>
        <p>That page isn't part of K·AI.</p>
        <Link className="kai-btn kai-btn--primary" to="/">Ask a question</Link>
    </section>
);

export default NotFound;
