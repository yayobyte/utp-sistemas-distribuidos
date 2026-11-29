# Parcial 3 - Taller de estudio

## Gestión de Procesos

### 1. Describa las siguientes topologías de sistemas distribuidos: HAS, HPC y HTS

| Topología | Objetivo | Cómo lo logra | Ejemplos |
|---|---|---|---|
| **HAS** (High Availability Systems) | Que el servicio **siempre esté operativo** | Tolerancia a fallos: réplicas y nodos de respaldo que toman el control si uno cae | ServiceGuard, Lifekeeper, Failsafe, heartbeat |
| **HPC** (High Performance Computing) | Alcanzar **mayor potencia de cómputo**: ejecutar trabajos pesados en menos tiempo | Muchos procesadores trabajando a la vez sobre un mismo problema (programas paralelos) | Clústeres Beowulf con MPI |
| **HTS** (High Throughput Systems) | Que el **número de tareas servidas sea el máximo** posible | Maximizar el uso de los recursos o atender a más clientes (no siempre es lo mismo) | Gestores de carga en centros de supercomputación |

- En resumen: HAS busca **no caerse**, HPC busca **terminar rápido un trabajo grande** y HTS busca **atender muchos trabajos**.

### 2. Un trabajo está creado por distintas tareas. ¿Qué se entiende por tareas disyuntas? y ¿Qué se entiende por tareas cooperantes?

- **Tareas disjuntas:** procesos **independientes**, que no se comunican entre sí y normalmente pertenecen a **usuarios distintos**. Basta con repartirlas entre los nodos.
- **Tareas cooperantes:** **interaccionan entre sí** y pertenecen a una **misma aplicación**. Pueden ser de dos tipos:
  - **Dependientes:** una tarea necesita los datos que produce otra, así que tienen un orden de precedencia. Se modelan con un **grafo dirigido acíclico (DAG)**, como un workflow.
  - **Paralelas:** se ejecutan **simultáneamente** e intercambian mensajes (síncrona o asíncronamente), con un modelo maestro/esclavo o distribuido, como un programa MPI.

### 3. En los sistemas distribuidos, podemos gestionar los distintos procesos de dos maneras: Orquestación y Coreografía. Por favor describa ambos conceptos.

- **Orquestación:** ordena y gestiona los servicios desde la perspectiva de **un solo participante** (un proceso de negocio). Existe **un único coordinador** que dice a cada servicio qué hacer y cuándo, como el director de una orquesta. Ejemplo: **BPEL**, un lenguaje XML que compone servicios web con estructuras de control (if, while, sequence, flow).
- **Coreografía:** tiene un ámbito más amplio: coordina a **todos los participantes** de un sistema complejo. **No hay un coordinador central**: cada elemento sigue una política común y se ajusta a los demás, como bailarines que conocen la coreografía. Ejemplo: WS-CDL.
- La diferencia es sutil. En ambos casos son definiciones declarativas de cómo se debe realizar un proceso (reglas de negocio).

### 4. ¿Qué es planificación en el contexto de la gestión de procesos?

- Es la **asignación de los trabajos (y sus tareas) a los nodos de proceso**, decidiendo **dónde y cuándo** se ejecuta cada uno.
- Tiene en cuenta las **necesidades de recursos** de cada tarea (CPU, memoria, disco) y las **dependencias** entre tareas.
- Puede implicar **revisar, auditar y corregir** esa asignación después.
- El rendimiento depende de:
  - la concurrencia (usar el mayor número de procesadores a la vez);
  - el grado de paralelismo;
  - los costos de comunicación;
  - los recursos compartidos.
- Se puede hacer de dos formas: **estática** (antes de ejecutar) o **dinámica** (durante la ejecución).

### 5. ¿De qué se trata la planificación estática de procesos?

- Se decide **dónde y cuándo** se van a ejecutar las tareas de un trabajo **antes de que el trabajo entre en la máquina**.
- La hace un **planificador** (resource manager):
  1. Toma un trabajo de la **cola** según su política.
  2. Si **hay recursos** disponibles, lo pone en ejecución.
  3. Si no, **espera** a que se liberen.
