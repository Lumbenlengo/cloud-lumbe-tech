import type { HomeCopy } from "./types";

export const HOME_FR: HomeCopy = {
  "nav": [
    "Services",
    "Méthode",
    "Projets techniques",
    "À propos"
  ],
  "navCta": "Me contacter",
  "eyebrow": "OPTIMISATION DES COÛTS AWS",
  "heroTitle": "Comprenez où va votre budget AWS",
  "heroText": "J'examine vos coûts AWS pour repérer les dépenses évitables ou les ressources surdimensionnées. Vous recevez des constats clairs et des actions concrètes à étudier.",
  "primaryCta": "Demander un état gratuit des coûts AWS",
  "heroNote": "Aucun accès à votre compte AWS n'est nécessaire pour le premier email. Aucun changement sans votre accord.",
  "heroAvailability": "Je propose actuellement un nombre limité d'analyses gratuites pour constituer mes premiers cas d'étude.",
  "trustTitle": "Un échange direct avec l'ingénieur",
  "trustItems": [
    "Périmètre clair",
    "Analyses en lecture seule",
    "Aucun changement sans accord",
    "Pas d'intermédiaire"
  ],
  "servicesEyebrow": "SERVICES AWS",
  "servicesTitle": "Commençons par le problème à résoudre",
  "servicesIntro": "La plupart des entreprises veulent d'abord maîtriser deux sujets : les coûts cloud et la sécurité AWS. C'est là que je commence. Les autres services restent disponibles selon vos besoins.",
  "priorityLabel": "POUR COMMENCER",
  "otherServicesTitle": "Autres services d'ingénierie AWS",
  "otherServicesIntro": "J'interviens aussi sur l'architecture, la migration, les sauvegardes, la supervision et les pipelines de livraison.",
  "cardCta": "Voir le service",
  "snapshot": {
    "eyebrow": "ÉTAT GRATUIT DES COÛTS AWS",
    "title": "Commençons par un examen simple de vos coûts AWS",
    "intro": "J'examine un compte AWS et une période de facturation définis ensemble. Vous recevez un court rapport présentant les principaux postes de coût et jusqu'à trois actions à étudier.",
    "items": [
      "Un résumé clair des principaux postes de dépenses AWS.",
      "Jusqu'à trois pistes appuyées par les données.",
      "Une estimation de l'impact mensuel possible lorsque les données le permettent."
    ],
    "delivery": "Délai : 2 à 3 jours ouvrés après réception des données de facturation convenues.",
    "noAccess": "Aucun accès au compte AWS n'est nécessaire pour le premier email. Je vous indiquerai ensuite les données de facturation à partager. N'envoyez jamais de mot de passe ni de clé d'accès.",
    "startTitle": "Comment commencer",
    "startText": "Envoyez-moi le nom de votre entreprise et la période de facturation à examiner. C'est tout pour le premier contact.",
    "companyLabel": "Nom de l'entreprise",
    "periodLabel": "Période de facturation",
    "cta": "Demander l'analyse gratuite",
    "nextStep": "Si un constat mérite une action, je peux préparer une proposition distincte de mise en œuvre, avec livrables, délai et prix. Je ne commence qu'après votre accord.",
    "emailSubject": "État gratuit des coûts AWS",
    "emailGreeting": "Bonjour Patrício, je souhaite demander un état gratuit de mes coûts AWS.",
    "emailThanks": "Merci."
  },
  "outcomesEyebrow": "CE QUE L'INGÉNIERIE AWS DOIT APPORTER",
  "outcomesTitle": "Un cloud plus simple à exploiter",
  "outcomes": [
    {
      "title": "Comprendre les dépenses",
      "text": "Identifiez les services et workloads qui pèsent sur la facture AWS avant de décider quoi changer."
    },
    {
      "title": "Traiter les risques importants",
      "text": "Rendez les accès, l'exposition, les sauvegardes et les contrôles de sécurité plus faciles à examiner."
    },
    {
      "title": "Fiabiliser les livraisons",
      "text": "Améliorez les déploiements, la supervision et la reprise sans ajouter d'outils inutiles."
    }
  ],
  "processEyebrow": "UNE MÉTHODE CLAIRE",
  "processTitle": "Un parcours simple, du premier email à la livraison",
  "processIntro": "Vous savez ce que j'examine, ce qui pourrait changer et ce que vous recevrez. Je définis le périmètre avant le début du travail.",
  "steps": [
    {
      "title": "Premier email",
      "text": "Indiquez le nom de votre entreprise, la période de facturation et le sujet à éclaircir."
    },
    {
      "title": "Analyse",
      "text": "Je précise les données nécessaires, examine les éléments convenus et note les hypothèses et limites."
    },
    {
      "title": "Définir la suite",
      "text": "Si vous souhaitez agir, je prépare un périmètre, un délai et un prix séparés."
    },
    {
      "title": "Livraison",
      "text": "Je réalise le travail approuvé, explique les décisions et transmets une documentation claire."
    }
  ],
  "proofEyebrow": "PROJETS PUBLICS D'INGÉNIERIE AWS",
  "proofTitle": "Découvrez comment je construis et teste des systèmes AWS",
  "proofIntro": "Explorez l'architecture et le code de deux projets personnels d'ingénierie.",
  "proofNotice": "Ce sont des projets personnels, pas des études de cas clients. Ils montrent mon travail technique, pas des résultats obtenus chez des clients.",
  "proof": [
    {
      "title": "Infrastructure AWS avec Terraform",
      "text": "Un environnement de référence personnel construit avec Terraform. Il comprend deux Availability Zones, un Application Load Balancer, EC2 Auto Scaling, WAF, GuardDuty, Security Hub, AWS Config, des sauvegardes et GitHub Actions avec OIDC, sans clés AWS permanentes.",
      "tag": "PROJET PERSONNEL · TERRAFORM · 2 AZ",
      "href": "https://github.com/Lumbenlengo/production-ready-aws-infrastructure",
      "image": "https://github.com/user-attachments/assets/611b8302-7cb5-4fba-94d0-de72d7fe1e47",
      "imageAlt": "Schéma original du projet personnel d'infrastructure AWS avec Terraform",
      "link": "Explorer le projet GitHub"
    },
    {
      "title": "Plateforme Amazon EKS avec GitOps",
      "text": "Une plateforme EKS personnelle répartie sur trois Availability Zones. Elle utilise Terraform, ArgoCD, OIDC, IRSA et KEDA pour faire varier les pods worker de zéro à vingt. Le pipeline CI impose au moins 80 % de couverture de tests. Le coût estimé publié pour la démonstration est d'environ 258 USD par mois lorsqu'elle fonctionne ; l'environnement n'est pas laissé actif en continu.",
      "tag": "PROJET PERSONNEL · EKS · GITOPS · 3 AZ",
      "href": "https://github.com/Lumbenlengo/eks-gitops-platform",
      "image": "https://raw.githubusercontent.com/Lumbenlengo/patriciolumbe-site/main/Assets/diagrams/EKS_8_SVG.svg",
      "imageAlt": "Schéma SVG original de la plateforme personnelle Amazon EKS avec GitOps",
      "link": "Explorer le projet GitHub"
    }
  ],
  "video": {
    "eyebrow": "DÉMONSTRATION VIDÉO",
    "title": "Découvrez le fonctionnement de la plateforme",
    "text": "Je prépare une courte vidéo Loom sur l'architecture, la sécurité et le déploiement. Le code et le schéma original sont déjà disponibles.",
    "badge": "VIDÉO À VENIR",
    "linkText": "Explorer le projet EKS sur GitHub"
  },
  "aboutEyebrow": "CONTACT DIRECT. SANS INTERMÉDIAIRE.",
  "aboutTitle": "Vous échangez directement avec l'ingénieur",
  "aboutText": "Je suis Patrício Lumbe. Je travaille sur les infrastructures AWS, avec un intérêt particulier pour les coûts, la sécurité et la fiabilité des mises en production. Je réalise moi-même l'analyse, l'implémentation et la transmission.",
  "credentials": [
    "AWS Certified Solutions Architect – Associate",
    "AWS Certified Cloud Practitioner",
    "Licence en mathématiques et informatique"
  ],
  "workPrinciples": [
    "Je définis le périmètre avant de commencer.",
    "Je demande uniquement les accès nécessaires à la mission.",
    "Les analyses se font en lecture seule par défaut.",
    "Aucun changement en production sans votre accord.",
    "Vous recevez des constats, une documentation et des étapes suivantes clairs."
  ],
  "faqEyebrow": "À SAVOIR",
  "faqTitle": "Questions avant de commencer",
  "faqs": [
    {
      "q": "Avez-vous besoin d'un accès complet à notre compte AWS ?",
      "a": "Non. Le premier email ne nécessite aucun accès AWS. Pour l'analyse gratuite, je vous indique les données de facturation à partager. Si une revue plus poussée nécessite un accès au compte, nous convenons d'abord des permissions minimales en lecture seule."
    },
    {
      "q": "Pouvez-vous travailler avec notre équipe ou prestataire actuel ?",
      "a": "Oui. Je peux travailler avec vos ingénieurs, votre MSP ou votre partenaire cloud. Nous définissons les responsabilités et les accès avant de commencer."
    },
    {
      "q": "Garantissez-vous un pourcentage fixe d'économies ou une certification sécurité ?",
      "a": "Je ne promets pas de pourcentage fixe avant d'avoir examiné les données. Une revue de sécurité est une évaluation technique, pas une certification formelle de conformité."
    },
    {
      "q": "Pouvons-nous commencer par un petit projet ?",
      "a": "Oui. Vous pouvez commencer par une analyse des coûts, une revue de sécurité ou une amélioration AWS ciblée. Le périmètre et le prix sont convenus avant toute mission payante."
    },
    {
      "q": "Que se passe-t-il si vous ne trouvez pas d'économies évidentes ?",
      "a": "Je vous le dirai. Le rapport expliquera ce qui a été examiné et ce que les données permettent de conclure. Je ne recommande pas de changements pour créer du travail."
    },
    {
      "q": "Et si nous voulons mettre une recommandation en œuvre ?",
      "a": "Je prépare une proposition distincte avec le travail, les livrables, le délai et le prix. Rien ne commence avant votre accord."
    }
  ],
  "contactEyebrow": "COMMENÇONS PAR VOTRE FACTURE AWS",
  "contactTitle": "Comprenez ce que vos coûts AWS vous indiquent",
  "contactText": "Demandez un état gratuit des coûts AWS. J'examinerai les données convenues et vous enverrai un court rapport avec les constats et les prochaines étapes.",
  "contactCta": "Demander un état gratuit des coûts AWS",
  "emailNote": "Pas de formulaire automatique ni de liste de diffusion. Votre application de messagerie s'ouvrira.",
  "footerLine": "Ingénierie AWS avec un échange direct avec l'ingénieur.",
  "footerServices": "Services",
  "footerCompany": "À propos",
  "footerContact": "Contact",
  "footerPrivacy": "La vie privée d'abord. Aucun script de suivi ni formulaire tiers.",
  "detailLabel": "Présentation du service",
  "backHome": "Tous les services",
  "faqLabel": "Questions fréquentes"
};
