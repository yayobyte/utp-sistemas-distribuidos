import type { Member, Slide, SlideLink, SlideMore } from './exposicion.data.d';
import { getClase, sectionSlug } from './clases';

export const exposicionInfo = {
  title: 'Microservicios y Spring Cloud',
  group: 'Grupo C',
  course: 'Sistemas Distribuidos · IS893',
};

export const members: Member[] = [
  { name: 'Cristian Gutiérrez' },
  { name: 'Juan Felipe Lozano' },
  { name: 'Abraham Kaleth Mahecha Corrales' },
];

const baseSlides: Slide[] = [
  // ── 0. Introducción ────────────────────────────────────────────
  {
    id: 'portada',
    section: 'Introducción',
    title: 'Microservicios y Spring Cloud',
    scene: 'orbit',
    content: { kind: 'title', subtitle: 'Cómo partir un sistema en servicios pequeños y hacer que funcionen como uno solo (Exposición 90–120 min)' },
    notes: 'Saludo y presentación del tema. Cada nodo que orbita es un servicio; el centro es el gateway. Hoy no solo veremos qué es cada pieza, sino cómo funciona por dentro, qué pasa cuando falla y cómo se conecta con todo el curso.',
  },
  {
    id: 'equipo',
    section: 'Introducción',
    title: 'Grupo C',
    scene: 'orbit',
    content: { kind: 'team' },
    notes: 'Cada integrante se presenta y anuncia su bloque (Bloque 1: Fundamentos y Curso; Bloque 2: Comunicación y Spring Cloud Core; Bloque 3: Resiliencia, Datos, Demo y Quiz).',
  },
  {
    id: 'agenda',
    section: 'Introducción',
    title: 'Agenda (90–120 min)',
    scene: 'orbit',
    content: {
      kind: 'cards',
      items: [
        { tag: '01 · 15 min', title: 'Del monolito a microservicios', text: 'El problema, Bounded Contexts (DDD) y SOA vs. microservicios.' },
        { tag: '02 · 15 min', title: 'Conexión con el curso y CAP', text: 'Arquitecturas, acoplamiento, escalamiento, transparencias y CAP/PACELC.' },
        { tag: '03 · 20 min', title: 'Comunicación síncrona y eventos', text: 'REST vs. gRPC, colas, tópicos, Kafka y Spring Cloud Stream.' },
        { tag: '04 · 30 min', title: 'Spring Cloud en profundidad', text: 'Config + Bus, Eureka (cachés y lease), Gateway (WebFlux) y OpenFeign + LoadBalancer.' },
        { tag: '05 · 20 min', title: 'Datos, Resiliencia y Seguridad', text: 'Saga, Outbox, Resilience4j completo, JWT/mTLS y Micrometer Tracing.' },
        { tag: '06 · 15 min', title: 'Recorrido, Cierre y Quiz', text: 'Simulación en 3D, cuándo NO usar microservicios, Kubernetes y Quiz.' },
      ],
    },
    notes: 'Recorrer la agenda. Recordar que los nodos en la escena 3D son interactivos: haremos clic en ellos durante la charla para inspeccionar su configuración y simular caídas en vivo.',
  },

  // ── 1. Del monolito a microservicios ───────────────────────────
  {
    id: 'monolito',
    section: 'Del monolito a microservicios',
    title: 'El monolito',
    scene: 'monolith',
    content: {
      kind: 'bullets',
      items: [
        'Toda la aplicación (usuarios, pedidos, pagos, inventario) en **un solo ejecutable** y una sola base de datos.',
        'Fácil de empezar: un despliegue, una transacción ACID, llamadas en memoria en nanosegundos.',
        'Al crecer: un cambio pequeño obliga a **desplegar todo**; una fuga de memoria en reportes tumba **pagos**.',
        'Solo escala **verticalmente** o copiando el bloque entero, aunque solo "pedidos" esté saturado.',
        'Un solo equipo, una sola tecnología: cuellos de botella en compilación, pruebas y merges.',
      ],
    },
    notes: 'El bloque grande es el monolito. Clic en el cubo en 3D para repasar sus atributos. Preguntar a la clase: ¿qué tipo de punto único de fallo es esto? (Clase 10: el monolito entero es un SPOF).',
  },
  {
    id: 'que-es',
    section: 'Del monolito a microservicios',
    title: '¿Qué es un microservicio?',
    scene: 'shatter',
    content: {
      kind: 'cards',
      items: [
        { title: 'Una capacidad de negocio', text: 'Pedidos, pagos, inventario: cada uno es un servicio pequeño con una sola responsabilidad.' },
        { title: 'Su propia base de datos', text: 'Nadie más toca sus tablas; se habla con él solo por su API o eventos.' },
        { title: 'Despliegue independiente', text: 'Se actualiza, escala o reinicia sin tocar a los demás.' },
        { title: 'Equipos autónomos', text: 'Cada equipo elige su lenguaje y su ritmo (ley de Conway).' },
      ],
    },
    notes: 'El monolito se rompe en cubos: cada cubo es un proceso independiente. Ahora el sistema SÍ es distribuido, con latencia de red, fallos parciales y las 8 falacias de la computación distribuida (clase 1).',
  },
  {
    id: 'bounded-contexts',
    section: 'Del monolito a microservicios',
    title: '¿Dónde cortar? Bounded Contexts (DDD)',
    scene: 'shatter',
    content: {
      kind: 'bullets',
      items: [
        'El error más común es partir por **capas técnicas** (un servicio de "controladores") o por **tablas** demasiado pequeñas (nanoservicios).',
        'Se parte por **Bounded Contexts** (Domain-Driven Design): límites donde un concepto tiene un significado único.',
        'Ejemplo: "Producto" en **Catálogo** (fotos, descripción) ≠ en **Inventario** (SKU, bodega) ≠ en **Pedidos** (precio congelado).',
        '**Database per Service**: si dos servicios comparten tablas, siguen acoplados en esquema y bloqueos.',
      ],
    },
    notes: 'Explicar por qué "base de datos compartida" es un antipatrón: si Pedidos hace JOIN con tablas de Inventario, Inventario ya no puede cambiar su esquema sin romper a Pedidos.',
  },
  {
    id: 'soa',
    section: 'Del monolito a microservicios',
    title: 'De SOA a microservicios',
    scene: 'shatter',
    content: {
      kind: 'compare',
      left: {
        title: 'SOA (años 2000)',
        items: ['Servicios grandes y compartidos', 'Bus central (**ESB**) con lógica de orquestación', 'SOAP/XML y contratos pesados', 'Base de datos compartida con frecuencia'],
      },
      right: {
        title: 'Microservicios',
        items: ['Servicios pequeños y autónomos', '"Smart endpoints, dumb pipes"', 'REST/JSON, gRPC, eventos ligeros', 'Una base de datos por servicio'],
      },
    },
    notes: 'En la clase 16 el profe mencionó que las colas de mensajes impulsaron SOA. Microservicios toma esa idea pero quita el bus central inteligente (ESB), que se volvía un cuello de botella organizacional y técnico.',
  },
  {
    id: 'monolito-modular',
    section: 'Del monolito a microservicios',
    title: 'Paso intermedio: el monolito modular',
    scene: 'monolith',
    content: {
      kind: 'bullets',
      items: [
        'Un solo ejecutable y despliegue, pero dividido por **módulos de dominio estrictos** con interfaces públicas claras.',
        'Sin latencia de red ni transacciones distribuidas mientras el dominio aún está madurando.',
        'Cuando un módulo necesita escalar distinto o un equipo crece, **se extrae** a un microservicio.',
        'Regla práctica: si no puedes construir un monolito bien modularizado, los microservicios se volverán un **monolito distribuido**.',
      ],
    },
    notes: 'Aclarar qué es un "monolito distribuido": servicios separados por red que deben desplegarse todos juntos porque están fuertemente acoplados. Es lo peor de ambos mundos.',
  },

  // ── 2. Conexión con el curso y CAP ─────────────────────────────
  {
    id: 'arquitecturas',
    section: 'Conexión con el curso',
    title: 'Las arquitecturas que ya vimos',
    scene: 'orbit',
    content: {
      kind: 'cards',
      items: [
        { tag: 'Clase 9', title: 'Cliente-servidor', text: 'Cada llamada REST/gRPC entre servicios es cliente-servidor: acoplamiento espacial y temporal.' },
        { tag: 'Clase 13', title: 'Editor-suscriptor', text: 'Los eventos ("PedidoCreado") se publican a un broker y los consume quien quiera.' },
        { tag: 'Clase 11', title: 'Proxy inverso', text: 'El API Gateway es un proxy inverso delante de todos los servicios.' },
        { tag: 'Clase 12', title: 'Binder', text: 'El registro de servicios (Eureka) es el binder: dice dónde vive cada servicio.' },
      ],
    },
    notes: 'Mensaje clave: microservicios no es una arquitectura aislada, es una COMBINACIÓN de las arquitecturas del curso. Hacer clic en Gateway o Eureka en la escena 3D para mostrarlo.',
  },
  {
    id: 'acoplamiento',
    section: 'Conexión con el curso',
    title: 'Acoplamiento espacial y temporal',
    scene: 'sync',
    content: {
      kind: 'compare',
      left: {
        title: 'Llamada directa (REST / gRPC)',
        items: ['Acoplamiento espacial **alto**: conozco el nombre/ruta', 'Acoplamiento temporal **alto**: el otro debe estar vivo', 'Respuesta inmediata', 'Una caída se propaga en cadena'],
      },
      right: {
        title: 'Evento por broker (Kafka)',
        items: ['Acoplamiento espacial **bajo**: no sé quién consume', 'Acoplamiento temporal **bajo**: el broker persiste', 'Consistencia **eventual**', 'Agregar consumidores no toca al emisor'],
      },
    },
    notes: 'Volver al cuadrante de acoplamiento de la clase 14. Regla práctica: comandos que necesitan respuesta para continuar → síncrono; hechos que ya pasaron → eventos.',
  },
  {
    id: 'escalar',
    section: 'Conexión con el curso',
    title: 'Escalar solo lo que se necesita',
    scene: 'scale',
    content: {
      kind: 'bullets',
      items: [
        '**Scale-out** por servicio: en Black Friday solo "pedidos" está saturado; se agregan réplicas solo de pedidos.',
        'Un **balanceador** reparte las peticiones entre las réplicas (Round Robin, menor carga).',
        'Las réplicas deben ser **sin estado (stateless)**: la sesión va a Redis o a un token JWT.',
        'Es la **replicación activa** de la clase 12 aplicada selectivamente a un solo servicio.',
      ],
    },
    notes: 'En la escena aparecen 3 réplicas de pedidos detrás del balanceador. Hacer clic en `Pedidos #2` o `Balanceador` en 3D para inspeccionarlos.',
  },
  {
    id: 'transparencias',
    section: 'Conexión con el curso',
    title: 'Transparencias en Spring Cloud',
    scene: 'scale',
    content: {
      kind: 'cards',
      items: [
        { title: 'Ubicación', text: 'El cliente llama `lb://orders-service`, nunca una IP fija (**Eureka**).' },
        { title: 'Replicación', text: 'No sabe cuántas réplicas hay detrás (**LoadBalancer**).' },
        { title: 'Migración', text: 'Una réplica cambia de máquina y se vuelve a registrar sola.' },
        { title: 'Fallos', text: 'Reintentos, timeouts y fallbacks ocultan caídas parciales (**Resilience4j**).' },
      ],
    },
    notes: 'Preguntar a la clase qué transparencia NO es gratis aquí: la de rendimiento (cada salto de red añade latencia y serialización).',
  },
  {
    id: 'cap-pacelc',
    section: 'Conexión con el curso',
    title: 'CAP y PACELC en microservicios',
    scene: 'discovery',
    content: {
      kind: 'compare',
      left: {
        title: 'Eureka: AP (Disponibilidad)',
        items: ['Si hay partición de red, prefiere seguir respondiendo con caché', 'Modo **self-preservation**: no borra instancias ante fallos masivos', 'Riesgo: anunciar una réplica recién caída (~90 s)'],
      },
      right: {
        title: 'Consul / etcd / ZooKeeper: CP',
        items: ['Consenso fuerte (**Raft** / Zab, Parcial 3)', 'Si pierde quórum, rechaza registros antes que servir datos viejos', 'Mayor consistencia, menor disponibilidad ante partición'],
      },
    },
    notes: 'Conectar directamente con Parcial 3 (Raft/Paxos y consistencia): Eureka elige AP porque en discovery es preferible intentar llamar y reintentar que bloquear todo el clúster.',
  },

  // ── 3. Comunicación ────────────────────────────────────────────
  {
    id: 'sincrona',
    section: 'Comunicación',
    title: 'Comunicación síncrona: REST vs. gRPC',
    scene: 'sync',
    content: {
      kind: 'compare',
      left: {
        title: 'REST + JSON',
        items: ['HTTP/1.1 o HTTP/2, legible por humanos', 'Texto: mayor tamaño y costo de marshalling (clase 15)', 'Modelo de madurez de Richardson (clase 17)', 'Ideal para bordes externos y navegadores'],
      },
      right: {
        title: 'gRPC + Protobuf',
        items: ['Heredero directo de **RPC** (clase 16)', 'Contrato `.proto` → `protoc` genera stubs (como `rpcgen`)', 'Binario sobre HTTP/2: multiplexación y menor latencia', 'Ideal para tráfico interno intenso'],
      },
    },
    notes: 'Conectar con la clase 16: el archivo `.proto` es el `.x` de RPC y `protoc` es `rpcgen`. Los stubs ocultan el socket igual que antes.',
  },
  {
    id: 'colas-topicos',
    section: 'Comunicación',
    title: 'Asíncrona: colas vs. tópicos',
    scene: 'queue',
    content: {
      kind: 'compare',
      left: {
        title: 'Cola (punto a punto)',
        items: ['Cada mensaje lo procesa **un** consumidor', 'Reparte trabajo entre réplicas (competing consumers)', 'RabbitMQ, SQS, JMS', 'Ej.: "procesar factura #881"'],
      },
      right: {
        title: 'Tópico (pub/sub)',
        items: ['Cada mensaje llega a **todos** los grupos suscritos', 'Inventario, notificaciones y analítica reaccionan a la vez', 'Kafka, SNS, Pulsar', 'Ej.: "pedido #881 creado"'],
      },
    },
    notes: 'Distinción cola vs. tópico de la clase 16. En la escena 3D, el cilindro es Kafka y los paquetes se abren hacia varios consumidores independientes.',
  },
  {
    id: 'kafka',
    section: 'Comunicación',
    title: 'Kafka por dentro: particiones y offsets',
    scene: 'queue',
    content: {
      kind: 'bullets',
      items: [
        'Log **persistente**, inmutable y dividido en **particiones** (permite paralelismo por clave, ej. `orderId`).',
        'Cada **Consumer Group** guarda su **offset**: puede rebobinar mensajes (event sourcing, reconstruir vistas).',
        'Mismo Consumer Group = **modo cola**; distintos Consumer Groups = **modo tópico**.',
        'Con **réplicas ISR (In-Sync Replicas)** y `acks=all`, tolera caída de brokers sin perder eventos.',
      ],
    },
    notes: 'Retomar frase de clase 16: "las colas solo manejan uno a uno; en Kafka sí puedo decir muévase tres mensajes atrás". Hacer clic en el nodo `Kafka` en 3D.',
  },
  {
    id: 'spring-stream',
    section: 'Comunicación',
    title: 'Spring Cloud Stream: abstracción de eventos',
    scene: 'queue',
    content: {
      kind: 'code',
      lang: 'java',
      code: `@Bean
public Consumer<OrderCreatedEvent> onOrderCreated() {
  return event -> inventoryService.reserve(event.orderId());
}

# application.yml
spring.cloud.stream.bindings.onOrderCreated-in-0:
  destination: orders.created
  group: inventory-service`,
      items: [
        'Se escriben funciones Java puras (`Supplier`, `Function`, `Consumer`) sin acoplarse a la API de Kafka.',
        'El **Binder** conecta con Kafka o RabbitMQ cambiando solo la dependencia.',
        'Manejo de errores integrado: reintentos automáticos y envío a **Dead Letter Queue (DLQ)**.',
      ],
    },
    notes: 'Mostrar que el código de negocio no importa `KafkaTemplate` ni librerías de RabbitMQ: el binder actúa como middleware de mensajería desacoplado.',
  },

  // ── 4. Spring Cloud en profundidad ─────────────────────────────
  {
    id: 'mapa',
    section: 'Spring Cloud',
    title: 'Ecosistema Spring Cloud (mapa general)',
    scene: 'system',
    content: {
      kind: 'cards',
      items: [
        { tag: 'Config :8888', title: 'Config Server + Bus', text: 'Configuración versionada en Git y recarga por broadcast.' },
        { tag: 'Discovery :8761', title: 'Eureka', text: 'Registro dinámico, heartbeats y lease de réplicas.' },
        { tag: 'Edge :8080', title: 'Gateway', text: 'Proxy inverso reactivo (WebFlux/Netty), JWT y rate limit.' },
        { tag: 'Clientes', title: 'OpenFeign + LoadBalancer', text: 'Stubs REST declarativos y balanceo client-side.' },
        { tag: 'Resiliencia', title: 'Resilience4j', text: 'Circuit breaker, retry, bulkhead y timeouts.' },
        { tag: 'Observabilidad :9411', title: 'Micrometer + Zipkin', text: 'Trazas distribuidas (`traceId`/`spanId`) y métricas.' },
      ],
    },
    notes: 'En esta escena tenemos el sistema completo en 3D. Pueden hacer clic en cualquier nodo del mapa 3D o en los botones de abajo para inspeccionarlo en vivo.',
  },
  {
    id: 'config',
    section: 'Spring Cloud',
    title: 'Config Server: configuración centralizada',
    scene: 'config',
    content: {
      kind: 'code',
      lang: 'yaml',
      code: `# orders-service-prod.yml (en repositorio Git)
spring:
  datasource:
    url: jdbc:postgresql://db-orders:5432/orders
    password: '{cipher}AQA8f9...' # cifrado simétrico/asimétrico
orders:
  max-items: 50

# en cada servicio
spring:
  config:
    import: "configserver:http://config:8888"`,
      items: [
        'Separa código de configuración (**12-Factor App**): un mismo JAR corre en `dev`, `qa` y `prod`.',
        'Historial completo en **Git**: quién cambió qué parámetro y rollback inmediato.',
        'Soporta secretos cifrados con `{cipher}` para no guardar contraseñas en texto plano.',
      ],
    },
    notes: 'Clic en `Config Server` en 3D. Explicar qué pasa si Config Server cae al arrancar un servicio (`fail-fast`) frente a uno que ya está corriendo.',
  },
  {
    id: 'config-bus',
    section: 'Spring Cloud',
    title: 'Recarga en caliente: @RefreshScope y Bus',
    scene: 'config',
    content: {
      kind: 'bullets',
      items: [
        'Cambiar un valor en Git no actualiza los servicios ya encendidos por sí solo.',
        '`@RefreshScope` reconstruye los beans afectados al recibir `POST /actuator/refresh`.',
        'Con 20 réplicas no vamos una por una: **Spring Cloud Bus** usa Kafka/RabbitMQ para enviar un **broadcast** (`/actuator/busrefresh`).',
        'Es exactamente la **comunicación a grupo** de la clase 16 aplicada a administración.',
      ],
    },
    notes: 'Pueden simular una caída de `Config Server` en el inspector 3D para discutir por qué los servicios ya encendidos no mueren.',
  },
  {
    id: 'eureka',
    section: 'Spring Cloud',
    title: 'Eureka: el binder de los microservicios',
    scene: 'discovery',
    content: {
      kind: 'code',
      lang: 'java',
      code: `@SpringBootApplication
@EnableEurekaServer
public class RegistryApp { }

# en cada servicio (application.yml)
spring.application.name: orders-service
eureka.client.service-url.defaultZone: http://registry:8761/eureka`,
      items: [
        'Al arrancar, cada servicio **se registra** con su nombre lógico e IP:puerto (como portmapper en RPC).',
        'Envía **heartbeats cada 30 s**; si no renueva en **90 s**, expira el **lease** y Eureka lo expulsa.',
        'Los clientes consultan "¿dónde vive `orders-service`?" y guardan la respuesta en caché.',
      ],
    },
    notes: 'Los pulsos verdes en 3D representan los heartbeats. Clic en `Eureka` en 3D para revisar su puerto (8761) y configuración.',
  },
  {
    id: 'eureka-internals',
    section: 'Spring Cloud',
    title: 'Eureka por dentro: cachés y Self-Preservation',
    scene: 'discovery',
    content: {
      kind: 'bullets',
      items: [
        'Eureka mantiene **3 niveles de caché**: Registro principal → `ReadWriteCacheMap` → `ReadOnlyCacheMap` (refresco cada 30 s).',
        'Los clientes además cachean su copia local cada 30 s: una réplica nueva o caída puede tardar hasta **~90–120 s** en propagarse.',
        '**Self-Preservation**: si se pierden >15 % de heartbeats de golpe (ej. partición de red), Eureka **deja de expulsar** instancias.',
        'En producción nunca hay 1 Eureka: se despliegan **pares replicados** (`peer-to-peer` entre registros).',
      ],
    },
    notes: 'Dato clave para responder preguntas difíciles del profesor: ¿por qué si apago un servicio, otro todavía intenta llamarlo durante unos segundos? Por los 3 niveles de caché + caché del cliente.',
  },
  {
    id: 'gateway',
    section: 'Spring Cloud',
    title: 'Spring Cloud Gateway: puerta de entrada',
    scene: 'gateway',
    content: {
      kind: 'code',
      lang: 'yaml',
      code: `spring:
  cloud:
    gateway:
      routes:
        - id: orders
          uri: lb://orders-service
          predicates:
            - Path=/api/orders/**
          filters:
            - StripPrefix=1`,
      items: [
        'Una sola URL pública: oculta la topología interna (**proxy inverso**, clase 11).',
        '`lb://` integra directamente con Eureka y `LoadBalancer`.',
        'Centraliza preocupaciones transversales: CORS, logs, autenticación y límite de tráfico.',
      ],
    },
    notes: 'Clic en `API Gateway` en 3D. Señalar cómo los paquetes llegan del cliente al gateway y se abren en abanico hacia los servicios.',
  },
  {
    id: 'gateway-internals',
    section: 'Spring Cloud',
    title: 'Gateway por dentro: WebFlux y Filtros',
    scene: 'gateway',
    content: {
      kind: 'bullets',
      items: [
        'No usa Tomcat (hilo por petición), sino **Spring WebFlux + Netty**: arquitectura reactiva no bloqueante para alta concurrencia.',
        'Flujo interno: **Handler Mapping** evalúa **Predicates** (`Path`, `Method`, `Header`) → cadena de **Filters** (pre y post).',
        '`GatewayFilter` (por ruta, ej. `RequestRateLimiter` con Redis Token Bucket) vs. `GlobalFilter` (todas las rutas, ej. validar JWT).',
        'Como es un punto único de entrada, se escala horizontalmente detrás de un balanceador L4/L7.',
      ],
    },
    notes: 'Aclarar por qué Gateway no debe tener lógica de negocio (solo enrutamiento y políticas transversales): si metemos lógica ahí, volvemos al ESB de SOA.',
  },
  {
    id: 'feign',
    section: 'Spring Cloud',
    title: 'OpenFeign + LoadBalancer: stubs modernos',
    scene: 'sync',
    content: {
      kind: 'code',
      lang: 'java',
      code: `@FeignClient(
  name = "payments-service",
  fallbackFactory = PaymentsFallbackFactory.class
)
public interface PaymentsClient {
  @PostMapping("/payments")
  PaymentResponse pay(@RequestBody PaymentRequest req);
}`,
      items: [
        'Se declara una **interfaz** y Spring genera un proxy dinámico: es el **stub de RPC** (clase 16).',
        '**Spring Cloud LoadBalancer** (reemplazo de Ribbon) elige la réplica con Round Robin o Random.',
        'Personalizable con `ErrorDecoder` (traducir 4xx/5xx), `Retryer` y timeouts estrictos.',
      ],
    },
    notes: 'Clic en el chip `OpenFeign` o `LoadBalancer` abajo a la derecha. Recalcar el peligro: parece una llamada local en Java, pero cruza la red y puede fallar o tardar.',
  },

  // ── 5. Datos, Resiliencia y Seguridad ──────────────────────────
  {
    id: 'saga',
    section: 'Datos y Resiliencia',
    title: 'Transacciones distribuidas: patrón Saga',
    scene: 'queue',
    content: {
      kind: 'compare',
      left: {
        title: 'Coreografía (por eventos)',
        items: ['Pedidos publica `PedidoCreado` → Inventario reserva → Pagos cobra', 'Sin coordinador central, bajo acoplamiento', 'Si falla Pagos, emite `PagoFallido` y cada uno compensa', 'Difícil rastrear flujos muy largos'],
      },
      right: {
        title: 'Orquestación (coordinador)',
        items: ['Un orquestador indica cada paso y su compensación', 'Flujo explícito y fácil de depurar', 'El orquestador concentra acoplamiento de control', 'Ideal en flujos complejos (ej. viajes/banca)'],
      },
    },
    notes: 'En microservicios NO se usa 2PC (Two-Phase Commit) por bloqueo y baja disponibilidad. Cada paso es una transacción local ACID y si algo falla se ejecutan compensaciones en orden inverso.',
  },
  {
    id: 'outbox-idempotencia',
    section: 'Datos y Resiliencia',
    title: 'Outbox e Idempotencia: no perder ni duplicar',
    scene: 'queue',
    content: {
      kind: 'bullets',
      items: [
        '**Problema del doble guardado**: ¿qué pasa si Pedidos guarda en Postgres y cae justo antes de publicar en Kafka?',
        '**Patrón Outbox**: guardar el pedido y el evento en una tabla `outbox` dentro de la **misma transacción ACID**; un worker (o Debezium CDC) lo publica a Kafka.',
        '**Entrega at-least-once**: Kafka puede entregar un mensaje dos veces tras un reintento.',
        '**Idempotencia**: cada consumidor guarda el `eventId` procesado (o usa `idempotencyKey` en Pagos) para que repetir no duplique efectos.',
      ],
    },
    notes: 'Dos conceptos de ingeniería real que suelen preguntar en exposiciones de nivel profesional: Outbox (atomicidad DB + Broker) e Idempotencia (seguridad ante reintentos).',
  },
  {
    id: 'breaker',
    section: 'Datos y Resiliencia',
    title: 'Circuit Breaker con Resilience4j',
    scene: 'breaker',
    content: {
      kind: 'code',
      lang: 'java',
      code: `@CircuitBreaker(name = "payments", fallbackMethod = "payLater")
public PaymentResponse pay(PaymentRequest req) {
  return paymentsClient.pay(req);
}

PaymentResponse payLater(PaymentRequest req, Throwable t) {
  return PaymentResponse.pending(); // degradación controlada
}`,
      items: [
        '**Cerrado**: mide tasa de fallo en ventana deslizante. Si supera el umbral (ej. 50 %), pasa a **abierto**.',
        '**Abierto**: corta llamadas al instante y ejecuta `fallback`, evitando la **falla en cascada**.',
        '**Semiabierto**: tras `waitDurationInOpenState`, deja pasar N pruebas para ver si Pagos revivió.',
      ],
    },
    notes: 'En la escena 3D `Pagos` está rojo y el enlace cortado. Hagan clic en `Pagos` o en el chip `Resilience4j` para ver los parámetros reales de configuración.',
  },
  {
    id: 'resilience-stack',
    section: 'Datos y Resiliencia',
    title: 'Más allá del Breaker: Bulkhead, Retry y Timeout',
    scene: 'breaker',
    content: {
      kind: 'cards',
      items: [
        { tag: '1 · Bulkhead', title: 'Mamparo de aislamiento', text: 'Limita hilos/concurrencia hacia Pagos para que no agote los hilos de todo Pedidos.' },
        { tag: '2 · TimeLimiter', title: 'Timeout estricto', text: 'Nunca esperar infinito (clase 15): si tarda >2 s, aborta y libera recursos.' },
        { tag: '3 · RateLimiter', title: 'Control de tasa', text: 'Protege servicios propios o de terceros contra picos de peticiones.' },
        { tag: '4 · Retry', title: 'Reintento con backoff', text: 'Reintenta fallos transitorios con espera exponencial + jitter (solo si es idempotente).' },
      ],
    },
    notes: 'Explicar el orden de decoradores en Resilience4j: `Retry` suele envolver al `CircuitBreaker` o ir dentro según si queremos contar cada intento. Sin `TimeLimiter`, un servicio lento sigue bloqueando hilos.',
  },
  {
    id: 'seguridad',
    section: 'Datos y Resiliencia',
    title: 'Seguridad distribuida: JWT y mTLS',
    scene: 'gateway',
    content: {
      kind: 'bullets',
      items: [
        '**En el borde (Gateway)**: actúa como OAuth2 Resource Server; valida firma y expiración del token **JWT** sin consultar una tabla de sesiones.',
        '**Propagación de identidad**: reenvía el JWT (o cabeceras firmadas) hacia `orders-service` y `payments-service`.',
        '**Entre servicios internos**: **mTLS** (TLS mutuo) autentica que quien llama realmente es `orders-service` y cifra el tráfico interno.',
        'Principio de menor privilegio: ningún microservicio expone sus puertos directamente a Internet.',
      ],
    },
    notes: 'Conectar con la arquitectura stateless (clase 12): el JWT permite que cualquier réplica valide la sesión localmente.',
  },
  {
    id: 'tracing',
    section: 'Datos y Resiliencia',
    title: 'Observabilidad: Tracing, Métricas y Health',
    scene: 'tracing',
    content: {
      kind: 'bullets',
      items: [
        'Una compra cruza 5 servicios: los logs aislados por máquina no bastan para encontrar cuellos de botella.',
        '**Micrometer Tracing** (reemplazo de Sleuth) propaga `traceId` y `spanId` (estándar W3C `traceparent`) por HTTP y Kafka.',
        '**Zipkin** o Grafana Tempo dibujan la línea de tiempo causal (como relojes lógicos / *happens-before*).',
        '**Prometheus + Grafana** recolectan métricas (`/actuator/prometheus`) y sondas `/actuator/health/liveness` y `readiness`.',
      ],
    },
    notes: 'El camino dorado en 3D representa un trace completo. Clic en `Tracing / Zipkin` para ver el snippet de configuración.',
  },

  // ── 6. Recorrido, Cierre y Quiz ────────────────────────────────
  {
    id: 'recorrido',
    section: 'Recorrido y Cierre',
    title: 'Recorrido completo de una compra',
    scene: 'system',
    content: {
      kind: 'cards',
      items: [
        { tag: '1 · Gateway', title: 'Entrada y JWT', text: 'Valida token, aplica rate limit y resuelve `lb://orders-service`.' },
        { tag: '2 · Eureka + LB', title: 'Discovery', text: 'Devuelve las réplicas vivas de Pedidos y elige una por Round Robin.' },
        { tag: '3 · Feign + Breaker', title: 'Pedidos → Pagos', text: 'Llamada síncrona con timeout, bulkhead y fallback.' },
        { tag: '4 · Outbox + Kafka', title: 'Evento seguro', text: 'Guarda pedido + evento en DB y publica `PedidoCreado`.' },
        { tag: '5 · Consumidores', title: 'Consistencia eventual', text: 'Inventario, Notificaciones y Analítica procesan con idempotencia.' },
      ],
    },
    notes: 'DEMO EN VIVO EN 3D: ir haciendo clic en cada nodo de la escena `system` mientras se narra el flujo. Luego pulsar "Simular caída en 3D" sobre `Pagos` para mostrar el corte en vivo.',
  },
  {
    id: 'cuando-no',
    section: 'Recorrido y Cierre',
    title: '¿Cuándo NO usar microservicios?',
    scene: 'monolith',
    content: {
      kind: 'compare',
      left: {
        title: 'Costos reales',
        items: ['Latencia de red y serialización en cada salto', 'Consistencia eventual y sagas en vez de ACID simple', 'Complejidad operativa: CI/CD, registro, gateway, broker, tracing', 'Depurar fallos distribuidos es más difícil'],
      },
      right: {
        title: 'Mejor un monolito si…',
        items: ['El equipo es pequeño (< 8–10 devs)', 'El dominio aún está cambiando rápido', 'No hay partes con escalado radicalmente distinto', 'Opción recomendada al inicio: **monolito modular**'],
      },
    },
    notes: 'Cerrar con criterio de ingeniero: es una decisión de arquitectura con trade-offs, no una moda. "Si hay plata y equipo, sí" (clase 14), pero justificando el costo operativo.',
  },
  {
    id: 'kubernetes',
    section: 'Recorrido y Cierre',
    title: 'Hacia dónde sigue: Contenedores y Kubernetes',
    scene: 'scale',
    content: {
      kind: 'bullets',
      items: [
        'Cada microservicio se empaqueta en un **contenedor** (Docker) con su runtime.',
        '**Kubernetes** asume parte de Spring Cloud: Services/CoreDNS (discovery), ConfigMaps/Secrets (configuración) e Ingress (gateway).',
        'Patrón actual: Spring Boot sobre Kubernetes + **OpenFeign**, **Resilience4j**, **Stream** y **Micrometer** en la app.',
        'El **Grupo E** profundiza en contenedores y orquestación con Kubernetes.',
      ],
    },
    notes: 'Puente hacia el Grupo E. Recalcar que aunque cambie la herramienta (Eureka → K8s Service), el concepto de binder/discovery y proxy inverso sigue siendo el mismo.',
  },
  {
    id: 'quiz',
    section: 'Recorrido y Cierre',
    title: 'Quiz interactivo para la clase (30 %)',
    scene: 'orbit',
    content: {
      kind: 'quiz',
      items: [
        { q: '1. ¿Qué concepto de RPC (clase 16) cumple Eureka?', a: 'El binder o portmapper: registro del servicio al arrancar, consulta del cliente y renovación mediante lease.' },
        { q: '2. ¿Por qué Eureka elige AP en el teorema CAP (self-preservation)?', a: 'Prefiere seguir entregando la lista cacheada ante una partición de red antes que borrar instancias vivas.' },
        { q: '3. "Pedido creado" debe llegar a inventario, correo y analítica. ¿Cola o tópico?', a: 'Tópico (editor-suscriptor): cada grupo de consumidores recibe su propia copia del evento con su offset.' },
        { q: '4. ¿Qué transparencia aporta el API Gateway junto con lb://?', a: 'Transparencia de ubicación y de replicación: el cliente solo conoce una puerta de entrada.' },
        { q: '5. Pagos está caído. ¿Qué evita que Pedidos agote sus hilos y caiga también?', a: 'El Circuit Breaker (Resilience4j) junto con TimeLimiter y Bulkhead: corta llamadas y responde con fallback.' },
        { q: '6. ¿Cómo se garantiza que guardar en BD y publicar en Kafka sea atómico?', a: 'Con el patrón Outbox: guardar el evento en la misma transacción local ACID y publicarlo luego.' },
        { q: '7. Si Kafka entrega un evento dos veces, ¿cómo evitamos descontar doble stock?', a: 'Haciendo el consumidor idempotente (registrando el eventId ya procesado).' },
        { q: '8. ¿Qué reemplazó a Hystrix, Ribbon, Zuul y Sleuth en Spring Cloud actual?', a: 'Resilience4j, Spring Cloud LoadBalancer, Spring Cloud Gateway y Micrometer Tracing.' },
      ],
    },
    notes: 'Evaluación del 30 % de la exposición. Hacer las preguntas en voz alta, dar oportunidad de respuesta y revelar cada tarjeta con clic.',
  },
  {
    id: 'gracias',
    section: 'Recorrido y Cierre',
    title: 'Gracias',
    scene: 'system',
    content: { kind: 'title', subtitle: '¿Preguntas o simulaciones en el modelo 3D?' },
    notes: 'Dejar la escena `system` girando de fondo. Si hacen preguntas sobre cualquier pieza, hacer clic directamente en ese nodo 3D para mostrar su inspector.',
  },
];

