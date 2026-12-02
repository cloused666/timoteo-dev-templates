// Finance.jsx
import styles from "./styles.module.scss";
import Link from "next/link";
// Cada card está definido como um objeto neste array.
// Assim como no "Services", usamos: title, description, icon, (opcional badge)
const financeServices = [
  {
    title: "SISMOB",
    description:
      "Gerenciamento de Propostas e Repasses “Fundo a Fundo” disponíveis no SISMOB desde a captação do Recurso até a Prestação de Contas",
    icon: "/Icons/sismob.png",
    route: "/Sismob", // Rota da página do Sismob
  },
  {
    title: "SAIPS",
    description:
      "Gerenciamento de Propostas e Repasses “Fundo a Fundo” disponíveis no SAIPS desde a captação do Recurso até a Prestação de Contas",
    icon: "/Icons/saips.png",
    route: "/Saips", // Rota da página do Saips
  },
  {
    title: "SIGTV",
    description:
      "Gerenciamento de Programações e Repasses “Fundo a Fundo” disponíveis no SIGTV desde a captação do Recurso até a Prestação de Contas.",
    icon: "/Icons/sigtv.png",
    route: "/Sigtv",
  },
  {
    title: "TRANSFEREGOV",
    description:
      "Gerenciamento de Propostas, Programas, Convênios; Contratos de Repasse; Termos de Fomento e Transferências Especiais disponíveis no TRANSFEREGOV desde a captação do Recurso até a Prestação de Contas",
    icon: "/Icons/gov.png",
    route: "/Transferegov",
  },
  {
    title: "SIMEC",
    description:
      "Auxílio na elaboração do PAR (Plano de Ações Articuladas), cadastramento de Iniciativas, gerenciamento de Termos de Compromissos e Convênios disponíveis no SIMEC desde a captação do Recurso até a Prestação de Contas",
    icon: "/Icons/simec.png",
    route: "/Simec",
  },
  {
    title: "INVESTSUS",
    description:
      "Gerenciamento de Propostas e Repasses “Fundo a Fundo” disponíveis no INVESTSUS desde a captação do Recurso até a Prestação de Contas",
    icon: "/Icons/innv.png",
    route: "/Investsus",
  },
  {
    title: "SP SEM PAPEL",
    description:
      "Gerenciamento de Propostas e Repasses “Fundo a Fundo” disponíveis no SP SEM PAPEL desde a captação do Recurso até a Prestação de Contas",
    icon: "/image.png",
    route: "/SpSemPapel",
  },
];

export default function Finance() {
  return (
    <section className={styles.financeSection} id="finance">
      <div className={styles.container}>
        <h2 className={styles.title}>
          Consultoria especializada para Municípios e Entidades do Terceiro
          Setor
        </h2>
        <p className={styles.introText}>
          Monitoramento orçamentário de convênios, termos de fomento, contratos
          de repasse, termos de execução descentralizada, e muito mais.
        </p>

        <div className={styles.grid}>
          {financeServices.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardHeader}>
                <img className={styles.icon} src={service.icon} />
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
              <Link href={service.route} className={styles.cardButton}>
                Saiba Mais
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
