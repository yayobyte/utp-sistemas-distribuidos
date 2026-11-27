import type { ExposicionAlumno } from './exposicionesAlumnos.data.d';

/**
 * Exposiciones de estudiantes (sesiones del 12, 19, 24 y 26 de noviembre de 2026).
 * Resumen visual a partir de las transcripciones en expocisiones/.
 * Los nombres de los integrantes son los de la transcripción de cada sesión.
 */
export const exposicionesAlumnos: ExposicionAlumno[] = [
  {
    slug: 'criptomonedas',
    menuLabel: 'Criptomonedas',
    menuMeta: 'Consenso y blockchain · 12 nov',
    title: 'Criptomonedas como sistema distribuido',
    date: '12 de noviembre de 2026',
    equipo: 'Equipo de 5 integrantes',
    idea: '¿Cómo se ponen de acuerdo miles de computadoras que no confían entre sí, sin banco central?',
    keyTerms: ['Doble gasto', 'Ledger replicado', 'Hash', 'UTXO', 'Merkle', 'Mempool', 'Consenso', 'Prueba de trabajo', 'Prueba de participación', 'Bizantino'],
    sections: [
      {
        heading: 'El plan',
        expone: 'Student22',
        blocks: [
          { type: 'flow', steps: ['Problema: doble gasto', 'Historia', 'Conceptos', 'Arquitectura', 'Transparencias', 'Bloques', 'Consenso', 'Fallos'] },
          { type: 'callout', text: 'Definición del equipo: una criptomoneda es **dinero digital** cuyo registro es un **libro contable replicado** y mantenido por consenso entre pares.' },
        ],
      },
      {
        heading: 'El problema: el doble gasto',
        expone: 'Student22',
        blocks: [
          { type: 'flow', steps: ['Copiar un archivo es gratis', 'Pagar dos veces con la misma moneda', 'Banco: un libro, rechaza el 2.º pago', 'Cripto: miles de copias, hay que acordar el orden'] },
        ],
      },
      {
        heading: 'Historia en una línea de tiempo',
        expone: 'Student22',
        blocks: [
          { type: 'table', headers: ['Año', 'Hito'], rows: [
            ['1991', 'Sellos de tiempo encadenados (Haber y Stornetta)'],
            ['1997', 'Hashcash: un cálculo costoso contra el spam'],
            ['2008', 'Documento de Satoshi Nakamoto (Bitcoin)'],
            ['2009', 'Bloque génesis: nace la cadena'],
            ['2015', 'Ethereum: contratos inteligentes'],
            ['2022', 'Ethereum pasa a prueba de participación'],
          ] },
        ],
      },
      {
        heading: 'Conceptos básicos',
        expone: 'Student22',
        blocks: [
          { type: 'cards', items: [
            { title: 'Hash', text: 'Huella de 256 bits. Cambiar una letra cambia todo el resultado.' },
            { title: 'Firma digital', text: 'Prueba quién autorizó una transacción sin revelar la clave privada.' },
            { title: 'Wallet', text: 'Guarda claves, no monedas. Sin clave privada, no hay recuperación.' },
            { title: 'Libro de cuentas', text: 'Bitcoin usa UTXO (salidas no gastadas). Ethereum usa saldos y un contador (nonce).' },
          ] },
        ],
      },
      {
        heading: 'Plataforma',
        expone: 'Student22',
        blocks: [
          { type: 'cards', items: [
            { title: 'Minería', text: 'Nodos compiten por proponer el siguiente bloque y reciben una recompensa.' },
            { title: 'Contratos inteligentes', text: 'Programas en la cadena: todos los nodos llegan al mismo resultado.' },
            { title: 'Tokens y stablecoins', text: 'Activos creados por contratos. Las stablecoins siguen el precio de una moneda.' },
            { title: 'CBDC', text: 'Moneda digital de un banco central: un solo emisor controla el libro.' },
          ] },
        ],
      },
      {
        heading: 'Colombia',
        expone: 'Student22',
        blocks: [
          { type: 'list', items: [
            'Banco de la República y Superfinanciera: **no son moneda de curso legal**.',
            'La DIAN exige reportar operaciones con criptoactivos.',
          ] },
        ],
      },
      {
        heading: 'Arquitectura: P2P con un arranque centralizado',
        expone: 'Student14',
        blocks: [
          { type: 'callout', text: 'Un nodo nuevo consulta una **semilla DNS** para conocer pares. Después, la red funciona sin jefe.' },
          { type: 'table', headers: ['Interacción', 'Modelo', 'Acoplamiento'], rows: [
            ['Propagar bloques', 'Peer-to-peer', 'Espacial alto, temporal flexible'],
            ['Wallet ↔ proveedor RPC', 'Cliente-servidor', 'Alto en ambos ejes'],
            ['Minero ↔ pool', 'Maestro-trabajador', 'Espacial alto, temporal flexible'],
            ['Eventos de contratos', 'Editor-suscriptor', 'Bajo espacial, alto temporal'],
          ] },
          { type: 'callout', text: 'Técnicamente repartida, pero el **poder de decisión** está concentrado.' },
        ],
      },
      {
        heading: 'Transparencias',
        expone: 'Student4',
        blocks: [
          { type: 'table', headers: ['Transparencia', '¿Se cumple?'], rows: [
            ['Acceso', 'Sí'],
            ['Ubicación', 'Sí'],
            ['Reubicación', 'Parcial'],
            ['Migración', 'Sí (la cuenta es la clave)'],
            ['Replicación', 'Sí, con matiz'],
            ['Concurrencia', 'Sí (mempool)'],
            ['Fallos', 'Parcial'],
          ] },
        ],
      },
      {
        heading: 'Bloques y la vida de una transacción',
        expone: 'Student4',
        blocks: [
          { type: 'flow', steps: ['Firma', 'Difusión P2P', 'Mempool', 'Bloque', 'Confirmaciones'] },
          { type: 'cards', items: [
            { title: 'Encadenamiento', text: 'Cada bloque guarda el hash del anterior. Alterar algo rompe toda la cadena.' },
            { title: 'Árbol de Merkle', text: 'Permite probar que una transacción está en el bloque sin descargarlo completo.' },
          ] },
        ],
      },
      {
        heading: 'Sincronización: orden, no hora exacta',
        expone: 'Student27',
        blocks: [
          { type: 'cards', items: [
            { title: 'Sin reloj global', text: 'Cristian y Berkeley suponen un servidor confiable. En cripto nadie lo es.' },
            { title: 'Orden de eventos', text: 'Lamport (1978): "sucedió antes". La altura del bloque es un reloj lógico.' },
            { title: 'Bifurcaciones', text: 'Gana la rama con más trabajo acumulado; el bloque perdedor queda huérfano.' },
          ] },
          { type: 'table', headers: ['Protocolo', 'Fallos que tolera', 'Permisos', 'Energía'], rows: [
            ['Prueba de trabajo', 'Bizantinos (mayoría de cómputo)', 'Sin permiso', 'Muy alta'],
            ['Prueba de participación', 'Bizantinos (2/3 del depósito)', 'Sin permiso', 'Baja'],
            ['PBFT', 'Bizantinos (3f+1)', 'Con permiso', 'Baja'],
            ['Raft', 'Solo caídas', 'Con permiso', 'Baja'],
          ] },
        ],
      },
      {
        heading: 'Límites teóricos',
        expone: 'Student27',
        blocks: [
          { type: 'cards', items: [
            { title: 'Bizantino', text: 'Tolerar f nodos mentirosos exige 3f+1 nodos.' },
            { title: 'FLP (1985)', text: 'En un sistema asíncrono, un solo fallo impide un consenso garantizado.' },
            { title: 'CAP', text: 'Con red partida, elige consistencia o disponibilidad.' },
          ] },
        ],
      },
      {
        heading: 'Fallos',
        expone: 'Student11',
        blocks: [
          { type: 'table', headers: ['Tipo de fallo', 'Ejemplo'], rows: [
            ['Caída', 'Se apaga el nodo'],
            ['Omisión', 'Un validador no vota'],
            ['Temporización', 'El voto llega después del turno de 12 s'],
            ['Respuesta', 'Un RPC da un saldo falso'],
            ['Bizantino', 'Dos bloques firmados para el mismo turno'],
          ] },
          { type: 'callout', text: 'La redundancia (copias, hashes, confirmaciones) detecta y repara los fallos.' },
        ],
      },
      {
        heading: 'Casos reales',
        expone: 'Student11',
        blocks: [
          { type: 'table', headers: ['Año', 'Caso'], rows: [
            ['2010', 'Bitcoin: error de desbordamiento creó monedas'],
            ['2013', 'La red se partió por versiones distintas del software'],
            ['2016', 'The DAO: hard fork; nace Ethereum Classic'],
            ['2020', 'Ataque del 51% a Ethereum Classic'],
            ['2022', 'Robo del puente de Ronin'],
            ['2025', 'Bybit: robo de unos USD 1.500 millones por una laptop comprometida'],
          ] },
        ],
      },
      {
        heading: 'Puntos únicos de fallo',
        expone: 'Student11',
        blocks: [
          { type: 'table', headers: ['Punto', 'Riesgo', 'Solución'], rows: [
            ['Proveedor RPC (Infura)', 'La wallet se queda sin red', 'Varios proveedores'],
            ['Pools de minería', 'Tres pools concentran ~62% de Bitcoin', 'Cambiar de pool sin costo'],
            ['Puentes entre cadenas', 'Pocas claves custodian todo', 'Más firmantes independientes'],
            ['Cliente dominante (Geth)', 'Corre en 43–50% de los nodos de Ethereum', 'Diversidad de clientes'],
          ] },
          { type: 'callout', text: '¿Es realmente descentralizado algo que depende de tres pools y un proveedor RPC?' },
        ],
      },
      {
        heading: 'Trilema y escalabilidad',
        expone: 'Student11',
        blocks: [
          { type: 'flow', steps: ['Bloques más grandes', 'Más disco y ancho de banda', 'Menos personas tienen nodo', 'Red centralizada'] },
          { type: 'cards', items: [
            { title: 'Solución actual', text: 'Escalado por capas: Lightning (Bitcoin) y rollups (Ethereum) procesan y publican solo el resultado.' },
            { title: 'Energía', text: 'Ethereum bajó su consumo más de 99% al pasar a prueba de participación.' },
          ] },
        ],
      },
      {
        heading: 'Conclusión',
        expone: 'Student11',
        blocks: [
          { type: 'callout', text: 'Las piezas ya existían desde los 80 y 90. Lo nuevo de Bitcoin fue lograr **consenso abierto entre desconocidos que no pueden hacerse trampa**.' },
        ],
      },
      {
        heading: 'Retroalimentación del docente',
        expone: 'Docente',
        blocks: [
          { type: 'list', items: [
            'Buena profundidad y buen manejo del tiempo.',
            'Demasiada lectura: preparar un guion propio.',
            'El consenso bizantino es del **Parcial 3**: profundizarlo antes de darlo por conocido.',
            'Compartir las diapositivas en Classroom.',
          ] },
        ],
      },
    ],
    relacionadas: [
      { label: 'Clase 1 · ¿Por qué sistemas distribuidos?', to: '/clases/1' },
      { label: 'Clase 6 · Los cinco objetivos', to: '/clases/6' },
      { label: 'Clase 7 · Arquitectura y acoplamiento', to: '/clases/7' },
      { label: 'Clase 10 · Alta disponibilidad y replicación', to: '/clases/10' },
      { label: 'Clase 13 · Comportamiento ante fallo', to: '/clases/13' },
    ],
  },
  {
    slug: 'contenedores',
    menuLabel: 'Contenedores y Kubernetes',
    menuMeta: 'Docker y orquestación · 19 nov',
    title: 'Contenedores, Docker y Kubernetes',
    date: '19 de noviembre de 2026',
    equipo: 'Equipo de 5 integrantes',
    idea: 'Cómo empacar una aplicación para que corra igual en cualquier servidor, y cómo Kubernetes la administra a gran escala.',
    keyTerms: ['Contenedor', 'Imagen', 'Dockerfile', 'OCI', 'Clúster', 'Pod', 'Deployment', 'Service', 'Reconciliación', 'Helm', 'Prometheus', 'Istio'],
    sections: [
      {
        heading: 'El problema',
        expone: 'Student25',
        blocks: [
          { type: 'flow', steps: ['App funciona en mi PC', 'En el servidor cambia una versión', 'La app falla', 'Contenedor: app + dependencias empacadas'] },
        ],
      },
      {
        heading: 'Máquina virtual frente a contenedor',
        expone: 'Student25',
        blocks: [
          { type: 'table', headers: ['', 'Máquina virtual', 'Contenedor'], rows: [
            ['Sistema operativo', 'Propio', 'Compartido (kernel)'],
            ['Consumo', 'Alto', 'Ligero'],
            ['Arranque', 'Lento', 'Casi inmediato'],
            ['Aislamiento', 'Fuerte', 'Lógico'],
          ] },
        ],
      },
      {
        heading: 'Por dentro de un contenedor',
        expone: 'Student25',
        blocks: [
          { type: 'cards', items: [
            { title: 'Namespaces', text: 'Aíslan lo que el contenedor ve: procesos, red, archivos.' },
            { title: 'cgroups', text: 'Limitan la CPU y la memoria que puede usar.' },
            { title: 'Imagen inmutable', text: 'Se construye una vez y se instala igual en todas partes.' },
          ] },
        ],
      },
      {
        heading: 'Docker',
        expone: 'Student18',
        blocks: [
          { type: 'flow', steps: ['Dockerfile: receta', 'Imagen', 'Contenedores: dev, pruebas, producción'] },
          { type: 'list', items: [
            'Docker popularizó los contenedores con una interfaz pensada para desarrolladores.',
            'Casos: microservicios, integración continua, modernizar aplicaciones antiguas y machine learning.',
          ] },
        ],
      },
      {
        heading: 'El demonio central y las alternativas',
        expone: 'Student18',
        blocks: [
          { type: 'callout', text: 'El demonio de Docker es un **punto único de fallo**: si cae, caen todos los contenedores.' },
          { type: 'table', headers: ['Herramienta', 'Idea'], rows: [
            ['Podman', 'Sin demonio central; corre rootless'],
            ['containerd', 'Motor que usa Kubernetes'],
            ['CRI-O', 'Motor para Kubernetes y OpenShift'],
          ] },
          { type: 'callout', text: 'La OCI (2015) estandarizó el formato de imagen y el runtime.' },
        ],
      },
      {
        heading: 'Kubernetes: cómo decide',
        expone: 'Student21',
        blocks: [
          { type: 'flow', steps: ['Administrador declara el estado', 'API Server valida', 'Scheduler elige nodo', 'kubelet ejecuta', 'Controladores vigilan'] },
          { type: 'table', headers: ['Parte', 'Rol'], rows: [
            ['Plano de control', 'El cerebro del clúster'],
            ['Nodos de trabajo', 'Ejecutan los contenedores'],
          ] },
        ],
      },
      {
        heading: 'Pods, Deployments y Services',
        expone: 'Student21',
        blocks: [
          { type: 'cards', items: [
            { title: 'Pod', text: 'Una o más contenedores. Efímero: puede cambiar de IP.' },
            { title: 'Deployment', text: 'Define cuántas réplicas y qué versión. Escalar es cambiar un número.' },
            { title: 'Service', text: 'Dirección estable que reparte peticiones entre pods.' },
          ] },
        ],
      },
      {
        heading: 'Declarativo y reconciliación',
        expone: 'Student21',
        blocks: [
          { type: 'flow', steps: ['Estado deseado: 5 instancias', 'Estado real: 4', 'Reconciliación: crea 1'] },
          { type: 'callout', text: 'Kubernetes corrige diferencias solo. No arregla un error interno de la aplicación ni una red caída.' },
        ],
      },
      {
        heading: 'Escalado automático',
        expone: 'Student20',
        blocks: [
          { type: 'flow', steps: ['Agente mide CPU y RAM', 'Medidor central', 'HPA revisa cada 15 s', 'Crea o quita réplicas'] },
          { type: 'list', items: [
            'Escala con el consumo real, no con un horario fijo.',
            'Espera ~5 minutos antes de apagar réplicas.',
            'Si faltan máquinas, el Cluster Autoscaler pide más al proveedor.',
          ] },
        ],
      },
      {
        heading: 'Helm, Prometheus e Istio',
        expone: 'Student20',
        blocks: [
          { type: 'cards', items: [
            { title: 'Helm', text: 'Plantillas para instalar; vuelve a una versión anterior con un comando.' },
            { title: 'Prometheus', text: 'Historial de métricas y alertas antes de que algo falle.' },
            { title: 'Istio', text: 'Proxy junto a cada contenedor: cifra el tráfico y reparte versiones nuevas (ej. 5% de usuarios).' },
          ] },
        ],
      },
      {
        heading: 'Caso: matrícula universitaria',
        expone: 'Student20',
        blocks: [
          { type: 'flow', steps: ['Helm instala el portal', '8:00: pico de usuarios → más réplicas', 'Istio protege la base de datos', 'Prometheus vigila en vivo', '11:30: baja la carga → se apagan réplicas', 'Un servidor cae → los pods se mueven'] },
        ],
      },
      {
        heading: 'Conclusión',
        expone: 'Student20',
        blocks: [
          { type: 'callout', text: 'Contenedores empaquetan. Kubernetes orquesta. Nosotros innovamos.' },
        ],
      },
      {
        heading: 'Retroalimentación del docente',
        expone: 'Docente',
        blocks: [
          { type: 'list', items: [
            'Las diapositivas eran **descriptivas**: solo títulos.',
            'Usar un **diagrama de flujo** para mostrar qué va antes y qué después.',
            'Compartir las diapositivas en Classroom.',
          ] },
        ],
      },
    ],
    relacionadas: [
      { label: 'Clase 3 · Aplicaciones y modelo de computación', to: '/clases/3' },
      { label: 'Clase 4 · Responsabilidad en la nube', to: '/clases/4' },
      { label: 'Clase 9 · Caché, proxy y escalado', to: '/clases/9' },
      { label: 'Clase 12 · Binder, con o sin estado', to: '/clases/12' },
      { label: 'Clase 19 · Servicio de nombres', to: '/clases/19' },
    ],
  },
  {
    slug: 'serverless',
    menuLabel: 'Serverless',
    menuMeta: 'FaaS y BaaS · 24 nov',
    title: 'Aplicaciones serverless',
    date: '24 de noviembre de 2026',
    equipo: 'Equipo de 5 integrantes',
    idea: 'El proveedor administra los servidores; tú entregas el código y pagas solo cuando se ejecuta.',
    keyTerms: ['FaaS', 'BaaS', 'Trigger', 'Cold start', 'Stateless', 'Escalado a cero', 'Idempotencia', 'Vendor lock-in'],
    sections: [
      {
        heading: 'La analogía del restaurante',
        expone: 'Student5',
        blocks: [
          { type: 'flow', steps: ['Tu receta = tu código', 'Local, cocinero, nevera = el proveedor', 'Tú solo cocinas y pagas el uso'] },
          { type: 'callout', text: '"Serverless" no significa sin servidores: significa que **otro administra los servidores**.' },
        ],
      },
      {
        heading: 'Quién administra qué',
        expone: 'Student5',
        blocks: [
          { type: 'table', headers: ['Modelo', 'El proveedor administra', 'Tú administras'], rows: [
            ['Servidores propios', 'Nada', 'Todo'],
            ['IaaS (máquinas virtuales)', 'Hardware y red', 'SO, app, escalado'],
            ['PaaS (plataforma)', 'Hasta el runtime', 'La aplicación'],
            ['FaaS (serverless)', 'Casi todo', 'Solo el código'],
            ['SaaS (software terminado)', 'Todo', 'Solo usarlo'],
          ] },
        ],
      },
      {
        heading: 'Por dentro de una función',
        expone: 'Student9',
        blocks: [
          { type: 'flow', steps: ['Evento (trigger)', '¿Hay una instancia libre?', 'Sí: ejecuta', 'No: cold start, luego ejecuta', 'Sin eventos: se destruye'] },
          { type: 'list', items: [
            'Sin estado: no recuerda nada entre llamadas.',
            'AWS Lambda: máximo 15 min; memoria de 128 MB a 10 GB.',
          ] },
        ],
      },
      {
        heading: 'Cold start',
        expone: 'Student9',
        blocks: [
          { type: 'table', headers: ['Escenario', 'Tiempo (ilustrativo)'], rows: [
            ['Cold start', '≈ 600 ms'],
            ['Warm start', '≈ 40 ms'],
          ] },
          { type: 'list', items: [
            'Según el lenguaje: Go y Rust rápidos; Java puede tardar segundos.',
            'Afecta menos del 1% de invocaciones (según AWS): importa en APIs con una persona esperando.',
          ] },
          { type: 'callout', text: 'Mitigación: **concurrencia provisionada** (instancias calientes). Se paga por lo que está encendido.' },
        ],
      },
      {
        heading: 'Escalado',
        expone: 'Student9',
        blocks: [
          { type: 'flow', steps: ['3 a. m.: 0 peticiones, 0 instancias', 'Mediodía: 40 peticiones, 40 instancias', '8 p. m. (día sin IVA): 3.000 instancias', 'Madrugada: vuelve a 0'] },
          { type: 'callout', text: '3.000 funciones pueden abrir 3.000 conexiones a una base de datos. La base de datos se satura: hay que diseñar toda la arquitectura.' },
        ],
      },
      {
        heading: 'Costo',
        expone: 'Student9',
        blocks: [
          { type: 'table', headers: ['Caso', 'Carga al mes', 'Costo aprox.'], rows: [
            ['A · Tienda pequeña', '3 millones de invocaciones (dentro de la capa gratuita)', '≈ USD 0,40'],
            ['B · Tráfico constante', '100 millones de invocaciones', '≈ USD 180'],
          ] },
          { type: 'callout', text: 'Conviene con tráfico irregular. Con tráfico constante, un contenedor suele salir más barato.' },
        ],
      },
      {
        heading: 'Sin estado',
        expone: 'Student8',
        blocks: [
          { type: 'cards', items: [
            { title: 'Cero memoria compartida', text: 'Cualquier instancia debe poder atender cualquier evento.' },
            { title: 'Estado afuera', text: 'Redis para caché, base de datos para registros, S3 para archivos.' },
            { title: 'Tokens JWT', text: 'El token lleva datos del usuario firmados por el servidor.' },
          ] },
        ],
      },
      {
        heading: 'Paralelismo y transparencias',
        expone: 'Student8',
        blocks: [
          { type: 'table', headers: ['Transparencia', 'Cómo se logra'], rows: [
            ['Ubicación', 'Se invoca un nombre lógico, no una IP'],
            ['Concurrencia', 'Una instancia aislada por petición'],
            ['Fallos', 'Reintentos automáticos y colas de mensajes fallidos'],
          ] },
          { type: 'callout', text: '**Idempotencia:** un doble clic o un reintento no debe duplicar el resultado.' },
        ],
      },
      {
        heading: 'Comunicación',
        expone: 'Student8',
        blocks: [
          { type: 'cards', items: [
            { title: 'Cola', text: 'Un mensaje, un solo consumidor. Amortigua picos.' },
            { title: 'Tópico (editor-suscriptor)', text: 'Cada suscriptor recibe una copia: factura, inventario, correo.' },
          ] },
        ],
      },
      {
        heading: 'Proveedores',
        expone: 'Student15',
        blocks: [
          { type: 'table', headers: ['Proveedor', 'Servicio', 'Uso típico'], rows: [
            ['AWS', 'Lambda', 'Funciones por evento (S3, colas)'],
            ['Azure', 'Azure Functions', 'Triggers HTTP, IoT Hub'],
            ['Google', 'Cloud Functions y Cloud Run', 'Eventos; contenedores completos'],
            ['Cloudflare', 'Workers', 'Código en el borde, cerca del usuario'],
          ] },
        ],
      },
      {
        heading: 'Casos reales',
        expone: 'Student15',
        blocks: [
          { type: 'list', items: [
            '**Imágenes:** al subir una foto a S3 se generan miniaturas.',
            '**Netflix:** Stratum procesa video nuevo (codificación, empaquetado, calidad).',
            '**Coca-Cola Freestyle:** máquinas expendedoras controladas desde el móvil, con AWS.',
          ] },
        ],
      },
      {
        heading: 'Ventajas y límites',
        expone: 'Student2',
        blocks: [
          { type: 'table', headers: ['Ventajas', 'Límites'], rows: [
            ['Pago por ejecución', 'Arranque en frío'],
            ['Escalado automático', 'Vendor lock-in'],
            ['Menos administración', 'Tiempo máximo por ejecución'],
            ['Alta disponibilidad por defecto', 'Depuración difícil'],
          ] },
        ],
      },
      {
        heading: 'Tiempo máximo por ejecución',
        expone: 'Student2',
        blocks: [
          { type: 'table', headers: ['Plataforma', 'Tope'], rows: [
            ['AWS Lambda', '15 minutos'],
            ['Azure Functions (consumo)', '10 minutos'],
            ['Google Cloud Run', 'Hasta 60 minutos'],
          ] },
          { type: 'callout', text: 'Al llegar al tope, la plataforma corta el proceso de golpe. Dividir el trabajo en pasos pequeños.' },
        ],
      },
      {
        heading: 'Caso Prime Video',
        expone: 'Student2',
        blocks: [
          { type: 'flow', steps: ['Monitoreo con Lambda y S3', 'Costo y límites al escalar', 'Servicio en contenedores, fotogramas en memoria', 'Costos de infraestructura −90%'] },
          { type: 'callout', text: 'Serverless no sirve para todo: cargas continuas y pesadas funcionan mejor en contenedores.' },
        ],
      },
      {
        heading: 'Cuándo sí y cuándo no',
        expone: 'Student2',
        blocks: [
          { type: 'table', headers: ['Sí conviene', 'No conviene'], rows: [
            ['Tráfico variable o con picos', 'Tráfico alto y constante'],
            ['Eventos: imágenes, webhooks, IoT', 'Cómputo pesado o procesos largos'],
            ['Prototipos y equipos pequeños', 'Latencia ultrabaja'],
            ['Frontends con CDN', 'Conexiones largas (WebSockets)'],
          ] },
        ],
      },
      {
        heading: 'Serverless frente a contenedores',
        expone: 'Student2',
        blocks: [
          { type: 'table', headers: ['Criterio', 'Serverless', 'Contenedores'], rows: [
            ['Cobro', 'Por ejecución', 'Por capacidad reservada'],
            ['Costo en reposo', 'Cero', 'Sigue corriendo'],
            ['Portabilidad', 'Baja', 'Alta'],
            ['Control', 'Mínimo', 'Total'],
          ] },
        ],
      },
      {
        heading: 'Conclusiones',
        expone: 'Student2',
        blocks: [
          { type: 'callout', text: 'Ningún paradigma sirve para todo. El futuro es **híbrido**: serverless para eventos y frontend; contenedores para el tráfico constante.' },
        ],
      },
      {
        heading: 'Retroalimentación del docente',
        expone: 'Docente',
        blocks: [
          { type: 'list', items: [
            'El guion final fue muy bueno: conectó la exposición con el curso.',
            'Demasiada lectura: preparar la exposición con la propia forma de hablar.',
          ] },
        ],
      },
    ],
    relacionadas: [
      { label: 'Clase 3 · Aplicaciones y modelo de computación', to: '/clases/3' },
      { label: 'Clase 4 · Responsabilidad en la nube', to: '/clases/4' },
      { label: 'Clase 9 · Caché, proxy y escalado', to: '/clases/9' },
      { label: 'Clase 12 · Binder, con o sin estado', to: '/clases/12' },
      { label: 'Clase 13 · Comportamiento ante fallo', to: '/clases/13' },
      { label: 'Clase 16 · Colas de mensajes y RPC', to: '/clases/16' },
    ],
  },
  {
    slug: 'grpc-event-sourcing',
    menuLabel: 'gRPC y Event Sourcing',
    menuMeta: 'Comunicación y persistencia · 26 nov',
    title: 'gRPC y Event Sourcing en una tienda virtual',
    date: '26 de noviembre de 2026',
    equipo: 'Equipo de 5 integrantes',
    idea: 'gRPC resuelve cómo se hablan los servicios. Event Sourcing resuelve cómo se guarda lo que les pasa a los datos.',
    keyTerms: ['RPC', 'Stub', 'Protocol Buffers', 'HTTP/2', 'Idempotencia', 'Evento de dominio', 'Comando', 'Agregado', 'Proyección', 'Snapshot', 'CQRS', 'Saga', 'Outbox'],
    sections: [
      {
        heading: 'El ejemplo: la tienda virtual',
        expone: 'Camilo Ruiz Toro',
        blocks: [
          { type: 'flow', steps: ['Pedidos', 'Inventario', 'Pagos'] },
          { type: 'callout', text: 'Cada servicio tiene su base de datos. Por eso hay que definir cómo se hablan y cómo se guardan los datos.' },
        ],
      },
      {
        heading: 'Síncrono o asíncrono',
        expone: 'Camilo Ruiz Toro',
        blocks: [
          { type: 'table', headers: ['Tipo', 'Ejemplo'], rows: [
            ['Síncrono: espera la respuesta', 'Consultar stock antes de vender'],
            ['Asíncrono: no espera', 'Enviar un correo de confirmación'],
          ] },
          { type: 'callout', text: 'Si no llega la respuesta, ¿se cobró o no? Reintentar a ciegas puede cobrar dos veces.' },
        ],
      },
      {
        heading: 'RPC y gRPC',
        expone: 'Camilo Ruiz Toro',
        blocks: [
          { type: 'flow', steps: ['Cliente llama un método', 'Stub empaqueta los datos', 'HTTP/2 + Protobuf por la red', 'Servidor ejecuta la lógica', 'Respuesta o error'] },
          { type: 'callout', text: 'gRPC no es una base de datos ni una cola: es una herramienta de comunicación con contratos definidos.' },
        ],
      },
      {
        heading: 'gRPC frente a REST',
        expone: 'Camilo Ruiz Toro',
        blocks: [
          { type: 'table', headers: ['Criterio', 'REST', 'gRPC'], rows: [
            ['Modelo', 'Recursos y rutas', 'Métodos de un contrato'],
            ['Formato', 'JSON', 'Binario (Protobuf)'],
            ['Navegadores', 'Directo', 'Requiere adaptación'],
            ['Mejor para', 'APIs públicas', 'Servicios internos y streaming'],
          ] },
        ],
      },
      {
        heading: 'El contrato .proto',
        expone: 'Justin Andres Garcia Ocampo',
        blocks: [
          { type: 'cards', items: [
            { title: 'Números, no nombres', text: 'Protobuf asigna un número a cada campo. Mensajes más cortos y rápidos.' },
            { title: 'Binario no es cifrado', text: 'Cualquiera con herramientas puede leerlo. La seguridad va con TLS.' },
            { title: 'Contrato versionado', text: 'Si el total pasa de pesos a dólares sin avisar, nada falla… pero los valores son erróneos.' },
          ] },
          { type: 'p', text: 'Ejemplo: `service OrderService { rpc GetOrder (OrderRequest) returns (OrderReply); }`' },
        ],
      },
      {
        heading: 'HTTP/2 y tipos de llamada',
        expone: 'Justin Andres Garcia Ocampo',
        blocks: [
          { type: 'callout', text: 'HTTP/2 permite **multiplexar**: varias consultas viajan a la vez por una sola conexión.' },
          { type: 'table', headers: ['Tipo', 'Ejemplo'], rows: [
            ['Unario', 'Consultar el pedido 42'],
            ['Streaming del servidor', 'Seguir un envío en vivo'],
            ['Streaming del cliente', 'Subir 500 productos uno por uno'],
            ['Bidireccional', 'Chat entre cliente y tienda'],
          ] },
        ],
      },
      {
        heading: 'Errores e idempotencia',
        expone: 'Justin Andres Garcia Ocampo',
        blocks: [
          { type: 'table', headers: ['Código', 'Significado'], rows: [
            ['NOT_FOUND', 'El pedido no existe'],
            ['INVALID_ARGUMENT', 'Petición mal armada'],
            ['DEADLINE_EXCEEDED', 'Se acabó el tiempo de respuesta'],
          ] },
          { type: 'flow', steps: ['Cobro de 50.000 con timeout', 'Cliente reintenta con la misma clave', 'El servidor reconoce la clave', 'Un solo cobro'] },
        ],
      },
      {
        heading: 'Ventajas y límites de gRPC',
        expone: 'Justin Andres Garcia Ocampo',
        blocks: [
          { type: 'table', headers: ['Ventajas', 'Límites'], rows: [
            ['Contratos claros', 'Binario: difícil de inspeccionar'],
            ['Código generado', 'Contratos que administrar y versionar'],
            ['Varios lenguajes', 'Navegadores: necesita adaptación'],
            ['Mensajes pequeños', 'Requiere herramientas especiales'],
          ] },
        ],
      },
      {
        heading: 'Estado actual frente a eventos',
        expone: 'Juan David Roman Marin',
        blocks: [
          { type: 'p', text: '**Tradicional:** la fila del pedido se actualiza. Se pierde el "cuándo".' },
          { type: 'flow', steps: ['Pedido creado', 'Pago aprobado', 'Pedido enviado'] },
          { type: 'p', text: '**Event Sourcing:** se guardan los hechos. El estado se reconstruye al leerlos en orden.' },
        ],
      },
      {
        heading: 'Reglas de Event Sourcing',
        expone: 'Juan David Roman Marin',
        blocks: [
          { type: 'cards', items: [
            { title: 'Eventos en pasado', text: 'Pedido aprobado: ya ocurrió. Un comando, en cambio, es una intención: aprobar pago.' },
            { title: 'Nada se borra', text: 'Una devolución agrega "pago reembolsado". La historia queda completa.' },
            { title: 'Estado por replay', text: 'Se aplican los eventos en orden. No se vuelve a cobrar ni a enviar.' },
          ] },
        ],
      },
      {
        heading: 'Event store y streams',
        expone: 'Juan David Roman Marin',
        blocks: [
          { type: 'flow', steps: ['Stream del pedido 42', 'v1: creado', 'v2: aprobado', 'v3: enviado', 'Replay → estado actual'] },
          { type: 'callout', text: 'El modelo es **append-only**: se agrega al final, nunca se modifica. Por eso los respaldos son críticos.' },
        ],
      },
      {
        heading: 'CRUD frente a Event Sourcing',
        expone: 'Juan David Roman Marin',
        blocks: [
          { type: 'table', headers: ['Caso', 'Mejor opción'], rows: [
            ['Catálogo: actualizar precios', 'CRUD: más simple'],
            ['Pedidos, pagos, devoluciones', 'Event Sourcing: historia completa'],
            ['Costo de Event Sourcing', 'Más eventos, versiones y consultas que diseñar'],
          ] },
        ],
      },
      {
        heading: 'Arquitectura por componentes',
        expone: 'Juan Sebastian Sierra Guerrero',
        blocks: [
          { type: 'flow', steps: ['Comando: "enviar pedido 42"', 'Agregado: ¿está pagado?', 'Event store: guarda "pedido enviado"', 'Proyección: tabla para consultar'] },
          { type: 'callout', text: 'El agregado es la frontera donde se cumplen las reglas antes de aceptar un cambio.' },
        ],
      },
      {
        heading: 'Comando frente a evento',
        expone: 'Juan Sebastian Sierra Guerrero',
        blocks: [
          { type: 'table', headers: ['', 'Qué expresa', 'Ejemplo'], rows: [
            ['Comando', 'Una intención (puede rechazarse)', 'Crear pedido'],
            ['Evento', 'Un hecho aceptado', 'Pedido creado'],
          ] },
          { type: 'callout', text: 'Si la respuesta se pierde, el reintento usa el mismo identificador: el servidor devuelve el resultado original, sin un segundo pedido.' },
        ],
      },
      {
        heading: 'CQRS',
        expone: 'Juan Sebastian Sierra Guerrero',
        blocks: [
          { type: 'cards', items: [
            { title: 'Escritura', text: 'Aplica las reglas de negocio y guarda eventos.' },
            { title: 'Lectura', text: 'Proyección rápida: estado y total del pedido.' },
          ] },
          { type: 'callout', text: 'La lectura puede ir un instante atrasada: **consistencia eventual**. CQRS y Event Sourcing son independientes.' },
        ],
      },
      {
        heading: 'Snapshots y concurrencia',
        expone: 'Juan Sebastian Sierra Guerrero',
        blocks: [
          { type: 'cards', items: [
            { title: 'Snapshot', text: 'Foto del estado en la versión 100: solo se aplican los eventos posteriores. Es optimización, no la fuente de verdad.' },
            { title: 'Concurrencia optimista', text: 'Cada escritor indica la versión que espera. Si cambió, hay conflicto: se recarga y se reevalúa.' },
          ] },
        ],
      },
      {
        heading: 'Integración en comercio electrónico',
        expone: 'Cristian Felipe Correa Tamayo',
        blocks: [
          { type: 'flow', steps: ['Cliente compra', 'Pedido pendiente', 'Inventario reserva', 'Pagos cobra', 'Pedido confirmado'] },
          { type: 'list', items: [
            'Los servicios se hablan con gRPC.',
            'Pedidos guarda sus eventos con Event Sourcing.',
            'Catálogo y carrito no necesitan Event Sourcing.',
          ] },
        ],
      },
      {
        heading: 'Fallos',
        expone: 'Cristian Felipe Correa Tamayo',
        blocks: [
          { type: 'cards', items: [
            { title: 'Respuesta perdida', text: 'La clave de idempotencia evita un pedido duplicado.' },
            { title: 'Servicio caído', text: 'Los eventos siguen guardados; el proceso retoma en el último punto.' },
            { title: 'Evento no publicado', text: 'Patrón **outbox**: evento e intención en la misma transacción; se reintenta el envío.' },
          ] },
        ],
      },
      {
        heading: 'Saga: deshacer lo hecho',
        expone: 'Cristian Felipe Correa Tamayo',
        blocks: [
          { type: 'flow', steps: ['Se reserva el último televisor', 'La tarjeta es rechazada', 'Se libera el televisor', 'El pedido queda cancelado'] },
          { type: 'callout', text: 'Una saga no es una transacción única: cada servicio ejecuta y compensa su parte.' },
        ],
      },
      {
        heading: 'Cuándo usar cada tecnología',
        expone: 'Cristian Felipe Correa Tamayo',
        blocks: [
          { type: 'table', headers: ['Tecnología', 'Úsala cuando'], rows: [
            ['gRPC', 'Varios servicios internos necesitan hablar rápido y con contratos'],
            ['Event Sourcing', 'Necesitas historial y saber cómo llegó al estado actual'],
            ['CRUD', 'La aplicación solo consulta y actualiza datos'],
          ] },
        ],
      },
      {
        heading: 'Conclusiones',
        expone: 'Cristian Felipe Correa Tamayo',
        blocks: [
          { type: 'callout', text: 'gRPC es comunicación por contratos. Event Sourcing guarda el historial. Diseñar para que falle, no para que nunca falle.' },
        ],
      },
      {
        heading: 'Retroalimentación del docente',
        expone: 'Docente',
        blocks: [
          { type: 'list', items: [
            'gRPC no reemplaza REST automáticamente: hay alternativas como GraphQL, y depende de la necesidad.',
            'Event Sourcing es una filosofía; CQRS es un patrón de procesamiento, no de código.',
          ] },
          { type: 'callout', text: 'Correcciones: Apache (mod_http2) y nginx sí soportan HTTP/2 y gRPC. JSON usa UTF-8: un carácter ASCII ocupa 1 byte. Binario es más eficiente, pero menos legible.' },
        ],
      },
    ],
    relacionadas: [
      { label: 'Clase 12 · Binder, con o sin estado', to: '/clases/12' },
      { label: 'Clase 13 · Comportamiento ante fallo', to: '/clases/13' },
      { label: 'Clase 15 · Paso de mensajes y sockets', to: '/clases/15' },
      { label: 'Clase 16 · Colas de mensajes y RPC', to: '/clases/16' },
      { label: 'Clase 17 · RMI, CORBA y servicios web', to: '/clases/17' },
    ],
  },
];

export const getExposicionAlumno = (slug: string | undefined) =>
  exposicionesAlumnos.find((e) => e.slug === slug);
