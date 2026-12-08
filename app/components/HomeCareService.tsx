import './home-care-service.css';

const whatsappMessage = encodeURIComponent('Buongiorno Francesca, vorrei informazioni sul servizio di ricerca badanti e assistenti familiari per un mio familiare.');

export default function HomeCareService() {
  return (
    <section className="home-care" id="assistenza-domiciliare" aria-labelledby="home-care-title">
      <div className="home-care-heading">
        <span className="home-care-label">UN SERVIZIO PRINCIPALE · DEDICATO ALLE FAMIGLIE</span>
        <p>Una presenza in casa, un aiuto per tutta la famiglia.</p>
      </div>
      <div className="home-care-grid">
        <figure className="home-care-portrait">
          <img src="/antonio.png" alt="Antonio di Abitare Insieme" width="825" height="941" loading="lazy" />
          <figcaption>Antonio</figcaption>
        </figure>
        <div className="home-care-copy">
          <h2 id="home-care-title">Cerchi una badante per un tuo familiare?</h2>
          <p className="home-care-subtitle">Ricerca di personale per l’assistenza domiciliare</p>
          <p>Ti aiutiamo a cercare la persona adatta alle esigenze della tua famiglia, con un contatto diretto e un percorso che parte dall’ascolto.</p>
          <ul className="home-care-benefits">
            <li><span aria-hidden="true">01</span><div><strong>Ascolto delle tue necessità</strong><p>Raccontaci di quale aiuto ha bisogno il tuo familiare.</p></div></li>
            <li><span aria-hidden="true">02</span><div><strong>Ricerca di badanti e assistenti familiari</strong><p>Ti affianchiamo nella ricerca del personale per l’assistenza a casa.</p></div></li>
            <li><span aria-hidden="true">03</span><div><strong>Supporto nella scelta</strong><p>Valutiamo insieme le esigenze della tua famiglia.</p></div></li>
          </ul>
          <div className="home-care-actions">
            <a className="button" href={`https://wa.me/393386665948?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">Scrivi a Francesca su WhatsApp →</a>
            <a className="home-care-phone" href="tel:+393386665948">Chiama Francesca · 338 666 5948</a>
          </div>
          <small className="home-care-note">Chiedi informazioni ad Antonio e Francesca. Il contatto è diretto, senza registrazione.</small>
        </div>
        <figure className="home-care-portrait">
          <img src="/francesca.png" alt="Francesca di Abitare Insieme" width="824" height="941" loading="lazy" />
          <figcaption>Francesca</figcaption>
        </figure>
      </div>
      <p className="home-care-motto">Vicini a te, nella cura di chi ami.</p>
    </section>
  );
}
