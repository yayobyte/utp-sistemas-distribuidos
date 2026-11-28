import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import solucion from '../../parcial2/Solucion_Parcial2_MedGrid.md?raw';
import diagrama from '../../parcial2/diagrama_secuencia_4_1.svg';
import { MdBlockView, groupSections, parseMarkdown } from '../components/markdown/MarkdownView';
import { sectionSlug } from '../data/clases';
import './ClasePage.styles.css';
import './ParcialPracticaPage.styles.css';

const sections = groupSections(parseMarkdown(solucion));
const images = { 'diagrama_secuencia_4_1.png': diagrama };

export const ParcialPracticaPage: React.FC = () => (
  <article className="clase-page container-tight tema-nom">
    <Link to="/talleres" className="clase-back">
      <ArrowLeft size={16} /> Volver a talleres
    </Link>

    <header className="clase-header">
      <p className="clase-kicker">Parcial 2 · práctica · caso MedGrid</p>
      <h1 className="type-display-lg">Plataforma Distribuida MedGrid</h1>
      <p className="clase-idea">
        Solución del caso, restringida a lo visto en las clases 15–19 y en las exposiciones. Es la misma versión que se pega en el Google Doc
        del Classroom.
      </p>
      <nav className="clase-terms parcial-toc" aria-label="Secciones">
        {sections.filter((s) => s.heading).map((s) => (
          <a key={s.heading} href={`#${sectionSlug(s.heading!)}`}>{s.heading}</a>
        ))}
      </nav>
    </header>

    {sections.map((s, i) => (
      <section key={s.heading ?? i} id={s.heading ? sectionSlug(s.heading) : undefined} className="clase-section">
        {s.heading && <h2>{s.heading}</h2>}
        {s.blocks.map((b, j) => <MdBlockView key={j} block={b} images={images} />)}
      </section>
    ))}

    <Link to="/talleres" className="clase-back clase-back-bottom">
      <ArrowLeft size={16} /> Volver a talleres
    </Link>
  </article>
);
