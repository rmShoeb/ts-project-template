import { Project } from "../../types/project.type";
import projectCardTemplate from './project.template.html?raw';

const projects: Project[] = [
    {
        name: "Project Alpha",
        description: "A foundational project built with modern tools to explore new concepts.",
        url: "#"
    },
    {
        name: "Project Beta",
        description: "The second iteration, focusing on performance and user experience.",
        url: "#"
    },
    {
        name: "Project Gamma",
        description: "A feature-rich application leveraging scalable architecture.",
        url: "#"
    }
];

export function renderProjects(projectsContainer: HTMLDivElement): void {
    projectsContainer.innerHTML = '';
    projects.forEach(project => {
        const cardContent = projectCardTemplate
            .replace('{name}', project.name)
            .replace('{description}', project.description)
            .replace('{url}', project.url);

        projectsContainer.innerHTML += cardContent;
    });
}