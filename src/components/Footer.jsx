import React from 'react';
import styles from './Footer.module.css';
import SocialIcons from './SocialIcons';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContainer}`}>
                <SocialIcons />
                <p className={styles.copyright}>
                    &copy; 2025 Lakindu Nisal. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
