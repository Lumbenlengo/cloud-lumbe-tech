import type { HomeCopy } from "./types";

export const HOME_EN: HomeCopy = {
  "nav": [
    "Services",
    "How it works",
    "Engineering projects",
    "About"
  ],
  "navCta": "Talk to me",
  "eyebrow": "AWS COST OPTIMIZATION",
  "heroTitle": "Find out where your AWS money goes.",
  "heroText": "I review your AWS costs and show where spending may be avoidable or higher than it needs to be. You get clear findings and practical actions to consider.",
  "primaryCta": "Get a free AWS Cost Snapshot",
  "heroNote": "No AWS access is needed for the first email. I make no changes without your approval.",
  "heroAvailability": "I'm currently offering a limited number of free snapshots while building my first case studies.",
  "trustTitle": "A direct working relationship",
  "trustItems": [
    "Clear scope",
    "Read-only reviews",
    "No changes without approval",
    "Direct access to the engineer"
  ],
  "servicesEyebrow": "AWS SERVICES",
  "servicesTitle": "Start with the problem you need to solve.",
  "servicesIntro": "I focus first on the two issues that are easiest to assess and explain: cloud costs and AWS security. The other services remain available when you need them.",
  "priorityLabel": "START HERE",
  "otherServicesTitle": "Other AWS engineering services",
  "otherServicesIntro": "I also work on architecture, migration, backups, monitoring and delivery pipelines.",
  "cardCta": "Explore service",
  "snapshot": {
    "eyebrow": "FREE AWS COST SNAPSHOT",
    "title": "Start with a simple review of your AWS costs.",
    "intro": "I review one AWS account and one agreed billing period. You receive a short report with the main cost drivers and up to three practical actions worth investigating.",
    "items": [
      "A clear summary of the main AWS cost drivers.",
      "Up to three evidence-based opportunities to investigate.",
      "An estimate of possible monthly impact when the data supports it."
    ],
    "delivery": "Delivery: within 2 to 3 business days after I receive the agreed billing information.",
    "noAccess": "No AWS account access is needed to send the first email. I'll explain which billing information to share after we speak. Never send passwords or access keys.",
    "startTitle": "How to get started",
    "startText": "Email me your company name and the billing period you want reviewed. That's all I need for the first step.",
    "companyLabel": "Company name",
    "periodLabel": "Billing period",
    "cta": "Request your free snapshot",
    "nextStep": "If a finding is worth acting on, I can scope a separate paid implementation with clear deliverables, timing and price. Nothing starts until you approve it.",
    "emailSubject": "Free AWS Cost Snapshot",
    "emailGreeting": "Hello Patrício, I'd like to request a free AWS Cost Snapshot.",
    "emailThanks": "Thank you."
  },
  "outcomesEyebrow": "WHAT GOOD AWS ENGINEERING SHOULD DO",
  "outcomesTitle": "Make the cloud easier to run.",
  "outcomes": [
    {
      "title": "Know what drives spend",
      "text": "Understand the services and workloads behind your AWS bill before deciding what to change."
    },
    {
      "title": "Fix the risks that matter",
      "text": "Make access, exposure, backups and security controls easier to review and manage."
    },
    {
      "title": "Keep delivery reliable",
      "text": "Improve deployment, monitoring and recovery without adding tools the team does not need."
    }
  ],
  "processEyebrow": "A CLEAR WAY OF WORKING",
  "processTitle": "A clear path from first email to delivery.",
  "processIntro": "You know what I am reviewing, what I may change and what you will receive. I agree the scope before work begins.",
  "steps": [
    {
      "title": "First email",
      "text": "Tell me your company name, billing period and the issue you want to understand."
    },
    {
      "title": "Review",
      "text": "I explain the information needed, review the agreed evidence and record assumptions and limits."
    },
    {
      "title": "Agree the work",
      "text": "If you want to act on a finding, I prepare a separate scope, timeline and price."
    },
    {
      "title": "Deliver",
      "text": "I complete the approved work, explain the decisions and hand over clear documentation."
    }
  ],
  "proofEyebrow": "PUBLIC AWS ENGINEERING PROJECTS",
  "proofTitle": "See how I build and test AWS systems.",
  "proofIntro": "Explore the architecture and code behind two personal engineering projects.",
  "proofNotice": "These are personal engineering projects, not client case studies. They show my technical work, not results delivered for customers.",
  "proof": [
    {
      "title": "Terraform AWS Infrastructure",
      "text": "A personal reference environment built with Terraform. It uses two Availability Zones, an Application Load Balancer, EC2 Auto Scaling, WAF, GuardDuty, Security Hub, AWS Config, backups and GitHub Actions with OIDC instead of long-lived AWS keys.",
      "tag": "PERSONAL PROJECT · TERRAFORM · 2 AZ",
      "href": "https://github.com/Lumbenlengo/production-ready-aws-infrastructure",
      "image": "https://github.com/user-attachments/assets/611b8302-7cb5-4fba-94d0-de72d7fe1e47",
      "imageAlt": "Original architecture diagram for the personal Terraform AWS infrastructure project",
      "link": "Explore the GitHub project"
    },
    {
      "title": "Amazon EKS GitOps Platform",
      "text": "A personal EKS platform across three Availability Zones. It uses Terraform, ArgoCD, OIDC, IRSA and KEDA to scale worker pods from zero to twenty. Its CI pipeline includes an 80% test-coverage gate. The published demo cost estimate is about $258 per month while running; the environment is not kept on continuously.",
      "tag": "PERSONAL PROJECT · EKS · GITOPS · 3 AZ",
      "href": "https://github.com/Lumbenlengo/eks-gitops-platform",
      "image": "https://raw.githubusercontent.com/Lumbenlengo/patriciolumbe-site/main/Assets/diagrams/EKS_8_SVG.svg",
      "imageAlt": "Original SVG architecture diagram for the personal Amazon EKS GitOps platform",
      "link": "Explore the GitHub project"
    }
  ],
  "video": {
    "eyebrow": "VIDEO WALKTHROUGH",
    "title": "See how the platform works.",
    "text": "A short Loom walkthrough of the architecture, security and deployment flow is being prepared. The project code and original architecture diagram are already available.",
    "badge": "VIDEO COMING SOON",
    "linkText": "Explore the EKS project on GitHub"
  },
  "aboutEyebrow": "DIRECT ACCESS. NO HAND-OFFS.",
  "aboutTitle": "You work directly with the engineer.",
  "aboutText": "I'm Patrício Lumbe. I work on AWS infrastructure, with a focus on cost, security and reliable delivery. I handle the technical review, implementation and handover myself. You speak directly with the person doing the engineering.",
  "credentials": [
    "AWS Certified Solutions Architect – Associate",
    "AWS Certified Cloud Practitioner",
    "BSc in Mathematics and Computer Science"
  ],
  "workPrinciples": [
    "I agree the scope before work starts.",
    "I request only the access needed for the agreed task.",
    "Reviews are read-only by default.",
    "No production changes happen without your approval.",
    "You receive clear findings, documentation and next steps."
  ],
  "faqEyebrow": "GOOD TO KNOW",
  "faqTitle": "Questions before we start.",
  "faqs": [
    {
      "q": "Do you need full access to our AWS account?",
      "a": "No. The first email needs no AWS access. For the snapshot, I explain which billing information to share. If a deeper review requires account access, I agree the minimum read-only permissions with you first."
    },
    {
      "q": "Can you work with our existing team or cloud provider?",
      "a": "Yes. I can work alongside your internal engineers, MSP or current cloud provider. We agree responsibilities and access before work starts."
    },
    {
      "q": "Do you guarantee a fixed percentage of savings or a security certification?",
      "a": "No fixed savings percentage can be promised before reviewing the data. A security review is a technical assessment, not a formal compliance certification."
    },
    {
      "q": "Can we start with a small project?",
      "a": "Yes. You can start with one cost snapshot, one security review or one specific AWS improvement. I agree the scope and price before paid work starts."
    },
    {
      "q": "What if you find no clear cost savings?",
      "a": "I'll say so. The report will explain what I reviewed and what the available data supports. I won't recommend changes just to create work."
    },
    {
      "q": "What happens if we want to act on a finding?",
      "a": "I'll prepare a separate proposal with the work, deliverables, timeline and price. Nothing starts until you approve it."
    }
  ],
  "contactEyebrow": "START WITH YOUR AWS BILL",
  "contactTitle": "Find out what your AWS costs are telling you.",
  "contactText": "Request a free AWS Cost Snapshot. I'll review the agreed billing information and send a short report with the main findings and practical next steps.",
  "contactCta": "Request a free AWS Cost Snapshot",
  "emailNote": "No automated form and no mailing list. Your email opens in your own mail application.",
  "footerLine": "AWS engineering, delivered directly by the engineer.",
  "footerServices": "Services",
  "footerCompany": "Company",
  "footerContact": "Contact",
  "footerPrivacy": "Privacy first. No tracking scripts or third-party form services.",
  "detailLabel": "Service overview",
  "backHome": "All services",
  "faqLabel": "Frequently asked questions"
};
