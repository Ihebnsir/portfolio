import certifications from '../../data/certifications';

function CertificationList() {
  return (
    <section id="certifications" className="band band-alt" aria-labelledby="certifications-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="certifications-title">Certifications</h2>
        </header>
        <ul className="credential-list">
          {certifications.map((cert) => (
            <li key={cert.id} className="credential-row">
              <div className="credential-main">
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
              </div>
              <p className="credential-meta">
                <span className="chip">{cert.category}</span>
                {cert.date && <span className="credential-date">{cert.date}</span>}
              </p>
              <a
                className="text-link credential-link"
                href={cert.pdfUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View the ${cert.title} certificate (PDF, opens in a new tab)`}
              >
                View certificate
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CertificationList;
