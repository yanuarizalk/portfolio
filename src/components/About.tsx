import Section from './Section';

const About = () => {
    return (
        <Section id="about">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-background-dark"></div>
                <div
                    className="absolute inset-0 h-full w-full bg-cover bg-center bg-no-repeat whiteboard-effect"
                    style={{ backgroundImage: `url(/src/assets/yanuar.png)` }}
                ></div>
            </div>
            <div className="relative z-10 mx-auto w-full max-w-3xl rounded-xl p-8 md:p-12 glassmorphic-pronounced text-center">
                <div className="flex flex-col gap-4">
                    <h1 className="font-display text-5xl font-black leading-tight tracking-tighter text-text-headline sm:text-6xl md:text-7xl">
                        Jane Doe
                    </h1>
                    <h2 className="font-display text-lg font-normal leading-normal text-text-body md:text-xl">
                        Front-End Developer & UI Enthusiast
                    </h2>
                    <p className="text-text-body text-base font-normal leading-relaxed mt-4 max-w-xl mx-auto">
                        Passionate about crafting beautiful and intuitive digital experiences. With a strong foundation in modern front-end technologies like React and TypeScript, I specialize in turning complex problems into elegant, user-friendly interfaces. My focus is on writing clean, efficient code and collaborating effectively to bring ideas to life.
                    </p>
                </div>
            </div>
        </Section>
    );
};

export default About;