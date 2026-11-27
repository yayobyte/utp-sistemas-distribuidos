import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BlockView } from './ClasePage';
import './ClasePage.styles.css';
import './ExposicionAlumnoPage.styles.css';

export const NuestraExposicionPage: React.FC = () => (
  <article className="clase-page container-tight tema-arq">
    <Link to="/exposiciones" className="clase-back">
      <ArrowLeft size={14} /> Exposiciones
    </Link>

    <header className="clase-header">
      <p className="clase-kicker">Nuestra exposición · Clase 21</p>
      <h1 className="type-display-lg">Pendiente de presentar</h1>
      <p className="clase-idea">Nuestro grupo estaba programado para la clase 21 y no pudo presentar. Seguimos pendientes.</p>
    </header>

    <section className="clase-section">
      <h2>Estado</h2>
      <BlockView block={{ type: 'flow', steps: ['Clase 21: no presentada', 'Fecha por definir', 'Tema y contenido por definir'] }} />
    </section>
  </article>
);
