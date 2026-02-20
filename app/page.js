export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <span className="badge">Especialistas en frenos</span>
        <h1>Balatas Xalapa Taller</h1>
        <p className="subtitle">
          Diagnóstico claro y cambios de balatas para que manejes seguro.
        </p>
        <p className="hero-notes">
          Revisamos frenos, discos y líquido para que tu auto responda a tiempo.
        </p>
        <div className="cta">
          <a className="btn" href="tel:5638687826">Llámanos</a>
          <a
            className="btn wa"
            href="https://wa.me/5638687826"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <a className="btn ghost" href="#ubicacion">Ver ubicación</a>
        </div>
        <div className="highlights grid grid-3">
          <div className="highlight">
            <strong>Diagnóstico confiable</strong>
            <span>Detectamos ruidos, vibraciones y desgaste real.</span>
          </div>
          <div className="highlight">
            <strong>Refacciones seguras</strong>
            <span>Te explicamos opciones y garantías disponibles.</span>
          </div>
          <div className="highlight">
            <strong>Trabajo puntual</strong>
            <span>Entregas a tiempo con comunicación clara.</span>
          </div>
        </div>
      </header>

      <section className="section" id="servicios">
        <h2>Servicios</h2>
        <div className="grid grid-3">
          <div className="panel">
            <h3>Cambio de balatas</h3>
            <p>Reemplazo completo con revisión del sistema.</p>
          </div>
          <div className="panel">
            <h3>Revisión de discos</h3>
            <p>Verificamos desgaste y alineación del frenado.</p>
          </div>
          <div className="panel">
            <h3>Mantenimiento preventivo</h3>
            <p>Chequeo de líquido y componentes de seguridad.</p>
          </div>
        </div>
      </section>

      <section className="section" id="beneficios">
        <h2>Beneficios</h2>
        <div className="grid grid-3">
          <div className="panel">
            <h3>Presupuesto sin sorpresas</h3>
            <p>Te decimos lo necesario antes de trabajar.</p>
          </div>
          <div className="panel">
            <h3>Experiencia local</h3>
            <p>Atención directa por técnicos con oficio.</p>
          </div>
          <div className="panel">
            <h3>Seguridad al volante</h3>
            <p>Frenos firmes para ciudad y carretera.</p>
          </div>
        </div>
      </section>

      <section className="section" id="testimonios">
        <h2>Testimonios</h2>
        <div className="grid grid-2">
          <blockquote className="quote">
            “Me explicaron el problema y el coche frenó perfecto.”
            <span>— Marco, cliente</span>
          </blockquote>
          <blockquote className="quote">
            “Servicio rápido y precios claros.”
            <span>— Laura, vecina</span>
          </blockquote>
        </div>
      </section>

      <section className="section" id="horarios">
        <h2>Horario</h2>
        <div className="panel">
          <p>🕘 Lunes a Sábado: 8:00 am – 7:00 pm</p>
          <p>🕘 Domingo: 9:00 am – 2:00 pm</p>
          <p className="muted">(Horario sujeto a cambios, confirma tu visita)</p>
        </div>
      </section>

      <section className="section" id="ubicacion">
        <h2>Ubicación y contacto</h2>
        <div className="location-card grid grid-2">
          <div>
            <p>
              📍 Ignacio Medina Jiménez 4, Unidad Habitacional Deportiva El
              Castillo, 91183 Xalapa-Enríquez, Ver.
            </p>
            <ul>
              <li><strong>Teléfono:</strong> 56 3868 7826</li>
              <li><strong>WhatsApp:</strong> 5638687826</li>
            </ul>
          </div>
          <div>
            <p>
              Atención para autos particulares y flotillas pequeñas en la zona
              de El Castillo.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="cta-banner">
          <div>
            <h3>Agenda tu revisión de frenos</h3>
            <p>Te damos diagnóstico rápido y opciones claras.</p>
          </div>
          <div className="cta">
            <a className="btn" href="tel:5638687826">Llamar</a>
            <a
              className="btn wa"
              href="https://wa.me/5638687826"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>Hecho con cariño en Xalapa. ¡Te esperamos!</p>
      </footer>
    </main>
  );
}
