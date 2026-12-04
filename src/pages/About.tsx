import { Layout } from "@/components/Layout";
import { useLanguage } from "@/components/LanguageProvider";
import { Linkedin, Github, Mail, Youtube } from "lucide-react";

const contactLinks = [
  {
    name: "LinkedIn",
    key: "linkedin" as const,
    href: "https://www.linkedin.com/in/alex-c-insel-9674b0288/",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    key: "github" as const,
    href: "https://github.com/inzelsec",
    icon: Github,
  },
  {
    name: "Medium",
    key: "medium" as const,
    href: "https://medium.com/@inzelsec",
    icon: () => (
      <span className="text-lg font-bold">M</span>
    ),
  },
  {
    name: "TryHackMe",
    key: "tryhackme" as const,
    href: "https://tryhackme.com/p/InzelSec",
    icon: () => (
      <span className="text-sm font-bold">THM</span>
    ),
  },
  {
    name: "YouTube",
    key: "youtube" as const,
    href: "https://www.youtube.com/@InzelSec",
    icon: Youtube,
  },
  {
    name: "Email",
    key: "email" as const,
    href: "mailto:inzelsec@gmail.com",
    icon: Mail,
  },
];

const experience = [
  {
    role: "Offensive Security Intern",
    rolePt: "Estagiário de Segurança Ofensiva",
    org: "Samsung — SiDi",
    location: "Campinas/SP",
    period: "Apr 2026 – Present",
    periodPt: "Abr 2026 – Presente",
    bullets: [
      "Security assessments of Samsung Android applications deployed globally — static and dynamic analysis, source code review, and vulnerability identification and validation.",
      "Penetration testing of Samsung web applications, assessing security weaknesses and potential exploitation paths.",
      "Structured technical security reports in English for international development teams, including South Korea.",
      "Self-directed research on Single Sign-On (SSO): OAuth 2.0, OpenID Connect, and PKCE enforcement.",
    ],
    bulletsPt: [
      "Avaliações de segurança de aplicativos Android da Samsung usados globalmente — análise estática e dinâmica, revisão de código-fonte e identificação e validação de vulnerabilidades.",
      "Testes de penetração em aplicações web da Samsung, avaliando fraquezas de segurança e possíveis caminhos de exploração.",
      "Elaboração de relatórios técnicos de segurança em inglês para times de desenvolvimento internacionais, incluindo a Coreia do Sul.",
      "Pesquisa autodirigida em Single Sign-On (SSO): OAuth 2.0, OpenID Connect e aplicação de PKCE.",
    ],
  },
  {
    role: "Reserve Officer Candidate — NPOR",
    rolePt: "Aspirante a Oficial da Reserva — NPOR",
    org: "Brazilian Army",
    orgPt: "Exército Brasileiro",
    location: "Campinas/SP",
    period: "Feb 2022 – Dec 2022",
    periodPt: "Fev 2022 – Dez 2022",
    bullets: [
      "Development of resilience, ethics, discipline, and interpersonal skills in a highly demanding physical and mental environment.",
    ],
    bulletsPt: [
      "Desenvolvimento de resiliência, ética, disciplina e habilidades interpessoais em um ambiente físico e mental altamente exigente.",
    ],
  },
];

const languages = [
  { name: "English", namePt: "Inglês", level: "Advanced (C1)", levelPt: "Avançado (C1)" },
  { name: "German", namePt: "Alemão", level: "Intermediate (B1)", levelPt: "Intermediário (B1)" },
  { name: "Spanish", namePt: "Espanhol", level: "Basic–Intermediate (A2/B1)", levelPt: "Básico–Intermediário (A2/B1)" },
  { name: "Portuguese", namePt: "Português", level: "Native", levelPt: "Nativo" },
];

