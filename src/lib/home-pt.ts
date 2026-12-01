import type { HomeCopy } from "./types";

export const HOME_PT: HomeCopy = {
  "nav": [
    "Serviços",
    "Como trabalho",
    "Projetos técnicos",
    "Sobre mim"
  ],
  "navCta": "Falar comigo",
  "eyebrow": "OTIMIZAÇÃO DE CUSTOS AWS",
  "heroTitle": "Descubra para onde vai o seu dinheiro na AWS",
  "heroText": "Analiso os custos AWS e identifico despesas que podem ser evitadas ou reduzidas. Recebe conclusões claras e ações práticas para avaliar.",
  "primaryCta": "Pedir análise gratuita dos custos AWS",
  "heroNote": "Não preciso de acesso à sua conta AWS para receber o primeiro email. Não faço alterações sem a sua aprovação.",
  "heroAvailability": "Estou a aceitar um número limitado de análises gratuitas enquanto preparo os primeiros casos de estudo.",
  "trustTitle": "Uma relação de trabalho direta",
  "trustItems": [
    "Escopo claro",
    "Análises apenas de leitura",
    "Sem alterações sem aprovação",
    "Contacto direto com o engenheiro"
  ],
  "servicesEyebrow": "SERVIÇOS AWS",
  "servicesTitle": "Comece pelo problema que precisa de resolver",
  "servicesIntro": "A maioria das empresas quer resolver primeiro duas questões: custos cloud e segurança AWS. É por aí que começo. Os restantes serviços estão disponíveis quando precisar deles.",
  "priorityLabel": "COMECE POR AQUI",
  "otherServicesTitle": "Outros serviços de engenharia AWS",
  "otherServicesIntro": "Também trabalho com arquitetura, migração, backups, monitorização e pipelines de entrega.",
  "cardCta": "Conhecer o serviço",
  "snapshot": {
    "eyebrow": "ANÁLISE GRATUITA DOS CUSTOS AWS",
    "title": "Comece com uma análise simples dos custos AWS",
    "intro": "Analiso uma conta AWS e um período de faturação acordado. Recebe um relatório curto com os principais fatores de custo e até três ações práticas que vale a pena investigar.",
    "items": [
      "Resumo claro dos principais custos AWS.",
      "Até três oportunidades sustentadas por evidências.",
      "Estimativa do possível impacto mensal quando os dados o permitem."
    ],
    "delivery": "Entrega: 2 a 3 dias úteis depois de receber a informação de faturação acordada.",
    "noAccess": "Não precisa de dar acesso à conta AWS para enviar o primeiro email. Depois explico que informação de faturação deve partilhar. Nunca envie passwords ou chaves de acesso.",
    "startTitle": "Como começar",
    "startText": "Envie-me o nome da empresa e o período de faturação que pretende analisar. É tudo o que preciso no primeiro contacto.",
    "companyLabel": "Nome da empresa",
    "periodLabel": "Período de faturação",
    "cta": "Pedir análise gratuita",
    "nextStep": "Se alguma conclusão justificar uma alteração, posso preparar uma proposta separada de implementação, com entregáveis, prazo e preço. Só começo depois da sua aprovação.",
    "emailSubject": "Análise gratuita dos custos AWS",
    "emailGreeting": "Olá Patrício, gostaria de pedir uma análise gratuita dos custos AWS.",
    "emailThanks": "Obrigado."
  },
  "outcomesEyebrow": "O QUE A ENGENHARIA AWS DEVE RESOLVER",
  "outcomesTitle": "Uma cloud mais simples de gerir",
  "outcomes": [
    {
      "title": "Perceber os custos",
      "text": "Identifique os serviços e workloads que mais pesam na fatura AWS antes de decidir o que alterar."
    },
    {
      "title": "Corrigir os riscos importantes",
      "text": "Torne os acessos, a exposição, os backups e os controlos de segurança mais fáceis de rever."
    },
    {
      "title": "Manter as entregas fiáveis",
      "text": "Melhore deployments, monitorização e recuperação sem acrescentar ferramentas desnecessárias."
    }
  ],
  "processEyebrow": "UMA FORMA CLARA DE TRABALHAR",
  "processTitle": "Um caminho claro desde o primeiro email até à entrega",
  "processIntro": "Sabe o que vou analisar, o que poderá mudar e o que vai receber. Defino o escopo antes de começar.",
  "steps": [
    {
      "title": "Primeiro email",
      "text": "Indique o nome da empresa, o período de faturação e o problema que pretende compreender."
    },
    {
      "title": "Análise",
      "text": "Explico a informação necessária, analiso os dados acordados e registo pressupostos e limites."
    },
    {
      "title": "Acordar o trabalho",
      "text": "Se quiser avançar com alguma recomendação, preparo um escopo, prazo e preço separados."
    },
    {
      "title": "Entrega",
      "text": "Concluo o trabalho aprovado, explico as decisões e entrego documentação clara."
    }
  ],
  "proofEyebrow": "PROJETOS PÚBLICOS DE ENGENHARIA AWS",
  "proofTitle": "Veja como construo e testo sistemas AWS",
  "proofIntro": "Explore a arquitetura e o código de dois projetos pessoais de engenharia.",
  "proofNotice": "São projetos pessoais de engenharia, não estudos de caso de clientes. Demonstram o meu trabalho técnico, não resultados entregues a clientes.",
  "proof": [
    {
      "title": "Infraestrutura AWS com Terraform",
      "text": "Um ambiente de referência pessoal construído com Terraform. Inclui duas Availability Zones, Application Load Balancer, EC2 Auto Scaling, WAF, GuardDuty, Security Hub, AWS Config, backups e GitHub Actions com OIDC, sem chaves AWS de longa duração.",
      "tag": "PROJETO PESSOAL · TERRAFORM · 2 AZ",
      "href": "https://github.com/Lumbenlengo/production-ready-aws-infrastructure",
      "image": "https://github.com/user-attachments/assets/611b8302-7cb5-4fba-94d0-de72d7fe1e47",
      "imageAlt": "Diagrama original da arquitetura do projeto pessoal de infraestrutura AWS com Terraform",
      "link": "Explorar o projeto no GitHub"
    },
    {
      "title": "Plataforma Amazon EKS com GitOps",
      "text": "Uma plataforma EKS pessoal distribuída por três Availability Zones. Utiliza Terraform, ArgoCD, OIDC, IRSA e KEDA para escalar os pods worker de zero a vinte. O pipeline CI inclui uma meta mínima de 80% de cobertura de testes. O custo estimado publicado para a demonstração é de cerca de 258 USD por mês enquanto está ativa; o ambiente não fica ligado continuamente.",
      "tag": "PROJETO PESSOAL · EKS · GITOPS · 3 AZ",
      "href": "https://github.com/Lumbenlengo/eks-gitops-platform",
      "image": "https://raw.githubusercontent.com/Lumbenlengo/patriciolumbe-site/main/Assets/diagrams/EKS_8_SVG.svg",
      "imageAlt": "Diagrama SVG original da arquitetura da plataforma pessoal Amazon EKS com GitOps",
      "link": "Explorar o projeto no GitHub"
    }
  ],
  "video": {
    "eyebrow": "DEMONSTRAÇÃO EM VÍDEO",
    "title": "Veja como a plataforma funciona",
    "text": "Estou a preparar uma breve demonstração Loom da arquitetura, segurança e processo de deployment. O código e o diagrama original já estão disponíveis.",
    "badge": "VÍDEO EM BREVE",
    "linkText": "Explorar o projeto EKS no GitHub"
  },
  "aboutEyebrow": "CONTACTO DIRETO. SEM INTERMEDIÁRIOS.",
  "aboutTitle": "Trabalha diretamente com quem faz a engenharia",
  "aboutText": "Sou Patrício Lumbe. Trabalho com infraestrutura AWS, com foco em custos, segurança e entregas fiáveis. Faço pessoalmente a análise técnica, a implementação e a entrega. Fala diretamente com a pessoa responsável pela engenharia.",
  "credentials": [
    "AWS Certified Solutions Architect – Associate",
    "AWS Certified Cloud Practitioner",
    "Licenciatura em Matemática e Ciências da Computação"
  ],
  "workPrinciples": [
    "Defino o escopo antes de começar.",
    "Peço apenas os acessos necessários ao trabalho acordado.",
    "As análises são apenas de leitura por defeito.",
    "Não faço alterações em produção sem a sua aprovação.",
    "Recebe conclusões claras, documentação e próximos passos."
  ],
  "faqEyebrow": "INFORMAÇÃO ÚTIL",
  "faqTitle": "Perguntas antes de começarmos",
  "faqs": [
    {
      "q": "Precisa de acesso total à nossa conta AWS?",
      "a": "Não. O primeiro email não exige acesso à AWS. Para a análise gratuita, explico que informação de faturação deve partilhar. Se uma análise mais profunda exigir acesso à conta, acordamos primeiro as permissões mínimas, apenas de leitura."
    },
    {
      "q": "Pode trabalhar com a nossa equipa ou fornecedor atual?",
      "a": "Sim. Posso colaborar com os engenheiros internos, um MSP ou o parceiro cloud atual. Acordamos responsabilidades e acessos antes de começar."
    },
    {
      "q": "Garante uma percentagem fixa de poupança ou uma certificação de segurança?",
      "a": "Não prometo uma percentagem fixa de poupança antes de analisar os dados. Uma revisão de segurança é uma avaliação técnica, não uma certificação formal de conformidade."
    },
    {
      "q": "Podemos começar com um projeto pequeno?",
      "a": "Sim. Pode começar com uma análise de custos, uma revisão de segurança ou uma melhoria AWS específica. Acordo o escopo e o preço antes de qualquer trabalho pago."
    },
    {
      "q": "E se não encontrar poupanças claras?",
      "a": "Direi isso. O relatório explica o que analisei e o que os dados permitem concluir. Não recomendo alterações só para criar trabalho."
    },
    {
      "q": "O que acontece se quisermos avançar com uma recomendação?",
      "a": "Preparo uma proposta separada com trabalho, entregáveis, prazo e preço. Só começo depois da sua aprovação."
    }
  ],
  "contactEyebrow": "COMECE PELA SUA FATURA AWS",
  "contactTitle": "Perceba o que os seus custos AWS estão a mostrar",
  "contactText": "Peça uma análise gratuita dos custos AWS. Analiso a informação de faturação acordada e envio um relatório curto com as principais conclusões e próximos passos.",
  "contactCta": "Pedir análise gratuita dos custos AWS",
  "emailNote": "Sem formulário automático e sem lista de emails. O email abre na sua aplicação de correio.",
  "footerLine": "Engenharia AWS com contacto direto com o engenheiro.",
  "footerServices": "Serviços",
  "footerCompany": "Empresa",
  "footerContact": "Contacto",
  "footerPrivacy": "Privacidade em primeiro lugar. Sem scripts de rastreamento nem formulários de terceiros.",
  "detailLabel": "Sobre o serviço",
  "backHome": "Todos os serviços",
  "faqLabel": "Perguntas frequentes"
};
