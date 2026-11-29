import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GuiaTable, SectionHead, VsCard } from '../components/guia/GuiaParts';
import { EnClase, ExamTricks, Flow, GuideFrame, KeyHint, TopicMap, TopicQuiz } from '../components/parcial3/Parcial3Parts';
import { RichText } from './ClasePage';
import { quizProcesos } from '../data/parcial3.data';
import {
  CPUS,
  LOOP_N,
  LOOP_P,
  connectionBalancing,
  distribute,
  jobs,
  loadAlgorithms,
  loopModes,
  makespan,
  migrationTypes,
  pageStrategies,
  policies,
  procColors,
  procesosTricks,
  queuePolicies,
  simulate,
  systemTypes,
  taskTypes,
  work,
  type LoopMode,
  type Policy,
} from '../data/parcial3/procesos';

// ── Gantt: la misma cola con cada política ──────────────────────

const X0 = 46;
const UNIT = 46;
const LANE = 34;

const GanttLab: React.FC = () => {
  const [policy, setPolicy] = useState<Policy>('fcfs');
  const slots = simulate(policy);
  const end = makespan(slots);
  const j2 = slots.find((s) => s.job.id === 'J2')!;
  const info = policies.find((p) => p.id === policy)!;
  const width = X0 + 12 * UNIT + 10;

  return (
    <div className="p3-widget">
      <h3>Laboratorio: la misma cola, cinco políticas</h3>
      <div className="p3-legend" aria-label="Trabajos en la cola, en orden de llegada">
        {jobs.map((j) => (
          <span key={j.id}><i style={{ background: j.color }} />{j.id}: {j.cpus} CPU × {j.time} t</span>
        ))}
      </div>
      <div className="p3-seg" role="group" aria-label="Política de planificación">
        {policies.map((p) => (
          <button key={p.id} type="button" aria-pressed={policy === p.id} onClick={() => setPolicy(p.id)}>{p.label}</button>
        ))}
      </div>
      <div className="guia-scroll">
        <svg viewBox={`0 0 ${width} ${CPUS * LANE + 40}`} role="img" aria-label={`Diagrama de Gantt con ${info.label}: termina en t=${end}`}>
          {Array.from({ length: CPUS }, (_, c) => (
            <text key={c} x="4" y={14 + c * LANE + 20}>CPU{c + 1}</text>
          ))}
          {Array.from({ length: 12 }, (_, t) => (
            <g key={t}>
              <line className="axis" x1={X0 + t * UNIT} x2={X0 + t * UNIT} y1="8" y2={CPUS * LANE + 14} />
              <text className="lbl" x={X0 + t * UNIT} y={CPUS * LANE + 30} textAnchor="middle">{t}</text>
            </g>
          ))}
          {slots.flatMap((s) =>
            s.cpus.map((c) => (
              <g key={`${s.job.id}-${c}`} className="p3-gantt-job">
                <rect x={X0 + s.start * UNIT + 1} y={10 + c * LANE} width={s.job.time * UNIT - 2} height={LANE - 6} rx="5" fill={s.job.color} />
                <text x={X0 + s.start * UNIT + 8} y={10 + c * LANE + 18}>{s.job.id}</text>
              </g>
            ))
          )}
          <line x1={X0 + end * UNIT} x2={X0 + end * UNIT} y1="4" y2={CPUS * LANE + 16} stroke="var(--fam)" strokeWidth="2" strokeDasharray="5 4" />
        </svg>
      </div>
      <div className="p3-stats">
        <span>Termina en <b>t = {end}</b></span>
        <span>Uso del clúster <b>{Math.round((work / (CPUS * end)) * 100)} %</b></span>
        <span>J2 (el grande) empieza en <b>t = {j2.start}</b></span>
      </div>
      <p className="p3-result"><RichText text={info.say} /></p>
    </div>
  );
};

// ── Reparto de las iteraciones de un bucle ──────────────────────

const LoopLab: React.FC = () => {
  const [mode, setMode] = useState<LoopMode>('consecutivo');
  const chunks = distribute(mode);
  const info = loopModes.find((m) => m.id === mode)!;
  const cells = chunks.flatMap((c) => Array.from({ length: c.size }, (_, k) => ({ i: c.start + k, proc: c.proc, first: k === 0 })));
  const perProc = Array.from({ length: LOOP_P }, (_, p) => chunks.filter((c) => c.proc === p).reduce((n, c) => n + c.size, 0));
  const ops = info.kind === 'Estático' ? 0 : chunks.length;

  return (
    <div className="p3-widget">
      <h3>Laboratorio: repartir un bucle de {LOOP_N} iteraciones entre {LOOP_P} procesadores</h3>
      <div className="p3-seg" role="group" aria-label="Estrategia de reparto">
        {loopModes.map((m) => (
          <button key={m.id} type="button" aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>{m.label}</button>
        ))}
      </div>
      <div className="p3-loop" role="img" aria-label={`Iteraciones coloreadas por procesador con reparto ${info.label}`}>
        {cells.map((c) => (
          <span key={c.i} className={c.first && mode !== 'entrelazado' ? 'is-cut' : ''} style={{ background: procColors[c.proc] }}>{c.i}</span>
        ))}
      </div>
      <div className="p3-legend">
        {perProc.map((n, p) => (
          <span key={p}><i style={{ background: procColors[p] }} />P{p} · {n} iteraciones</span>
        ))}
      </div>
      <div className="p3-stats">
        <span>Tipo <b>{info.kind}</b></span>
        <span>Trozos <b>{chunks.length}</b>{mode !== 'entrelazado' && <> ({chunks.map((c) => c.size).join(', ')})</>}</span>
        <span>Operaciones de reparto en ejecución <b>{ops}</b></span>
      </div>
      <p className="p3-result"><RichText text={info.say} /></p>
    </div>
  );
};

const map = [
  { anchor: 'conceptos', name: 'Escenario', q: '¿Qué se ejecuta y qué se busca?', terms: 'Trabajos, tareas, HPC/HA/HTC, orquestación' },
  { anchor: 'estatica', name: 'Planificación estática', q: '¿Qué trabajo entra primero?', terms: 'FCFS, SJF, LJF, EDF, backfilling, reservas, DAG' },
  { anchor: 'dinamica', name: 'Planificación dinámica', q: '¿Cómo se equilibra la carga en marcha?', terms: 'Load sharing/balancing, emisor, receptor, simétrico' },
  { anchor: 'migracion', name: 'Migración', q: '¿Cómo se mueve un proceso vivo?', terms: 'Débil, fuerte, estado externo, precopia' },
  { anchor: 'datos', name: 'Datos y conexiones', q: '¿Cómo se reparte un bucle o un servidor?', terms: 'Consecutivo, guiado, trapezoidal, DNS/NAT/MAC' },
];

