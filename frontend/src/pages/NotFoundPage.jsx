import { ArrowRight } from "lucide-react";

function NotFoundPage({ navigateTo }) {
  return (
    <section className="not-found page-wrap">
      <span className="eyebrow">404 / PAGE NOT FOUND</span>
      <h1>This page isn’t here.</h1>
      <a className="button button-dark" href="/" onClick={(event) => navigateTo(event, "/")}>
        Back to home <ArrowRight size={16} />
      </a>
    </section>
  );
}

export default NotFoundPage;
