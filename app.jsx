/* global React, ReactDOM */
const { useEffect: useEffectApp } = React;

function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="#hero" className="brand" style={{textDecoration: "none", color: "inherit"}}>
          <span className="brand-mark"></span>
          <span>Pitch Deck · Guía</span>
        </a>
        <div className="nav-links">
          <a href="#que-es">Fundamentos</a>
          <a href="#duracion">Tiempos</a>
          <a href="#estructura">12 slides</a>
          <a href="#ejemplo">Ejemplo</a>
          <a href="#checklist">Checklist</a>
          <a href="#errores">Errores</a>
          <a href="#exponer">Cómo exponer</a>
          <a href="#rubrica">Rúbrica</a>
        </div>
        <a href="#estructura" className="nav-cta">Comenzar guía →</a>
      </div>
    </nav>
  );
}

function ReadProgress() {
  const [w, setW] = React.useState(0);
  useEffectApp(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setW(total > 0 ? (h.scrollTop / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="read-progress"><span style={{width: w + "%"}}></span></div>;
}

function App() {
  return (
    <>
      <ReadProgress />
      <Nav />
      <Hero />
      <WhatIs />
      <TimelineSection />
      <SlidesSection />
      <ExampleSection />
      <ChecklistSection />
      <ErrorsSection />
      <PresentingSection />
      <TemplateSection />
      <RubricSection />
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
