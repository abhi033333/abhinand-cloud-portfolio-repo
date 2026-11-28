import Section from './Section';
import { skillGroups } from '../data/portfolio';

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Grouped by what I use them for.">
      <dl>
        {skillGroups.map((group) => (
          <div
            key={group.name}
            className="grid gap-3 border-t border-line py-6 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6"
          >
            <dt className="font-semibold">{group.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-line bg-surface px-2.5 py-1 font-mono text-[13px]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              {group.note && (
                <p className="mt-3 text-sm text-muted">{group.note}</p>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
