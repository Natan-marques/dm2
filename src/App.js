import { useState, useEffect, useRef } from "react";

// ─── DATA ──────────────────────────────────────────────────────────────────────

const sections = [
  {
    id: "abertura",
    emoji: "🏥",
    number: "01",
    title: "Bem-vindo à DM2",
    subtitle: "Propósito da Clínica",
    color: "#006B6B",
    content: [
      {
        heading: "Nossa Missão",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. A Doutor DM2 nasceu com um propósito claro: transformar a vida de pessoas com diabetes tipo 2 e pré-diabetes através de um método inteligente, humanizado e orientado para resultados reais. Aqui, mais do que controlar a doença, buscamos a remissão.",
      },
      {
        heading: "Por que Existimos",
        text: "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Acreditamos que cada paciente merece cuidado integral, personalizado e contínuo. Nossa clínica é a única no Brasil com foco exclusivo no diabético tipo 2, com protocolo próprio e equipe multidisciplinar.",
      },
      {
        heading: "Nossos Valores",
        text: "Cuidado humanizado, inovação científica, compromisso com resultados e respeito à individualidade de cada paciente. Estes são os pilares que guiam cada decisão da nossa equipe todos os dias.",
      },
    ],
  },
  {
    id: "doenca",
    emoji: "🔬",
    number: "02",
    title: "Entendendo a Doença",
    subtitle: "Diabetes Tipo 2",
    color: "#1A6B3C",
    content: [
      {
        heading: "O que é Diabetes Tipo 2",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. O diabetes tipo 2 é uma doença metabólica crônica caracterizada pela resistência à insulina e pela produção insuficiente desse hormônio pelo pâncreas, resultando em níveis elevados de glicose no sangue.",
      },
      {
        heading: "Impacto no Organismo",
        text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. A doença afeta múltiplos sistemas do organismo: cardiovascular, renal, neurológico e ocular. Sem tratamento adequado, pode levar a complicações graves como neuropatia, retinopatia e nefropatia diabética.",
      },
      {
        heading: "Possibilidade de Remissão",
        text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum. Contrário ao que muitos acreditam, a diabetes tipo 2 pode entrar em remissão com intervenções corretas. Nosso protocolo científico é baseado nas pesquisas mais recentes e já demonstrou resultados concretos em centenas de pacientes.",
      },
    ],
  },
  {
    id: "papel-clinica",
    emoji: "⚕️",
    number: "03",
    title: "Papel da Clínica",
    subtitle: "Como Atuamos no Controle",
    color: "#8B1A1A",
    content: [
      {
        heading: "Protocolo Exclusivo",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. O protocolo DM2 é uma abordagem integral e metabólica desenvolvida pela nossa equipe científica. Ele combina alimentação estratégica, suplementação exclusiva, procedimentos clínicos e acompanhamento semanal para potencializar resultados.",
      },
      {
        heading: "Abordagem Integral",
        text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Nossa abordagem vai além da glicemia: tratamos o metabolismo como um todo, contemplando esteatose hepática, colesterol, hipertensão e outros aspectos da saúde metabólica.",
      },
      {
        heading: "Acompanhamento Semanal",
        text: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit. Durante as 12 semanas de tratamento, o paciente é acompanhado semanalmente pela nossa equipe dedicada, garantindo ajustes constantes e suporte emocional durante toda a jornada.",
      },
    ],
  },
  {
    id: "equipe",
    emoji: "👥",
    number: "04",
    title: "Nossa Equipe",
    subtitle: "Papel de Cada Profissional",
    color: "#1A3A6B",
    professionals: [
      {
        role: "Médico",
        icon: "🩺",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Responsável pela avaliação clínica, diagnóstico, prescrição do protocolo de tratamento e ajuste de medicações. Coordena o plano terapêutico individualizado de cada paciente.",
      },
      {
        role: "Nutricionista",
        icon: "🥗",
        description:
          "Ut enim ad minim veniam, quis nostrud exercitation. Elabora o plano alimentar estratégico alinhado ao protocolo DM2, orienta sobre reeducação alimentar e monitora a resposta metabólica do paciente ao longo do tratamento.",
      },
      {
        role: "Enfermeiro",
        icon: "💉",
        description:
          "Duis aute irure dolor in reprehenderit in voluptate velit. Realiza os procedimentos clínicos semanais, monitora sinais vitais, glicemia e demais parâmetros, além de oferecer suporte direto ao paciente durante as visitas.",
      },
      {
        role: "Psicólogo",
        icon: "🧠",
        description:
          "Excepteur sint occaecat cupidatat non proident. Apoia o paciente no aspecto emocional da convivência com a doença, trabalhando mudanças comportamentais, adesão ao tratamento e qualidade de vida mental.",
      },
      {
        role: "Educador Físico",
        icon: "🏃",
        description:
          "Sunt in culpa qui officia deserunt mollit anim id est laborum. Prescreve atividades físicas adaptadas ao perfil de cada paciente, considerando suas limitações e objetivos, como parte essencial do protocolo metabólico.",
      },
      {
        role: "Recepcionista",
        icon: "📋",
        description:
          "Sed ut perspiciatis unde omnis iste natus error. É o primeiro contato do paciente com a clínica. Responsável pelo agendamento, acolhimento e organização administrativa, garantindo uma experiência humanizada desde o início.",
      },
    ],
  },
  {
    id: "fluxo",
    emoji: "🔄",
    number: "05",
    title: "Fluxo de Atendimento",
    subtitle: "Jornada do Paciente",
    color: "#5B2D8E",
    steps: [
      { number: "1", label: "Primeiro Contato", desc: "Agendamento via site, telefone ou indicação", icon: "📞" },
      { number: "2", label: "Consulta Inicial", desc: "Anamnese completa e definição do plano de ação", icon: "📝" },
      { number: "3", label: "Exames Laboratoriais", desc: "Coleta de marcadores metabólicos de base", icon: "🧪" },
      { number: "4", label: "Início do Protocolo", desc: "Alimentação, suplementação e procedimentos", icon: "🚀" },
      { number: "5", label: "Acompanhamento Semanal", desc: "12 semanas de suporte e ajustes contínuos", icon: "📅" },
      { number: "6", label: "Exames Finais", desc: "Avaliação dos resultados e nova fase", icon: "🏆" },
    ],
  },
  {
    id: "qualidade",
    emoji: "✅",
    number: "06",
    title: "Qualidade e Segurança",
    subtitle: "Nossos Padrões",
    color: "#6B4A00",
    content: [
      {
        heading: "Protocolos Clínicos",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. Todos os nossos procedimentos seguem diretrizes clínicas rigorosas, baseadas em evidências científicas atualizadas. Cada profissional da equipe é treinado e certificado nos protocolos DM2.",
      },
      {
        heading: "Segurança do Paciente",
        text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo. A segurança do paciente é nossa prioridade máxima. Monitoramos constantemente indicadores de qualidade, incidents reports e satisfação do paciente para garantir a excelência no atendimento.",
      },
      {
        heading: "Melhoria Contínua",
        text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat. Realizamos reuniões periódicas de equipe para revisão de casos, atualização de protocolos e troca de boas práticas. Nosso compromisso com a melhoria contínua é o que nos diferencia.",
      },
    ],
  },
  {
    id: "metas",
    emoji: "🎯",
    number: "07",
    title: "Metas e Visão",
    subtitle: "Para Nossa Equipe",
    color: "#006B6B",
    content: [
      {
        heading: "Nossa Visão de Futuro",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Queremos ser reconhecidos como a principal referência nacional no tratamento de diabetes tipo 2, expandindo nossas unidades e impactando a vida de milhares de brasileiros que convivem com essa condição.",
      },
      {
        heading: "Metas da Equipe",
        text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem. Buscamos excelência em cada atendimento, com metas claras de satisfação do paciente, taxa de remissão e adesão ao protocolo. Cada profissional tem papel fundamental no atingimento desses objetivos.",
      },
      {
        heading: "Crescimento Juntos",
        text: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit. Acreditamos no desenvolvimento contínuo de cada membro da equipe. Investimos em treinamentos, capacitações e criamos um ambiente de trabalho que valoriza o ser humano tanto quanto os resultados.",
      },
    ],
  },
];

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function ProgressBar({ current, total }) {
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0,
      height: "3px", background: "rgba(255,255,255,0.1)", zIndex: 100,
    }}>
      <div style={{
        height: "100%",
        background: "linear-gradient(90deg, #00D4D4, #00FF9D)",
        width: `${((current + 1) / total) * 100}%`,
        transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)",
        borderRadius: "0 2px 2px 0",
        boxShadow: "0 0 10px #00D4D4",
      }} />
    </div>
  );
}

