import Section from './Section';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      intro="Hands-on AWS work from my internship."
    >
      <div className="space-y-12">
        {experience.map((job) => (
          <article key={`${job.company}-${job.role}`}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <h3 className="text-xl font-semibold tracking-tight">{job.role}</h3>
              <p className="text-sm text-muted">
                {job.period} ({job.duration})
              </p>
            </div>
            <p className="mt-1 text-muted">
              {job.company}, {job.location}
            </p>
            <ul className="mt-6 max-w-2xl list-disc space-y-3 pl-5 leading-relaxed marker:text-accent">
              {job.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