- Para decidir, el planificador necesita una **descripción del trabajo**:
  - número de tareas y prioridad;
  - relación entre ellas (DAG);
  - estimación de recursos y de tiempo de ejecución;
  - restricciones.
- Una vez lanzado el trabajo, **no le hace seguimiento**.

### 6. ¿Cuáles son las políticas para seleccionar el siguiente trabajo a ejecutar? de una breve descripción de cada una.

| Política | Descripción |
|---|---|
| **FCFS** (first-come-first-serve) | Se respeta el **orden de llegada** de los trabajos |
| **SJF** (shortest-job-first) | Primero el trabajo **más pequeño**, medido en recursos, número de procesadores o tiempo estimado |
| **LJF** (longest-job-first) | Lo contrario: primero el **más grande** |
| **Basadas en prioridades** | Criterios administrativos: costo de los recursos, número de trabajos enviados o **fecha límite** (EDF, earliest-deadline-first) |

- A cualquiera de ellas se le puede aplicar **backfilling** (pregunta 7).

### 7. ¿Cómo funciona el algoritmo de Backfilling?

- Es una **modificación aplicable a cualquier política** anterior.
- Si el trabajo que eligió la política **no tiene recursos** para entrar, en vez de dejar el sistema esperando se busca **otro trabajo de la cola que pida menos recursos** y que sí quepa.
- Así se **aprovechan los huecos** del sistema.
- **Problema:** los trabajos que piden muchos recursos podrían **no ejecutarse nunca**, porque siempre se cuela uno pequeño.
- **Backfilling con reservas:** se calcula **cuándo podrá entrar** el trabajo grande (según los tiempos estimados) y solo se dejan pasar trabajos pequeños que **terminen antes** de ese momento. Se aprovecha el sistema **sin retrasar indefinidamente** a los grandes.

### 8. ¿De qué se trata la planificación dinámica de procesos?

- Una vez desplegado el trabajo, **revisa y corrige** el reparto **mientras se ejecuta**, según el comportamiento del sistema. La estática, en cambio, lanza el trabajo y se olvida.
- Para eso:
  - **evalúa el estado del sistema** y toma acciones correctivas;
  - resuelve **desequilibrios** entre las tareas de un problema paralelo;
  - **reacciona ante fallos** de nodos (caídas o fallos parciales);
  - permite un uso **no dedicado** del sistema.
- Requiere **monitorizar** el sistema. Sus herramientas son el **equilibrado de carga**, la **migración de procesos**, la **migración de datos** y el **equilibrado de conexiones**.

### 9. ¿Cuál es la diferencia entre Load Sharing y Load Balancing?

| | Load Sharing (reparto de carga) | Load Balancing (equilibrado de carga) |
|---|---|---|
| Objetivo | Que **ningún procesador esté ocioso** mientras hay una tarea esperando en otro | Que la carga de **todos los procesadores sea igual** |
| Idea | Que el estado de los procesadores no sea diferente (ocupado vs. libre) | Medir la carga y nivelarla, aunque varía durante la ejecución |

- Son conceptos muy parecidos y la mayoría de estrategias sirven para ambos. Load balancing es **más exigente**, porque necesita medir cuánta carga tiene cada nodo.

### 10. ¿Cómo se puede medir la carga del sistema para calcular su distribución?

- Los nodos intercambian información sobre su carga. Algunas medidas:
  - **% de uso de CPU** en un instante.
  - **Número de procesos listos** para ejecutar (esperando en la cola).
  - **Número de fallos de página** o de **swapping**.
  - Una **combinación de varios factores**.
- Si los nodos son **heterogéneos** (con distinta capacidad), la medida debe tenerlo en cuenta: el mismo número de procesos no pesa igual en un nodo potente que en uno débil.

### 11. Explica el algoritmo de equilibrio de carga iniciado por el emisor.

