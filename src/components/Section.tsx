import { type ReactNode } from 'react';

const Section = ({ children, id }: { children: ReactNode; id: string }) => {
    return (
        <section
            id={id}
            className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-24 snap-start"
        >
            {children}
        </section>
    );
};

export default Section;