import type { Metadata } from "next";
import Link from "next/link";
import { AWARDS_PATH } from "@/app/recognitions";

const pinPath = "/content-post-pin/kingo-businessrate-october-2026/";

export const metadata: Metadata = {
  title: "October 2026 BusinessRate announcement",
  description: "Kingo’s public posts about its October 2026 BusinessRate recognition in Splendora.",
  alternates: { canonical: pinPath },
  robots: { index: false, follow: true },
};

const placements = [
  { title: "Google Business Profile", url: "https://share.google/iZKem6qLOURKFnFG3" },
  { title: "Facebook", url: "https://www.facebook.com/mykingoservice/posts/pfbid02j3EiF9jvKcvLFsNJ9n5sEyUt7zxa3MUv4XedXHsahZh9kUnA8wqczrkRid96MDaNl" },
  { title: "Instagram", url: "https://www.instagram.com/p/Dg3lRCRmrMA/" },
  { title: "YouTube Community", url: "https://www.youtube.com/post/UgkxeVV0YNPtZ09Da29PLyE1-DPodDlTy8qq" },
  { title: "TikTok", url: "https://www.tiktok.com/@mykingoservice/photo/7718577281601375518" },
  { title: "Pinterest", url: "https://www.pinterest.com/pin/678214025185311390/" },
  { title: "LinkedIn", url: "https://www.linkedin.com/feed/update/urn:li:share:7537886511573393408?actorCompanyId=110854105" },
  { title: "Nextdoor", url: "https://nextdoor.com/p/6mHm8cdpwJWb" },
  { title: "Houzz", url: "https://www.houzz.com/ideabooks/186180600/list/kingo-services-heating-and-cooling-awards-recognition" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-neutral-500">
        Content Post Pin 📍™
      </p>
      <h1 className="text-4xl font-bold tracking-tight">October 2026 BusinessRate announcement</h1>
      <p className="mt-6 max-w-2xl text-lg text-neutral-700">
        Find Kingo Services Heating and Cooling’s public posts about its October
        2026 Splendora recognition. For the category, ranking scope, and the
        issuer’s report, see our <Link className="font-semibold underline" href={AWARDS_PATH}>Awards &amp; Recognition page</Link>.
      </p>
      <section className="mt-10" aria-labelledby="where-we-posted">
        <h2 className="text-2xl font-bold" id="where-we-posted">Where we posted</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {placements.map(({ title, url }) => (
            <li key={title}>
              <a className="block rounded-2xl border p-5 font-semibold underline shadow-sm hover:shadow-md" href={url}>
                View the {title} post
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