- Lo inicia el **nodo sobrecargado** (el emisor) **cuando se crea un proceso nuevo**:
  1. Si su cola de procesos **Q no supera el umbral T**, ejecuta el proceso **localmente**.
  2. Si **Q > T**, busca un nodo destino y le **solicita** que ejecute el proceso.
  3. Si lo acepta, hay **ejecución remota**. Si no, prueba con otro, hasta un máximo de **Pmax** intentos; si se agotan, lo ejecuta localmente.
- Formas de elegir el destino:
  - un nodo **al azar**;
  - probar nodos hasta encontrar uno que acepte;
  - consultar varios y elegir el **menos cargado**.
- **Es inestable con carga alta:** si todos están ocupados, todos buscan receptores, nadie acepta y se gastan mensajes sin resultado.

### 12. Explica el algoritmo de equilibrio de carga iniciado por el receptor.

- Lo inicia el **nodo con poca carga** (el receptor) **cuando termina un proceso**:
  1. Si su cola **Q no baja del umbral T**, sigue ejecutando.
  2. Si **Q < T**, busca un nodo cargado y le **solicita trabajo**. Por ejemplo, muestrea al azar un número limitado de nodos hasta encontrar uno con carga mayor al umbral.
  3. Si recibe una **oferta**, trae el proceso y lo ejecuta. Si no encuentra (hasta **Pmax** intentos), espera a que termine otro proceso o un tiempo fijo y reintenta.
- **Es estable:** con carga alta es muy probable que los receptores encuentren emisores.
- Desventaja: a veces tiene que mover procesos que **ya están en ejecución** (migración), lo que es más costoso.

### 13. Explica el algoritmo de equilibrio de carga simétrico.

- **Combina** los dos anteriores. Cada nodo compara su carga con la **carga media estimada** del sistema y un margen:
  - por debajo de **Tmin** es **receptor**;
  - por encima de **Tmax** es **emisor**;
  - entre Tmin y Tmax está **equilibrado**.
- **Parte iniciada por el emisor:**
  1. El emisor difunde **SOBRECARGADO** y espera **ACEPTAR**.
  2. Un receptor responde **ACEPTAR**.
  3. Si llega el ACEPTAR y el nodo **todavía** es emisor, transfiere el proceso más adecuado.
  4. Si no llega, difunde **CAMBIO-MEDIA** para **subir** la carga media estimada en los demás nodos.
- **Parte iniciada por el receptor:**
  1. El receptor difunde **DESCARGADO** y espera mensajes SOBRECARGADO.
  2. Si llega uno, responde ACEPTAR.
  3. Si no llega ninguno, difunde **CAMBIO-MEDIA** para **bajar** la media estimada.
- Aprovecha lo mejor de ambos: con carga baja actúan los emisores y con carga alta, los receptores.

### 14. Explica de qué se trata balanceo de conexiones (equilibrado de conexiones).

- En sistemas como los **servidores web**, cada "trabajo" es una **conexión remota** que hace una petición, y la carga se debe repartir entre **varios servidores réplica**.
- **Problema:** la **dirección del servicio es única** (un solo nombre o IP para todos los clientes).
- **Solución:** redirigir cada conexión a uno de los servidores:

| Nivel | Cómo funciona |
|---|---|
| **DNS** | El nombre del servicio devuelve **distintas IP** (por ejemplo, una diferente en cada consulta) |
| **IP** | Un equipo intermedio **reescribe la dirección** del paquete (NAT) o lo **encapsula** hacia el servidor elegido |
| **MAC** | Todos los servidores comparten la IP y la trama se reenvía a la **dirección MAC** del servidor elegido |

- Visto en clase (clase 19): un nombre del DNS puede devolver varias direcciones para repartir la carga entre réplicas.

## Sincronización, concurrencia y transacciones

### 15. Explica los algoritmos de sincronización de relojes físicos: Cristian, Berkeley y NTP

Los relojes de las máquinas **no están sincronizados** y se desvían. Hay que sincronizarlos **entre sí** o con la hora real (**UTC**, que se recibe por señal terrestre o satelital).

