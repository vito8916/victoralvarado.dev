export type Site = {
    website: string;
    author: string;
    desc: string;
    title: string;
    ogImage: string;
    lightAndDarkMode: boolean;
    email: string;
    bookingUrl: string;
    linkedinUrl: string;
    /** Path to the resume PDF in /public. Leave empty until the file exists. */
    resumeUrl: string;
};

export const SITE: Site = {
    website: "https://victoralvarado.dev/",
    author: "Victor Alvarado",
    desc: "Victor Alvarado, senior product engineer. Case studies of web and mobile products taken from idea to shipped.",
    title: "Victor Alvarado",
    ogImage: "/assets/images/setup.jpeg",
    lightAndDarkMode: true,
    email: "victoralvarado.dev@gmail.com",
    bookingUrl: "https://cal.com/victor-alvarado-8fq1zq/30min",
    linkedinUrl: "https://www.linkedin.com/in/victor-alvaradohn",
    resumeUrl: "",
};