// ── Ampliar: links shown under the speaker notes ─────────────────
const doc = {
  fowler: { label: 'Microservices (Martin Fowler)', href: 'https://martinfowler.com/articles/microservices.html' },
  pattern: { label: 'Patrón Microservice Architecture', href: 'https://microservices.io/patterns/microservices.html' },
  dbPerService: { label: 'Patrón Database per service', href: 'https://microservices.io/patterns/data/database-per-service.html' },
  saga: { label: 'Patrón Saga', href: 'https://microservices.io/patterns/data/saga.html' },
  outbox: { label: 'Transactional Outbox', href: 'https://microservices.io/patterns/data/transactional-outbox.html' },
  springCloud: { label: 'Spring Cloud (proyecto)', href: 'https://spring.io/projects/spring-cloud' },
  config: { label: 'Spring Cloud Config', href: 'https://docs.spring.io/spring-cloud-config/reference/' },
  bus: { label: 'Spring Cloud Bus', href: 'https://docs.spring.io/spring-cloud-bus/reference/' },
  eureka: { label: 'Spring Cloud Netflix (Eureka)', href: 'https://docs.spring.io/spring-cloud-netflix/reference/' },
  gateway: { label: 'Spring Cloud Gateway', href: 'https://docs.spring.io/spring-cloud-gateway/reference/' },
  feign: { label: 'Spring Cloud OpenFeign', href: 'https://docs.spring.io/spring-cloud-openfeign/reference/' },
  loadBalancer: { label: 'Spring Cloud LoadBalancer', href: 'https://docs.spring.io/spring-cloud-commons/reference/spring-cloud-commons/loadbalancer.html' },
  scBreaker: { label: 'Spring Cloud Circuit Breaker', href: 'https://docs.spring.io/spring-cloud-circuitbreaker/reference/' },
  r4j: { label: 'Resilience4j CircuitBreaker', href: 'https://resilience4j.readme.io/docs/circuitbreaker' },
  stream: { label: 'Spring Cloud Stream', href: 'https://docs.spring.io/spring-cloud-stream/reference/' },
  kafka: { label: 'Documentación de Apache Kafka', href: 'https://kafka.apache.org/documentation/' },
  grpc: { label: 'Introducción a gRPC', href: 'https://grpc.io/docs/what-is-grpc/introduction/' },
  tracing: { label: 'Micrometer Tracing', href: 'https://docs.micrometer.io/tracing/reference/' },
  zipkin: { label: 'Zipkin', href: 'https://zipkin.io/' },
  k8sService: { label: 'Kubernetes Service', href: 'https://kubernetes.io/docs/concepts/services-networking/service/' },
  k8sConfig: { label: 'Kubernetes ConfigMap', href: 'https://kubernetes.io/docs/concepts/configuration/configmap/' },
} satisfies Record<string, SlideLink>;