- **Cristian** (sincroniza con UTC):
  1. El cliente pide la hora a un **servidor de tiempo** en T0.
  2. Recibe la respuesta en T1.
  3. Suma a la hora del servidor el tiempo que tardó la respuesta en llegar: **(T1 − T0 − I) / 2**, donde I es el tiempo que el servidor tardó en atender.
  - Para más precisión, se hacen varias mediciones y se descartan las que tardan demasiado.
- **Berkeley** (sincroniza los relojes entre sí):
  1. Un **servidor de tiempo** pregunta periódicamente la hora a **todas** las máquinas.
  2. Calcula el **promedio**.
  3. Le dice a cada máquina **cuánto ajustar**: adelantar, o disminuir la velocidad de su reloj (no se atrasa de golpe).
  - Ejemplo: servidor 3:00, nodos 3:25 y 2:50 → promedio 3:05 → ajustes +5, −20 y +15.
  - Si el servidor cae, se elige otro con un algoritmo de elección.
- **NTP** (Network Time Protocol) (sincroniza con UTC sobre Internet, donde el retardo es grande y variable):
  - Usa una **jerarquía de servidores en estratos**; si uno falla, se reorganiza la jerarquía.
  - Usa **datagramas UDP** y tiene tres modos:
    - **multicast** (para LAN, baja precisión);
    - **llamada a procedimiento** (como Cristian, mejor precisión);
    - **simétrico** (dos servidores intercambian mensajes, la mayor precisión).

### 16. Explica los algoritmos de sincronización de relojes lógicos: Lamport y Mattern & Fidge

Cuando no hace falta la hora real sino el **orden de los eventos**, se usa la relación **"sucedió antes" (→)**:
- dentro de un proceso, el orden local;
- un envío sucede antes que su recepción;
- es transitiva.

Si no se puede deducir el orden, los eventos son **concurrentes**.

- **Lamport:** cada proceso tiene un **contador entero** LC.
  1. En cada evento: **LC = LC + 1**.
  2. Al enviar un mensaje, se **adjunta** el valor de LC.
  3. Al recibir un mensaje con valor t: **LC = max(LC, t) + 1**.
  - Garantiza que si **a → b**, entonces **LC(a) < LC(b)**. Pero **al revés no**: LC(a) < LC(b) no significa que a ocurrió antes, pueden ser concurrentes. Es un **orden parcial**; para un orden total se desempata con el número del proceso.
- **Mattern y Fidge (relojes vectoriales):** cada proceso tiene un **vector** V con una posición por nodo (N posiciones), todas en 0 al inicio.
  1. En cada evento del proceso i: **V[i] = V[i] + 1**.
  2. Al recibir un mensaje con el vector t: para cada k, **V[k] = max(V[k], t[k])**, y luego V[i] + 1.
  - **Siempre** se puede saber si dos eventos tienen relación de precedencia o son concurrentes. Por ejemplo, (3,0,0) y (2,3,2) son concurrentes porque ninguno es menor o igual al otro en todas las posiciones.
- Usos: ordenar eventos, detectar violaciones de causalidad y multicast causal. El reloj viaja como campo adicional en los mensajes.

### 17. ¿Qué es un snapshot de un sistema?

- Es una **"foto" del estado global** de un sistema distribuido: la **agregación del estado local de cada componente** más los **mensajes que están en tránsito** en ese momento.
- Se necesita porque no hay reloj común: **no se puede ver todo el sistema en un mismo instante**.
- Sirve para situaciones que solo se pueden decidir con el estado global:
  - **recolección de basura** (¿alguien referencia todavía este objeto?);
  - **detección de interbloqueos** (¿hay ciclos en el grafo de espera?);
  - **detección de terminación** (que todos estén esperando no basta si hay mensajes viajando).

### 18. ¿Por qué es importante que el corte de un snapshot del sistema sea consistente?

