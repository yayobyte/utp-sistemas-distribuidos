/** Parcial 3: plan de estudio desde los PDFs en `parcial3/` en lugar de los videos. */

export const examDate = '2026-12-05';

export interface P3Topic {
  id: 'procesos' | 'sincronizacion' | 'fiabilidad';
  to: string;
  num: number;
  title: string;
  pdf: string;
  slides: number;
  hours: number;
  fam: string;
  question: string;
  terms: string;
}

export const p3Topics: P3Topic[] = [
  {
    id: 'procesos',
    to: '/parcial3/procesos',
    num: 1,
    title: 'Gestión de procesos',
    pdf: '07. Gestión de Procesos',
    slides: 54,
    hours: 2,
    fam: 'fam-model',
    question: '¿Dónde y cuándo se ejecuta cada trabajo, y cómo se reparte la carga?',
    terms: 'HPC/HA/HTC, FCFS, SJF, backfilling, emisor/receptor, migración, reparto de bucles',
  },
  {
    id: 'sincronizacion',
    to: '/parcial3/sincronizacion',
    num: 2,
    title: 'Sincronización, concurrencia y transacciones',
    pdf: '08. Sincronización, Concurrencia y Transacciones',
    slides: 54,
    hours: 3.5,
    fam: 'fam-arch',
    question: 'Sin reloj común ni memoria compartida, ¿cómo se ponen de acuerdo?',
    terms: 'Cristian, Berkeley, NTP, Lamport, vectores, exclusión mutua, matón, bizantinos, ACID, cerrojos',
  },
  {
    id: 'fiabilidad',
    to: '/parcial3/fiabilidad',
    num: 3,
    title: 'Fiabilidad y seguridad',
    pdf: '09. Fiabilidad y Seguridad',
    slides: 33,
    hours: 1.5,
    fam: 'fam-trans',
    question: '¿Qué puede fallar o atacarse, y cómo se protege el sistema?',
    terms: 'Tipos de fallo, copia primaria, copias simétricas, CIDA, ataques, cifrado, Kerberos',
  },
];

export interface P3Day {
  id: string;
  date: string;
  label: string;
  topic: P3Topic['id'] | 'repaso';
  title: string;
  hours: number;
  items: string[];
  anchor?: string;
}

export const p3Days: P3Day[] = [
  {
    id: 'd1', date: '2026-11-28', label: 'Vie 28 nov', topic: 'procesos', title: 'Día 1 · Procesos completo + relojes y snapshots', hours: 3.5,
    items: [
      'P1–P4: topologías, tareas, orquestación vs. coreografía, qué es planificar',
      'P5–P7: planificación estática, políticas y backfilling (widget Gantt)',
      'P8–P14: dinámica, load sharing/balancing, carga, emisor, receptor, simétrico, conexiones',
      'Quiz de procesos',
      'P15–P18: Cristian, Berkeley, NTP, Lamport, vectores, snapshot y corte consistente',
    ],
  },
  {
    id: 'd2', date: '2026-11-29', label: 'Sáb 29 nov', topic: 'sincronizacion', title: 'Día 2 · Exclusión, elección, transacciones + fiabilidad y seguridad', hours: 4,
    items: [
      'P19–P20: exclusión mutua y elección (pasos a paso de Ricart y del matón)',
      'P21–P24: transacciones, ACID, cerrojos e interbloqueos + quiz de sincronización',
      'P25–P30: fallos, replicación, peligros, ataques, problemas y herramientas (Kerberos) + quiz',
      'Repaso final: releer las 30 respuestas del taller',
    ],
    anchor: 'exclusion',
  },
];

