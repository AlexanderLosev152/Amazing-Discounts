import styles from './style.module.scss';

const Discount = ({ title }) => {
	return <span className={styles.wrapper}>{title}</span>;
};

export default Discount;
