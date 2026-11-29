// ── Planificación estática: simulador de la cola de trabajos ─────

export interface Job {
  id: string;
  cpus: number;
  time: number;
  color: string;
}

export const CPUS = 4;

/** Los 5 trabajos llegan juntos, en este orden, a un clúster de 4 CPUs. */
export const jobs: Job[] = [
  { id: 'J1', cpus: 2, time: 3, color: '#2f6fdb' },
  { id: 'J2', cpus: 4, time: 2, color: '#d1462f' },
  { id: 'J3', cpus: 1, time: 2, color: '#14866d' },
  { id: 'J4', cpus: 1, time: 6, color: '#8a4bd6' },
  { id: 'J5', cpus: 2, time: 1, color: '#b06f08' },
];

export type Policy = 'fcfs' | 'sjf' | 'ljf' | 'backfill' | 'reserve';

export const policies: { id: Policy; label: string; say: string }[] = [
  { id: 'fcfs', label: 'FCFS', say: 'Se respeta el orden de llegada. J2 necesita las 4 CPUs y **bloquea la cola**: mientras espera, 2 CPUs quedan ociosas.' },
  { id: 'sjf', label: 'SJF', say: 'Primero el trabajo **más corto** (en tiempo). Termina antes que FCFS, pero un trabajo largo puede esperar mucho.' },
  { id: 'ljf', label: 'LJF', say: 'Primero el **más largo**. Aquí deja huecos al inicio porque J2 no cabe junto a J4 y J1.' },
  { id: 'backfill', label: 'Backfilling', say: 'FCFS, pero si la cabeza no cabe se **cuela** cualquier trabajo que sí quepa. Se aprovecha mejor el clúster… y J2 **se retrasa** de t=3 a t=6: el riesgo de que los grandes no entren nunca.' },
  { id: 'reserve', label: 'Backfilling + reservas', say: 'Se **reserva** la hora en que J2 podrá entrar (t=3) y solo se cuelan trabajos que terminen antes. Se rellenan huecos **sin retrasar** al grande.' },
];

export interface Slot {
  job: Job;
  start: number;
  cpus: number[];
}

/** Discrete-event simulation of the batch scheduler on CPUS processors. */
export const simulate = (policy: Policy): Slot[] => {
  const order =
    policy === 'sjf' ? [...jobs].sort((a, b) => a.time - b.time)
      : policy === 'ljf' ? [...jobs].sort((a, b) => b.time - a.time)
        : [...jobs];
  const queue = [...order];
  const slots: Slot[] = [];
  let t = 0;

  const running = () => slots.filter((s) => s.start <= t && s.start + s.job.time > t);
  const freeCpus = () => {
    const busy = new Set(running().flatMap((s) => s.cpus));
    return Array.from({ length: CPUS }, (_, i) => i).filter((i) => !busy.has(i));
  };
  const start = (job: Job) => {
    const free = freeCpus();
    slots.push({ job, start: t, cpus: free.slice(0, job.cpus) });
    queue.splice(queue.indexOf(job), 1);
  };
  /** Earliest time at which `job` would have enough free CPUs if nothing else started. */
  const reservation = (job: Job) => {
    let free = freeCpus().length;
    const ends = running()
      .map((s) => ({ end: s.start + s.job.time, n: s.cpus.length }))
      .sort((a, b) => a.end - b.end);
    for (const e of ends) {
      if (free >= job.cpus) break;
      free += e.n;
      if (free >= job.cpus) return e.end;
    }
    return t;
  };

  while (queue.length) {
    let progress = true;
    while (progress && queue.length) {
      progress = false;
      const head = queue[0];
      if (head.cpus <= freeCpus().length) {
        start(head);
        progress = true;
        continue;
      }
      if (policy === 'backfill' || policy === 'reserve') {
        const limit = policy === 'reserve' ? reservation(head) : Infinity;
        const fit = queue.slice(1).find((j) => j.cpus <= freeCpus().length && t + j.time <= limit);
        if (fit) {
          start(fit);
          progress = true;
        }
      }
    }
    const nextEnd = Math.min(...running().map((s) => s.start + s.job.time));
    if (!Number.isFinite(nextEnd)) break;
    t = nextEnd;
  }
  return slots;
};

