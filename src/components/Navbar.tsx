import { useState, useContext } from 'react';
import { CloseIcon } from './icons/CloseIcon';
import { DarkModeIcon } from './icons/DarkModeIcon';
import { LightModeIcon } from './icons/LightModeIcon';
import { MenuIcon } from './icons/MenuIcon';
import { ThemeContext } from '../contexts/ThemeContext';
import profile from '../profile';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const themeContext = useContext(ThemeContext);

    if (!themeContext) {
        throw new Error("ThemeContext must be used within a ThemeProvider");
    }

    const { theme, toggleTheme } = themeContext;

    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMenuOpen(false);
    };

    return (
        <header className="relative md:fixed top-0 left-0 right-0 z-50 flex items-center justify-center py-4 px-6 md:px-10 glassmorphic">
            <nav className="flex w-full max-w-5xl items-center justify-between">
                <a className="flex items-center gap-3" href="#">
                    <h2 className="dark:text-text-headline text-gray-700 text-lg font-bold font-display leading-tight tracking-[-0.015em]">{profile.name.split(" ")[0]}'s Portfolio</h2>
                </a>
                <div className="hidden md:flex items-center gap-8">
                    <button onClick={() => scrollTo('about')} className="dark:text-text-headline text-slate-800 text-sm font-medium hover:text-primary transition-colors cursor-pointer">
                        About
                    </button>
                    <button onClick={() => scrollTo('projects')} className="dark:text-text-headline text-slate-800 text-sm font-medium hover:text-primary transition-colors cursor-pointer">
                        Projects
                    </button>
                    <button onClick={() => scrollTo('contact')} className="dark:text-text-headline text-slate-800 text-sm font-medium hover:text-primary transition-colors cursor-pointer">
                        Contact
                    </button>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full dark:bg-white/10 bg-slate-300 text-text-headline transition-colors hover:bg-slate-200 dark:hover:bg-white/20"
                        onClick={toggleTheme}
                    >
                        <div className="dark:text-text-headline text-slate-800">
                            {theme === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
                        </div>
                    </button>
                    <button
                        className="md:hidden flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-white/10 text-text-headline"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                </div>
            </nav>
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-background-dark/90 backdrop-blur-md flex flex-col items-center gap-4 py-4">
                    <button onClick={() => scrollTo('about')} className="text-text-headline text-sm font-medium hover:text-primary transition-colors cursor-pointer">
                        About
                    </button>
                    <button onClick={() => scrollTo('projects')} className="text-text-headline text-sm font-medium hover:text-primary transition-colors cursor-pointer">
                        Projects
                    </button>
                    <button onClick={() => scrollTo('contact')} className="text-text-headline text-sm font-medium hover:text-primary transition-colors cursor-pointer">
                        Contact
                    </button>
                </div>
            )}
        </header>
    );
};

export default Navbar;