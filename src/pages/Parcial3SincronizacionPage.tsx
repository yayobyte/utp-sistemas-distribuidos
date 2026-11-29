import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GuiaTable, SectionHead, StepButtons, VsCard, useSteps, type SeqStep } from '../components/guia/GuiaParts';
import { Arrow, EnClase, ExamTricks, Flow, GuideFrame, KeyHint, TopicMap, TopicQuiz } from '../components/parcial3/Parcial3Parts';
import { quizSincronizacion } from '../data/parcial3.data';
import {
  acid,
  clockEvents,
  concurrencyMethods,
  consensusTable,
  electionTable,
  happensBefore,
  inconsistentRetrieval,
  lostUpdate,
  mutexTable,
  ntpModes,
  physicalClocks,
  sincTricks,
  stampClocks,
} from '../data/parcial3/sincronizacion';

// ── Cristian ──────────────────────────────────────────────────────

const CristianCalc: React.FC = () => {
  const [t0, setT0] = useState(0);
  const [t1, setT1] = useState(20);
  const [i, setI] = useState(4);
  const prop = Math.max(0, (t1 - t0 - i) / 2);
  const num = (set: (n: number) => void) => (e: React.ChangeEvent<HTMLInputElement>) => set(Number(e.target.value) || 0);

  return (
    <div className="p3-widget">
      <h3>Calculadora: algoritmo de Cristian</h3>
      <p className="p3-note">El servidor responde <code>10:00:05,000</code>. ¿Qué hora debe poner el cliente al recibir la respuesta?</p>
      <div className="p3-row">
        <label className="p3-field">T0: envío (ms)<input type="number" value={t0} onChange={num(setT0)} /></label>
        <label className="p3-field">T1: recepción (ms)<input type="number" value={t1} onChange={num(setT1)} /></label>
        <label className="p3-field">I: tiempo del servidor (ms)<input type="number" min={0} value={i} onChange={num(setI)} /></label>
      </div>
      <p className="p3-result" aria-live="polite">
        Propagación de ida = (T1 − T0 − I) / 2 = ({t1} − {t0} − {i}) / 2 = <b>{prop} ms</b>. El cliente pone{' '}
        <b className="p3-mono">10:00:{(5 + prop / 1000).toFixed(3).padStart(6, '0').replace('.', ',')}</b>: la hora del servidor más lo que tardó la
        respuesta en llegar.
      </p>
    </div>
  );
};

// ── Lamport vs. vectores ──────────────────────────────────────────

const stamped = stampClocks(clockEvents);
const laneY = [40, 110, 180];
const byId = Object.fromEntries(stamped.map((e) => [e.id, e]));
const messages = stamped.filter((e) => e.send).map((s) => ({ from: s, to: stamped.find((r) => r.recv === s.send)! }));

