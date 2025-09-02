import Title from '../Title/Title';
import Cards from '../CardsCategory/CardsCategory.jsx';
import Navigation from '../Navigation/Navigation.jsx';
import TitleBox from '../TitleBox/TitleBox.jsx';

import { categories } from '../../data/categories.js';

import styles from './style.module.scss';

const Categories = ({ count = 4 }) => {
	const cards = categories.slice(0, count);
	return (
		<section className={styles.categories}>
			<div className="container">
				<TitleBox
					title={<Title title={'Categories'} />}
					btn={<Navigation title={'All categories '} />}
				/>
				<Cards data={cards} />
			</div>
		</section>
	);
};

export default Categories;
