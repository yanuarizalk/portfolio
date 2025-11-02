import { useState, useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { Link } from 'react-scroll';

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
                    <div className="size-6 text-primary">
                        <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_6_319)">
                                <path
                                    d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z"
                                    fill="currentColor"
                                ></path>
                            </g>
                            <defs>
                                <clipPath id="clip0_6_319">
                                    <rect fill="white" height="48" width="48"></rect>
                                </clipPath>
                            </defs>
                        </svg>
                    </div>
                    <h2 className="text-text-headline text-lg font-bold font-display leading-tight tracking-[-0.015em]">Jane Doe</h2>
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