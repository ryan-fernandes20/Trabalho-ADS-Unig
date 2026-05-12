import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Devs Soft & ODS — Desenvolvimento de Software" },
      { name: "description", content: "Pesquisa sobre desenvolvimento de software e sua conexão com a ODS 9 da ONU: Indústria, Inovação e Infraestrutura." },
    ],
  }),
});

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["Intro", "#intro"],
    ["Áreas", "#areas"],
    ["Stack", "#stack"],
    ["Mercado", "#mercado"],
    ["ODS 9", "#ods"],
    ["Devs", "#devs"],
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass py-3" : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        <a href="#intro" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-md border border-primary/60 flex items-center justify-center glow-neon animate-pulse-neon">
            <span className="font-display font-bold text-primary text-sm">D</span>
          </div>
          <span className="font-display font-bold text-base tracking-widest">
            DEVS<span className="text-neon">.</span>SOFT
          </span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm font-display tracking-wider uppercase">
          {links.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="relative text-muted-foreground hover:text-neon transition-colors duration-300 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#devs"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-md border border-primary/60 text-primary font-display text-xs tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300 glow-neon"
        >
          Conectar
        </a>
      </div>
    </nav>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-3 mb-6">
      <span className="h-px w-10 bg-primary" />
      <span className="font-display text-xs tracking-[0.4em] uppercase text-neon-soft">
        {children}
      </span>
    </div>
  );
}

function Card({
  icon,
  title,
  subtitle,
  children,
}: {
  icon: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative rounded-lg p-6 md:p-8 glass glass-hover h-full">
      <div className="text-3xl mb-4 inline-block grayscale-[0.2] group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="font-display text-xl md:text-2xl font-bold mb-2 text-neon-soft group-hover:text-neon transition-all">
        {title}
      </h3>
      {subtitle && (
        <p className="font-display text-xs tracking-wider uppercase text-muted-foreground mb-4">
          {subtitle}
        </p>
      )}
      <div className="text-foreground/80 leading-relaxed text-base font-body">
        {children}
      </div>
      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary group-hover:shadow-[0_0_10px_var(--neon)] transition-all" />
    </div>
  );
}

