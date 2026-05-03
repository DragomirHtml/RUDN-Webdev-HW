import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import ProductList from '../components/ProductList/ProductList';
import Gallery from '../components/Gallery/Gallery';
import OrderForm from '../components/OrderForm/OrderForm';
import Footer from '../components/Footer/Footer';
const HomePage = () => {
  return (
    <>
      <Header />
      <Hero />
      
      <ProductList />
      <Gallery />
    
      <OrderForm />
      <Footer />
    </>
  );
};

export default HomePage;