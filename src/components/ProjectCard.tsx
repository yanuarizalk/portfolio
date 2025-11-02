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
        <a href={link || '#'} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-4 rounded-xl p-6 glassmorphic transition-transform hover:-translate-y-1">
            <div
                className={`w-full bg-center bg-no-repeat aspect-video rounded-lg ${thumbnail ? 'bg-cover' : 'bg-contain'}`}
                style={{ backgroundImage: `url(/src/assets/${thumbnail || 'confidential.svg'})` }}
            ></div>
            <div className="flex flex-col gap-2">
                <p className="text-text-body text-sm font-normal">{formattedPeriod}</p>
                <p className="text-text-headline text-xl font-bold leading-tight">{name}</p>
                <p className="text-text-body text-sm font-normal leading-relaxed">
                    {description}
                </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-2">
                {techs.map((tech) => (
                    <span key={tech} className="rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                        {tech}
                    </span>
                ))}
            </div>
        </a>
    );
};

export default ProjectCard;