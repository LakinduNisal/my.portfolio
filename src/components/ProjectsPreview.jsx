import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ProjectsPreview.module.css';

const projects = [
    {
        id: 1,
        title: 'Project One',
        description: 'A brief description of the first project. It showcases my skills in React and UI design.',
        tags: ['React', 'CSS', 'Design']
    },
    {
        id: 2,
        title: 'Project Two',
        description: 'Another exciting project that solves a real-world problem using modern web technologies.',
        tags: ['Node.js', 'API', 'Database']
    },
    {
        id: 3,
        title: 'Project Three',
        description: 'A creative endeavor that combines my passion for music and code.',
        tags: ['Audio API', 'Visualization']
    }
];

const ProjectsPreview = () => {
    return (
        <section className={`section ${styles.projectsPreview}`}>
            <div className="container">
                <h2 className={styles.heading}>Featured Projects</h2>
                <div className={styles.grid}>
                    {projects.map((project) => (
                        <div key={project.id} className={styles.card}>
                            <div className={styles.cardContent}>
                                <h3 className={styles.cardTitle}>{project.title}</h3>
                                <p className={styles.cardDesc}>{project.description}</p>
                                <div className={styles.tags}>
                                    {project.tags.map(tag => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className={styles.viewAll}>
                    <Link to="/projects" className="btn btn-primary">View All Projects</Link>
                </div>
            </div>
        </section>
    );
};

export default ProjectsPreview;
