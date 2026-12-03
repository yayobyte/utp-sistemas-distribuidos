import type { NodeId } from '../components/exposicion/MicroservicesStage.d';

export type ServiceInfoId =
  | NodeId
  | 'feign'
  | 'breaker'
  | 'tracing';

export type ComponentId = 'gateway' | 'eureka' | 'config' | 'feign' | 'breaker' | 'stream' | 'tracing';

export interface ServiceDetail {
  id: ServiceInfoId;
  name: string;
  shortName: string;
  category: 'Spring Cloud' | 'Microservicio' | 'Mensajería' | 'Concepto';
  port?: string;
  dep?: string;
  what: string;
  solves: string;
  internals: string[];
  failureMode: string;
  course: string;
  canSimulateFailure?: boolean;
  code?: { lang: string; snippet: string };
}

export const serviceDetails: Record<ServiceInfoId, ServiceDetail> = {
  gateway: {
    id: 'gateway',
    name: 'Spring Cloud Gateway',
    shortName: 'Gateway',
    category: 'Spring Cloud',
    port: '8080',
    dep: 'spring-cloud-starter-gateway',
    what: 'Única puerta de entrada al sistema. Recibe peticiones HTTP externas y las enruta al microservicio correcto usando `lb://nombre` resuelto por Eureka.',
    solves: 'Evita que el cliente conozca 20 direcciones IP/puertos distintos y centraliza seguridad, CORS y rate limiting.',
    internals: [
      'Corre sobre **Spring WebFlux + Project Reactor + Netty** (E/S no bloqueante basada en eventos, no Tomcat por defecto).',
      'Pipeline en 3 pasos: **Route** (destino) → **Predicate** (condición: Path, Method, Header) → **Filter** (transformación pre/post).',
      'Distingue entre `GatewayFilter` (por ruta, ej. `StripPrefix=1`, `RequestRateLimiter`) y `GlobalFilter` (todas las rutas, ej. validación JWT y trazas).',
    ],
    failureMode: 'Es un punto central (SPOF potencial). Si cae, nadie entra desde afuera. Se mitiga corriendo múltiples réplicas stateless detrás de un balanceador L4/L7 o Kubernetes Ingress.',
    course: '**Proxy inverso** (clase 11), transparencia de **ubicación** y **replicación**.',
    canSimulateFailure: true,
    code: {
      lang: 'yaml',
      snippet: `spring:
  cloud:
    gateway:
      routes:
        - id: orders
          uri: lb://orders-service
          predicates:
            - Path=/api/orders/**
          filters:
            - StripPrefix=1
            - name: RequestRateLimiter
              args:
                redis-rate-limiter.replenishRate: 20
                redis-rate-limiter.burstCapacity: 40`,
    },
  },
  registry: {
    id: 'registry',
    name: 'Eureka (Service Discovery)',
    shortName: 'Eureka',
    category: 'Spring Cloud',
    port: '8761',
    dep: 'spring-cloud-starter-netflix-eureka-server / -client',
    what: 'Registro dinámico de servicios. Cada instancia se registra al arrancar con su nombre e IP:puerto y renueva un **lease** con heartbeats periódicos.',
    solves: 'Las réplicas escalan, cambian de IP o fallan dinámicamente: nadie puede quemar IPs en un archivo.',
    internals: [
      'Mantiene **3 niveles de caché**: Registro principal → `ReadWriteCacheMap` → `ReadOnlyCacheMap` (se actualiza cada ~30 s por defecto).',
      'Cada cliente envía un **heartbeat cada 30 s**; si no renueva en **90 s**, Eureka expira el lease y lo saca.',
      'Modo **Self-Preservation**: si más del 15 % de los heartbeats fallan de golpe (ej. partición de red), deja de expulsar instancias para no borrar servicios vivos (prioriza **AP** en CAP).',
    ],
    failureMode: 'Si Eureka cae temporalmente, los clientes siguen operando usando su **caché local** del registro. En producción se despliegan 2+ pares de Eureka replicados entre sí.',
    course: '**Binder** global (RMI Registry / portmapper, clases 12 y 16) + **lease**.',
    canSimulateFailure: true,
    code: {
      lang: 'yaml',
      snippet: `eureka:
  instance:
    lease-renewal-interval-in-seconds: 30
    lease-expiration-duration-in-seconds: 90
  server:
    enable-self-preservation: true
  client:
    service-url:
      defaultZone: http://eureka-1:8761/eureka,http://eureka-2:8761/eureka`,
    },
  },
  config: {
    id: 'config',
    name: 'Spring Cloud Config',
    shortName: 'Config Server',
    category: 'Spring Cloud',
    port: '8888',
    dep: 'spring-cloud-config-server / spring-cloud-starter-config',
    what: 'Servidor centralizado que entrega archivos `.yml`/`.properties` por servicio y perfil (`dev`, `prod`) desde un repositorio **Git**.',
    solves: 'Cambiar una URL de base de datos, umbral o feature flag sin recompilar ni redesplegar 20 servicios.',
    internals: [
      'Cada servicio consulta `http://config:8888/{app}/{profile}` al arrancar (`spring.config.import`).',
      'Soporta cifrado simétrico/asimétrico en Git con prefijo `{cipher}` para proteger contraseñas.',
      'Con `@RefreshScope` y **Spring Cloud Bus** (Kafka/RabbitMQ), un `POST /actuator/busrefresh` envía un **broadcast** para recargar todas las réplicas en caliente.',
    ],
    failureMode: 'Si el Config Server está caído durante el arranque de un servicio, este falla (a menos que `fail-fast: false`), pero las instancias ya iniciadas mantienen su configuración en memoria.',
    course: 'Gestión centralizada y **comunicación a grupo / broadcast** (clase 16).',
    canSimulateFailure: true,
    code: {
      lang: 'yaml',
      snippet: `# En Config Server
spring:
  cloud:
    config:
      server:
        git:
          uri: https://github.com/org/config-repo
          default-label: main
# En cada microservicio
spring:
  config:
    import: "configserver:http://config:8888"`,
    },
  },
  lb: {
    id: 'lb',
    name: 'Spring Cloud LoadBalancer',
    shortName: 'LoadBalancer',
    category: 'Spring Cloud',
    dep: 'spring-cloud-starter-loadbalancer',
    what: 'Balanceador de carga del lado del cliente (**client-side**). Toma la lista de réplicas vivas desde Eureka y decide a cuál enviar cada petición.',
    solves: 'Reparte el tráfico entre réplicas (`orders #1`, `#2`, `#3`) sin necesitar un balanceador de hardware adicional entre servicios internos.',
    internals: [
      'Reemplazó a Netflix **Ribbon** (ya retirado).',
      'Soporta estrategias `RoundRobinLoadBalancer` (por defecto) y `RandomLoadBalancer`, además de hints por zona.',
      'Cachea la lista de instancias localmente (`ServiceInstanceListSupplier`) para evitar ir a Eureka en cada request.',
    ],
    failureMode: 'Debido al caché local (~30 s), puede intentar enviar tráfico a una réplica recién caída hasta que expire el caché o actúe un reintento.',
    course: '**Scale-out** y **replicación activa** (clases 9, 10 y 12), transparencia de **replicación**.',
    code: {
      lang: 'java',
      snippet: `@Bean
@LoadBalanced
public RestClient.Builder loadBalancedRestClientBuilder() {
  return RestClient.builder(); // resuelve lb://orders-service
}`,
    },
  },
  feign: {
    id: 'feign',
    name: 'Spring Cloud OpenFeign',
    shortName: 'OpenFeign',
    category: 'Spring Cloud',
    dep: 'spring-cloud-starter-openfeign',
    what: 'Cliente HTTP declarativo. Se define una interfaz Java con anotaciones Spring MVC y Spring genera en tiempo de ejecución el **stub** que hace la llamada REST.',
    solves: 'Elimina código repetitivo de `RestTemplate`/`WebClient`, serialización JSON manual y resolución de URLs.',
    internals: [
      'Usa un proxy dinámico JDK para convertir llamadas de método Java en peticiones HTTP hacia `lb://{name}`.',
      'Se integra automáticamente con **LoadBalancer** (elección de réplica), **Micrometer** (propagación de `traceId`) y **Resilience4j** (circuit breaker).',
      'Permite personalizar `ErrorDecoder` (traducir HTTP 4xx/5xx a excepciones de dominio), `Retryer` y timeouts (`connectTimeout`, `readTimeout`).',
    ],
    failureMode: 'Crea la ilusión de una llamada local; sin timeouts ni circuit breaker, un servicio lento bloquea los hilos del llamador (**falla en cascada**).',
    course: '**Stub** de RPC/RMI (clases 16–17) y **marshalling** a JSON automático.',
    code: {
      lang: 'java',
      snippet: `@FeignClient(name = "payments-service", fallbackFactory = PaymentsFallbackFactory.class)
public interface PaymentsClient {
  @PostMapping("/payments")
  PaymentResponse pay(@RequestBody PaymentRequest req);
}`,
    },
  },
  breaker: {
    id: 'breaker',
    name: 'Resilience4j (Circuit Breaker)',
    shortName: 'Resilience4j',
    category: 'Spring Cloud',
    dep: 'spring-cloud-starter-circuitbreaker-resilience4j',
    what: 'Librería de tolerancia a fallos que envuelve llamadas remotas con **Circuit Breaker**, **Retry**, **TimeLimiter**, **RateLimiter** y **Bulkhead**.',
    solves: 'Aísla fallos para que un servicio lento o caído no agote los hilos de quienes lo llaman.',
    internals: [
      'Máquina de 3 estados: **CLOSED** (mide tasa de error en ventana deslizante) → **OPEN** (corta llamadas al superar ej. 50 % y ejecuta `fallback`) → **HALF_OPEN** (deja pasar N pruebas).',
      'Orden típico de decoradores: `Bulkhead` → `TimeLimiter` → `RateLimiter` → `CircuitBreaker` → `Retry`.',
      '**Bulkhead** (mamparo) limita llamadas concurrentes (semáforo o thread pool) para que Pagos no consuma todos los hilos de Pedidos.',
    ],
    failureMode: 'Si no se configura **timeout** junto al breaker, las llamadas colgadas pueden tardar minutos antes de contar como fallo. El `fallback` debe ser rápido y seguro.',
    course: '**Transparencia a fallos**, evitar **SPOF** y **falla en cascada** (clases 6, 10 y 15).',
    code: {
      lang: 'yaml',
      snippet: `resilience4j:
  circuitbreaker:
    instances:
      payments:
        slidingWindowSize: 10
        minimumNumberOfCalls: 5
        failureRateThreshold: 50
        waitDurationInOpenState: 15s
        permittedNumberOfCallsInHalfOpenState: 3`,
    },
  },
  broker: {
    id: 'broker',
    name: 'Apache Kafka + Spring Cloud Stream',
    shortName: 'Kafka / Stream',
    category: 'Mensajería',
    port: '9092',
    dep: 'spring-cloud-stream-binder-kafka',
    what: 'Plataforma de eventos distribuida (**Kafka**) conectada mediante funciones Java (`Supplier`, `Function`, `Consumer`) gracias al binder de **Spring Cloud Stream**.',
    solves: 'Desacopla productores y consumidores en tiempo y espacio; permite que varios servicios reaccionen a un mismo hecho sin conocerse.',
    internals: [
      'Kafka almacena eventos en un **log persistente** dividido en **particiones** y replicado entre brokers.',
      'Cada **Consumer Group** mantiene su propio **offset**: dentro de un mismo grupo funciona como **cola** (reparte carga); entre grupos distintos funciona como **tópico** (pub/sub).',
      'Spring Cloud Stream abstrae el broker: cambiar de Kafka a RabbitMQ solo cambia la dependencia del binder y la configuración.',
    ],
    failureMode: 'Si un consumidor falla, el mensaje se reintenta y puede enviarse a una **Dead Letter Queue (DLQ)**. Los consumidores deben ser **idempotentes** (entrega *at-least-once*).',
    course: '**Editor-suscriptor**, **colas vs. tópicos** y **bajo acoplamiento** (clases 13 y 16).',
    canSimulateFailure: true,
    code: {
      lang: 'java',
      snippet: `@Bean
public Consumer<OrderCreatedEvent> onOrderCreated() {
  return event -> inventoryService.reserve(event.orderId());
}`,
    },
  },
  tracing: {
    id: 'tracing',
    name: 'Micrometer Tracing + Zipkin',
    shortName: 'Tracing / Zipkin',
    category: 'Spring Cloud',
    port: '9411',
    dep: 'micrometer-tracing-bridge-brave + zipkin-reporter',
    what: 'Trazabilidad distribuida. Asigna un `traceId` único a cada petición entrante y un `spanId` por cada salto HTTP o evento Kafka.',
    solves: 'Permite saber en qué servicio o consulta se demoró o falló una transacción que cruzó 5+ microservicios.',
    internals: [
      'Reemplazó a **Spring Cloud Sleuth** (desde Spring Boot 3).',
      'Propaga cabeceras estándar **W3C Trace Context** (`traceparent`) automáticamente en Feign, Gateway y Spring Cloud Stream.',
      'Exporta spans a **Zipkin** o **Grafana Tempo**, mientras **Prometheus** recolecta métricas (`/actuator/prometheus`).',
    ],
    failureMode: 'Si Zipkin cae, los servicios siguen funcionando normalmente (el envío de spans es asíncrono y con muestreo, ej. 10 % en producción).',
    course: 'Observabilidad y relación de causalidad (**happens-before** / relojes lógicos, Parcial 3).',
    code: {
      lang: 'yaml',
      snippet: `management:
  tracing:
    sampling:
      probability: 1.0 # 100% en demo, 0.1 en producción
  zipkin:
    tracing:
      endpoint: http://zipkin:9411/api/v2/spans`,
    },
  },
  orders: {
    id: 'orders',
    name: 'Servicio de Pedidos (orders-service)',
    shortName: 'Pedidos',
    category: 'Microservicio',
    port: '8081',
    what: 'Microservicio de negocio **stateless** dueño de la base de datos de órdenes. Orquesta la creación del pedido: llama síncronamente a Pagos y publica `PedidoCreado` en Kafka.',
    solves: 'Encapsula la capacidad de negocio de pedidos con despliegue y escalado independientes.',
    internals: [
      'Se registra en **Eureka** como `orders-service` y descarga su config desde **Config Server**.',
      'Usa **OpenFeign + Resilience4j** para cobrar en `payments-service` y patrón **Outbox** para no perder el evento `PedidoCreado`.',
      'Escala horizontalmente (`Pedidos #1`, `#2`, `#3`) sin compartir sesiones en memoria.',
    ],
    failureMode: 'Si una réplica cae, el `LoadBalancer` y Gateway redirigen a las réplicas restantes; Eureka la expulsa tras 90 s sin heartbeat.',
    course: 'Nodo del sistema distribuido, **stateless** y **base de datos por servicio**.',
    canSimulateFailure: true,
  },
  orders2: {
    id: 'orders2',
    name: 'Pedidos — Réplica #2',
    shortName: 'Pedidos #2',
    category: 'Microservicio',
    port: '8081 (instancia 2)',
    what: 'Segunda réplica idéntica de `orders-service` registrada bajo el mismo nombre lógico en Eureka.',
    solves: 'Permite absorber picos de tráfico (scale-out) y tolerar la caída de una instancia sin interrupción.',
    internals: [
      'Comparte la misma base de datos lógica del servicio `orders-service`, pero no guarda estado de sesión en RAM.',
      'El cliente llama a `lb://orders-service` y `LoadBalancer` alterna entre `#1`, `#2` y `#3`.',
    ],
    failureMode: 'Si esta réplica muere, solo se pierde ~1/3 de la capacidad temporalmente hasta que Eureka actualice el registro.',
    course: '**Scale-out** y **replicación activa** (clases 9–10).',
    canSimulateFailure: true,
  },
  orders3: {
    id: 'orders3',
    name: 'Pedidos — Réplica #3',
    shortName: 'Pedidos #3',
    category: 'Microservicio',
    port: '8081 (instancia 3)',
    what: 'Tercera réplica idéntica de `orders-service` para alta disponibilidad y balanceo.',
    solves: 'Demuestra que solo el servicio con mayor carga necesita escalarse, a diferencia de un monolito.',
    internals: [
      'Recibe peticiones repartidas por `RoundRobinLoadBalancer` desde Gateway.',
      'Reporta su salud en `/actuator/health` y envía heartbeats cada 30 s a Eureka.',
    ],
    failureMode: 'Las demás réplicas absorben la carga automáticamente.',
    course: '**Transparencia de replicación** y **elasticidad**.',
    canSimulateFailure: true,
  },
  payments: {
    id: 'payments',
    name: 'Servicio de Pagos (payments-service)',
    shortName: 'Pagos',
    category: 'Microservicio',
    port: '8082',
    what: 'Microservicio crítico que procesa cobros con la pasarela bancaria. Pedidos lo invoca de forma **síncrona** porque necesita confirmar el pago antes de cerrar.',
    solves: 'Aísla la lógica financiera, cumplimiento PCI y su propia base de datos de transacciones.',
    internals: [
      'Expone `POST /payments` consumido vía **OpenFeign** desde `orders-service`.',
      'Debe ser **idempotente** (clave `idempotencyKey`) para evitar dobles cobros si `Retry` reintenta una petición.',
    ],
    failureMode: 'Si Pagos cae o responde lento, el **Circuit Breaker** en Pedidos se abre al superar el umbral y ejecuta el fallback (`pago pendiente`), evitando falla en cascada.',
    course: 'Acoplamiento temporal en llamadas síncronas y **consistencia eventual / Saga**.',
    canSimulateFailure: true,
  },
  inventory: {
    id: 'inventory',
    name: 'Servicio de Inventario (inventory-service)',
    shortName: 'Inventario',
    category: 'Microservicio',
    port: '8083',
    what: 'Consumidor asíncrono suscrito al tópico `PedidoCreado` en Kafka. Descuenta stock y, en una **Saga**, puede emitir `StockInsuficiente` para compensar.',
    solves: 'Permite descontar inventario sin frenar la respuesta HTTP al usuario ni acoplar Pedidos al esquema de bodega.',
    internals: [
      'Pertenece a su propio `Consumer Group` en Kafka, independiente de Notificaciones y Analítica.',
      'Guarda el `eventId` procesado para garantizar **idempotencia** ante entregas duplicadas.',
    ],
    failureMode: 'Si Inventario está caído, los eventos se acumulan en Kafka y se procesan en orden apenas vuelva a conectarse.',
    course: '**Editor-suscriptor** y **consistencia eventual** (clase 13).',
    canSimulateFailure: true,
  },
  notify: {
    id: 'notify',
    name: 'Servicio de Notificaciones (notify-service)',
    shortName: 'Notificaciones',
    category: 'Microservicio',
    port: '8084',
    what: 'Consumidor asíncrono que escucha eventos de Kafka (`PedidoCreado`, `PagoPendiente`) para enviar correos, push o SMS.',
    solves: 'Si el servidor SMTP de correo es lento o falla, nunca retrasa ni tumba la compra del cliente.',
    internals: [
      'Consume del tópico compartido en Kafka con su propio `offset`.',
      'También actúa como destino de **degradación elegante** cuando se activa un fallback.',
    ],
    failureMode: 'Su caída no afecta la compra: al recuperarse lee desde su último `offset` confirmado.',
    course: 'Desacoplamiento temporal y **tolerancia a fallos**.',
    canSimulateFailure: true,
  },
  users: {
    id: 'users',
    name: 'Servicio de Usuarios (users-service)',
    shortName: 'Usuarios',
    category: 'Microservicio',
    port: '8085',
    what: 'Gestiona perfiles, autenticación y emisión de tokens **JWT** para que el Gateway y los demás servicios validen identidad sin estado.',
    solves: 'Centraliza identidad y permisos sin compartir tabla de sesiones entre todos los servicios.',
    internals: [
      'Emite tokens JWT firmados; el **API Gateway** valida la firma y propaga el usuario en cabeceras.',
      'Tiene su propia base de datos de cuentas y roles.',
    ],
    failureMode: 'Los tokens JWT ya emitidos siguen siendo verificables localmente por el Gateway hasta su expiración.',
    course: 'Arquitectura **stateless** (clase 12) y **seguridad distribuida**.',
    canSimulateFailure: true,
  },
  analytics: {
    id: 'analytics',
    name: 'Servicio de Analítica (analytics-service)',
    shortName: 'Analítica',
    category: 'Microservicio',
    port: '8086',
    what: 'Consumidor pasivo del tópico de Kafka que alimenta métricas de negocio en tiempo real sin tocar los servicios transaccionales.',
    solves: 'Agregar nuevos consumidores de eventos no requiere modificar ni redesplegar Pedidos ni Pagos.',
    internals: [
      'Lee eventos históricos desde el offset 0 si necesita reconstruir proyecciones (**Event Sourcing**).',
    ],
    failureMode: 'Cero impacto sobre el flujo principal de compras si se detiene.',
    course: 'Extensibilidad del patrón **editor-suscriptor**.',
    canSimulateFailure: true,
  },
  client: {
    id: 'client',
    name: 'Cliente (Web / Móvil)',
    shortName: 'Cliente',
    category: 'Concepto',
    what: 'Aplicación navegador o móvil que consume el sistema. Solo conoce la URL pública del **API Gateway**.',
    solves: 'Mantiene la **transparencia de ubicación**: ignora cuántos microservicios o réplicas existen detrás.',
    internals: [
      'Envía peticiones REST/JSON sobre HTTPS con token `Authorization: Bearer <JWT>`.',
    ],
    failureMode: 'Ante fallos de red o 503 del Gateway, aplica backoff exponencial o muestra estado degradado.',
    course: 'Modelo **cliente-servidor** y **transparencia de acceso/ubicación**.',
  },
  monolith: {
    id: 'monolith',
    name: 'Arquitectura Monolítica',
    shortName: 'Monolito',
    category: 'Concepto',
    what: 'Toda la lógica (usuarios, pedidos, pagos, inventario) empaquetada en **un solo ejecutable** y una única base de datos.',
    solves: 'Simplicidad inicial, transacciones ACID directas y depuración en un solo proceso.',
    internals: [
      'Llamadas en memoria (nanosegundos) sin latencia ni fallos de red internos.',
      'Al crecer, todo el bloque es un **SPOF** y obliga a desplegar y escalar todo junto.',
    ],
    failureMode: 'Una fuga de memoria en reportes tumba también pagos y pedidos.',
    course: 'Punto único de fallo (**SPOF**, clase 10) y **scale-up vs. scale-out** (clase 9).',
  },
};

export const springComponentIds: ComponentId[] = [
  'gateway',
  'eureka',
  'config',
  'feign',
  'breaker',
  'stream',
  'tracing',
];

export const componentToServiceId: Record<ComponentId, ServiceInfoId> = {
  gateway: 'gateway',
  eureka: 'registry',
  config: 'config',
  feign: 'feign',
  breaker: 'breaker',
  stream: 'broker',
  tracing: 'tracing',
};
