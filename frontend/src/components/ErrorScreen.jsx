import { ArrowRight } from "lucide-react";

function ErrorScreen({ message }) {
  return (
    <main className="error-screen" role="alert">
      <span className="eyebrow">PORTFOLIO / UNAVAILABLE</span>
      <h1>One moment, please.</h1>
      <p>{message}</p>
      <button className="button button-dark" onClick={() => window.location.reload()}>
        Try again <ArrowRight size={16} />
      </button>
    </main>
  );
}

export default ErrorScreen;