- Un **corte** marca hasta qué evento se toma el estado de cada proceso. Es **consistente** si, cuando incluye la **recepción** de un mensaje, también incluye su **envío**.
- Si no es consistente, el snapshot muestra un estado que **nunca pudo existir**: un mensaje recibido que nadie envió (**un efecto sin causa**). Cualquier conclusión sacada de ese estado (un interbloqueo, una terminación, un objeto sin referencias) **sería falsa**.
- Que un mensaje esté **enviado pero no recibido** sí está permitido: se guarda como mensaje **en tránsito** dentro del snapshot.

### 19. Explica los algoritmos de exclusión mutua: centralizado, relojes lógicos y votación

La exclusión mutua coordina a varios procesos para que **solo uno a la vez** use un recurso o una sección crítica, **sin variables compartidas** y evitando interbloqueos e inanición.

- **Centralizado:**
  1. Un **coordinador** gestiona una cola de peticiones.
  2. El proceso envía **enter**. Si el recurso está libre, el coordinador responde **OK**; si no, no responde (el cliente queda bloqueado en la cola).
  3. Al terminar, el proceso envía **exit** y el coordinador da OK al siguiente de la cola.
  - **3 mensajes** por acceso; es el más simple.
  - **La caída del coordinador es crítica** (hay que elegir otro).
  - No garantiza el orden de llegada.
- **Relojes lógicos (Ricart y Agrawala):**
  1. El proceso que quiere entrar envía una **solicitud con su marca de tiempo a todos**.
  2. Cada receptor responde según su situación:
     - si no está en la sección ni quiere entrar, responde **OK**;
     - si **está dentro**, no responde (encola la petición);
     - si **también quiere entrar**, compara las marcas: si la del otro es **menor**, responde OK; si no, entra él primero.
  3. Se entra al recibir **N − 1 OK**.
  - **2(N − 1) mensajes** (N con multicast).
  - **Garantiza el orden**.
- **Votación (Maekawa):**
  - Para reducir mensajes, cada proceso pide permiso solo a su **distrito** (un subconjunto de procesos), no a todos.
  - Los distritos se diseñan para que **dos cualesquiera tengan al menos un miembro en común**: ese miembro no puede votar por dos a la vez.
  - Entra el que obtiene los votos (la **mitad más uno**).
  - Solo se necesitan unos **√N mensajes**.
  - Puede producir interbloqueos; variantes como **Saunders** los evitan con marcas de tiempo.

### 20. Explica los algoritmos de elección: algoritmo del matón, algoritmos de anillo y algoritmo de invitación

Sirven para elegir un **coordinador único** (por ejemplo, cuando el anterior falló).

- **Algoritmo del matón (bully):** elige al proceso **vivo con el ID más alto**.
  1. Un proceso que nota que el coordinador no responde envía **ELECCIÓN** a todos los de **ID mayor**.
  2. Si **nadie responde**, se proclama coordinador y envía **COORDINADOR** a los de ID menor.
  3. Si alguno responde **OK**, abandona: ese otro proceso sigue la elección.
  4. Quien recibe ELECCIÓN de un ID menor responde OK e inicia su propia elección.
- **Algoritmo en anillo:**
  1. Los procesos forman un **anillo lógico** y se hace circular un mensaje de elección.
  2. Cada proceso que lo recibe lo reenvía así:
     - si el ID del mensaje es **menor** que el suyo, lo reenvía con **su** ID;
     - si es **mayor**, lo reenvía igual.
  3. Si un proceso recibe el mensaje con **su propio ID**, no lo reenvía: **él es el coordinador**.
- **Algoritmo de invitación:** resuelve los problemas de los anteriores, que dependen de **timeouts**: un retraso puede elegir **varios líderes**, y una red partida puede **aislar** grupos.
  1. Si un proceso pierde al líder, **se declara líder** de su propio grupo.
  2. Periódicamente, cada líder **busca a otros líderes** y los **invita**.
  3. Los grupos se **unen** con mensajes de aceptación, y el líder reconoce a los miembros de su grupo.
- Visto en clase (clase 7): en maestro-trabajador, si cae el maestro se usa un algoritmo de elección.

### 21. ¿Qué es una transacción? ¿Dónde es útil usar transacciones?