/** Preguntas del taller de estudio (parcial3/Parcial3.txt), con el tema de la guía que las responde. */
export const tallerQuestions: { n: number; topic: P3Topic['id']; short: string }[] = [
  { n: 1, topic: 'procesos', short: 'HAS, HPC y HTS' },
  { n: 2, topic: 'procesos', short: 'Tareas disjuntas y cooperantes' },
  { n: 3, topic: 'procesos', short: 'Orquestación y coreografía' },
  { n: 4, topic: 'procesos', short: 'Qué es planificar' },
  { n: 5, topic: 'procesos', short: 'Planificación estática' },
  { n: 6, topic: 'procesos', short: 'Políticas de selección' },
  { n: 7, topic: 'procesos', short: 'Backfilling' },
  { n: 8, topic: 'procesos', short: 'Planificación dinámica' },
  { n: 9, topic: 'procesos', short: 'Load sharing vs. balancing' },
  { n: 10, topic: 'procesos', short: 'Medir la carga' },
  { n: 11, topic: 'procesos', short: 'Iniciado por el emisor' },
  { n: 12, topic: 'procesos', short: 'Iniciado por el receptor' },
  { n: 13, topic: 'procesos', short: 'Algoritmo simétrico' },
  { n: 14, topic: 'procesos', short: 'Equilibrado de conexiones' },
  { n: 15, topic: 'sincronizacion', short: 'Cristian, Berkeley y NTP' },
  { n: 16, topic: 'sincronizacion', short: 'Lamport y Mattern-Fidge' },
  { n: 17, topic: 'sincronizacion', short: 'Snapshot' },
  { n: 18, topic: 'sincronizacion', short: 'Corte consistente' },
  { n: 19, topic: 'sincronizacion', short: 'Exclusión mutua' },
  { n: 20, topic: 'sincronizacion', short: 'Algoritmos de elección' },
  { n: 21, topic: 'sincronizacion', short: 'Transacciones y su uso' },
  { n: 22, topic: 'sincronizacion', short: 'ACID' },
  { n: 23, topic: 'sincronizacion', short: 'Cerrojos' },
  { n: 24, topic: 'sincronizacion', short: 'Interbloqueos' },
  { n: 25, topic: 'fiabilidad', short: 'Tipos de fallo' },
  { n: 26, topic: 'fiabilidad', short: 'Replicación' },
  { n: 27, topic: 'fiabilidad', short: 'Peligros' },
  { n: 28, topic: 'fiabilidad', short: 'Ataques al canal' },
  { n: 29, topic: 'fiabilidad', short: 'Problemas de seguridad' },
  { n: 30, topic: 'fiabilidad', short: 'Herramientas de seguridad' },
];

export interface P3Question {
  q: string;
  /** The first option is the correct one; the quiz shuffles them. */
  options: [string, string, string, string];
  why: string;
}

export const quizProcesos: P3Question[] = [
  {
    q: 'Un sistema cuyo objetivo es atender el mayor número de tareas posible y maximizar el uso de los recursos es de tipo:',
    options: ['HTC / HTS (alto aprovechamiento)', 'HPC (alto rendimiento)', 'HA (alta disponibilidad)', 'Grid voluntario'],
    why: 'HPC busca terminar un trabajo pesado más rápido; HA, que el servicio siempre esté; HTC, servir el máximo número de tareas.',
  },
  {
    q: 'El trabajo de la cabeza de la cola no cabe, y el planificador deja entrar otro más pequeño que sí cabe. ¿Qué técnica es?',
    options: ['Backfilling', 'FCFS', 'Migración fuerte', 'Load sharing'],
    why: 'Backfilling aprovecha los huecos. Su riesgo: que los trabajos grandes nunca entren; las reservas lo evitan.',
  },
  {
    q: '¿Qué añade el backfilling con reservas?',
    options: [
      'Solo deja colarse trabajos que terminen antes de la hora reservada para el trabajo grande',
      'Reserva un procesador fijo para cada usuario',
      'Ordena los trabajos del más corto al más largo',
      'Migra los trabajos pequeños a otros nodos',
    ],
    why: 'Se calcula cuándo podrá entrar el trabajo seleccionado y solo se rellenan huecos que no lo retrasen.',
  },
  {
    q: '¿Cuál es la diferencia entre planificación estática y dinámica?',
    options: [
      'La estática decide antes de lanzar el trabajo; la dinámica revisa el reparto mientras se ejecuta',
      'La estática usa un solo procesador y la dinámica varios',
      'La dinámica solo se usa con tareas disjuntas',
      'No hay diferencia práctica',
    ],
    why: 'La estática no hace seguimiento después de lanzar; la dinámica monitoriza y corrige (equilibrado, migración, fallos).',
  },
  {
    q: '¿Qué algoritmo de equilibrado es estable con carga alta?',
    options: ['El iniciado por el receptor', 'El iniciado por el emisor', 'FCFS', 'El guiado'],
    why: 'Con carga alta casi todos están ocupados: el emisor busca receptores y no los encuentra (inestable); un receptor libre sí encuentra emisores.',
  },
  {
    q: 'Migrar un proceso ya en ejecución, en código nativo y en cualquier momento, es:',
    options: ['Migración fuerte', 'Migración débil', 'Migración de datos', 'Backfilling'],
    why: 'La débil se limita a ciertos momentos o a máquinas virtuales (ej. serialización Java). La fuerte congela y transfiere todo el estado, incluido el externo (ficheros, sockets).',
  },
  {
    q: 'En el reparto guiado de un bucle, los trozos:',
    options: [
      'Son cada vez más pequeños: una parte proporcional de lo que queda, (N − i) / P',
      'Tienen siempre el mismo tamaño',
      'Se asignan en tiempo de compilación',
      'Crecen a medida que avanza el bucle',
    ],
    why: 'Trozos grandes al principio (poca sobrecarga) y pequeños al final (equilibran). El trapezoidal reduce en una constante k.',
  },
  {
    q: 'Un servidor web replicado tiene una sola dirección de servicio. ¿Qué lo reparte entre réplicas?',
    options: ['Equilibrado de conexiones (DNS, IP/NAT o MAC)', 'Migración fuerte', 'Algoritmo del matón', 'Backfilling'],
    why: 'Se redirige cada conexión a una réplica: por DNS (varias IP para un nombre, como en la clase 19), reescritura NAT o a nivel MAC.',
  },
];

