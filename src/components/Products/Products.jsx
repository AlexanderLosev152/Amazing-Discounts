import Product from '../Product/Product';
import styles from './style.module.scss';

const Products = ({ data }) => {
	return (
		<div>
			<ul className={styles.items}>
				{data.map((item, index) => (
					<li key={index}>
						<Product
							img={item.img}
							title={item.title}
							newPrice={item.price.new}
							oldPrice={item.price.old}
							discount={item.discount}
						/>
					</li>
				))}
			</ul>
		</div>
	);
};

export default Products;
