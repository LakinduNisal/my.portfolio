import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.heroContainer}`}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className={styles.greeting}>Hi, I'm</h2>
                    <h1 className={styles.name}>Lakindu Nisal</h1>
                    <h3 className={styles.title}>Undergraduate Engineering Student | Programmer</h3>
                    <p className={styles.description}>
                        I'm Lakindu Nisal, an undergraduate engineering student at the University of Moratuwa with a passion for programming, problem-solving, and creating digital experiences.
                    </p>
                    <div className={styles.actions}>
                        <button
                            onClick={() => {
                                const aboutSection = document.getElementById('about');
                                if (aboutSection) {
                                    aboutSection.scrollIntoView({ behavior: 'smooth' });
                                }
                            }}
                            className={`btn btn-glow ${styles.scrollBtn}`}
                        >
                            Scroll to About
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    className={styles.imageWrapper}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <img
                        src="/potrait.png"
                        alt="Lakindu Nisal"
                        className={styles.heroImage}
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
