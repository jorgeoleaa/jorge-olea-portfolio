import type { CollectionEntry } from 'astro:content';
import type { ContactMessages } from '../lib/contact/form';
import type { reasons } from '../lib/contact/schema';
import type { Locale, RouteKey } from './routes';

type ProjectData = CollectionEntry<'projects'>['data'];

interface UiStrings {
  jobTitle: string;
  description: string;
  skipToContent: string;
  nav: { label: string; menu: string; pages: Record<RouteKey, string> };
  languageLabel: string;
  profilesLabel: string;
  hero: {
    /** Also the alt text of the social image, so it must match public/og. */
    headline: string;
    eyebrow: string;
    title: string;
    summary: string;
    skillsLabel: string;
    projects: string;
    contact: string;
  };
  projects: {
    featured: string;
    featuredIntro: string;
    all: string;
    intro: string;
    details: string;
    caseStudy: string;
    role: string;
    statusLabel: string;
    period: string;
    code: string;
    highlights: string;
    type: Record<ProjectData['type'], string>;
    status: Record<ProjectData['status'], string>;
    stack: string;
    demo: string;
  };
  about: {
    intro: string;
    story: string[];
    studies: string;
    nowTitle: string;
    now: string[];
    timelineTitle: string;
    experience: string;
    more: string;
    practicesTitle: string;
    practices: string[];
    education: string;
    languages: string;
    certificates: string;
  };
  contact: {
    title: string;
    intro: string;
    linkedin: string;
    github: string;
    form: {
      title: string;
      demo: { notice: string; success: { title: string; text: string } };
      allRequired: string;
      name: string;
      email: string;
      reason: string;
      chooseReason: string;
      reasons: Record<(typeof reasons)[number], string>;
      message: string;
      messageHint: string;
      privacy: { text: string; link: string };
      success: { title: string; text: string };
      messages: ContactMessages;
    };
  };
  privacy: { title: string; intro: string; updated: string };
  diagram: {
    description: string;
    caption: string;
    link: string;
    nodes: {
      spa: string;
      mobile: string;
      api: string;
      store: string;
      desktop: string;
      core: string;
    };
  };
}

