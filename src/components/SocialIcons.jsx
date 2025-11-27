import React from 'react';
import { Github, Linkedin, Instagram, Film, Facebook, Twitter, Youtube, Music as MusicIcon } from 'lucide-react';
import { SiSpotify, SiApplemusic } from 'react-icons/si';
import styles from './SocialIcons.module.css';

const SocialIcons = () => {
    const socials = [
        { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/lakindu.nisal' },
        { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/lakindu.nisal/' },
        { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/lakindunisal/' },
        { icon: Twitter, label: 'Twitter', href: 'https://x.com/lakindu_nisal' },
        { icon: Youtube, label: 'YouTube', href: 'https://www.youtube.com/@LakinduNisal' },
        { icon: 'spotify', label: 'Spotify', href: 'https://open.spotify.com/artist/6fw1lTpKD19p9huL6sIWfv' },
        { icon: 'apple', label: 'Apple Music', href: 'https://music.apple.com/ca/artist/lakindu-nisal/1697859319' }
    ];

    return (
        <div className={styles.socialIcons}>
            {socials.map(({ icon, label, href }) => (
                <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.iconLink}
                    aria-label={label}
                >
                    {icon === 'spotify' ? <SiSpotify size={24} /> :
                        icon === 'apple' ? <SiApplemusic size={24} /> :
                            React.createElement(icon, { size: 24 })}
                </a>
            ))}
        </div>
    );
};

export default SocialIcons;