const certifications = [
  {
    provider: "TCM Security",
    certs: ["PMPA — Practical Mobile Pentest Associate (Aug 2026)"],
  },
  {
    provider: "INE Security",
    certs: ["eJPT — Junior Penetration Tester (Oct 2025)"],
  },
  {
    provider: "Hack The Box",
    certs: ["Web Penetration Tester Path", "Penetration Tester Path (in progress)"],
  },
  {
    provider: "Red Hat",
    certs: ["Fundamentals of Containers, Kubernetes and OpenShift (Oct 2025)"],
  },
  {
    provider: "TryHackMe",
    certs: ["Jr Penetration Tester Path (Jan 2025)"],
  },
  {
    provider: "Google — Google Cybersecurity Professional Certificate",
    certs: [
      "Foundations of Cybersecurity",
      "Play It Safe: Manage Security Risks",
      "Connect and Protect: Networks and Network Security",
      "Tools of the Trade: Linux and SQL",
      "Assets, Threats, and Vulnerabilities",
      "Sound the Alarm: Detection and Response",
      "Automate Cybersecurity Tasks with Python",
      "Put It to Work: Prepare for Cybersecurity Jobs",
    ],
  },
  {
    provider: "IBM",
    certs: [
      "Cybersecurity Compliance Framework & System Administration",
      "Cybersecurity Roles, Processes & Operating System",
      "Introduction to Agile Development and Scrum",
      "Introduction to Cloud Computing",
      "Introduction to Cybersecurity Tools & Cyber Attacks",
      "Introduction to DevOps",
    ],
  },
];

const About = () => {
  const { t, language } = useLanguage();

  return (
    <Layout>
      <div className="container-custom py-16">
        <div className="animate-fade-in">
          {/* Page Header */}
          <h1 className="mb-12 text-4xl font-bold text-foreground">{t.about.title}</h1>

          {/* Biography Section */}
          <section className="mb-16">
            <h2 className="mb-6 text-2xl font-semibold text-foreground">{t.about.biography}</h2>
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="prose prose-neutral dark:prose-invert max-w-none">
                <p className="text-base leading-relaxed text-card-foreground">
                  {t.about.biographyTextBefore}
                  <strong>{t.about.biographyName}</strong>
                  {t.about.biographyTextAfter}
                </p>
              </div>
            </div>
          </section>

          {/* Experience Section */}
          <section className="mb-16">
            <h2 className="mb-6 text-2xl font-semibold text-foreground">{t.about.experience}</h2>
            <div className="space-y-4">
              {experience.map((job) => (
                <div
                  key={job.role}
                  className="rounded-lg border border-border bg-card p-6 shadow-sm"
                >
                  <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-card-foreground">
                        {language === "pt" ? job.rolePt : job.role}
                      </h3>
                      <p className="text-sm font-medium text-primary">
                        {language === "pt" && job.orgPt ? job.orgPt : job.org}
                        <span className="text-muted-foreground"> · {job.location}</span>
                      </p>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {language === "pt" ? job.periodPt : job.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {(language === "pt" ? job.bulletsPt : job.bullets).map((b, i) => (
                      <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Languages Section */}
          <section className="mb-16">
            <h2 className="mb-6 text-2xl font-semibold text-foreground">{t.about.languages}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-lg border border-border bg-card p-4 shadow-sm"
                >
                  <p className="font-medium text-card-foreground">
                    {language === "pt" ? lang.namePt : lang.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {language === "pt" ? lang.levelPt : lang.level}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications Section */}
          <section className="mb-16">
            <h2 className="mb-6 text-2xl font-semibold text-foreground">{t.about.certifications}</h2>
            <div className="space-y-8">
              {certifications.map((cert) => (
                <div key={cert.provider}>
                  <h3 className="mb-3 text-lg font-semibold text-primary">{cert.provider}</h3>
                  <ul className="space-y-2 pl-4">
                    {cert.certs.map((item) => (
                      <li key={item} className="text-base text-card-foreground">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section>
            <h2 className="mb-6 text-2xl font-semibold text-foreground">{t.about.contact}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {contactLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-secondary"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">{link.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {t.about.contactDescriptions[link.key]}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default About;
