import Section from './Section';
import { profile, contact } from '../data/portfolio';
import {
  MailIcon,
  PhoneIcon,
  LinkedinIcon,
  GithubIcon,
  MapPinIcon,
  DownloadIcon,
} from './Icons';

const linkClass =
  'inline-flex items-center gap-3 text-lg transition-colors hover:text-accent';

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-2xl text-lg leading-relaxed">{contact.intro}</p>

      <a
        href={`mailto:${profile.email}`}
        className="mt-6 inline-block break-all text-2xl font-semibold tracking-tight text-accent underline underline-offset-8 hover:no-underline sm:text-3xl"
      >
        {profile.email}
      </a>

      <ul className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
        <li>
          <a href={profile.phoneHref} className={linkClass}>
            <PhoneIcon className="h-5 w-5 text-muted" />
            {profile.phone}
          </a>
        </li>
        <li>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <LinkedinIcon className="h-5 w-5 text-muted" />
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <GithubIcon className="h-5 w-5 text-muted" />
            GitHub
          </a>
        </li>
        <li>
          <a href={profile.resume} download className={linkClass}>
            <DownloadIcon className="h-5 w-5 text-muted" />
            Download resume (PDF)
          </a>
        </li>
        <li className="inline-flex items-center gap-3 text-lg">
          <MapPinIcon className="h-5 w-5 text-muted" />
          {profile.location}
        </li>
      </ul>
    </Section>
  );
}