export const Parcial3ProcesosPage: React.FC = () => (
  <GuideFrame
    topicId="procesos"
    lead={
      <>
        Un sistema distribuido tiene <b>trabajos</b> (conjuntos de tareas) que piden recursos durante un tiempo, y <b>nodos</b> donde ejecutarlos.
        Planificar es decidir qué va a dónde y cuándo: antes de lanzar (estática) o corrigiendo sobre la marcha (dinámica).
      </>
    }
  >
    <TopicMap items={map} />
    <ExamTricks items={procesosTricks} />

    <section id="conceptos" className="guia-section">
      <SectionHead eyebrow="Parte 1" title="El escenario: trabajos, recursos y objetivos">
        Un <b>trabajo</b> pide <b>recursos × tiempo</b> (CPU, memoria, datos, dispositivos). La <b>planificación</b> asigna trabajos a nodos, y puede
        revisar y corregir esa asignación.
      </SectionHead>
      <KeyHint q={[4]} />
      <div className="guia-two">
        <VsCard title="Memoria compartida (un solo equipo)" items={['Los recursos del proceso son accesibles desde **todos** los procesadores', 'Reparto de carga **automático**: un procesador libre toma cualquier proceso listo']} />
        <VsCard title="Sistema distribuido" items={['El proceso queda **ligado a su procesador** toda su vida', 'Sus recursos solo son accesibles **localmente**', 'Repartir carga exige **migrar** procesos']} />
      </div>
      <GuiaTable headers={['Tipo de sistema', 'Qué busca', 'Ejemplos']} rows={systemTypes} />
      <KeyHint q={[1]} />
      <GuiaTable headers={['Tareas', 'Qué son', 'Cómo se modelan']} rows={taskTypes} />
      <KeyHint q={[2]} />
      <div className="guia-two">
        <VsCard title="Orquestación" items={['Gestión desde la perspectiva de **un** participante', 'Hay **un solo coordinador**', 'Ej.: **BPEL**, lenguaje XML que compone servicios web (if, while, flow…)']} />
        <VsCard title="Coreografía" items={['Coordinación de **todos** los participantes', 'Varios elementos se ajustan entre sí, **sin** coordinador único', 'Ej.: WS-CDL (sin implementación real)']} />
      </div>
      <KeyHint q={[3]} />
      <EnClase>
        El clúster como un trabajo con <b>planificador maestro</b> de la <Link to="/clases/3">clase 3</Link> y el Taller 1; el patrón{' '}
        <Link to="/clases/7">maestro-trabajador</Link> de la clase 7; y el <b>Scheduler</b> de Kubernetes que elige el nodo de cada pod en la{' '}
        <Link to="/exposicion/contenedores">exposición de contenedores</Link>.
      </EnClase>
    </section>

    <section id="estatica" className="guia-section">
      <SectionHead eyebrow="Parte 2" title="Planificación estática: decidir antes de lanzar">
        El planificador (<i>resource manager</i>) toma un trabajo de la cola según su política; si hay recursos lo lanza y si no, espera. Para
        decidir necesita una <b>descripción del trabajo</b>: nº de tareas, prioridad, DAG, recursos y tiempo estimados.
      </SectionHead>
      <Flow steps={['Cola de trabajos', 'El planificador elige según su **política**', '¿Hay recursos?', 'Sí → se ejecuta · No → espera (o backfilling)']} />
      <KeyHint q={[5]} />
      <GuiaTable headers={['Política', 'Cómo elige', 'Efecto']} rows={queuePolicies} />
      <KeyHint q={[6]} />
      <GanttLab />
      <KeyHint q={[7]} />
      <div className="guia-grid">
        <VsCard title="Tareas paralelas" items={['Se ejecutan a la vez e intercambian mensajes', 'Importan la **tasa** de comunicación, la **topología** (anillo, hipercubo) y si es síncrona o asíncrona', 'Rinden peor si se bloquean esperando datos']} />
        <VsCard title="Tareas dependientes (DAG)" items={['Duración de cada tarea y **datos** que pasa a la siguiente', '**Precedencia**: una no empieza hasta que acaben otras', 'Truco: pasar todo a **tiempo** (ejecución + transmisión)']} />
        <VsCard title="El rendimiento depende de" items={['**Concurrencia**: usar más procesadores a la vez', '**Grado de paralelismo**: qué tan fino se parte', '**Costo de comunicación** y recursos compartidos', 'Dedicación **exclusiva** (lo normal) o tiempo compartido']} />
      </div>
    </section>

    <section id="dinamica" className="guia-section">
      <SectionHead eyebrow="Parte 3" title="Planificación dinámica: corregir en marcha">
        La estática lanza el trabajo y se olvida. La dinámica <b>monitoriza</b> el sistema y toma acciones: corrige desequilibrios entre tareas,
        reacciona a fallos de nodos y permite que el sistema no sea de uso exclusivo.
      </SectionHead>
      <KeyHint q={[8]} />
      <div className="guia-two">
        <VsCard title="Load sharing" items={['Que **ningún** procesador esté ocioso mientras una tarea espera en otro', 'Objetivo: que el estado no sea diferente']} />
        <VsCard title="Load balancing" items={['Que la carga de todos sea **igual**', 'La carga cambia durante la ejecución', '¿Cómo se mide? %CPU, procesos listos, fallos de página… o varios a la vez']} />
      </div>
      <KeyHint q={[9, 10]} />
      <GuiaTable headers={['Algoritmo', 'Cómo funciona', 'Estabilidad']} rows={loadAlgorithms} />
      <h3>Iniciado por el emisor</h3>
      <Flow steps={['Llega un proceso nuevo', '¿Cola Q > umbral T?', 'No → se ejecuta local', 'Sí → busca destino (hasta Pmax intentos)', '¿Aceptado? → ejecución remota']} />
      <KeyHint q={[11]} />
      <h3>Iniciado por el receptor</h3>
      <Flow steps={['Termina un proceso', '¿Cola Q < umbral T?', 'No → sigue', 'Sí → pide trabajo a nodos cargados', '¿Oferta? → lo trae y lo ejecuta']} />
      <KeyHint q={[12]} />
      <h3>Simétrico: los dos a la vez</h3>
      <p className="p3-note">
        Cada nodo se compara con la <b>carga media estimada</b>: por debajo de <b>Tmin</b> es receptor, por encima de <b>Tmax</b> es emisor y en
        medio está equilibrado.
      </p>
      <div className="guia-two">
        <div className="p3-widget">
          <h3>Lado emisor</h3>
          <Flow steps={['Difunde **SOBRECARGADO**', 'Un receptor responde **ACEPTAR**', 'Si sigue siendo emisor, transfiere el proceso', 'Sin respuesta → **CAMBIO-MEDIA** (sube la media)']} />
        </div>
        <div className="p3-widget">
          <h3>Lado receptor</h3>
          <Flow steps={['Difunde **DESCARGADO**', 'Espera un SOBRECARGADO', 'Si llega, responde **ACEPTAR**', 'Sin respuesta → **CAMBIO-MEDIA** (baja la media)']} />
        </div>
      </div>
      <KeyHint q={[13]} />
    </section>

    <section id="migracion" className="guia-section">
      <SectionHead eyebrow="Parte 4" title="Ejecución remota y migración de procesos">
        Ejecutar en remoto un proceso <b>nuevo</b> solo exige recrear su entorno (variables, directorio) y redirigir algunas llamadas al origen.{' '}
        <b>Migrar</b> uno en marcha es mucho más difícil: congelarlo, transferirlo y descongelarlo.
      </SectionHead>
      <GuiaTable headers={['Migración', 'Cuándo / dónde', 'Qué implica']} rows={migrationTypes} />
      <h3>¿Qué hacer con la memoria al migrar?</h3>
      <GuiaTable headers={['Estrategia', 'Efecto']} rows={pageStrategies} />
      <p className="guia-callout">
        <b>Checkpointing:</b> guardar a disco las páginas y los registros del proceso (y los mensajes aún no entregados). Sirve para migrar y también
        para recuperarse de fallos. Las páginas de código no se copian: se leen del <b>sistema de archivos distribuido</b>.
      </p>
      <div className="guia-grid">
        <VsCard title="Beneficios" items={['Reparto de carga', 'Llevar el proceso **cerca del recurso** que usa', 'Tolerar un fallo parcial del nodo', 'Agentes móviles']} />
        <VsCard title="Lo difícil" items={['Redirigir mensajes y señales', '**PID** único en todo el sistema', 'Credenciales y seguridad', 'Implementarlo en el kernel o en una biblioteca de usuario']} />
      </div>
      <EnClase>
        El <b>código móvil</b> de la <Link to="/clases/10">clase 10</Link>: código bajo demanda (el servidor envía código, como un applet), evaluación
        remota (el cliente envía SQL) y <b>agentes móviles</b>. Son los mismos ejemplos que el PDF da como beneficios de la migración.
      </EnClase>
    </section>

    <section id="datos" className="guia-section">
      <SectionHead eyebrow="Parte 5" title="Migración de datos y equilibrado de conexiones">
        En maestro/esclavo no se mueve el proceso sino los <b>datos</b>: el maestro reparte trozos de un bucle entre trabajadores. El objetivo es que
        todos terminen a la vez, porque el tiempo final es el del <b>más lento</b>.
      </SectionHead>
      <LoopLab />
      <h3>Equilibrado de conexiones</h3>
      <p className="p3-note">Un servidor web replicado tiene una sola dirección de servicio. Cada conexión es un "trabajo" que se redirige a una réplica:</p>
      <GuiaTable headers={['Nivel', 'Cómo redirige', 'Nota']} rows={connectionBalancing} />
      <KeyHint q={[14]} />
      <EnClase>
        En la <Link to="/clases/19">clase 19</Link>, un nombre del DNS puede devolver <b>varias direcciones</b> y el cliente elige una: es la
        redirección a nivel DNS.
      </EnClase>
    </section>

    <section id="quiz" className="guia-section">
      <SectionHead eyebrow="Autoevaluación" title="Quiz de gestión de procesos">
        Responde todas, pulsa «Ver nota» y revisa la explicación de cada pregunta. «Repetir» cambia el orden de las opciones.
      </SectionHead>
      <TopicQuiz title="Gestión de procesos" questions={quizProcesos} />
    </section>
  </GuideFrame>
);
