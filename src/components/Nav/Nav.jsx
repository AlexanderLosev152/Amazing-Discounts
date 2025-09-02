import { Link } from 'react-router-dom';
import styles from './style.module.scss';
const Nav = () => {
	return (
		<nav className={styles.nav}>
			<Link to="/">Main Page</Link>
			<Link to="/categories">Categories</Link>
			<Link to="/products">All products</Link>
			<Link to="/sales">All sales</Link>
		</nav>
	);
};

export default Nav;
