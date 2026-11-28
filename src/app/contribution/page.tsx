import { openSourceContributions } from "@/data/contributions";

export const metadata = {
  title: "Open Source Contributions - Rahul Rex",
  description: "Rahul Rex’s open source contributions to Delistd, Free My TV, nxnative, NX2Apple, and NuvioTV.",
};

export default function ContributionPage() {
  return (
    <main className="py-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight">Open Source Contributions</h1>

      <div className="mt-8 space-y-5">
        {openSourceContributions.map(({ name, repository, contributions }) => {
          const repositoryUrl = `https://github.com/${repository}`;

          return (
            <section
              key={repository}
              className="rounded-2xl border border-neutral-800 bg-neutral-900/40"
            >
              <h2 className="border-b border-neutral-800 px-5 py-4 text-lg font-semibold">
                <a href={repositoryUrl} className="-my-3 inline-block py-3 underline-offset-4 hover:underline">
                  {name}
                </a>
              </h2>

              <ul className="divide-y divide-neutral-800 px-5">
                {contributions.map(({ title, summary, status, links }) => (
                  <li key={title} className="py-4">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-medium">{title}</h3>
                      <span className="rounded-md bg-neutral-800 px-2 py-0.5 text-xs text-neutral-300">
                        {status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-300">{summary}</p>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                      {links.map(({ label, path }) => (
                        <a
                          key={path}
                          href={`${repositoryUrl}/${path}`}
                          aria-label={`${label} for ${title} in ${name}`}
                          className="-my-3 py-3 text-neutral-300 underline decoration-neutral-500 underline-offset-4 hover:text-white"
                        >
                          {label}
                        </a>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
