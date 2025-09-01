import Button from '../Button/Button';

import styles from './style.module.scss';

const Hero = () => {
	return (
		<section className={styles.hero}>
			<div className="container">
				<div className={styles.wrapper}>
					<h1 className={styles.title}>
						Amazing Discounts on Garden Products!
					</h1>
					<Button title={'Check out'} className="red" />
				</div>
			</div>
		</section>
	);
};

export default Hero;
