import Section from './Section';
import profile from '../profile';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <Section id="about">
            {/* <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-background-dark"></div>
                <div
                    className="absolute inset-0 h-full w-full bg-contain bg-no-repeat whiteboard-effect bg-left"
                    style={{ backgroundImage: `url(/src/assets/yanuar.png)` }}
                ></div>
                <div
                    className="absolute inset-0 h-full w-full bg-contain bg-no-repeat whiteboard-effect scale-x-[-1]"
                    style={{ backgroundImage: `url(/src/assets/yanuar.png)` }}
                ></div>
            </div> */}
            <div className="absolute inset-0 z-0 md:hidden">
                <div className="absolute inset-0"></div>
                <div
                    className="absolute inset-0 h-full w-full bg-cover bg-center bg-no-repeat whiteboard-effect"
                    style={{ backgroundImage: `url(${new URL(`/src/assets/yanuar.png`, import.meta.url).href})` }}
                ></div>
            </div>
            <motion.div
                className="hidden md:block"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.5 }}
            >
                <img
                    className="h-screen w-full bg-contain bg-no-repeat whiteboard-effect"
                    src={new URL(`/src/assets/yanuar.png`, import.meta.url).href}
                />
            </motion.div>
            <motion.div
                className="relative z-10 w-full max-w-3xl rounded-xl p-8 md:p-12 glassmorphic-pronounced text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex flex-col gap-4">
                    <h1 className="font-display text-4xl font-black leading-tight tracking-tighter dark:text-text-headline text-slate-700 sm:text-4xl md:text-4xl">
                        {profile.name}
                    </h1>
                    <h2 className="font-display text-lg font-normal leading-normal dark:text-text-body text-slate-600 md:text-xl">
                        {profile.role}
                    </h2>
                    <p className="dark:text-text-body text-slate-600 text-base font-normal leading-relaxed mt-4 max-w-xl mx-auto">
                        {profile.summary}
                    </p>
                </div>
            </motion.div>
        </Section>
    );
};

export default About;