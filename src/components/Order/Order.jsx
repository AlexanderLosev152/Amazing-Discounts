import Form from '../Form/Form';
import Title from '../Title/Title';

import styles from './style.module.scss';

const Order = () => {
	return (
		<section className={styles.order}>
			<div className="container">
				<div className={styles.wrapper}>
					<Title title={'5% off on the first order'} />
					<Form />
				</div>
			</div>
		</section>
	);
};

export default Order;
