import styles from './Gallery.module.css';

const images = [
  '/src/img/photo.png',
  '/src/img/photo1.png',
  '/src/img/photo2.png',
  '/src/img/photo3.png',
  '/src/img/photo4.png',
  '/src/img/photo5.png',
  '/src/img/photo6.png',
  '/src/img/photo7.png',
  '/src/img/photo8.png',
];

const Gallery = () => {
  const chunkSize = 3;
  const rows = [];
  for (let i = 0; i < images.length; i += chunkSize) {
    rows.push(images.slice(i, i + chunkSize));
  }

  return (
    <div className={styles.galleryWrapper}>
      <div className={styles.header}>
        <p className={styles.title}>Сделали более 3.000 заказов за 2 года</p>
        <p className={styles.subtitle}>Посмотрите фото реальных заказов из нашего instagram</p>
      </div>
      <div className={styles.content}>
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className={styles.row}>
            {row.map((src, colIndex) => (
              <img key={colIndex} src={src} alt={`cake`} className={styles.image} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;