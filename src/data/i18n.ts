export type Locale = "en" | "es";

export interface AudienceJumpItem {
  id: string;
  label: string;
  description: string;
  href: string;
  accent: "cyan" | "blue" | "gold";
}

export interface DetailRow {
  title: string;
  tag?: string;
  body: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface SpaceItem {
  title: string;
  description: string;
  accent: "cyan" | "blue" | "gold";
}

export interface LocaleContent {
  langLabel: string;
  homeMeta: {
    title: string;
    description: string;
  };
  aboutMeta: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    primaryNav: string;
    languageSwitcher: string;
    audienceJumpNav: string;
    homeShortcutsNav: string;
    brandHome: string;
    externalLinkSuffix: string;
  };
  anchors: {
    recruiters: string;
    peers: string;
    visitors: string;
    contact: string;
  };
  nav: {
    home: string;
    about: string;
    aboutShort: string;
    contact: string;
  };
  home: {
    hero: {
      title: string;
      subtitle: string;
      summary: string;
      primaryCta: string;
      secondaryCta: string;
    };
    featuredAbout: {
      heading: string;
      liveBadge: string;
      summary: string;
      ctaLabel: string;
    };
    spaces: {
      heading: string;
      summary: string;
      upcomingBadge: string;
      items: SpaceItem[];
    };
    compactFooter: {
      aboutContactLabel: string;
    };
  };
  hero: {
    name: string;
    alias: string;
    subtitle: string;
    summary: string;
    actions: {
      email: string;
      linkedin: string;
      github: string;
    };
    jumpItems: AudienceJumpItem[];
  };
  recruiters: {
    heading: string;
    summary: string;
    actionsLabel: string;
    cvLabel: string;
    capabilitiesHeading: string;
    capabilities: DetailRow[];
    sectorsHeading: string;
    sectorsNote: string;
    sectors: DetailRow[];
    languagesHeading: string;
    languages: LanguageItem[];
  };
  peers: {
    heading: string;
    summary: string;
    actionsLabel: string;
    specsHeading: string;
    specs: DetailRow[];
    focusAreasLabel: string;
    stackGroups: StackGroup[];
  };
  visitors: {
    heading: string;
    summary: string;
    emblemCaption: string;
    interestsHeading: string;
    interests: DetailRow[];
    communityLinksHeading: string;
  };
  footer: {
    heading: string;
    subheading: string;
    professionalHeading: string;
    communityHeading: string;
    cvLabel: string;
    cvHandle: string;
    discordLabel: string;
    copyright: string;
  };
}

