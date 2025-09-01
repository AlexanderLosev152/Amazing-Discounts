import Title from '../Title/Title';
import TitleBox from '../TitleBox/TitleBox.jsx';
import Instagram from '../../icon/Instagram.jsx';
import Whatsapp from '../../icon/Whatsapp.jsx';

import map from '../../../public/images/map.jpg';

import styles from './style.module.scss';

const Contact = () => {
	return (
		<section className={styles.contact}>
			<div className="container">
				<TitleBox title={<Title title={'Contact'} />} />
				<div className={styles.wrapper}>
					<div className={styles.box}>
						<span>Phone</span>
						<a href="tel:+499999999999">+49 999 999 99 99</a>
					</div>
					<div className={styles.box}>
						<span>Socials</span>
						<div>
							<a href="#">
								<Instagram />
							</a>
							<a href="#">
								<Whatsapp />
							</a>
						</div>
					</div>
					<div className={styles.box}>
						<span>Address</span>
						<address>Linkstraße 2, 8 OG, 10 785, Berlin, Deutschland</address>
					</div>
					<div className={styles.box}>
						<span>Working Hours</span>
						<p>24 hours a day</p>
					</div>
				</div>
				<div className={styles.map}>
					<img src={map} alt="map" />
				</div>
			</div>
		</section>
	);
};

export default Contact;
