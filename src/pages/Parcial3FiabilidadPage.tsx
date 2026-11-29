import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GuiaTable, SectionHead, StepButtons, VsCard, useSteps, type SeqStep } from '../components/guia/GuiaParts';
import { Arrow, EnClase, ExamTricks, Flow, GuideFrame, KeyHint, TopicMap, TopicQuiz } from '../components/parcial3/Parcial3Parts';
import { RichText } from './ClasePage';
import { quizFiabilidad } from '../data/parcial3.data';
import {
  crypto,
  faultBehavior,
  faultDuration,
  fiabTricks,
  lineAttacks,
  malware,
  replicationCompare,
  securityProblems,
  threats,
} from '../data/parcial3/fiabilidad';

// ── Copia primaria vs. copias simétricas ────────────────────────

const ReplicationLab: React.FC = () => {
  const [mode, setMode] = useState<'primaria' | 'simetrica'>('primaria');
  const rms = [{ x: 330, y: 40 }, { x: 430, y: 100 }, { x: 330, y: 160 }];
  const fe = { x: 170, y: 100 };
  const primary = mode === 'primaria';
  return (
    <div className="p3-widget">
      <h3>Dos esquemas para mantener las réplicas</h3>
      <div className="p3-seg" role="group" aria-label="Esquema de replicación">
        <button type="button" aria-pressed={primary} onClick={() => setMode('primaria')}>Copia primaria</button>
        <button type="button" aria-pressed={!primary} onClick={() => setMode('simetrica')}>Copias simétricas</button>
      </div>
      <div className="guia-scroll">
        <svg viewBox="0 0 520 200" role="img" aria-label={primary ? 'El front-end envía al primario, que propaga a dos secundarios' : 'El front-end envía por multicast a las tres réplicas y vota'}>
          <rect x="10" y="80" width="70" height="40" rx="6" className="node" />
          <text x="45" y="104" textAnchor="middle">Cliente</text>
          <Arrow x1={45} y1={100} x2={fe.x} y2={fe.y} r={40} />
          <rect x={fe.x - 42} y={fe.y - 20} width="84" height="40" rx="6" className="node is-hot" />
          <text x={fe.x} y={fe.y + 4} textAnchor="middle" className="on-fill">Front-end</text>
          {primary ? (
            <>
              <Arrow x1={fe.x} y1={fe.y} x2={rms[0].x} y2={rms[0].y} r={36} label="petición" />
              <Arrow x1={rms[0].x} y1={rms[0].y} x2={rms[1].x} y2={rms[1].y} r={26} label="actualiza" />
              <Arrow x1={rms[0].x} y1={rms[0].y} x2={rms[2].x} y2={rms[2].y} r={26} label="actualiza" />
            </>
          ) : (
            rms.map((r, k) => <Arrow key={k} x1={fe.x} y1={fe.y} x2={r.x} y2={r.y} r={36} label={k === 0 ? 'multicast' : ''} />)
          )}
          {rms.map((r, k) => {
            const isPrimary = primary && k === 0;
            return (
              <g key={k}>
                <circle cx={r.x} cy={r.y} r="24" className={`node${isPrimary ? ' is-hot' : ''}`} />
                <text x={r.x} y={r.y + 4} textAnchor="middle" className={isPrimary ? 'on-fill' : ''}>RM{k + 1}</text>
                <text x={r.x + (k === 1 ? 0 : 50)} y={r.y + (k === 1 ? 40 : 4)} textAnchor="middle" className="lbl">
                  {primary ? (k === 0 ? 'primario' : 'secundario') : 'vota'}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <Flow
        steps={
          primary
            ? ['**Recepción**: el front-end recibe', '**Coordinación**: el primario la procesa atómicamente (ID único: si ya la hizo, reenvía la respuesta)', '**Ejecución**: el primario ejecuta y guarda', '**Acuerdo**: si es una actualización, avisa a los secundarios', '**Respuesta**: el primario responde']
            : ['**Recepción**: el front-end hace multicast al grupo', '**Coordinación**: multicast **fiable y en orden**', '**Ejecución**: cada réplica ejecuta lo mismo', '**Acuerdo**: no hace falta', '**Respuesta**: el front-end evalúa todas (votación)']
        }
      />
    </div>
  );
};

// ── Kerberos ──────────────────────────────────────────────────────

const K = { C: { x: 70, y: 130 }, AS: { x: 300, y: 40 }, TGS: { x: 450, y: 130 }, S: { x: 300, y: 225 } } as const;
type KNode = keyof typeof K;
const kSteps: (SeqStep & { from: KNode; to: KNode; msg: string })[] = [
  { label: 'Login', from: 'C', to: 'AS', msg: '{C, TGS}', say: 'Al iniciar sesión, el cliente pide al **AS** un ticket para hablar con el TGS. Va **sin cifrar**: no lleva nada secreto.' },
  { label: 'TGT', from: 'AS', to: 'C', msg: '{K_ses_TGS}K_C + {TGT}K_TGS', say: 'El AS genera una clave de sesión aleatoria y la envía cifrada con **K_C** (derivada de la contraseña), junto con el **TGT**, cifrado con la clave del TGS. El cliente no puede leer el TGT; solo lo reenvía.' },
  { label: 'Pide ticket', from: 'C', to: 'TGS', msg: '{TGT}K_TGS + {tiempo}K_ses_TGS + S', say: 'Para usar el servidor S, el cliente envía al **TGS** el TGT y un **autenticador** (marca de tiempo + checksum) cifrado con la clave de sesión. Ya no se necesita la contraseña.' },
  { label: 'Ticket', from: 'TGS', to: 'C', msg: '{K_ses, S}K_ses_TGS + {Ticket}K_S', say: 'El TGS devuelve una clave de sesión nueva para hablar con S y el **ticket**, cifrado con la clave de S (lleva la identidad de C, la clave de sesión y la expiración).' },
  { label: 'Usa S', from: 'C', to: 'S', msg: '{Ticket}K_S + {tiempo, checksum}K_ses', say: 'El cliente presenta el ticket y un autenticador nuevo. S descifra el ticket con su clave, obtiene K_ses y comprueba que la **marca de tiempo es reciente** (contra reenvíos).' },
  { label: 'Mutua', from: 'S', to: 'C', msg: '{tiempo}K_ses', say: 'S devuelve la marca de tiempo cifrada con K_ses: el cliente sabe que habla con el S real (**autenticación mutua**). Desde aquí pueden cifrar los datos con K_ses.' },
];

const KerberosStepper: React.FC = () => {
  const { step, setStep } = useSteps(kSteps.length, 1);
  const cur = kSteps[step - 1];
  return (
    <div className="guia-seq">
      <h3>Paso a paso: Kerberos</h3>
      <div className="guia-scroll">
        <svg viewBox="0 0 540 265" role="img" aria-label={`Kerberos, paso ${step}: ${cur.label}`}>
          {kSteps.slice(0, step - 1).map((s, k) => (
            <Arrow key={k} x1={K[s.from].x} y1={K[s.from].y} x2={K[s.to].x} y2={K[s.to].y} r={40} off={s.from === 'C' ? -8 : 8} dim />
          ))}
          <Arrow x1={K[cur.from].x} y1={K[cur.from].y} x2={K[cur.to].x} y2={K[cur.to].y} r={40} off={cur.from === 'C' ? -8 : 8} />
          {(Object.keys(K) as KNode[]).map((n) => {
            const active = n === cur.from || n === cur.to;
            return (
              <g key={n}>
                <rect x={K[n].x - 38} y={K[n].y - 20} width="76" height="40" rx="8" className={`node${active ? ' is-hot' : ''}`} />
                <text x={K[n].x} y={K[n].y + 4} textAnchor="middle" className={active ? 'on-fill' : ''}>{n === 'C' ? 'Cliente' : n === 'S' ? 'Servidor' : n}</text>
              </g>
            );
          })}
          <text x="270" y="258" textAnchor="middle">{cur.msg}</text>
        </svg>
      </div>
      <StepButtons steps={kSteps} step={step} setStep={setStep} label="Pasos de Kerberos" />
    </div>
  );
};

const map = [
  { anchor: 'fallos', name: 'Fallos', q: '¿Qué puede fallar y cómo falla?', terms: 'Transitorio, intermitente, permanente; parada, omisión, bizantino' },
  { anchor: 'replicacion', name: 'Replicación', q: '¿Cómo se mantienen las copias?', terms: 'Gestor de réplicas, copia primaria, copias simétricas, coherencia' },
  { anchor: 'seguridad', name: 'Seguridad', q: '¿Qué se protege y de quién?', terms: 'CIDA, interrupción, intercepción, ataques, malware' },
  { anchor: 'cifrado', name: 'Cifrado y Kerberos', q: '¿Cómo se prueba quién eres?', terms: 'Clave secreta y pública, AS, TGS, ticket, autenticador' },
];

export const Parcial3FiabilidadPage: React.FC = () => (
  <GuideFrame
    topicId="fiabilidad"
    lead={
      <>
        Procesadores, red, relojes y discos pueden fallar, y la respuesta casi siempre es la <b>replicación</b>. Además, alguien puede atacar el
        sistema a propósito: la <b>seguridad</b> protege la confidencialidad, la integridad, la disponibilidad y la autenticación.
      </>
    }
  >
    <TopicMap items={map} />
    <ExamTricks items={fiabTricks} />

    <section id="fallos" className="guia-section">
      <SectionHead eyebrow="Parte 1" title="Tipos de fallo">
        Se clasifican de dos formas: por <b>cuánto duran</b> y por <b>cómo se comporta</b> el componente que falla.
      </SectionHead>
      <GuiaTable headers={['Por duración', 'Qué pasa', 'Ejemplo']} rows={faultDuration} />
      <GuiaTable headers={['Por comportamiento', 'Qué hace el componente', 'Ejemplos']} rows={faultBehavior} />
      <KeyHint q={[25]} />
      <p className="guia-callout">
        <b>Regla del PDF:</b> la red puede tener <b>todos</b> los tipos de fallo; el reloj, fallos de respuesta; el procesador, de parada o bizantinos;
        el disco, de parada, omisión o bizantinos.
      </p>
      <EnClase>
        La <b>fiabilidad</b> es uno de los cinco objetivos de la <Link to="/clases/6">clase 6</Link> (evitar puntos únicos de fallo), y la{' '}
        <Link to="/clases/13">clase 13</Link> vio qué garantiza el sistema cuando algo falla: al menos una vez, como mucho una vez, exactamente una vez.
      </EnClase>
    </section>

    <section id="replicacion" className="guia-section">
      <SectionHead eyebrow="Parte 2" title="Replicación">
        Tener copias de datos, servicios o recursos para ganar <b>rendimiento</b>, <b>disponibilidad</b> y <b>tolerancia a fallos</b>, sin perder
        transparencia, coherencia ni rendimiento. Cada copia es una <b>réplica</b> y la gestiona un <b>gestor de réplicas (RM)</b>.
      </SectionHead>
      <ReplicationLab />
      <GuiaTable headers={['', 'Copia primaria', 'Copias simétricas (votación)']} rows={replicationCompare} />
      <div className="guia-two">
        <VsCard title="Coherencia débil" items={['Se puede leer un valor **obsoleto**', 'Más eficiente', 'Ej.: **DNS**, NIS de Sun']} />
        <VsCard title="Coherencia estricta" items={['Siempre el valor **actualizado**', 'Menos eficiente: es el compromiso coherencia-eficiencia']} />
      </div>
      <KeyHint q={[26]} />
      <EnClase>
        Es la replicación de la <Link to="/clases/10">clase 10</Link> con otro nombre: <b>pasiva</b> = copia primaria (solo el primario procesa y propaga)
        y <b>activa</b> = copias simétricas (todos reciben y procesan). La elección de otro primario es el <b>failover</b> con quórum de la{' '}
        <Link to="/clases/18">clase 18</Link>, y el DNS con TTL de la <Link to="/clases/19">clase 19</Link> es el ejemplo de coherencia débil.
      </EnClase>
    </section>

    <section id="seguridad" className="guia-section">
      <SectionHead eyebrow="Parte 3" title="Protección y seguridad">
        <b>Protección</b>: que cada usuario solo use sus propios recursos dentro del sistema operativo. <b>Seguridad</b> es más amplia y tiene cuatro
        requisitos.
      </SectionHead>
      <div className="guia-grid">
        <VsCard title="Confidencialidad" items={['Solo las partes **autorizadas** acceden a la información']} />
        <VsCard title="Integridad" items={['Solo las partes autorizadas **modifican** el contenido']} />
        <VsCard title="Disponibilidad" items={['Los componentes están **disponibles** para quien tiene permiso']} />
        <VsCard title="Autenticación" items={['Poder **verificar la identidad** de los usuarios']} />
      </div>
      <GuiaTable headers={['Peligro', 'Ataca la…', 'Ejemplo']} rows={threats} />
      <KeyHint q={[27]} />
      <GuiaTable headers={['Ataques en la red', 'Qué hacen', 'Tipos']} rows={lineAttacks} />
      <KeyHint q={[28]} />
      <h3>Problemas de seguridad</h3>
      <GuiaTable headers={['Elemento', 'Confidencialidad', 'Integridad', 'Disponibilidad']} rows={securityProblems} />
      <GuiaTable headers={['Amenaza', 'Qué es', 'Ejemplo']} rows={malware} />
      <p className="p3-note">También: <b>usuarios inexpertos o descuidados</b>, <b>intrusos</b> y <b>rompedores de sistemas de protección</b> (programas como Satan).</p>
      <KeyHint q={[29]} />
    </section>

    <section id="cifrado" className="guia-section">
      <SectionHead eyebrow="Parte 4" title="Cifrado y Kerberos">
        Cifrar: C(info, K_C) → {'{'}info{'}'}K_C. Descifrar: D(infoCifrada, K_D) → info. Hay dos familias según si las claves son iguales o no.
      </SectionHead>
      <GuiaTable headers={['', 'Clave secreta', 'Clave pública']} rows={crypto} />
      <p className="p3-note">
        <RichText text="**Kerberos** (MIT, mediados de los 80) autentica cliente y servidor con **clave secreta** y un tercero de confianza que conoce las claves de todos. Las claves nunca viajan por la red, los tickets **expiran** y las **marcas de tiempo** detectan reenvíos." />
      </p>
      <div className="guia-two">
        <VsCard title="Ticket" items={['Lo presenta el cliente para que el servidor **verifique su identidad**', 'Cifrado con la clave **del servidor**', 'Lleva: identidad del cliente, clave de sesión, expiración']} />
        <VsCard title="Autenticador" items={['Prueba que el mensaje es **reciente** y no se modificó', 'Cifrado con la **clave de sesión**', 'Lleva: hora actual y checksum']} />
      </div>
      <KerberosStepper />
      <p className="guia-callout">
        <b>¿Para qué el TGS?</b> Con solo el AS, la clave del cliente (sacada de su contraseña) tendría que estar disponible todo el tiempo: o se pide
        la contraseña a cada rato o se guarda en la máquina. Con el TGS, la contraseña se usa <b>una vez</b> en el login para obtener el TGT, que es
        distinto en cada login y dura poco.
      </p>
      <h3>Las herramientas, en resumen</h3>
      <div className="guia-grid">
        <VsCard title="Protección" items={['Mecanismos y políticas del SO para que cada usuario **solo acceda a sus recursos**']} />
        <VsCard title="Cifrado" items={['**Clave secreta** (DES): misma clave, rápida', '**Clave pública** (RSA): pública para cifrar, secreta para descifrar']} />
        <VsCard title="Autenticación" items={['**Kerberos**: AS → TGT → TGS → ticket + autenticador', 'Marcas de tiempo contra el **reenvío**']} />
      </div>
      <KeyHint q={[30]} />
      <EnClase>
        En el <Link to="/talleres/4/sistemas">Taller 4</Link>, NFSv4 maneja la seguridad con <b>Kerberos</b> (el PDF también lo cita en AFS y en el RPC
        de Sun), y en la <Link to="/clases/17">clase 17</Link> SOAP estandariza la seguridad con <b>WS-Security</b>.
      </EnClase>
    </section>

    <section id="quiz" className="guia-section">
      <SectionHead eyebrow="Autoevaluación" title="Quiz de fiabilidad y seguridad">
        Responde todas, pulsa «Ver nota» y revisa la explicación de cada pregunta.
      </SectionHead>
      <TopicQuiz title="Fiabilidad y seguridad" questions={quizFiabilidad} />
    </section>
  </GuideFrame>
);