export const ui: Record<Locale, UiStrings> = {
  es: {
    jobTitle: 'Ingeniero de software',
    description:
      'Portfolio de Jorge Olea, ingeniero de software especializado en backend Java e integraciones.',
    skipToContent: 'Saltar al contenido',
    nav: {
      label: 'Principal',
      menu: 'Menú',
      pages: {
        home: 'Inicio',
        projects: 'Proyectos',
        about: 'Sobre mí',
        contact: 'Contacto',
      },
    },
    languageLabel: 'Idioma',
    profilesLabel: 'Perfiles',
    hero: {
      headline: 'Ingeniero de software. Backend Java e integraciones, con Angular en el frontend.',
      eyebrow: 'Ingeniero de software · Java y Angular · Galicia',
      title: 'Hago que sistemas que no se conocen se entiendan, sin perder un dato.',
      summary:
        'Trabajo en IgmWeb (Grupo Hotusa), en el motor de reservas de la cadena: integraciones en Java con proveedores externos, bases de datos relacionales y algo de Angular. A la vez, estudio Ingeniería Informática en la UOC.',
      skillsLabel: 'Tecnologías principales',
      projects: 'Ver proyectos',
      contact: 'Contactar',
    },
    projects: {
      featured: 'Proyectos seleccionados',
      featuredIntro:
        'Un tutor de lógica para la UOC construido con Claude Code, una plataforma con cinco aplicaciones sobre un núcleo Java, la API en Spring Boot que recibe este formulario y una web hecha para una clienta real. En cada uno cuento el problema, cómo lo resolví y las decisiones técnicas.',
      all: 'Ver todos los proyectos',
      intro:
        'Proyectos que he diseñado y construido de principio a fin. En cada uno explico el problema, la solución, las decisiones técnicas y dónde está el código.',
      details: 'Ficha del proyecto',
      caseStudy: 'Ver caso',
      role: 'Mi papel',
      statusLabel: 'Tipo y estado',
      period: 'Periodo',
      code: 'Código en GitHub',
      highlights: 'Lo más destacado',
      type: { personal: 'Proyecto personal', client: 'Cliente real', academic: 'Académico' },
      status: { live: 'Publicado', completed: 'Terminado', 'in-progress': 'En desarrollo' },
      stack: 'Tecnologías',
      demo: 'Ver la web',
    },
    about: {
      intro:
        'Trabajo con Java y SQL en código de producción, donde importan más la corrección y la fiabilidad que la novedad.',
      story: [
        'Me gusta hacerme cargo de un problema de principio a fin: hablar con quien lo necesita, diseñar la solución y llevarla a producción.',
        'Hoy trabajo en el motor de reservas de un grupo hotelero, donde cada integración con un proveedor externo tiene que mover disponibilidad, tarifas y reservas sin perder un dato. Antes, en unas prácticas en Portugal, construí una API para conectar Bagisto con otros sistemas y trabajé en un equipo internacional, en inglés y portugués.',
        'Fuera del trabajo sigo construyendo: The Golden Book, una plataforma de venta de libros con cinco aplicaciones sobre un mismo núcleo en Java, y la web de una clínica oftalmológica que ya está en producción.',
      ],
      studies:
        'Vivo en Galicia y compagino el trabajo con 2.º del Grado en Ingeniería Informática en la UOC, a tiempo parcial. Antes terminé el ciclo superior de Desarrollo de Aplicaciones Web con Matrícula de Honor.',
      nowTitle: 'ahora',
      now: [
        'Rehaciendo The Golden Book con Spring.',
        'Cursando 2.º de Ingeniería Informática en la UOC.',
        'Manteniendo las integraciones con proveedores del motor de reservas.',
      ],
      timelineTitle: 'Experiencia y formación',
      experience: 'Experiencia',
      more: 'Ver mi trayectoria completa',
      practicesTitle: 'Cómo trabajo',
      practices: [
        'Código limpio y fácil de mantener, con principios SOLID y bajo acoplamiento.',
        'Tests unitarios y de integración, con TDD cuando encaja.',
        'APIs REST documentadas con OpenAPI, para que otros equipos se integren sin fricción.',
        'Revisiones de código y programación en pareja para compartir conocimiento.',
      ],
      education: 'Formación',
      languages: 'Idiomas',
      certificates: 'Certificados',
    },
    contact: {
      title: 'Construyamos algo.',
      intro:
        '¿Tienes una oferta de trabajo, un proyecto o una pregunta? Escríbeme con el formulario o por LinkedIn y te responderé por email.',
      linkedin: 'Escribir por LinkedIn',
      github: 'Ver GitHub',
      form: {
        title: 'Envíame un mensaje',
        demo: {
          notice: 'Formulario de demostración: no envía nada.',
          success: {
            title: 'Demostración completada',
            text: 'Los datos son correctos, pero el mensaje no se ha enviado.',
          },
        },
        allRequired: 'Todos los campos son obligatorios.',
        name: 'Nombre',
        email: 'Email',
        reason: 'Motivo',
        chooseReason: 'Elige un motivo',
        reasons: { job: 'Oferta de trabajo', project: 'Proyecto', other: 'Otro' },
        message: 'Mensaje',
        messageHint: 'Entre 20 y 2000 caracteres.',
        privacy: {
          text: 'Usaré estos datos solo para responderte y evitar abusos.',
          link: 'Política de privacidad',
        },
        success: {
          title: 'Mensaje enviado',
          text: 'Gracias por escribirme. Te responderé por email.',
        },
        messages: {
          errors: {
            required: 'Completa este campo.',
            email: 'Escribe un email válido, como nombre@ejemplo.com.',
            tooShort: 'Escribe al menos 20 caracteres.',
            tooLong: 'El texto es demasiado largo.',
          },
          failures: {
            validation: 'Revisa los datos e inténtalo de nuevo.',
            verification:
              'No se ha podido comprobar que eres una persona. Inténtalo de nuevo o escríbeme por LinkedIn.',
            rate_limit: 'Has enviado varios mensajes seguidos. Espera unos minutos.',
            unavailable: 'No se ha podido enviar. Lo que has escrito sigue aquí.',
          },
          submit: 'Enviar mensaje',
          sending: 'Enviando…',
        },
      },
    },
    privacy: {
      title: 'Privacidad',
      intro: 'Qué datos recoge esta web, para qué se usan y cómo puedes controlarlos.',
      updated: 'Última actualización: 3 de diciembre de 2026.',
    },
    diagram: {
      description:
        'Diagrama de The Golden Book: la SPA y la app móvil usan la API REST. La API, la tienda web y la aplicación de escritorio comparten un núcleo Java, que accede a MySQL.',
      caption: 'The Golden Book, mi proyecto personal: cinco aplicaciones sobre un núcleo común.',
      link: 'Ver la API en GitHub',
      nodes: {
        spa: 'SPA React',
        mobile: 'App móvil',
        api: 'API REST',
        store: 'Tienda web',
        desktop: 'Escritorio',
        core: 'Núcleo Java',
      },
    },
  },
  en: {
    jobTitle: 'Software engineer',
    description:
      'Portfolio of Jorge Olea, a software engineer focused on Java backend and integrations.',
    skipToContent: 'Skip to content',
    nav: {
      label: 'Main',
      menu: 'Menu',
      pages: { home: 'Home', projects: 'Projects', about: 'About', contact: 'Contact' },
    },
    languageLabel: 'Language',
    profilesLabel: 'Profiles',
    hero: {
      headline: 'Software engineer. Java backend and integrations, with Angular on the frontend.',
      eyebrow: 'Software engineer · Java & Angular · Galicia, Spain',
      title: 'I connect systems that were never designed to talk, without losing a record.',
      summary:
        'I work at IgmWeb (Grupo Hotusa) on the hotel booking engine: Java integrations with external providers, relational databases and some Angular. Alongside work, I study Computer Engineering at UOC.',
      skillsLabel: 'Main technologies',
      projects: 'See projects',
      contact: 'Contact me',
    },
    projects: {
      featured: 'Selected work',
      featuredIntro:
        'A logic tutor for UOC built with Claude Code, a platform with five applications on a Java core, the Spring Boot API behind this contact form and a website built for a real client. Each one covers the problem, how I solved it and the technical decisions.',
      all: 'See all projects',
      intro:
        'Projects I have designed and built end to end. Each one explains the problem, the solution, the technical decisions and where to find the code.',
      details: 'Project details',
      caseStudy: 'Case study',
      role: 'My role',
      statusLabel: 'Type and status',
      period: 'Period',
      code: 'Code on GitHub',
      highlights: 'Highlights',
      type: { personal: 'Personal project', client: 'Real client', academic: 'Academic' },
      status: { live: 'Live', completed: 'Completed', 'in-progress': 'In development' },
      stack: 'Technologies',
      demo: 'Visit the site',
    },
    about: {
      intro:
        'I work with Java and SQL in production code, where correctness and reliability matter more than novelty.',
      story: [
        'I like owning a problem end to end: talking to the people who need it, designing the solution and shipping it to production.',
        'Today I work on the booking engine of a hotel group, where every integration with an external provider has to move availability, rates and reservations without losing a single record. Before that, during an internship in Portugal, I built an API to connect Bagisto with other systems and worked in an international team, in English and Portuguese.',
        'Outside work I keep building: The Golden Book, a book-selling platform with five applications on one shared Java core, and the website of an ophthalmology clinic that is already live.',
      ],
      studies:
        'I live in Galicia, Spain, and combine work with the second year of a part-time BSc in Computer Engineering at UOC. Before that, I completed a Higher Diploma in Web Application Development with honours.',
      nowTitle: 'now',
      now: [
        'Rebuilding The Golden Book with Spring.',
        'Second year of Computer Engineering at UOC.',
        'Maintaining the provider integrations of the booking engine.',
      ],
      timelineTitle: 'Experience & education',
      experience: 'Experience',
      more: 'See my full background',
      practicesTitle: 'How I work',
      practices: [
        'Clean, maintainable code, with SOLID principles and low coupling.',
        'Unit and integration tests, with TDD where it fits.',
        'REST APIs documented with OpenAPI, so other teams can integrate smoothly.',
        'Code reviews and pair programming to share knowledge.',
      ],
      education: 'Education',
      languages: 'Languages',
      certificates: 'Certificates',
    },
    contact: {
      title: 'Let’s build something.',
      intro:
        'Do you have a job offer, a project or a question? Use the form or write to me on LinkedIn, and I will reply by email.',
      linkedin: 'Write on LinkedIn',
      github: 'See GitHub',
      form: {
        title: 'Send me a message',
        demo: {
          notice: 'Demo form: it does not send anything.',
          success: {
            title: 'Demo completed',
            text: 'The data is correct, but the message has not been sent.',
          },
        },
        allRequired: 'All fields are required.',
        name: 'Name',
        email: 'Email',
        reason: 'Reason',
        chooseReason: 'Choose a reason',
        reasons: { job: 'Job offer', project: 'Project', other: 'Other' },
        message: 'Message',
        messageHint: 'Between 20 and 2000 characters.',
        privacy: {
          text: 'I will only use this data to reply to you and prevent abuse.',
          link: 'Privacy policy',
        },
        success: {
          title: 'Message sent',
          text: 'Thank you for writing. I will reply by email.',
        },
        messages: {
          errors: {
            required: 'Fill in this field.',
            email: 'Enter a valid email, such as name@example.com.',
            tooShort: 'Write at least 20 characters.',
            tooLong: 'The text is too long.',
          },
          failures: {
            validation: 'Check the data and try again.',
            verification:
              'It could not be verified that you are a person. Try again or write to me on LinkedIn.',
            rate_limit: 'You have sent several messages in a row. Wait a few minutes.',
            unavailable: 'It could not be sent. What you wrote is still here.',
          },
          submit: 'Send message',
          sending: 'Sending…',
        },
      },
    },
    privacy: {
      title: 'Privacy',
      intro: 'What data this website collects, what it is used for and how you can control it.',
      updated: 'Last updated: 3 December 2026.',
    },
    diagram: {
      description:
        'Diagram of The Golden Book: the SPA and the mobile app use the REST API. The API, the web store and the desktop app share a Java core, which accesses MySQL.',
      caption: 'The Golden Book, my personal project: five applications on one shared core.',
      link: 'See the API on GitHub',
      nodes: {
        spa: 'React SPA',
        mobile: 'Mobile app',
        api: 'REST API',
        store: 'Web store',
        desktop: 'Desktop',
        core: 'Java core',
      },
    },
  },
};
