// ── Relojes lógicos: escenario de 3 procesos ─────────────────────

export interface ClockEvent {
  id: string;
  proc: number;
  x: number;
  send?: string;
  recv?: string;
}

/** m1: b → e, m2: f → h. Las posiciones x son solo para dibujar. */
export const clockEvents: ClockEvent[] = [
  { id: 'a', proc: 0, x: 90 },
  { id: 'b', proc: 0, x: 180, send: 'm1' },
  { id: 'c', proc: 0, x: 380 },
  { id: 'd', proc: 1, x: 110 },
  { id: 'e', proc: 1, x: 270, recv: 'm1' },
  { id: 'f', proc: 1, x: 360, send: 'm2' },
  { id: 'g', proc: 2, x: 140 },
  { id: 'h', proc: 2, x: 470, recv: 'm2' },
];

export interface Stamped extends ClockEvent {
  lamport: number;
  vector: number[];
}

/** Applies Lamport's rule and the Mattern–Fidge vector rule in causal order. */
export const stampClocks = (events: ClockEvent[], procs = 3): Stamped[] => {
  const lc = Array(procs).fill(0);
  const vc = Array.from({ length: procs }, () => Array(procs).fill(0));
  const sent: Record<string, { l: number; v: number[] }> = {};
  const out: Stamped[] = [];
  for (const ev of [...events].sort((a, b) => a.x - b.x)) {
    const p = ev.proc;
    if (ev.recv) {
      const m = sent[ev.recv];
      lc[p] = Math.max(lc[p], m.l) + 1;
      vc[p] = vc[p].map((v, k) => Math.max(v, m.v[k]));
      vc[p][p] += 1;
    } else {
      lc[p] += 1;
      vc[p][p] += 1;
    }
    if (ev.send) sent[ev.send] = { l: lc[p], v: [...vc[p]] };
    out.push({ ...ev, lamport: lc[p], vector: [...vc[p]] });
  }
  return out;
};

export const happensBefore = (a: number[], b: number[]) => a.every((v, k) => v <= b[k]) && a.some((v, k) => v < b[k]);

// ── Tablas ────────────────────────────────────────────────────────

export const physicalClocks = [
  ['**Cristian**', 'El cliente pregunta la hora a un servidor con UTC y le suma la mitad del viaje: (T1 − T0 − I) / 2', 'Sincronizar con la hora real; varias mediciones y descartar las lentas'],
  ['**Berkeley**', 'Un servidor pregunta a todos, **promedia** y le dice a cada uno cuánto ajustar (o que frene su reloj)', 'Que los relojes coincidan **entre sí**; si cae el servidor, se elige otro'],
  ['**NTP**', '**Jerarquía de estratos** de servidores sobre Internet, mensajes UDP', 'Redes amplias con retardo variable; tolera fallos de enlaces'],
];

export const ntpModes = [
  ['**Multicast**', 'LAN: se difunde la hora periódicamente', 'Baja precisión'],
  ['**Llamada a procedimiento**', 'Como Cristian, promediando el retardo', 'Mejor'],
  ['**Simétrico**', 'Dos servidores intercambian mensajes y se ajustan', 'La mayor'],
];

export const mutexTable = [
  ['**Centralizado**', '3 (enter, OK, exit)', '2 mensajes', 'Si cae el coordinador, todo se detiene (→ elección)', 'No'],
  ['**Anillo con testigo**', 'Continuo: el testigo nunca para', '0 a N mensajes', 'Perder el testigo (regenerarlo) o un nodo (rehacer el anillo)', 'No'],
  ['**Ricart y Agrawala**', '2(N − 1), o N con multicast', 'N − 1 mensajes', 'Cualquier nodo que no responda bloquea (se usan NO-OK)', '**Sí**'],
  ['**Maekawa (votación)**', '≈ √N: solo se pregunta al **distrito**', 'Voto de su distrito', 'Puede interbloquear; Saunders lo evita con marcas de tiempo', '—'],
];