const g = (anchor: string, label: string) => ({ anchor, label });

/** Link to a section of a class page; fails loudly if the heading is renamed. */
const clase = (n: number, heading: string): SlideLink => {
  if (!getClase(n)?.sections.some((s) => s.heading === heading)) throw new Error(`Clase ${n} sin sección "${heading}"`);
  return { label: `Clase ${n} · ${heading}`, href: `/clases/${n}#${sectionSlug(heading)}` };
};

const guiaArq = (anchor: string, label: string): SlideLink => ({ label: `Guía Arquitecturas · ${label}`, href: `/guia/arquitecturas#${anchor}` });
const guiaCom = (anchor: string, label: string): SlideLink => ({ label: `Guía Comunicación · ${label}`, href: `/guia/comunicacion#${anchor}` });
const guiaAlm = (anchor: string, label: string): SlideLink => ({ label: `Guía Archivos y nombres · ${label}`, href: `/guia/archivos#${anchor}` });

const curso: Record<string, SlideLink[]> = {
  monolito: [clase(14, 'Diagrama y puntos críticos de fallo'), guiaArq('escalar', 'Escalabilidad y disponibilidad')],
  'que-es': [clase(1, 'Características'), clase(1, 'Las 8 falacias')],
  'bounded-contexts': [clase(7, 'Acoplamiento')],
  soa: [clase(16, 'Colas de mensajes')],
  'monolito-modular': [clase(14, 'Matriz de decisiones arquitectónicas')],
  arquitecturas: [clase(7, 'Las 4 arquitecturas del curso'), guiaArq('arquitecturas', 'Arquitecturas / patrones')],
  acoplamiento: [clase(7, 'Acoplamiento'), clase(14, 'Matriz de decisiones arquitectónicas'), guiaArq('acoplamiento', 'Acoplamiento')],
  escalar: [clase(9, 'Scale-up vs. scale-out'), clase(10, 'Activa vs. pasiva'), guiaArq('escalar', 'Escalabilidad y disponibilidad')],
  transparencias: [clase(6, '1. Transparencia'), guiaArq('transparencia', 'Transparencias')],
  'cap-pacelc': [clase(12, 'Leases'), clase(10, 'Activa vs. pasiva')],
  sincrona: [clase(15, 'Bloqueante o no bloqueante'), clase(16, 'IDL y rpcgen'), guiaCom('middleware', 'Middleware: RPC, RMI, CORBA')],
  'colas-topicos': [clase(16, 'Colas de mensajes'), clase(16, 'Comunicación a grupo'), guiaCom('mensajeria', 'Modelos de mensajería')],
  kafka: [clase(16, 'Colas de mensajes'), guiaCom('mensajeria', 'Modelos de mensajería')],
  'spring-stream': [clase(16, 'Colas de mensajes'), guiaCom('mensajeria', 'Modelos de mensajería')],
  mapa: [clase(12, 'Aspecto 3: el binder'), clase(9, 'Proxy')],
  config: [clase(12, 'Aspecto 4: con estado vs. sin estado')],
  'config-bus': [clase(16, 'Comunicación a grupo')],
  eureka: [clase(12, 'Aspecto 3: el binder'), clase(12, 'Leases'), clase(19, 'Servicio de nombres: las páginas blancas'), guiaAlm('nombres', 'Servicio de nombres')],
  'eureka-internals': [clase(12, 'Leases'), clase(19, 'Servicio de nombres: las páginas blancas')],
  gateway: [clase(9, 'Proxy'), clase(10, 'Hot, warm y cold standby')],
  'gateway-internals': [clase(9, 'Proxy')],
  feign: [clase(16, 'RPC: llamada a procedimientos remotos'), clase(17, 'REST y el modelo de madurez de Richardson'), guiaCom('servicios-web', 'Servicios web')],
  saga: [clase(16, 'Colas de mensajes')],
  'outbox-idempotencia': [clase(17, 'REST y el modelo de madurez de Richardson')],
  breaker: [clase(6, '4. Carácter abierto y 5. Fiabilidad'), clase(15, 'Bloqueante o no bloqueante')],
  'resilience-stack': [clase(6, '4. Carácter abierto y 5. Fiabilidad'), clase(15, 'Bloqueante o no bloqueante')],
  seguridad: [clase(12, 'Aspecto 4: con estado vs. sin estado'), clase(9, 'Proxy')],
  tracing: [clase(6, '1. Transparencia')],
  recorrido: [clase(16, 'Colas de mensajes'), clase(17, 'REST y el modelo de madurez de Richardson')],
  'cuando-no': [clase(14, 'Matriz de decisiones arquitectónicas'), clase(1, 'Ventajas y desventajas')],
  kubernetes: [clase(19, 'Servicio de nombres: las páginas blancas'), clase(12, 'Aspecto 3: el binder')],
};

