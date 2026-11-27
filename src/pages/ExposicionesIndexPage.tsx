import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { exposicionLinks } from '../components/guia/GuiaParts';
import { exposicionesAlumnos } from '../data/exposicionesAlumnos.data';
import './ClasePage.styles.css';

export const ExposicionesIndexPage: React.FC = () => {
  const items = [
    ...exposicionesAlumnos.map((e) => ({ to: `/exposicion/${e.slug}`, title: e.title, meta: `${e.date} · ${e.equipo}` })),
    ...exposicionLinks.map((l) => ({ to: l.to, title: l.label, meta: l.meta })),
  ];

  return (
    <div className="clase-page container-tight">
      <header className="clase-header">
        <p className="clase-kicker">Exposiciones de la clase · {items.length} páginas</p>
        <h1 className="type-display-lg">Exposiciones</h1>
        <p className="clase-idea">Resúmenes visuales de las presentaciones de los compañeros.</p>
      </header>

      <section className="clase-section">
        <ul className="clases-list">
          {items.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="clases-row">
                <span className="clases-body">
                  <span className="clases-title">{item.title}</span>
                  <span className="clases-meta">{item.meta}</span>
                </span>
                <ArrowRight size={16} className="clases-arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
