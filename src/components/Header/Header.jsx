import Basket from '../../icon/Basket';
import Heart from '../../icon/Heart';
import Logo from '../../icon/Logo';
import Nav from '../Nav/Nav';

import styles from './style.module.scss';

const Header = () => {
	return (
		<header>
			<div className="container">
				<div className={styles.wrapper}>
					<div className={styles.logo}>
						<a href="#">
							<Logo />
						</a>
					</div>

					<Nav />

					<div>
						<Heart />
						<Basket />
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;
