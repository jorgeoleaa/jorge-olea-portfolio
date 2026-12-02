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
  theme: { label: string; system: string; light: string; dark: string };
  profilesLabel: string;
  hero: {
    headline: string;
    summary: string;
    skillsLabel: string;
    projects: string;
    contact: string;
  };
  projects: {
    featured: string;
    all: string;
    intro: string;
    details: string;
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
    studies: string;
    experience: string;
    more: string;
    practicesTitle: string;
    practices: string[];
    education: string;
    languages: string;
    certificates: string;
  };
  contact: {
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
    theme: { label: 'Tema', system: 'Auto', light: 'Claro', dark: 'Oscuro' },
    profilesLabel: 'Perfiles',
    hero: {
      headline: 'Ingeniero de software. Backend Java e integraciones, con Angular en el frontend.',
      summary:
        'Trabajo en el motor de reservas de un grupo hotelero, conectándolo con proveedores externos.',
      skillsLabel: 'Tecnologías principales',
      projects: 'Ver proyectos',
      contact: 'Contactar',
    },
    projects: {
      featured: 'Proyectos destacados',
      all: 'Ver todos los proyectos',
      intro: 'Lo que he construido, con el problema, las decisiones técnicas y el código.',
      details: 'Ficha del proyecto',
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
      studies:
        'Vivo en Galicia y compagino el trabajo con el Grado en Ingeniería Informática en la UOC.',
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
      intro: '¿Tienes una oferta, un proyecto o una pregunta? Escríbeme por LinkedIn.',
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
    theme: { label: 'Theme', system: 'Auto', light: 'Light', dark: 'Dark' },
    profilesLabel: 'Profiles',
    hero: {
      headline: 'Software engineer. Java backend and integrations, with Angular on the frontend.',
      summary:
        'I work on the booking engine of a hotel group, connecting it with external providers.',
      skillsLabel: 'Main technologies',
      projects: 'See projects',
      contact: 'Contact me',
    },
    projects: {
      featured: 'Featured projects',
      all: 'See all projects',
      intro: 'What I have built, with the problem, the technical decisions and the code.',
      details: 'Project details',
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
      studies:
        'I live in Galicia, Spain, and combine work with a BSc in Computer Engineering at UOC.',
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
      intro: 'Do you have an offer, a project or a question? Write to me on LinkedIn.',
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
