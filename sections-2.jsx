/* global React */
const { useState: useState2 } = React;

// =================== 12 SLIDES (CORE) ===================
function SlidesSection() {
  const [open, setOpen] = useState2(0);
  const data = window.SLIDES_DATA;
  return (
    <section className="dark" id="estructura">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">03 · Estructura</div>
            <h2 className="section-title">Las 12 slides <em>esenciales.</em></h2>
          </div>
          <p className="section-lede">
            La columna vertebral de tu pitch. Tocá cualquier slide para abrirla: vas a ver qué debe contener, un ejemplo aplicado a software y los errores más comunes que la arruinan.
          </p>
        </div>

        <div className="slides-intro">
          <p style={{color: "#B4B9C7", margin: 0, maxWidth: "50ch"}}>
            No tienen que ser exactamente 12 ni en este orden. Pero ningún pitch deck profesional puede faltar a más de dos de estas slides sin perder solidez.
          </p>
          <div className="meta">
            <span>12 / 12</span>
            <span>·</span>
            <span>Tocá para expandir</span>
          </div>
        </div>

        <div className="slides-grid">
          {data.map((s, i) => (
            <SlideCard
              key={i}
              slide={s}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SlideCard({ slide, isOpen, onToggle }) {
  return (
    <article className={"slide-card" + (isOpen ? " open" : "")} onClick={onToggle}>
      <div className="sc-head">
        <span className="sc-n">SLIDE · {slide.n}</span>
      </div>
      <h3 className="sc-title">{slide.title}</h3>
      <p className="sc-sub">{slide.sub}</p>
      <div className="sc-foot">
        <span>{isOpen ? "Cerrar" : "Ver detalle"}</span>
        <span className="sc-chev">+</span>
      </div>

      {isOpen && (
        <div className="sc-detail" onClick={(e) => e.stopPropagation()}>
          <div className="sc-block">
            <h5>Objetivo</h5>
            <p style={{color: "#C9CDD8", fontSize: 14, margin: "0 0 18px", lineHeight: 1.5}}>
              {slide.objetivo}
            </p>
            <h5>Debe incluir</h5>
            <ul className="sc-list">
              {slide.debeIncluir.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </div>

          <div className="sc-block example">
            <h5>Ejemplo aplicado</h5>
            <div className="sc-quote">{slide.ejemplo}</div>
            <div className="sc-mockup">{slide.mockup}</div>
          </div>

          <div className="sc-block errors">
            <h5>Errores a evitar</h5>
            <ul className="sc-list">
              {slide.errores.map((e, i) => <li key={i}>{e}</li>)}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}

// =================== EJEMPLO MEDITURNOS ===================
function ExampleSection() {
  const [tab, setTab] = useState2(0);
  const data = window.EXAMPLE_DATA;
  const current = data[tab];
  return (
    <section id="ejemplo">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">04 · Ejemplo aplicado</div>
            <h2 className="section-title">El pitch de <em>MediTurnos,</em> slide por slide.</h2>
          </div>
          <p className="section-lede">
            Un caso simulado de una app de turnos médicos. Recorré las 12 slides reales para ver cómo se aplica cada principio en un proyecto concreto.
          </p>
        </div>

        <div className="ex-tabs">
          {data.map((d, i) => (
            <button
              key={i}
              className={"ex-tab" + (i === tab ? " active" : "")}
              onClick={() => setTab(i)}
            >
              {d.n} {d.label}
            </button>
          ))}
        </div>

        <div className="ex-panel">
          <div className="ex-slide">
            <div className="num">SLIDE · {current.n}</div>
            <div className="label">{current.label} · MediTurnos</div>
            <h3>
              {(() => {
                const words = current.title.split(" ");
                const mid = Math.ceil(words.length / 2);
                return (<>
                  {words.slice(0, mid).join(" ")}{" "}
                  <em>{words.slice(mid).join(" ")}</em>
                </>);
              })()}
            </h3>
            <p className="body">{current.subtitle}</p>
          </div>

          <div className="ex-side">
            <h4>Objetivo de esta slide</h4>
            <p>{current.side.obj}</p>
            <div className="stripe"></div>
            <h4>Cómo se construye</h4>
            <p>{current.side.detail}</p>
            <div className="stripe"></div>
            <dl>
              <dt>Tiempo</dt>
              <dd>{["30 s","1 min","1 min","1 min","2 min","1 min","1 min","1 min","1 min","1 min","1 min","30 s"][tab]}</dd>
              <dt>Quién habla</dt>
              <dd>{["Equipo","Producto","UX","Producto","Demo","Producto","Negocio","Negocio","Producto","Tech","PM","Equipo"][tab]}</dd>
              <dt>Recurso visual</dt>
              <dd>{["Logo + tagline","Cita real","Persona card","Antes/Después","Demo screens","Grid de íconos","Mapa de mercado","Tabla de planes","Matriz","Diagrama","Timeline","Equipo + cita"][tab]}</dd>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { SlidesSection, ExampleSection });
