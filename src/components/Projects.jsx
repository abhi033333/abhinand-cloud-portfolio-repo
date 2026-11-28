import Section from './Section';
import { projects, profile } from '../data/portfolio';
import { GithubIcon } from './Icons';

function ProjectEntry({ project, featured }) {
  const { id, title, summary, goal, outcome, contribution, tech } = project;
  const hasDetails = Boolean(goal || outcome);

  return (
    <article
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0"
    >
      <h3
        id={`${id}-title`}
        className={
          featured
            ? 'text-2xl font-semibold tracking-tight sm:text-3xl'
            : 'text-xl font-semibold tracking-tight'
        }
      >
        {title}
      </h3>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{summary}</p>

      {hasDetails && (
        <dl className="mt-6 grid max-w-3xl gap-6 sm:grid-cols-2">
          {goal && (
            <div>
              <dt className="font-semibold">Goal</dt>
              <dd className="mt-1 leading-relaxed text-muted">{goal}</dd>
            </div>
          )}
          {outcome && (
            <div>
              <dt className="font-semibold">Outcome</dt>
              <dd className="mt-1 leading-relaxed text-muted">{outcome}</dd>
            </div>
          )}
        </dl>
      )}

      <h4 className="mt-8 font-semibold">
        {hasDetails ? 'What I did' : 'My contribution'}
      </h4>
      <ul className="mt-3 max-w-2xl list-disc space-y-2.5 pl-5 leading-relaxed marker:text-accent">
        {contribution.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {tech.length > 0 && (
        <ul aria-label={`Technologies used in ${title}`} className="mt-6 flex flex-wrap gap-2">
          {tech.map((t) => (
            <li
              key={t}
              className="rounded border border-line bg-surface px-2.5 py-1 font-mono text-[13px] text-muted"
            >
              {t}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="Infrastructure I designed and configured on AWS."
    >
      <div>
        {projects.map((project, index) => (
          <ProjectEntry key={project.id} project={project} featured={index === 0} />
        ))}
      </div>

      <div className="mt-4 border-t border-line pt-8">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-medium text-accent underline underline-offset-4 hover:no-underline"
        >
          <GithubIcon className="h-5 w-5" />
          Find me on GitHub
        </a>
      </div>
    </Section>
  );
}
