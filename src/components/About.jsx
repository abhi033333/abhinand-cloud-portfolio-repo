import Section from './Section';
import { about } from '../data/portfolio';

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
        {about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="mt-10 max-w-2xl border-l-2 border-accent pl-5">
        <p className="text-muted">{about.lookingFor.text}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {about.lookingFor.roles.map((role) => (
            <li
              key={role}
              className="rounded border border-line bg-surface px-3 py-1.5 text-sm font-medium"
            >
              {role}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