function NavDots({ current, total, onNavigate }) {
  return (
    <div style={{
      position: "fixed", right: "16px", top: "50%",
      transform: "translateY(-50%)", display: "flex",
      flexDirection: "column", gap: "8px", zIndex: 50,
    }}>
      {Array.from({ length: total }).map((_, i) => (
        <button key={i} onClick={() => onNavigate(i)} style={{
          width: i === current ? "8px" : "6px",
          height: i === current ? "24px" : "6px",
          borderRadius: "4px",
          background: i === current ? "#00D4D4" : "rgba(255,255,255,0.25)",
          border: "none", cursor: "pointer", padding: 0,
          transition: "all 0.3s ease",
          boxShadow: i === current ? "0 0 8px #00D4D4" : "none",
        }} aria-label={`Ir para seção ${i + 1}`} />
      ))}
    </div>
  );
}

function SectionHeader({ section }) {
  return (
    <div style={{ marginBottom: "32px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
        <span style={{
          fontFamily: "'Courier New', monospace", fontSize: "11px",
          color: "rgba(255,255,255,0.3)", letterSpacing: "2px",
        }}>
          {section.number} / 07
        </span>
        <div style={{ height: "1px", flex: 1, background: "rgba(255,255,255,0.08)" }} />
        <span style={{ fontSize: "20px" }}>{section.emoji}</span>
      </div>
      <p style={{
        fontSize: "11px", letterSpacing: "3px", color: "#00D4D4",
        textTransform: "uppercase", marginBottom: "8px",
        fontFamily: "'Courier New', monospace",
      }}>
        {section.subtitle}
      </p>
      <h2 style={{
        fontSize: "clamp(26px, 5vw, 38px)", fontWeight: "800",
        color: "#ffffff", lineHeight: 1.2,
        fontFamily: "Georgia, serif", letterSpacing: "-0.02em",
      }}>
        {section.title}
      </h2>
    </div>
  );
}

function ContentSection({ section }) {
  return (
    <div>
      <SectionHeader section={section} />
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {section.content.map((block, i) => (
          <div key={i} style={{
            padding: "20px", borderRadius: "12px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderLeft: `3px solid ${section.color}`,
          }}>
            <h3 style={{
              fontSize: "13px", fontWeight: "700", color: "#00D4D4",
              marginBottom: "8px", letterSpacing: "0.5px",
              fontFamily: "'Courier New', monospace",
            }}>
              {block.heading}
            </h3>
            <p style={{
              fontSize: "15px", color: "rgba(255,255,255,0.65)",
              lineHeight: 1.8, fontFamily: "Georgia, serif",
            }}>
              {block.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TeamSection({ section }) {
  return (
    <div>
      <SectionHeader section={section} />
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
        gap: "16px",
      }}>
        {section.professionals.map((pro, i) => (
          <div key={i} style={{
            padding: "20px", borderRadius: "12px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.07)",
            transition: "all 0.2s ease", cursor: "default",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "rgba(0,180,180,0.08)";
              e.currentTarget.style.borderColor = "rgba(0,180,180,0.3)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
              <div style={{
                width: "40px", height: "40px", borderRadius: "10px",
                background: `linear-gradient(135deg, ${section.color}50, ${section.color}20)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "20px", border: `1px solid ${section.color}40`,
              }}>
                {pro.icon}
              </div>
              <span style={{ fontSize: "14px", fontWeight: "700", color: "#ffffff", fontFamily: "Georgia, serif" }}>
                {pro.role}
              </span>
            </div>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.7, fontFamily: "Georgia, serif" }}>
              {pro.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FlowSection({ section }) {
  return (
    <div>
      <SectionHeader section={section} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {section.steps.map((step, i) => (
          <div key={i} style={{ display: "flex", gap: "16px", position: "relative" }}>
            {i < section.steps.length - 1 && (
              <div style={{
                position: "absolute", left: "19px", top: "48px", bottom: "-8px",
                width: "2px",
                background: `linear-gradient(180deg, ${section.color}80, transparent)`,
              }} />
            )}
            <div style={{
              width: "40px", height: "40px", borderRadius: "50%",
              background: `linear-gradient(135deg, ${section.color}, ${section.color}88)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "18px", flexShrink: 0, marginTop: "4px", zIndex: 1,
              boxShadow: `0 4px 16px ${section.color}50`,
            }}>
              {step.icon}
            </div>
            <div style={{ paddingBottom: "28px", flex: 1 }}>
              <span style={{
                fontSize: "10px", fontFamily: "'Courier New', monospace",
                color: "#00D4D4", letterSpacing: "1px", display: "block", marginBottom: "4px",
              }}>
                ETAPA {step.number}
              </span>
              <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#fff", marginBottom: "4px", fontFamily: "Georgia, serif" }}>
                {step.label}
              </h3>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", fontFamily: "Georgia, serif", lineHeight: 1.6 }}>
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WelcomeScreen({ onStart }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #020D1A 0%, #041428 40%, #061830 100%)",
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: "32px 24px",
      textAlign: "center", position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: "400px", height: "400px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,180,180,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{
        width: "80px", height: "80px", borderRadius: "20px",
        background: "linear-gradient(135deg, #006B6B, #00A8A8)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "36px", marginBottom: "32px",
        boxShadow: "0 0 40px rgba(0,180,180,0.4)",
      }}>
        ⚕️
      </div>

      <div style={{
        fontSize: "11px", letterSpacing: "4px", color: "#00D4D4",
        textTransform: "uppercase", marginBottom: "16px",
        fontFamily: "'Courier New', monospace",
      }}>
        Clínica Doutor DM2
      </div>

      <h1 style={{
        fontSize: "clamp(28px, 6vw, 48px)", fontWeight: "800",
        color: "#ffffff", marginBottom: "16px", lineHeight: 1.15,
        fontFamily: "Georgia, serif", letterSpacing: "-0.02em",
      }}>
        Bem-vindo à<br />
        <span style={{ color: "#00D4D4" }}>nossa equipe</span>
      </h1>

      <p style={{
        fontSize: "16px", color: "rgba(255,255,255,0.55)",
        maxWidth: "360px", lineHeight: 1.7, marginBottom: "48px",
        fontFamily: "Georgia, serif",
      }}>
        Este guia foi preparado especialmente para você. Conheça nossa história, missão e como juntos vamos transformar vidas.
      </p>

      <div style={{
        display: "flex", flexDirection: "column", gap: "8px",
        marginBottom: "48px", width: "100%", maxWidth: "300px",
      }}>
        {sections.map((s, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: "12px",
            padding: "8px 12px", borderRadius: "8px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            <span style={{ fontSize: "16px" }}>{s.emoji}</span>
            <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", fontFamily: "Georgia, serif" }}>
              <span style={{ color: "#00D4D4", fontFamily: "'Courier New', monospace", fontSize: "11px" }}>{s.number}</span>
              {"  "}{s.subtitle}
            </span>
          </div>
        ))}
      </div>

      <button onClick={onStart} style={{
        padding: "16px 48px",
        background: "linear-gradient(135deg, #006B6B, #00A8A8)",
        color: "#fff", border: "none", borderRadius: "50px",
        fontSize: "16px", fontWeight: "700", cursor: "pointer",
        letterSpacing: "0.5px",
        boxShadow: "0 8px 32px rgba(0,180,180,0.35)",
        fontFamily: "Georgia, serif", transition: "all 0.2s ease",
      }}
        onMouseEnter={e => { e.target.style.transform = "scale(1.04)"; e.target.style.boxShadow = "0 12px 40px rgba(0,180,180,0.5)"; }}
        onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "0 8px 32px rgba(0,180,180,0.35)"; }}
      >
        Começar Onboarding →
      </button>
    </div>
  );
}

function CompletionScreen({ onRestart }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #020D1A 0%, #041428 100%)",
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: "32px 24px",
      textAlign: "center", position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "500px", height: "500px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,255,150,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ fontSize: "72px", marginBottom: "24px", filter: "drop-shadow(0 0 20px rgba(0,255,150,0.5))" }}>
        🏆
      </div>

      <div style={{
        fontSize: "11px", letterSpacing: "4px", color: "#00FF9D",
        textTransform: "uppercase", marginBottom: "16px",
        fontFamily: "'Courier New', monospace",
      }}>
        Parabéns!
      </div>

      <h2 style={{
        fontSize: "clamp(28px, 6vw, 44px)", fontWeight: "800",
        color: "#ffffff", marginBottom: "16px",
        fontFamily: "Georgia, serif", letterSpacing: "-0.02em", lineHeight: 1.2,
      }}>
        Onboarding<br />
        <span style={{ color: "#00FF9D" }}>Concluído</span>
      </h2>

      <p style={{
        fontSize: "16px", color: "rgba(255,255,255,0.55)",
        maxWidth: "380px", lineHeight: 1.8, marginBottom: "48px",
        fontFamily: "Georgia, serif",
      }}>
        Você concluiu o processo de onboarding da Clínica Doutor DM2. Estamos felizes em tê-lo como parte da nossa missão de transformar vidas.
      </p>

      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "12px", width: "100%", maxWidth: "360px", marginBottom: "40px",
      }}>
        {[
          { icon: "💙", label: "Cuidado Humanizado" },
          { icon: "🔬", label: "Inovação Científica" },
          { icon: "🎯", label: "Foco em Resultados" },
          { icon: "🤝", label: "Trabalho em Equipe" },
        ].map((item, i) => (
          <div key={i} style={{
            padding: "12px", borderRadius: "10px",
            background: "rgba(0,255,150,0.05)",
            border: "1px solid rgba(0,255,150,0.15)",
            fontSize: "13px", color: "rgba(255,255,255,0.65)",
            fontFamily: "Georgia, serif",
            display: "flex", alignItems: "center", gap: "8px",
          }}>
            <span>{item.icon}</span><span>{item.label}</span>
          </div>
        ))}
      </div>

      <button onClick={onRestart} style={{
        padding: "14px 36px", background: "transparent",
        color: "#00D4D4", border: "1px solid rgba(0,212,212,0.4)",
        borderRadius: "50px", fontSize: "14px", cursor: "pointer",
        fontFamily: "Georgia, serif", transition: "all 0.2s ease",
      }}
        onMouseEnter={e => { e.target.style.background = "rgba(0,212,212,0.1)"; }}
        onMouseLeave={e => { e.target.style.background = "transparent"; }}
      >
        ↩ Rever o Onboarding
      </button>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("welcome"); // welcome | main | complete
  const [currentSection, setCurrentSection] = useState(0);
  const containerRef = useRef(null);

  const goTo = (index) => {
    if (index >= 0 && index < sections.length) {
      setCurrentSection(index);
      if (containerRef.current) containerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    } else if (index >= sections.length) {
      setScreen("complete");
    }
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (screen !== "main") return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") goTo(currentSection + 1);
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") goTo(currentSection - 1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [screen, currentSection]);

  if (screen === "welcome") return <WelcomeScreen onStart={() => setScreen("main")} />;
  if (screen === "complete") return <CompletionScreen onRestart={() => { setScreen("main"); setCurrentSection(0); }} />;

  const section = sections[currentSection];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #020D1A 0%, #041428 50%, #061830 100%)",
      fontFamily: "Georgia, serif", position: "relative",
    }}>
      <ProgressBar current={currentSection} total={sections.length} />
      <NavDots current={currentSection} total={sections.length} onNavigate={goTo} />

      <div ref={containerRef} style={{
        maxWidth: "720px", margin: "0 auto",
        padding: "clamp(24px, 5vw, 48px) clamp(20px, 5vw, 48px)",
        paddingBottom: "120px",
      }}>
        {section.content && <ContentSection section={section} />}
        {section.professionals && <TeamSection section={section} />}
        {section.steps && <FlowSection section={section} />}
      </div>

      {/* Bottom Navigation */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: "720px",
        padding: "16px 24px",
        background: "linear-gradient(180deg, transparent, rgba(2,13,26,0.97) 30%)",
        backdropFilter: "blur(12px)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <button
          onClick={() => currentSection === 0 ? setScreen("welcome") : goTo(currentSection - 1)}
          style={{
            padding: "12px 24px",
            background: "rgba(255,255,255,0.05)",
            color: "rgba(255,255,255,0.5)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "50px", fontSize: "14px", cursor: "pointer",
            fontFamily: "Georgia, serif", transition: "all 0.2s ease",
          }}
          onMouseEnter={e => { e.target.style.background = "rgba(255,255,255,0.1)"; e.target.style.color = "#fff"; }}
          onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,0.05)"; e.target.style.color = "rgba(255,255,255,0.5)"; }}
        >
          ← Anterior
        </button>

        <span style={{
          fontSize: "12px", color: "rgba(255,255,255,0.3)",
          fontFamily: "'Courier New', monospace",
        }}>
          {currentSection + 1} / {sections.length}
        </span>

        <button
          onClick={() => goTo(currentSection + 1)}
          style={{
            padding: "12px 24px",
            background: "linear-gradient(135deg, #006B6B, #00A8A8)",
            color: "#fff", border: "none", borderRadius: "50px",
            fontSize: "14px", fontWeight: "700", cursor: "pointer",
            fontFamily: "Georgia, serif",
            boxShadow: "0 4px 20px rgba(0,180,180,0.3)",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={e => { e.target.style.transform = "scale(1.04)"; }}
          onMouseLeave={e => { e.target.style.transform = "scale(1)"; }}
        >
          {currentSection === sections.length - 1 ? "Concluir 🎉" : "Próximo →"}
        </button>
      </div>
    </div>
  );
}
