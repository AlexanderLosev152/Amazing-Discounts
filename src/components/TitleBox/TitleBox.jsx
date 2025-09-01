 import styles from './style.module.scss';

const TitleBox = ({ title, btn }) => {
	return (
		<div className={styles.wrapper}>
			{title}
			{btn}
		</div>
	);
};

export default TitleBox;
