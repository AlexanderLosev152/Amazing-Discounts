// import styles from './style.module.scss';
import { products } from '../../data/products';

import Products from '../../components/Products/Products';
import Title from '../../components/Title/Title';

const ProductsPage = () => {
	return (
		<>
			<div className="container">
				<Title title={'All'} />
				<Products data={products} />
			</div>
		</>
	);
};

export default ProductsPage;
