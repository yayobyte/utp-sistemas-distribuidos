import type { ExposicionAlumno } from './exposicionesAlumnos.data.d';

/**
 * Exposiciones de estudiantes (sesiones del 12, 19 y 24 de noviembre de 2026).
 * Contenido resumido a partir de las transcripciones en expocisiones/.
 * Los nombres de los integrantes son las etiquetas de la transcripción.
 */
export const exposicionesAlumnos: ExposicionAlumno[] = [
  {
    slug: 'criptomonedas',
    menuLabel: 'Criptomonedas',
    menuMeta: 'Consenso y blockchain · 12 nov',
    title: 'Criptomonedas como sistema distribuido',
    date: '12 de noviembre de 2026',
    equipo: 'Equipo de 5 integrantes',
    idea: 'Cómo logran miles de computadoras que no se conocen ni confían entre sí ponerse de acuerdo sobre quién tiene qué, sin un banco central. El equipo analiza la criptomoneda como sistema distribuido, no como inversión.',
    keyTerms: [
      'Doble gasto', 'Ledger replicado', 'Hash', 'Clave privada', 'UTXO', 'Árbol de Merkle',
      'Mempool', 'Consenso', 'Prueba de trabajo', 'Prueba de participación', 'Bizantino',
    ],
    sections: [
      {
        heading: 'Pregunta guía e introducción',
        expone: 'Student22',
        blocks: [
          { type: 'p', text: 'Toda la exposición responde una pregunta: **¿cómo se ponen de acuerdo miles de computadoras que no se conocen y pueden mentir, sobre quién tiene qué, sin un banco central?**' },
          { type: 'callout', text: 'Definición del equipo: una criptomoneda es un **dinero digital cuyo registro es un libro contable (ledger) replicado y mantenido por consenso entre pares**.' },
          { type: 'list', items: [
            'Plan: contexto e historia → arquitectura y acoplamiento → transparencias, bloques y Merkle → sincronización y consenso → fallos, escalabilidad y conclusiones.',
          ] },
        ],
      },
      {
        heading: 'El problema: el doble gasto',
        expone: 'Student22',
        blocks: [
          { type: 'p', text: 'Copiar un archivo digital no cuesta nada, así que un dinero digital podría gastarse dos veces: enviar la misma moneda a dos personas distintas.' },
          { type: 'p', text: 'Con un banco, un único libro contable detecta el segundo pago y lo rechaza. Eso funciona, pero depende de que el banco esté bien administrado y auditado.' },
          { type: 'p', text: 'La propuesta de las criptomonedas: en vez de un libro único, miles de nodos con una copia completa. El reto es acordar **el orden** de las transacciones, es decir, quién llegó primero.' },
        ],
      },
      {
        heading: 'Historia: ideas de 40 años antes de Bitcoin',
        expone: 'Student22',
        blocks: [
          { type: 'table', headers: ['Año', 'Propuesta', 'Idea clave'], rows: [
            ['1983', 'David Chaum', 'Dinero electrónico con firmas ciegas; todavía necesita un banco central.'],
            ['1991', 'Haber y Stornetta', 'Sellos de tiempo encadenados: cada sello queda atado al anterior. Es la base de la cadena de bloques.'],
            ['1997', 'Adam Back (Hashcash)', 'Un cálculo costoso para frenar el spam: antecesor de la prueba de trabajo.'],
            ['1998', 'Wei Dai (B-money) y Nick Szabo (Bit Gold)', 'Dinero electrónico sin autoridad central.'],
            ['2008', 'Satoshi Nakamoto', 'Documento técnico de nueve páginas que describe Bitcoin.'],
            ['2009', 'Bloque génesis', 'Nace la cadena. Su mensaje alude al rescate de los bancos.'],
            ['2015', 'Ethereum', 'Contratos inteligentes: programas que se ejecutan dentro de la cadena.'],
            ['2022', 'The Merge', 'Ethereum abandona la prueba de trabajo y pasa a la prueba de participación.'],
          ] },
          { type: 'p', text: 'Idea central: Bitcoin no inventó el blockchain. Juntó piezas que venían de décadas de investigación y las convirtió en una moneda.' },
        ],
      },
      {
        heading: 'Conceptos básicos: hash, claves y libro de cuentas',
        expone: 'Student22',
        blocks: [
          { type: 'p', text: '**Hash:** función que recibe cualquier dato y devuelve siempre un valor de 256 bits. Bitcoin usa SHA-256 y Ethereum usa Keccak-256. Cambiar una sola letra cambia por completo el resultado. Si alguien altera una transacción antigua, el hash cambia y los demás nodos lo detectan; la reparación viene de otra copia.' },
          { type: 'p', text: '**Claves, firmas y direcciones:** no hay usuario ni contraseña. La clave privada (256 bits) produce la clave pública mediante curva elíptica; de la pública se deriva la dirección con un hash. El camino es de un solo sentido.' },
          { type: 'list', items: [
            'La **firma digital** prueba que quien tiene la clave privada autorizó la transacción, y cualquiera la verifica con la clave pública sin revelar la privada.',
            'La **wallet** no guarda monedas: guarda claves. Si se pierde la clave privada, se pierde el dinero, porque no hay contraseña de recuperación.',
            'Autenticación sin servidor: quien controla la clave privada controla los fondos, sin una cuenta en un servidor central.',
          ] },
          { type: 'p', text: '**Libro de cuentas:** Bitcoin usa **UTXO** (salidas no gastadas). Funciona como los billetes: no se pueden partir, así que se entrega el billete completo y el cambio vuelve como una nueva salida. Ejemplo del equipo: 0,6 + 0,5 = 1,1; se pagan 1 y regresan 0,09 de cambio, y 0,01 queda como comisión para el minero. Ethereum usa **cuentas con saldo** y un contador de transacciones (**nonce**) que impide repetir una misma orden. En ambos modelos, el doble gasto se rechaza.' },
        ],
      },
      {
        heading: 'Plataforma: minería, contratos, tokens y CBDC',
        expone: 'Student22',
        blocks: [
          { type: 'cards', items: [
            { title: 'Minería', text: 'Nodos que compiten por proponer el siguiente bloque. El ganador recibe una recompensa.' },
            { title: 'Contratos inteligentes', text: 'Programas guardados en la cadena. Todos los nodos los ejecutan igual y llegan al mismo resultado; por ejemplo, liberar un pago solo si se cumple una condición.' },
            { title: 'Tokens y stablecoins', text: 'Activos creados por contratos inteligentes. Las stablecoins buscan seguir el precio de una moneda normal, como el dólar.' },
            { title: 'CBDC', text: 'Moneda digital emitida por un banco central. Usa una tecnología parecida, pero con un único emisor que controla el libro, así que la parte central es explícita.' },
          ] },
        ],
      },
      {
        heading: 'Contexto en Colombia',
        expone: 'Student22',
        blocks: [
          { type: 'list', items: [
            'El Banco de la República y la Superintendencia Financiera han dicho que las criptomonedas **no son moneda de curso legal**: nadie está obligado a recibirlas como pago.',
            'Entre 2020 y 2024, la Superfinanciera tuvo un sandbox (piloto) para probar qué bancos y plataformas podían trabajar juntos.',
            'La DIAN exige reportar las operaciones con criptoactivos, así que la autoridad tributaria puede verlas.',
          ] },
        ],
      },
      {
        heading: 'Arquitectura: nodos, P2P y acoplamiento',
        expone: 'Student14',
        blocks: [
          { type: 'p', text: 'Se analiza con los modelos vistos en clase (cliente-servidor, P2P, maestro-esclavo, maestro-trabajador y editor-suscriptor) y con los dos ejes de acoplamiento: espacial y temporal.' },
          { type: 'p', text: 'El modelo dominante es **peer-to-peer**: cada nodo es cliente y servidor a la vez, y no hay un jefe. Pero el arranque no es P2P puro: un nodo nuevo consulta una **semilla DNS**, un servidor conocido que entrega direcciones IP iniciales. Si la semilla cae, los nodos ya conectados siguen funcionando.' },
          { type: 'table', headers: ['Rol del nodo', 'Qué hace'], rows: [
            ['Nodo completo', 'Valida cada regla por sí mismo y guarda la cadena completa.'],
            ['Nodo podado', 'Valida todo, pero borra bloques viejos para ahorrar disco.'],
            ['Nodo de archivo', 'Guarda todos los estados históricos.'],
            ['Nodo ligero (SPV)', 'Guarda solo cabeceras y pide pruebas de Merkle a un nodo completo. Es el típico de los celulares.'],
            ['Minero o validador', 'Propone bloques: prueba de trabajo (Bitcoin) o prueba de participación (Ethereum).'],
          ] },
          { type: 'p', text: 'Bitcoin es una red **no estructurada**: los bloques se difunden por inundación, como un chisme. Ethereum usa una **tabla hash distribuida (DHT)** solo para encontrar pares; el libro no se guarda allí. Cada nodo de Ethereum corre dos programas: un cliente de ejecución y un cliente de consenso.' },
          { type: 'table', headers: ['Interacción', 'Clasificación del equipo', 'Acoplamiento'], rows: [
            ['Propagar bloques y transacciones', 'Peer-to-peer (no hay jefe ni broker)', 'Espacial: alto pero flexible (los vecinos cambian). Temporal: flexible (al volver se pone al día).'],
            ['Wallet ↔ proveedor RPC', 'Cliente-servidor (JSON-RPC)', 'Espacial: alto (conoce al proveedor). Temporal: alto (pregunta y respuesta síncrona).'],
            ['Minero ↔ pool (protocolo Stratum)', 'Maestro-trabajador', 'Espacial: alto. Temporal: flexible (si un minero se desconecta, el pool sigue).'],
            ['Eventos de contratos inteligentes', 'Editor-suscriptor', 'Espacial: bajo. Temporal: alto (si te desconectas, pierdes el evento salvo que lo leas después).'],
          ] },
          { type: 'callout', text: 'Conclusión del equipo: la red está **repartida técnicamente** (miles de procesos en miles de máquinas), pero el **poder de decisión está concentrado** en pocos mineros, pools y clientes.' },
        ],
      },
      {
        heading: 'Transparencias: qué oculta la red al usuario',
        expone: 'Student4',
        blocks: [
          { type: 'p', text: 'Una transparencia es esconder al usuario que el sistema está repartido en muchas máquinas. El equipo evaluó las siete de Tanenbaum; la columna de "se cumple" es un juicio propio.' },
          { type: 'table', headers: ['Transparencia', '¿Se cumple?', 'Ejemplo en criptomonedas'], rows: [
            ['Acceso', 'Sí', 'Distintos nodos (Geth, Nethermind, etc.) hablan el mismo idioma hacia afuera: JSON-RPC.'],
            ['Ubicación', 'Sí', 'La dirección no dice en qué nodo vive el saldo; el saldo está en todos los nodos completos.'],
            ['Reubicación', 'Parcial', 'Si el nodo se cae, la misma transacción firmada se envía por otro nodo, pero el usuario debe reintentar.'],
            ['Migración', 'Sí', 'La cuenta es la clave: si cambias de billetera o de nodo, la dirección sigue igual.'],
            ['Replicación', 'Sí, con matiz', 'Hay miles de copias y el usuario no sabe en cuál habla, pero todas deben coincidir.'],
            ['Concurrencia', 'Sí', 'Miles de transacciones esperan en la mempool y luego se ordenan dentro de los bloques.'],
            ['Fallos', 'Parcial', 'La red sigue funcionando, pero el usuario ve transacciones pendientes o con pocas confirmaciones. No se puede distinguir un nodo lento de uno caído.'],
          ] },
        ],
      },
      {
        heading: 'Bloques, Merkle y la vida de una transacción',
        expone: 'Student4',
        blocks: [
          { type: 'p', text: 'Un bloque tiene dos partes: la **lista de transacciones** (quién pagó a quién) y la **cabecera**, con la huella (hash) del bloque anterior, la raíz del árbol de Merkle, la fecha y hora, y el nonce de la prueba de trabajo.' },
          { type: 'p', text: 'Como cada bloque guarda la huella del anterior, alterar una transacción vieja cambia su resumen, luego la cabecera y los hashes de todos los bloques posteriores. Por eso la cadena es difícil de modificar.' },
          { type: 'p', text: '**Árbol de Merkle:** se calcula el hash de cada transacción, se combinan de a dos, y así hasta llegar a una sola **raíz**. Para probar que una transacción está en el bloque basta la raíz y las ramas necesarias, sin descargar todo el bloque.' },
          { type: 'list', items: [
            '**1. Firma:** Alicia firma el pago con su clave privada desde la billetera.',
            '**2. Difusión:** la transacción viaja de nodo en nodo, como un chisme (red P2P).',
            '**3. Espera:** llega a la mempool, la sala de espera de los nodos.',
            '**4. Inclusión:** un minero (o validador, en Ethereum) la mete en un bloque; el bloque se difunde y todos lo agregan a su copia.',
            '**5. Confirmaciones:** cada bloque nuevo encima suma una confirmación. Cuantas más haya, más difícil es revertir la transacción.',
          ] },
          { type: 'p', text: 'En IPFS y en la cadena, los datos se piden **por su hash** (como pedir un libro por su ISBN, no por la estantería). Con NFS se pide por ubicación: si el servidor cae, el archivo se pierde.' },
        ],
      },
      {
        heading: 'Sincronización: no hay reloj global',
        expone: 'Student27',
        blocks: [
          { type: 'p', text: 'Ningún reloj es perfecto. Vistos en clase: **Cristian** (preguntar la hora a un servidor de referencia) y **Berkeley** (un coordinador promedia las horas y ajusta a cada uno). Ambos suponen alguien confiable. En una red pública nadie garantiza que el servidor o el coordinador no mienta.' },
          { type: 'callout', text: 'Solución de las criptomonedas: no ponerse de acuerdo en **la hora exacta**, sino en **el orden de los eventos**.' },
          { type: 'p', text: '**"Sucedió antes" de Lamport (1978):** es un orden parcial. Dos eventos en máquinas que no se comunican no se pueden comparar. En la cadena, la **altura del bloque** funciona como reloj lógico: el bloque 101 va después del 100, sin mirar ningún reloj.' },
          { type: 'p', text: '**Cómo Bitcoin trata el tiempo:** un nodo acepta la marca de tiempo de un bloque si es mayor que la mediana de los últimos 11 bloques y no está más de 2 horas adelante de su reloj local. Hasta la versión 27.0 (2024) usaba el reloj de los vecinos, pero se retiró porque un vecino mentiroso podía desplazar ese promedio. La dificultad se ajusta cada 2016 bloques para que salga uno cada 10 minutos aprox.' },
          { type: 'p', text: '**Bifurcaciones:** si dos mineros encuentran bloques casi al mismo tiempo, la red se parte en dos ramas. Se sigue la rama con más trabajo acumulado; el bloque perdedor queda **huérfano** y sus transacciones vuelven a la mempool.' },
          { type: 'cards', items: [
            { title: 'Bizantino (Lamport, 1982)', text: 'Para tolerar f nodos que mienten se necesitan al menos 3f+1 nodos: más de dos tercios deben ser honestos.' },
            { title: 'FLP (1985)', text: 'En un sistema asíncrono, donde los mensajes pueden demorarse sin límite, basta un fallo para que no exista consenso determinista garantizado. El equipo lo presentó como síncrono; el término correcto es asíncrono.' },
            { title: 'CAP', text: 'Si la red se parte, el sistema debe elegir entre consistencia y disponibilidad.' },
          ] },
          { type: 'p', text: '**Elegir líderes sin lista de miembros:** en una red abierta no se puede confiar en identificadores, porque un atacante puede crear muchas identidades falsas (ataque **Sybil**; el equipo lo llamó "civil"). Por eso se usa un recurso escaso: en prueba de trabajo, el primero que resuelve el cálculo propone el bloque; en prueba de participación, un sorteo ponderado por el depósito.' },
          { type: 'table', headers: ['', 'Prueba de trabajo (Bitcoin)', 'Prueba de participación (Ethereum)', 'PBFT', 'Raft'], rows: [
            ['Fallos que tolera', 'Bizantinos, si la mayoría del poder de cómputo es honesta', 'Bizantinos, con 2/3 del depósito honesto', 'Bizantinos (3f+1)', 'Solo caídas (mayoría)'],
            ['Finalidad', 'Probabilística: cada bloque nuevo hace más seguro el anterior', 'Determinista al cerrar la votación', 'Determinista', 'Determinista'],
            ['Permisos', 'Sin permiso (red abierta)', 'Sin permiso', 'Con permiso', 'Con permiso'],
            ['Energía', 'Muy alta', 'Baja', 'Baja', 'Baja'],
          ] },
          { type: 'callout', text: 'Conclusión del equipo: no hay un protocolo mejor. Cuanta más apertura, más energía o más tiempo se necesita para estar seguros.' },
        ],
      },
      {
        heading: 'Fallos: modelos, defensas y casos reales',
        expone: 'Student11',
        blocks: [
          { type: 'p', text: 'Los cinco modelos de fallo son de Tanenbaum (capítulo 8). Los ejemplos son del equipo:' },
          { type: 'table', headers: ['Tipo de fallo', 'Qué pasa', 'Ejemplo en criptomonedas'], rows: [
            ['Caída (crash)', 'El nodo se apaga y deja de responder.', 'Se va la luz, se daña el disco o se cierra el programa.'],
            ['Omisión', 'Sigue encendido, pero no hace su trabajo.', 'Un nodo recibe un bloque y no lo reenvía; un validador no vota.'],
            ['Temporización', 'Responde bien, pero tarde.', 'En Ethereum cada turno (slot) dura 12 s; un voto que llega después ya no sirve.'],
            ['Respuesta', 'Responde a tiempo, pero mal.', 'Un servidor RPC le dice a la billetera un saldo que no es real.'],
            ['Arbitrario (bizantino)', 'Cualquier comportamiento, incluso mentir a propósito.', 'Un validador firma dos bloques distintos para el mismo turno; ataque del 51%.'],
          ] },
          { type: 'p', text: 'Una cadena pública es una red abierta: cualquiera puede conectarse. Por eso se diseña para el **peor caso**, que algún participante mienta a propósito.' },
          { type: 'p', text: 'Según Tanenbaum, la tolerancia a fallos se logra con redundancia. Las criptomonedas usan los tres tipos:' },
          { type: 'cards', items: [
            { title: 'Redundancia de información', text: 'El hash y la raíz de Merkle detectan cualquier cambio. Solo detectan el daño: la reparación viene de pedir una copia sana a otro nodo.' },
            { title: 'Redundancia de tiempo', text: 'Reintentar las transacciones y esperar confirmaciones antes de dar por hecho un pago.' },
            { title: 'Redundancia física', text: 'Miles de nodos completos guardan la misma copia del libro. Si se apagan 100, quedan miles.' },
          ] },
          { type: 'callout', text: 'Número de nodos según el tipo de fallo (notación k del equipo): con caídas basta k+1 copias; para votar frente a mentiras, 2k+1; para acordar el orden frente a bizantinos, 3k+1.' },
        ],
      },
      {
        heading: 'Casos reales de fallos (2010–2025)',
        expone: 'Student11',
        blocks: [
          { type: 'table', headers: ['Año', 'Qué pasó', 'Tipo de fallo'], rows: [
            ['2010', 'Bitcoin: un error de desbordamiento numérico creó monedas de la nada (bloque 74.638). Se corrigió con una nueva versión del software.', 'Respuesta'],
            ['2013', 'La red se partió en dos: versiones distintas del software aceptaban reglas diferentes, y un bloque grande fue aceptado por unos y rechazado por otros. Fue un error, no un ataque.', 'Respuesta (error de software)'],
            ['2016', 'The DAO, un contrato inteligente de Ethereum con un error, permitió extraer fondos. La comunidad hizo un hard fork para devolverlos; la cadena original siguió como Ethereum Classic.', 'Software (contrato con error)'],
            ['2020', 'Ataque del 51% a Ethereum Classic: alguien con mayoría del poder de cómputo reescribió bloques.', 'Arbitrario (bizantino)'],
            ['2020', 'Caída de Infura, un proveedor RPC muy usado: la cadena siguió, pero wallets y exchanges se quedaron sin servicio.', 'Caída de un proveedor'],
            ['2022', 'Robo del puente de Ronin (puente entre cadenas): pocas claves custodiaban los fondos.', 'Arbitrario (claves comprometidas)'],
            ['2025', 'Bybit (21 de febrero): robo cercano a USD 1.500 millones. La cadena no falló: se comprometió la laptop de un desarrollador.', 'Arbitrario, en el borde del sistema'],
          ] },
        ],
      },
      {
        heading: 'Puntos únicos de fallo en el ecosistema',
        expone: 'Student11',
        blocks: [
          { type: 'p', text: 'El protocolo peer-to-peer no tiene un punto único de fallo, pero el ecosistema real sí tiene varios:' },
          { type: 'table', headers: ['Componente', 'Riesgo', 'Solución propuesta'], rows: [
            ['Proveedor RPC único (ej. Infura)', 'Si cae, la billetera no ve la red aunque la red esté sana.', 'Usar varios proveedores a la vez (réplica activa).'],
            ['Pools de minería', 'Tres pools deciden cerca del 62% de los bloques de Bitcoin (dato del equipo).', 'Poder cambiar de pool en caliente sin costo.'],
            ['Puentes entre cadenas', 'Pocas claves custodian muchos fondos.', 'Más firmantes, y que sean independientes.'],
            ['Cliente dominante', 'Geth corre en 43–50% de los nodos de ejecución de Ethereum: un bug afectaría a la mitad de la red.', 'Diversidad de clientes.'],
          ] },
          { type: 'callout', text: 'Pregunta que deja el equipo: ¿es realmente descentralizado algo que depende de tres pools y de un proveedor RPC?' },
        ],
      },
      {
        heading: 'Trilema, escalabilidad y energía',
        expone: 'Student11',
        blocks: [
          { type: 'p', text: 'Vitalik Buterin planteó el **trilema**: una cadena quiere ser descentralizada, segura y escalable, pero en la práctica hay que sacrificar una. Bitcoin prioriza descentralización y seguridad, a costa de velocidad: unas 7 transacciones por segundo, frente a 22–24 de Ethereum (cifras del equipo).' },
          { type: 'p', text: 'Subir el tamaño de bloque exige más disco y ancho de banda. Entonces menos personas pueden correr un nodo y la red se centraliza.' },
          { type: 'p', text: 'La salida actual es el **escalado por capas**: la cadena principal da la seguridad y capas como Lightning (Bitcoin) o los rollups (Ethereum) procesan el volumen y publican solo el resultado. El equipo lo comparó con la cuenta de una tienda de barrio: se anota todo en un cuaderno y se paga una vez al mes.' },
          { type: 'p', text: '**Energía:** según el equipo, Bitcoin consume unos 165 TWh al año (índice de Cambridge). Ethereum redujo su consumo más de 99% al pasar a prueba de participación. La prueba de trabajo convierte energía en seguridad: atacar la red exige gastar más electricidad que todos los honestos juntos. Ese es el precio de un consenso abierto entre desconocidos.' },
        ],
      },
      {
        heading: 'Conclusiones del equipo',
        expone: 'Student11',
        blocks: [
          { type: 'table', headers: ['Aspecto', 'Conclusión'], rows: [
            ['Arquitectura', 'P2P en la operación, pero con el arranque (semillas) y el borde (proveedores, pools) centralizados.'],
            ['Acoplamiento', 'Flexible entre pares; alto entre la wallet y el proveedor RPC.'],
            ['Transparencia', 'Oculta ubicación y migración, pero expone la **finalidad** a propósito: el usuario sabe cuándo su pago es seguro.'],
            ['Componentes', 'Ledger replicado, bloques encadenados por hash, árbol de Merkle y mempool.'],
            ['Sincronización', 'Orden lógico en vez de un reloj común, con consenso bizantino.'],
            ['Fallos', 'Diseñado para fallos arbitrarios; los puntos débiles están en el borde, no en el protocolo.'],
          ] },
          { type: 'callout', text: 'Idea final: las piezas (hash, firmas, Merkle, consenso) existían desde los años 80 y 90. Lo nuevo de Bitcoin fue lograr un **consenso abierto entre nodos que no se conocen y no pueden hacerse trampa**.' },
        ],
      },
      {
        heading: 'Retroalimentación del docente',
        expone: 'Docente',
        blocks: [
          { type: 'list', items: [
            'Buena profundidad y buen manejo del tiempo: usaron la hora y media asignada.',
            'Se notó que algunas partes se leían de las diapositivas; se recomienda preparar un guion propio.',
            'Los algoritmos de consenso y el problema bizantino corresponden al **Parcial 3** y aún no se habían visto en clase. El equipo los investigó por su cuenta; el docente pidió profundizarlos antes de darlos por conocidos.',
            'Compartir las diapositivas en Classroom, como anuncio, para que sirvan de referencia a toda la clase.',
          ] },
        ],
      },
    ],
    relacionadas: [
      { label: 'Clase 1 · ¿Por qué sistemas distribuidos?', to: '/clases/1' },
      { label: 'Clase 6 · Los cinco objetivos de un sistema distribuido', to: '/clases/6' },
      { label: 'Clase 7 · Arquitecturas y acoplamiento', to: '/clases/7' },
      { label: 'Clase 10 · Alta disponibilidad, replicación y código móvil', to: '/clases/10' },
      { label: 'Clase 13 · Comportamiento ante fallo y Editor-Suscriptor', to: '/clases/13' },
    ],
  },
  {
    slug: 'contenedores',
    menuLabel: 'Contenedores y Kubernetes',
    menuMeta: 'Docker y orquestación · 19 nov',
    title: 'Contenedores, Docker y Kubernetes',
    date: '19 de noviembre de 2026',
    equipo: 'Equipo de 5 integrantes',
    idea: 'Por qué los contenedores resuelven el problema de "en mi computador sí funciona", cómo los organiza Kubernetes en un clúster y cómo se comporta un sistema real en producción.',
    keyTerms: [
      'Contenedor', 'Imagen', 'Dockerfile', 'Namespaces y cgroups', 'OCI', 'Demonio',
      'Clúster', 'Plano de control', 'Pod', 'Deployment', 'Service', 'Reconciliación', 'Helm', 'Prometheus', 'Istio',
    ],
    sections: [
      {
        heading: 'El problema: entornos distintos',
        expone: 'Student25',
        blocks: [
          { type: 'p', text: 'Las aplicaciones corren en muchos servidores con software distinto. Un programa que funciona en un computador puede fallar en otro por dependencias o versiones incompatibles. Los **contenedores** empaquetan la aplicación con sus dependencias, y **Kubernetes** administra esos contenedores a gran escala.' },
          { type: 'list', items: [
            '**Dependencias incompatibles:** librerías o versiones de lenguaje que no corresponden con lo que la aplicación necesita.',
            '**Hardware subutilizado:** un servidor potente con una sola aplicación, o un servidor débil saturado con muchas.',
            '**Despliegues lentos:** instalar librería por librería, versión por versión, en cada máquina.',
          ] },
        ],
      },
      {
        heading: 'Contenedores frente a máquinas virtuales',
        expone: 'Student25',
        blocks: [
          { type: 'table', headers: ['', 'Máquina virtual', 'Contenedor'], rows: [
            ['Qué virtualiza', 'Un computador completo, con su propio sistema operativo', 'Comparte el kernel del sistema operativo anfitrión'],
            ['Consumo', 'Alto: RAM, disco y CPU propios', 'Ligero'],
            ['Arranque', 'Lento: arranca un sistema operativo completo', 'Casi inmediato'],
            ['Aislamiento', 'Muy fuerte', 'Lógico (namespaces y cgroups)'],
          ] },
          { type: 'p', text: 'Anatomía de un contenedor: un **motor** (Docker o Podman) que lo gestiona, el sistema operativo compartido y el hardware debajo.' },
          { type: 'cards', items: [
            { title: 'Namespaces', text: 'Aíslan lo que cada contenedor ve: sus procesos, su red y su sistema de archivos.' },
            { title: 'cgroups', text: 'Limitan cuánta CPU y memoria puede usar cada contenedor.' },
            { title: 'Imágenes inmutables', text: 'La imagen se construye una vez y se instala en cualquier servidor sin modificarla. Si se necesita un cambio, se crea una nueva versión.' },
            { title: 'Portabilidad', text: 'Como la imagen no cambia, la misma aplicación corre igual en desarrollo, pruebas y producción.' },
          ] },
          { type: 'callout', text: 'Precisión: el equipo describió namespaces y cgroups como "asignar" y "delimitar" memoria. En Linux, los namespaces aíslan la vista del sistema y los cgroups limitan el uso de recursos.' },
        ],
      },
      {
        heading: 'Docker: el estándar de los contenedores',
        expone: 'Student18',
        blocks: [
          { type: 'p', text: 'Antes de Docker existían contenedores (Linux Containers, Solaris), pero orientados a virtualizar sistemas operativos completos. Docker los popularizó para empaquetar **aplicaciones**, con una interfaz pensada para desarrolladores.' },
          { type: 'list', items: [
            '**Dockerfile:** archivo sin extensión que describe cómo construir la aplicación: sistema base, carpetas y comandos. Al ejecutarlo se genera una **imagen**.',
            'De una misma imagen se pueden crear varios contenedores (desarrollo, pruebas, producción), cambiando puertos o variables de entorno.',
            'Comandos como `docker pull` y `docker push` para bajar y subir imágenes.',
          ] },
          { type: 'p', text: 'Casos de uso que menciona el equipo: **microservicios** (aislar funciones críticas, como pagos, y darles más recursos), **integración y despliegue continuos** (sin conflictos de dependencias), **modernización** de aplicaciones antiguas y **machine learning** (fijar versiones de Python, NumPy o pandas).' },
        ],
      },
      {
        heading: 'Más allá de Docker: estandarización y motores',
        expone: 'Student18',
        blocks: [
          { type: 'p', text: 'Docker tenía un **demonio central** que gestionaba todos los contenedores. Desde sistemas distribuidos, ese demonio es un **punto único de fallo**: si se cae, todos los contenedores quedan sin administrar.' },
          { type: 'p', text: 'Para estandarizar, la **Open Container Initiative (OCI)**, bajo la Linux Foundation y creada en 2015, reunió a varios fabricantes, incluido Docker, y definió el formato de las imágenes y del entorno de ejecución.' },
          { type: 'table', headers: ['Alternativa', 'Idea principal'], rows: [
            ['Podman', 'Sin demonio central: cada contenedor es hijo directo del comando que lo lanza. Si uno falla, solo cae ese. Por defecto corre **rootless** (sin el usuario root).'],
            ['containerd', 'Motor de ejecución que usan Kubernetes y otras herramientas. Nació como componente del motor de Docker.'],
            ['CRI-O', 'Motor pensado para Kubernetes y OpenShift.'],
          ] },
          { type: 'callout', text: 'Precisión: el equipo dijo que el motor de ejecución estándar "es de 2015". En 2015 la OCI estandarizó el formato de imagen y el runtime; containerd es el motor que hoy usa Kubernetes.' },
        ],
      },
      {
        heading: 'Cuando hay miles de contenedores',
        expone: 'Student18',
        blocks: [
          { type: 'p', text: 'Con cientos o miles de contenedores en producción, revisar su estado, sus puertos y su rendimiento a mano se vuelve imposible. Esa necesidad da paso a la **orquestación**, que es lo que hace Kubernetes.' },
        ],
      },
      {
        heading: 'Kubernetes: qué resuelve',
        expone: 'Student21',
        blocks: [
          { type: 'p', text: 'Kubernetes es una plataforma de código abierto para **automatizar el despliegue, el escalado y la administración** de aplicaciones en contenedores. No solo los inicia: también supervisa su funcionamiento y reemplaza lo que falla.' },
          { type: 'p', text: 'Ejemplo: una tienda que pasa de 100 a 1.000 usuarios necesita más instancias. Kubernetes reparte las instancias entre los recursos disponibles del **clúster**, un conjunto de máquinas que trabajan como un solo sistema.' },
        ],
      },
      {
        heading: 'Arquitectura: plano de control y nodos de trabajo',
        expone: 'Student21',
        blocks: [
          { type: 'table', headers: ['Componente', 'Función'], rows: [
            ['Plano de control (control plane)', 'El "cerebro" del clúster: administra el estado general y toma decisiones.'],
            ['API Server', 'Punto central de comunicación. Recibe, valida y guarda las solicitudes; los demás componentes se comunican a través de él.'],
            ['Scheduler (planificador)', 'Decide en qué nodo se ejecuta cada pod, según los recursos disponibles y las restricciones.'],
            ['Controladores', 'Comparan el estado real con el estado deseado y actúan para corregir las diferencias.'],
            ['Nodos de trabajo (workers)', 'Las máquinas que ejecutan las aplicaciones. No tienen que ser iguales.'],
            ['kubelet', 'Agente de cada nodo: asegura que los pods asignados estén funcionando como se indicó.'],
            ['Entorno de ejecución', 'Ejecuta los contenedores (containerd, CRI-O, etc.).'],
          ] },
          { type: 'p', text: 'Ejemplo del equipo: un clúster de cinco servidores que debe ejecutar 10 instancias. El plano de control decide cómo repartirlas según los recursos de cada máquina.' },
        ],
      },
      {
        heading: 'Pods, deployments y services',
        expone: 'Student21',
        blocks: [
          { type: 'cards', items: [
            { title: 'Pod', text: 'La unidad más pequeña. Contiene uno o varios contenedores (lo habitual es uno) que comparten red y almacenamiento. Es efímero: puede reemplazarse y cambiar de IP.' },
            { title: 'Deployment', text: 'Declara cuántas réplicas (pods) se quieren y qué versión de la imagen usar. Si un pod falla, crea otro para mantener la cantidad deseada. Escalar es cambiar ese número.' },
            { title: 'Service', text: 'Punto de acceso estable para un conjunto de pods. Reparte las solicitudes entre las instancias disponibles, aunque los pods cambien.' },
          ] },
          { type: 'p', text: 'Relación: el deployment define cuántas instancias y con qué versión; los pods ejecutan la aplicación; el service permite llegar a ellos de forma estable.' },
        ],
      },
      {
        heading: 'Gestión declarativa y reconciliación',
        expone: 'Student21',
        blocks: [
          { type: 'table', headers: ['Imperativo (pasos)', 'Declarativo (Kubernetes)'], rows: [
            ['Se indican los pasos: instalar, configurar, iniciar, verificar.', 'Se declara el estado final: "3 instancias con esta imagen".'],
            ['Si un paso falla a la mitad, hay que detectar dónde quedó y continuar a mano.', 'Los controladores comparan de forma continua el estado real con el deseado.'],
            ['Repetirlo en 10 servidores exige que todos reciban exactamente los mismos pasos.', 'Una misma configuración en archivos sirve para desarrollo, pruebas y producción.'],
          ] },
          { type: 'p', text: '**Reconciliación:** si se piden 5 instancias y solo hay 4 funcionando, el sistema crea la que falta. No resuelve cualquier fallo: si un servidor pierde toda la conexión, faltan recursos o la aplicación tiene un error interno, Kubernetes no lo arregla solo.' },
        ],
      },
      {
        heading: 'Producción: escalado automático',
        expone: 'Student20',
        blocks: [
          { type: 'p', text: 'En producción la carga cambia cada hora. Kubernetes escala según el consumo real de CPU y memoria, no según un horario fijo. El equipo mostró un ciclo de un día: madrugada (10%), mañana (45%), hora pico (98%) y tarde (20%).' },
          { type: 'list', items: [
            'Un agente en cada servidor mide en tiempo real el consumo de CPU y memoria.',
            'Los datos se envían a un medidor central del clúster.',
            'El **Horizontal Pod Autoscaler** revisa el medidor cada 15 segundos y calcula cuántas réplicas hacen falta.',
            'Los porcentajes se miden sobre los **requests** (la reserva que cada contenedor declara), no sobre toda la máquina física.',
            'Al bajar la carga, espera unos 5 minutos antes de apagar réplicas, para no encender y apagar sin parar.',
            'Si ya no caben más pods en los servidores, el **Cluster Autoscaler** pide más máquinas virtuales al proveedor.',
          ] },
        ],
      },
      {
        heading: 'Ecosistema: Helm, Prometheus e Istio',
        expone: 'Student20',
        blocks: [
          { type: 'cards', items: [
            { title: 'Helm', text: 'Gestor de paquetes para Kubernetes: una plantilla (chart) y un archivo de valores para cambiar solo lo necesario en cada entorno. Guarda el historial y permite volver a una versión anterior con un comando.' },
            { title: 'Prometheus', text: 'Monitoreo centralizado con historial de series de tiempo. A diferencia del medidor del autoescalado, sirve para analizar tendencias y mandar alertas (correo, Slack) antes de que algo se caiga.' },
            { title: 'Istio', text: 'Malla de servicios (service mesh): un proxy junto a cada contenedor cifra el tráfico entre servicios sin tocar el código, y permite controlarlo; por ejemplo, enviar una versión nueva solo al 5% de los usuarios.' },
          ] },
        ],
      },
      {
        heading: 'Caso práctico: matrícula universitaria',
        expone: 'Student20',
        blocks: [
          { type: 'p', text: 'El portal de matrículas tiene poco tráfico casi todo el año, pero a las 8:00 de la mañana miles de estudiantes entran al mismo tiempo. Con servidores fijos, la página se congela.' },
          { type: 'list', items: [
            '**Antes:** Helm instala el portal con una sola plantilla, probada y sin errores de configuración.',
            '**8:00:** el consumo de CPU y RAM se dispara; Kubernetes crea réplicas en segundos.',
            '**Base de datos:** los contenedores web crecen rápido, pero la base de datos no. Un regulador de tráfico, que el equipo asoció con Istio, limita las peticiones para que la base de datos no se sature.',
            '**Vigilancia:** los ingenieros siguen los paneles de Prometheus en tiempo real.',
            '**11:30:** baja el tráfico y Kubernetes apaga las réplicas extra.',
            '**Falla de un servidor:** Kubernetes detecta que dejó de responder, lo marca como caído y mueve sus contenedores a servidores sanos. Los estudiantes no notan nada.',
          ] },
        ],
      },
      {
        heading: 'Conclusión del equipo',
        expone: 'Student20',
        blocks: [
          { type: 'callout', text: 'Contenedores empaquetan, Kubernetes orquesta, nosotros innovamos.' },
          { type: 'p', text: 'Los contenedores garantizan que el software funcione igual en cualquier lugar. Kubernetes hace el trabajo repetitivo (vigilar, repartir tráfico, crear copias). Los ingenieros se concentran en resolver problemas en vez de administrar servidores.' },
        ],
      },
      {
        heading: 'Retroalimentación del docente',
        expone: 'Docente',
        blocks: [
          { type: 'list', items: [
            'La exposición estuvo bien, con buen contenido técnico.',
            'Las diapositivas fueron **descriptivas**: solo tenían títulos. Para explicar algo, hay que dar más información: definiciones y, sobre todo, un **diagrama de flujo** que muestre qué va antes y qué después (por ejemplo, los pasos de la matrícula).',
            'Se pidió compartir las diapositivas en Classroom.',
          ] },
        ],
      },
    ],
    relacionadas: [
      { label: 'Clase 3 · Aplicaciones y modelo de computación', to: '/clases/3' },
      { label: 'Clase 4 · Responsabilidad en la nube, Edge/Fog y Autonomic', to: '/clases/4' },
      { label: 'Clase 9 · Caché, proxy, servidores jerárquicos y escalado', to: '/clases/9' },
      { label: 'Clase 12 · Aspecto 3 y 4: binder, con o sin estado, y leases', to: '/clases/12' },
      { label: 'Clase 19 · Servicio de nombres y servicio de directorio', to: '/clases/19' },
    ],
  },
  {
    slug: 'serverless',
    menuLabel: 'Serverless',
    menuMeta: 'FaaS y BaaS · 24 nov',
    title: 'Aplicaciones serverless',
    date: '24 de noviembre de 2026',
    equipo: 'Equipo de 5 integrantes',
    idea: 'Qué es serverless (funciones y backends como servicio), cómo funciona una función por dentro, cómo se comporta como sistema distribuido, qué proveedores lo ofrecen y cuándo conviene usarlo.',
    keyTerms: [
      'FaaS', 'BaaS', 'Función', 'Trigger', 'Cold start', 'Warm start', 'Stateless',
      'Escalado a cero', 'Pago por ejecución', 'Idempotencia', 'Vendor lock-in',
    ],
    sections: [
      {
        heading: 'Introducción: la analogía del restaurante',
        expone: 'Student5',
        blocks: [
          { type: 'p', text: 'La receta de la abuela es el código. Para cocinarla hace falta un local, un cocinero, una nevera y un cuarto frío: los servidores, el sistema operativo y el escalado. Serverless es alquilar esos servicios a un proveedor que los **administra**. Uno solo pone la receta.' },
          { type: 'p', text: '"Serverless" no significa que no haya servidores. Significa que **la responsabilidad de administrarlos** pasa al proveedor.' },
          { type: 'list', items: [
            'Dejar de pagar un servidor ocioso.',
            'Dimensionar sin adivinar el pico: si llegan 100 veces más clientes por una publicación, el proveedor escala.',
            'Dejar de administrar parches, seguridad y la base de datos.',
          ] },
        ],
      },
      {
        heading: 'Qué es y modelos de servicio',
        expone: 'Student5',
        blocks: [
          { type: 'p', text: 'Serverless es un modelo de computación en la nube en el que el proveedor administra servidores, escalado y mantenimiento, y el usuario entrega su código y paga por el tiempo de ejecución.' },
          { type: 'table', headers: ['Modelo', 'Qué consume el usuario', 'Ejemplos'], rows: [
            ['FaaS (Function as a Service)', 'Funciones que se ejecutan por evento', 'AWS Lambda, Azure Functions, Google Cloud Functions'],
            ['BaaS (Backend as a Service)', 'Servicios listos: base de datos, autenticación, almacenamiento', 'Firebase'],
          ] },
          { type: 'p', text: 'Breve historia: servidores propios (hasta mediados de los 2000) → máquinas virtuales (Amazon EC2, 2006) → PaaS (Google App Engine, 2008; Heroku) → FaaS (AWS Lambda, 2014). El NIST definió las capas IaaS, PaaS y SaaS en 2011. Serverless no es una capa oficial del NIST; llegó después.' },
          { type: 'table', headers: ['Modelo', 'El proveedor administra', 'El usuario administra'], rows: [
            ['Servidores propios', 'Nada', 'Todo: hardware, sistema operativo, escalado, código, seguridad'],
            ['IaaS (máquinas virtuales)', 'Hardware, red y virtualización', 'Sistema operativo, entorno de ejecución, aplicación y escalado'],
            ['PaaS (plataforma)', 'Hasta el sistema operativo y el entorno de ejecución', 'La aplicación y sus datos'],
            ['FaaS (serverless)', 'Casi todo: servidores, escalado, parches', 'Solo el código de la función'],
            ['SaaS (software terminado)', 'Todo', 'Solo usar el producto (ej. Gmail)'],
          ] },
        ],
      },
      {
        heading: 'Características del modelo',
        expone: 'Student5',
        blocks: [
          { type: 'list', items: [
            '**Cómputo separado del almacenamiento:** el código y la base de datos pueden crecer por separado.',
            '**Sin reservar recursos:** no se eligen de antemano la RAM, la CPU ni el disco.',
            '**Pago por uso:** se paga por lo que se ejecuta, no por lo que se reserva. El escalado es automático, incluso hasta cero instancias.',
          ] },
          { type: 'callout', text: 'Escalar a cero no significa que todo sea gratis: la base de datos u otros servicios asociados siguen cobrando mientras estén encendidos.' },
        ],
      },
      {
        heading: 'Por dentro: qué es una función',
        expone: 'Student9',
        blocks: [
          { type: 'p', text: 'La función es la unidad más pequeña de despliegue y de cobro. Ejemplo del equipo: recibe una lista de productos (el evento), multiplica precio por cantidad y devuelve el total. No guarda estado: no recuerda nada entre llamadas.' },
          { type: 'p', text: 'La función está "dormida" hasta que un **trigger** (disparador) la activa: un usuario pulsa un botón, se sube un archivo a un bucket, llega un pedido o un mensaje a una cola.' },
          { type: 'list', items: [
            'En AWS Lambda: límite de 15 minutos por ejecución y memoria entre 128 MB y 10 GB.',
            'Comparación del equipo: un monolito se despliega entero, un microservicio por dominio y una función por tarea.',
          ] },
        ],
      },
      {
        heading: 'Ejemplo y ciclo de vida',
        expone: 'Student9',
        blocks: [
          { type: 'p', text: 'Ejemplo: un usuario sube una foto de perfil a S3; ese evento dispara una función que crea una miniatura y termina. Si ese día hay tres fotos, la función se ejecuta tres veces, y el resto del día no existe.' },
          { type: 'list', items: [
            'La plataforma se pregunta: ¿hay una instancia libre de esta función?',
            '**Sí:** la ejecuta, responde y queda en espera (warm start).',
            '**No:** crea un entorno aislado, descarga el código, arranca el lenguaje y luego ejecuta (cold start).',
            'Si la instancia pasa un tiempo sin eventos, se destruye.',
          ] },
          { type: 'p', text: 'AWS divide la vida de una instancia en tres fases: **Init** (crea el entorno y corre el código fuera del handler; solo ocurre en un arranque en frío), **Invoke** (ejecuta la función en cada evento) y **Shutdown** (libera los recursos).' },
          { type: 'callout', text: 'Buena práctica del equipo: abrir la conexión a la base de datos **fuera** del handler. Se hace una vez en Init y se reutiliza mientras la instancia viva. Dentro del handler se abriría una conexión nueva en cada evento.' },
        ],
      },
      {
        heading: 'Cold start: el costo de la primera llamada',
        expone: 'Student9',
        blocks: [
          { type: 'table', headers: ['Escenario', 'Tiempo (ilustrativo)', 'Qué pasa'], rows: [
            ['Cold start', '≈ 600 ms', 'Crear el entorno, descargar el código, iniciar el lenguaje, correr Init y ejecutar.'],
            ['Warm start', '≈ 40 ms', 'Solo ejecutar la función en una instancia lista.'],
          ] },
          { type: 'list', items: [
            'Depende del lenguaje: Python y Node rondan 100–400 ms; Go y Rust son rápidos (binarios pequeños); Java y .NET pueden tardar de medio segundo a varios segundos.',
            'Lo agravan los paquetes grandes, la poca memoria (en muchas plataformas, menos memoria también significa menos CPU) y las redes privadas (más configuración).',
            'AWS dice que el cold start afecta a menos del 1% de las invocaciones en producción. Se nota sobre todo con poco tráfico o con picos repentinos.',
          ] },
          { type: 'p', text: '**Formas de mitigarlo:**' },
          { type: 'list', items: [
            'Paquete más liviano: menos código y menos dependencias.',
            'Más memoria: más CPU, pero cada ejecución cuesta más.',
            '**Provisioned concurrency:** mantiene instancias calientes. Resuelve casi todo, pero se paga por instancias encendidas sin tráfico, justo lo que serverless quiere evitar.',
            '**SnapStart** (Java en AWS): reanuda una "foto" del entorno ya iniciado.',
            '**Isolates** de Cloudflare Workers: arrancan en milisegundos sin crear un contenedor, a cambio de un entorno más limitado.',
            'Un ping programado que llame a la función cada pocos minutos: solución artesanal y poco confiable.',
          ] },
          { type: 'callout', text: 'Regla del equipo: el cold start importa en una API donde una persona espera la respuesta. En procesamiento en segundo plano casi no importa.' },
        ],
      },
      {
        heading: 'Escalado automático y sus límites',
        expone: 'Student9',
        blocks: [
          { type: 'p', text: 'Regla: **cada evento simultáneo recibe su propia instancia**, y sin eventos no queda ninguna. Ejemplo de una tienda en línea: a las 3 a. m., cero peticiones, cero instancias y cero costo. A mediodía, 40 peticiones y 40 instancias. Un día sin IVA, a las 8 p. m., llegan 3.000 peticiones a la vez y se levantan 3.000 instancias en paralelo. En la madrugada vuelve a cero, sin configurar balanceadores ni reglas de autoescalado.' },
          { type: 'list', items: [
            'Lambda: por defecto, hasta 1.000 ejecuciones concurrentes por región (ampliable pagando).',
            'Ritmo de crecimiento: hasta 1.000 instancias nuevas cada 10 segundos por función. Es rápido, pero no instantáneo.',
          ] },
          { type: 'callout', text: 'El problema: 3.000 instancias pueden abrir 3.000 conexiones a una base de datos relacional, y la mayoría no las soporta. La función escala bien, pero la base de datos se satura. Soluciones: un pool de conexiones (ej. RDS Proxy), una cola que amortigüe los picos o una base de datos que también escale. Hay que diseñar toda la arquitectura, no solo la función.' },
        ],
      },
      {
        heading: 'Costo: cuándo conviene',
        expone: 'Student9',
        blocks: [
          { type: 'p', text: 'El costo tiene dos partes: cuántas veces se ejecuta la función, y cuánto tiempo y memoria consume cada ejecución (GB-segundo). Precios de AWS Lambda que usa el equipo: USD 0,20 por millón de invocaciones y USD 0,0000166667 por GB-segundo, con una capa gratuita de 1 millón de invocaciones y 400.000 GB-segundo al mes.' },
          { type: 'table', headers: ['Caso', 'Carga', 'Costo aproximado'], rows: [
            ['A · Tienda pequeña', '3 millones de invocaciones al mes, 200 ms, 512 MB → 300.000 GB-s (dentro de la capa gratuita)', '≈ USD 0,40 al mes (solo se pagan las invocaciones por encima de la capa gratuita)'],
            ['B · Tráfico alto y constante', '100 millones de invocaciones al mes, mismas características → 10 millones de GB-s', '≈ USD 180 al mes. Un servidor o contenedor dedicado suele salir más barato'],
          ] },
          { type: 'p', text: 'Conclusión: serverless conviene con tráfico irregular o impredecible. Con tráfico alto y constante, un contenedor dedicado suele ser más barato. Además, hay costos que se olvidan: API Gateway, almacenamiento, red y logs.' },
        ],
      },
      {
        heading: 'Serverless como sistema distribuido: sin estado',
        expone: 'Student8',
        blocks: [
          { type: 'p', text: 'Entre dos peticiones consecutivas no hay memoria compartida. Los entornos nacen, se clonan y se destruyen dinámicamente. Si guardamos una variable en RAM o un archivo temporal, la siguiente petición puede caer en otra instancia que no sabe nada de eso.' },
          { type: 'p', text: 'Por eso las funciones son **stateless** (sin estado): cualquier instancia debe poder atender cualquier evento sin depender de memoria local. El estado se traslada a servicios externos:' },
          { type: 'table', headers: ['Tipo de estado', 'Herramienta', 'Uso'], rows: [
            ['Caché en memoria', 'Redis', 'Sesiones activas o tokens con lectura muy rápida.'],
            ['Datos estructurados y transacciones', 'Base de datos gestionada (relacional o de documentos)', 'Registros de negocio con persistencia a largo plazo.'],
            ['Archivos pesados', 'Almacenamiento de objetos (ej. S3)', 'Binarios grandes, como videos.'],
          ] },
          { type: 'p', text: 'Otra estrategia: **tokens JWT** firmados por el servidor. El token lleva datos del usuario, como su rol o su cuenta, y la función los lee de la petición sin guardar nada.' },
        ],
      },
      {
        heading: 'Paralelismo puro y transparencias',
        expone: 'Student8',
        blocks: [
          { type: 'p', text: 'Como no hay estado, el orquestador no forma una fila: puede lanzar n réplicas idénticas para n eventos. Se obtiene **clonación inmediata** y casi cero bloqueos entre instancias. El límite real pasa a ser la capacidad transaccional de la base de datos.' },
          { type: 'table', headers: ['Transparencia', 'Cómo se logra en serverless'], rows: [
            ['Ubicación', 'Se invoca un nombre lógico; el cliente no conoce las IP de las funciones.'],
            ['Migración y replicación', 'Las réplicas se crean y se destruyen automáticamente; el cliente no sabe cuál lo atendió.'],
            ['Concurrencia', 'Cada petición tiene un entorno aislado: 1.000 usuarios pueden usar 1.000 instancias.'],
            ['Fallos', 'Un fallo afecta solo a esa petición. Se usan reintentos automáticos y colas de mensajes fallidos.'],
          ] },
          { type: 'callout', text: '**Idempotencia:** si el usuario pulsa dos veces o un reintento llega dos veces, el sistema debe reconocer que es la misma petición para no duplicar resultados.' },
        ],
      },
      {
        heading: 'Comunicación: colas y difusión',
        expone: 'Student8',
        blocks: [
          { type: 'list', items: [
            '**Cola de mensajes (punto a punto):** cada mensaje lo consume un solo consumidor. Sirve para amortiguar picos y repartir trabajo pesado. Una función genera el mensaje y termina; otra lo procesa cuando puede.',
            '**Tópicos (editor-suscriptor):** cada suscriptor recibe una copia del evento. Ejemplo de una compra: una función genera la factura, otra actualiza el inventario y otra envía el correo. Se puede agregar otra función sin tocar las demás.',
          ] },
          { type: 'p', text: 'Esto aplica los conceptos de clase sobre mensajería: desacoplamiento espacial y temporal entre quien produce el evento y quien lo consume.' },
        ],
      },
      {
        heading: 'Proveedores y casos de uso',
        expone: 'Student15',
        blocks: [
          { type: 'table', headers: ['Proveedor', 'Servicio', 'Enfoque'], rows: [
            ['AWS', 'Lambda (con API Gateway, S3, etc.)', 'Funciones activadas por eventos, por ejemplo al subir una imagen a S3.'],
            ['Microsoft Azure', 'Azure Functions', 'Funciones con triggers (HTTP, almacenamiento, mensajes, IoT Hub). Ejemplo: sensores de una fábrica.'],
            ['Google Cloud', 'Cloud Functions y Cloud Run', 'Cloud Functions: funciones por evento (Cloud Storage, Pub/Sub, Firebase). Cloud Run: despliega contenedores completos. Cloud Functions se renombró como Cloud Run functions.'],
            ['Cloudflare', 'Workers', 'Código en la red global (edge), cerca del usuario: APIs, validaciones y redirecciones.'],
          ] },
          { type: 'list', items: [
            '**Procesamiento de imágenes:** al subir una foto a S3 se generan miniaturas o se cambia el formato.',
            '**Backend de apps móviles:** registro, inicio de sesión o cambios de perfil, con funciones que validan datos y consultan la base de datos.',
            '**Netflix:** su plataforma Stratum, que usa funciones serverless, procesa el contenido nuevo: codificación de video, empaquetado, inspección de archivos y evaluación de calidad.',
            '**Coca-Cola Freestyle:** máquinas expendedoras que se controlan desde el móvil (MobilePour, durante la pandemia), con backend en AWS y API Gateway. Según el equipo, se desarrolló en unos 100 días.',
          ] },
        ],
      },
      {
        heading: 'Análisis crítico: ventajas',
        expone: 'Student2',
        blocks: [
          { type: 'list', items: [
            '**Pago por ejecución:** el utility computing llevado al extremo, con cero cobro por inactividad. Los 3 millones de invocaciones del caso A costaron unos 40 centavos.',
            '**Escalado elástico y horizontal:** en vez de comprar servidores para el pico de un día al año (y desperdiciar el resto), las instancias se disparan en paralelo y luego desaparecen.',
            '**Menos administración:** el equipo deja de instalar parches, configurar balanceadores o renovar certificados.',
          ] },
          { type: 'p', text: 'Serverless también sostiene el **frontend** (SPA y PWA): una CDN global replica los archivos estáticos en muchos nodos; el despliegue atómico (un push a Git publica una versión inmutable, y volver atrás es casi instantáneo); y el cómputo en el borde (edge) resuelve autenticación o redirecciones cerca del usuario.' },
          { type: 'p', text: 'En el backend da **alta disponibilidad por defecto**: el proveedor distribuye la ejecución en varias zonas de disponibilidad, sin programar un clúster de respaldo. Además, reduce el tiempo a producción de meses a días.' },
        ],
      },
      {
        heading: 'Análisis crítico: límites',
        expone: 'Student2',
        blocks: [
          { type: 'table', headers: ['Límite', 'Problema', 'Mitigación'], rows: [
            ['Arranque en frío', 'En promedio afecta a pocas invocaciones, pero en tráfico intermitente o en un pago crítico el porcentaje de usuarios afectados sube. Eliminarlo con concurrencia provisionada implica pagar recursos ociosos.', 'Diseñar para tolerar la latencia, o pagar una capacidad mínima solo donde sea crítico.'],
            ['Vendor lock-in', 'El código puede ser estándar, pero el formato de eventos, los permisos, los triggers y las reglas son propietarios. Migrar implica reescribir la capa de integración y de eventos.', 'Usar estándares abiertos donde se pueda y aislar la lógica de negocio.'],
            ['Límites de tiempo y recursos', 'Tope por ejecución: Azure Functions hasta 10 min en el plan de consumo; AWS Lambda 15 min; Cloud Run hasta 60 min. Al superarlo, la plataforma corta el proceso de golpe. Según el equipo, Vercel va de 10 s en el plan gratuito a 1 min en el plan Pro (verificar la documentación vigente).', 'Dividir los procesos largos en pasos pequeños con colas o máquinas de estado.'],
            ['Depuración y observabilidad', 'Una sola acción del usuario puede pasar por gateway, varias funciones, colas y bases de datos. Reproducir la nube localmente es muy difícil.', 'Trazabilidad distribuida: AWS X-Ray, CloudWatch u OpenTelemetry.'],
          ] },
          { type: 'callout', text: 'Un proceso cortado a mitad de camino puede dejar el sistema inconsistente: por ejemplo, cobrar una tarjeta pero no registrar el pedido. Por eso los pasos deben ser **idempotentes**: si un paso se reintenta, no duplica resultados.' },
        ],
      },
      {
        heading: 'Caso crítico: Amazon Prime Video',
        expone: 'Student2',
        blocks: [
          { type: 'p', text: 'Prime Video monitoreaba la calidad (congelamientos, audio desincronizado) de miles de transmisiones en vivo. La arquitectura inicial usaba Step Functions para orquestar, Lambda para analizar cada segmento y S3 como almacenamiento intermedio de los fotogramas.' },
          { type: 'p', text: 'Al escalar aparecieron dos cuellos de botella: el **costo** (millones de lecturas y escrituras por segundo en S3, más las transiciones de estado) y los **límites de escalado** del orquestador. Mover fotogramas por la red y leerlos en cada paso costaba dinero y tiempo. El equipo lo relacionó con dos falacias de la computación distribuida: el costo de transporte no es cero, y la latencia no es cero.' },
          { type: 'p', text: 'La solución fue consolidar los componentes en un **servicio en contenedores** donde los módulos se pasan los fotogramas en memoria local. Según el equipo, así redujeron los costos de infraestructura en 90% y escalaron mejor.' },
          { type: 'callout', text: 'Lectura del equipo: serverless no sirve para todo. Prime Video usó una herramienta pensada para eventos discretos y tráfico variable en una carga continua, pesada y con mucho tráfico de datos entre componentes.' },
        ],
      },
      {
        heading: 'Cuándo sí y cuándo no conviene',
        expone: 'Student2',
        blocks: [
          { type: 'table', headers: ['Sí conviene', 'No conviene'], rows: [
            ['Tráfico variable o impredecible: picos, campañas, inscripciones.', 'Tráfico alto y constante las 24 horas: un contenedor reservado sale más barato por unidad de cómputo.'],
            ['Cargas orientadas a eventos: subir imágenes, webhooks de pagos, mensajes de chatbots, sensores IoT.', 'Procesos largos o cómputo pesado, como entrenar modelos de IA o renderizar video, que superan los límites por ejecución.'],
            ['Equipos pequeños o prototipos que necesitan llegar rápido a producción.', 'Latencia ultrabaja y estricta, como el trading de alta frecuencia o el control industrial, donde un cold start es inaceptable.'],
            ['Frontends modernos: sitios estáticos, tiendas web o renderizado en el servidor con CDN y funciones pequeñas.', 'Estado persistente y conexiones largas, como WebSockets o un juego multijugador en tiempo real.'],
          ] },
        ],
      },
      {
        heading: 'Serverless frente a contenedores',
        expone: 'Student2',
        blocks: [
          { type: 'table', headers: ['Criterio', 'Serverless (FaaS)', 'Contenedores (Docker / Kubernetes)'], rows: [
            ['Facturación', 'Por milisegundo ejecutado', 'Por capacidad reservada (horas o meses de CPU y RAM)'],
            ['Costo en reposo', 'Cero', 'La factura corre mientras el clúster espera tráfico'],
            ['Portabilidad', 'Baja: triggers y servicios propietarios (vendor lock-in)', 'Alta: estándares abiertos; se puede mover entre nubes o a un servidor propio'],
            ['Tiempo de ejecución', 'Entre 1 y 15 minutos según la plataforma', 'Puede correr horas o días'],
            ['Control técnico', 'Mínimo: el proveedor administra casi todo', 'Granular: sistema operativo, red, memoria, conexiones y rendimiento'],
          ] },
          { type: 'p', text: 'Idea central: ningún sistema distribuido logra a la vez transparencia, rendimiento, escalabilidad, carácter abierto y fiabilidad total. Serverless maximiza la transparencia operativa y la escalabilidad elástica, a cambio de carácter abierto y control fino.' },
        ],
      },
      {
        heading: 'Conclusiones',
        expone: 'Student2',
        blocks: [
          { type: 'list', items: [
            '**Abstracción operativa:** los servidores siguen existiendo; cambia la frontera de responsabilidad. Se pasa de administrar máquinas a concentrarse en la lógica de negocio.',
            '**Escalado distribuido:** funciones pequeñas, independientes y sin estado, conectadas por eventos y servicios externos, permiten escalado horizontal automático y bajo acoplamiento.',
            '**No hay bala de plata:** elegir serverless implica balancear costo, latencia, portabilidad y control. Sin analizar el patrón de tráfico, puede costar hasta 10 veces más.',
            '**El futuro es híbrido:** serverless para el frontend, el edge, las APIs de tráfico variable, las tareas programadas y los flujos por eventos; contenedores o servidores dedicados para el tráfico constante, el cómputo pesado y el estado persistente.',
          ] },
        ],
      },
      {
        heading: 'Retroalimentación del docente',
        expone: 'Docente',
        blocks: [
          { type: 'list', items: [
            'El guion de la parte final fue muy bueno: correlacionó la exposición con lo visto en el curso.',
            'La presentación fue **demasiado lectura**. En una exposición importa más la interpretación del problema que leer las diapositivas.',
            'Algunos conceptos se presentaron sin que el grupo los use a diario; el docente pidió dominarlos, no solo leerlos.',
            'Se recomienda personalizar el guion con la propia forma de hablar.',
          ] },
        ],
      },
    ],
    relacionadas: [
      { label: 'Clase 3 · Aplicaciones y modelo de computación', to: '/clases/3' },
      { label: 'Clase 4 · Responsabilidad en la nube, Edge/Fog y Autonomic', to: '/clases/4' },
      { label: 'Clase 9 · Caché, proxy, servidores jerárquicos y escalado', to: '/clases/9' },
      { label: 'Clase 12 · Aspecto 3 y 4: binder, con o sin estado, y leases', to: '/clases/12' },
      { label: 'Clase 13 · Comportamiento ante fallo y Editor-Suscriptor', to: '/clases/13' },
      { label: 'Clase 16 · Comunicación a grupo, colas de mensajes y RPC', to: '/clases/16' },
    ],
  },
  {
    slug: 'grpc-event-sourcing',
    menuLabel: 'gRPC y Event Sourcing',
    menuMeta: 'Comunicación y persistencia · 26 nov',
    title: 'gRPC y Event Sourcing en una tienda virtual',
    date: '26 de noviembre de 2026',
    equipo: 'Equipo de 5 integrantes',
    idea: 'gRPC resuelve cómo se comunican los servicios; Event Sourcing resuelve cómo se guarda lo que les pasa a los datos. El ejemplo que recorre toda la exposición es el pedido 42 de una tienda virtual.',
    keyTerms: [
      'RPC', 'Stub', 'gRPC', 'Protocol Buffers', '.proto', 'HTTP/2', 'Streaming', 'Idempotencia',
      'Event Sourcing', 'Evento de dominio', 'Comando', 'Agregado', 'Event store', 'Stream', 'Proyección',
      'Snapshot', 'CQRS', 'Concurrencia optimista', 'Saga', 'Outbox',
    ],
    sections: [
      {
        heading: 'Introducción: la tienda virtual',
        expone: 'Camilo Ruiz Toro',
        blocks: [
          { type: 'p', text: 'Una compra pasa por inventario, pedidos y pagos. En un monolito todo ocurre dentro del mismo programa. Al dividir el sistema en servicios, cada uno puede correr en un servidor distinto, y aparece la **red**, con sus demoras, fallos momentáneos y respuestas que tardan más de la cuenta.' },
          { type: 'p', text: 'Además, cada servicio suele tener su propia base de datos. Por eso no basta con partir el sistema: hay que definir cómo se hablan los servicios y cómo se cuidan los datos. gRPC ayuda con lo primero; Event Sourcing, con lo segundo. Ninguno resuelve por sí solo todos los problemas de la red.' },
        ],
      },
      {
        heading: 'Comunicación síncrona y asíncrona',
        expone: 'Camilo Ruiz Toro',
        blocks: [
          { type: 'list', items: [
            '**Síncrona:** el servicio envía una petición y espera la respuesta antes de seguir. Ejemplo: consultar si queda stock, porque no se quiere vender algo que no existe.',
            '**Asíncrona:** el mensaje se envía y el servicio sigue trabajando sin esperar respuesta inmediata. Ejemplo: enviar un correo de confirmación.',
          ] },
          { type: 'p', text: 'En la red, una llamada a otro servicio no es igual que una llamada a una función local. Si no llega la respuesta, no se sabe si el otro servicio nunca recibió el mensaje, lo recibió y falló, o hizo el trabajo y solo se perdió la respuesta.' },
          { type: 'callout', text: 'Ejemplo del equipo: se cobró la tarjeta, pero no llegó la confirmación. Si el sistema reintenta el pago a ciegas, puede cobrar dos veces. Por eso importan los tiempos de espera, los identificadores de operación y el manejo de errores.' },
        ],
      },
      {
        heading: 'RPC y gRPC',
        expone: 'Camilo Ruiz Toro',
        blocks: [
          { type: 'p', text: 'RPC (llamada a procedimiento remoto) permite llamar a una función como si estuviera en el mismo programa, aunque se ejecute en otro proceso o en otra máquina. Los datos deben empaquetarse, viajar por la red y armarse de nuevo del otro lado. Para eso existe el **stub**, un representante local del servicio remoto que se encarga de ese viaje.' },
          { type: 'p', text: 'El stub hace el código más cómodo, pero no convierte una llamada de red en una llamada local: la red puede fallar o ser lenta.' },
          { type: 'p', text: '**gRPC** es un framework abierto, nacido en Google, para llamadas remotas. Se define un contrato con servicios y métodos, y de ahí se genera código para distintos lenguajes. Por defecto usa **Protocol Buffers** para empaquetar los datos y **HTTP/2** para transportarlos. Un pedido en Java puede hablar con un servicio de pagos en Python, siempre que ambos respeten el mismo contrato.' },
          { type: 'callout', text: 'gRPC no es una base de datos, ni una cola de mensajes, ni guarda datos por sí mismo: es una herramienta de comunicación. Su uso más natural son los servicios internos que se hablan mucho y necesitan reglas claras.' },
          { type: 'p', text: 'Ejemplo: consultar el pedido 42. El cliente arma la petición con ese número, gRPC la serializa y la envía por HTTP/2, y el servidor de pedidos la atiende con su propia lógica. Del lado del servidor, la infraestructura recibe el mensaje, ubica el método, deserializa los datos y los pasa a la implementación. La respuesta, o un error, regresa por el mismo camino.' },
          { type: 'p', text: 'Separar el **contrato** de la **implementación** es clave: el contrato dice qué se puede llamar y con qué datos, pero no cómo consulta el servidor su base de datos ni qué reglas aplica. Se pueden agregar interceptores para logs, métricas o autenticación, y en producción conviene usar TLS.' },
        ],
      },
      {
        heading: 'gRPC frente a REST',
        expone: 'Camilo Ruiz Toro',
        blocks: [
          { type: 'table', headers: ['Criterio', 'REST', 'gRPC'], rows: [
            ['Modelo', 'Recursos y rutas (GET /orders/42)', 'Invocar métodos definidos en un contrato (GetOrder)'],
            ['Formato', 'Habitualmente JSON (texto)', 'Mensajes binarios con Protocol Buffers'],
            ['Navegadores', 'Compatibilidad directa', 'Necesita gRPC-Web o un proxy'],
            ['Mejor uso', 'APIs públicas y clientes web', 'Comunicación entre servicios internos, contratos estrictos y streaming'],
          ] },
          { type: 'p', text: 'Ninguno es "mejor" en general. Muchas arquitecturas exponen REST hacia afuera (navegadores y clientes) y usan gRPC por dentro, entre microservicios.' },
        ],
      },
      {
        heading: 'El contrato .proto y Protocol Buffers',
        expone: 'Justin Andres Garcia Ocampo',
        blocks: [
          { type: 'p', text: 'En JSON, cada mensaje repite los nombres de los campos (ID, total, nombre). Si se envían miles de mensajes, esos nombres se repiten miles de veces. Protocol Buffers asigna a cada campo un **número** en el contrato, y en el mensaje viajan solo los valores, sin los nombres.' },
          { type: 'list', items: [
            'Resultado: mensajes más cortos, más rápidos de procesar y en formato binario.',
            'Binario **no significa cifrado ni más seguridad**: quien intercepte el mensaje con herramientas adecuadas puede leerlo. La protección se logra con TLS y otros mecanismos.',
          ] },
          { type: 'p', text: 'El acuerdo entre servicios queda escrito en un archivo `.proto`, el contrato. Por ejemplo, `service OrderService` ofrece `rpc GetOrder`, que recibe un `OrderRequest` con el campo `id` (número 1) y responde con un `OrderReply`. El número 1 no es el valor del ID: es la etiqueta del campo.' },
          { type: 'callout', text: 'El contrato hay que cuidarlo. Si el campo total pasa de pesos a dólares sin avisar, el mensaje sigue siendo válido, pero los clientes muestran valores equivocados. Por eso los contratos se versionan y se revisan como cualquier código.' },
        ],
      },
      {
        heading: 'HTTP/2 y multiplexación',
        expone: 'Justin Andres Garcia Ocampo',
        blocks: [
          { type: 'p', text: 'gRPC usa HTTP/2, la versión moderna del protocolo de la web. Su mejora principal es la **multiplexación**: varias consultas viajan al mismo tiempo por una sola conexión, mezcladas, y cada respuesta vuelve cuando está lista.' },
          { type: 'p', text: 'Ejemplo: un pedido necesita consultar el stock de camisetas, zapatos y gorras. Con la forma antigua, las consultas esperaban turno o abrían varias conexiones. Con HTTP/2, las tres viajan a la vez, y una consulta lenta no bloquea a las demás.' },
          { type: 'callout', text: 'Multiplexar no elimina las demoras de la red: si se pierden paquetes, puede haber retrasos. Es una forma más eficiente de usar la conexión, no una solución total.' },
        ],
      },
      {
        heading: 'Los cuatro tipos de comunicación',
        expone: 'Justin Andres Garcia Ocampo',
        blocks: [
          { type: 'table', headers: ['Tipo', 'Patrón', 'Ejemplo'], rows: [
            ['Unario', 'Una petición, una respuesta', 'Consultar el pedido 42'],
            ['Streaming del servidor', 'Una petición, muchas respuestas', 'Seguir un envío en vivo: salió de la bodega, va en camino, llegó'],
            ['Streaming del cliente', 'Muchos mensajes, una respuesta al final', 'Subir 500 productos al inventario uno por uno'],
            ['Bidireccional', 'Ambos envían mensajes cuando quieran', 'Un chat entre cliente y tienda'],
          ] },
        ],
      },
      {
        heading: 'Errores y el problema del cobro: idempotencia',
        expone: 'Justin Andres Garcia Ocampo',
        blocks: [
          { type: 'p', text: 'gRPC tiene códigos de error estándar. Por ejemplo, `NOT_FOUND` si el pedido no existe, `INVALID_ARGUMENT` si la petición llega mal armada y `DEADLINE_EXCEEDED` si se acabó el tiempo de respuesta.' },
          { type: 'p', text: 'El caso difícil es el cobro de 50.000 pesos que sale con `DEADLINE_EXCEEDED`. No se sabe si el servidor nunca recibió la orden o si sí cobró y solo se perdió la respuesta. Si el cliente repite la orden, puede cobrar dos veces.' },
          { type: 'p', text: 'La solución es una **clave de idempotencia**: un identificador único que el cliente envía con cada orden (por ejemplo, `orden-ABC-123`). Si el servidor recibe de nuevo esa clave, no repite el cobro y devuelve el resultado que ya había dado.' },
          { type: 'callout', text: 'Repetir una consulta no hace daño; repetir un cobro sí. Por eso las operaciones con impacto en el dinero necesitan idempotencia.' },
        ],
      },
      {
        heading: 'Ventajas y limitaciones de gRPC',
        expone: 'Justin Andres Garcia Ocampo',
        blocks: [
          { type: 'cards', items: [
            { title: 'Ventajas', text: 'Contratos claros y públicos, código generado automáticamente (menos errores al programar), soporte para varios lenguajes, cuatro tipos de comunicación y mensajes pequeños y rápidos en los casos adecuados.' },
            { title: 'Limitaciones', text: 'Los mensajes binarios exigen herramientas especiales para inspeccionarlos. Los contratos hay que administrarlos, versionarlos y probarlos. Los navegadores no lo soportan directamente, así que hace falta una adaptación para usarlo desde una página web.' },
          ] },
        ],
      },
      {
        heading: 'Persistencia tradicional: solo el estado actual',
        expone: 'Juan David Roman Marin',
        blocks: [
          { type: 'p', text: 'En una base de datos tradicional, el pedido 42 es una fila que se actualiza: primero pendiente, luego pagado y finalmente enviado. Es una forma sencilla que funciona muy bien en muchos sistemas.' },
          { type: 'p', text: 'El problema aparece al consultar: la fila muestra el estado actual, pero no cuándo se aprobó el pago ni cuándo se preparó el envío. Una tabla de historial o auditoría puede agregar esa información, pero la fuente principal sigue siendo la fila actualizada.' },
        ],
      },
      {
        heading: 'Event Sourcing: guardar los hechos',
        expone: 'Juan David Roman Marin',
        blocks: [
          { type: 'p', text: 'Event Sourcing es un patrón de persistencia en el que, en lugar de guardar el estado actual, se guarda la **secuencia de eventos** que representan los hechos importantes: pedido creado, pedido aprobado, pedido enviado.' },
          { type: 'p', text: 'El estado actual se reconstruye aplicando los eventos en el orden en que ocurrieron. Así, pedido creado + pedido aprobado + pedido enviado da como resultado "enviado". Los eventos no se modifican ni se reemplazan.' },
          { type: 'p', text: 'Cuando hay una corrección, no se borra nada: se registra un nuevo evento. Si el cliente pide una devolución, se agrega **pago reembolsado** a la historia, y así queda trazabilidad completa.' },
        ],
      },
      {
        heading: 'Eventos de dominio y comandos',
        expone: 'Juan David Roman Marin',
        blocks: [
          { type: 'list', items: [
            '**Evento de dominio:** un hecho importante para el negocio, escrito en pasado porque ya ocurrió. Ejemplos: pedido creado, pedido aprobado, pedido cancelado.',
            '**Comando:** una intención o solicitud que todavía no ocurrió. Ejemplo: aprobar pago. Un comando puede ser rechazado; un evento ya no.',
            '**Contenido del evento:** los datos necesarios para entenderlo, como un identificador, una fecha, el valor aprobado o la moneda.',
          ] },
          { type: 'callout', text: 'Más información no siempre es mejor. Un evento cargado de datos innecesarios hace más difícil entender después qué se quería registrar. El ingeniero define qué información es útil.' },
        ],
      },
      {
        heading: 'Event store, streams y replay',
        expone: 'Juan David Roman Marin',
        blocks: [
          { type: 'p', text: 'El **event store** es el componente que guarda y recupera los eventos de forma confiable. Los eventos se organizan en **streams**: una secuencia de eventos de una misma entidad, como el pedido 42. Cada evento tiene una versión (1, 2, 3…).' },
          { type: 'p', text: 'El modelo es **append-only**: los cambios se agregan al final de la secuencia y los anteriores se conservan. El event store debe garantizar que no se pierdan eventos ni se altere el orden de cada pedido. Como ahí está toda la historia del negocio, las copias de seguridad y la recuperación son críticas.' },
          { type: 'p', text: '**Replay (reconstrucción del estado):** se parte de un estado inicial y se aplican los eventos uno por uno, en orden. Así se obtiene el estado actual o el de cualquier versión anterior. Reconstruir el estado no vuelve a ejecutar acciones: no se crea otro pedido, ni se cobra de nuevo, ni se envía de nuevo.' },
        ],
      },
      {
        heading: 'CRUD frente a Event Sourcing',
        expone: 'Juan David Roman Marin',
        blocks: [
          { type: 'p', text: 'CRUD (crear, consultar, actualizar, eliminar) actualiza el registro cada vez que cambia algo. Para un catálogo de productos donde basta consultar y actualizar precios, CRUD es suficiente y mucho más fácil de mantener.' },
          { type: 'p', text: 'Cuando importa conocer toda la historia de una operación, como pedidos, pagos o devoluciones, Event Sourcing ofrece ventajas importantes. Su costo es real: más eventos que administrar, versiones que controlar y consultas que diseñar con cuidado, y eso toma tiempo.' },
        ],
      },
      {
        heading: 'Arquitectura: comando, agregado, event store y proyección',
        expone: 'Juan Sebastian Sierra Guerrero',
        blocks: [
          { type: 'table', headers: ['Componente', 'Qué hace', 'Ejemplo con el pedido 42'], rows: [
            ['Comando', 'Expresa la intención de alguien', '"Enviar el pedido 42"'],
            ['Agregado', 'Protege las reglas del negocio: reconstruye el estado y decide si la operación se permite', 'Un pedido no pagado no puede enviarse'],
            ['Event store', 'Guarda de forma durable los hechos aceptados', 'Registra "pedido enviado" solo si la regla se cumplió'],
            ['Proyección', 'Construye un modelo fácil de consultar a partir de los eventos', 'Tabla con identificador, estado y total'],
          ] },
          { type: 'p', text: 'El agregado es una **frontera de consistencia**: dentro de ese pedido se hacen cumplir las reglas antes de aceptar cualquier cambio. Esto no significa que todos los servicios queden coordinados automáticamente.' },
        ],
      },
      {
        heading: 'Comandos, eventos y validación antes de persistir',
        expone: 'Juan Sebastian Sierra Guerrero',
        blocks: [
          { type: 'p', text: 'Crear pedido es un **comando**: expresa lo que se quiere hacer. Pedido creado es un **evento**: expresa que el sistema ya aceptó el registro. Pedir algo no garantiza que se pueda hacer.' },
          { type: 'list', items: [
            'Primero llega el comando con los productos y los datos necesarios.',
            'Luego se validan las reglas, por ejemplo, que el pedido tenga productos y cantidades válidas. Esto ocurre antes de guardar.',
            'Si se cumplen, se genera el evento pedido creado y se guarda en el event store. Si no, se rechaza la solicitud, y no tendría sentido guardar un evento que afirma algo que no pasó.',
          ] },
          { type: 'p', text: 'Si la respuesta se pierde en la red, el cliente reintenta con el mismo identificador de operación. El servidor reconoce la clave y devuelve el resultado de la operación original, sin crear un segundo pedido. Eso no significa que dos compras parecidas sean duplicados: una persona puede comprar lo mismo dos veces a propósito. Lo que se identifica es el reintento de la misma operación.' },
        ],
      },
      {
        heading: 'CQRS: separar escritura y lectura',
        expone: 'Juan Sebastian Sierra Guerrero',
        blocks: [
          { type: 'p', text: '**CQRS** (Command Query Responsibility Segregation) separa el modelo que modifica la información del modelo que la consulta. La escritura cuida las reglas de negocio, como registrar un pago aprobado. La lectura responde rápido preguntas como cuál es el estado del pedido y cuánto vale.' },
          { type: 'p', text: 'La lectura se alimenta de una **proyección**: una tabla con identificador, estado y total que un proceso mantiene actualizada leyendo los eventos. Como esa actualización ocurre después de guardar el evento, la pantalla puede mostrar "pendiente" un instante después de que el pago ya fue aceptado. Eso es **consistencia eventual**, y hay que vigilar que el retraso sea corto y recuperar la proyección si falla.' },
          { type: 'callout', text: 'CQRS y Event Sourcing son independientes: CQRS separa lectura y escritura, y Event Sourcing define cómo se persisten los cambios. Se complementan, pero uno no obliga a usar el otro.' },
        ],
      },
      {
        heading: 'Snapshots: optimizar la reconstrucción',
        expone: 'Juan Sebastian Sierra Guerrero',
        blocks: [
          { type: 'p', text: 'Si un agregado tiene miles de cambios, reconstruirlo desde el primer evento en cada consulta resulta costoso. Un **snapshot** es una foto del estado del agregado en una versión determinada.' },
          { type: 'p', text: 'Ejemplo ilustrativo: con un snapshot en la versión 100, para llegar a la versión 103 se carga la foto y se aplican solo los eventos 101, 102 y 103, en lugar de los 103 desde el principio. El número 100 es solo un ejemplo; no hay una regla universal.' },
          { type: 'callout', text: 'El snapshot es una optimización, no la fuente de la verdad. Si se pierde, el estado debe poder reconstruirse con los eventos conservados. No se guarda una foto para borrar después toda la historia.' },
        ],
      },
      {
        heading: 'Concurrencia optimista',
        expone: 'Juan Sebastian Sierra Guerrero',
        blocks: [
          { type: 'p', text: 'Si dos operaciones intentan cambiar el mismo pedido al mismo tiempo, pueden leer el mismo estado y guardar decisiones incompatibles: enviar y cancelar. Para evitarlo se usa **concurrencia optimista**: cada escritor indica la versión que espera encontrar.' },
          { type: 'list', items: [
            'El escritor A espera la versión 3, el event store la comprueba, acepta el evento y el pedido pasa a la versión 4.',
            'El escritor B también espera la versión 3. Como el historial ya cambió, el event store rechaza la escritura como conflicto.',
            'B debe recargar el pedido y evaluar de nuevo el comando. Si el pedido ya fue enviado y no se permite cancelarlo, la cancelación se rechaza.',
          ] },
          { type: 'p', text: 'Esta protección aplica dentro de un mismo agregado. Entre servicios hacen falta otras estrategias, como sagas y compensaciones, y las proyecciones deben tolerar recibir dos veces el mismo evento sin duplicar su efecto. Guardar eventos no elimina la concurrencia.' },
        ],
      },
      {
        heading: 'Ventajas y desafíos de Event Sourcing',
        expone: 'Juan Sebastian Sierra Guerrero',
        blocks: [
          { type: 'list', items: [
            '**Trazabilidad:** se puede explicar cómo llegó un pedido a su estado actual, reconstruir estados anteriores y crear nuevas proyecciones a partir de hechos ya guardados.',
            '**Evolución de esquemas:** el software cambia, pero los eventos antiguos deben seguir siendo interpretables. Se versionan y se usan transformaciones que adaptan los formatos antiguos, sin reescribir la historia.',
            '**Operación y privacidad:** las proyecciones necesitan checkpoints, copias de seguridad, observabilidad para detectar errores y retrasos, y decisiones claras sobre qué datos sensibles conservar y por cuánto tiempo.',
          ] },
          { type: 'callout', text: 'Conclusión del equipo: vale la pena cuando la historia es parte del negocio. Si solo se necesita consultar y actualizar datos sencillos, una solución convencional puede ser suficiente.' },
        ],
      },
      {
        heading: 'Integración: gRPC y Event Sourcing en comercio electrónico',
        expone: 'Cristian Felipe Correa Tamayo',
        blocks: [
          { type: 'p', text: 'Las dos tecnologías se complementan. gRPC permite que los servicios se comuniquen: el servicio de pedidos recibe la solicitud de compra por gRPC. Event Sourcing guarda los acontecimientos importantes del pedido, desde que se crea hasta que se confirma, en lugar de solo su estado actual.' },
          { type: 'p', text: 'Ejemplo: un cliente compra un celular. Se registran los eventos pedido creado, pago aprobado y pedido confirmado. Si la respuesta no llega al cliente, el sistema no debe crear otro pedido: al reintentar, una clave de idempotencia reconoce que es la misma operación.' },
          { type: 'list', items: [
            '**Pedidos:** controla todo el proceso de compra y guarda sus eventos.',
            '**Inventario:** administra la disponibilidad de los productos.',
            '**Pagos:** procesa las transacciones.',
            'Cada servicio hace su trabajo sin modificar directamente la base de datos de los demás.',
          ] },
          { type: 'callout', text: 'No todos los servicios necesitan Event Sourcing. El catálogo, las búsquedas o el carrito de compras no requieren guardar cada acción; el historial se reserva para lo más importante, como el pedido.' },
        ],
      },
      {
        heading: 'Flujo de creación de un pedido y saga',
        expone: 'Cristian Felipe Correa Tamayo',
        blocks: [
          { type: 'list', items: [
            '1. El cliente selecciona productos, los guarda en el carrito y presiona comprar.',
            '2. El sistema recibe la solicitud y crea el pedido con estado pendiente.',
            '3. El pedido pide a inventario que reserve los productos y a pagos que procese el cobro.',
            '4. Si todo sale bien, el pedido queda confirmado.',
          ] },
          { type: 'p', text: 'Si el pago es rechazado después de reservar el producto, el sistema solicita liberar la reserva y registra que el pedido fue cancelado. A este proceso se le llama **saga**: coordina varias operaciones entre servicios y ejecuta acciones de compensación para deshacer lo que ya se hizo. No es una transacción única que cubra todos los servicios.' },
          { type: 'p', text: 'Ejemplo: se reserva el último televisor, pero la tarjeta no tiene saldo. El sistema rechaza el pago y libera el televisor para otro cliente. Así se evitan pedidos incompletos y productos reservados sin pago.' },
        ],
      },
      {
        heading: 'Fallos: respuesta perdida, servicio caído y evento no publicado',
        expone: 'Cristian Felipe Correa Tamayo',
        blocks: [
          { type: 'cards', items: [
            { title: 'La respuesta no llega', text: 'El pedido se guardó, pero el cliente no recibe la confirmación y reintenta. El sistema reconoce la operación con la clave de idempotencia y no crea un pedido duplicado.' },
            { title: 'Un servicio se cae', text: 'Los eventos siguen almacenados. Cuando el servicio se recupera, continúa desde el último punto registrado: el event store permite volver a donde iba el proceso.' },
            { title: 'Evento guardado, pero no publicado', text: 'El pedido se guarda, pero no alcanza a avisar a inventario. Con el patrón **outbox**, el evento y la intención de publicarlo se guardan en la misma transacción; otro proceso lo envía y reintenta si hay un error.' },
          ] },
          { type: 'p', text: 'Como los mensajes pueden llegar repetidos, los servicios deben estar preparados para recibirlos sin ejecutar dos veces la misma operación. Ejemplo: si el servicio de notificaciones está caído cuando se confirma el pedido 42, el pedido no se pierde ni se vuelve a crear; cuando las notificaciones se recuperan, el sistema retoma el proceso.' },
        ],
      },
      {
        heading: 'Cuándo usar cada tecnología',
        expone: 'Cristian Felipe Correa Tamayo',
        blocks: [
          { type: 'list', items: [
            '**gRPC:** conviene cuando varios servicios necesitan comunicarse rápido y de forma definida, como pedidos, pagos e inventario.',
            '**Event Sourcing:** conviene cuando hay que conservar el historial de cambios y saber cómo llegó el sistema a su estado actual, como en un sistema bancario.',
            '**CRUD tradicional:** suficiente para aplicaciones sencillas que solo consultan o actualizan información.',
          ] },
          { type: 'callout', text: 'Lo importante no es usar la tecnología más compleja, sino elegir la que resuelve las necesidades del proyecto, según su tamaño y sus recursos.' },
        ],
      },
      {
        heading: 'Conclusiones y referencias',
        expone: 'Cristian Felipe Correa Tamayo',
        blocks: [
          { type: 'list', items: [
            'gRPC es comunicación remota basada en contratos.',
            'Event Sourcing es la encargada de guardar el historial completo de eventos.',
            'Hay que diseñar para que falle, no para que nunca falle.',
          ] },
          { type: 'p', text: 'El equipo menciona que gRPC lo creó Google y que empresas como Netflix y Spotify lo usan para comunicar sus servicios, y que varias empresas financieras usan Event Sourcing para conservar el historial de operaciones. Son referencias citadas por el equipo, que conviene verificar en su documentación original.' },
        ],
      },
      {
        heading: 'Preguntas y retroalimentación del docente',
        expone: 'Docente',
        blocks: [
          { type: 'list', items: [
            'gRPC no reemplaza a REST de forma automática. Hay alternativas como GraphQL, y no existe una receta única: se elige según la necesidad.',
            'REST se volvió estándar y la industria se acostumbró a él. Su costo principal es el ancho de banda cuando los mensajes son grandes; GraphQL permite pedir solo los campos necesarios.',
            'Event Sourcing es más una filosofía de trabajo que una herramienta. Busca responder una pregunta que las bases de datos tradicionales no responden: cuál era el estado en una fecha anterior.',
            'CQRS es un patrón arquitectónico que se ocupa de cómo se procesa la información, más que de cómo se estructura el código.',
            'Las exposiciones deben mostrar que no todo es REST ni todo es cliente-servidor, y que cada herramienta tiene su lugar.',
          ] },
          { type: 'callout', text: 'Correcciones a lo dicho en la sesión: Apache (con mod_http2) y nginx sí soportan HTTP/2 y pueden trabajar con gRPC; la barrera es de configuración, no del protocolo. JSON se escribe en UTF-8, así que un carácter ASCII ocupa 1 byte, no 2; el peso del JSON viene sobre todo de repetir los nombres de los campos. Y el formato binario es más eficiente, pero menos legible para una persona.' },
        ],
      },
    ],
    relacionadas: [
      { label: 'Clase 12 · Aspecto 3 y 4: binder, con o sin estado, y leases', to: '/clases/12' },
      { label: 'Clase 13 · Comportamiento ante fallo y Editor-Suscriptor', to: '/clases/13' },
      { label: 'Clase 15 · Paso de mensajes, marshalling y sockets', to: '/clases/15' },
      { label: 'Clase 16 · Comunicación a grupo, colas de mensajes y RPC', to: '/clases/16' },
      { label: 'Clase 17 · Java RMI, CORBA y servicios web (SOAP y REST)', to: '/clases/17' },
    ],
  },
];

export const getExposicionAlumno = (slug: string | undefined) =>
  exposicionesAlumnos.find((e) => e.slug === slug);
