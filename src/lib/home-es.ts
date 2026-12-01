import type { HomeCopy } from "./types";

export const HOME_ES: HomeCopy = {
  "nav": [
    "Servicios",
    "Cómo trabajo",
    "Proyectos técnicos",
    "Sobre mí"
  ],
  "navCta": "Hablar conmigo",
  "eyebrow": "OPTIMIZACIÓN DE COSTES AWS",
  "heroTitle": "Descubre adónde va tu dinero en AWS",
  "heroText": "Reviso tus costes AWS para encontrar gastos evitables o recursos sobredimensionados. Recibes conclusiones claras y acciones prácticas que puedes valorar.",
  "primaryCta": "Solicitar una revisión gratuita de costes AWS",
  "heroNote": "No necesito acceso a tu cuenta AWS para recibir el primer email. No hago cambios sin tu aprobación.",
  "heroAvailability": "Ahora acepto un número limitado de revisiones gratuitas mientras preparo mis primeros casos de estudio.",
  "trustTitle": "Trato directo con el ingeniero",
  "trustItems": [
    "Alcance claro",
    "Revisiones de solo lectura",
    "Sin cambios sin aprobación",
    "Sin intermediarios"
  ],
  "servicesEyebrow": "SERVICIOS AWS",
  "servicesTitle": "Empieza por el problema que necesitas resolver",
  "servicesIntro": "La mayoría de las empresas quiere resolver primero dos temas: los costes cloud y la seguridad AWS. Por ahí empiezo. Los demás servicios están disponibles cuando los necesites.",
  "priorityLabel": "EMPIEZA AQUÍ",
  "otherServicesTitle": "Otros servicios de ingeniería AWS",
  "otherServicesIntro": "También trabajo en arquitectura, migración, copias de seguridad, monitorización y pipelines de entrega.",
  "cardCta": "Ver el servicio",
  "snapshot": {
    "eyebrow": "REVISIÓN GRATUITA DE COSTES AWS",
    "title": "Empieza con una revisión sencilla de tus costes AWS",
    "intro": "Reviso una cuenta AWS y un periodo de facturación acordado. Recibes un informe breve con los principales factores de coste y hasta tres acciones que merece la pena investigar.",
    "items": [
      "Un resumen claro de los principales costes AWS.",
      "Hasta tres oportunidades respaldadas por datos.",
      "Una estimación del posible impacto mensual cuando los datos lo permiten."
    ],
    "delivery": "Entrega: en 2 a 3 días laborables después de recibir la información de facturación acordada.",
    "noAccess": "No hace falta acceder a tu cuenta AWS para enviar el primer email. Después te explicaré qué datos de facturación compartir. Nunca envíes contraseñas ni claves de acceso.",
    "startTitle": "Cómo empezar",
    "startText": "Envíame el nombre de tu empresa y el periodo de facturación que quieres revisar. Eso es todo para el primer contacto.",
    "companyLabel": "Nombre de la empresa",
    "periodLabel": "Periodo de facturación",
    "cta": "Solicitar revisión gratuita",
    "nextStep": "Si merece la pena actuar sobre algún hallazgo, puedo preparar una propuesta aparte con alcance, entregables, plazo y precio. No empiezo sin tu aprobación.",
    "emailSubject": "Revisión gratuita de costes AWS",
    "emailGreeting": "Hola Patrício, quiero solicitar una revisión gratuita de costes AWS.",
    "emailThanks": "Gracias."
  },
  "outcomesEyebrow": "LO QUE DEBE RESOLVER LA INGENIERÍA AWS",
  "outcomesTitle": "Una cloud más fácil de gestionar",
  "outcomes": [
    {
      "title": "Entender el gasto",
      "text": "Identifica qué servicios y workloads impulsan tu factura AWS antes de decidir qué cambiar."
    },
    {
      "title": "Corregir los riesgos importantes",
      "text": "Haz que los accesos, la exposición, las copias y los controles de seguridad sean más fáciles de revisar."
    },
    {
      "title": "Mantener entregas fiables",
      "text": "Mejora despliegues, monitorización y recuperación sin añadir herramientas innecesarias."
    }
  ],
  "processEyebrow": "UNA FORMA CLARA DE TRABAJAR",
  "processTitle": "Un camino claro desde el primer email hasta la entrega",
  "processIntro": "Sabes qué voy a revisar, qué podría cambiar y qué recibirás. Acordamos el alcance antes de empezar.",
  "steps": [
    {
      "title": "Primer email",
      "text": "Indica el nombre de la empresa, el periodo de facturación y el problema que quieres entender."
    },
    {
      "title": "Revisión",
      "text": "Te explico qué información necesito, reviso los datos acordados y registro las hipótesis y los límites."
    },
    {
      "title": "Acordar el trabajo",
      "text": "Si quieres aplicar una recomendación, preparo un alcance, plazo y precio por separado."
    },
    {
      "title": "Entrega",
      "text": "Realizo el trabajo aprobado, explico las decisiones y entrego documentación clara."
    }
  ],
  "proofEyebrow": "PROYECTOS PÚBLICOS DE INGENIERÍA AWS",
  "proofTitle": "Mira cómo construyo y pruebo sistemas AWS",
  "proofIntro": "Explora la arquitectura y el código de dos proyectos personales de ingeniería.",
  "proofNotice": "Son proyectos personales, no casos de clientes. Muestran mi trabajo técnico, no resultados entregados a empresas.",
  "proof": [
    {
      "title": "Infraestructura AWS con Terraform",
      "text": "Un entorno de referencia personal creado con Terraform. Incluye dos Availability Zones, Application Load Balancer, EC2 Auto Scaling, WAF, GuardDuty, Security Hub, AWS Config, copias de seguridad y GitHub Actions con OIDC, sin claves AWS permanentes.",
      "tag": "PROYECTO PERSONAL · TERRAFORM · 2 AZ",
      "href": "https://github.com/Lumbenlengo/production-ready-aws-infrastructure",
      "image": "https://github.com/user-attachments/assets/611b8302-7cb5-4fba-94d0-de72d7fe1e47",
      "imageAlt": "Diagrama original de arquitectura del proyecto personal de infraestructura AWS con Terraform",
      "link": "Explorar el proyecto en GitHub"
    },
    {
      "title": "Plataforma Amazon EKS con GitOps",
      "text": "Una plataforma EKS personal distribuida en tres Availability Zones. Utiliza Terraform, ArgoCD, OIDC, IRSA y KEDA para escalar los pods worker de cero a veinte. El pipeline CI exige al menos un 80 % de cobertura de pruebas. El coste estimado publicado de la demo es de unos 258 USD al mes mientras está activa; el entorno no permanece encendido continuamente.",
      "tag": "PROYECTO PERSONAL · EKS · GITOPS · 3 AZ",
      "href": "https://github.com/Lumbenlengo/eks-gitops-platform",
      "image": "https://raw.githubusercontent.com/Lumbenlengo/patriciolumbe-site/main/Assets/diagrams/EKS_8_SVG.svg",
      "imageAlt": "Diagrama SVG original de la arquitectura de la plataforma personal Amazon EKS con GitOps",
      "link": "Explorar el proyecto en GitHub"
    }
  ],
  "video": {
    "eyebrow": "DEMOSTRACIÓN EN VÍDEO",
    "title": "Mira cómo funciona la plataforma",
    "text": "Estoy preparando un breve vídeo Loom sobre la arquitectura, la seguridad y el proceso de despliegue. El código y el diagrama original ya están disponibles.",
    "badge": "VÍDEO PRÓXIMAMENTE",
    "linkText": "Explorar el proyecto EKS en GitHub"
  },
  "aboutEyebrow": "CONTACTO DIRECTO. SIN INTERMEDIARIOS.",
  "aboutTitle": "Trabajas directamente con el ingeniero",
  "aboutText": "Soy Patrício Lumbe. Trabajo con infraestructura AWS y me centro en costes, seguridad y entregas fiables. Me encargo personalmente de la revisión técnica, la implementación y la entrega. Hablas directamente con quien hace el trabajo.",
  "credentials": [
    "AWS Certified Solutions Architect – Associate",
    "AWS Certified Cloud Practitioner",
    "Grado en Matemáticas e Informática"
  ],
  "workPrinciples": [
    "Defino el alcance antes de empezar.",
    "Solo pido los accesos necesarios para el trabajo acordado.",
    "Las revisiones son de solo lectura por defecto.",
    "No hago cambios en producción sin tu aprobación.",
    "Recibes conclusiones claras, documentación y próximos pasos."
  ],
  "faqEyebrow": "INFORMACIÓN ÚTIL",
  "faqTitle": "Preguntas antes de empezar",
  "faqs": [
    {
      "q": "¿Necesitas acceso completo a nuestra cuenta AWS?",
      "a": "No. El primer email no requiere acceso a AWS. Para la revisión gratuita te explicaré qué datos de facturación compartir. Si una revisión más profunda necesita acceso a la cuenta, acordaremos antes los permisos mínimos de solo lectura."
    },
    {
      "q": "¿Puedes trabajar con nuestro equipo o proveedor actual?",
      "a": "Sí. Puedo trabajar con tus ingenieros, MSP o socio cloud actual. Acordamos responsabilidades y accesos antes de empezar."
    },
    {
      "q": "¿Garantizas un porcentaje fijo de ahorro o una certificación de seguridad?",
      "a": "No prometo un porcentaje fijo antes de revisar los datos. Una revisión de seguridad es una evaluación técnica, no una certificación formal de cumplimiento."
    },
    {
      "q": "¿Podemos empezar con un proyecto pequeño?",
      "a": "Sí. Puedes empezar con una revisión de costes, una revisión de seguridad o una mejora AWS concreta. Acordamos el alcance y el precio antes de cualquier trabajo de pago."
    },
    {
      "q": "¿Y si no encuentras ahorros claros?",
      "a": "Te lo diré. El informe explicará qué he revisado y qué permiten concluir los datos. No recomendaré cambios solo para crear trabajo."
    },
    {
      "q": "¿Qué pasa si queremos aplicar una recomendación?",
      "a": "Prepararé una propuesta separada con el trabajo, los entregables, el plazo y el precio. No empezaré hasta que la apruebes."
    }
  ],
  "contactEyebrow": "EMPIEZA POR TU FACTURA AWS",
  "contactTitle": "Descubre qué te están diciendo tus costes AWS",
  "contactText": "Solicita una revisión gratuita de costes AWS. Revisaré la información acordada y te enviaré un informe breve con los hallazgos y próximos pasos.",
  "contactCta": "Solicitar revisión gratuita de costes AWS",
  "emailNote": "Sin formulario automático ni lista de correo. Se abrirá tu aplicación de email.",
  "footerLine": "Ingeniería AWS con trato directo con el ingeniero.",
  "footerServices": "Servicios",
  "footerCompany": "Sobre mí",
  "footerContact": "Contacto",
  "footerPrivacy": "Privacidad primero. Sin scripts de seguimiento ni formularios de terceros.",
  "detailLabel": "Descripción del servicio",
  "backHome": "Todos los servicios",
  "faqLabel": "Preguntas frecuentes"
};
