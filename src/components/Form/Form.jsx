import styles from './style.module.scss';

import Button from '../Button/Button';

const Form = () => {
	return (
		<form className={styles.form}>
			<input type="text" placeholder="Name" />
			<input type="text" placeholder="Phone number" />
			<input type="email" placeholder="Email" />
			<Button title={'Get a discount'} />
		</form>
	);
};

export default Form;
