import styles from './Hero.module.css';

const Hero = () => {
  return (
    <div className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.badge}>ВКУСНЕЙШИЕ</div>
        <h1 className={styles.title}>
          Пирожные и капкейки <br />
          от 150 ₽/шт. с доставкой <br />
          по Санкт Петербургу
        </h1>
        <p className={styles.description}>
          Приготовим за 3 часа в день заказа. <br />
          Доставка на авто в холодильнике.
        </p>
        <button className={styles.catalogBtn}>Перейти в каталог</button>
        <div className={styles.variants}>9 различных видов на выбор</div>
      </div>
    </div>
  );
};

export default Hero;