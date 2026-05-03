import styles from './OrderForm.module.css';

const OrderForm = () => {
  return (
    <div className={styles.formSection}>
      <div className={styles.container}>
        <div className={styles.formContent}>
          <div className={styles.textBlock}>
            <p className={styles.formTitle}>Чтобы сделать заказ, укажите ваш телефон</p>
            <p className={styles.formSubtitle}>
              Мы перезвоним в течении 15 минут, чтобы уточнить ваши пожелания
            </p>
          </div>
          <div className={styles.form}>
            <div className={styles.field}>
              <div className={styles.phoneWrapper}>
                <input type="tel" className={styles.phoneInput} placeholder="Номер телефона" />
                <img src="/src/img/phone.svg" alt="phone" className={styles.phoneIcon} />
              </div>
            </div>
            <button className={styles.submitBtn}>Сделать заказ</button>
            <div className={styles.checkbox}>
              <label className={styles.checkLabel}>
                <input type="checkbox" />
                <span>
                  Нажимая на кнопку, вы соглашаетесь с{' '}
                  <a href="#">условиями обработки персональных данных</a>
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderForm;