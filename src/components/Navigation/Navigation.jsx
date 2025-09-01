import styles from './style.module.scss';

const Navigation = ({ title }) => {
	return (
		<a className={styles.btn} href="#">
			{title}
		</a>
	);
};

export default Navigation;
