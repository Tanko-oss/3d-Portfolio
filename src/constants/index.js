import { meta, shopify, starbucks, tesla, developer,eit} from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript,
    laravel,
    check_list,
    open_folder,
    reminder,
    // Add laravel here if you have a corresponding icon file asset
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: laravel, // Replaced with plain-text or your custom variable reference
        name: "Laravel",
        type: "Backend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: motion,
        name: "Motion",
        type: "Animation",
    },
    {
        imageUrl: mui,
        name: "Material-UI",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: redux,
        name: "Redux",
        type: "State Management",
    },
    {
        imageUrl: sass,
        name: "Sass",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    }
];

export const experiences = [
    {
        title: "Software Developer",
        company_name: "Sitefam",
        icon: developer, // Feel free to swap with a generic or custom brand icon
        iconBg: "#b7e4c7",
        date: "Contract / Full-time",
        points: [
            "Developed and maintained full-stack web applications based in Accra, ensuring high performance and structural stability.",
            "Collaborated with client-facing assets and internal stakeholders to capture functional requirements and turn them into scalable code.",
            "Implemented responsive design architectures, optimized database performance, and verified clean cross-browser usability rules."
        ],
    },
    {
        title: "Technical Consultant",
        company_name: "EIT Group (Gabon)",
        icon: eit, // Feel free to swap with a generic or custom brand icon
        iconBg: "#a2d2ff",
        date: "Consulting / Remote",
        points: [
            "Provided independent technical advisory and architectural planning for core internal application systems.",
            "Guided structural decisions on back-end systems, clean database indexing logic, and automated operational workspaces.",
            "Assisted in formatting template designs, security protocols, and operational workflows for web platforms."
        ],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/Tanko-oss',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/YourLinkedInUsername', // Replace with your exact LinkedIn extension link
    }
];

export const projects = [
    {
        iconUrl: reminder,
        theme: 'btn-back-green',
        name: 'Corp-Reminder',
        description: 'A dedicated internal alert and notification automation engine built with Laravel to manage time-sensitive enterprise actions, operational milestones, and automated tracking alerts.',
        link: 'https://github.com/Tanko-oss/Corp-Reminder',
    },
    {
        iconUrl: open_folder,
        theme: 'btn-back-blue',
        name: 'Corp-Directory',
        description: 'A centralized employee management framework and directory registration platform designed to process staff listings, contact profiles, organizational assignments, and user metadata.',
        link: 'https://github.com/Tanko-oss/Corp-Directory',
    },
    {
        iconUrl: check_list,
        theme: 'btn-back-pink',
        name: 'EvalPro',
        description: 'A sophisticated dashboard engine structured for performance analytics and role evaluations, integrating structured forms, data grids, metrics logging, and clear template controls.',
        link: 'https://github.com/Tanko-oss/evalpro',
    }
];