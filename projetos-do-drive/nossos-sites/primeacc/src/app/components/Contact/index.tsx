import styles from "./styles.module.scss";

export default function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div className={styles.container}>
        <h2 className={styles.title}>Entre em Contato</h2>
        <div className={styles.content}>
          <form className={styles.form}>
            <input type="text" placeholder="Nome" required />
            <input type="email" placeholder="Email" required />
            <input type="text" placeholder="Assunto" required />
            <textarea placeholder="Mensagem" required></textarea>
            <button type="submit">Enviar Mensagem</button>
          </form>
          <div className={styles.info}>
            <div className={styles.infoItem}>
              <span className={styles.icon}>📞</span>
              <span>(11) 1234-5678</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.icon}>✉️</span>
              <span>contato@primeac.com</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.icon}>📍</span>
              <span>Rua Exemplo, 123 - São Paulo, SP</span>
            </div>
            <div className={styles.map}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1976900819844!2d-46.65429492528736!3d-23.56388066179437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1687456085591!5m2!1spt-BR!2sbr"
                width="100%"
                height="300"
                style={{ border: 0 }}
                // allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