function Hero() {
  return (
    <section
      id="intro"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute inset-0 scanline opacity-40" />
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent animate-scan" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center w-full">
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full glass mb-8 animate-fade-up max-w-full">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" />
          <span className="font-display text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.3em] uppercase text-neon-soft truncate">
            Pesquisa // Desenvolvimento de Software
          </span>
        </div>

        <h1 className="font-display font-black text-[2rem] xs:text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[1] md:leading-[0.95] mb-8 animate-fade-up [animation-delay:120ms] break-words hyphens-auto">
          O QUE É <br />
          <span className="text-neon">DESENVOLVIMENTO</span>
          <br />
          <span className="gradient-text">DE SOFTWARE</span>
          <span className="text-neon">?</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed mb-4 animate-fade-up [animation-delay:240ms]">
          Uma das diversas áreas da{" "}
          <span className="text-neon-soft font-semibold">TI (Tecnologia da Informação)</span>, cuja
          função é criar softwares, programas, aplicações como APIs, apps e plataformas digitais.
        </p>
        <p className="max-w-2xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed mb-12 animate-fade-up [animation-delay:320ms]">
          O dev programa, analisa, testa e soluciona — atendendo às demandas de quem o contrata. A
          profissão se divide em três grandes caminhos com base na competência:{" "}
          <span className="text-neon-soft">Front-end</span>,{" "}
          <span className="text-neon-soft">Back-end</span> e{" "}
          <span className="text-neon-soft">Full Stack</span>.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-up [animation-delay:420ms]">
          <a
            href="#areas"
            className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-primary text-primary-foreground font-display text-sm tracking-widest uppercase font-bold glow-neon-strong hover:scale-105 transition-all duration-300"
          >
            Explorar Áreas
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a
            href="#stack"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md border border-primary/40 text-foreground font-display text-sm tracking-widest uppercase hover:border-primary hover:text-neon transition-all duration-300"
          >
            Ver Stack
          </a>
        </div>

        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-20 pt-10 border-t border-primary/20 animate-fade-up [animation-delay:520ms]">
          {[
            ["3", "Caminhos"],
            ["7+", "Stacks"],
            ["∞", "Possibilidades"],
          ].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="font-display font-bold text-3xl md:text-4xl text-neon mb-1">{n}</div>
              <div className="font-display text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Areas() {
  return (
    <section id="areas" className="relative py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <SectionLabel>Áreas de atuação</SectionLabel>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-6xl">
            CLIQUE E DESCUBRA <br />
            <span className="text-neon">CADA CAMINHO</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <Card icon="🎨" title="Front-end" subtitle="A camada visual e interativa">
            Responsável por toda a parte visual de uma aplicação — assim como este site que você
            está interagindo. Cuida de disposição, imagens, fontes, cores, textos, animações e da
            experiência que o usuário vê e sente.
          </Card>
          <Card icon="⚙️" title="Back-end" subtitle="A engrenagem por trás da aplicação">
            Responsável pelo processo escondido das aplicações. Cuida do armazenamento de dados em{" "}
            <em className="text-neon-soft not-italic">databases</em>, cadastros, agendamentos,
            cálculos, regras de negócio e toda a lógica que sustenta o sistema.
          </Card>
          <Card icon="🧩" title="Full-Stack" subtitle="O “faz-tudo” que une os dois mundos">
            Programa tanto o front quanto o back. Tem uma visão sólida e completa do projeto, com
            mais facilidade para integrar as partes. Em contrapartida, costuma levar mais tempo
            para entregar, pois assume mais responsabilidades.
          </Card>
        </div>
      </div>
    </section>
  );
}

function Stack() {
  const items = [
    {
      icon: "💻",
      title: "Tecnologias Front-end",
      subtitle: "HTML · CSS · JavaScript · React",
      list: [
        ["HTML", "organiza os elementos do site — textos, imagens, botões, seções."],
        ["CSS", "controla cores, fontes, animações, espaçamentos e responsividade."],
        ["JavaScript", "linguagem de programação que cria interatividade, validações, animações e funcionalidades dinâmicas."],
        ["React", "biblioteca que facilita interfaces modernas, reutilizáveis e aplicações web rápidas."],
      ],
    },
    {
      icon: "🛠️",
      title: "Tecnologias Back-end",
      subtitle: "Java · Spring Boot · Node.js · Python",
      list: [
        ["Java", "muito usada em sistemas empresariais e aplicações robustas."],
        ["Spring Boot", "framework Java que simplifica a criação de APIs e aplicações back-end modernas."],
        ["Node.js", "permite escrever back-end rápido usando JavaScript."],
        ["Python", "extremamente versátil — APIs, IA, análise de dados, automações."],
      ],
    },
    {
      icon: "🗄️",
      title: "Banco de Dados — SQL",
      subtitle: "Databases relacionais",
      list: [
        ["MySQL", "muito usado em aplicações web e empresas."],
        ["PostgreSQL", "avançado, com alto desempenho, segurança e confiabilidade."],
        ["Microsoft SQL Server", "ecossistema Microsoft, em corporações e empresas."],
        ["Oracle Database", "corporativo, para mercados, governos e enterprises."],
        ["SQLite", "leve, ideal para aplicações locais e mobile."],
      ],
    },
    {
      icon: "📦",
      title: "Banco de Dados — NoSQL",
      subtitle: "Databases não-relacionais",
      list: [
        ["MongoDB", "orientado a documentos, ótimo para apps modernos e escaláveis."],
        ["Redis", "banco em memória usado para cache e alta performance."],
        ["Firebase", "plataforma do Google com banco em tempo real para web e mobile."],
        ["Cassandra", "NoSQL distribuído, projetado para grandes volumes de dados."],
      ],
    },
    {
      icon: "🧰",
      title: "Infraestrutura & Ferramentas",
      subtitle: "Docker · Git · GitHub · AWS",
      list: [
        ["Docker", "executa aplicações em ambientes isolados e padronizados (containerização)."],
        ["Git", "controle de versão que registra alterações e facilita o trabalho em equipe."],
        ["GitHub", "plataforma para armazenar, compartilhar e versionar projetos."],
        ["AWS", "infraestrutura em nuvem para hospedagem e escalabilidade."],
      ],
    },
    {
      icon: "🚀",
      title: "Tecnologias Emergentes",
      subtitle: "IA · Cloud · Cibersegurança",
      list: [
        ["Inteligência Artificial", "automação, análise de dados e sistemas inteligentes."],
        ["Cloud Computing", "hospedagem e processamento de aplicações pela internet."],
        ["Cibersegurança", "proteção de sistemas, dados e aplicações digitais."],
      ],
    },
  ];

  return (
    <section id="stack" className="relative py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <SectionLabel>Stack</SectionLabel>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-6xl">
            TECNOLOGIAS QUE DÃO <br />
            <span className="text-neon">VIDA AOS SISTEMAS</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it) => (
            <Card key={it.title} icon={it.icon} title={it.title} subtitle={it.subtitle}>
              <ul className="space-y-2.5">
                {it.list.map(([k, v]) => (
                  <li key={k} className="flex gap-2">
                    <span className="text-primary mt-1.5 shrink-0">▸</span>
                    <span>
                      <span className="text-neon-soft font-semibold">{k}:</span> {v}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Mercado() {
  const items = [
    {
      icon: "💰",
      title: "Salários",
      subtitle: "Júnior, Pleno e Sênior",
      content: (
        <ul className="space-y-2">
          <li><span className="text-neon-soft font-semibold">Júnior:</span> R$ 2.500 – R$ 5.000</li>
          <li><span className="text-neon-soft font-semibold">Pleno:</span> R$ 5.000 – R$ 10.000</li>
          <li><span className="text-neon-soft font-semibold">Sênior:</span> a partir de R$ 10.000 (sem limite)</li>
        </ul>
      ),
    },
    {
      icon: "🌎",
      title: "Demanda Global",
      subtitle: "Profissão em alta no mundo todo",
      content: "Uma das áreas mais promissoras da tecnologia. Com o avanço progressivo do setor, há alta demanda de profissionais não só no Brasil, mas em todo o mundo.",
    },
    {
      icon: "🏠",
      title: "Trabalho Remoto",
      subtitle: "Conexão global, sem fronteiras",
      content: "Por ser uma profissão totalmente digital, devs se adaptam naturalmente ao modelo remoto, garantindo interconexão com empresas e times de outros países.",
    },
    {
      icon: "🤖",
      title: "Inteligência Artificial",
      subtitle: "Acelerando a produtividade",
      content: "Ferramentas de IA evoluem rapidamente e são cada vez mais usadas para acelerar o desenvolvimento de software, ampliando a produtividade dos profissionais.",
    },
    {
      icon: "🛡️",
      title: "Cibersegurança",
      subtitle: "Mercado em forte expansão",
      content: "À medida que os sistemas evoluem, as ameaças digitais também. Devs especializados em cibersegurança encontram um mercado promissor e em crescimento.",
    },
    {
      icon: "✨",
      title: "O Futuro",
      subtitle: "Muito ainda por vir",
      content: "O mercado tem muito ainda para oferecer — novas linguagens, plataformas, dispositivos e formas de criar software que ainda nem imaginamos.",
    },
  ];

  return (
    <section id="mercado" className="relative py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <SectionLabel>Mercado</SectionLabel>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-6xl">
            O QUE O MERCADO <br />
            <span className="text-neon">TEM A OFERECER</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it) => (
            <Card key={it.title} icon={it.icon} title={it.title} subtitle={it.subtitle}>
              {it.content}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function ODS() {
  const items = [
    {
      icon: "🏭",
      title: "Indústria",
      subtitle: "Software como motor da nova indústria",
      content: "O desenvolvimento de software automatiza linhas de produção, integra sistemas de gestão (ERP/MES), conecta sensores IoT e potencializa a Indústria 4.0 — tornando a manufatura mais eficiente, segura e sustentável.",
      tag: "Indústria 4.0",
    },
    {
      icon: "🏗️",
      title: "Infraestrutura",
      subtitle: "Bases digitais resilientes e acessíveis",
      content: "APIs, computação em nuvem e plataformas digitais formam uma nova infraestrutura essencial para a sociedade — viabilizando bancos digitais, telemedicina, transporte inteligente e governo eletrônico.",
      tag: "Infra confiável",
    },
    {
      icon: "💡",
      title: "Inovação",
      subtitle: "Tecnologia que transforma o mundo",
      content: "Desenvolvedores criam IA, blockchain, realidade aumentada e novas experiências digitais. Cada linha de código é uma oportunidade de inovar, gerar valor e contribuir com o desenvolvimento sustentável global.",
      tag: "Inovação contínua",
    },
  ];

  return (
    <section id="ods" className="relative py-20 md:py-32 px-4 sm:px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
      </div>
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16 max-w-4xl mx-auto">
          <SectionLabel>ODS 9 — ONU</SectionLabel>
          <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-5xl mb-6 break-words">
            COMO O DEV SE CONECTA COM <br />
            <span className="text-neon">INDÚSTRIA, INOVAÇÃO E INFRAESTRUTURA</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            O Objetivo de Desenvolvimento Sustentável 9 da ONU está diretamente ligado ao trabalho
            de quem cria software.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((it) => (
            <div key={it.title} className="relative">
              <Card icon={it.icon} title={it.title} subtitle={it.subtitle}>
                {it.content}
                <div className="mt-5 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/40 text-primary text-xs font-display tracking-wider uppercase">
                  <span className="w-1 h-1 rounded-full bg-primary" />
                  {it.tag}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Devs() {
  const devs = [
    {
      name: "Asafe Azevedo",
      img: "https://github.com/Asafe-Azevedo.png?size=200",
      initials: "AA",
      linkedin: "https://www.linkedin.com/in/asafe-azevedo-292806409/",
      github: "https://github.com/Asafe-Azevedo",
    },
    {
      name: "Alisson Vianna",
      img: "https://github.com/alissonviannaa.png?size=200",
      initials: "AV",
      linkedin: "https://www.linkedin.com/in/alisson-vianna-32a3aa40a",
      github: "https://github.com/alissonviannaa",
    },
    {
      name: "Viviane Santos",
      img: "https://github.com/deviviane.png?size=200",
      initials: "VS",
      linkedin: "https://www.linkedin.com/in/viviane-santos-tech/",
      github: "https://github.com/deviviane",
    },
    {
      name: "Ryan Fernandes",
      img: "https://github.com/ryan-fernandes20.png?size=200",
      initials: "RY",
      linkedin: "https://www.linkedin.com/in/ryan-fernandes-62ba68366/",
      github: "https://github.com/ryan-fernandes20",
    },
  ];

  return (
    <section id="devs" className="relative py-20 md:py-32 px-4 sm:px-6 border-t border-primary/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <SectionLabel>Quem fez</SectionLabel>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-6xl">
            OS DEVS POR TRÁS <br />
            <span className="text-neon">DESTA PESQUISA</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {devs.map((d) => (
            <div key={d.name} className="group relative rounded-lg p-6 glass glass-hover text-center">
              <div className="relative mx-auto w-28 h-28 mb-5">
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl group-hover:bg-primary/40 transition-all" />
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-primary/60 group-hover:border-primary group-hover:glow-neon transition-all">
                  {d.img ? (
                    <img src={d.img} alt={`Foto de ${d.name}`} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-secondary font-display font-bold text-2xl text-neon">
                      {d.initials}
                    </div>
                  )}
                </div>
              </div>
              <h3 className="font-display font-bold text-lg mb-4 text-neon-soft">{d.name}</h3>
              <div className="flex items-center justify-center gap-3">
                <a
                  href={d.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn de ${d.name}`}
                  className="w-9 h-9 rounded-md border border-primary/30 flex items-center justify-center text-muted-foreground hover:text-neon hover:border-primary hover:glow-neon transition-all"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                <a
                  href={d.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub de ${d.name}`}
                  className="w-9 h-9 rounded-md border border-primary/30 flex items-center justify-center text-muted-foreground hover:text-neon hover:border-primary hover:glow-neon transition-all"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-primary/20 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-display text-xs tracking-[0.3em] uppercase text-muted-foreground">
            DEVS.SOFT // ODS 9 — 2025
          </span>
        </div>
        <div className="font-display text-xs tracking-[0.2em] uppercase text-muted-foreground">
          Indústria · Inovação · Infraestrutura
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="relative min-h-screen text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <Areas />
      <Stack />
      <Mercado />
      <ODS />
      <Devs />
      <Footer />
    </main>
  );
}
