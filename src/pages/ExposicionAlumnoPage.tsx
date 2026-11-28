import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getExposicionAlumno } from '../data/exposicionesAlumnos.data';
import { BlockView } from './ClasePage';
import { sectionSlug } from '../data/clases';
import './ClasePage.styles.css';
import './ExposicionAlumnoPage.styles.css';

export const ExposicionAlumnoPage: React.FC = () => {
  const { slug } = useParams();
  const exposicion = getExposicionAlumno(slug);
  if (!exposicion) return <Navigate to="/exposiciones" replace />;

  return (
    <article className="clase-page container-tight tema-arq">
      <Link to="/exposiciones" className="clase-back">
        <ArrowLeft size={16} /> Volver a exposiciones
      </Link>

      <header className="clase-header">
        <p className="clase-kicker">
          Exposición de estudiantes · {exposicion.date} · {exposicion.equipo}
        </p>
        <h1 className="type-display-lg">{exposicion.title}</h1>
        <p className="clase-idea">{exposicion.idea}</p>
        <ul className="clase-terms" aria-label="Términos clave">
          {exposicion.keyTerms.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </header>

      {exposicion.sections.map((section) => (
        <section key={section.heading} id={sectionSlug(section.heading)} className="clase-section">
          <h2>{section.heading}</h2>
          {section.expone && <p className="exp-alumno-speaker">Expone: {section.expone}</p>}
          {section.blocks.map((block, i) => <BlockView key={i} block={block} />)}
        </section>
      ))}

      <section className="clase-section">
        <h2>Relación con las clases</h2>
        <ul className="clase-list">
          {exposicion.relacionadas.map((r) => (
            <li key={r.to}><Link to={r.to}>{r.label}</Link></li>
          ))}
        </ul>
      </section>

      <Link to="/exposiciones" className="clase-back clase-back-bottom">
        <ArrowLeft size={16} /> Volver a exposiciones
      </Link>
    </article>
  );
};
