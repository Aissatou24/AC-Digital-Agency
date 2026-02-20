import "./about.css";

function About() {
  return (
    <div className="about">
      <h1>Qui sommes-nous ?</h1>
      <p>AC Digital Agency est une agence digitale spécialisée dans la création de solutions web modernes et efficaces.
Nous aidons les entreprises à développer leur présence en ligne grâce à des stratégies innovantes et adaptées à leurs besoins..</p>

      <h3>Mission</h3>
      <p>Aider les entreprises à réussir leur transformation digitale grâce à des solutions innovantes et performantes..</p>

      <h3>Vision</h3>
      <p>Devenir une agence digitale de référence en Afrique, symbole d’innovation et d’excellence..</p>

      <h2 className="team-title">Notre Équipe</h2>

      <div className="team">
        <div className="card">
          <h4>Aissatou Cisse</h4>
          <p>CEO & Fondatrice</p>
        </div>

        <div className="card">
          <h4>Assane Diop</h4>
          <p>Développeur Full Stack</p>
        </div>

        <div className="card">
          <h4>Aminata Diagne</h4>
          <p>Designer UI/UX</p>
        </div>
      </div>
    </div>
  );
}

export default About;