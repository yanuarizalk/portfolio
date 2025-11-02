import { useState, useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { Link } from 'react-scroll';
import profile from '../profile';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const themeContext = useContext(ThemeContext);

    if (!themeContext) {
        throw new Error("ThemeContext must be used within a ThemeProvider");
    }

    const { theme, toggleTheme } = themeContext;

    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center py-4 px-6 md:px-10 glassmorphic">
            <nav className="flex w-full max-w-5xl items-center justify-between">
                <a className="flex items-center gap-3" href="#">
                    <h2 className="text-text-headline text-lg font-bold font-display leading-tight tracking-[-0.015em]">{profile.name}</h2>
                </a>
                <div className="hidden md:flex items-center gap-8">
                    <Link to="about" smooth={true} duration={500} className="text-text-headline text-sm font-medium hover:text-primary transition-colors cursor-pointer">
                        About
                    </Link>
                    <Link to="projects" smooth={true} duration={500} className="text-text-headline text-sm font-medium hover:text-primary transition-colors cursor-pointer">
                        Projects
                    </Link>
                    <Link to="contact" smooth={true} duration={500} className="text-text-headline text-sm font-medium hover:text-primary transition-colors cursor-pointer">
                        Contact
                    </Link>
                    <button
                        className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-white/10 text-text-headline transition-colors hover:bg-white/20"
                        onClick={toggleTheme}
                    >
                        <span className="material-symbols-outlined text-xl">{theme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
                    </button>
                </div>
                <button
                    className="md:hidden flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-white/10 text-text-headline"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span className="material-symbols-outlined text-2xl">{isMenuOpen ? 'close' : 'menu'}</span>
                </button>
            </nav>
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-background-dark/90 backdrop-blur-md flex flex-col items-center gap-4 py-4">
                    <Link to="about" smooth={true} duration={500} className="text-text-headline text-sm font-medium hover:text-primary transition-colors cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                        About
                    </Link>
                    <Link to="projects" smooth={true} duration={500} className="text-text-headline text-sm font-medium hover:text-primary transition-colors cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                        Projects
                    </Link>
                    <Link to="contact" smooth={true} duration={500} className="text-text-headline text-sm font-medium hover:text-primary transition-colors cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                        Contact
                    </Link>
                </div>
            )}
        </header>
    );
};

export default Navbar;