import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getTallerPath, isTallerAvailable, statusLabels, talleresRegistry } from '../data/talleres.registry';
import './ClasePage.styles.css';

interface Row {
  to?: string;
  num: string;
  title: string;
  meta: string;
}

/** Practical work done outside the numbered talleres, listed with its corte. */
const extras: Record<string, Row[]> = {
  'Parcial 2': [
    {
      to: '/talleres/parcial-2',
      num: 'P2',
      title: 'Parcial 2 · Práctica: Plataforma Distribuida MedGrid',
      meta: 'Entregado en Google Docs · Comunicación · Almacenamiento · Nombres y directorio · Integración',
    },
  ],
};

export const TalleresIndexPage: React.FC = () => {
  const cortes = [...new Set(talleresRegistry.map((t) => t.corte))];

  return (
    <div className="clase-page container-tight tema-nom">
      <header className="clase-header">
        <p className="clase-kicker">Trabajos prácticos · {talleresRegistry.length + Object.values(extras).flat().length} páginas</p>
        <h1 className="type-display-lg">Talleres</h1>
        <p className="clase-idea">Los talleres del curso y el caso práctico del segundo parcial.</p>
      </header>

      {cortes.map((corte) => {
        const rows: Row[] = [
          ...talleresRegistry.filter((t) => t.corte === corte).map((t) => ({
            to: isTallerAvailable(t) ? getTallerPath(t) : undefined,
            num: String(t.number).padStart(2, '0'),
            title: t.title,
            meta: `${t.topic} · ${statusLabels[t.status]}`,
          })),
          ...(extras[corte] ?? []),
        ];
        return (
          <section key={corte} className="clase-section">
            <h2>{corte}</h2>
            <ul className="clases-list">
              {rows.map((r) => {
                const body = (
                  <>
                    <span className="clases-num">{r.num}</span>
                    <span className="clases-body">
                      <span className="clases-title">{r.title}</span>
                      <span className="clases-meta">{r.meta}</span>
                    </span>
                  </>
                );
                return (
                  <li key={r.num}>
                    {r.to ? (
                      <Link to={r.to} className="clases-row">
                        {body}
                        <ArrowRight size={16} className="clases-arrow" />
                      </Link>
                    ) : (
                      <div className="clases-row" aria-disabled="true">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
};
