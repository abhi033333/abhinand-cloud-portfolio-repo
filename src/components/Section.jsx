// Shared section wrapper: heading in a left rail on desktop, stacked on mobile.
export default function Section({ id, title, intro, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-16 border-t border-line py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12">
        <div className="md:sticky md:top-28 md:self-start">
          <h2
            id={`${id}-heading`}
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {intro}
            </p>
          )}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
