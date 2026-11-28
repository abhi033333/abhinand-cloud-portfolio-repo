import Section from './Section';
import { education } from '../data/portfolio';

export default function Education() {
  const { degree, training, certification } = education;

  return (
    <Section id="education" title="Education and certification">
      <div className="max-w-2xl space-y-10">
        <article>
          <h3 className="text-xl font-semibold tracking-tight">{degree.title}</h3>
          <p className="mt-1 text-muted">
            {degree.school}, {degree.location}
          </p>
          <p className="mt-1 text-sm text-muted">
            {degree.period}. {degree.detail}
          </p>
        </article>

        <article className="border-t border-line pt-10">
          <h3 className="text-xl font-semibold tracking-tight">{training.title}</h3>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 leading-relaxed marker:text-accent">
            {training.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </article>

        <article className="border-t border-line pt-10">
          <h3 className="text-xl font-semibold tracking-tight">
            {certification.title}
          </h3>
          <p className="mt-1 text-muted">{certification.issuer}</p>
        </article>
      </div>
    </Section>
  );
}
