import type { FamilyTile, SeqStep } from '../components/guia/GuiaParts';
import {
  componentToServiceId,
  serviceDetails,
  springComponentIds,
  type ComponentId,
  type ServiceDetail,
} from './springServices.data';

export type { ComponentId, ServiceDetail };
export { componentToServiceId, springComponentIds };

export const components: Record<ComponentId, ServiceDetail> = {
  gateway: serviceDetails.gateway,
  eureka: serviceDetails.registry,
  config: serviceDetails.config,
  feign: serviceDetails.feign,
  breaker: serviceDetails.breaker,
  stream: serviceDetails.broker,
  tracing: serviceDetails.tracing,
};

export const expoFamilies: FamilyTile[] = [
  { id: 'xbase', anchor: 'fundamentos', number: 1, name: 'Fundamentos', question: '¿Qué es un microservicio y cuándo vale la pena?', terms: 'Guion 105 min, glosario, bounded contexts, monolito modular, trade-offs' },
  { id: 'xmap', anchor: 'spring-cloud', number: 2, name: 'Spring Cloud', question: '¿Qué pieza resuelve qué problema y cómo funciona por dentro?', terms: 'Config + Bus, Eureka (cachés y CAP), Gateway (WebFlux), OpenFeign, LoadBalancer, Stream, Tracing' },
  { id: 'xres', anchor: 'resiliencia', number: 3, name: 'Resiliencia y Seguridad', question: '¿Qué pasa cuando algo falla o hay un ataque?', terms: 'Lease y heartbeats, orden Resilience4j, circuit breaker, bulkhead, JWT y mTLS' },
  { id: 'xflow', anchor: 'flujos', number: 4, name: 'Comunicación y datos', question: '¿Síncrono, asíncrono, y cómo se mantiene la consistencia?', terms: 'Feign / REST / gRPC, Kafka, saga, outbox, idempotencia, recorrido de compra' },
  { id: 'xprep', anchor: 'preparacion', number: 5, name: 'Preparación y Demo', question: '¿Cómo ejecutar la demo y qué nos pueden preguntar?', terms: 'Checklist de demo y puertos, preguntas probables, chuleta de anotaciones' },
];

export const speakerRunbook: {
  block: string;
  slides: string;
  minutes: string;
  speaker: string;
  focus3d: string;
  cutPlan: string;
}[] = [
  {
    block: '1. Intro y Del monolito a microservicios',
    slides: '1–8',
    minutes: '15 min',
    speaker: 'Cristian Gutiérrez',
    focus3d: 'Clic en `Monolito` para mostrar el SPOF; pasar a escena `shatter` y explicar Bounded Contexts.',
    cutPlan: 'Resumir Monolito modular en 1 minuto si el grupo ya domina DDD.',
  },
  {
    block: '2. Conexión con el curso y CAP/PACELC',
    slides: '9–13',
    minutes: '15 min',
    speaker: 'Cristian Gutiérrez',
    focus3d: 'Clic en `Pedidos #2` y `Balanceador` en `scale`; conectar con Clases 9–12 y CAP.',
    cutPlan: 'Ir directo a la tabla puente si el tiempo apremia.',
  },
  {
    block: '3. Comunicación síncrona, Kafka y Stream',
    slides: '14–17',
    minutes: '20 min',
    speaker: 'Juan Felipe Lozano',
    focus3d: 'Clic en `Kafka / Stream` para inspeccionar particiones, offsets y DLQ.',
    cutPlan: 'Abreviar comparación `.proto` vs `.x` (lo amplía el Grupo B).',
  },
  {
    block: '4. Spring Cloud en profundidad',
    slides: '18–25',
    minutes: '30 min',
    speaker: 'Juan Felipe Lozano / Abraham Mahecha',
    focus3d: 'Inspeccionar `Config Server`, `Eureka`, `Gateway` y chips `OpenFeign` / `LoadBalancer` en 3D.',
    cutPlan: 'Mostrar 1 snippet YAML en Config/Gateway y usar el inspector 3D para las preguntas.',
  },
  {
    block: '5. Datos, Resiliencia y Seguridad',
    slides: '26–31',
    minutes: '20 min',
    speaker: 'Abraham Kaleth Mahecha Corrales',
    focus3d: 'En `breaker` o `system`, pulsar **"Simular caída en 3D"** sobre `Pagos` para cortar el enlace en vivo.',
    cutPlan: 'Dejar el detalle de mTLS para preguntas si falta tiempo.',
  },
  {
    block: '6. Recorrido, Demo, Quiz (30 %) y Cierre',
    slides: '32–36',
    minutes: '15–20 min',
    speaker: 'Todo el grupo',
    focus3d: 'Recorrer cada nodo de `system` en orden y cerrar con las 8 preguntas del Quiz.',
    cutPlan: 'No recortar el Quiz (vale 30 % de la nota).',
  },
];

