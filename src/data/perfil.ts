// Cada par tiene el texto en español primero y en inglés después.
const par = (es: string, en: string) => ({ es, en });

export const profile = {
  name: 'Juan Vásquez',
  fullName: 'Juan Manuel Vásquez Ponce',
  location: 'Valparaíso, Chile',
  role: 'Full Stack Developer & Tech Lead',
  email: 'juan.vasquez.dev@gmail.com',
  linkedin: 'https://www.linkedin.com/in/juan-vasquez-09299420a/',
  bio: par(
    'Soy comunicador audiovisual y programador full stack en SafetyCo. He desarrollado aplicaciones web y móviles, y coordiné DataCity, una red social para planificar viajes por Chile.',
    'I studied audiovisual communication and work as a full-stack developer at SafetyCo. I’ve built web and mobile apps and coordinated DataCity, a social platform for planning trips across Chile.'
  ),
  summary: par(
    'Desarrollador full stack con formación en comunicación audiovisual. He trabajado en aplicaciones web y móviles para turismo, minería y recursos humanos. En DataCity combiné el diseño de la arquitectura con la programación y la coordinación del equipo.',
    'Full-stack developer with a background in audiovisual communication. I have worked on web and mobile applications for travel, mining and human resources. On DataCity, I combined software architecture, hands-on development and technical leadership.'
  )
};

