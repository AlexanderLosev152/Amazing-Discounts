import Categories from '../../components/Categories/Categories';
import Hero from '../../components/Hero/Hero';
import Order from '../../components/Order/Order';
import Sale from '../../components/Sale/Sale';

// import styles from './style.module.scss';

const HomePage = () => {
	return (
		<>
			<Hero />
			<Categories />
			<Order />
			<Sale />
		</>
	);
};

export default HomePage;
