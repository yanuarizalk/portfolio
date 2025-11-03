import ProjectCard from './ProjectCard';
import projects from '../projects';
import Section from './Section';
import { motion } from 'framer-motion';

const Projects = () => {
    return (
        <Section id="projects">
            <motion.div
                className="w-full max-w-5xl pb-24"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="dark:text-text-headline text-slate-600 text-3xl font-bold font-display leading-tight tracking-tight px-4 pb-8 text-center">
                    Projects
                </h2>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {projects.map((project) => (
                        <ProjectCard key={project.name} project={project} />
                    ))}
                </div>
            </motion.div>
        </Section>
    );
};

export default Projects;