export const makespan = (slots: Slot[]) => Math.max(...slots.map((s) => s.start + s.job.time));
export const work = jobs.reduce((n, j) => n + j.cpus * j.time, 0);

// ── Reparto de las iteraciones de un bucle ────────────────────────

export const LOOP_N = 21;
export const LOOP_P = 4;
export const procColors = ['#2f6fdb', '#d1462f', '#14866d', '#b06f08'];

export type LoopMode = 'consecutivo' | 'entrelazado' | 'propia' | 'guiado' | 'trapezoidal';

export const loopModes: { id: LoopMode; label: string; kind: string; say: string }[] = [
  { id: 'consecutivo', label: 'Consecutivo', kind: 'Estático', say: 'Bloques contiguos de N/P en tiempo de compilación: **0 operaciones** de reparto y buena localidad de caché, pero no equilibra si las iteraciones tardan distinto.' },
  { id: 'entrelazado', label: 'Entrelazado', kind: 'Estático', say: 'La iteración i va al procesador i mod P. Tampoco cuesta nada repartir, pero sigue sin asegurar el equilibrio.' },
  { id: 'propia', label: 'Asignación propia', kind: 'Dinámico', say: 'Cada procesador libre toma el siguiente trozo de tamaño fijo Z (aquí Z = 2) de una cola protegida con LOCK. Equilibra, pero **cada trozo es una operación** de reparto.' },
  { id: 'guiado', label: 'Guiado', kind: 'Dinámico', say: 'Trozos de (N − i) / P, redondeado hacia arriba: grandes al principio (poca sobrecarga) y de 1 al final (equilibrio fino).' },
  { id: 'trapezoidal', label: 'Trapezoidal', kind: 'Dinámico', say: 'Empieza en Z₁ y resta una constante k en cada trozo hasta Zₙ. Con Z₁ = 6, Zₙ = 1: n = 2N / (Z₁ + Zₙ) = 6 trozos y k = 1.' },
];

export interface Chunk {
  start: number;
  size: number;
  proc: number;
}

const chunkSizes = (mode: LoopMode): number[] => {
  const sizes: number[] = [];
  let i = 0;
  while (i < LOOP_N) {
    const left = LOOP_N - i;
    const z =
      mode === 'propia' ? 2
        : mode === 'guiado' ? Math.ceil(left / LOOP_P)
          : 6 - sizes.length; // trapezoidal: 6, 5, 4, 3, 2, 1
    sizes.push(Math.min(z, left));
    i += sizes[sizes.length - 1];
  }
  return sizes;
};

/** Dynamic modes hand each chunk to whichever processor frees up first (1 time unit per iteration). */
export const distribute = (mode: LoopMode): Chunk[] => {
  if (mode === 'consecutivo') {
    const base = Math.floor(LOOP_N / LOOP_P);
    const extra = LOOP_N % LOOP_P;
    let start = 0;
    return Array.from({ length: LOOP_P }, (_, p) => {
      const size = base + (p < extra ? 1 : 0);
      const c = { start, size, proc: p };
      start += size;
      return c;
    });
  }
  if (mode === 'entrelazado') {
    return Array.from({ length: LOOP_N }, (_, i) => ({ start: i, size: 1, proc: i % LOOP_P }));
  }
  const free = Array(LOOP_P).fill(0);
  let start = 0;
  return chunkSizes(mode).map((size) => {
    const proc = free.indexOf(Math.min(...free));
    free[proc] += size;
    const c = { start, size, proc };
    start += size;
    return c;
  });
};

// ── Tablas ────────────────────────────────────────────────────────

export const systemTypes = [
  ['**HPC** (alto rendimiento)', 'Más potencia de cómputo: terminar un trabajo pesado en menos tiempo', 'Beowulf, MPI, un problema a la vez'],
  ['**HA / HAS** (alta disponibilidad)', 'Que el servicio **siempre** esté operativo: tolerancia a fallos', 'ServiceGuard, Lifekeeper, heartbeat'],
  ['**HTC / HTS** (alto aprovechamiento)', 'Servir el **máximo número de tareas**: usar al máximo los recursos', 'Gestores de carga en centros de supercomputación'],
];