export const glossary = [
  { term: 'Microservicio', def: 'Servicio pequeño, desplegable por separado, dueño de una capacidad de negocio y de sus datos.', course: 'Un **nodo** del sistema distribuido' },
  { term: 'Bounded context', def: 'Límite dentro del cual un término del negocio significa una sola cosa ("cliente" en ventas ≠ "cliente" en soporte). Sirve para decidir dónde cortar.', course: 'Diseño (DDD)' },
  { term: 'Base de datos por servicio', def: 'Cada servicio tiene su base; los demás solo entran por su API.', course: 'Bajo **acoplamiento** espacial' },
  { term: 'API Gateway', def: 'Única puerta de entrada: enruta, autentica, limita tráfico (WebFlux/Netty).', course: '**Proxy inverso** (clase 11)' },
  { term: 'Service discovery', def: 'Registro donde cada servicio anuncia dónde está, y los clientes preguntan.', course: '**Binder** (clases 12 y 16)' },
  { term: 'Client-side load balancing', def: 'El cliente recibe la lista de réplicas y elige una.', course: '**Scale-out** + replicación' },
  { term: 'Config Server', def: 'Configuración centralizada y versionada en Git (`@RefreshScope` + Bus).', course: 'Gestión centralizada y broadcast' },
  { term: 'Heartbeat / lease', def: 'Señal periódica (30 s); si no se renueva en 90 s, el registro expira.', course: '**Lease** (guía de arquitecturas)' },
  { term: 'Self-preservation', def: 'Eureka deja de expulsar instancias si caen >15 % de heartbeats a la vez.', course: 'Prioriza **AP** en teorema CAP' },
  { term: 'Circuit breaker', def: 'Corta las llamadas a un servicio que falla y responde con un plan B.', course: '**Transparencia a fallos**, evita el SPOF en cascada' },
  { term: 'Bulkhead', def: 'Aísla hilos/concurrencia por dependencia para que un fallo no agote todo el servicio.', course: 'Aislamiento de recursos' },
  { term: 'Fallback', def: 'Respuesta alternativa cuando el breaker está abierto ("pago pendiente").', course: 'Degradación controlada' },
  { term: 'Falla en cascada', def: 'Un servicio lento deja colgados a todos los que lo llaman, uno tras otro.', course: 'Acoplamiento **temporal**' },
  { term: 'Evento', def: 'Hecho que ya pasó ("PedidoCreado"), publicado para quien le interese.', course: '**Editor-suscriptor** / tópico' },
  { term: 'Consistencia eventual', def: 'Los datos de varios servicios coinciden después de un rato, no al instante.', course: 'Precio del bajo acoplamiento' },
  { term: 'Saga', def: 'Transacción larga partida en pasos locales, cada uno con su acción compensatoria.', course: 'Reemplaza a la transacción **ACID** distribuida' },
  { term: 'Outbox', def: 'Guardar el evento en la misma transacción que el dato, y publicarlo después.', course: 'No perder mensajes' },
  { term: 'Idempotencia', def: 'Procesar dos veces el mismo mensaje deja el mismo resultado.', course: 'PUT vs POST (clase 17)' },
  { term: 'Trace / span', def: 'El traceId sigue una petición completa; cada salto entre servicios es un span.', course: 'Observabilidad / causalidad' },
  { term: 'Stateless', def: 'La réplica no guarda sesión; cualquiera puede atender cualquier petición (JWT).', course: '**Sin estado** (clase 12)' },
  { term: 'Monolito modular', def: 'Un solo despliegue, pero con módulos bien separados por dentro. Opción intermedia.', course: 'Alternativa pragmática' },
];

export type Level = 0 | 1 | 2;

export const tradeoffs: { criterion: string; monolith: Level; micro: Level; note: string }[] = [
  { criterion: 'Despliegue independiente', monolith: 0, micro: 2, note: 'Cambiar pagos sin redesplegar todo.' },
  { criterion: 'Escalar una sola parte', monolith: 0, micro: 2, note: 'Más réplicas solo de pedidos.' },
  { criterion: 'Aislamiento de fallos', monolith: 0, micro: 2, note: 'Con breaker + bulkhead, una caída no tumba todo.' },
  { criterion: 'Autonomía de equipos', monolith: 1, micro: 2, note: 'Cada equipo, su servicio y su ritmo.' },
  { criterion: 'Simplicidad operativa', monolith: 2, micro: 0, note: 'Registro, gateway, broker, tracing…' },
  { criterion: 'Latencia baja por petición', monolith: 2, micro: 1, note: 'Llamadas locales vs saltos de red.' },
  { criterion: 'Consistencia de datos', monolith: 2, micro: 0, note: 'ACID vs consistencia eventual.' },
  { criterion: 'Facilidad para depurar', monolith: 2, micro: 0, note: 'Un log vs trazas entre servicios.' },
];

