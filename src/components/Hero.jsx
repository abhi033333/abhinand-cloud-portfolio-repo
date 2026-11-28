import { profile, heroTools } from '../data/portfolio';
import ArchitectureDiagram from './ArchitectureDiagram';
import { GithubIcon, LinkedinIcon, MailIcon, DownloadIcon } from './Icons';

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="scroll-mt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 text-sm text-muted">
            <span
              className="h-2 w-2 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            {profile.status}
          </p>

          <h1
            id="hero-heading"
            className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </h1>
          <p className="mt-3 text-xl font-medium sm:text-2xl">{profile.title}</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            {profile.positioning}
          </p>
          <p className="mt-2 text-sm text-muted">Based in {profile.location}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex h-12 items-center rounded-md bg-accent px-6 font-medium text-on-accent transition-opacity hover:opacity-90"
            >
              View projects
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex h-12 items-center gap-2 rounded-md border border-line px-6 font-medium transition-colors hover:border-accent hover:text-accent"
            >
              <DownloadIcon className="h-4 w-4" />
              Download resume
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
              >
                <GithubIcon className="h-5 w-5" />
                GitHub
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
              >
                <LinkedinIcon className="h-5 w-5" />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
              >
                <MailIcon className="h-5 w-5" />
                Email
              </a>
            </li>
          </ul>

          <ul
            aria-label="Core tools"
            className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6"
          >
            {heroTools.map((tool) => (
              <li
                key={tool}
                className="rounded border border-line px-2.5 py-1 font-mono text-[13px] text-muted"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <ArchitectureDiagram />
        </div>
      </div>
    </section>
  );
}
