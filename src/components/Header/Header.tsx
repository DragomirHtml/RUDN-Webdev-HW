import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        Сладкий сундук
      </div>
      <div className={styles.addressEmail}>
        <div className={styles.icon}>
          <img src="/src/img/icon.svg" alt="icon" />
        </div>
        <p className={styles.addressText}>
          г. Санкт Петербург, <br />ул. Куйбышева 31
        </p>
      </div>

      <div className={styles.phone}>
        <img src="/src/img/2.png" alt="phone" />
        <div className={styles.phoneNumber}>
          <div className={styles.phoneNumberMain}>8 (812) 844-95-49</div>
          <p className={styles.phoneNumberSchedule}>Ежедневно с 9:00 до 20:00</p>
        </div>
      </div>
    </header>
  );
};

export default Header;