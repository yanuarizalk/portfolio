import Section from './Section';

const Contact = () => {
    return (
        <Section id="contact">
            <div className="w-full max-w-2xl text-center">
                <h2 className="text-text-headline text-3xl font-bold font-display leading-tight tracking-tight pb-2">Let's Connect</h2>
                <p className="text-text-body text-base mb-8">Have a project in mind or just want to say hi? Feel free to reach out.</p>
                <form action="https://api.web3forms.com/submit" method="POST" className="flex flex-col gap-4 text-left">
                    <input type="hidden" name="access_key" value="6249337a-c0ad-49e8-97db-59705f9471c8" />
                    <div className="flex flex-col gap-4 md:flex-row">
                        <input
                            className="w-full rounded-lg border border-white/10 bg-white/5 p-3 text-text-headline placeholder-text-body/50 focus:border-primary focus:ring-primary transition-colors"
                            placeholder="Your Name"
                            type="text"
                            name="name"
                            required
                        />
                        <input
                            className="w-full rounded-lg border border-white/10 bg-white/5 p-3 text-text-headline placeholder-text-body/50 focus:border-primary focus:ring-primary transition-colors"
                            placeholder="Your Email"
                            type="email"
                            name="email"
                            required
                        />
                    </div>
                    <textarea
                        className="w-full rounded-lg border border-white/10 bg-white/5 p-3 text-text-headline placeholder-text-body/50 focus:border-primary focus:ring-primary transition-colors"
                        placeholder="Your Message"
                        rows={5}
                        name="message"
                        required
                    ></textarea>
                    <button
                        className="flex w-full items-center justify-center rounded-lg h-12 px-6 bg-primary text-background-dark text-base font-bold leading-normal tracking-wide transition-transform hover:scale-105 md:w-auto md:self-end"
                        type="submit"
                    >
                        Submit Message
                    </button>
                </form>
                <div className="mt-12">
                    <p className="text-text-body text-sm mb-4">Find me on</p>
                    <div className="flex items-center justify-center gap-6">
                        <a className="text-text-body hover:text-primary transition-colors" href="#">
                            <svg
                                fill="none"
                                height="24"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                width="24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                            </svg>
                        </a>
                        <a className="text-text-body hover:text-primary transition-colors" href="#">
                            <svg
                                fill="none"
                                height="24"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                width="24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                                <rect height="12" width="4" x="2" y="9"></rect>
                                <circle cx="4" cy="4" r="2"></circle>
                            </svg>
                        </a>
                        <a className="text-text-body hover:text-primary transition-colors" href="#">
                            <svg
                                fill="none"
                                height="24"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                width="24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.9 3.3 4.9-6.1-1.4-12.1-5.2-12.1-5.2s-2.8 4.3-5.5 7.1c0 0-2.3-1.4 0-4.3 0 0-2.3-1.4 2.3-3.4 0 0-2.3-1.4 0-4.3 0 0 1.2 1.4 2.3 1.4 0 0 .5-3.4 3.4-3.4 1.4 0 2.3 1.4 2.3 1.4s.5-1.4 2.3-1.4c0 0 1.5.5 2.3 1.4.5.5.5.5.5.5z"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Contact;