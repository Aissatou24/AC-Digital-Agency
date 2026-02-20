import "./accueil.css";

function Accueil() {
  return (
    <div className="accueil">

      {/* HERO SECTION */}
      <section className="hero">
        <h1>Bienvenue chez AC Digital Agency</h1>
        <p>Transformons vos idées en solutions digitales innovantes</p>
        <button className="cta-btn">Découvrir nos services</button>
      </section>

      {/* SERVICES */}
      <section className="services">
        <h2>Nos Services</h2>

        <div className="service-cards">
          <div className="card">
            <h3>Création de Sites Web</h3>
            <p>Sites modernes, rapides et adaptés à tous les écrans.</p>
          </div>

          <div className="card">
            <h3>Applications Mobiles</h3>
            <p>Applications performantes pour Android et iOS.</p>
          </div>

          <div className="card">
            <h3>Marketing Digital</h3>
            <p>Stratégies efficaces pour augmenter votre visibilité.</p>
          </div>
        </div>
      </section>

      {/* STATISTIQUES */}
      <section className="stats">
        <div>
          <h3>+100</h3>
          <p>Projets réalisés</p>
        </div>
        <div>
          <h3>+50</h3>
          <p>Clients satisfaits</p>
        </div>
        <div>
          <h3>24/7</h3>
          <p>Support client</p>
        </div>
      </section>

    </div>
  );
}

export default Accueil;