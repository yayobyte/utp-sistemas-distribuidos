import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { RichText } from '../../pages/ClasePage';
import { p3Topics, tallerQuestions, type P3Question, type P3Topic } from '../../data/parcial3.data';
import '../../pages/GuiaEstudioPage.styles.css';
import '../../pages/ClasePage.styles.css';
import './Parcial3.styles.css';

const BackToPlan: React.FC<{ bottom?: boolean }> = ({ bottom }) => (
  <Link to="/parcial3" className={`clase-back p3-back${bottom ? ' p3-back-bottom' : ''}`}>
    <ArrowLeft size={16} /> Volver al plan
  </Link>
);

/** Page chrome shared by the three topic guides: back links, header and pager. */
export const GuideFrame: React.FC<{ topicId: P3Topic['id']; lead: React.ReactNode; children: React.ReactNode }> = ({ topicId, lead, children }) => {
  const i = p3Topics.findIndex((t) => t.id === topicId);
  const topic = p3Topics[i];
  const prev = p3Topics[i - 1];
  const next = p3Topics[i + 1];

  return (
    <div className={`guia-page container-tight p3-page ${topic.fam}`}>
      <BackToPlan />
      <header className="guia-header">
        <p className="guia-kicker">Parcial 3 · tema {topic.num} de 3 · PDF «{topic.pdf}» ({topic.slides} diapositivas) · ~{String(topic.hours).replace('.', ',')} h</p>
        <h1 className="type-display-lg">{topic.title}</h1>
        <p className="guia-lead">{lead}</p>
      </header>

      {children}

      <nav className="clase-pager p3-pager" aria-label="Otros temas del parcial 3">
        {prev ? (
          <Link to={prev.to} className="clase-pager-link">
            <ArrowLeft size={16} />
            <span><small>Tema {prev.num}</small>{prev.title}</span>
          </Link>
        ) : <span />}
        {next ? (
          <Link to={next.to} className="clase-pager-link is-next">
            <span><small>Tema {next.num}</small>{next.title}</span>
            <ArrowRight size={16} />
          </Link>
        ) : <span />}
      </nav>
      <BackToPlan bottom />
    </div>
  );
};

/** Chips joined by arrows: the steps of an algorithm. */
export const Flow: React.FC<{ steps: string[] }> = ({ steps }) => (
  <ol className="p3-flow">
    {steps.map((s) => <li key={s}><RichText text={s} /></li>)}
  </ol>
);

/**
 * "🔑 P7 · Backfilling" chips placed next to what answers a question of the taller.
 * Each chip is also the target (#k7) of the "Ver en la guía" link on the answers page.
 */
export const KeyHint: React.FC<{ q: number[] }> = ({ q }) => (
  <div className="p3-keys">
    {q.map((n) => {
      const item = tallerQuestions.find((t) => t.n === n)!;
      return (
        <Link key={n} id={`k${n}`} to={`/parcial3/taller#p${n}`} className="p3-key" title="Ver la respuesta del taller">
          <span aria-hidden="true">🔑</span> Clave del taller · <b>P{n}</b> {item.short}
        </Link>
      );
    })}
  </div>
);

/** "Visto en clase" link back to what the course already covered. */
export const EnClase: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="p3-enclase"><b>Visto en clase</b> {children}</p>
);

const shuffle = <T,>(list: T[]): T[] => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

