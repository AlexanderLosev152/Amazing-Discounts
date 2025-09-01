import classNames from 'classnames';

import styles from './style.module.scss';
const Button = ({ title, className }) => {
	return <button className={classNames(styles.btn, className)}>{title}</button>;
};

export default Button;
