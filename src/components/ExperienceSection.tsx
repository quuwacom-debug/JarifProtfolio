import { EXPERIENCE_ROLES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-20">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md text-on-surface-variant">Experience</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            My Professional Journey
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-outline-variant max-w-4xl border-t border-b border-outline-variant">
          {EXPERIENCE_ROLES.map((role) => (
            <article key={`${role.title}-${role.period}`} className="py-10 first:pt-8 last:pb-8 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3 text-label-md">
                <span
                  className={`font-label text-label-sm ${
                    role.isCurrent ? 'text-on-primary-container' : 'text-on-surface-variant'
                  }`}
                >
                  {role.status}
                </span>
                <span aria-hidden="true" className="text-outline">
                  ·
                </span>
                <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                  {role.period}
                </span>
              </div>

              <div>
                <h3 className="font-headline text-headline-md text-on-surface">{role.title}</h3>
                <p className="font-title text-title-md text-on-surface-variant mt-1">
                  {role.company}
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-on-surface-variant font-body text-body-md pt-1">
                {role.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className={`inline-block w-1.5 h-1.5 rounded-full mt-2.5 shrink-0 ${
                        role.isCurrent ? 'bg-primary' : 'bg-outline'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
