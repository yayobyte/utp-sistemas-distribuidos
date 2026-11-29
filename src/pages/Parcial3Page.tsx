import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { examDate, p3Days, p3Topics, tallerQuestions } from '../data/parcial3.data';
import './GuiaEstudioPage.styles.css';
import '../components/parcial3/Parcial3.styles.css';

const DONE_KEY = 'parcial3-dias-hechos';
const DAY_MS = 24 * 60 * 60 * 1000;
const VIDEO_HOURS = 6;

const fmtHours = (h: number) => `${String(h).replace('.', ',')} h`;
const localISO = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const readDone = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(DONE_KEY) ?? '[]');
  } catch {
    return [];
  }
};

const famOf = (topic: string) => p3Topics.find((t) => t.id === topic)?.fam ?? 'fam-scale';

export const Parcial3Page: React.FC = () => {
  const [done, setDone] = useState<string[]>(readDone);
  useEffect(() => {
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify(done));
    } catch {
      /* private mode: progress just isn't remembered */
    }
  }, [done]);

  const today = localISO(new Date());
  const daysLeft = Math.max(0, Math.round((Date.parse(examDate) - Date.parse(today)) / DAY_MS));
  const totalHours = p3Days.reduce((s, d) => s + d.hours, 0);
  const doneHours = p3Days.filter((d) => done.includes(d.id)).reduce((s, d) => s + d.hours, 0);
  const maxBar = Math.max(VIDEO_HOURS, ...p3Topics.map((t) => t.hours));

  const toggle = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));

  return (
    <div className="guia-page container-tight p3-page fam-model">
      <header className="guia-header">
        <p className="guia-kicker">Parcial 3 · meta: terminar el taller el sábado 29 de noviembre</p>
        <h1 className="type-display-lg">Plan de estudio</h1>
        <p className="guia-lead">
          En vez de ver 4 videos de hora y media, se estudia directo de los 3 PDFs con guías visuales: gráficos, widgets, tablas y lo que ya se
          vio en clase. El objetivo es responder las {tallerQuestions.length} preguntas del taller en dos días.
        </p>
      </header>

      <Link to="/parcial3/taller" className="p3-taller-cta">
        <b>🔑 Taller de Estudio</b>
      </Link>

      <div className="p3-countdown">
        <div className="p3-stat"><b>{daysLeft}</b><span>{daysLeft === 1 ? 'día para el parcial' : 'días para el parcial'}</span></div>
        <div className="p3-stat"><b>{fmtHours(totalHours)}</b><span>de estudio en {p3Days.length} días</span></div>
        <div className="p3-stat"><b>{fmtHours(doneHours)}</b><span>completadas ({done.length} de {p3Days.length} sesiones)</span></div>
        <div className="p3-stat"><b>141</b><span>diapositivas en 3 PDFs</span></div>
      </div>

      <section className="guia-section fam-model">
        <div className="guia-head">
          <span className="guia-eyebrow">Los 3 temas</span>
          <h2>Qué entra y cuánto tiempo darle</h2>
          <p>Sincronización es el tema más denso (relojes, exclusión mutua, elección, consenso y transacciones), por eso se lleva la mitad del tiempo.</p>
        </div>
        <nav className="guia-map" aria-label="Guías del parcial 3">
          {p3Topics.map((t) => (
            <Link key={t.id} to={t.to} className={`guia-tile ${t.fam}`}>
              <span className="guia-eyebrow">Tema {t.num} · {t.title}</span>
              <span className="guia-tile-q">{t.question}</span>
              <span className="guia-tile-terms">{t.terms}</span>
            </Link>
          ))}
        </nav>
        <div className="p3-bars" role="img" aria-label="Horas de estudio por tema comparadas con las horas de video">
          {p3Topics.map((t) => (
            <div key={t.id} className={`p3-bar ${t.fam}`}>
              <span>{t.title}</span>
              <span className="p3-bar-track"><span style={{ width: `${(t.hours / maxBar) * 100}%` }} /></span>
              <b>{fmtHours(t.hours)}</b>
            </div>
          ))}
          <div className="p3-bar">
            <span style={{ color: 'var(--color-body-muted)' }}>Solo ver los videos</span>
            <span className="p3-bar-track"><span style={{ width: `${(VIDEO_HOURS / maxBar) * 100}%`, background: 'var(--color-body-muted)' }} /></span>
            <b>{VIDEO_HOURS} h</b>
          </div>
        </div>
        <p className="p3-note">
          Los videos son 6 h de verlos sin pausar ni repasar. Con las guías y el taller son unas 7,5 h de estudio activo: entender cada
          pregunta, practicar con los widgets y comprobar con los quizzes.
        </p>
      </section>

      <section className="guia-section fam-model">
        <div className="guia-head">
          <span className="guia-eyebrow">Calendario</span>
          <h2>Dos días: hoy y mañana</h2>
          <p>
            Por cada pregunta: lee la respuesta del taller (2 min), abre su pista 🔑 en la guía y usa el widget si hay (3 min), y escríbela con tus
            palabras. Marca cada día al terminarlo; el progreso se guarda en este navegador.
          </p>
        </div>
        <ol className="p3-days">
          {p3Days.map((d) => {
            const topic = p3Topics.find((t) => t.id === d.topic);
            const isDone = done.includes(d.id);
            return (
              <li key={d.id} className={`p3-day ${famOf(d.topic)}${isDone ? ' is-done' : ''}${d.date === today ? ' is-today' : ''}`}>
                <span className="p3-day-date">
                  {d.label}
                  <small>{fmtHours(d.hours)}{d.date === today ? ' · hoy' : ''}</small>
                </span>
                <div>
                  <h3>{topic ? <Link to={`${topic.to}${d.anchor ? `#${d.anchor}` : ''}`}>{d.title}</Link> : d.title}</h3>
                  <ul>{d.items.map((it) => <li key={it}>{it}</li>)}</ul>
                </div>
                <label className="p3-check">
                  <input type="checkbox" checked={isDone} onChange={() => toggle(d.id)} />
                  Hecho
                </label>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="guia-section fam-model">
        <div className="guia-head">
          <span className="guia-eyebrow">Método</span>
          <h2>Cómo usar cada sesión</h2>
        </div>
        <ol className="p3-method">
          <li><b>Mapa (5 min):</b> lee las tarjetas del inicio de la guía y el truco de examen.</li>
          <li><b>Entender (60 %):</b> sección por sección; las tablas comparan lo que el parcial suele preguntar.</li>
          <li><b>Practicar (20 %):</b> juega con los widgets hasta poder predecir el resultado antes de pulsar.</li>
          <li><b>Comprobar (15 %):</b> haz el quiz. Si sacas menos de 4,0, relee las secciones de las preguntas falladas.</li>
        </ol>
      </section>

      <p className="guia-footnote">
        Fuente: las presentaciones de la asignatura «Sistemas Operativos Distribuidos» (Pérez Costoya, Peña Sánchez y otros) en la carpeta{' '}
        <code>parcial3/</code>, conectadas con las clases 1–19, los talleres y las exposiciones.
      </p>
    </div>
  );
};