export const quizSincronizacion: P3Question[] = [
  {
    q: 'En Cristian, el cliente envía en T0 = 0 ms, recibe en T1 = 20 ms, el servidor tardó I = 4 ms y respondió 10:00:05,000. ¿Qué hora fija?',
    options: ['10:00:05,008', '10:00:05,010', '10:00:05,020', '10:00:05,000'],
    why: 'Se suma la propagación de un solo sentido: (T1 − T0 − I) / 2 = (20 − 4) / 2 = 8 ms.',
  },
  {
    q: 'En Berkeley, el servidor marca 3:00 y los nodos 3:25 y 2:50. ¿Qué ajuste recibe el nodo de 3:25?',
    options: ['−20 min', '+5 min', '−25 min', '+15 min'],
    why: 'Promedio de diferencias (0 + 25 − 10) / 3 = +5 → todos a 3:05. El de 3:25 retrocede 20 (en la práctica, se frena).',
  },
  {
    q: 'Con relojes de Lamport, LC(a) < LC(b). ¿Qué se puede concluir?',
    options: [
      'Nada seguro: a pudo preceder a b o ser concurrente',
      'a → b siempre',
      'b → a',
      'a y b son concurrentes',
    ],
    why: 'Lamport garantiza a → b ⇒ LC(a) < LC(b), pero no al revés. Los relojes vectoriales sí detectan concurrencia.',
  },
  {
    q: 'Con dos vectores (3,0,0) y (2,3,2), los eventos son:',
    options: ['Concurrentes', 'El primero precede al segundo', 'El segundo precede al primero', 'El mismo evento'],
    why: 'Ninguno es ≤ al otro en todas las posiciones (3 > 2 pero 0 < 3): no hay relación causal.',
  },
  {
    q: '¿Qué algoritmo de exclusión mutua necesita 2(N − 1) mensajes por entrada y usa relojes lógicos?',
    options: ['Ricart y Agrawala', 'Centralizado', 'Anillo con testigo', 'Algoritmo del matón'],
    why: 'N − 1 solicitudes + N − 1 OK. Es el único de los vistos que garantiza la propiedad de ordenación.',
  },
  {
    q: 'En el algoritmo del matón, ¿quién queda como coordinador?',
    options: ['El proceso vivo con el ID más alto', 'El que detectó la caída', 'El de ID más bajo', 'El que tenga menos carga'],
    why: 'Se envía ELECCIÓN a los de ID mayor; si nadie responde, uno se proclama y avisa con COORDINADOR a los menores.',
  },
  {
    q: 'Para tolerar T generales traidores (fallos bizantinos) hacen falta como mínimo:',
    options: ['3T + 1 generales', '2T generales', 'T + 1 generales', '2T + 1 generales'],
    why: 'Con 3 generales y 1 traidor no hay acuerdo posible. Es el mismo 3f + 1 de la exposición de criptomonedas (PBFT).',
  },
  {
    q: 'Dos transacciones leen el saldo 200, ambas escriben 220 y una de las dos actualizaciones se pierde. ¿Cómo se evita con cerrojos?',
    options: [
      'Bloqueando B desde la lectura hasta terminar de escribir, para que la otra espere',
      'Leyendo los dos a la vez',
      'Usando relojes vectoriales',
      'Con el algoritmo del matón',
    ],
    why: 'El cerrojo serializa las operaciones: la segunda lee 220 y escribe 242. El riesgo de los cerrojos son los interbloqueos.',
  },
  {
    q: 'En el control de concurrencia optimista:',
    options: [
      'Se trabaja sobre valores tentativos y se valida al final; si hay conflicto se aborta y reinicia',
      'Se cierran todos los cerrojos antes de empezar',
      'Nunca se aborta una transacción',
      'Se usa un coordinador central para cada lectura',
    ],
    why: 'Parte de que hay pocos conflictos: fase de trabajo, validación (hacia atrás o hacia delante) y actualización. Puede causar inanición.',
  },
];