- Una **transacción** es un **conjunto de operaciones agrupadas en un bloque** que se ejecuta **completo o no se ejecuta**. Cumple las propiedades **ACID** (pregunta 22).
- Tiene tres operaciones:
  - **beginTransaction()** inicia el bloque;
  - **endTransaction()** lo confirma (todas las operaciones se completan);
  - **abortTransaction()** lo cancela en cualquier punto y **vuelve al estado anterior**. También se aborta si hay errores.
- **Dónde es útil:** siempre que varias operaciones deban verse como **una sola** y haya **acceso concurrente** a los mismos datos:
  - **bancos** (una transferencia retira de una cuenta y deposita en otra: si falla a la mitad, no puede desaparecer el dinero);
  - **reservas** de vuelos u hoteles (no vender dos veces el mismo asiento);
  - **bases de datos** y comercio electrónico (pedido + pago + inventario).
- Sin transacciones aparecen problemas como la **actualización perdida** (dos procesos leen el mismo saldo y uno pisa el cambio del otro) o la **recuperación inconsistente** (sumar saldos a mitad de una transferencia da un total falso).

### 22. ¿A qué hace referencia el concepto ACID?

Son las cuatro propiedades que debe cumplir una transacción:

| Propiedad | Significado |
|---|---|
| **A**tomicidad | La transacción se realiza **completa o no se realiza nada** |
| **C**onsistencia | El estado anterior y el posterior a la transacción son **estados estables (consistentes)** |
| A**I**slamiento | Los estados intermedios **solo son visibles dentro** de la propia transacción |
| **D**urabilidad | Las modificaciones de una transacción completada **se mantienen** |

- Visto en clase: las transacciones ACID del portal de AstroSearch (clase 14) y la semántica de transacciones atómicas del sistema de archivos (clase 18).

### 23. ¿Para qué sirven los cerrojos en un S.D?

- Sirven para controlar el **acceso concurrente** a objetos compartidos y evitar que dos transacciones se pisen.
  - Cada objeto compartido tiene un **cerrojo**: se **cierra** al empezar a usarlo y se **libera** al terminar la operación.
  - Mientras está cerrado, la otra transacción **espera**.
- Así las operaciones quedan **secuenciales equivalentes**: el resultado es como si se hubieran ejecutado una detrás de otra.
  - Ejemplo: si T bloquea la cuenta B, lee 200 y escribe 220, U tiene que esperar y luego lee 220. Así **no se pierde la actualización**.
- Hay cerrojos de **lectura** y de **escritura**, y se pueden aplicar con distinta **granularidad** (todo el objeto o una parte).
- Su riesgo son los **interbloqueos** (pregunta 24).
- Otras alternativas a los cerrojos: el **control optimista** y la **ordenación por marcas de tiempo**:
  - **Control optimista:** se trabaja sobre valores tentativos y se valida al final; si hay conflicto, se aborta.

### 24. ¿Cómo ocurren los interbloqueos entre procesos? ¿Cómo se pueden resolver?

- **Cómo ocurren:** varios procesos compiten por cerrojos **de forma cíclica**. Cada uno tiene un recurso y espera otro que tiene el siguiente.
  - Ejemplo: T tiene el cerrojo de A y espera B; U tiene B y espera A. **Ninguno avanza nunca**.
- **Cómo se tratan:**
  - **Detección:** se construye un **grafo de espera** (quién espera a quién) y se buscan **ciclos**. Como es un problema de estado global, se apoya en los snapshots.
  - **Prevención:** cerrar **todos los cerrojos** de la transacción **antes de empezar**. Funciona, pero es **poco eficiente**.
  - **Resolución:** lo más habitual es usar **timeouts**. Si un cerrojo tarda demasiado, se **aborta la transacción** propietaria del cerrojo, se liberan sus recursos y luego se reintenta.

## Fiabilidad y seguridad

### 25. ¿Qué tipos de fallos se pueden dar en un sistema distribuido? Explica cada uno de ellos.

