/* global React */
const { useState: useState3 } = React;

// =================== CHECKLIST ===================
function ChecklistSection() {
  const items = window.CHECKLIST_DATA;
  const [checked, setChecked] = useState3(new Set());
  const toggle = (i) => {
    const next = new Set(checked);
    next.has(i) ? next.delete(i) : next.add(i);
    setChecked(next);
  };
  const pct = Math.round((checked.size / items.length) * 100);
  return (
    <section className="cream" id="checklist">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">05 · Antes de presentar</div>
            <h2 className="section-title">Checklist <em>final.</em></h2>
          </div>
          <p className="section-lede">
            Si podés marcar las 12, estás listo. Si te faltan más de 3, vuelvan a revisar el deck con el equipo antes de presentar.
          </p>
        </div>

        <div className="cl-progress">
          <span>Progreso</span>
          <div className="cl-bar"><span style={{width: pct + "%"}}></span></div>
          <span>{checked.size} / {items.length} · {pct}%</span>
        </div>

        <div className="checklist">
          {items.map((t, i) => (
            <div
              key={i}
              className={"cl-item" + (checked.has(i) ? " checked" : "")}
              onClick={() => toggle(i)}
            >
              <span className="cl-box">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6.5L4.5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="cl-text">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =================== ERRORES ===================
function ErrorsSection() {
  const data = window.ERRORS_DATA;
  return (
    <section id="errores">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">06 · Lo que arruina un pitch</div>
            <h2 className="section-title">Errores que <em>matan</em> tu deck.</h2>
          </div>
          <p className="section-lede">
            Los 10 errores que aparecen una y otra vez en presentaciones estudiantiles —y que el jurado detecta en los primeros minutos.
          </p>
        </div>

        <div className="errors-grid">
          {data.map((e, i) => (
            <div className="err-card" key={i}>
              <div className="err-n">{String(i + 1).padStart(2, "0")}</div>
              <div className="err-body">
                <h4>{e.t}</h4>
                <p>{e.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =================== CÓMO EXPONER ===================
function PresentingSection() {
  return (
    <section className="cream" id="exponer">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">07 · Presentación oral</div>
            <h2 className="section-title">Cómo <em>contar</em> bien tu pitch.</h2>
          </div>
          <p className="section-lede">
            El deck es solo el apoyo. La presentación se gana o se pierde con lo que decís, cómo lo decís y cómo respondés cuando te preguntan.
          </p>
        </div>

        <div className="tips-grid">
          <div className="tips-list">
            {window.TIPS_DATA.map((t, i) => (
              <div className="tip" key={i}>
                <span className="tip-num">{String(i + 1).padStart(2, "0")}</span>
                <p>{t}</p>
              </div>
            ))}
          </div>

          <div>
            <h4 style={{fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--ink-mute)", margin: "0 0 16px"}}>
              Guion rápido de exposición
            </h4>
            <table className="guide-table">
              <thead>
                <tr>
                  <th>Momento</th>
                  <th>Qué hacer</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Inicio</td><td>Captar la atención con un dato, pregunta o historia corta.</td></tr>
                <tr><td>Desarrollo</td><td>Explicar problema, usuario y solución en orden, sin saltos.</td></tr>
                <tr><td>Demo</td><td>Mostrar el flujo principal del producto, no todas las pantallas.</td></tr>
                <tr><td>Cierre</td><td>Reforzar la idea principal con una frase fuerte y un pedido.</td></tr>
                <tr><td>Preguntas</td><td>Responder con claridad. Si no sabés, decilo y proponé volver con la respuesta.</td></tr>
              </tbody>
            </table>

            <div className="card" style={{marginTop: 24, background: "var(--ink)", color: "var(--bg)", borderColor: "var(--ink)"}}>
              <div style={{fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--mint)", marginBottom: 10}}>
                Consejo del profesor
              </div>
              <div style={{fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 22, lineHeight: 1.3}}>
                Practiquen en voz alta, con cronómetro, mínimo 5 veces. La primera siempre dura el doble de lo que pensaban.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =================== PLANTILLA ===================
function TemplateSection() {
  const titles = [
    "Portada", "Problema", "Usuario", "Solución",
    "Producto", "Funcionalidades", "Mercado", "Modelo de negocio",
    "Competencia", "Tecnología", "Roadmap", "Equipo y cierre"
  ];
  return (
    <section id="plantilla">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">08 · Plantilla base</div>
            <h2 className="section-title">Tu pitch deck, <em>listo para llenar.</em></h2>
          </div>
          <p className="section-lede">
            Una plantilla visual con las 12 slides en orden. Usala como esqueleto para empezar tu propio deck y reemplazá cada bloque con tu proyecto.
          </p>
        </div>

        <div className="template-grid">
          {titles.map((t, i) => {
            const accent = i === 0 || i === 11;
            return (
              <div key={i} className="tpl-card" style={accent ? {background: "var(--ink)", borderColor: "var(--ink)"} : {}}>
                <div className="tpl-num" style={accent ? {color: "var(--mint)"} : {}}>SLIDE · {String(i + 1).padStart(2, "0")}</div>
                <div className="tpl-title" style={accent ? {color: "var(--bg)"} : {}}>{t}</div>
                <div className="tpl-foot">
                  <span className="fill"></span>
                  <span className={i > 0 ? "fill" : ""}></span>
                  <span className={i > 2 ? "fill" : ""}></span>
                  <span className={i > 5 ? "fill" : ""}></span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="template-cta">
          <a href="#estructura" className="btn primary">
            Usar esta estructura para mi proyecto <span className="arrow">→</span>
          </a>
          <span style={{fontSize: 14, color: "var(--ink-soft)"}}>
            Recomendado: copiala en Figma, Google Slides o Keynote.
          </span>
        </div>
      </div>
    </section>
  );
}

// =================== RÚBRICA ===================
function RubricSection() {
  const data = window.RUBRIC_DATA;
  return (
    <section className="cream" id="rubrica">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">09 · Evaluación docente</div>
            <h2 className="section-title">Cómo se va a <em>evaluar</em> tu pitch.</h2>
          </div>
          <p className="section-lede">
            Rúbrica orientativa para que sepas exactamente qué mira cada profesor o jurado. Los 7 criterios que definen un pitch deck excelente.
          </p>
        </div>

        <table className="rubric">
          <thead>
            <tr>
              <th style={{width: "22%"}}>Criterio</th>
              <th>Excelente · 5</th>
              <th>Bueno · 3</th>
              <th>A mejorar · 1</th>
            </tr>
          </thead>
          <tbody>
            {data.map((r, i) => (
              <tr key={i}>
                <td>{r.criterio}</td>
                <td>
                  <div className="score-cell exc">
                    <span className="grade">Excelente</span>
                    <span>{r.e}</span>
                    <span className="dots">
                      <span></span><span></span><span></span><span></span><span></span>
                    </span>
                  </div>
                </td>
                <td>
                  <div className="score-cell mid">
                    <span className="grade">Bueno</span>
                    <span>{r.b}</span>
                    <span className="dots">
                      <span></span><span></span><span></span><span></span><span></span>
                    </span>
                  </div>
                </td>
                <td>
                  <div className="score-cell low">
                    <span className="grade">A mejorar</span>
                    <span>{r.a}</span>
                    <span className="dots">
                      <span></span><span></span><span></span><span></span><span></span>
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// =================== FOOTER ===================
function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="foot-title">Tu proyecto merece<br/>una buena presentación.</div>
            <p style={{marginTop: 20, maxWidth: "42ch"}}>
              Esta guía es una herramienta de la cátedra. Usala todas las veces que necesites mientras armás y ensayás tu pitch.
            </p>
          </div>
          <div>
            <h5>Secciones</h5>
            <a href="#que-es">Qué es un pitch deck</a>
            <a href="#duracion">Duración ideal</a>
            <a href="#estructura">Las 12 slides</a>
            <a href="#ejemplo">Ejemplo MediTurnos</a>
          </div>
          <div>
            <h5>Recursos</h5>
            <a href="#checklist">Checklist final</a>
            <a href="#errores">Errores comunes</a>
            <a href="#exponer">Cómo exponer</a>
            <a href="#rubrica">Rúbrica de evaluación</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>TECNICATURA · DESARROLLO DE SOFTWARE</span>
          <span>GUÍA DIDÁCTICA · 2026</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {
  ChecklistSection, ErrorsSection, PresentingSection,
  TemplateSection, RubricSection, Footer
});
