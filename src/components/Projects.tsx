import ProjectCard from './ProjectCard';
import projects from '../projects';

import Section from './Section';

const Projects = () => {
    return (
        <Section id="projects">
            <div className="w-full max-w-5xl">
                <h2 className="text-text-headline text-3xl font-bold font-display leading-tight tracking-tight px-4 pb-8 text-center">
                    Projects
                </h2>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {projects.map((project) => (
                        <ProjectCard key={project.name} project={project} />
                    ))}
                </div>
            </div>
        </Section>
    );
};

export default Projects;