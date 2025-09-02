import { Routes, Route } from 'react-router-dom';
import Header from '../components/Header/Header';
import HomePage from './pages/HomePage';
import CategoriesPage from './pages/CategoriesPage';
import ProductsPage from './pages/ProductsPage';
import Contact from '../components/Contact/Contact';
import './App.scss';
// import styles from './style.module.scss';

const Layout = () => {
	return (
		<div>
			<Header />

			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/categories" element={<CategoriesPage />} />
				<Route path="/products" element={<ProductsPage />} />
			</Routes>

			<Contact />
		</div>
	);
};

export default Layout;
