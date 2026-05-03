import { useState } from 'react';
import styles from './ProductCard.module.css';

type ProductCardProps = {
  name: string;
  description: string;
  price: number;
  image: string;
};

const ProductCard = ({ name, description, price, image }: ProductCardProps) => {
  const [isOrdered, setIsOrdered] = useState(false);
  const [quantity, setQuantity] = useState(0);

  const handleOrder = () => {
    setQuantity(1);
    setIsOrdered(true);
  };

  const increase = () => setQuantity(quantity + 1);
  const decrease = () => {
    if (quantity === 1) {
      setIsOrdered(false);
      setQuantity(0);
    } else {
      setQuantity(quantity - 1);
    }
  };

  const totalPrice = price * quantity;

  return (
    <div className={styles.card}>
      <img src={image} alt={name} className={styles.image} />
      <div className={styles.content}>
        <h3 className={styles.title}>{name}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.bottom}>
          <span className={styles.price}>{price} ₽/шт.</span>
          {!isOrdered ? (
            <button className={styles.orderBtn} onClick={handleOrder}>
              Заказать
            </button>
          ) : (
            <div className={styles.counter}>
              <button className={styles.counterBtn} onClick={decrease}>
                –
              </button>
              <span className={styles.quantity}>{quantity}</span>
              <button className={styles.counterBtn} onClick={increase}>
                +
              </button>
              <span className={styles.totalPrice}>{totalPrice} ₽</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;