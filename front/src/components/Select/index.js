'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import styles from './styles.module.css';

const Select = ({ values, value, setValue, placeholder, disabled = false, className = ''}) => {
	const [active, setActive] = useState(false);
	const ref = useRef(null);

	useEffect(() => {
		const handleClickOutside = (e) => {
			if (ref.current && !ref.current.contains(e.target)) {
				setActive(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);

	const handleArrowClick = () => {
		if (!disabled) {
			setActive(!active);
		}
	}

	const pickItem = (value) => () => {
		setValue(value);
		setActive(false);
	};

	return (
		<div className={styles.wrapper} ref={ref}>
			<p className={`${styles.value} ${className} ${disabled ? styles.disabled : ''}`}>
				{value || placeholder}
			</p>
			<Image
				src='/arrow.svg'
				alt='arrow icon'
				width={15}
				height={10}
				className={`${styles.arrow} ${active ? styles.rotate : ''}`}
				onClick={handleArrowClick}
			/>
			{active && (
				<div className={styles.menu}>
					<ul className={styles.list}>
						{values.map((item) => (
							<li
								key={item}
								className={`${styles.listItem} ${value === item ? styles.active : ''}`}
								onClick={pickItem(item)}
							>
								{item}
							</li>
						))}
					</ul>
				</div>
			)}
		</div>
	);
};

export default Select;
