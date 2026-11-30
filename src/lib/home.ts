import type { Lang, ServiceSlug } from "./types";
import { HOME_EN } from "./home-en";
import { HOME_PT } from "./home-pt";
import { HOME_FR } from "./home-fr";
import { HOME_ES } from "./home-es";

export const LANGUAGES: { code: Lang; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "pt", label: "PT", name: "Português" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "es", label: "ES", name: "Español" }
];

export const SERVICE_META: { slug: ServiceSlug; icon: string; number: string; tools: { src: string; name: string }[] }[] = [
  { slug: "finops", icon: "/aws-icons/Arch_AWS-Cost-Explorer_48.svg", number: "01", tools: [
    { src: "/aws-icons/Arch_AWS-Cost-Explorer_48.svg", name: "AWS Cost Explorer" },
    { src: "/aws-icons/Arch_AWS-Budgets_48.svg", name: "AWS Budgets" },
    { src: "/aws-icons/Arch_AWS-Compute-Optimizer_48.svg", name: "AWS Compute Optimizer" }
  ] },
  { slug: "security", icon: "/aws-icons/Arch_AWS-Security-Hub_48.svg", number: "02", tools: [
    { src: "/aws-icons/Arch_AWS-Security-Hub_48.svg", name: "AWS Security Hub" },
    { src: "/aws-icons/Arch_Amazon-GuardDuty_48.svg", name: "Amazon GuardDuty" },
    { src: "/aws-icons/Arch_AWS-WAF_48.svg", name: "AWS WAF" },
    { src: "/aws-icons/Arch_AWS-Identity-and-Access-Management_48.svg", name: "AWS IAM" }
  ] },
  { slug: "migration", icon: "/aws-icons/Arch_AWS-Application-Migration-Service_48.svg", number: "03", tools: [
    { src: "/aws-icons/Arch_AWS-Application-Migration-Service_48.svg", name: "AWS Application Migration Service" },
    { src: "/aws-icons/Arch_Amazon-EC2_48.svg", name: "Amazon EC2" },
    { src: "/aws-icons/Arch_Amazon-Virtual-Private-Cloud_48.svg", name: "Amazon VPC" }
  ] },
  { slug: "backup", icon: "/aws-icons/Arch_AWS-Backup_48.svg", number: "04", tools: [
    { src: "/aws-icons/Arch_AWS-Backup_48.svg", name: "AWS Backup" },
    { src: "/aws-icons/Arch_Amazon-Simple-Storage-Service_48.svg", name: "Amazon S3" }
  ] },
  { slug: "monitoring", icon: "/aws-icons/Arch_Amazon-CloudWatch_48.svg", number: "05", tools: [
    { src: "/aws-icons/Arch_Amazon-CloudWatch_48.svg", name: "Amazon CloudWatch" },
    { src: "/aws-icons/Arch_AWS-CloudTrail_48.svg", name: "AWS CloudTrail" },
    { src: "/aws-icons/Arch_Amazon-EventBridge_48.svg", name: "Amazon EventBridge" }
  ] },
  { slug: "devops", icon: "/aws-icons/Arch_Amazon-Elastic-Kubernetes-Service_48.svg", number: "06", tools: [
    { src: "/aws-icons/Arch_Amazon-Elastic-Kubernetes-Service_48.svg", name: "Amazon EKS" },
    { src: "/aws-icons/Arch_AWS-CodePipeline_48.svg", name: "AWS CodePipeline" },
    { src: "/aws-icons/Arch_Amazon-Elastic-Container-Registry_48.svg", name: "Amazon ECR" }
  ] }
];

export const HOME = {
  en: HOME_EN,
  pt: HOME_PT,
  fr: HOME_FR,
  es: HOME_ES
};
