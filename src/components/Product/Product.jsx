import styles from './style.module.scss';

const Product = ({ img, title, newPrice, oldPrice, discount }) => {
	return (
		<div className={styles.wrapper}>
			<img className={styles.img} src={img} alt={title} />
			<div className={styles.box}>
				<h3 className={styles.title}>{title}</h3>
				<div className={styles.price}>
					<span>{newPrice}</span>
					<span>{oldPrice}</span>
				</div>
			</div>
			<span className={styles.discount}>{discount}</span>
		</div>
	);
};

export default Product;
