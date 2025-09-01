import Categories from '../components/Categories/Categories';
import Contact from '../components/Contact/Contact';
import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import Order from '../components/Order/Order';
import Sale from '../components/Sale/Sale';
import './App.scss';

function App() {
	return (
		<>
			<Header />
			<Hero />
			<Categories />
			<Order />
			<Sale />
			<Contact />
		</>
	);
}

export default App;
