import { Layout } from "@/components/Layout";
import { useLanguage } from "@/components/LanguageProvider";
import { ArrowRight, BookOpen, User } from "lucide-react";
import { Linkedin, Github, Mail, Youtube } from "lucide-react";

const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/alex-c-insel-9674b0288/", icon: Linkedin },
  { name: "GitHub", href: "https://github.com/inzelsec", icon: Github },
  { name: "Medium", href: "https://medium.com/@inzelsec", icon: () => (
    <span className="text-2xl font-bold">M</span>
  ) },
  { name: "YouTube", href: "https://youtube.com/@inzelsec", icon: Youtube },
  { name: "Email", href: "mailto:contact@inzelsec.com", icon: Mail },
];

const Home = () => {
  const { t } = useLanguage();

  const skills = ["pentest", "android", "web-app", "oauth / oidc", "ctf"];

  return (
    <Layout showFooterBorder={false}>
      <section className="relative flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center overflow-hidden py-12">
        {/* Subject-grounded backdrop: quiet grid + glow */}
        <div className="hero-backdrop" aria-hidden="true" />

        <div className="container-custom relative z-10 text-center">
          {/* Logo */}
          <div className="reveal mb-6 flex justify-center" style={{ animationDelay: "0ms" }}>
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="InzelSec Logo"
              className="h-24 w-24 rounded-xl opacity-90"
            />
          </div>

          {/* Wordmark */}
          <h1 className="reveal mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl" style={{ animationDelay: "90ms" }}>
            <span className="text-primary drop-shadow-[0_0_15px_hsl(var(--primary)/0.5)]">Inzel</span>
            <span className="text-foreground">Sec</span>
          </h1>

          {/* Subtitle */}
          <p className="reveal mb-4 text-lg font-medium text-primary sm:text-xl" style={{ animationDelay: "170ms" }}>
            {t.home.subtitle}
          </p>

          {/* Description */}
          <p className="reveal mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base" style={{ animationDelay: "240ms" }}>
            {t.home.description}
          </p>

          {/* Skill tokens (terminal vernacular) */}
          <div className="reveal mt-6 flex flex-wrap items-center justify-center gap-2" style={{ animationDelay: "320ms" }}>
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-border bg-card/60 px-2.5 py-1 font-mono text-xs text-muted-foreground"
              >
                <span className="text-accent">~$</span> {skill}
              </span>
            ))}
          </div>

          {/* CTA Cards */}
          <div className="reveal mt-10 grid gap-5 sm:grid-cols-2 sm:max-w-xl sm:mx-auto" style={{ animationDelay: "410ms" }}>
            <a
              href="/portfolio/#/about"
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 text-center shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex justify-center mb-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/50 text-foreground/70">
                  <User className="h-6 w-6" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground">{t.nav.about}</h3>
              <ArrowRight className="mx-auto mt-3 h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </a>

            <a
              href="/portfolio/#/articles"
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 text-center shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex justify-center mb-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <BookOpen className="h-6 w-6" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground">{t.home.articles}</h3>
              <ArrowRight className="mx-auto mt-3 h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </a>
          </div>

        </div>
      </section>
    </Layout>
  );
};

export default Home;
