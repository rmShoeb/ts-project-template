import { renderProjects } from "./components/projects/project.component";

const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
  <h1>My Projects</h1>
  <div id="projects-container"></div>
`;

const projectsContainer = document.querySelector<HTMLDivElement>('#projects-container')!;
renderProjects(projectsContainer);