// Fechas y cargos según la captura aportada en diciembre de 2026.
export const work = [
  {
    period: par('Jun 2026 – Actualidad', 'Jun 2026 – Present'),
    title: par('Programador full stack', 'Full Stack Developer'),
    org: 'SafetyCo',
    intro: par('Desarrollo y mantengo plataformas web, tanto en el frontend como en el backend.', 'I develop and maintain web platforms across the frontend and backend.'),
    details: [
      par('En el frontend implemento las pantallas y las interacciones que usan las personas para trabajar con la aplicación.', 'On the frontend, I build the screens and interactions people use to work with the application.'),
      par('En el backend desarrollo la lógica que procesa las solicitudes y entrega los datos a la interfaz.', 'On the backend, I implement the logic that handles requests and provides data to the interface.')
    ],
    cv: par('Desarrollo y mantengo plataformas web. Implemento nuevas funciones en la interfaz y en los servicios del backend.', 'Develop and maintain web platforms, implementing features in the user interface and backend services.')
  },
  {
    period: par('Jun 2025 – Jun 2026', 'Jun 2025 – Jun 2026'),
    title: par('Director de proyectos de TI', 'IT Project Director'),
    org: 'SafetyCo',
    intro: par('Coordiné el desarrollo de DataCity, una plataforma que combina una red social con la planificación de viajes.', 'I coordinated development on DataCity, a platform that combines a social network with trip planning.'),
    details: [
      par('Participé en la definición del alcance, estimé tiempos y organicé las tareas y los criterios de aceptación con el equipo.', 'I helped define the scope, estimated delivery times and organized tasks and acceptance criteria with the team.'),
      par('Definí la arquitectura y trabajé en la API con Django REST Framework y PostgreSQL, y en la interfaz con Next.js y React.', 'I designed the architecture and worked on the API with Django REST Framework and PostgreSQL and on the interface with Next.js and React.'),
      par('Revisé código y acompañé a los desarrolladores durante la implementación.', 'I reviewed code and mentored developers during implementation.')
    ],
    cv: par('Coordiné el desarrollo de DataCity. Definí la arquitectura, planifiqué tareas y revisé código. Trabajé en la API con Django REST Framework y PostgreSQL y en la interfaz con Next.js y React.', 'Coordinated DataCity development. Designed the architecture, planned tasks and reviewed code. Worked on the API with Django REST Framework and PostgreSQL and the interface with Next.js and React.')
  },
  {
    period: par('Mar 2024 – May 2025', 'Mar 2024 – May 2025'),
    title: par('Desarrollador de front-end', 'Frontend Developer'),
    org: 'SafetyCo',
    mode: par('Jornada completa · En remoto', 'Full-time · Remote'),
    intro: par('Trabajé en la migración de una plataforma dividida en dos partes.', 'I worked on migrating a platform that was split into two parts.'),
    details: [
      par('El objetivo era reunir en una sola interfaz funciones que los usuarios encontraban en dos lugares distintos.', 'The goal was to bring features from two separate areas into a single interface.'),
      par('Usé React y Next.js para implementar las interfaces web.', 'I used React and Next.js to build web interfaces.')
    ],
    cv: par('Participé en la migración de funciones de dos módulos a una interfaz común con React y Next.js.', 'Helped consolidate features from two modules into one interface with React and Next.js.')
  },
  {
    period: par('Oct 2023 – Mar 2024', 'Oct 2023 – Mar 2024'),
    title: par('Mobile Application Developer', 'Mobile Application Developer'),
    org: 'SafetyCo',
    mode: par('Temporal · En remoto', 'Temporary · Remote'),
    intro: par('Desarrollé la primera etapa de una aplicación móvil con React Native y TypeScript.', 'I built the first stage of a mobile app using React Native and TypeScript.'),
    details: [
      par('Los usuarios podían consultar, crear, editar y eliminar registros sin acceso a internet.', 'People could view, add, edit and delete records without an internet connection.'),
      par('La aplicación guardaba los cambios en el dispositivo y los sincronizaba al recuperar la conexión.', 'The app stored changes locally and synced them once connectivity returned.')
    ],
    cv: par('Desarrollé una aplicación con React Native y TypeScript para gestionar datos sin conexión y sincronizarlos al recuperar el acceso a internet.', 'Built a React Native and TypeScript app that let people manage records offline and sync changes once connectivity returned.')
  },
  {
    period: par('Jun 2022 – Oct 2023', 'Jun 2022 – Oct 2023'),
    title: par('Django Backend Engineer', 'Django Backend Engineer'),
    org: 'SafetyCo',
    mode: par('Jornada completa · Chile, en remoto', 'Full-time · Chile, remote'),
    intro: par('Construí APIs para una aplicación de gestión de recursos humanos.', 'I built APIs for a human resources management application.'),
    details: [
      par('Usé Django y Django REST Framework para que la aplicación pudiera consultar los datos almacenados en MySQL.', 'I used Django and Django REST Framework to give the application access to data in MySQL.'),
      par('Usé Git para gestionar los cambios del backend.', 'I used Git to track backend changes.')
    ],
    cv: par('Creé APIs para una aplicación de recursos humanos con Django, Django REST Framework y MySQL. Usé Git para el control de versiones.', 'Built APIs for a human resources application with Django, Django REST Framework and MySQL. Used Git for version control.')
  },
  {
    period: par('Abr 2021 – Jun 2022', 'Apr 2021 – Jun 2022'),
    title: par('Soporte técnico', 'Technical Support'),
    org: 'SafetyCo',
    mode: par('Jornada completa · Chile, en remoto', 'Full-time · Chile, remote'),
    intro: par('Durante la pandemia participé en la creación de una plataforma para consultar los cambios semanales de plantillas.', 'During the pandemic, I helped create a platform for checking weekly changes to staffing rosters.'),
    details: [
      par('Usamos Google Sheets para registrar los cambios de cada semana.', 'We used Google Sheets to record changes each week.'),
      par('Con Data Studio y Google Sites presentamos la información filtrada para que cada usuario pudiera consultar los datos que necesitaba.', 'We used Data Studio and Google Sites to present filtered information so people could find the data they needed.')
    ],
    cv: par('Participé en una plataforma para registrar y consultar cambios semanales de plantillas con Google Sheets, Data Studio y Google Sites.', 'Helped build a platform for tracking weekly staffing changes using Google Sheets, Data Studio and Google Sites.')
  }
];

export const education = [
  { period: par('2026', '2026'), title: par('Ciberseguridad', 'Cybersecurity'), org: 'Cisco Networking Academy' },
  { period: par('2020 – Actualidad', '2020 – Present'), title: par('Desarrollo full stack', 'Full-stack development'), org: 'Udemy · Platzi' },
  { period: par('2019 – 2020', '2019 – 2020'), title: par('Desarrollo frontend con Vue', 'Frontend development with Vue'), org: 'INACAP' },
  { period: par('2017 – 2020', '2017 – 2020'), title: par('Comunicación audiovisual', 'Audiovisual communication'), org: 'Duoc UC' }
];

