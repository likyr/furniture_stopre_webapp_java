'use client';

import { useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';

import styles from './styles.module.css';

const Modal = ({ open, onClose, children }) => {
	useLayoutEffect(() => {
		if (document.scrollingElement) {
			document.scrollingElement.style.overflow = open ? 'hidden' : 'auto';
		}
	}, [open]);

	const closeModalByClickOutside = (e) => {
		if (e.target === e.currentTarget) {
			onClose();
		}
	};

	if (!open) return null;

	return createPortal(
		<div className={styles.root} onClick={closeModalByClickOutside}>
			<div className={styles.content}>
				<p className={styles.closer} onClick={onClose}>
					+
				</p>
				{children}
			</div>
		</div>,
		document.body
	);
};

export default Modal;