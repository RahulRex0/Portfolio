type Contribution = {
  title: string;
  summary: string;
  status: string;
  links: { label: string; path: string }[];
};

type RepositoryContributions = {
  name: string;
  repository: string;
  contributions: Contribution[];
};

export const openSourceContributions: RepositoryContributions[] = [
  {
    name: "Delistd",
    repository: "drumandbytes/delistd",
    contributions: [
      {
        title: "Privacy contacts and opt-out instructions",
        summary: "Corrected deletion and opt-out instructions for Claritas, PeopleConnect, and Collective Data Solutions, replacing outdated contact details and clarifying how to submit a request.",
        status: "Merged",
        links: [{ label: "PR #341", path: "pull/341" }],
      },
      {
        title: "Data broker deletion email failures",
        summary: "Documented delivery failures for 16 listed data broker contacts. The maintainers closed the report after the fixes in PR #341 and their follow-up PR #344.",
        status: "Resolved bug report",
        links: [
          { label: "Issue #340", path: "issues/340" },
          { label: "Maintainer follow-up #344", path: "pull/344" },
        ],
      },
    ],
  },
  {
    name: "Free My TV",
    repository: "simbasjungles/free-my-tv",
    contributions: [
      {
        title: "Reset selection when switching Home tabs",
        summary: "Fixed a navigation bug that carried the previous tab’s selection into the new tab. The fix starts each tab at its first pick on Android, LG webOS, and Samsung Tizen.",
        status: "Merged",
        links: [
          { label: "PR #362", path: "pull/362" },
          { label: "Issue #360", path: "issues/360" },
        ],
      },
    ],
  },
  {
    name: "nxnative",
    repository: "seedds/nxnative",
    contributions: [
      {
        title: "Frame-rate recovery after temporary 30 FPS caps",
        summary: "Preserved frame timing and GPU workload estimates so the renderer can retry 60 FPS after a cutscene or thermal limit ends. Added regression tests for both cases.",
        status: "Co-authored upstream",
        links: [
          { label: "PR #253", path: "pull/253" },
          { label: "Upstream commit", path: "commit/4acde72a6e985941e3d38c5c9e0ea3687d95be53" },
        ],
      },
      {
        title: "Metal 4 command allocator synchronization",
        summary: "Fixed premature allocator reuse by waiting for the GPU to finish its previous frame presentation. Added a regression test that covers dropped frames.",
        status: "Co-authored upstream",
        links: [
          { label: "PR #254", path: "pull/254" },
          { label: "Upstream commit", path: "commit/82ab25b40b75b3b7ce7e1da614ea15f231e8a029" },
        ],
      },
      {
        title: "Opt-in macOS performance overlay",
        summary: "Built an in-game overlay that shows displayed FPS, game presentation rate, render resolution, and shader activity. Tested it in windowed gameplay on an M2 MacBook Air.",
        status: "Open PR",
        links: [{ label: "PR #265", path: "pull/265" }],
      },
    ],
  },
  {
    name: "NX2Apple",
    repository: "LNPANDY/NX2Apple",
    contributions: [
      {
        title: "ROM filesystem test linking",
        summary: "Fixed linker errors in three filesystem host tests by linking the ROM filesystem archive reader and preserving the change across upstream syncs.",
        status: "Applied by maintainer",
        links: [
          { label: "PR #12", path: "pull/12" },
          { label: "Integration commit", path: "commit/bc03992ea51ac7e7ba50745cba2cc2ca88c1a26d" },
        ],
      },
      {
        title: "Preserve the archive path fix during sync",
        summary: "Updated the upstream sync script to keep an archive path fix that prevented a crash in Animal Crossing.",
        status: "Applied by maintainer",
        links: [
          { label: "PR #11", path: "pull/11" },
          { label: "Integration commit", path: "commit/bc03992ea51ac7e7ba50745cba2cc2ca88c1a26d" },
        ],
      },
      {
        title: "Daily upstream sync failure",
        summary: "Traced a scheduled sync failure to a change in the upstream build script and reported that the workflow could not file its own failure report. The maintainer fixed both problems.",
        status: "Resolved bug report",
        links: [{ label: "Issue #13", path: "issues/13" }],
      },
    ],
  },
  {
    name: "NuvioTV",
    repository: "NuvioMedia/NuvioTV",
    contributions: [
      {
        title: "Correct trailer preview language",
        summary: "Fixed wrong-language trailer audio by ranking trailers using the TMDB language setting and honoring YouTube’s default audio track.",
        status: "Merged",
        links: [
          { label: "PR #3132", path: "pull/3132" },
          { label: "Issue #3131", path: "issues/3131" },
        ],
      },
      {
        title: "Low-resolution trailer fallback",
        summary: "Reported premature fallback to low-resolution playback and proposed trying other ranked adaptive streams before switching to the fallback.",
        status: "Closed without merge",
        links: [
          { label: "PR #3128", path: "pull/3128" },
          { label: "Issue #3127", path: "issues/3127" },
        ],
      },
    ],
  },
];