export const electionTable = [
  ['**Matón (bully)**', 'ELECCIÓN a los de ID mayor; si nadie responde, se proclama y avisa COORDINADOR', 'El **vivo con ID más alto**'],
  ['**Anillo**', 'El mensaje circula y cada nodo pone su ID si es mayor; cuando vuelve con el propio ID, ese es el coordinador', 'El ID más alto'],
  ['**Invitación**', 'Si un nodo pierde al líder, se declara líder de su grupo; los líderes se invitan y los grupos se fusionan', 'Un líder por grupo; aguanta particiones de red'],
];

export const consensusTable = [
  ['**Consenso general**', 'Un **valor común** (el mayoritario)', 'Todos los correctos deciden el mismo valor'],
  ['**Consistencia interactiva**', 'Un **vector**: el valor de cada proceso', 'El vector es igual para todos y la posición i es la de pᵢ'],
  ['**Generales bizantinos**', 'Atacar o retirarse, con traidores que mienten distinto a cada uno', 'Solo posible con **N ≥ 3T + 1**'],
];

export const acid = [
  { title: 'Atomicidad', text: 'Se hace **completa** o no se hace nada.' },
  { title: 'Consistencia', text: 'Pasa de un estado estable a otro estado estable.' },
  { title: 'Aislamiento', text: 'Los estados intermedios solo se ven **dentro** de la transacción.' },
  { title: 'Durabilidad', text: 'Lo confirmado **se mantiene**, aunque falle algo después.' },
];

/** Interleavings from the slides: accounts A = 100, B = 200, C = 300. */
export const lostUpdate = [
  ['T', '`bal = B.getBalance()`', '200', ''],
  ['U', '`bal = B.getBalance()`', '200', 'U lee el **mismo** saldo viejo'],
  ['T', '`B.setBalance(bal × 1,1)`', '220', ''],
  ['U', '`B.setBalance(bal × 1,1)`', '220', 'Pisa el cambio de T'],
  ['T', '`A.withdraw(bal × 0,1)`', 'A = 80', ''],
  ['U', '`C.withdraw(bal × 0,1)`', 'C = 280', 'B debería ser **242**: se perdió una actualización'],
];

export const inconsistentRetrieval = [
  ['T', '`A.withdraw(100)`', 'A = 0', 'T mueve 100 de A a B'],
  ['U', '`tot = A.getBalance()`', '0', 'U empieza a sumar'],
  ['U', '`tot += B.getBalance()`', '200', 'B todavía no recibe los 100'],
  ['U', '`tot += C.getBalance()`', '500', 'Total reportado: **500**'],
  ['T', '`B.deposit(100)`', 'B = 300', 'El total real siempre fue **600**'],
];

export const concurrencyMethods = [
  ['**Cerrojos**', 'Bloquear el objeto mientras se usa (de lectura o de escritura, con distinta granularidad)', 'Interbloqueos'],
  ['**Optimista**', 'Trabajar sin bloquear sobre valores tentativos y **validar al final**', 'Si la validación falla, se aborta y reinicia: inanición'],
  ['**Marcas de tiempo**', 'Ordenar las operaciones según su marca', 'Abortar las que llegan tarde'],
];

export const sincTricks: [string, string][] = [
  ['"(T1 − T0 − I) / 2"', 'Cristian'],
  ['"promedia y dice cuánto ajustar"', 'Berkeley'],
  ['"estratos"', 'NTP'],
  ['"max(LC, t) + 1"', 'Lamport'],
  ['"detecta concurrencia"', 'relojes vectoriales'],
  ['"2(N − 1) mensajes"', 'Ricart-Agrawala'],
  ['"ID mayor vivo"', 'matón'],
  ['"3T + 1"', 'generales bizantinos'],
  ['"valores tentativos"', 'control optimista'],
];
