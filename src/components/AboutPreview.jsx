import React from 'react';
import { Link } from 'react-router-dom';
import styles from './AboutPreview.module.css';

const AboutPreview = () => {
    return (
        <section id="about" className={`section ${styles.aboutPreview}`}>
            <div className="container">
                <div className={`glass ${styles.content}`}>
                    <h2 className={styles.heading}>About Me</h2>
                    <p className={styles.text}>
                        I'm Lakindu Nisal, an undergraduate engineering student at the University of Moratuwa with a passion for programming, problem-solving, and creating digital experiences.
                    </p>
                    <Link to="/about" className="btn btn-outline">Read More</Link>
                </div>
            </div>
        </section>
    );
};

export default AboutPreview;
