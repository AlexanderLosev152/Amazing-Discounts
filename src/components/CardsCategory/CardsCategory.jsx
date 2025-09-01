import Card from '../CardCategory/CardCategory';
import Discount from '../Discount/Discount';

import styles from './style.module.scss';

const CardCategory = ({ data }) => {
	return (
		<ul className={styles.items}>
			{data.map((item, index) => (
				<li key={index} className={styles.item}>
					<Card img={item.img} title={item.title} />
				</li>
			))}
		</ul>
	);
};

export default CardCategory;
