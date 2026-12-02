import ConfettiLayer from "./confetti-layer";

export default function Home() {
  return (
    <main className="construction-page">
      <ConfettiLayer />

      <div className="construction-glow" aria-hidden="true" />

      <section
        className="construction-card"
        aria-labelledby="construction-title"
      >
        <div className="construction-badge">
          <span className="construction-badge-dot" aria-hidden="true" />
          Em construção
        </div>

        <p className="construction-kicker">
          Uma nova experiência está chegando
        </p>
        <h1 id="construction-title">Construindo o Tabnews-ia.</h1>
        <p className="construction-description">
          Estamos preparando tudo com cuidado. Em breve, o Tabnews-ia estará
          pronto para você.
        </p>
      </section>
    </main>
  );
}