export const levelLabel = ['Bajo', 'Medio', 'Alto'];

export const bridgeTable = [
  ['Gateway', 'Proxy inverso', 'Ubicación, replicación', 'Cliente-servidor (WebFlux/Netty)'],
  ['Eureka', 'Binder + lease', 'Ubicación, migración', 'Cliente-servidor (AP en CAP)'],
  ['LoadBalancer', 'Scale-out, replicación activa', 'Replicación, rendimiento', 'Cliente-servidor'],
  ['OpenFeign', 'Stub de RPC / RMI', 'Acceso', 'Cliente-servidor síncrono'],
  ['Resilience4j', 'SPOF, semánticas de fallo', 'Fallos', 'Decoradores por llamada'],
  ['Config + Bus', 'Comunicación a grupo', 'Acceso', 'Broadcast'],
  ['Stream + Kafka', 'Broker, cola / tópico', 'Ubicación, migración', 'Editor-suscriptor'],
  ['Micrometer + Zipkin', 'Causalidad / relojes lógicos', 'Observabilidad', 'Trazas W3C'],
];

export const capComparison = [
  ['Eureka', 'AP (Disponibilidad)', 'Caché de 3 niveles + self-preservation: sigue respondiendo aunque haya partición.', 'Puede anunciar una instancia caída hasta ~90–120 s.'],
  ['Consul / etcd / ZooKeeper', 'CP (Consistencia)', 'Usa Raft/Zab: exige quórum antes de aceptar registros o cambios.', 'Si pierde quórum, rechaza escrituras de registro.'],
  ['Config Server + Git', 'AP en ejecución', 'Las instancias ya iniciadas guardan su config en memoria.', 'Un servicio nuevo no arranca si Config Server está caído (`fail-fast`).'],
  ['Apache Kafka (`acks=all`)', 'CP por partición (ISR)', 'Solo confirma escritura cuando las réplicas in-sync (ISR) la guardan.', 'Sacrifica disponibilidad de escritura si caen demasiadas réplicas.'],
];

export const resilienceDecorators = [
  { order: '1', name: 'Bulkhead', role: 'Limita la concurrencia máxima (semáforo o thread pool) para que una dependencia lenta no agote todos los hilos.' },
  { order: '2', name: 'TimeLimiter', role: 'Fija un tiempo máximo de espera; si la llamada tarda más, la aborta y libera recursos.' },
  { order: '3', name: 'RateLimiter', role: 'Controla cuántas peticiones por segundo pueden salir o entrar.' },
  { order: '4', name: 'CircuitBreaker', role: 'Mide la tasa de fallos; si supera el umbral (ej. 50 %), abre el circuito y ejecuta el fallback.' },
  { order: '5', name: 'Retry', role: 'Reintenta errores transitorios con backoff exponencial + jitter (solo en operaciones idempotentes).' },
];

export const securityFlow = [
  { step: '1. Autenticación (Users)', detail: '`users-service` autentica al usuario y emite un **JWT** firmado con clave privada (RSA/ECDSA) y roles (`claims`).' },
  { step: '2. Validación en el Borde (Gateway)', detail: 'Spring Cloud Gateway actúa como **OAuth2 Resource Server**: verifica firma y expiración del JWT sin consultar sesiones en BD.' },
  { step: '3. Propagación e Interno (mTLS)', detail: 'Reenvía el token hacia `orders-service`; entre servicios internos, **mTLS** autentica identidades de servicio y cifra el tráfico.' },
];

export const purchaseSteps: SeqStep[] = [
  { label: 'Entrada', say: 'El navegador hace `POST /api/orders` con JWT. El **Gateway** valida el token, aplica rate limit y ve `lb://orders-service`.' },
  { label: 'Descubrimiento', say: 'El balanceador pregunta a **Eureka** y recibe 3 réplicas vivas de pedidos; elige una por Round Robin.' },
  { label: 'Llamada síncrona', say: 'Pedidos llama a Pagos con **Feign**, protegido por `Bulkhead → TimeLimiter → CircuitBreaker`.' },
  { label: 'Outbox + Evento', say: 'Pedidos guarda la orden y el evento en la tabla `outbox` (misma transacción ACID) y publica **PedidoCreado** en **Kafka**.' },
  { label: 'Consumidores', say: 'Inventario descuenta stock y Notificaciones envía el correo de forma **idempotente**, cada uno con su `offset`.' },
];