// Herramientas documentadas en el CV a nivel de empresa.
const safetyTools = ['Next.js', 'React', 'Tailwind CSS', 'Django REST Framework', 'PostgreSQL'];
const safetyScope = par('Tecnologías de mi trabajo en SafetyCo', 'Technologies I used at SafetyCo');

// Cada ficha y su diálogo leen la misma lista de tecnologías.
export const projects = [
  {
    id: 'datacity', group: 'company', cover: 'cerros.webp',
    title: par('DataCity', 'DataCity'),
    topic: par('Turismo', 'Travel'),
    demo: {
      url: 'https://dev.datacity.cl/',
      thumbnail: 'previews/datacity.png'
    },
    alt: par('Los cerros de Valparaíso y un ascensor frente a la bahía.', 'A funicular on the hills of Valparaíso overlooking the bay.'),
    intro: par('Coordiné el desarrollo de una red social de viajes por Chile. Los viajeros pueden explorar ciudades, descubrir eventos y comercios, y compartir sus itinerarios.', 'I coordinated development of a social travel platform for Chile. Travelers can explore cities, discover events and local businesses, and share itineraries.'),
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Python', 'Django REST Framework', 'PostgreSQL'],
    tagline: par('Del primer destino al itinerario compartido', 'From the first destination to a shared itinerary'),
    chapters: [
      {
        title: par('El desafío', 'The challenge'),
        body: par('Un viajero busca panoramas para una fecha concreta. La municipalidad publica los eventos y los comercios actualizan su oferta. El desafío fue reunir esas tres perspectivas en una misma página de ciudad.', 'A traveler wants things to do on a specific date. The municipality publishes events and local businesses update their listings. We needed to bring those three perspectives together on one city page.')
      },
      {
        title: par('La arquitectura', 'Architecture'),
        body: par('Diseñé la arquitectura y trabajé en las dos capas del producto. La API de Django REST Framework organiza ciudades, perfiles e itinerarios en PostgreSQL. En la interfaz con Next.js y React, el viajero puede elegir lugares, repartirlos por día y compartir su plan.', 'I designed the architecture and worked on both layers. A Django REST Framework API manages cities, profiles and itineraries in PostgreSQL. The Next.js and React interface lets travelers select places, organize them by day and share their plans.')
      },
      {
        title: par('Mi rol en el equipo', 'My role on the team'),
        body: par('Participé en la definición del alcance y la estimación de tiempos. Organicé las tareas, acordé criterios de aceptación con el equipo y revisé el código durante la implementación.', 'I helped define the scope and estimate delivery times. I organized tasks, agreed on acceptance criteria with the team and reviewed code throughout development.')
      }
    ]
  },
  {
    id: 'riesgos-criticos', group: 'company', cover: 'riesgos-criticos.webp',
    title: par('Riesgos Críticos', 'Riesgos Críticos'),
    topic: par('Minería', 'Mining'),
    demo: {
      url: 'https://auth.roc.bhp.lifeon.cl/es/login',
      thumbnail: 'previews/roc.png'
    },
    alt: par('Un camión de extracción recorre una faena minera en los Andes.', 'A haul truck on the terraced slopes of an Andean mine.'),
    intro: par('Participé en el desarrollo de una plataforma para monitorear los procesos críticos de una faena minera durante la operación.', 'I helped develop a platform that lets mining teams monitor critical processes during operations.'),
    tools: safetyTools, scope: safetyScope,
    tagline: par('Seguimiento de procesos críticos en faena', 'Tracking critical processes at a mine site'),
    chapters: [
      {
        title: par('La necesidad del equipo', 'What the team needed'),
        body: par('En una faena se ejecutan varios procesos a la vez. Para decidir dónde concentrar la atención, el equipo necesita identificar qué proceso está revisando y conocer su estado dentro de la operación.', 'Several processes run at the same time at a mine site. To decide where to focus, the team needs to identify the process under review and understand its current status.')
      },
      {
        title: par('Mi participación', 'My contribution'),
        body: par('Formé parte del equipo que desarrolló la plataforma de monitoreo. El trabajo consistió en reunir la información de los procesos críticos para que las personas a cargo pudieran consultar su estado y seguir su evolución en la faena.', 'I worked with the team that built the monitoring platform. We brought information about critical processes together so the people responsible could check their status and follow changes at the site.')
      }
    ]
  },
  {
    id: 'gestion-del-cambio', group: 'company', cover: 'gestion-del-cambio.webp',
    title: par('Gestión del Cambio', 'Gestión del Cambio'),
    topic: par('Equipos de trabajo', 'Teams'),
    alt: par('Un equipo analiza gráficos durante una reunión de trabajo.', 'A team reviewing charts during a meeting.'),
    intro: par('Participé en una plataforma que mide las dificultades que encuentran los equipos al incorporar nuevas herramientas a su trabajo.', 'I worked on a platform that measures the difficulties teams face when adopting new tools.'),
    tools: ['Next.js', 'React', 'Python', 'Django'],
    tagline: par('Cómo evaluar la adopción de una herramienta', 'Assessing how teams adopt a new tool'),
    chapters: [
      {
        title: par('El desafío', 'The challenge'),
        body: par('Una misma herramienta puede cambiar muy poco la rutina de un equipo y exigir que otro modifique varias tareas. La evaluación busca identificar a quién afecta el cambio y dónde cuesta más incorporarlo.', 'One tool can have little effect on one team and require another to change several tasks. The assessment identifies who is affected and where adoption is most difficult.')
      },
      {
        title: par('De las respuestas a las acciones', 'From responses to actions'),
        body: par('Trabajé en la relación entre las respuestas de una evaluación, sus impactos y las medidas asociadas. En Django, cada medida se vincula con el impacto correspondiente para que el equipo pueda revisar qué se propuso para ese cambio.', 'I worked on connecting assessment responses to their impacts and the measures proposed to address them. In Django, each measure links to the relevant impact so teams can review what was proposed for a specific change.')
      }
    ]
  },
  {
    id: 'find-all', group: 'company', cover: 'find-all.webp',
    title: par('Find All', 'Find All'),
    topic: par('Gestión documental', 'Document management'),
    demo: {
      url: 'https://auth.findall.bhp.lifeon.cl/es/login',
      thumbnail: 'previews/findAll.png'
    },
    alt: par('Una lupa y carpetas abiertas sobre una mesa de archivo.', 'A magnifying glass and open folders on an archive desk.'),
    intro: par('Formé parte del equipo que desarrolló Find All, una plataforma para buscar y organizar documentos en un mismo lugar.', 'I was part of the team behind Find All, a platform for finding and organizing documents in one place.'),
    tools: safetyTools, scope: safetyScope,
    tagline: par('Encontrar un documento y seguir trabajando con él', 'Finding a document and working with it'),
    chapters: [
      {
        title: par('Dos tareas conectadas', 'Two related tasks'),
        body: par('Quien busca un documento puede necesitar consultarlo en el momento o dejarlo organizado para una próxima revisión. Ambas tareas empiezan con la misma pregunta. ¿Dónde está el archivo que necesito?', 'Someone looking for a document may need to consult it immediately or organize it for a later review. Both tasks start with finding the right file.')
      },
      {
        title: par('El flujo de Find All', 'The Find All workflow'),
        body: par('Participé en el desarrollo de una plataforma que reúne la búsqueda y la gestión documental. Desde la misma aplicación, una persona puede localizar el archivo que le interesa y organizarlo para volver a encontrarlo cuando lo necesite.', 'I helped develop a platform that combines search with document management. People can find the file they need and organize it for future use within the same application.')
      }
    ]
  },
  {
    id: 'antu-kuyen', group: 'personal', cover: 'antu-kuyen.webp',
    title: par('Antü Küyen', 'Antü Küyen'),
    topic: par('Viajes', 'Travel'),
    demo: {
      url: 'https://www.antu-kuyen-chile.com/',
      thumbnail: 'previews/antu-kuyen.png'
    },

    alt: par('Un viajero frente a un lago y un volcán, bajo el sol y la luna entre araucarias.', 'A traveler beside a lake, with a volcano and araucaria trees under the sun and moon.'),
    intro: par('Creé una plataforma de viajes inspirada en la cosmología mapuche. El sol y la luna guían dos formas de recorrer la Araucanía, de día y de noche.', 'I created a travel platform inspired by Mapuche cosmology. The sun and the moon guide two ways of exploring Araucanía, by day and by night.'),
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'NextAuth.js', 'Lucide'],
    tagline: par('La Araucanía entre el sol y la luna', 'Araucanía under the sun and the moon'),
    chapters: [
      {
        title: par('La idea visual', 'The visual idea'),
        body: par('Quería que la interfaz reflejara cómo cambia un paisaje a lo largo del día. Usé el sol y la luna como referencia para diseñar dos ambientes. Los tonos cálidos del día dan paso a una paleta violeta durante la noche.', 'I wanted the interface to reflect how a landscape changes throughout the day. I used the sun and the moon as visual references. Warm daytime colors give way to a violet palette at night.')
      },
      {
        title: par('La navegación', 'Navigation'),
        body: par('Organicé la exploración en destinos, experiencias y comunidades. En React compartí el modo de día o noche entre componentes para que el encabezado y la búsqueda conserven la misma identidad al cambiar de sección.', 'I organized exploration around destinations, experiences and communities. I shared the day or night theme across React components so the header and search stay visually consistent as visitors move between sections.')
      }
    ]
  },
  {
    id: 'paquete-npm', group: 'personal', cover: 'consultas.webp',

    demo: {
      url: 'https://rf0-d.github.io/syrax-ui/',
      thumbnail: 'previews/paquete-npm.png'
    },

    title: par('Syrax UI', 'Syrax UI'),
    topic: par('Paquete npm', 'npm package'),
    alt: par('Una caja abierta conecta componentes de interfaz y herramientas de código.', 'An open package connects user interface components and coding tools.'),
    intro: par('Reuní componentes de interfaz y utilidades para gestionar consultas en un paquete npm. Permite reutilizar la lógica de acceso a los datos en distintas vistas.', 'I brought UI components and query utilities together in an npm package so different views can reuse the same data access logic.'),
    tools: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Next.js',
      'npm'
    ],

    tagline: par('De la consulta a la interfaz', 'From query to interface'),
    chapters: [
      {
        title: par('El problema que quería resolver', 'The problem I wanted to solve'),
        body: par('Al crear varias pantallas que consultan datos, se repiten dos tareas. Hay que pedir la información y después decidir cómo mostrar el resultado. Quería poder reutilizar ese trabajo entre pantallas.', 'Building several data-driven screens means repeating two tasks. Each screen needs to request data and decide how to present the result. I wanted to reuse that work across screens.')
      },
      {
        title: par('El diseño del paquete', 'Package design'),
        body: par('Agrupé las utilidades que gestionan las consultas y los componentes de interfaz que presentan los datos. Así puedo reutilizar la misma lógica de consulta y elegir la presentación que necesita cada vista.', 'I grouped query utilities and UI components in a single package. That lets me reuse the same query logic and choose how to present the data in each view.')
      }
    ]
  }
];

export const skills = [
  { icon: 'code', title: par('Frontend y móvil', 'Frontend and mobile'), list: par('TypeScript, JavaScript, React, React Native, Next.js, Tailwind CSS, HTML y CSS', 'TypeScript, JavaScript, React, React Native, Next.js, Tailwind CSS, HTML and CSS') },
  { icon: 'db', title: par('Backend y datos', 'Backend and data'), list: par('Python, Django, Django REST Framework, ORM, APIs REST, PostgreSQL y MySQL', 'Python, Django, Django REST Framework, ORM, REST APIs, PostgreSQL and MySQL') },
  { icon: 'terminal', title: par('Herramientas', 'Tooling'), list: par('Git, GitLab, Docker, GitLab CI/CD y Linux', 'Git, GitLab, Docker, GitLab CI/CD and Linux') },
  { icon: 'users', title: par('Liderazgo y calidad', 'Leadership and QA'), list: par('Planificación, estimación, revisión de código, documentación, incorporación de desarrolladores y pruebas unitarias y de integración', 'Planning, estimation, code review, documentation, onboarding, unit and integration testing') }
] as const;
export const languages = par('Español nativo · Inglés con lectura técnica intermedia', 'Native Spanish · Intermediate technical reading in English');
