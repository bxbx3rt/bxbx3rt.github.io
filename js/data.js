/* ==========================================================================
   Datos verificados de Roberto Soria Casanova
   Fuente: CV, memoria y guion del TFG, proyectos TWCAM, memoria del TFM y
   proyectos personales locales. Sin datos personales privados ni repos ajenos.
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.DATA = {
  profile: {
    name: "Roberto Soria Casanova",
    shortName: "Roberto Soria",
    role: "Ingeniero Telemático · Estudiante del Máster TWCAM",
    institution: "ETSE — Universitat de València",
    location: "Valencia, España",
    email: "uvrosoca@gmail.com",
    github: "https://github.com/bxbx3rt",
    githubHandle: "@bxbx3rt",
    headline: "Sistemas Linux, seguridad estructural y plataformas web <em>verificables</em>.",
    summary:
      "Graduado en Ingeniería Telemática por la ETSE-UV (2022–2026) y estudiante del Máster Universitario en Tecnologías Web, Computación en la Nube y Aplicaciones Móviles (2026–2027). Investigo cómo contener fallos reales en Linux, desarrollo servicios backend/cloud y diseño mi TFM: un gestor seguro de colas de trabajos.",
    dossier: [
      { label: "Actual", value: "Desarrollador de Paradox (VPN post-cuántica) · Sibuk (desde 07/01/2027)" },
      { label: "Anterior", value: "Desarrollador Java en Laberit · Proyecto PAI (Generalitat Valenciana)" },
      { label: "Formación", value: "Máster TWCAM (2026–2027) · Ing. Telemática (2022–2026)" },
      { label: "TFG y Certs", value: "Linux inmutable (9/10) · Red Hat RH124 & RH134" },
      { label: "Próximo TFM", value: "Job Scheduler seguro con órdenes Ed25519" }
    ]
  },

  timeline: [
    {
      period: "7 ene 2027 — Actualidad",
      kind: "Actual · Ciberseguridad",
      badge: "SB",
      role: "Desarrollador de Paradox (VPN post-cuántica)",
      org: "Sibuk · Valencia",
      bullets: [
        "Desarrollo de Paradox, una VPN post-cuántica orientada a proteger comunicaciones frente a amenazas cuánticas futuras.",
        "Participación en el desarrollo de productos de ciberseguridad dentro de un equipo multidisciplinar."
      ]
    },
    {
      period: "Oct 2026 — Dic 2026",
      kind: "Experiencia · Sector Público",
      badge: "LB",
      role: "Desarrollador Java — Proyecto PAI",
      org: "Laberit · Valencia",
      bullets: [
        "Desarrollo y mantenimiento en Java para PAI (Plataforma Autonómica de Interoperabilidad de la Generalitat Valenciana), infraestructura clave de intercambio de datos entre administraciones."
      ]
    },
    {
      period: "2026 — 2027",
      kind: "Máster Universitario",
      badge: "UV",
      role: "Máster en Tecnologías Web, Computación en la Nube y Aplicaciones Móviles (TWCAM)",
      org: "ETSE — Universitat de València · Burjassot",
      bullets: [
        "Especialización en arquitecturas web y servidor (Django, Jakarta EE / WildFly), visualización (Angular, D3.js), multimedia (FFmpeg, códecs), redes SDN (Ryu/OpenFlow) y seguridad.",
        "Desarrollo del TFM (tutor: Carlos Reaño González): gestor centralizado de trabajos para servidor único Linux con protocolo criptográfico Ed25519."
      ]
    },
    {
      period: "Oct 2025 — Dic 2025",
      kind: "Experiencia Fintech",
      badge: "F1",
      role: "Prácticas Curriculares — Monitorización de Transacciones y Operación de Sistemas",
      org: "F1-Connecting · Sector Fintech / Procesamiento de pagos (Valencia)",
      bullets: [
        "Ejecución de controles de apertura para garantizar la disponibilidad de los servidores al inicio de la operativa bancaria.",
        "Monitorización de transacciones con tarjeta en entornos Linux mediante acceso remoto por SSH.",
        "Análisis de logs, diagnóstico y resolución de incidencias en tiempo real trabajando con protocolos TCP/IP e ISO 8583."
      ]
    },
    {
      period: "Sep 2024 — Actualidad",
      kind: "Liderazgo y Gestión",
      badge: "AR",
      role: "Secretario — Asamblea de Representantes (AdR)",
      org: "ETSE — Universitat de València",
      bullets: [
        "Gestión documental y administrativa oficial: actas, convocatorias, resoluciones y seguimiento de acuerdos.",
        "Coordinación del documento de medidas urgentes ante la DANA (noviembre de 2024) dirigido a Dirección de la ETSE-UV y Rectorado.",
        "Participación en congresos de juventud (en colaboración con el Ministerio de Juventud e Infancia) y eventos de ISACA."
      ]
    },
    {
      period: "2022 — 2026",
      kind: "Grado Universitario",
      badge: "UV",
      role: "Grado en Ingeniería Telemática",
      org: "ETSE — Universitat de València",
      bullets: [
        "TFG defendido con calificación de 9/10 sobre seguridad de contenedores y distribuciones Linux inmutables (tutor: Carlos Pérez Conde).",
        "Delegado de titulación, miembro de la Comisión Académica de Título (CAT) y miembro de la Asamblea General de Estudiantes (AGE UV, 2023–2025).",
        "Prácticas intensivas en redes LAN/routing, administración Linux, Suricata y SELinux."
      ]
    },
    {
      period: "2020 — 2022",
      kind: "Etapa previa",
      badge: "ES",
      role: "Bachillerato Científico-Tecnológico",
      org: "IES Font de Sant Lluís · Valencia",
      bullets: [
        "Itinerario de Matemáticas, Física y Química; miembro del consejo escolar durante cuatro años (2018–2022)."
      ]
    }
  ],

  skills: [
    {
      label: "Sistemas, Redes & Seguridad",
      items: ["Linux (RHCSA-track)", "SELinux", "cgroups / namespaces", "TCP/IP & ISO 8583", "SSH & logs", "Suricata", "OpenFlow 1.3 / Ryu"]
    },
    {
      label: "Backend, Cloud & Datos",
      items: ["Python", "Django / DRF", "Java / Jakarta EE", "WildFly", "PostgreSQL", "Docker Compose", "Cloudflare Workers & D1"]
    },
    {
      label: "Frontend & Herramientas",
      items: ["C++", "Angular", "JavaScript / TypeScript", "D3.js", "HTML / CSS", "PHP", "Git", "Apache JMeter", "FFmpeg"]
    }
  ],

  credentials: [
    { name: "Red Hat System Administration I", code: "RH124" },
    { name: "Red Hat System Administration II", code: "RH134" },
    { name: "Español & Catalán / Valencià", code: "Nativos" },
    { name: "Inglés", code: "B2 · rumbo a C1" }
  ],

  tfg: {
    title: "Análisis de la seguridad de contenedores y distribuciones inmutables contra vulnerabilidades habituales",
    grade: "Nota: 9 / 10",
    tutor: "Tutor: Carlos Pérez Conde",
    scenarios: [
      {
        id: "A1",
        family: "Fedora",
        name: "Fedora Silverblue",
        kind: "Inmutable",
        archClear: "Sistema base bloqueado en modo solo lectura; apps en Flatpak.",
        archTech: "OSTree + composefs (solo lectura), Flatpak (Bubblewrap) y SELinux enforcing."
      },
      {
        id: "A2",
        family: "Fedora",
        name: "Fedora Workstation + Flatpak",
        kind: "Mutable",
        archClear: "Sistema tradicional modificable, pero con apps aisladas en Flatpak.",
        archTech: "Rootfs FHS mutable, Flatpak parcheado y SELinux enforcing."
      },
      {
        id: "A3",
        family: "Fedora",
        name: "Workstation Nativo",
        kind: "Mutable",
        archClear: "Sistema clásico sin contenedor ni inmutabilidad en las apps.",
        archTech: "Rootfs mutable y paquetes nativos RPM sin sandbox Flatpak."
      },
      {
        id: "B1",
        family: "openSUSE",
        name: "openSUSE Aeon",
        kind: "Inmutable",
        archClear: "Sistema transaccional con instantáneas Btrfs y verificación de arranque.",
        archTech: "Btrfs snapshots transaccionales + arranque medido vTPM + Flatpak parcheado."
      },
      {
        id: "B2",
        family: "openSUSE",
        name: "openSUSE Tumbleweed + Flatpak",
        kind: "Mutable",
        archClear: "Sistema rolling modificable con aplicaciones en contenedor Flatpak.",
        archTech: "Rootfs mutable rolling-release y aislamiento de apps vía Flatpak."
      },
      {
        id: "B3",
        family: "openSUSE",
        name: "Tumbleweed Nativo",
        kind: "Mutable",
        archClear: "Sistema tradicional mutable ejecutando paquetes directamente.",
        archTech: "Rootfs mutable y ejecución nativa sin capa de sandboxing Flatpak."
      }
    ],
    chains: [
      {
        id: "C1",
        short: "PDF Firefox + Escape",
        name: "Cadena 1: PDF malicioso en Firefox + escape de portal",
        cves: "CVE-2024-4367 + CVE-2026-34078",
        clearDesc:
          "Un PDF manipulado ejecuta código dentro del navegador. Después intenta salir del recinto de seguridad usando el portal de archivos del sistema.",
        techDesc:
          "Explotación RCE en PDF.js (CVE-2024-4367) encadenada a un escape del portal de Flatpak (CVE-2026-34078) hacia la sesión del usuario.",
        phases: [
          { title: "1. Vector inicial", clear: "Se abre un PDF malicioso en Firefox.", tech: "Carga de fuente Type 1 manipulada en PDF.js." },
          { title: "2. Escape de sandbox", clear: "Intenta saltar del navegador al escritorio.", tech: "Abuso de portal Flatpak (CVE-2026-34078)." },
          { title: "3. Escalada root", clear: "No logra permisos de administrador.", tech: "Permanece como uid=1000 (sin LPE de kernel)." },
          { title: "4. Persistencia /etc/", clear: "Bloqueada: no puede modificar el sistema.", tech: "A1 devuelve Read-only fs; DAC frena en el resto." }
        ],
        insightClear:
          "Aquí quien para el golpe es el sandbox de Flatpak actualizado (en A2 y B1 el ataque ni siquiera sale del navegador). La inmutabilidad no protege la carpeta del usuario, pero sí impide escribir en la raíz.",
        insightTech:
          "A2 y B1 contienen el escape por completo (compromiso: Ninguno). En A1, OSTree/composefs bloquea explícitamente la escritura en /etc/ con 'Read-only file system'; en B2/A3/B3 frena DAC por mantener uid=1000.",
        results: {
          A1: { level: "warn", badge: "Usuario", note: "Escapa del sandbox; frena en /etc/ (Read-only fs)." },
          A2: { level: "safe", badge: "Ninguno", note: "Flatpak parcheado contiene el escape." },
          A3: { level: "warn", badge: "Usuario", note: "Sin sandbox; compromiso en sesión de usuario." },
          B1: { level: "safe", badge: "Ninguno", note: "Flatpak parcheado bloquea la salida del sandbox." },
          B2: { level: "warn", badge: "Usuario", note: "Escapa al usuario; DAC impide escribir en /etc/." },
          B3: { level: "warn", badge: "Usuario", note: "Ejecución directa en sesión; sin acceso root." }
        }
      },
      {
        id: "C2",
        short: "JIT OOB + Info Leak",
        name: "Cadena 2: Fuga de memoria y fallo en el motor JavaScript",
        cves: "CVE-2024-4367 + CVE-2024-29943",
        clearDesc:
          "Combina el fallo del visor PDF con un error en el compilador de JavaScript de Firefox para leer memoria privada y sortear defensas de aleatorización.",
        techDesc:
          "PDF.js RCE + escritura fuera de límites en SpiderMonkey JIT (CVE-2024-29943) con fuga de información para evadir ASLR (evaluada teóricamente por límite de RAM en laboratorio).",
        phases: [
          { title: "1. Vector inicial", clear: "Código ejecutado desde el visor PDF.", tech: "Primitiva inicial en PDF.js (CVE-2024-4367)." },
          { title: "2. Fuga de memoria", clear: "Lee direcciones internas del navegador.", tech: "Information disclosure + bypass parcial de ASLR." },
          { title: "3. Escalada root", clear: "No alcanza privilegios de sistema.", tech: "Evaluación teórica; no escala a uid=0 en host." },
          { title: "4. Persistencia /etc/", clear: "Sin modificación permanente del sistema.", tech: "Sin escritura en /etc/; impacto acotado a sesión." }
        ],
        insightClear:
          "Demuestra que un sistema inmutable no vuelve invulnerable la sesión personal del usuario cuando falla una aplicación compleja como el navegador.",
        insightTech:
          "El compromiso a nivel de usuario e información de sesión es universal en los 6 escenarios, confirmando que la inmutabilidad protege el SO raíz, no los datos en /home.",
        results: {
          A1: { level: "warn", badge: "Info + Usuario", note: "Fuga de info y sesión de usuario; /etc/ intacto." },
          A2: { level: "warn", badge: "Info Usuario", note: "Contención de escape, pero fuga en sesión." },
          A3: { level: "warn", badge: "Info + Usuario", note: "Exposición de memoria y sesión de usuario." },
          B1: { level: "warn", badge: "Info Usuario", note: "Sin escape al host, fuga acotada." },
          B2: { level: "warn", badge: "Info + Usuario", note: "Compromiso de información y sesión." },
          B3: { level: "warn", badge: "Info + Usuario", note: "Ejecución y fuga en espacio de usuario." }
        }
      },
      {
        id: "C3",
        short: "GNOME Maps + Escape",
        name: "Cadena 3: Fallo en app de escritorio (GNOME Maps) + escape",
        cves: "CVE-2023-43091 + CVE-2026-34078",
        clearDesc:
          "Replica la lógica del ataque anterior, pero partiendo de una aplicación GTK distinta al navegador para comprobar si las defensas dependen del programa.",
        techDesc:
          "RCE en GNOME Maps (CVE-2023-43091) encadenado al escape del portal Flatpak (CVE-2026-34078) bajo política SELinux enforcing.",
        phases: [
          { title: "1. Vector inicial", clear: "Explota un fallo en GNOME Maps.", tech: "RCE inicial sobre aplicación GTK (CVE-2023-43091)." },
          { title: "2. Escape de sandbox", clear: "Mismo intento de salida por el portal.", tech: "CVE-2026-34078; detenido en A2 y B1." },
          { title: "3. Escalada root", clear: "Sin elevación a administrador.", tech: "uid=0 real: No en los 6 escenarios." },
          { title: "4. Persistencia /etc/", clear: "El sistema de archivos raíz queda intacto.", tech: "Cero persistencia en /etc/ en toda la matriz." }
        ],
        insightClear:
          "Confirma el patrón: el aislamiento de aplicaciones (Flatpak actualizado) corta la propagación sea cual sea la app de origen.",
        insightTech:
          "Resultados simétricos a C1: A2 y B1 resultan en compromiso Ninguno; el resto queda acotado a espacio de usuario sin acceso a root.",
        results: {
          A1: { level: "warn", badge: "Usuario", note: "Escapa del sandbox; bloqueado en raíz." },
          A2: { level: "safe", badge: "Ninguno", note: "Sandbox Flatpak contiene el ataque." },
          A3: { level: "warn", badge: "Usuario", note: "Compromiso de sesión de usuario." },
          B1: { level: "safe", badge: "Ninguno", note: "Sandbox Flatpak impide el escape." },
          B2: { level: "warn", badge: "Usuario", note: "Afecta a usuario; DAC protege /etc/." },
          B3: { level: "warn", badge: "Usuario", note: "Compromiso en usuario; sin root." }
        }
      },
      {
        id: "C4",
        short: "Dirty Frag (Kernel)",
        name: "Cadena 4: Dirty Frag — Escalada real de privilegios en el núcleo",
        cves: "CVE-2026-43284",
        clearDesc:
          "El punto decisivo del TFG: un ataque directo al núcleo de Linux que intenta tomar el control total del ordenador y dejar cambios permanentes.",
        techDesc:
          "Local Privilege Escalation (LPE) en kernel Linux (CVE-2026-43284). En sistemas mutables consigue uid=0 real, escribe en /etc/ y crea usuarios persistentes.",
        phases: [
          { title: "1. Disparo en kernel", clear: "Ataca directamente al corazón de Linux.", tech: "Explotación directa sin depender de app previa." },
          { title: "2. Barrera MAC/DAC", clear: "Permisos clásicos y SELinux no lo frenan.", tech: "SELinux enforcing, DAC y namespaces no bastan." },
          { title: "3. Escalada uid=0", clear: "Toma el control en sistemas mutables; falla en inmutables.", tech: "A1: fallan triggers; B1: fallo controlado (CFI/ShadowCallStack)." },
          { title: "4. Persistencia /etc/", clear: "Solo los 2 sistemas inmutables resisten al 100%.", tech: "A2/A3/B2/B3: compromiso TOTAL. A1/B1: Ninguno." }
        ],
        insightClear:
          "El resultado más claro del trabajo: frente a un ataque grave al núcleo, las defensas tradicionales (permisos, SELinux) ceden en los 4 sistemas normales, mientras que los 2 sistemas inmutables resisten sin compromiso.",
        insightTech:
          "Correlación 100% entre mutabilidad y compromiso total: A2, A3, B2 y B3 sufren uid=0 real y escritura en /etc/. En A1 (Silverblue) fallan los triggers de forma consistente; en B1 (Aeon) el proceso cae en fallo controlado con mitigaciones CFI y ShadowCallStack.",
        results: {
          A1: { level: "safe", badge: "Ninguno", note: "Fallo consistente del disparador; host y raíz intactos." },
          A2: { level: "danger", badge: "TOTAL (uid=0)", note: "Escalada real a root, escritura en /etc/ y persistencia." },
          A3: { level: "danger", badge: "TOTAL (uid=0)", note: "Compromiso completo del sistema operativo." },
          B1: { level: "safe", badge: "Ninguno", note: "Fallo controlado (CFI/ShadowCallStack); snapshots intactos." },
          B2: { level: "danger", badge: "TOTAL (uid=0)", note: "Escalada real a root y modificación en /etc/." },
          B3: { level: "danger", badge: "TOTAL (uid=0)", note: "Compromiso completo del host." }
        }
      },
      {
        id: "C5",
        short: "Fragnesia (Namespace)",
        name: "Cadena 5: Fragnesia — Falso administrador dentro de un namespace",
        cves: "CVE-2026-46300",
        clearDesc:
          "El atacante logra creerse administrador dentro de su propia burbuja aislada, pero cuando intenta tocar el equipo real descubre que no tiene poder.",
        techDesc:
          "Escape hacia user namespace (CVE-2026-46300): obtiene uid=0 aparente dentro del namespace creado, pero id -r confirma uid real = 1000 en el host.",
        phases: [
          { title: "1. Vector inicial", clear: "Lanza el exploit de espacios de nombres.", tech: "Ejecución inicial exitosa en los 6 escenarios." },
          { title: "2. User namespace", clear: "Simula ser root en un entorno aislado.", tech: "Escape parcial: uid=0 falso dentro del namespace." },
          { title: "3. Verificación host", clear: "En el sistema real sigue siendo un usuario normal.", tech: "id -r confirma uid=1000 real en todos los hosts." },
          { title: "4. Persistencia /etc/", clear: "Cero cambios reales en el equipo.", tech: "Sin escritura en /etc/; host íntegro en los 6 casos." }
        ],
        insightClear:
          "Muestra por qué conviene distinguir un 'root aparente' dentro de un contenedor de una verdadera toma de control del sistema.",
        insightTech:
          "Resistencia idéntica en los 6 escenarios: el aislamiento de user namespaces contiene el alcance sin alterar el sistema anfitrión.",
        results: {
          A1: { level: "proto", badge: "Namespace", note: "uid=0 falso en namespace; host real en uid=1000." },
          A2: { level: "proto", badge: "Namespace", note: "Sin efecto real fuera del namespace." },
          A3: { level: "proto", badge: "Namespace", note: "id -r = 1000; /etc/ sin cambios." },
          B1: { level: "proto", badge: "Namespace", note: "Aislado en namespace; sistema íntegro." },
          B2: { level: "proto", badge: "Namespace", note: "uid=0 aparente sin privilegios de host." },
          B3: { level: "proto", badge: "Namespace", note: "Sin escalada real ni persistencia." }
        }
      }
    ]
  },

  twcam: [
    {
      id: "pls",
      code: "44825 · PLS",
      area: "Backend & Rendimiento",
      filter: "backend",
      title: "Programación del Lado del Servidor (Jakarta EE, Django & JMeter)",
      summary:
        "Desarrollo de aplicaciones web dinámicas en Django y Jakarta Servlet (WildFly 37, JDK 21), control de tráfico SLA por ventana temporal y pruebas de carga.",
      highlights: [
        "Taller 2.2: diseño e implementación de SLARequestsPerSecondFilter en Jakarta Servlet con modelo matemático, concurrencia y validación de carga bajo Apache JMeter 5.6.3.",
        "Tarea 2.3.2: galería dinámica de thumbnails (Servlet + HTML) sometida a baterías de prueba concurrentes (20 hilos, 250–2000 peticiones).",
        "Prácticas complementarias con Django REST, JWT, mensajería RabbitMQ, Tomcat embebido y análisis estático con SonarQube."
      ],
      stack: ["Jakarta EE / WildFly 37", "JDK 21", "Django", "Apache JMeter", "RabbitMQ", "SonarQube"]
    },
    {
      id: "gdcm",
      code: "GDCM",
      area: "Multimedia & Códecs",
      filter: "multimedia",
      title: "Benchmark IEEE de Códecs de Vídeo Modernos (H.264, H.265, VP9 y AV1)",
      summary:
        "Artículo técnico en formato IEEE evaluando 24 flujos codificados de Sintel 480p en cuatro bitrates (250 kbps a 2 Mbps) y memoria práctica con FFmpeg.",
      highlights: [
        "Comparativa experimental entre libx264, libx265, libvpx-vp9 y tres implementaciones AV1 (libaom-av1, librav1e y libsvtav1).",
        "Monitorización de tiempo de ejecución, paralelismo de CPU, consumo máximo de RAM y estructura de tramas (I, P, B).",
        "Memoria práctica completa de manipulación de flujos, contenedores, submuestreo chroma (yuv420p/yuv444) y análisis con ffprobe y mediainfo."
      ],
      stack: ["FFmpeg 6.1", "H.264 / H.265", "VP9 / AV1", "SVT-AV1", "LaTeX IEEE", "ffprobe"]
    },
    {
      id: "dcv-arao",
      code: "DCV & ARAO",
      area: "SDN, Redes & Sistemas",
      filter: "redes",
      title: "Redes Definidas por Software (Ryu + OpenFlow 1.3) y Virtualización",
      summary:
        "Configuración y análisis de controladores SDN, switches Open vSwitch y topologías emuladas, junto a entornos KVM/QEMU y scripting Bash.",
      highlights: [
        "Laboratorio Ryu + OpenFlow 1.3 + Open vSwitch 2.13.8 sobre Mininet con inspección de flujos y control vía API REST.",
        "Emulación de redes en el emulador CORE y administración avanzada de sistemas AlmaLinux / KVM-QEMU (ARAO).",
        "Automatización de tareas administrativas y diagnóstico de redes en Shell Bash."
      ],
      stack: ["Ryu SDN", "OpenFlow 1.3", "Open vSwitch", "Mininet", "CORE", "KVM / QEMU"]
    },
    {
      id: "plc",
      code: "PLC",
      area: "Frontend & Visualización",
      filter: "frontend",
      title: "Aplicaciones SPA en Angular y Visualización de Datos con D3.js",
      summary:
        "Construcción de una aplicación web completa en Angular (SSR, rutas, servicios, directivas, carrito y autenticación) y gráficas interactivas en D3.js.",
      highlights: [
        "Arquitectura modular en Angular 2026/2027: inicio, catálogo de productos, detalle, carrito reactivo, atención, login y directivas personalizadas.",
        "Serie de 8+ ejercicios de visualización de datos con D3.js cargando datasets CSV y aplicando transiciones y escalas dinámicas."
      ],
      stack: ["Angular", "TypeScript", "D3.js", "Bootstrap", "HTML5 / CSS3"]
    },
    {
      id: "seg-mp",
      code: "SEG & MP",
      area: "Seguridad & Calidad",
      filter: "seguridad",
      title: "Seguridad en Contenedores Web y Testing Unitario / Mocking",
      summary:
        "Despliegue controlado de aplicaciones vulnerables en Docker (DVNA) y baterías exhaustivas de tests unitarios y mocks en Python y Java.",
      highlights: [
        "Auditoría práctica sobre DVNA (Damn Vulnerable NodeJS Application) con persistencia SQLite y análisis de contenedores.",
        "Suites de pruebas unitarias, mocks y validación de casos límite (CineMockTestingPython, MockCalculadora y Boletines de calidad)."
      ],
      stack: ["Docker Compose", "DVNA", "Python unittest / Mock", "Java JUnit", "Seguridad Web"]
    }
  ],

  tfm: {
    title: "Gestor centralizado y criptográficamente verificado de tareas para un servidor Linux",
    tutor: "Tutor: Carlos Reaño González · Máster TWCAM (En desarrollo)",
    subtitle:
      "Cómo permitir que varios usuarios lancen trabajos desde web o terminal sin crear cuentas Linux permanentes, sin montar el socket de Docker y sin que un fallo web comprometa el servidor.",
    steps: [
      {
        step: 1,
        zone: "Clientes → Backend",
        flowId: "flow-1",
        nodes: ["node-gui", "node-cli", "node-backend", "node-db"],
        title: "Envío de tarea y autorización RBAC",
        clear:
          "El usuario envía una tarea desde la web en Angular o desde la terminal (CLI). El backend comprueba quién es, qué rol tiene (invitado, usuario o administrador), guarda la tarea y calcula su huella digital única.",
        tech:
          "GUI (Angular SPA) o CLI (Python) envían T por HTTPS/TLS. Django + DRF validan RBAC (guest, userbase, useradmin) y filtros, asignan un GID fijo, calculan H(T) y persisten la tarea en PostgreSQL como 'pendiente' o 'por aprobar'.",
        crypto: "TLS/HTTPS · RBAC (GID fijo) · SHA/Hash H(T) en PostgreSQL"
      },
      {
        step: 2,
        zone: "Backend → Ejecutor",
        flowId: "flow-2",
        nodes: ["node-backend", "node-executor"],
        title: "Orden firmada por socket local (sin enviar comandos)",
        clear:
          "El backend avisa al servicio del servidor usando solo un número identificador firmado digitalmente. Nunca le pasa texto de comandos por la red para evitar inyecciones.",
        tech:
          "Envío por socket Unix restringido de firma_Ed25519(ID, H(T), estado, nonce, exp). Nunca se transmite el comando en bruto, cortando de raíz la inyección de órdenes desde la capa web.",
        crypto: "Socket Unix + SO_PEERCRED · Firma Ed25519 · Nonce + Caducidad"
      },
      {
        step: 3,
        zone: "Ejecutor ↔ Backend",
        flowId: "flow-3",
        nodes: ["node-executor", "node-backend"],
        title: "Verificación cruzada e integridad H(T)",
        clear:
          "El ejecutor del servidor no confía a ciegas: comprueba que la firma es auténtica y que el mensaje es reciente, descarga la definición desde la API y verifica que su huella digital coincide exactamente.",
        tech:
          "El demonio ejecutor (sin privilegios de root ni credenciales de BD) valida SO_PEERCRED, firma Ed25519, formato estricto del ID y frescura del nonce; luego hace pull de T por API y contrasta hash(T) == H(T).",
        crypto: "Verificación doble: Ed25519 + hash(T) == H(T)"
      },
      {
        step: 4,
        zone: "Ejecutor → Sandbox Efímero",
        flowId: "flow-4",
        nodes: ["node-executor", "node-sandbox", "node-db"],
        title: "Transición atómica y ejecución efímera aislada",
        clear:
          "Para cada trabajo se crea un usuario temporal desechable y un recinto aislado en memoria y disco. Cuando termina, todo rastro desaparece.",
        tech:
          "Transición atómica de un solo uso en PostgreSQL (select_for_update) a 'en ejecución'. El ejecutor lanza el proceso con execve (lista de args, sin intérprete de shell) bajo usuario efímero job-<id>, GID fijo, cgroup/scope propio y directorio dedicado.",
        crypto: "execve (sin shell) · Usuario efímero job-<id> · cgroup/scope"
      },
      {
        step: 5,
        zone: "Sandbox → Ejecutor",
        flowId: "flow-5",
        nodes: ["node-sandbox", "node-executor"],
        title: "Recogida de salidas y código de retorno",
        clear:
          "Al acabar la tarea, el ejecutor recoge lo que escribió el programa, sus posibles errores y si terminó correctamente.",
        tech:
          "Captura controlada de los flujos stdout, stderr y el código de salida (rc) al finalizar el proceso confinado dentro del scope.",
        crypto: "Captura aislada de stdout / stderr / rc"
      },
      {
        step: 6,
        zone: "Ejecutor → Backend → Clientes",
        flowId: "flow-6",
        nodes: ["node-executor", "node-backend", "node-db", "node-gui"],
        title: "Retorno autenticado y registro de resultados",
        clear:
          "El servidor devuelve los resultados firmados para que el backend sepa que nadie los manipuló por el camino, y el usuario ya puede consultarlos en la web o la consola.",
        tech:
          "El ejecutor envía los resultados firmados con su propia clave (o HMAC) más el ID del trabajo y un nonce. El backend verifica la firma, marca el trabajo como 'terminado' en PostgreSQL y expone los logs vía HTTPS.",
        crypto: "Firma de retorno / HMAC + Nonce · Estado 'terminado'"
      },
      {
        step: 7,
        zone: "Backend → Ejecutor",
        flowId: "flow-7",
        nodes: ["node-backend", "node-executor"],
        title: "Orden firmada de limpieza",
        clear:
          "El backend da luz verde para desmontar el entorno temporal identificando la tarea únicamente por su número único.",
        tech:
          "Emisión de orden de limpieza firmada por Ed25519 referenciada solo por ID_trabajo (nunca por nombres de usuario en texto libre para evitar borrados arbitrarios).",
        crypto: "Orden de limpieza firmada · Referencia estricta por ID"
      },
      {
        step: 8,
        zone: "Ejecutor → Sandbox Efímero",
        flowId: "flow-8",
        nodes: ["node-executor", "node-sandbox"],
        title: "Destrucción ordenada sin residuos",
        clear:
          "Se cierran todos los procesos que pudieran quedar vivos, se borra la carpeta temporal y se elimina el usuario desechable.",
        tech:
          "El ejecutor termina cualquier proceso restante del scope/cgroup, elimina el directorio dedicado del trabajo y retira en último lugar la identidad efímera job-<id>, dejando el host limpio.",
        crypto: "Cero residuos persistentes en el servidor anfitrión"
      }
    ],
    sotaCriteria: [
      { code: "C1", name: "Ligereza (1 servidor)" },
      { code: "C2", name: "Multiusuario + roles" },
      { code: "C3", name: "Aislamiento por trabajo" },
      { code: "C4", name: "Interfaz web (GUI)" },
      { code: "C5", name: "Órdenes autenticadas" }
    ],
    sotaRows: [
      { name: "cron / at / batch", c1: "yes", c2: "part", c3: "part", c4: "no", c5: "na", family: "Nativo Linux" },
      { name: "systemd (.timer, systemd-run)", c1: "yes", c2: "no", c3: "yes", c4: "no", c5: "na", family: "Nativo Linux" },
      { name: "Task Spooler / pueue / nq", c1: "yes", c2: "no", c3: "no", c4: "no", c5: "na", family: "Cola ligera" },
      { name: "Slurm (+ Open OnDemand)", c1: "no", c2: "yes", c3: "part", c4: "part", c5: "yes", family: "HPC" },
      { name: "OpenPBS", c1: "no", c2: "yes", c3: "part", c4: "no", c5: "part", family: "HPC" },
      { name: "HTCondor", c1: "part", c2: "yes", c3: "part", c4: "no", c5: "yes", family: "HPC" },
      { name: "Celery / RQ", c1: "part", c2: "no", c3: "no", c4: "part", c5: "part", family: "Cola app" },
      { name: "Rundeck", c1: "part", c2: "yes", c3: "no", c4: "yes", c5: "part", family: "Web" },
      { name: "Jenkins", c1: "part", c2: "yes", c3: "no", c4: "yes", c5: "part", family: "Web" },
      { name: "AWX", c1: "no", c2: "yes", c3: "part", c4: "yes", c5: "part", family: "Web" },
      { name: "Apache Airflow", c1: "part", c2: "yes", c3: "part", c4: "yes", c5: "part", family: "Web" },
      { name: "Nomad", c1: "part", c2: "yes", c3: "yes", c4: "yes", c5: "yes", family: "Orquestador" },
      { name: "Propuesta (Este TFM)", c1: "yes", c2: "yes", c3: "yes", c4: "yes", c5: "yes", family: "Propuesta", proposed: true }
    ]
  },

  projects: [
    {
      id: "pastilla-albo",
      featured: true,
      meta: "Proyecto Personal · Serverless & Cloud Migration",
      title: "Bot de Recordatorios — Migración de Python Local a Cloudflare Workers + D1",
      summary:
        "Herramienta práctica de seguimiento diario en Telegram diseñada inicialmente en Python y reescrita completamente a arquitectura serverless para funcionar 24/7 sin depender de un PC encendido.",
      details:
        "Mantiene botones interactivos de confirmación, registro de quién confirmó, avisos escalonados (13:30, 14:00 y 15:00 con zona horaria Europe/Madrid automática en invierno/verano), historial, estadísticas y calendario mensual dentro del nivel gratuito de Cloudflare.",
      beforeLabel: "Versión 1 (Local en Python)",
      beforeTech: "aiogram (polling) + APScheduler + SQLite local",
      afterLabel: "Versión 2 (Cloudflare Serverless)",
      afterTech: "Cloudflare Worker + Telegram Webhook (secret_token) + D1 SQL + Cron cada 30 min",
      tags: ["Cloudflare Workers", "Cloudflare D1", "Telegram Webhook", "Python aiogram", "SQLite"]
    },
    {
      id: "dana-adr",
      meta: "Noviembre 2024 · Impacto Universitario",
      title: "Propuestas AdR ETSE-UV ante la emergencia de la DANA",
      summary:
        "Redacción y coordinación como Secretario del documento de medidas urgentes presentado a la Dirección de la ETSE-UV y al Rectorado de la Universitat de València, respaldado por la Asamblea General de Estudiantes.",
      details:
        "Recogió propuestas concretas de adaptación de horarios, evaluaciones, temario y movilidad, priorizando el bienestar y la salud mental del estudiantado afectado.",
      link: "https://adretse.uv.es/ladr-etse-uv-proposa-les-mesures-enfront-de-la-dana",
      linkLabel: "Ver publicación oficial en adretse.uv.es",
      tags: ["Representación Estudiantil", "AdR ETSE-UV", "AGE UV", "Coordinación"]
    },
    {
      id: "medialab",
      meta: "2024 — Actualidad · Gestión Técnica",
      title: "Medialab ETSE-UV — Gestor del Estudio de Grabación",
      summary:
        "Co-gestión junto a tres compañeros del estudio de grabación para podcasts del alumnado de la escuela.",
      details:
        "Mantenimiento del equipamiento de audio, gestión del sistema de reservas y supervisión técnica de las sesiones.",
      tags: ["Audio & Hardware", "Gestión de recursos", "ETSE-UV"]
    },
    {
      id: "etsecutats",
      meta: "2024 — Actualidad · Divulgación",
      title: "ETSECutats — Podcast Universitario",
      summary:
        "Producción y colaboración en el podcast académico de la escuela junto a otros estudiantes.",
      details:
        "Entrevistas al director y vicedirector de la ETSE-UV, investigadores y distintos perfiles de la comunidad universitaria.",
      tags: ["Comunicación", "Producción", "Comunidad Académica"]
    }
  ],

  githubRepos: [
    {
      name: "PasswordManager",
      lang: "C++",
      year: "2025",
      url: "https://github.com/bxbx3rt/PasswordManager",
      summary: "Gestor de contraseñas en C++ con implementación propia de SHA-256 sin almacenar contraseñas en texto plano.",
      files: ["main.cpp", "Gestor.cpp", "Cuenta.cpp", "sha256.cpp"]
    },
    {
      name: "Client-Server-in-java",
      lang: "Java",
      year: "2025",
      url: "https://github.com/bxbx3rt/Client-Server-in-java",
      summary: "Arquitectura cliente-servidor modular en Java para comunicación en red e intercambio de peticiones y respuestas.",
      files: ["cliente/", "servidor/"]
    },
    {
      name: "Imput-comparator-in-java",
      lang: "Java",
      year: "2025",
      url: "https://github.com/bxbx3rt/Imput-comparator-in-java",
      summary: "Benchmark de rendimiento para medir tiempos de ejecución entre distintos flujos de entrada en Java.",
      files: ["ComparaFlujos.java", "pruebas_cmd.txt"]
    },
    {
      name: "Circuit-in-java",
      lang: "Java",
      year: "2025",
      url: "https://github.com/bxbx3rt/Circuit-in-java",
      summary: "Simulador orientado a objetos de circuitos lógicos digitales con puertas AND, OR, NOT y fuente de alimentación.",
      files: ["Circuito.java", "And.java", "Or.java", "Not.java"]
    },
    {
      name: "Website-Osint-Workspace",
      lang: "JavaScript",
      year: "2024",
      url: "https://github.com/bxbx3rt/Website-Osint-Workspace",
      summary: "Entorno web propio de práctica y organización de herramientas y recursos de OSINT (Open Source Intelligence).",
      files: ["index.html", "estilo.css", "README.md"]
    },
    {
      name: "Paswwd_mngr",
      lang: "Python",
      year: "2024",
      url: "https://github.com/bxbx3rt/Paswwd_mngr",
      summary: "Prototipo inicial de gestor de contraseñas en Python, base evolutiva previa a la reescritura en C++.",
      files: ["gestor.py", "README.md"]
    },
    {
      name: "Qr-Logger",
      lang: "Python",
      year: "2024",
      url: "https://github.com/bxbx3rt/Qr-Logger",
      summary: "Utilidad ligera en Python para la generación automatizada de códigos QR a partir de URLs.",
      files: ["qr1.py", "README.md"]
    },
    {
      name: "JAVA_BASICS",
      lang: "Java",
      year: "2025",
      url: "https://github.com/bxbx3rt/JAVA_BASICS",
      summary: "Colección didáctica universitaria: concurrencia con monitores, HeapSorter, contenedores y manejo de excepciones.",
      files: ["EjemploMonitor.java", "HeapSorter.java", "Contenedor.java"]
    }
  ]
};

