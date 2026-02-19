import styles from "./RegistrationFooter.module.scss";
import faq from "./registrationFaq.json";

function RegistrationFooter() {
  return (
    <footer className={styles.footer}>
      <h2 className={styles.title}>Frequently Asked Questions</h2>

      <div className={styles.list}>
        {faq.map((item) => (
          <div key={item.id} className={styles.item}>
            <div className={styles.question}>{item.question}</div>
            <div className={styles.answer}>{item.answer}</div>
          </div>
        ))}
      </div>
    </footer>
  );
}

export default RegistrationFooter;
