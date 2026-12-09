import { ArrowUpRight } from "lucide-react";

function SiteFooter({ navigateTo }) {
  return (
    <footer className="site-footer page-wrap">
      <a className="wordmark" href="/" onClick={(event) => navigateTo(event, "/")}>
        FO<span>.</span>
      </a>
      <span>Designed &amp; built with care by Fredrick Ogbodo</span>
      <a className="back-top" href="/" onClick={(event) => navigateTo(event, "/")}>
        Back to home <ArrowUpRight size={14} />
      </a>
      <span className="footer-year">© {new Date().getFullYear()}</span>
    </footer>
  );
}

export default SiteFooter;
