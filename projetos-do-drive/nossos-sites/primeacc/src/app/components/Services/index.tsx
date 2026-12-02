import styles from "./styles.module.scss";

// Each service has its own icon path
const services = [
  {
    title: "TRANSFEREGOV",
    description:
      "Gerenciamento de Propostas, Programas, Convênios; Contratos de Repasse; Termos de Fomento e Transferências Especiais disponíveis no TRANSFEREGOV desde a captação do Recurso até a Prestação de Contas",
    badge: "Mais Popular",
    icon: "/Icons/gov.png",
  },
  {
    title: "SIMEC",
    description:
      "Auxílio na elaboração do PAR (Plano de Ações Articuladas), cadastramento de Iniciativas, gerenciamento de Termos de Compromissos e Convênios disponíveis no SIMEC desde a captação do Recurso até a Prestação de Contas.",
    icon: "/Icons/simec.png",
  },
  {
    title: "INVESTSUS",
    description:
      "Gerenciamento de Propostas e Repasses “Fundo a Fundo” disponíveis no INVESTSUS desde a captação do Recurso até a Prestação de Contas.",
    icon: "/Icons/innv.png",
  },
];

export default function Services() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.container}>
        <h2 className={styles.title}>Nossos Serviços</h2>
        <div className={styles.grid}>
          {services.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardHeader}>
                <img
                  className={styles.icon}
                  src={service.icon}
                  alt={`Ícone de ${service.title}`}
                />
                {service.badge && (
                  <span className={styles.badge}>{service.badge}</span>
                )}
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
              <button className={styles.cardButton}>Saiba Mais</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
