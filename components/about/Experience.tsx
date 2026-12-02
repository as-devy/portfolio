import { pastExperience } from "@/data/experience";

export function Experience() {
  return (
    <div>
      <span className="mono-label text-[color:var(--ink-soft)]">
        Past experience
      </span>
      {pastExperience.map((job) => (
        <article
          key={job.id}
          className="mt-8 border-t border-[color:var(--ink-faint)] pt-10"
        >
          <p className="serif max-w-3xl text-[clamp(1.6rem,3.4vw,2.8rem)] italic leading-[1.15]">
            {job.lead}
          </p>
          <ul className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-[color:var(--ink-soft)]">
            {job.points.map((point) => (
              <li key={point} className="flex gap-4">
                <span
                  aria-hidden
                  className="mt-[0.7em] h-px w-6 shrink-0 bg-[color:var(--ink-faint)]"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