export const taskTypes = [
  ['**Disjuntas**', 'Procesos independientes, a menudo de usuarios distintos', 'Basta con repartirlas'],
  ['**Cooperantes dependientes**', 'Una tarea necesita lo que produce otra', '**DAG** (grafo dirigido acíclico), como un workflow'],
  ['**Cooperantes paralelas**', 'Se ejecutan a la vez e intercambian mensajes', 'Maestro/esclavo o distribuido, como un código MPI'],
];

export const queuePolicies = [
  ['**FCFS**', 'Orden de llegada', 'Justa, pero un trabajo grande bloquea la cola'],
  ['**SJF**', 'El más pequeño primero (CPUs o tiempo estimado)', 'Termina más trabajos; los largos esperan'],
  ['**LJF**', 'El más grande primero', 'Lo inverso a SJF'],
  ['**Prioridades / EDF**', 'Criterios administrativos: costo, nº de trabajos, **fecha límite** (earliest deadline first)', 'Política de la organización'],
  ['**Backfilling**', 'Modificación aplicable a cualquiera: si la cabeza no cabe, entra otro que sí', 'Aprovecha huecos; puede dejar a los grandes sin entrar'],
  ['**Backfilling + reservas**', 'Solo se cuelan trabajos que acaben antes de la reserva del seleccionado', 'Aprovecha huecos **sin** inanición'],
];

export const loadAlgorithms = [
  ['**Iniciado por el emisor**', 'Al crear un proceso, si la cola supera el umbral T, el nodo **busca** quién lo ejecute (al azar, probando hasta encontrar, o el menos cargado de varios)', '**Inestable con carga alta**: todos buscan y nadie acepta'],
  ['**Iniciado por el receptor**', 'Al terminar un proceso, si la cola baja del umbral, el nodo **pide trabajo** a nodos cargados', '**Estable**: con carga alta es fácil encontrar emisores'],
  ['**Simétrico**', 'Los dos: SOBRECARGADO / DESCARGADO / ACEPTAR y CAMBIO-MEDIA para ajustar la carga media estimada', 'Combina ambos; más mensajes'],
];

export const migrationTypes = [
  ['**Débil**', 'Solo en ciertos momentos (al crear el proceso: `fork`/`exec`) o en máquinas virtuales', 'Java: serializa el objeto y carga la clase bajo demanda'],
  ['**Fuerte**', 'Código nativo, en **cualquier momento** de la ejecución', 'Congela mapa de memoria + BCP + **estado externo** (ficheros, sockets, señales, semáforos)'],
  ['**De datos**', 'No se mueve el proceso, sino los **datos** con que trabaja', 'Maestro/esclavo: repartir iteraciones de un bucle'],
];

export const pageStrategies = [
  ['Copiar todo el espacio', 'Lento de arrancar; luego no depende del origen'],
  ['Copiar solo páginas modificadas', 'El resto se pide como fallo de página al swap del origen'],
  ['No copiar nada', 'Todo se pide por fallo de página (de memoria o swap del origen)'],
  ['Volcar a swap y no copiar', 'Todas las páginas se sirven del swap del origen'],
  ['**Precopia**', 'Copia páginas **mientras el proceso sigue** en el origen; el corte es mínimo'],
];

export const connectionBalancing = [
  ['**DNS**', 'El nombre devuelve varias IP (o una distinta cada vez)', 'Simple; el TTL de la caché limita el control'],
  ['**IP**', 'Un equipo reescribe la dirección (NAT) o encapsula el paquete hacia una réplica', 'Control por conexión'],
  ['**MAC**', 'Todas las réplicas comparten la IP; se reenvía la trama a la MAC de una', 'El más bajo nivel y rápido'],
];

export const procesosTricks: [string, string][] = [
  ['"máximo número de tareas"', 'HTC'],
  ['"siempre operativo"', 'HA'],
  ['"rellenar huecos sin retrasar al grande"', 'backfilling con reservas'],
  ['"estable con carga alta"', 'iniciado por el receptor'],
  ['"congelar y descongelar en cualquier momento"', 'migración fuerte'],
  ['"(N − i) / P"', 'guiado'],
];