export const decisions = [
  { q: '¿Necesito la respuesta para continuar?', yes: 'Síncrono: **Feign / REST**, o **gRPC** entre servicios internos. Con timeout, bulkhead y circuit breaker.', no: 'Sigue a la siguiente pregunta.' },
  { q: '¿Es un hecho que les interesa a varios?', yes: '**Tópico** (Kafka): cada grupo de consumidores recibe su copia y lleva su offset.', no: 'Sigue a la siguiente pregunta.' },
  { q: '¿Es trabajo para repartir entre réplicas?', yes: '**Cola**: cada mensaje lo procesa una sola réplica.', no: 'Quizá no hace falta otro servicio: puede ser una llamada local.' },
];

export const sagaSteps = [
  { step: 'Crear pedido', compensate: 'Cancelar pedido' },
  { step: 'Reservar inventario', compensate: 'Liberar inventario' },
  { step: 'Cobrar pago', compensate: 'Reembolsar pago' },
  { step: 'Confirmar pedido', compensate: '—' },
];

export const demoChecklist = [
  ['1. Levantar infraestructura', 'Config Server (`:8888`), Eureka (`:8761`), Kafka (`:9092`) y Zipkin (`:9411`). Verificar en `http://localhost:8761` que no hay instancias aún.'],
  ['2. Levantar servicios y Gateway', 'Iniciar `orders-service` (x2 réplicas), `payments-service` y Gateway (`:8080`). Mostrar en el dashboard de Eureka las 2 réplicas registradas.'],
  ['3. Flujo normal + Balanceo', 'Enviar `POST http://localhost:8080/api/orders` dos veces; mostrar en logs cómo `LoadBalancer` alterna entre réplica #1 y #2 y revisar la traza en Zipkin (`:9411`).'],
  ['4. Simular caída + Fallback', 'Detener `payments-service` (o usar **"Simular caída en 3D"** en `ExposicionPage`). Repetir el `POST`: mostrar cómo `CircuitBreaker` pasa a `OPEN` y devuelve `"pago pendiente"`.'],
  ['5. Plan B (Contingencia)', 'Si falla Docker o la red del salón, usar la escena `system` de la presentación 3D: hacer clic en cada nodo para mostrar sus configs y activar la simulación de caída en vivo.'],
];

