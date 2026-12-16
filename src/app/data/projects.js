// Projects are managed from the admin dashboard (/admin), which saves them to
// src/content/projects.json. Edit that file only if you are not using the dashboard.
import allProjects from '../../content/projects.json';

const projects = allProjects
  .filter((project) => project.published !== false)
  .map((project, i) => ({ ...project, number: String(i + 1).padStart(2, '0') }));

export default projects;
