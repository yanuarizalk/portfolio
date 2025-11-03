import { motion } from 'framer-motion';

type Project = {
    name: string;
    link: string | null;
    thumbnail: string;
    period: {
        start: Date;
        end: Date;
    };
    description: string;
    techs: string[];
};

const ProjectCard = ({ project }: { project: Project }) => {
    const { name, link, thumbnail, period, description, techs } = project;

    const formattedPeriod = `${period.start.toLocaleString('default', { month: 'long' })} ${period.start.getFullYear()} - ${period.end.toLocaleString('default', { month: 'long' })} ${period.end.getFullYear()}`;

    return (
        <motion.a
            href={link || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-4 rounded-xl p-6 glassmorphic transition-transform hover:-translate-y-1"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div
                className={`w-full bg-center bg-no-repeat aspect-video rounded-lg ${thumbnail ? 'bg-cover' : 'bg-contain'}`}
                style={{ backgroundImage: `url(${new URL(`/src/assets/${thumbnail || 'confidential.svg'}`, import.meta.url).href})` }}
            ></div>
            <div className="flex flex-col gap-2">
                <p className="dark:text-text-body text-slate-400 text-sm font-normal">{formattedPeriod}</p>
                <p className="dark:text-text-headline text-slate-600 text-xl font-bold leading-tight">{name}</p>
                <p className="dark:text-text-body text-slate-500 text-sm font-normal leading-relaxed">
                    {description}
                </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-2">
                {techs.map((tech) => (
                    <span key={tech} className="rounded-full dark:bg-primary/20 bg-sky-300/20 px-3 py-1 text-xs font-semibold text-primary">
                        {tech}
                    </span>
                ))}
            </div>
        </motion.a>
    );
};

export default ProjectCard;