const ClockLab: React.FC = () => {
  const [mode, setMode] = useState<'lamport' | 'vector'>('lamport');
  const [a, setA] = useState('c');
  const [b, setB] = useState('h');
  const ea = byId[a];
  const eb = byId[b];
  const real = happensBefore(ea.vector, eb.vector) ? `${a} → ${b}` : happensBefore(eb.vector, ea.vector) ? `${b} → ${a}` : `${a} ‖ ${b} (concurrentes)`;
  const label = (e: (typeof stamped)[number]) => (mode === 'lamport' ? String(e.lamport) : `(${e.vector.join(',')})`);

  return (
    <div className="p3-widget">
      <h3>Laboratorio: relojes de Lamport vs. vectoriales</h3>
      <div className="p3-seg" role="group" aria-label="Tipo de reloj">
        <button type="button" aria-pressed={mode === 'lamport'} onClick={() => setMode('lamport')}>Lamport</button>
        <button type="button" aria-pressed={mode === 'vector'} onClick={() => setMode('vector')}>Vectorial</button>
      </div>
      <div className="guia-scroll">
        <svg viewBox="0 0 540 215" role="img" aria-label="Tres procesos con eventos a a h y dos mensajes">
          {laneY.map((y, p) => (
            <g key={p}>
              <text x="4" y={y + 4}>P{p + 1}</text>
              <line className="life" x1="34" x2="530" y1={y} y2={y} />
            </g>
          ))}
          {messages.map(({ from, to }) => (
            <Arrow key={from.send} x1={from.x} y1={laneY[from.proc]} x2={to.x} y2={laneY[to.proc]} r={9} label={from.send} />
          ))}
          {stamped.map((e) => {
            const sel = e.id === a || e.id === b;
            return (
              <g key={e.id}>
                <circle cx={e.x} cy={laneY[e.proc]} r="8" className={`node${sel ? ' is-hot' : ''}`} />
                <text x={e.x} y={laneY[e.proc] - 14} textAnchor="middle">{e.id}</text>
                <text x={e.x} y={laneY[e.proc] + 24} textAnchor="middle" className="lbl">{label(e)}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="p3-row">
        <label className="p3-field">Evento 1
          <select value={a} onChange={(e) => setA(e.target.value)}>{stamped.map((e) => <option key={e.id}>{e.id}</option>)}</select>
        </label>
        <label className="p3-field">Evento 2
          <select value={b} onChange={(e) => setB(e.target.value)}>{stamped.map((e) => <option key={e.id}>{e.id}</option>)}</select>
        </label>
      </div>
      <p className="p3-result" aria-live="polite">
        Lamport: LC({a}) = {ea.lamport}, LC({b}) = {eb.lamport}. Vectores: ({ea.vector.join(',')}) y ({eb.vector.join(',')}). Relación real:{' '}
        <b>{real}</b>.
        {!happensBefore(ea.vector, eb.vector) && !happensBefore(eb.vector, ea.vector) && ea.lamport !== eb.lamport && (
          <> Lamport los ordena ({Math.min(ea.lamport, eb.lamport)} &lt; {Math.max(ea.lamport, eb.lamport)}), pero <b>no</b> hay causalidad: solo el vector lo detecta.</>
        )}
      </p>
    </div>
  );
};

// ── Cortes consistentes ───────────────────────────────────────────

const CutLab: React.FC = () => {
  const [ok, setOk] = useState(true);
  const cut = ok ? 'M 230 20 L 280 95 L 260 170' : 'M 170 20 L 330 95 L 180 170';
  return (
    <div className="p3-widget">
      <h3>Corte consistente</h3>
      <div className="p3-seg" role="group" aria-label="Tipo de corte">
        <button type="button" aria-pressed={ok} onClick={() => setOk(true)}>Consistente</button>
        <button type="button" aria-pressed={!ok} onClick={() => setOk(false)}>No consistente</button>
      </div>
      <div className="guia-scroll">
        <svg viewBox="0 0 520 190" role="img" aria-label={ok ? 'Corte que incluye el envío de cada mensaje recibido' : 'Corte que incluye una recepción sin su envío'}>
          {[40, 95, 150].map((y, p) => (
            <g key={p}>
              <text x="4" y={y + 4}>P{p + 1}</text>
              <line className="life" x1="34" x2="510" y1={y} y2={y} />
            </g>
          ))}
          <Arrow x1={120} y1={40} x2={200} y2={95} r={0} label="m1" />
          <Arrow x1={210} y1={150} x2={300} y2={95} r={0} label="m2" />
          <Arrow x1={190} y1={40} x2={320} y2={150} r={0} label="m3" />
          <path d={cut} fill="none" stroke="var(--fam-trans)" strokeWidth="3" strokeDasharray="7 5" />
        </svg>
      </div>
      <p className="p3-result" aria-live="polite">
        {ok
          ? 'Lo que queda a la izquierda del corte es el "pasado". m1 se envió y se recibió dentro del corte; m2 y m3 están en tránsito (enviados pero no recibidos). Eso está permitido: el snapshot guarda esos mensajes como parte del estado.'
          : 'El corte incluye la recepción de m2 en P2 pero no su envío desde P3: un efecto sin causa. Ese estado global nunca pudo existir.'}
      </p>
    </div>
  );
};

// ── Ricart y Agrawala ─────────────────────────────────────────────

const P = { 1: { x: 90, y: 50 }, 2: { x: 430, y: 50 }, 3: { x: 260, y: 190 } } as const;
const ricartSteps: SeqStep[] = [
  { label: 'Piden', say: 'P1 (reloj **23**) y P3 (reloj **21**) quieren la sección crítica: cada uno envía su solicitud con su marca a todos los demás.' },
  { label: 'P2 responde', say: 'P2 no está en la sección ni quiere entrar: responde **OK** a los dos.' },
  { label: 'Desempate', say: 'P1 compara: la marca de P3 (21) es **menor** que la suya (23), así que le envía OK. P3 ve que 23 > 21 y **no responde**: encola a P1.' },
  { label: 'P3 entra', say: 'P3 ya tiene N − 1 = **2 OK**: entra en la sección crítica. P1 tiene solo 1 y espera.' },
  { label: 'P3 sale', say: 'Al salir, P3 envía el OK pendiente a P1, que completa sus 2 OK y entra. Se respetó el orden de las marcas: **ordenación** garantizada.' },
];

const RicartStepper: React.FC = () => {
  const { step, setStep } = useSteps(ricartSteps.length, 1);
  // Opposite arrows get mirrored offsets, so pairs never overlap; labels sit near the sender.
  const line = (a: 1 | 2 | 3, b: 1 | 2 | 3, label: string, off: number, n: number) =>
    n <= step && (
      <Arrow x1={P[a].x} y1={P[a].y} x2={P[b].x} y2={P[b].y} label={n === step ? label : undefined} off={off} r={26} at={0.28} dim={n < step} />
    );
  return (
    <div className="guia-seq">
      <h3>Paso a paso: Ricart y Agrawala</h3>
      <div className="guia-scroll">
        <svg viewBox="0 0 520 240" role="img" aria-label="Tres procesos: P1 y P3 compiten por la sección crítica">
          {line(1, 2, '23', -7, 1)}{line(1, 3, '23', -7, 1)}{line(3, 1, '21', -7, 1)}{line(3, 2, '21', -7, 1)}
          {line(2, 1, 'OK', 7, 2)}{line(2, 3, 'OK', 7, 2)}
          {line(1, 3, 'OK', 21, 3)}
          {line(3, 1, 'OK', 21, 5)}
          {([1, 2, 3] as const).map((n) => {
            const inSC = (n === 3 && step === 4) || (n === 1 && step === 5);
            return (
              <g key={n}>
                <circle cx={P[n].x} cy={P[n].y} r="24" className={`node${inSC ? ' is-hot' : ''}`} />
                <text x={P[n].x} y={P[n].y + 4} textAnchor="middle" className={inSC ? 'on-fill' : ''}>P{n}</text>
                {inSC && <text x={P[n].x} y={P[n].y + 42} textAnchor="middle" className="lbl">en sección crítica</text>}
              </g>
            );
          })}
        </svg>
      </div>
      <StepButtons steps={ricartSteps} step={step} setStep={setStep} label="Pasos de Ricart y Agrawala" />
    </div>
  );
};

// ── Algoritmo del matón ───────────────────────────────────────────

const ring = Array.from({ length: 8 }, (_, k) => {
  const ang = (-90 + k * 45) * (Math.PI / 180);
  return { x: 260 + 150 * Math.cos(ang), y: 140 + 105 * Math.sin(ang) };
});
type Msg = [number, number, string];
const bullySteps: (SeqStep & { msgs: Msg[]; coord?: number })[] = [
  { label: 'Detecta', say: 'El coordinador **7** se cayó. El proceso **4** lo nota porque no le responde, e inicia una elección.', msgs: [] },
  { label: 'ELECCIÓN', say: '4 envía ELECCIÓN solo a los de **ID mayor**: 5, 6 y 7.', msgs: [[4, 5, 'ELECCIÓN'], [4, 6, 'ELECCIÓN'], [4, 7, 'ELECCIÓN']] },
  { label: 'OK', say: '5 y 6 están vivos y responden **OK**: 4 abandona la elección (hay alguien "más fuerte").', msgs: [[5, 4, 'OK'], [6, 4, 'OK']] },
  { label: 'Siguen', say: '5 y 6 inician su propia elección: 5 → 6, 7; 6 → 7. Solo 6 responde OK a 5.', msgs: [[5, 6, 'ELECCIÓN'], [5, 7, ''], [6, 7, 'ELECCIÓN'], [6, 5, 'OK']] },
  { label: 'Coordinador', say: 'Nadie mayor responde a 6: se proclama y envía **COORDINADOR** a todos los de ID menor.', msgs: [0, 1, 2, 3, 4, 5].map((k) => [6, k, ''] as Msg), coord: 6 },
];

const BullyStepper: React.FC = () => {
  const { step, setStep } = useSteps(bullySteps.length, 1);
  const current = bullySteps[step - 1];
  const coord = current.coord ?? 7;
  return (
    <div className="guia-seq">
      <h3>Paso a paso: algoritmo del matón</h3>
      <div className="guia-scroll">
        <svg viewBox="0 0 520 285" role="img" aria-label="Ocho procesos en círculo; el 7 está caído">
          {current.msgs.map(([f, t, l], k) => (
            <Arrow key={k} x1={ring[f].x} y1={ring[f].y} x2={ring[t].x} y2={ring[t].y} label={l} r={20} off={6} at={0.35} dim={t === 7} />
          ))}
          {ring.map((p, k) => {
            const down = k === 7;
            const isCoord = k === coord && !down;
            return (
              <g key={k}>
                <circle cx={p.x} cy={p.y} r="18" className={`node${down ? ' is-down' : ''}${isCoord || (k === 4 && step === 1) ? ' is-hot' : ''}`} />
                <text x={p.x} y={p.y + 4} textAnchor="middle" className={down ? 'is-down' : isCoord || (k === 4 && step === 1) ? 'on-fill' : ''}>{k}</text>
              </g>
            );
          })}
          <text x="260" y="278" textAnchor="middle" className="lbl">{step < 5 ? 'coordinador anterior: 7 (caído)' : 'nuevo coordinador: 6'}</text>
        </svg>
      </div>
      <StepButtons steps={bullySteps} step={step} setStep={setStep} label="Pasos del algoritmo del matón" />
    </div>
  );
};

// ── Generales bizantinos ──────────────────────────────────────────

const ByzantineCalc: React.FC = () => {
  const [t, setT] = useState(1);
  const [n, setN] = useState(3);
  const okN = n >= 3 * t + 1;
  return (
    <div className="p3-widget">
      <h3>¿Hay acuerdo posible con traidores?</h3>
      <div className="p3-row">
        <label className="p3-field">Generales (N)<input type="number" min={2} max={20} value={n} onChange={(e) => setN(Number(e.target.value) || 2)} /></label>
        <label className="p3-field">Traidores (T)<input type="number" min={0} max={6} value={t} onChange={(e) => setT(Number(e.target.value) || 0)} /></label>
      </div>
      <p className="p3-result" aria-live="polite">
        Hace falta N ≥ 3T + 1 = <b>{3 * t + 1}</b>. Con {n} generales y {t} {t === 1 ? 'traidor' : 'traidores'}:{' '}
        <b style={{ color: okN ? 'var(--fam-scale)' : 'var(--fam-trans)' }}>{okN ? 'los leales sí llegan a un acuerdo' : 'no se garantiza el acuerdo'}</b>.
        {n === 3 && t === 1 && ' Es el caso del PDF: un lugarteniente no distingue si el traidor es el comandante o el otro lugarteniente.'}
      </p>
    </div>
  );
};

const map = [
  { anchor: 'tiempo', name: 'Tiempo', q: '¿Qué hora es si no hay reloj común?', terms: 'Cristian, Berkeley, NTP, Lamport, vectores, cortes' },
  { anchor: 'exclusion', name: 'Exclusión mutua', q: '¿Quién usa el recurso ahora?', terms: 'Centralizado, testigo, Ricart-Agrawala, Maekawa' },
  { anchor: 'eleccion', name: 'Elección y consenso', q: '¿Quién manda y en qué se ponen de acuerdo?', terms: 'Matón, anillo, invitación, bizantinos' },
  { anchor: 'transacciones', name: 'Transacciones', q: '¿Cómo no se pisan dos operaciones?', terms: 'ACID, actualización perdida, cerrojos, optimista' },
];

export const Parcial3SincronizacionPage: React.FC = () => (
  <GuideFrame
    topicId="sincronizacion"
    lead={
      <>
        Sincronizar es más difícil que en un equipo: la información está <b>repartida</b>, cada nodo decide con lo que sabe localmente, no puede haber
        un punto único de fallo y <b>no existe un reloj común</b>. Problemas: el tiempo, la exclusión mutua, la elección de líder y las
        transacciones.
      </>
    }
  >
    <TopicMap items={map} />
    <ExamTricks items={sincTricks} />
    <EnClase>
      Son las mismas reglas de los algoritmos distribuidos de la <Link to="/clases/6">clase 6</Link>: nadie tiene el estado completo, se decide con
      información local, la caída de una máquina no invalida el algoritmo y no hay reloj global.
    </EnClase>

    <section id="tiempo" className="guia-section">
      <SectionHead eyebrow="Parte 1" title="Relojes físicos: poner a todos en hora">
        Cada máquina tiene su propio reloj y todos se desvían. Se sincronizan con la realidad (<b>UTC</b>, por señal terrestre o satelital) o al menos
        entre sí, para ordenar eventos (por ejemplo, fechas de archivos) o para tiempo real.
      </SectionHead>
      <GuiaTable headers={['Algoritmo', 'Cómo funciona', 'Para qué']} rows={physicalClocks} />
      <KeyHint q={[15]} />
      <CristianCalc />
      <h3>Berkeley con el ejemplo del PDF</h3>
      <GuiaTable
        headers={['Nodo', 'Hora', 'Diferencia con el servidor', 'Ajuste que recibe']}
        rows={[
          ['Servidor', '3:00', '0', '**+5**'],
          ['Nodo A', '3:25', '+25', '**−20**'],
          ['Nodo B', '2:50', '−10', '**+15**'],
          ['Promedio', '**3:05**', '(0 + 25 − 10) / 3 = +5', 'Todos quedan en 3:05'],
        ]}
      />
      <h3>NTP: tres modos de sincronizar cada par</h3>
      <GuiaTable headers={['Modo', 'Cómo', 'Precisión']} rows={ntpModes} />
      <EnClase>
        La <Link to="/exposicion/criptomonedas">exposición de criptomonedas</Link> mencionó Cristian y Berkeley: los dos suponen un servidor de tiempo
        confiable, y en una red de desconocidos nadie lo es.
      </EnClase>

      <SectionHead eyebrow="Parte 1 · b" title="Relojes lógicos: ordenar sin hora">
        A veces no importa la hora sino el <b>orden</b>. Lamport define "sucedió antes" (→): dentro de un proceso, el orden local; un envío sucede antes
        de su recepción; y es transitiva. Si no se puede deducir ninguno, los eventos son <b>concurrentes</b> (‖).
      </SectionHead>
      <div className="guia-two">
        <VsCard title="Lamport" items={['Un **entero** por proceso', 'Evento local: LC = LC + 1', 'Al enviar, adjunta LC', 'Al recibir t: **LC = max(LC, t) + 1**', 'a → b ⇒ LC(a) < LC(b), pero **no al revés**']} />
        <VsCard title="Vectoriales (Mattern y Fidge)" items={['Un **vector** de N posiciones', 'Evento local: V[i] = V[i] + 1', 'Al recibir t: V[k] = max(V[k], t[k]) para todo k, y luego V[i] + 1', '**Siempre** se sabe si hay precedencia o concurrencia']} />
      </div>
      <ClockLab />
      <KeyHint q={[16]} />
      <p className="p3-note">
        Usos: ordenar eventos con equidad, detectar violaciones de causalidad y <b>multicast causal</b>. El reloj viaja pegado a los mensajes
        (<i>piggybacked</i>).
      </p>

      <SectionHead eyebrow="Parte 1 · c" title="Estados globales y snapshots">
        Sin un instante común no se puede "congelar" todo el sistema. Un <b>snapshot</b> junta el estado local de cada proceso más los mensajes en
        tránsito, y debe ser un <b>corte consistente</b>.
      </SectionHead>
      <KeyHint q={[17]} />
      <CutLab />
      <p className="guia-callout">
        <b>Por qué importa:</b> un corte no consistente muestra un estado que <b>nunca existió</b> (un mensaje recibido que nadie envió). Cualquier
        conclusión sacada de él (hay interbloqueo, terminó, este objeto es basura) sería <b>falsa</b>.
      </p>
      <KeyHint q={[18]} />
      <div className="guia-grid">
        <VsCard title="Recolección de basura" items={['¿Algún nodo sigue referenciando este objeto?']} />
        <VsCard title="Interbloqueos" items={['¿Hay un ciclo en el grafo de espera?']} />
        <VsCard title="Terminación" items={['Que todos estén en espera no basta: puede haber mensajes viajando']} />
      </div>
    </section>

    <section id="exclusion" className="guia-section">
      <SectionHead eyebrow="Parte 2" title="Exclusión mutua: uno a la vez">
        Sin variables compartidas, los procesos deben coordinarse con mensajes para usar un recurso: <code>enter()</code>, operar,{' '}
        <code>exit()</code>. Se exige <b>seguridad</b> (máximo uno dentro), <b>vivacidad</b> (todos acaban entrando) y, a veces, <b>ordenación</b>.
        Se comparan por ancho de banda, retardo, throughput y tolerancia a fallos.
      </SectionHead>
      <GuiaTable headers={['Algoritmo', 'Mensajes por acceso', 'Retardo para entrar', 'Ante fallos', '¿Ordenación?']} rows={mutexTable} />
      <KeyHint q={[19]} />
      <RicartStepper />
      <div className="guia-two">
        <VsCard title="Anillo con testigo (token)" items={['Los nodos forman un **anillo lógico**', 'Circula un testigo: quien lo tiene puede entrar', 'Lo libera al salir', 'Gasta ancho de banda **aunque nadie quiera entrar**']} />
        <VsCard title="Maekawa (votación)" items={['No se pide permiso a todos, solo a un **distrito** Sᵢ', 'Dos distritos siempre se cruzan: Sᵢ ∩ Sⱼ ≠ ∅', 'Gana quien tiene la **mitad más uno** de los votos del distrito', '≈ √N mensajes']} />
      </div>
      <EnClase>
        Ricart y Agrawala envía la solicitud <b>a todos</b>: es un broadcast, como en la comunicación a grupo de la <Link to="/clases/16">clase 16</Link>.
      </EnClase>
    </section>

    <section id="eleccion" className="guia-section">
      <SectionHead eyebrow="Parte 3" title="Elección de coordinador y consenso">
        Cuando un proceso debe hacer una tarea especial (coordinar) y ese coordinador falla, los demás eligen a uno <b>único</b>.
      </SectionHead>
      <GuiaTable headers={['Algoritmo', 'Cómo funciona', 'Quién gana']} rows={electionTable} />
      <KeyHint q={[20]} />
      <BullyStepper />
      <p className="guia-callout">
        <b>Problema del matón y del anillo:</b> dependen de <b>timeouts</b>. Un retraso puede producir dos líderes, y una red partida puede aislar
        grupos para siempre. El algoritmo de <b>invitación</b> lo resuelve formando grupos con un líder cada uno y fusionándolos después.
      </p>
      <EnClase>
        En la <Link to="/clases/7">clase 7</Link>, la solución a la caída del maestro en maestro-trabajador era un maestro de respaldo o un{' '}
        <b>algoritmo de elección</b>. En la <Link to="/clases/18">clase 18</Link>, el nuevo primario del DFS se elige por votación con{' '}
        <b>quórum</b> (mitad más uno).
      </EnClase>

      <h3>Consenso: ponerse de acuerdo en un valor</h3>
      <GuiaTable headers={['Problema', 'Qué se acuerda', 'Condición clave']} rows={consensusTable} />
      <p className="p3-note">
        Las tres condiciones: <b>terminación</b> (cada proceso correcto decide), <b>acuerdo</b> (todos los correctos deciden lo mismo) e{' '}
        <b>integridad</b> (si todos los correctos proponen lo mismo, ese es el valor). Un proceso puede estar correcto o incorrecto (caído o
        funcionando mal).
      </p>
      <ByzantineCalc />
      <EnClase>
        La <Link to="/exposicion/criptomonedas">exposición de criptomonedas</Link>: tolerar f nodos mentirosos exige <b>3f + 1</b> (PBFT). Es la
        misma regla de los generales bizantinos.
      </EnClase>
    </section>

    <section id="transacciones" className="guia-section">
      <SectionHead eyebrow="Parte 4" title="Transacciones concurrentes">
        Un bloque de operaciones que se ejecuta completo o no se ejecuta: <code>beginTransaction()</code>, <code>endTransaction()</code> y{' '}
        <code>abortTransaction()</code> (que vuelve al estado anterior; también se aborta por errores).
      </SectionHead>
      <div className="guia-grid">
        <VsCard title="¿Dónde son útiles?" items={['**Bancos**: una transferencia retira y deposita, o no hace nada', '**Reservas**: no vender dos veces el mismo asiento', '**Bases de datos** y comercio electrónico: pedido + pago + inventario']} />
        <VsCard title="La regla" items={['Cuando varias operaciones deben verse como **una sola**', 'y hay **acceso concurrente** a los mismos datos']} />
      </div>
      <KeyHint q={[21]} />
      <div className="guia-grid">
        {acid.map((c) => <VsCard key={c.title} title={c.title} items={[c.text]} />)}
      </div>
      <KeyHint q={[22]} />
      <h3>Qué sale mal sin control (A = 100, B = 200, C = 300)</h3>
      <GuiaTable headers={['Quién', 'Operación', 'Valor', 'Qué pasa']} rows={lostUpdate} />
      <GuiaTable headers={['Quién', 'Operación', 'Valor', 'Qué pasa']} rows={inconsistentRetrieval} />
      <p className="p3-note">
        Arriba, una <b>actualización perdida</b> (dos escrituras se pisan). Abajo, una <b>recuperación inconsistente</b> (se lee a mitad de otra
        transacción). La solución es que el resultado sea igual a alguna ejecución <b>secuencial equivalente</b>.
      </p>
      <GuiaTable headers={['Método', 'Idea', 'Riesgo']} rows={concurrencyMethods} />
      <div className="guia-two">
        <div className="p3-widget">
          <h3>Cerrojos que arreglan la actualización perdida</h3>
          <Flow steps={['T: lock(B), lee 200', 'U: lock(B) → **espera**', 'T: escribe 220, unlock(B)', 'U: lee **220**, escribe 242']} />
        </div>
        <div className="p3-widget">
          <h3>Interbloqueo: espera circular</h3>
          <svg viewBox="0 0 300 130" role="img" aria-label="T tiene A y espera B; U tiene B y espera A">
            <circle cx="60" cy="65" r="24" className="node" /><text x="60" y="69" textAnchor="middle">T</text>
            <circle cx="240" cy="65" r="24" className="node" /><text x="240" y="69" textAnchor="middle">U</text>
            <Arrow x1={60} y1={65} x2={240} y2={65} off={-18} r={26} label="espera B (lo tiene U)" />
            <Arrow x1={240} y1={65} x2={60} y2={65} off={-18} r={26} label="espera A (lo tiene T)" />
          </svg>
          <p className="p3-note">Detectar: ciclo en el <b>grafo de espera</b>. Prevenir: tomar todos los cerrojos al inicio (ineficiente). Resolver: <b>timeout</b> y abortar a una.</p>
        </div>
      </div>
      <KeyHint q={[23, 24]} />
      <h3>Control optimista: casi nunca hay conflicto</h3>
      <Flow steps={['**Trabajo**: se escribe en valores tentativos', '**Validación**: al cerrar, ¿choca con otra?', '**Actualización**: lo tentativo pasa a validado']} />
      <div className="guia-two">
        <VsCard title="Validación hacia atrás" items={['Se anula la transacción si otra activa **escribió** algo que esta **lee**']} />
        <VsCard title="Validación hacia delante" items={['Las escrituras de la que valida **anulan** a las que leían esos datos']} />
      </div>
      <EnClase>
        Las <b>transacciones atómicas</b> como semántica de uso concurrente en la <Link to="/clases/18">clase 18</Link> (todo o nada, se envía el estado
        final) y las transacciones <b>ACID</b> del portal de AstroSearch en la <Link to="/clases/14">clase 14</Link>.
      </EnClase>
    </section>

    <section id="quiz" className="guia-section">
      <SectionHead eyebrow="Autoevaluación" title="Quiz de sincronización y transacciones">
        Responde todas, pulsa «Ver nota» y revisa la explicación de cada pregunta.
      </SectionHead>
      <TopicQuiz title="Sincronización, concurrencia y transacciones" questions={quizSincronizacion} />
    </section>
  </GuideFrame>
);