export const quizFiabilidad: P3Question[] = [
  {
    q: 'Un componente que responde demasiado tarde presenta un fallo de:',
    options: ['Temporización (rendimiento)', 'Parada', 'Omisión', 'Respuesta'],
    why: 'Parada: deja de funcionar. Omisión: no responde a parte de su cometido. Respuesta: responde mal. Bizantino: arbitrario o malicioso.',
  },
  {
    q: 'Un disco devuelve datos corruptos sin avisar. ¿Qué fallo es?',
    options: ['Bizantino', 'Parada', 'Transitorio', 'Temporización'],
    why: 'Comportamiento arbitrario: el componente sigue funcionando pero entrega datos incorrectos.',
  },
  {
    q: 'Con copia primaria y N servidores, ¿cuántos fallos (no bizantinos) sobrevive el servicio?',
    options: ['N − 1', 'N / 2', '(N − 1) / 3', 'Ninguno'],
    why: 'Basta con que quede uno; si cae el primario se elige otro. No soporta fallos bizantinos en el primario.',
  },
  {
    q: 'Con copias simétricas (votación), para tolerar N fallos bizantinos hacen falta:',
    options: ['2N + 1 réplicas', 'N + 1 réplicas', '3N réplicas', 'N réplicas'],
    why: 'Las respuestas correctas deben ser mayoría frente a las N arbitrarias. Requiere multicast fiable y ordenado.',
  },
  {
    q: 'El DNS, que puede devolver un valor viejo hasta que vence el TTL, es un ejemplo de coherencia:',
    options: ['Débil', 'Estricta', 'Atómica', 'Bizantina'],
    why: 'Débil: se puede leer un valor obsoleto a cambio de eficiencia. Estricta: siempre el valor actualizado.',
  },
  {
    q: 'Escuchar el canal de comunicaciones ataca principalmente la:',
    options: ['Confidencialidad (intercepción)', 'Disponibilidad (interrupción)', 'Integridad (modificación)', 'Autenticación (fabricación)'],
    why: 'Interrupción → disponibilidad; intercepción → confidencialidad; modificación → integridad; fabricación → autenticación.',
  },
  {
    q: 'Capturar un mensaje válido y retransmitirlo después es un ataque:',
    options: ['Activo de reenvío', 'Pasivo de análisis de tráfico', 'De phishing', 'De gusano'],
    why: 'Los activos modifican o crean flujos (enmascaramiento, reenvío, modificación, DoS). Kerberos usa marcas de tiempo contra el reenvío.',
  },
  {
    q: 'En un sistema de clave pública:',
    options: [
      'La clave de cifrado es pública y la de descifrado secreta, y una no se deduce de la otra',
      'Emisor y receptor comparten la misma clave',
      'Es más eficiente que la clave secreta',
      'DES es el ejemplo típico',
    ],
    why: 'Clave secreta (DES): misma clave, rápido, pero hay que distribuirla. Clave pública (RSA): claves distintas, más lento.',
  },
  {
    q: 'En Kerberos, ¿para qué existe el TGS si el AS ya podría dar tickets?',
    options: [
      'Para que la clave del cliente (derivada de la contraseña) no tenga que estar disponible todo el tiempo',
      'Para cifrar con clave pública',
      'Para sincronizar los relojes',
      'Para elegir al coordinador',
    ],
    why: 'Con el TGT del login se piden después los tickets al TGS, sin volver a usar la contraseña. El TGT dura poco.',
  },
];
