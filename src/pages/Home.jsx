import React from 'react';
import Hero from '../components/Hero';
import AboutPreview from '../components/AboutPreview';
import MusicSection from '../components/MusicSection';
import ProjectsPreview from '../components/ProjectsPreview';

const Home = () => {
    return (
        <>
            <Hero />
            <AboutPreview />
            <MusicSection />
            <ProjectsPreview />
        </>
    );
};

export default Home;