const slideMore: Record<string, SlideMore> = {
  agenda: { guia: g('mapa-diapositivas', 'Mapa diapositiva → guía') },
  monolito: { guia: g('trade-offs', 'Monolito vs. microservicios'), docs: [doc.fowler] },
  'que-es': { guia: g('glosario', 'Glosario rápido'), docs: [doc.fowler, doc.pattern, doc.dbPerService] },
  'bounded-contexts': { guia: g('glosario', 'Bounded context y DB por servicio'), docs: [doc.dbPerService] },
  soa: { guia: g('glosario', 'Glosario rápido'), docs: [doc.pattern] },
  'monolito-modular': { guia: g('trade-offs', 'Trade-offs criterio por criterio'), docs: [doc.fowler] },
  arquitecturas: { guia: g('tabla-puente', 'Tabla puente curso ↔ Spring Cloud'), docs: [doc.pattern] },
  acoplamiento: { guia: g('decision', '¿Síncrono o asíncrono?'), docs: [doc.fowler] },
  escalar: { guia: g('tabla-puente', 'Tabla puente curso ↔ Spring Cloud'), docs: [doc.loadBalancer] },
  transparencias: { guia: g('tabla-puente', 'Tabla puente: transparencias'), docs: [doc.eureka, doc.loadBalancer, doc.r4j] },
  'cap-pacelc': { guia: g('cap', 'CAP / PACELC en Spring Cloud'), docs: [doc.eureka] },
  sincrona: { guia: g('decision', '¿Síncrono o asíncrono?'), docs: [doc.feign, doc.grpc] },
  'colas-topicos': { guia: g('decision', 'Cola vs. tópico'), docs: [doc.kafka, doc.stream] },
  kafka: { guia: g('decision', 'Cola vs. tópico'), docs: [doc.kafka, doc.stream] },
  'spring-stream': { guia: g('mapa-spring', 'Spring Cloud Stream en el mapa'), docs: [doc.stream, doc.kafka] },
  mapa: { guia: g('mapa-spring', 'Mapa interactivo de Spring Cloud'), docs: [doc.springCloud] },
  config: { guia: g('mapa-spring', 'Config Server en el mapa'), docs: [doc.config] },
  'config-bus': { guia: g('mapa-spring', 'Config + Bus'), docs: [doc.config, doc.bus] },
  eureka: { guia: g('lease', 'Línea de tiempo del lease'), docs: [doc.eureka] },
  'eureka-internals': { guia: g('lease', 'Lease, cachés y self-preservation'), docs: [doc.eureka] },
  gateway: { guia: g('mapa-spring', 'Gateway en el mapa'), docs: [doc.gateway] },
  'gateway-internals': { guia: g('seguridad', 'Gateway, filtros y seguridad JWT'), docs: [doc.gateway] },
  feign: { guia: g('decision', '¿Síncrono o asíncrono?'), docs: [doc.feign, doc.loadBalancer] },
  saga: { guia: g('saga', 'Saga y compensaciones'), docs: [doc.saga] },
  'outbox-idempotencia': { guia: g('saga', 'Outbox e Idempotencia'), docs: [doc.outbox] },
  breaker: { guia: g('breaker', 'Simulador del circuit breaker'), docs: [doc.r4j, doc.scBreaker] },
  'resilience-stack': { guia: g('resiliencia', 'Orden de decoradores Resilience4j'), docs: [doc.r4j] },
  seguridad: { guia: g('seguridad', 'Seguridad JWT y mTLS'), docs: [doc.gateway] },
  tracing: { guia: g('recorrido', 'Recorrido de una compra'), docs: [doc.tracing, doc.zipkin] },
  recorrido: { guia: g('demo', 'Guion de demo y recorrido'), docs: [doc.saga] },
  'cuando-no': { guia: g('trade-offs', 'Trade-offs criterio por criterio'), docs: [doc.fowler] },
  kubernetes: { guia: g('preguntas', 'Preguntas probables'), docs: [doc.k8sService, doc.k8sConfig] },
  quiz: { guia: g('preguntas', 'Preguntas probables') },
  gracias: { guia: g('demo', 'Checklist de demo y contingencia'), docs: [doc.springCloud] },
};

export const slides: Slide[] = baseSlides.map((s) => {
  const more = slideMore[s.id];
  return more ? { ...s, more: { ...more, curso: curso[s.id] } } : s;
});
