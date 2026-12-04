export type Language = "en" | "pt";

type TranslationSchema = {
  nav: {
    home: string;
    about: string;
    articles: string;
    search: string;
  };
  home: {
    subtitle: string;
    description: string;
    articles: string;
  };
  about: {
    title: string;
    subtitle: string;
    biography: string;
    biographyName: string;
    biographyTextBefore: string;
    biographyTextAfter: string;
    experience: string;
    contact: string;
    languages: string;
    certifications: string;
    contactDescriptions: {
      linkedin: string;
      github: string;
      medium: string;
      tryhackme: string;
      youtube: string;
      email: string;
    };
  };
  articles: {
    title: string;
    subtitle: string;
    readMore: string;
  };
  search: {
    title: string;
    subtitle: string;
    placeholder: string;
    startTyping: string;
    noResults: string;
    foundResults: string;
    foundResultsPlural: string;
  };
  footer: {
    rights: string;
  };
};

export const translations: Record<Language, TranslationSchema> = {
  en: {
    // Navigation
    nav: {
      home: "Home",
      about: "About",
      articles: "Posts",
      search: "Search",
    },
    // Home page
    home: {
      subtitle: "Offensive Security & Pentest",
      description:
        "Technical portfolio in cybersecurity with tools, write-ups, posts, and professional journey.",
      articles: "Posts",
    },
    // About page
    about: {
      title: "About",
      subtitle: "",
      biography: "Biography",
      biographyName: "Alex Insel",
      biographyTextBefore: "I'm ",
      biographyTextAfter: ", a Brazilian Software Engineering student (graduating December 2026) focused on offensive security, currently an Offensive Security Intern at Samsung/SiDi — where I perform white-box security assessments of Android applications and penetration testing of web applications. I'm also a former Reserve Officer (Aspirante R/2) in the Brazilian Army. Outside professional work, I build security tools, solve CTF challenges, and publish technical write-ups. This site brings together my work in offensive security and penetration testing as the primary focus, alongside software development — tools I've built, research I've conducted, and write-ups documenting my learning process.",
      experience: "Professional Experience",
      contact: "Contact",
      languages: "Languages",
      certifications: "Certifications & Courses",
      contactDescriptions: {
        linkedin: "Connect professionally",
        github: "Explore my repositories",
        medium: "Read my posts",
        tryhackme: "View my CTF progress",
        youtube: "Watch my content",
        email: "Get in touch",
      },
    },
    // Articles page
    articles: {
      title: "Posts",
      subtitle: "Write-ups, tutorials, and notes from my security research",
      readMore: "Read more",
    },
    // Search page
    search: {
      title: "Search",
      subtitle: "Find posts by title, content, or tags",
      placeholder: "Search posts...",
      startTyping: "Start typing to search through posts",
      noResults: 'No posts found for "{query}"',
      foundResults: "Found {count} result",
      foundResultsPlural: "Found {count} results",
    },
    // Footer
    footer: {
      rights: "All rights reserved.",
    },
  },
  pt: {
    // Navigation
    nav: {
      home: "Início",
      about: "Sobre",
      articles: "Posts",
      search: "Buscar",
    },
    // Home page
    home: {
      subtitle: "Segurança Ofensiva & Pentest",
      description:
        "Portfólio técnico em cibersegurança com ferramentas, write-ups, posts e trajetória profissional.",
      articles: "Posts",
    },
    // About page
    about: {
      title: "Sobre",
      subtitle: "",
      biography: "Biografia",
      biographyName: "Alex Chaves Insel",
      biographyTextBefore: "Sou ",
      biographyTextAfter: ", estudante brasileiro de Engenharia de Software (formando em dezembro de 2026) focado em segurança ofensiva, atualmente Estagiário de Segurança Ofensiva na Samsung/SiDi — onde realizo avaliações de segurança white-box de aplicativos Android e testes de penetração de aplicações web. Também sou Aspirante a Oficial da Reserva (R/2) do Exército Brasileiro. Fora do trabalho, desenvolvo ferramentas de segurança, resolvo desafios CTF e publico write-ups técnicos. Este site reúne meu trabalho em segurança ofensiva e testes de penetração como foco principal, junto com desenvolvimento de software — ferramentas que construí, pesquisas que realizei e write-ups documentando meu processo de aprendizado.",
      experience: "Experiência Profissional",
      contact: "Contato",
      languages: "Idiomas",
      certifications: "Certificações & Cursos",
      contactDescriptions: {
        linkedin: "Conecte-se profissionalmente",
        github: "Explore meus repositórios",
        medium: "Leia meus posts",
        tryhackme: "Veja meu progresso em CTFs",
        youtube: "Assista meu conteúdo",
        email: "Entre em contato",
      },
    },
    // Articles page
    articles: {
      title: "Posts",
      subtitle: "Write-ups, tutoriais e notas da minha pesquisa em segurança",
      readMore: "Leia mais",
    },
    // Search page
    search: {
      title: "Buscar",
      subtitle: "Encontre posts por título, conteúdo ou tags",
      placeholder: "Buscar posts...",
      startTyping: "Comece a digitar para buscar posts",
      noResults: 'Nenhum post encontrado para "{query}"',
      foundResults: "Encontrado {count} resultado",
      foundResultsPlural: "Encontrados {count} resultados",
    },
    // Footer
    footer: {
      rights: "Todos os direitos reservados.",
    },
  },
};

export type Translations = TranslationSchema;
