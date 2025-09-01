import Title from '../Title/Title';
import Navigation from '../Navigation/Navigation.jsx';
import TitleBox from '../TitleBox/TitleBox.jsx';
import Products from '../Products/Products.jsx';

import { products } from '../../data/products';

import styles from './style.module.scss';

const Sale = () => {
	return (
		<section className={styles.sale}>
			<div className="container">
				<div>
					<TitleBox
						title={<Title title={'Sale'} />}
						btn={<Navigation title={'All sales'} />}
					/>
				</div>
				<Products data={products.slice(0, 4)} />
			</div>
		</section>
	);
};

export default Sale;
