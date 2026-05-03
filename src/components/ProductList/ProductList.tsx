import { products } from '../../data/products';
import ProductCard from '../ProductCard/ProductCard';
import styles from './ProductList.module.css';

const ProductList = () => {
  return (
    <div className={styles.productList}>
      <div className={styles.headingWrapper}>
        <p className={styles.heading}>Для любых событий и дорогих вам людей</p>
      </div>
      <div className={styles.productGrid}>
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;