Pueden fallar procesadores, red, dispositivos y software. Los fallos se clasifican de dos formas.

**Por su duración:**

| Tipo | Explicación |
|---|---|
| **Transitorio** | Falla **una vez** y luego funciona correctamente |
| **Intermitente** | El fallo **aparece y desaparece** |
| **Permanente** | Una vez falla, el elemento **ya no se recupera** |

**Por el comportamiento del componente:**

| Tipo | Explicación | Ejemplo |
|---|---|---|
| **Fallo de parada** | El componente **se detiene** y no interfiere con el resto | Procesador apagado, disco que no lee ni escribe |
| **Fallo por omisión** | **No responde a parte** de su cometido | Canal que pierde mensajes, datos inaccesibles |
| **Fallo de temporización** (rendimiento) | No cumple el rendimiento esperado: responde **demasiado tarde** | Red congestionada |
| **Fallo de respuesta** | Responde **incorrectamente** | Reloj que se adelanta o se atrasa |
| **Fallo bizantino** (arbitrario) | Comportamiento **arbitrario e incluso malicioso**, descontrolado | Procesador comprometido, disco con datos corruptos |

- La **red** puede presentar **todos** los tipos de fallo.
- Las soluciones se basan generalmente en la **replicación**.

### 26. ¿Cómo ayuda la replicación en la fiabilidad del sistema distribuido?

- Replicar es tener **copias de datos, servicios o recursos** (réplicas) en varios nodos. Con eso:
  - **mejora la disponibilidad:** si una réplica falla, otra atiende;
  - da **tolerancia a fallos:** el servicio sobrevive a la caída de nodos;
  - **mejora el rendimiento:** las lecturas se reparten entre réplicas.
- Exige **transparencia** (el usuario ve un solo objeto) y **coherencia** entre copias:
  - **débil:** puede devolver un valor obsoleto, como el DNS;
  - **estricta:** siempre el valor actualizado, pero menos eficiente.
- Hay dos esquemas:

| | Copia primaria | Copias simétricas |
|---|---|---|
| Funcionamiento | Las lecturas van a cualquier copia; las **actualizaciones van al primario**, que las propaga a las secundarias | El front-end envía la petición a **todas** las réplicas (multicast) y se **vota** con quórum |
| Si falla | Si cae el primario **se elige otro**. Con N servidores sobrevive a **N − 1 fallos** | **2N + 1** réplicas toleran **N fallos bizantinos** |
| Límite | **No** soporta fallos bizantinos del primario | Necesita multicast **fiable y ordenado** |

- Visto en clase (clase 10): replicación **pasiva** (= copia primaria) y **activa** (= copias simétricas). La clase 18 vio el failover del primario por votación con quórum.

### 27. ¿Qué tipos de peligros podemos enfrentar en el tema de la seguridad de sistemas distribuidos? De una breve descripción de cada uno.

La seguridad busca cuatro cosas:
- **confidencialidad:** solo las partes autorizadas acceden;
- **integridad:** solo ellas modifican;
- **disponibilidad:** el sistema está disponible para quien tiene permiso;
- **autenticación:** se puede verificar la identidad.

Hay cuatro peligros, uno contra cada requisito:

| Peligro | Descripción | Ataca a | Ejemplo |
|---|---|---|---|
| **Interrupción** | Se destruye un componente o queda no disponible | Disponibilidad | Destruir un disco, borrar el gestor de ficheros |
| **Intercepción** | Alguien no autorizado accede a la información | Confidencialidad | Escuchar el canal, copiar programas ilícitamente |
| **Modificación** | Alguien no autorizado altera un componente | Integridad | Alterar un programa o el contenido de los mensajes |
| **Fabricación** | Alguien no autorizado inserta objetos falsos | Autenticación | Insertar registros en un fichero o mensajes en la red |

### 28. ¿Qué tipo de ataques pueden ser realizados al canal de comunicación del sistema?

