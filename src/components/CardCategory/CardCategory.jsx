import styles from './style.module.scss';

const CardCategory = ({ img, title }) => {
	return (
		<a className={styles.card} href="#">
			<img className={styles.img} src={img} alt={title} />
			<h3 className={styles.title}>{title}</h3>
		</a>
	);
};

export default CardCategory;
