import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

const Section = ({ children, id }: { children: ReactNode; id: string }) => {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-24"
        >
            {children}
        </motion.section>
    );
};

export default Section;