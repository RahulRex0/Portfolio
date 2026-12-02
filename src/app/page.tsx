import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Rahul Rex — Portfolio",
  description: "Next.js + TypeScript portfolio",
};

export default function HomePage() {
  return (
    <main className="py-6 sm:py-12">
      <Image
        src="/IMG_7018.JPEG"
        alt="Photo of Rahul Rex"
        width={160}
        height={160}
        className="mb-7 w-32 rounded-full sm:w-40"
      />
      <section className="space-y-6">
        <h1 className="text-5xl font-bold tracking-tight">
          Rahul Rex
        </h1>

        <p className="max-w-xl text-neutral-300">
          I build fast, clean web apps. Currently focusing on Next.js, UI, and full-stack projects.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="rounded-xl bg-white px-4 py-2.5 text-black font-medium hover:opacity-90 sm:py-2"
          >
            View Projects
          </Link>

          <Link
            href="/skills"
            className="rounded-xl border border-neutral-700 px-4 py-2.5 text-white hover:bg-neutral-900 sm:py-2"
          >
            Skills
          </Link>

          <Link
            href="/contribution"
            className="rounded-xl border border-neutral-700 px-4 py-2.5 text-white hover:bg-neutral-900 sm:py-2"
          >
            Open-Source Contributions
          </Link>

          <Link
            href="/contact"
            className="rounded-xl border border-neutral-700 px-4 py-2.5 text-white hover:bg-neutral-900 sm:py-2"
          >
            Contact
          </Link>
        </div>
      </section>
    </main>
  );
}