- **Ataques pasivos:** solo **espían o monitorizan** las transmisiones, sin cambiarlas.
  - **Lectura del contenido** de los mensajes.
  - **Análisis de tráfico:** aunque los mensajes vayan cifrados, se observa quién habla con quién, cuánto y cuándo.
- **Ataques activos:** **modifican o crean** flujos de datos.
  - **Enmascaramiento:** un elemento **se hace pasar por otro**.
  - **Reenvío:** se **captura** un mensaje válido y se **retransmite** después (por ejemplo, repetir una orden de pago).
  - **Modificación de mensajes:** se altera parte de un mensaje válido.
  - **Denegación de servicio:** se impide o dificulta el uso normal de las comunicaciones.

### 29. ¿Qué problemas de seguridad nos podemos enfrentar en un sistema distribuido?

**Según el elemento afectado:**

| Elemento | Confidencialidad | Integridad | Disponibilidad |
|---|---|---|---|
| **Hardware** | Robado, copiado, pinchado | Falsificado | Destruido, sobrecargado, fallido |
| **Software** | Robado, copiado, pirateado | Caballo de Troya, modificado, falsificado | Borrado, mal instalado, caducado |
| **Datos** | Descubiertos, espiados, inferidos | Dañados (error de hardware, de software o del usuario) | Borrados, mal instalados, destruidos |

**Según la amenaza:**
- **Caballo de Troya (troyano):** programa que hace cosas **no autorizadas** escondido en uno útil, como un login modificado que roba contraseñas.
- **Puerta trasera:** agujero de seguridad creado a propósito en un programa privilegiado, como un compilador parcheado para añadir código.
- **Usuarios inexpertos o descuidados** y **usuarios no autorizados** (intrusos).
- **Virus:** pequeño programa que **se reproduce infectando ejecutables**, sin que el usuario lo sepa.
- **Gusano:** código que **se reenvía a sí mismo**. No daña la información, pero consume muchos recursos para infectar otros equipos.
- **Rompedores de sistemas de protección:** programas que intentan romper la seguridad para acceder ilegalmente (como Satan).
- **Denegación de servicio:** bombardeo masivo de peticiones, a menudo con identidades falsas (**spoofing**).
- **Phishing:** copiar una página web para que el usuario crea que está en la original.

### 30. ¿Qué herramientas son útiles para garantizar la seguridad del sistema distribuido?

- **Protección del sistema operativo:** mecanismos y políticas para que cada usuario **solo acceda a sus propios recursos** (archivos, memoria).
- **Cifrado:** la información se cifra con una clave, C(info, K_C), y solo quien tiene la clave para descifrarla, K_D, puede leerla. Protege la **confidencialidad** y la **integridad**. Hay dos sistemas:

| | Clave secreta | Clave pública |
|---|---|---|
| Claves | La **misma** para cifrar y descifrar (K_C = K_D), compartida | **Distintas**: K_C pública y K_D secreta; no se puede deducir una de la otra |
| Ventaja / problema | Rápido, pero hay que **distribuir la clave** de forma segura | No hay que compartir el secreto, pero es **menos eficiente** |
| Ejemplo | **DES** | **RSA** |

- **Autenticación con Kerberos** (MIT): verifica la identidad de clientes y servidores con un **tercero de confianza** que conoce las claves secretas de todos.
  - Las claves **no viajan** por la red.
  - Los **tickets expiran**.
  - Las **marcas de tiempo** detectan reenvíos.
  - Se usa en AFS, el RPC de Sun y Windows.
  - Funciona así:
    1. En el login, el **Servidor de Autenticación (AS)** entrega un **ticket para el TGS (TGT)**.
    2. Con el TGT, el **Servidor de Concesión de Tickets (TGS)** entrega **tickets** para cada servidor.
    3. El cliente presenta al servidor el **ticket** (cifrado con la clave del servidor) más un **autenticador** (hora y checksum, cifrados con la clave de sesión).
  - El TGS existe para que la contraseña del usuario no tenga que estar disponible todo el tiempo.
- Visto en clase: Kerberos en NFSv4 (Taller 4) y WS-Security en SOAP (clase 17).
