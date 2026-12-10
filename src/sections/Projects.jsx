import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="no-print border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 // Projects"
          title="Selected AI, computer vision & software systems"
          description="Structured for quick technical evaluation: problem statement, personal contribution, architecture, and measured results."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
