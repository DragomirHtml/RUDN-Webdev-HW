import styles from './Footer.module.css';

const Footer = () => {
  return (
    <div className={styles.footer}>
      <div className={styles.links}>
        <a href="#">Согласие на обработку данных</a>
        <a href="#">Служба поддержки</a>
        <a href="#">Политика конфиденциальности</a>
      </div>
      <p className={styles.copyright}>
        © dragomirik.ru, 2026 | Пупупупупу... 0000000000001
      </p>
    </div>
  );
};

export default Footer;