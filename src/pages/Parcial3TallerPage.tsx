import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import respuestas from '../../parcial3/Respuestas_Taller_Parcial3.md?raw';
import { MdBlockView, groupSections, headingId, parseMarkdown } from '../components/markdown/MarkdownView';
import { p3Topics, tallerQuestions } from '../data/parcial3.data';
import { sectionSlug } from '../data/clases';
import './GuiaEstudioPage.styles.css';
import './ClasePage.styles.css';
import './ParcialPracticaPage.styles.css';
import '../components/parcial3/Parcial3.styles.css';

const sections = groupSections(parseMarkdown(respuestas));

const BackToPlan: React.FC<{ bottom?: boolean }> = ({ bottom }) => (
  <Link to="/parcial3" className={`clase-back p3-back${bottom ? ' p3-back-bottom' : ''}`}>
    <ArrowLeft size={16} /> Volver al plan
  </Link>
);

export const Parcial3TallerPage: React.FC = () => (
  <div className="guia-page container-tight p3-page p3-taller fam-model">
    <BackToPlan />
    <header className="guia-header">
      <p className="guia-kicker">Parcial 3 · taller de estudio · {tallerQuestions.length} preguntas</p>
      <h1 className="type-display-lg">Respuestas del taller</h1>
      <p className="guia-lead">
        Cada respuesta sale de los PDFs y de lo visto en clase. Léela, abre «Ver en la guía» para entenderla con el gráfico o el widget, y luego
        escríbela con tus palabras. En las guías, los chips <b>🔑 Clave del taller</b> marcan dónde está cada respuesta.
      </p>
      <nav className="clase-terms parcial-toc" aria-label="Bloques">
        {sections.filter((s) => s.heading).map((s) => (
          <a key={s.heading} href={`#${sectionSlug(s.heading!)}`}>{s.heading}</a>
        ))}
      </nav>
    </header>

    {sections.map((s, i) => {
      const topic = p3Topics[i];
      return (
        <section key={s.heading ?? i} id={s.heading ? sectionSlug(s.heading) : undefined} className={`clase-section ${topic?.fam ?? ''}`}>
          {s.heading && <h2>{s.heading}</h2>}
          {topic && <Link to={topic.to} className="p3-guide-link">Abrir la guía de {topic.title.toLowerCase()} →</Link>}
          {s.blocks.map((b, j) => {
            const id = b.t === 'h' ? headingId(b.text) : undefined;
            const q = id && tallerQuestions.find((t) => `p${t.n}` === id);
            const guide = q && p3Topics.find((t) => t.id === q.topic);
            return (
              <React.Fragment key={j}>
                <MdBlockView block={b} />
                {q && guide && <Link to={`${guide.to}#k${q.n}`} className="p3-guide-link">Ver en la guía →</Link>}
              </React.Fragment>
            );
          })}
        </section>
      );
    })}

    <BackToPlan bottom />
  </div>
);