export const likelyQuestions = [
  { q: '¿Eureka no es un punto único de fallo?', a: 'Sí lo sería con una sola instancia. Se corren **varias instancias de Eureka** replicadas entre sí (`peer-to-peer`), y cada cliente guarda en **caché** el último registro. Además, en modo **self-preservation** Eureka prefiere disponibilidad sobre consistencia (AP).' },
  { q: '¿Por qué si apago un servicio, Eureka tarda en sacarlo?', a: 'Por dos razones: el **lease** expira a los **90 s** sin heartbeat y Eureka tiene **3 niveles de caché** (`ReadWriteCacheMap` → `ReadOnlyCacheMap` cada 30 s) más el caché local del cliente (~30 s). En total puede tardar ~90–120 s en propagarse.' },
  { q: '¿Y el Gateway no es un cuello de botella?', a: 'Es un punto central, igual que el proxy inverso de la clase 11. Usa **WebFlux/Netty** (no bloqueante), es **stateless** y se replica detrás de un balanceador L4/L7 o Ingress de Kubernetes.' },
  { q: '¿Cómo se hace una transacción entre varios servicios?', a: 'No con 2PC/ACID distribuido (bloquea y reduce disponibilidad). Se usa una **Saga** (coreografía por eventos u orquestación): pasos locales ACID con **acciones compensatorias** en orden inverso, logrando **consistencia eventual**.' },
  { q: '¿Qué diferencia hay entre Outbox y 2PC?', a: '2PC bloquea recursos de varios servicios a la vez. **Outbox** usa una sola transacción local ACID en la base del servicio (guarda dato + evento en tabla `outbox`) y luego un proceso asíncrono lo publica a Kafka.' },
  { q: '¿Cuál es la diferencia con SOA?', a: 'SOA usaba servicios grandes, un bus central (ESB) con lógica y a menudo bases compartidas. Microservicios son más pequeños, cada uno con su base de datos, y la lógica vive en los servicios: "smart endpoints, dumb pipes".' },
  { q: '¿Cuándo NO usarían microservicios?', a: 'Con un equipo pequeño, un dominio que aún no se entiende bien o sin necesidad de escalar partes por separado. Ahí conviene un **monolito modular** y extraer servicios después.' },
  { q: 'Si ya existe Kubernetes, ¿para qué Spring Cloud?', a: 'Kubernetes ya da discovery (Services), configuración (ConfigMaps) y entrada (Ingress). Se usa eso y se deja de Spring Cloud lo que Kubernetes no da: **Feign**, **Resilience4j**, **Stream** y **Micrometer Tracing**.' },
  { q: '¿Qué pasa si se pierde un mensaje de Kafka?', a: 'Kafka es **persistente** y replica cada partición en varios brokers (ISR, `acks=all`). El consumidor lleva su **offset** y puede releer. Del lado del productor, el patrón **outbox** evita perder el evento si el servicio cae tras guardar en BD.' },
  { q: '¿Qué pasa si un consumidor procesa dos veces el mismo evento?', a: 'Puede ocurrir (entrega *at-least-once*). Por eso los consumidores deben ser **idempotentes**: guardar el `eventId` ya procesado y descartar repetidos.' },
  { q: '¿En qué orden se ejecutan Bulkhead, CircuitBreaker y Retry en Resilience4j?', a: 'Por defecto de afuera hacia adentro: `Retry ( CircuitBreaker ( RateLimiter ( TimeLimiter ( Bulkhead ( llamada ) ) ) ) )`. Si `Retry` va afuera, un reintento exitoso evita abrir el breaker; si va adentro, cada fallo cuenta hacia el umbral.' },
  { q: '¿REST o gRPC entre servicios?', a: 'REST/JSON es simple y fácil de depurar; gRPC/Protobuf es binario sobre HTTP/2, más rápido y genera stubs desde un `.proto` (como `rpcgen`). Hacia el navegador, REST; entre servicios internos con mucho tráfico, gRPC.' },
  { q: '¿Cómo se manejan la sesión y la autenticación?', a: 'Las réplicas son **stateless**: el Gateway valida un token **JWT** (OAuth2 Resource Server) y lo reenvía; internamente se complementa con **mTLS** entre servicios.' },
  { q: '¿Qué transparencias da esta arquitectura?', a: 'Ubicación y migración (Eureka), replicación (LoadBalancer), acceso (Feign y Gateway) y fallos (Resilience4j). No da transparencia de rendimiento gratis: cada salto de red suma latencia.' },
  { q: '¿Hystrix, Ribbon, Zuul y Sleuth siguen vigentes?', a: 'No. Fueron reemplazados por **Resilience4j**, **Spring Cloud LoadBalancer**, **Spring Cloud Gateway** y **Micrometer Tracing**. Eureka sí sigue.' },
];

export const cheatSheet = [
  ['`@EnableEurekaServer`', 'Convierte la app en el registro de servicios (`:8761`)'],
  ['`spring.application.name`', 'Nombre lógico con el que el servicio se registra en Eureka'],
  ['`eureka.client.service-url.defaultZone`', 'URL del registro (`http://registry:8761/eureka`)'],
  ['`spring.config.import: configserver:…`', 'Descargar la configuración del Config Server (`:8888`)'],
  ['`@RefreshScope` / `/actuator/busrefresh`', 'Recargar configuración sin reiniciar (local o por broadcast)'],
  ['`uri: lb://orders-service`', 'Ruta del Gateway resuelta por Eureka + LoadBalancer'],
  ['`@FeignClient(name = "…")`', 'Cliente REST declarativo (stub moderno)'],
  ['`@CircuitBreaker(name, fallbackMethod)`', 'Proteger una llamada con Resilience4j'],
  ['`@Bulkhead` / `@TimeLimiter` / `@Retry`', 'Aislar hilos, limitar espera y reintentar fallos transitorios'],
  ['`Consumer<Pedido>` + Stream', 'Consumir un tópico de Kafka desacoplado del broker'],
  ['`management.tracing.sampling.probability`', 'Porcentaje de peticiones trazadas hacia Zipkin (`:9411`)'],
  ['`/actuator/health/liveness` & `readiness`', 'Sondas de salud para saber si el servicio vive o recibe tráfico'],
];

export const replacements = [
  ['Hystrix', 'Resilience4j'],
  ['Ribbon', 'Spring Cloud LoadBalancer'],
  ['Zuul', 'Spring Cloud Gateway'],
  ['Sleuth', 'Micrometer Tracing'],
];
