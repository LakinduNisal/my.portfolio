import React from 'react';
import { SiSpotify, SiApplemusic, SiYoutube } from 'react-icons/si';
import styles from './MusicSection.module.css';

const MusicSection = () => {
    const streamingLinks = [
        {
            name: 'Apple Music',
            url: 'https://music.apple.com/ca/song/kavikari/1697859320',
            icon: SiApplemusic,
            color: '#FA243C'
        },
        {
            name: 'Spotify',
            url: 'https://open.spotify.com/track/3E7LGhmrvdRSEn91eRGNhv?si=620e867f055e4cb9',
            icon: SiSpotify,
            color: '#1DB954'
        },
        {
            name: 'YouTube',
            url: 'https://youtu.be/Z_kjrAXN1Tw?si=3hgeVime9q56bXFM',
            icon: SiYoutube,
            color: '#FF0000'
        }
    ];

    return (
        <section id="music" className={`section ${styles.musicSection}`}>
            <div className="container">
                <h2 className={styles.heading}>
                    Latest Release: <span className={styles.highlight}>Kavikari</span>
                </h2>
                <p className={styles.subtitle}>
                    Listen to my latest single on your favorite platform.
                </p>

                <div className={styles.musicContent}>
                    <div className={styles.coverWrapper}>
                        <img
                            src="/kavikari.jpg"
                            alt="Kavikari Cover Art"
                            className={styles.musicCover}
                        />
                    </div>
                    <div className={styles.musicLinks}>
                        {streamingLinks.map(({ name, url, icon: Icon, color }) => (
                            <a
                                key={name}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.musicBtn}
                                style={{ '--brand-color': color }}
                            >
                                <Icon size={24} />
                                <span>{name}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MusicSection;