export const CONTENT: Record<Locale, LocaleContent> = {
  en: {
    langLabel: "English",
    homeMeta: {
      title: "Drakland — Personal site of Iván Serrano · Drakonico",
      description:
        "Drakland is the personal site of Iván Serrano (Drakonico). Start with About Me or explore upcoming spaces for projects, self-hosted services, Drakonico, and gaming.",
    },
    aboutMeta: {
      title: "Iván Serrano · Drakonico — About Me · Drakland",
      description:
        "Drakland, the personal site of Iván Serrano (Drakonico). Senior DevOps Engineer with 8+ years building AWS platforms, Kubernetes and Terraform infrastructure, CI/CD flows, and small engineering teams.",
    },
    a11y: {
      skipToContent: "Skip to main content",
      primaryNav: "Primary navigation",
      languageSwitcher: "Language selection",
      audienceJumpNav: "Jump to the section that fits you",
      homeShortcutsNav: "Direct shortcuts inside About Me",
      brandHome: "Drakland home",
      externalLinkSuffix: "(opens in a new tab)",
    },
    anchors: {
      recruiters: "recruiters",
      peers: "peers",
      visitors: "visitors",
      contact: "contact",
    },
    nav: {
      home: "Home",
      about: "About Me",
      aboutShort: "About",
      contact: "Contact",
    },
    home: {
      hero: {
        title: "Drakland",
        subtitle: "Personal corner of Iván Serrano · Drakonico",
        summary:
          "Not a company or an agency—just my own little corner of the internet. Right now it introduces who I am and how to reach me, and over time it will grow into a home for my side projects, self-hosted services, Drakonico, and gaming logs.",
        primaryCta: "About Me",
        secondaryCta: "Links & Contact",
      },
      featuredAbout: {
        heading: "Start here: About Me",
        liveBadge: "Live",
        summary:
          "Whether you came here for DevOps work, to swap cloud notes, or just to say hi to Drakonico, everything about me and all my contact links live on one page.",
        ctaLabel: "Open About Me",
      },
      spaces: {
        heading: "Around Drakland",
        summary:
          "A few spaces I'm planning to build here as I get time. Nothing is rushed, and I'd rather add each one when it's actually worth visiting.",
        upcomingBadge: "Upcoming",
        items: [
          {
            title: "Projects & Tools",
            description:
              "Personal software projects, small utilities, and weekend experiments.",
            accent: "cyan",
          },
          {
            title: "Self-Hosted & Homelab",
            description:
              "Self-hosted apps, homelab services, and subdomains living under Drakland.",
            accent: "blue",
          },
          {
            title: "Drakonico",
            description:
              "Art gallery, reference sheet, and a cozy hub for my furry community stuff.",
            accent: "gold",
          },
          {
            title: "Gaming & VR",
            description:
              "RPG and VR logs, favorites, recommendations, and personal lists.",
            accent: "gold",
          },
        ],
      },
      compactFooter: {
        aboutContactLabel: "About Me & Contact",
      },
    },
    hero: {
      name: "Iván Serrano",
      alias: "Drakonico",
      subtitle:
        "Senior DevOps Engineer working with AWS, Kubernetes, Terraform & Team Leadership",
      summary:
        "I've spent over 8 years building and running AWS platforms, starting out as an SRE and moving into Senior DevOps roles where I now launch new financial systems from scratch. Most days I'm designing multi-tenant setups, smoothing out CI/CD pipelines, and helping small teams ship good work.",
      actions: {
        email: "Get in touch",
        linkedin: "LinkedIn",
        github: "GitHub",
      },
      jumpItems: [
        {
          id: "jump-recruiters",
          label: "For Recruiters",
          description:
            "Experience, sectors I've worked in, languages, and how to ask for my CV.",
          href: "#recruiters",
          accent: "cyan",
        },
        {
          id: "jump-peers",
          label: "For Peers & Collaborators",
          description:
            "My daily AWS stack, multi-tenant design, GitOps, and leading small teams.",
          href: "#peers",
          accent: "blue",
        },
        {
          id: "jump-visitors",
          label: "Beyond Work — Drakonico",
          description:
            "My alias and blue-and-white dragon fursona, favorite RPGs, and VR gaming.",
          href: "#visitors",
          accent: "gold",
        },
      ],
    },
    recruiters: {
      heading: "For Recruiters",
      summary:
        "I'm a hands-on Senior DevOps Engineer with over 8 years of experience since starting as an SRE in 2018. I enjoy owning AWS infrastructure end to end, setting up clean delivery flows, and leading small technical teams in regulated industries.",
      actionsLabel: "Recruiter links",
      cvLabel: "CV on request",
      capabilitiesHeading: "What I Bring",
      capabilities: [
        {
          title: "Greenfield AWS & Multi-Tenant Platforms",
          body: "I've designed and deployed new AWS platforms from scratch, building containerized microservices with Terraform, EKS, ECS/Fargate, and strict data isolation between tenants.",
        },
        {
          title: "DevOps Practices & Team Leadership",
          body: "Alongside hands-on engineering, I help shape CI/CD and GitOps workflows, coordinate project priorities, and support small teams so everyone knows what we're building and why.",
        },
      ],
      sectorsHeading: "Sectors I've Worked In",
      sectorsNote: "Employers and client projects stay private under NDA.",
      sectors: [
        {
          title: "Energy Sector",
          tag: "NDA-Safe",
          body: "Worked on cloud infrastructure and DevOps practices for multi-tenant workloads where reliability, careful environment control, and clear team ownership really count.",
        },
        {
          title: "Banking & Financial Sector",
          tag: "NDA-Safe",
          body: "Built and launched new AWS platforms for financial services from the ground up, focusing on solid data isolation, traceable changes, and smooth coordination between teams.",
        },
      ],
      languagesHeading: "Languages",
      languages: [
        { name: "Spanish", level: "Native" },
        { name: "English", level: "Fluent" },
      ],
    },
    peers: {
      heading: "For Peers & Collaborators",
      summary:
        "Most of my week goes into AWS infrastructure, Kubernetes, Terraform, and keeping release pipelines calm. If you want to swap notes on multi-tenant setups, GitOps, or leading small platform teams, I'm always happy to chat.",
      actionsLabel: "Technical links",
      specsHeading: "What I Work On",
      specs: [
        {
          title: "Multi-Tenant Data Isolation on AWS",
          body: "Drawing clear account, network, and service boundaries so every tenant stays properly isolated while keeping shared infrastructure easy to operate and reason about.",
        },
        {
          title: "Containers & Scalable Microservices",
          body: "Running workloads on Amazon EKS and ECS/Fargate with Docker and Helm, organizing infrastructure in Terraform so services can evolve cleanly as requirements change.",
        },
        {
          title: "CI/CD, GitOps & Observability",
          body: "Automating delivery with CI/CD pipelines and ArgoCD, paired with Prometheus, Grafana, OpenTelemetry, and Python or Bash scripting so issues show up early and fixes stay boring.",
        },
        {
          title: "Leading Small Engineering Teams",
          body: "Setting practical technical direction, keeping project planning light and clear, mentoring teammates, and clearing blockers so small teams can focus on solving real problems.",
        },
      ],
      focusAreasLabel: "Daily Stack",
      stackGroups: [
        {
          label: "Cloud & Containers",
          items: [
            "AWS",
            "Amazon EKS",
            "Amazon ECS / Fargate",
            "Kubernetes",
            "Docker",
            "Helm",
          ],
        },
        {
          label: "IaC & Delivery",
          items: ["Terraform", "ArgoCD / GitOps", "CI/CD", "DevOps"],
        },
        {
          label: "Observability & Automation",
          items: ["Prometheus", "Grafana", "OpenTelemetry", "Python / Bash"],
        },
      ],
    },
    visitors: {
      heading: "Beyond Work — Drakonico",
      summary:
        "This is the more personal side of Drakland. Once I close the laptop, I go by Drakonico, my online alias and blue-and-white dragon fursona in the furry fandom, and spend plenty of evenings inside RPGs or hanging out in VR.",
      emblemCaption: "Drakland mark",
      interestsHeading: "Outside of Work",
      interests: [
        {
          title: "Drakonico, Blue & White Dragon",
          tag: "Furry Fandom",
          body: "My online alias and blue-and-white dragon fursona in the furry community. For now the site sticks to clean typography and a simple geometric mark, and I'd love to bring real character art in later.",
        },
        {
          title: "RPG Video Games",
          body: "I love video games, especially RPGs. Give me a great world, fun mechanics, and a story that hooks me, and that's usually where my free hours disappear.",
        },
        {
          title: "VR Gaming",
          body: "I play a lot of virtual reality games too. I really enjoy how immersive they feel and how fun it is to meet friends in shared VR spaces.",
        },
      ],
      communityLinksHeading: "Where to Find Me",
    },
    footer: {
      heading: "Links & Contact",
      subheading:
        "Reach out on LinkedIn for work or a CV copy, or drop by the community links below.",
      professionalHeading: "Work & Tech",
      communityHeading: "Community & Gaming",
      cvLabel: "CV on request",
      cvHandle: "Available via LinkedIn",
      discordLabel: "Discord",
      copyright: "Iván Serrano · Drakland",
    },
  },
  es: {
    langLabel: "Español",
    homeMeta: {
      title: "Drakland — Web personal de Iván Serrano · Drakonico",
      description:
        "Drakland es la web personal de Iván Serrano (Drakonico). Empieza por Sobre mí o echa un vistazo a los próximos espacios de proyectos, servicios autoalojados, Drakonico y videojuegos.",
    },
    aboutMeta: {
      title: "Iván Serrano · Drakonico — Sobre mí · Drakland",
      description:
        "Drakland, la web personal de Iván Serrano (Drakonico). Senior DevOps Engineer con más de 8 años construyendo plataformas en AWS, Kubernetes, Terraform, CI/CD y liderando equipos pequeños.",
    },
    a11y: {
      skipToContent: "Saltar al contenido principal",
      primaryNav: "Navegación principal",
      languageSwitcher: "Selección de idioma",
      audienceJumpNav: "Elige la sección que te encaja mejor",
      homeShortcutsNav: "Accesos directos dentro de Sobre mí",
      brandHome: "Inicio de Drakland",
      externalLinkSuffix: "(se abre en una pestaña nueva)",
    },
    anchors: {
      recruiters: "reclutadores",
      peers: "colegas",
      visitors: "visitantes",
      contact: "contacto",
    },
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      aboutShort: "Sobre mí",
      contact: "Contacto",
    },
    home: {
      hero: {
        title: "Drakland",
        subtitle: "El rincón personal de Iván Serrano · Drakonico",
        summary:
          "No es una empresa ni una agencia, solo mi espacio personal en internet. De momento sirve para presentarme y dejar mis enlaces a mano, y poco a poco irá creciendo con proyectos personales, servicios autoalojados, Drakonico y listas de videojuegos.",
        primaryCta: "Sobre mí",
        secondaryCta: "Enlaces y contacto",
      },
      featuredAbout: {
        heading: "Empieza por aquí: Sobre mí",
        liveBadge: "Disponible",
        summary:
          "Tanto si vienes por temas de DevOps, para intercambiar ideas de cloud o simplemente para saludar a Drakonico, toda mi información y mis enlaces están reunidos en esta página.",
        ctaLabel: "Ir a Sobre mí",
      },
      spaces: {
        heading: "Por Drakland",
        summary:
          "Varios espacios que quiero ir levantando por aquí cuando saque tiempo. Sin prisas: prefiero abrir cada uno cuando realmente merezca la pena visitarlo.",
        upcomingBadge: "Próximamente",
        items: [
          {
            title: "Proyectos y herramientas",
            description:
              "Proyectos personales de software, pequeñas utilidades y experimentos.",
            accent: "cyan",
          },
          {
            title: "Self-hosted y homelab",
            description:
              "Aplicaciones autoalojadas, servicios del homelab y subdominios bajo Drakland.",
            accent: "blue",
          },
          {
            title: "Drakonico",
            description:
              "Galería de arte, ref sheet y un rincón para mis cosas de la comunidad furry.",
            accent: "gold",
          },
          {
            title: "Videojuegos y VR",
            description:
              "Registros de RPG y realidad virtual, recomendaciones y listas personales.",
            accent: "gold",
          },
        ],
      },
      compactFooter: {
        aboutContactLabel: "Sobre mí y contacto",
      },
    },
    hero: {
      name: "Iván Serrano",
      alias: "Drakonico",
      subtitle:
        "Senior DevOps Engineer con AWS, Kubernetes, Terraform y liderazgo de equipos",
      summary:
        "Llevo más de 8 años construyendo y operando plataformas en AWS. Empecé como SRE y fui creciendo hacia puestos de Senior DevOps levantando nuevos entornos financieros desde cero. Disfruto diseñando arquitecturas multi-tenant bien aisladas, afinando pipelines CI/CD y echando una mano a equipos pequeños para sacar proyectos adelante.",
      actions: {
        email: "Escribirme",
        linkedin: "LinkedIn",
        github: "GitHub",
      },
      jumpItems: [
        {
          id: "jump-recruiters",
          label: "Para reclutadores",
          description:
            "Mi experiencia, sectores en los que he trabajado, idiomas y cómo pedir mi CV.",
          href: "#reclutadores",
          accent: "cyan",
        },
        {
          id: "jump-peers",
          label: "Para colegas y colaboradores",
          description:
            "Mi stack diario en AWS, diseño multi-tenant, GitOps y trabajo con equipos pequeños.",
          href: "#colegas",
          accent: "blue",
        },
        {
          id: "jump-visitors",
          label: "Más allá del trabajo — Drakonico",
          description:
            "Mi alias y fursona de dragón azul y blanco, los RPG que me encantan y jugar en VR.",
          href: "#visitantes",
          accent: "gold",
        },
      ],
    },
    recruiters: {
      heading: "Para reclutadores",
      summary:
        "Soy Senior DevOps Engineer con más de 8 años de experiencia desde que empecé como SRE en 2018. Me siento cómodo llevando infraestructura en AWS de principio a fin, cuidando los flujos de despliegue y acompañando a equipos técnicos pequeños en sectores regulados.",
      actionsLabel: "Enlaces para reclutadores",
      cvLabel: "CV bajo petición",
      capabilitiesHeading: "En qué aporto",
      capabilities: [
        {
          title: "Plataformas AWS desde cero y multi-tenant",
          body: "He diseñado y desplegado plataformas nuevas en AWS desde cero, combinando microservicios en contenedores con Terraform, EKS, ECS/Fargate y un aislamiento claro de datos entre clientes.",
        },
        {
          title: "Prácticas DevOps y liderazgo de equipos",
          body: "Además de la parte técnica, ayudo a organizar flujos CI/CD y GitOps, coordinar prioridades del proyecto y dar apoyo a equipos pequeños para avanzar con orden y buen ritmo.",
        },
      ],
      sectorsHeading: "Sectores en los que he trabajado",
      sectorsNote:
        "Empresas y proyectos concretos se mantienen privados por NDA.",
      sectors: [
        {
          title: "Sector energético",
          tag: "Anonimizado",
          body: "Infraestructura cloud y prácticas DevOps para cargas multi-tenant donde la fiabilidad, el control de entornos y tener claras las responsabilidades importan mucho.",
        },
        {
          title: "Sector bancario y financiero",
          tag: "Anonimizado",
          body: "Diseño y despliegue desde cero de plataformas financieras en AWS, cuidando especialmente el aislamiento de datos, la trazabilidad de cambios y la coordinación entre equipos.",
        },
      ],
      languagesHeading: "Idiomas",
      languages: [
        { name: "Español", level: "Nativo" },
        { name: "Inglés", level: "Fluido" },
      ],
    },
    peers: {
      heading: "Para colegas y colaboradores",
      summary:
        "Buena parte de mi semana se va en infraestructura AWS, Kubernetes, Terraform y en hacer que desplegar no dé pereza ni sustos. Si te apetece charlar sobre entornos multi-tenant, GitOps o llevar equipos pequeños de plataforma, aquí me tienes.",
      actionsLabel: "Enlaces técnicos",
      specsHeading: "En qué trabajo",
      specs: [
        {
          title: "Aislamiento de datos multi-tenant en AWS",
          body: "Definir bien cuentas, redes y fronteras entre servicios para que cada tenant esté realmente separado sin volver ingobernable la infraestructura compartida.",
        },
        {
          title: "Contenedores y microservicios escalables",
          body: "Cargas corriendo sobre Amazon EKS y ECS/Fargate con Docker y Helm, gestionando la infraestructura con Terraform para poder evolucionar cada pieza con tranquilidad.",
        },
        {
          title: "CI/CD, GitOps y observabilidad",
          body: "Pipelines de entrega y ArgoCD acompañados de Prometheus, Grafana, OpenTelemetry y scripts en Python o Bash para detectar problemas pronto y mantener los despliegues tranquilos.",
        },
        {
          title: "Liderazgo técnico en equipos pequeños",
          body: "Marcar una dirección técnica clara, organizar el trabajo sin burocracia innecesaria, acompañar a compañeros y quitar bloqueos para que el equipo pueda centrarse en lo importante.",
        },
      ],
      focusAreasLabel: "Stack diario",
      stackGroups: [
        {
          label: "Cloud y contenedores",
          items: [
            "AWS",
            "Amazon EKS",
            "Amazon ECS / Fargate",
            "Kubernetes",
            "Docker",
            "Helm",
          ],
        },
        {
          label: "IaC y despliegue",
          items: ["Terraform", "ArgoCD / GitOps", "CI/CD", "DevOps"],
        },
        {
          label: "Observabilidad y automatización",
          items: ["Prometheus", "Grafana", "OpenTelemetry", "Python / Bash"],
        },
      ],
    },
    visitors: {
      heading: "Más allá del trabajo — Drakonico",
      summary:
        "Esta es la parte más personal de Drakland. Cuando cierro el portátil, soy Drakonico, mi alias y fursona de dragón azul y blanco en el fandom furry, y suelo pasar muchas tardes jugando a RPGs o dando una vuelta en realidad virtual.",
      emblemCaption: "Emblema de Drakland",
      interestsHeading: "Fuera del trabajo",
      interests: [
        {
          title: "Drakonico, dragón azul y blanco",
          tag: "Fandom Furry",
          body: "Mi alias y fursona de dragón dentro de la comunidad furry. De momento la web se queda con tipografía limpia y un emblema geométrico, pero me encantaría añadir arte más adelante.",
        },
        {
          title: "Videojuegos RPG",
          body: "Me encantan los videojuegos, sobre todo los RPG. Si tiene un buen mundo, buenos sistemas y una historia que enganche, ahí suelo perder las horas.",
        },
        {
          title: "Juegos en realidad virtual",
          body: "También le doy bastante a la realidad virtual. Me encanta lo inmersivo que resulta y lo divertido que es quedar con amigos en espacios VR.",
        },
      ],
      communityLinksHeading: "Dónde encontrarme",
    },
    footer: {
      heading: "Enlaces y contacto",
      subheading:
        "Escríbeme por LinkedIn para temas de trabajo o si necesitas mi CV, o pásate por mis enlaces de comunidad.",
      professionalHeading: "Trabajo y tecnología",
      communityHeading: "Comunidad y videojuegos",
      cvLabel: "CV bajo petición",
      cvHandle: "Disponible vía LinkedIn",
      discordLabel: "Discord",
      copyright: "Iván Serrano · Drakland",
    },
  },
};
