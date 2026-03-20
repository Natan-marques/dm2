import { useState, useEffect, useRef } from "react";

// ─── THEME ──────────────────────────────────────────────────────────────
const THEME = {
  primary: "#00a29a",
  secondary: "#1089a9",
  contrast1: "#ffffff",
  contrast2: "#1d71b8",
  background: {
    start: "#01161d",
    middle: "#02252e",
    end: "#03343f"
  }
};

// ─── DATA ───────────────────────────────────────────────────────────────

const sections = [
  {
    id: "abertura",
    number: "01",
    title: "Bem-vindo à DM2",
    subtitle: "Propósito da Clínica",
    color: THEME.primary,
    content: [
      {
        heading: "Nossa Missão",
        text: "Onde a dedicação ao cuidado e à inovação se encontram para transformar vidas. Nosso foco é trazer de volta a qualidade de vida. O protocolo exclusivo da Doutor DM2 Diabetes foi feito com o principal objetivo de buscar a REMISSÃO da Diabetes tipo 2. Um tratamento próximo ao paciente, humanizado e que inclui produtos próprios e uma linha exclusiva de suplementação estratégica.",
      },
      {
        heading: "Por que Existimos",
        text: "Somos ESPERANÇA ao paciente. Nossa tríade consiste em EDUCAR E CAPACITAR, CUIDAR COM EMPATIA e PROMOVER SAÚDE A LONGO PRAZO.",
      },
      {
        heading: "Nossos Valores",
        text: "Compromisso com o Cliente; Excelência; Humanização; Integridade e Ética; Inovação Constante; Trabalho em Equipe; Responsabilidade Social",
      },
    ],
  },
  {
    id: "doenca",
    number: "02",
    title: "Entendendo a Doença",
    subtitle: "Diabetes Tipo 2",
    color: THEME.secondary,
    content: [
      {
        heading: "O que é Diabetes Tipo 2",
        text: "A Diabetes Tipo 2 é uma condição crônica em que o corpo tem dificuldade para usar a insulina, o hormônio responsável por ajudar a glicose (açúcar do sangue) a entrar nas células e ser usada como energia.",
      },
      {
        heading: "Impacto no Organismo",
        text: " A Diabetes Tipo 2, quando não está bem controlada, faz com que o excesso de açúcar no sangue vá prejudicando diferentes partes do corpo. Com o tempo, pode afetar vasos sanguíneos, nervos, rins, visão e coração. Isso aumenta o risco de problemas como doenças cardíacas, dificuldade de cicatrização e alterações na sensibilidade, principalmente nos pés. O controle da glicose é essencial para a qualidade de vida e possibilitar a remissão.",
      },
      {
        heading: "Possibilidade de Remissão",
        text: "Através do Método Reverse, a possibilidade de remissão do paciente é a nossa META principal. O tratamento aposta em mudanças de estilo de vida, incluindo orientação alimentar, suplementação estratégica e exercícios físicos, com o objetivo de reduzir ou eliminar a necessidade de medicações, além de procedimentos realizados na clínica como o TônusD, biomagnetismo, Ozônioterapia, entre outros.",
      },
    ],
  },
  {
    id: "papel-clinica",
    number: "03",
    title: "Papel da Clínica",
    subtitle: "Como Atuamos no Controle",
    color: THEME.contrast2,
    content: [
      {
        heading: "Abordagem Integral e Metabólica",
        text: "Nossa abordagem visa não apenas o controle da glicose, mas a melhora do quadro metabólico como um todo. Ao finalizar o tratamento, o paciente experimentará não apenas benefícios para a diabetes, mas também para condições como esteatose hepática, colesterol, hipertensão e outros.",
      },
      {
        heading: "Início do Tratamento",
        text: "O paciente passará por uma consulta inicial para conhecermos seu histórico e montarmos o plano de ação mais adequado. O tratamento têm uma média de duração de 12 semanas, durante as quais ele será acompanhado SEMANALMENTE por nossa equipe dedicada.",
      },
      {
        heading: "Acompanhamento Semanal e Procedimentos",
        text: "Durante esse período, o paciente passará por procedimentos na clínica que visam a desinflamação, desintoxicação, aumento da oxigenação e circulação sanguínea, além do controle da glicemia, fome, dores e aumento de energia.",
      },
      {
        heading: "Alimentação e Suplementação Estratégica",
        text: "O paciente receberá orientações sobre a melhor alimentação para recuperar a saúde metabólica e a autonomia do controle da glicemia. Além disso, ele terá acesso a um kit de suplementação estratégica exclusivo, parte essencial do sucesso do nosso tratamento.",
      },
      {
        heading: "Monitoramento de Resultados",
        text: "Como saber se está dando certo? O paciente fará exames laboratoriais no início, meio e final do tratamento, tendo em mãos a prova da sua melhora. Ao final, poderá erguer com orgulho a placa dizendo: EU VENCI A DIABETES TIPO 2!",
      },
    ],
  },
  {
    id: "equipe",
    number: "04",
    title: "Nossa Equipe",
    subtitle: "Papel de Cada Profissional",
    color: THEME.primary,
    professionals: [
      {
        role: "Biomédica",
        icon: "🔬",
        description:
          "Responsável pela avaliação clínica; prescrição do protocolo de tratamento; coordenação do plano terapêutico individualizado de cada paciente e orientação pós protocolo.",
      },
      {
        role: "Estágiario",
        icon: "👨‍🎓",
        description:
          "Entra em contato semanalmente com o paciente para acompanhamento, relatando todas as informações para a biomédica; acompanhamento nos procedimentos realizados.",
      },
      {
        role: "Consultor de Vendas",
        icon: "💰",
        description:
          "Venda dos pacotes ofertados pela clínica; informar o paciente com clareza e cordialidade sobre o funcionamento dos protocolos; ser comunicativo e focado em resultados.",
      },
      {
        role: "Recepcionista",
        icon: "📋",
        description:
          "Agendamento dos pacientes; fornecer informações e esclarecimento de dúvidas; recepção do paciente com simpatia.",
      },
      {
        role: "Especialista em Atendimento ao Cliente (SDR)",
        icon: "📞",
        description:
          "Qualificar o paciente; acompanhar leads; entender a situação do paciente e ser ponte entre ele e a equipe clínica.",
      }
    ],
  },
  {
    id: "fluxo",
    number: "05",
    title: "Fluxo de Atendimento",
    subtitle: "Jornada do Paciente",
    color: THEME.secondary,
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
    number: "06",
    title: "Qualidade e Segurança",
    subtitle: "Nossos Padrões",
    color: THEME.contrast2,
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
    number: "07",
    title: "Metas e Visão",
    subtitle: "Para Nossa Equipe",
    color: THEME.primary,
    content: [
      {
        heading: "Nossa Visão de Futuro",
        text: "Nossos resultados positivos e comprovados nos impulsionam a expandir nossa missão. A Doutor DM2 Diabetes não é apenas um empreendimento, mas uma comunidade dedicada ao acolhimento e cuidado do paciente diabético tipo 2 e pré-diabético. Mudamos a crença de que diabetes tipo 2 é uma condição permanente, sendo a principal referência de acolhimento e cuidado para nossos clientes.",
      },
      {
        heading: "Metas da Equipe",
        text: "Buscamos excelência em cada atendimento, com metas claras de satisfação do paciente, taxa de remissão e adesão ao protocolo. Cada profissional tem papel fundamental no atingimento desses objetivos. Juntos, somos a ESPERANÇA de cada um dos pacientes que nos procuram.",
      },
      {
        heading: "Crescimento Juntos",
        text: "Acreditamos no desenvolvimento contínuo de cada membro da equipe. Investimos em treinamentos, capacitações e criamos um ambiente de trabalho que valoriza o ser humano tanto quanto os resultados.",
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
        background: `linear-gradient(90deg, ${THEME.primary}, ${THEME.secondary})`,
        width: `${((current + 1) / total) * 100}%`,
        transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)",
        borderRadius: "0 2px 2px 0",
        boxShadow: `0 0 10px ${THEME.primary}`,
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
          background: i === current ? THEME.primary : "rgba(255,255,255,0.25)",
          border: "none", cursor: "pointer", padding: 0,
          transition: "all 0.3s ease",
          boxShadow: i === current ? `0 0 8px ${THEME.primary}` : "none",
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
        <span
          style={{
            fontSize: "20px",
            lineHeight: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: "28px",
            flexShrink: 0,
            transform: "translateY(-0.5px)",
          }}
        >
          {section.emoji}
        </span>
      </div>
      <p style={{
        fontSize: "11px", letterSpacing: "3px", color: THEME.primary,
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
              fontSize: "13px", fontWeight: "700", color: THEME.primary,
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
              e.currentTarget.style.background = `${THEME.primary}15`;
              e.currentTarget.style.borderColor = `${THEME.primary}40`;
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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    if (mq.addEventListener) {
      mq.addEventListener("change", apply);
    } else {
      mq.addListener(apply);
    }
    return () => {
      if (mq.removeEventListener) {
        mq.removeEventListener("change", apply);
      } else {
        mq.removeListener(apply);
      }
    };
  }, []);

  const steps = section.steps;
  const lineColor = section.color;

  return (
    <div style={{ paddingBottom: "40px" }}>
      <SectionHeader section={section} />

      <div style={{
        position: "relative",
        maxWidth: "900px",
        margin: "0 auto",
        padding: isMobile ? "0 0 0 20px" : "0 20px",
      }}>
        {/* Vertical Timeline Line */}
        <div style={{
          position: "absolute",
          left: isMobile ? "20px" : "50%",
          top: "0",
          bottom: "0",
          width: "2px",
          background: `linear-gradient(180deg, ${lineColor}00 0%, ${lineColor}88 10%, ${lineColor}88 90%, ${lineColor}00 100%)`,
          transform: isMobile ? "none" : "translateX(-50%)",
          zIndex: 0,
        }} />

        {/* Timeline Steps */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: isMobile ? "32px" : "48px",
          position: "relative",
        }}>
          {steps.map((step, idx) => {
            const isLeft = !isMobile && idx % 2 === 0;
            const isRight = !isMobile && idx % 2 !== 0;
            const isLast = idx === steps.length - 1;

            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  flexDirection: isMobile ? "row" : "row",
                  alignItems: isMobile ? "flex-start" : "center",
                  justifyContent: isMobile ? "flex-start" : "center",
                  position: "relative",
                  gap: "0",
                }}
              >
                {/* LEFT CARD (desktop even rows) */}
                {!isMobile && (
                  <div style={{
                    flex: "1",
                    display: "flex",
                    justifyContent: "flex-end",
                    paddingRight: "32px",
                    visibility: isLeft ? "visible" : "hidden",
                  }}>
                    {isLeft && (
                      <FlowCard
                        step={step}
                        section={section}
                        align="right"
                      />
                    )}
                  </div>
                )}

                {/* CENTER CIRCLE (on the timeline line) */}
                <div style={{
                  position: "relative",
                  zIndex: 2,
                  flexShrink: 0,
                }}>
                  <div style={{
                    width: isMobile ? "36px" : "44px",
                    height: isMobile ? "36px" : "44px",
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${lineColor}, ${lineColor}CC)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: `3px solid ${THEME.background.start}`,
                    boxShadow: `0 0 20px ${lineColor}66, 0 0 40px ${lineColor}22`,
                    transition: "all 0.3s ease",
                  }}>
                    <span style={{
                      fontSize: isMobile ? "14px" : "16px",
                      fontWeight: "900",
                      color: "#fff",
                      fontFamily: "'Courier New', monospace",
                      lineHeight: 1,
                    }}>
                      {step.number}
                    </span>
                  </div>

                  {/* Connector line to next step */}
                  {!isLast && !isMobile && (
                    <div style={{
                      position: "absolute",
                      left: "50%",
                      top: "100%",
                      transform: "translateX(-50%)",
                      width: "2px",
                      height: "48px",
                      background: `linear-gradient(180deg, ${lineColor}66, ${lineColor}22)`,
                      zIndex: -1,
                    }} />
                  )}
                </div>

                {/* RIGHT CARD (desktop odd rows / mobile all) */}
                {!isMobile && (
                  <div style={{
                    flex: "1",
                    display: "flex",
                    justifyContent: "flex-start",
                    paddingLeft: "32px",
                    visibility: isRight ? "visible" : "hidden",
                  }}>
                    {isRight && (
                      <FlowCard
                        step={step}
                        section={section}
                        align="left"
                      />
                    )}
                  </div>
                )}

                {/* MOBILE CARD */}
                {isMobile && (
                  <div style={{ flex: 1, paddingLeft: "16px" }}>
                    <FlowCard
                      step={step}
                      section={section}
                      align="left"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FlowCard({ step, section, align }) {
  return (
    <div
      style={{
        maxWidth: "380px",
        width: "100%",
        padding: "20px 24px",
        borderRadius: "16px",
        background: "rgba(255, 255, 255, 0.03)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = `${section.color}18`;
        e.currentTarget.style.borderColor = `${section.color}55`;
        e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
        e.currentTarget.style.boxShadow = `0 12px 32px rgba(0,0,0,0.3), 0 0 20px ${section.color}22`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "rgba(255, 255, 255, 0.03)";
        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.2)";
      }}
    >
      {/* Horizontal connector line from card to circle */}
      <div style={{
        position: "absolute",
        top: "50%",
        [align === "right" ? "right" : "left"]: "-32px",
        width: "32px",
        height: "2px",
        background: `linear-gradient(${align === "right" ? "90deg" : "270deg"}, ${section.color}55, ${section.color}00)`,
        transform: "translateY(-50%)",
      }} />

      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "14px",
        marginBottom: "12px",
      }}>
        <div style={{
          width: "44px",
          height: "44px",
          borderRadius: "12px",
          background: `linear-gradient(135deg, ${section.color}, ${section.color}88)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "22px",
          boxShadow: `0 6px 16px ${section.color}44`,
          flexShrink: 0,
        }}>
          {step.icon}
        </div>
        <h3 style={{
          fontSize: "16px",
          fontWeight: "800",
          color: "#fff",
          fontFamily: "Georgia, serif",
          margin: 0,
          lineHeight: 1.3,
        }}>
          {step.label}
        </h3>
      </div>
      <p style={{
        fontSize: "14px",
        color: "rgba(255,255,255,0.5)",
        lineHeight: "1.7",
        fontFamily: "Georgia, serif",
        margin: 0,
      }}>
        {step.desc}
      </p>
    </div>
  );
}

function WelcomeScreen({ onStart }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(135deg, ${THEME.background.start} 0%, ${THEME.background.middle} 40%, ${THEME.background.end} 100%)`,
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: "32px 24px",
      textAlign: "center", position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: "400px", height: "400px", borderRadius: "50%",
        background: `radial-gradient(circle, ${THEME.primary}20 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      <div style={{
        width: "120px", height: "120px", borderRadius: "24px",
        background: `rgba(255, 255, 255, 0.05)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: "32px",
        boxShadow: `0 0 40px ${THEME.primary}30`,
        border: `1px solid rgba(255, 255, 255, 0.1)`,
        overflow: "hidden",
      }}>
        <img src="/zax.png" alt="Zax Logo" style={{ width: "80%", height: "80%", objectFit: "contain" }} />
      </div>

      <div style={{
        fontSize: "11px", letterSpacing: "4px", color: THEME.primary,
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
        <span style={{ color: THEME.primary }}>nossa equipe</span>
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
            <span
              style={{
                fontSize: "16px",
                lineHeight: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: "22px",
                flexShrink: 0,
                transform: "translateY(-0.5px)",
              }}
            >
              {s.emoji}
            </span>
            <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", fontFamily: "Georgia, serif" }}>
              <span style={{ color: THEME.primary, fontFamily: "'Courier New', monospace", fontSize: "11px" }}>{s.number}</span>
              {"  "}{s.subtitle}
            </span>
          </div>
        ))}
      </div>

      <button onClick={onStart} style={{
        padding: "16px 48px",
        background: `linear-gradient(135deg, ${THEME.primary}, ${THEME.secondary})`,
        color: "#fff", border: "none", borderRadius: "50px",
        fontSize: "16px", fontWeight: "700", cursor: "pointer",
        letterSpacing: "0.5px",
        boxShadow: `0 8px 32px ${THEME.primary}50`,
        fontFamily: "Georgia, serif", transition: "all 0.2s ease",
      }}
        onMouseEnter={e => { e.target.style.transform = "scale(1.04)"; e.target.style.boxShadow = `0 12px 40px ${THEME.primary}70`; }}
        onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = `0 8px 32px ${THEME.primary}50`; }}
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
      background: `linear-gradient(135deg, ${THEME.background.start} 0%, ${THEME.background.end} 100%)`,
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: "32px 24px",
      textAlign: "center", position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "500px", height: "500px", borderRadius: "50%",
        background: `radial-gradient(circle, ${THEME.primary}15 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      <div style={{ fontSize: "72px", marginBottom: "24px", filter: `drop-shadow(0 0 20px ${THEME.primary}80)` }}>
        🏆
      </div>

      <div style={{
        fontSize: "11px", letterSpacing: "4px", color: THEME.primary,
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
        <span style={{ color: THEME.primary }}>Concluído</span>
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
        color: THEME.primary, border: `1px solid ${THEME.primary}60`,
        borderRadius: "50px", fontSize: "14px", cursor: "pointer",
        fontFamily: "Georgia, serif", transition: "all 0.2s ease",
      }}
        onMouseEnter={e => { e.target.style.background = `${THEME.primary}20`; }}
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

  const scrollToTop = () => {
    // A página rola no `window` (o container não tem overflow), então usamos `window.scrollTo`.
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  const goTo = (index) => {
    if (index >= 0 && index < sections.length) {
      setCurrentSection(index);
      scrollToTop();
    } else if (index >= sections.length) {
      setScreen("complete");
      scrollToTop();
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

  if (screen === "welcome") {
    return (
      <WelcomeScreen
        onStart={() => {
          setScreen("main");
          scrollToTop();
        }}
      />
    );
  }

  if (screen === "complete") {
    return (
      <CompletionScreen
        onRestart={() => {
          setScreen("main");
          setCurrentSection(0);
          scrollToTop();
        }}
      />
    );
  }

  const section = sections[currentSection];

  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(160deg, ${THEME.background.start} 0%, ${THEME.background.middle} 50%, ${THEME.background.end} 100%)`,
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
        background: `linear-gradient(180deg, transparent, ${THEME.background.start}F7 30%)`,
        backdropFilter: "blur(12px)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <button
          onClick={() => {
            if (currentSection === 0) {
              setScreen("welcome");
              scrollToTop();
              return;
            }
            goTo(currentSection - 1);
          }}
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
            background: `linear-gradient(135deg, ${THEME.primary}, ${THEME.secondary})`,
            color: "#fff", border: "none", borderRadius: "50px",
            fontSize: "14px", fontWeight: "700", cursor: "pointer",
            fontFamily: "Georgia, serif",
            boxShadow: `0 4px 20px ${THEME.primary}50`,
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
