/* global React */
const { useState, useEffect, useMemo, useRef } = React;

// =================== HERO ===================
function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow">
              <span className="dot"></span>
              Tecnicatura Superior en Desarrollo de Software · Guía 01
            </div>
            <h1 className="hero-title">
              Cómo armar un<br/>
              pitch deck que<br/>
              <em>realmente convenza.</em>
            </h1>
            <p className="hero-sub">
              Una guía paso a paso para presentar tu proyecto de software de forma clara, estratégica y profesional —ante docentes, jurado o inversores.
            </p>
            <blockquote className="hero-quote">
              “Un pitch deck no es solo una presentación bonita: es la herramienta que demuestra que tu proyecto resuelve un problema real, tiene usuarios posibles, un modelo viable y un equipo capaz de ejecutarlo.”
            </blockquote>
            <div className="hero-cta">
              <a href="#estructura" className="btn primary">
                Ver las 12 slides esenciales <span className="arrow">→</span>
              </a>
              <a href="#ejemplo" className="btn ghost">
                Ver ejemplo completo
              </a>
            </div>
          </div>

          <HeroVisual />
        </div>

        <div className="hero-strip">
          <div className="hero-stat">
            <div className="hero-stat-num"><em>12</em></div>
            <div className="hero-stat-label">Slides esenciales</div>
            <div className="hero-stat-desc">La estructura completa que cubre todo lo que el jurado necesita ver.</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">7–10<span className="muted" style={{fontSize: 22}}> min</span></div>
            <div className="hero-stat-label">Duración ideal</div>
            <div className="hero-stat-desc">Plus 3 a 5 minutos para preguntas del jurado o invitados.</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">1<span className="muted" style={{fontSize: 22}}> idea</span></div>
            <div className="hero-stat-label">Por slide</div>
            <div className="hero-stat-desc">Una idea fuerte por pantalla, no diez débiles peleando.</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">0<span className="muted" style={{fontSize: 22}}> excusas</span></div>
            <div className="hero-stat-label">Para no practicar</div>
            <div className="hero-stat-desc">El 80% de los pitches malos no fallan por la idea, fallan por falta de ensayo.</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  const [active, setActive] = useState(3);
  useEffect(() => {
    const id = setInterval(() => setActive(a => (a + 1) % 12), 2200);
    return () => clearInterval(id);
  }, []);
  const slide = window.SLIDES_DATA[active];
  return (
    <div className="hero-visual">
      <div className="hv-bar">
        <span className="hv-dot" style={{background: "#FF5F57"}}></span>
        <span className="hv-dot" style={{background: "#FEBC2E"}}></span>
        <span className="hv-dot" style={{background: "#28C840"}}></span>
        <div className="hv-tabs">
          <span className="active">pitch-deck.key</span>
          <span>guion.md</span>
        </div>
        <div style={{marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-mute)"}}>
          {String(active + 1).padStart(2, "0")} / 12
        </div>
      </div>

      <div className="hv-slide">
        <div className="hv-slide-num">SLIDE · {slide.n}</div>
        <h2 className="hv-slide-title">
          {slide.title.split(" ")[0]}{" "}
          <em>{slide.title.split(" ").slice(1).join(" ") || ""}</em>
        </h2>
        <div className="hv-slide-meta">
          <span>OBJ · {slide.objetivo.slice(0, 38)}…</span>
        </div>
      </div>

      <div className="hv-thumbs">
        {window.SLIDES_DATA.map((s, i) => (
          <div
            key={i}
            className={"hv-thumb" + (i === active ? " active" : "")}
            onClick={() => setActive(i)}
            title={s.title}
          ></div>
        ))}
      </div>
    </div>
  );
}

// =================== QUÉ ES ===================
function WhatIs() {
  const questions = [
    "¿Qué problema existe?",
    "¿A quién le ocurre?",
    "¿Cómo lo resolvemos?",
    "¿Qué producto construimos?",
    "¿Por qué es diferente?",
    "¿Cómo se sostiene?",
    "¿Quiénes lo hacen posible?",
    "¿Qué necesitamos para avanzar?"
  ];
  return (
    <section id="que-es">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">01 · Fundamentos</div>
            <h2 className="section-title">Qué es, en serio, <em>un pitch deck.</em></h2>
          </div>
          <p className="section-lede">
            No es un PowerPoint con muchas pantallas. Es una herramienta estratégica para que alguien entienda tu proyecto en pocos minutos —y quiera saber más.
          </p>
        </div>

        <div className="what-grid">
          <div className="what-body">
            <p>
              Un pitch deck es una presentación <strong>breve, visual y estratégica</strong> que explica un proyecto, producto o solución tecnológica ante un público específico: docentes, jurado, inversores, clientes o socios potenciales.
            </p>
            <p>
              No alcanza con que se vea bien. Tiene que responder rápido y con claridad las preguntas que toda persona se hace cuando le presentás algo nuevo:
            </p>
            <div className="what-questions">
              {questions.map((q, i) => (
                <div className="wq" key={i}>
                  <span className="wq-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="wq-t">{q}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="idea-card">
            <div className="idea-eyebrow">Idea clave</div>
            <div className="idea-quote">
              “El pitch deck debe hacer que una persona entienda el valor de tu proyecto en pocos minutos.”
            </div>
            <div className="idea-foot">
              Si después de 3 minutos el jurado no entendió qué hacés ni para quién, el deck no funcionó —por más lindo que se vea.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =================== TIMELINE ===================
function TimelineSection() {
  const [active, setActive] = useState(1);
  const data = window.TIMELINE_DATA;
  const current = data[active];
  return (
    <section className="cream" id="duracion">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">02 · Tiempos</div>
            <h2 className="section-title">9 momentos en <em>9 minutos.</em></h2>
          </div>
          <p className="section-lede">
            La duración ideal para un pitch estudiantil es de 7 a 10 minutos de exposición más 3 a 5 minutos de preguntas. Pasá el mouse para ver el detalle de cada momento.
          </p>
        </div>

        <div className="timeline-wrap">
          <div className="timeline-total">
            Duración total · <b>9 minutos</b> de exposición + 3–5 min de preguntas
          </div>

          <div className="timeline" role="tablist">
            {data.map((b, i) => (
              <div
                key={i}
                className={"tl-block" + (i === active ? " active" : "")}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
              >
                {b.dur}
              </div>
            ))}
          </div>

          <div className="tl-labels">
            {data.map((b, i) => (
              <div key={i} className="tl-label">{b.title}</div>
            ))}
          </div>

          <div className="timeline-detail">
            <div>
              <div className="td-time">{current.time}</div>
              <div className="td-time-label">Min · {current.dur}</div>
            </div>
            <div className="td-head">
              <h3>{current.title}</h3>
              <p><strong style={{color: "var(--ink)", fontWeight: 500}}>Objetivo: </strong>{current.obj}.</p>
            </div>
            <div className="td-tip">
              <h4>Consejo del profesor</h4>
              <p>{current.tip}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Hero, WhatIs, TimelineSection });