/** Multiple-choice self-check: answer all, submit, see the grade (base 5,0) and why. */
export const TopicQuiz: React.FC<{ title: string; questions: P3Question[] }> = ({ title, questions }) => {
  const deal = () => questions.map((q) => shuffle(q.options));
  const [options, setOptions] = useState(deal);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const ok = (i: number) => answers[i] === questions[i].options[0];
  const score = questions.filter((_, i) => ok(i)).length;

  const restart = () => {
    setOptions(deal());
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="p3-quiz">
      <div className="p3-quiz-head">
        <h3>{title}</h3>
        {submitted && (
          <span className="p3-quiz-score" aria-live="polite">
            <b>{((score / questions.length) * 5).toFixed(1).replace('.', ',')}</b> / 5,0 · {score} de {questions.length}
          </span>
        )}
      </div>
      <ol className="p3-quiz-list">
        {questions.map((q, i) => (
          <li key={q.q} className={submitted ? (ok(i) ? 'is-right' : 'is-wrong') : ''}>
            <p className="p3-quiz-q"><RichText text={q.q} /></p>
            <div className="p3-quiz-options" role="radiogroup" aria-label={`Pregunta ${i + 1}`}>
              {options[i].map((opt) => {
                const state = submitted
                  ? opt === q.options[0] ? ' is-ok' : opt === answers[i] ? ' is-no' : ''
                  : opt === answers[i] ? ' is-picked' : '';
                return (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={opt === answers[i]}
                    disabled={submitted}
                    className={`p3-opt${state}`}
                    onClick={() => setAnswers((a) => ({ ...a, [i]: opt }))}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className="p3-quiz-why">
                <b>{ok(i) ? 'Correcta.' : answers[i] ? 'Incorrecta.' : 'Sin responder.'}</b> {q.why}
              </p>
            )}
          </li>
        ))}
      </ol>
      <div className="p3-quiz-foot">
        <span>Respondidas {Object.keys(answers).length} / {questions.length}</span>
        {submitted ? (
          <button type="button" className="p3-primary" onClick={restart}>Repetir</button>
        ) : (
          <button type="button" className="p3-primary" disabled={!Object.keys(answers).length} onClick={() => setSubmitted(true)}>
            Ver nota
          </button>
        )}
      </div>
    </div>
  );
};

/** SVG message arrow between two node centers, shortened by `r` and shifted sideways by `off`. */
export const Arrow: React.FC<{
  x1: number; y1: number; x2: number; y2: number; label?: string; off?: number; r?: number; dim?: boolean;
  /** Where along the arrow the label sits (0 = start, 1 = end). */
  at?: number;
}> = ({ x1, y1, x2, y2, label, off = 0, r = 22, dim, at = 0.5 }) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const nx = -uy;
  const ny = ux;
  const sx = x1 + ux * r + nx * off;
  const sy = y1 + uy * r + ny * off;
  const ex = x2 - ux * r + nx * off;
  const ey = y2 - uy * r + ny * off;
  const head = `${ex},${ey} ${ex - ux * 9 + nx * 4.5},${ey - uy * 9 + ny * 4.5} ${ex - ux * 9 - nx * 4.5},${ey - uy * 9 - ny * 4.5}`;
  return (
    <g>
      <line x1={sx} y1={sy} x2={ex} y2={ey} className={dim ? 'msg-dim' : 'msg'} />
      <polygon points={head} fill={dim ? 'var(--color-body-muted)' : 'var(--fam)'} />
      {label && (
        <text x={sx + (ex - sx) * at + nx * 11} y={sy + (ey - sy) * at + ny * 11 + 3} textAnchor="middle" className="lbl">{label}</text>
      )}
    </g>
  );
};

/** Exam clues: "if you read X, think Y". */
export const ExamTricks: React.FC<{ items: [string, string][] }> = ({ items }) => (
  <div className="guia-trick">
    <b>Truco de examen:</b>
    <span>
      {items.map(([clue, concept], i) => (
        <React.Fragment key={clue}>
          {clue} → <b>{concept}</b>{i < items.length - 1 ? '. ' : '.'}
        </React.Fragment>
      ))}
    </span>
  </div>
);

/** Topic map tiles linking to anchors inside the guide. */
export const TopicMap: React.FC<{ items: { anchor: string; name: string; q: string; terms: string }[] }> = ({ items }) => (
  <nav className="guia-map" aria-label="Partes del tema">
    {items.map((f, i) => (
      <a key={f.anchor} href={`#${f.anchor}`} className="guia-tile">
        <span className="guia-eyebrow">{i + 1} · {f.name}</span>
        <span className="guia-tile-q">{f.q}</span>
        <span className="guia-tile-terms">{f.terms}</span>
      </a>
    ))}
  </nav>
);
