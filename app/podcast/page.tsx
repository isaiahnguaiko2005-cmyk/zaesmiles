import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ClickLink from "@/components/ClickLink";
import ListenButtons from "@/components/podcast/ListenButtons";
import { InstagramIcon, SOCIALS } from "@/components/SocialIcons";
import { PODCAST } from "@/data/podcast";

const title = "Zae Talks: Life in Your 20s";

export const metadata: Metadata = {
  title,
  description: PODCAST.about,
  openGraph: {
    title,
    description: PODCAST.about,
    url: "/podcast",
    siteName: "Zae Smiles",
    images: [{ url: PODCAST.cover, width: 900, height: 900, alt: PODCAST.coverAlt }],
  },
  twitter: { card: "summary", images: [PODCAST.cover] },
};

const ACCOUNTS = [
  { id: "podcast-instagram", name: "Podcast Instagram", ...PODCAST.instagram, Icon: InstagramIcon },
  ...SOCIALS,
];

const WRAP = "mx-auto w-full max-w-[1120px] px-5 lg:px-10";
const SPLIT = `${WRAP} grid gap-5 lg:grid-cols-[5fr_6fr] lg:gap-x-16`;

export default function PodcastPage() {
  return (
    <div className="font-outfit">
      {/* First screen: people land here from the podcast Instagram, so both links fit above the fold. */}
      <section
        className={`${WRAP} grid gap-5 pb-14 pt-[93px] lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-x-16 lg:pb-24 lg:pt-[121px]`}
      >
        <Image
          src={PODCAST.cover}
          alt={PODCAST.coverAlt}
          width={900}
          height={900}
          priority
          unoptimized
          className="h-auto w-[210px] rounded-[10px] sm:w-[280px] lg:order-2 lg:w-full lg:max-w-[520px] lg:justify-self-end"
        />
        <div className="flex flex-col gap-3 lg:gap-5">
          <h1 className="text-[46px] font-extrabold leading-none tracking-[-0.035em] lg:text-[84px]">{PODCAST.name}</h1>
          <p className="max-w-[26em] text-lg leading-[1.35] lg:text-[22px]">{PODCAST.tagline}</p>
          <div className="pt-1 lg:pt-3">
            <ListenButtons place="page" />
          </div>
        </div>
      </section>

      <section className="bg-ink2 py-14 lg:py-24">
        <div className={SPLIT}>
          <h2 className="home-h2">Your questions make the show</h2>
          <div className="flex flex-col gap-5">
            <p className="home-p">{PODCAST.about}</p>
            <Link href="/ask" className="home-btn home-btn-line sm:max-w-[420px]">
              Ask me a question
            </Link>
          </div>
        </div>
      </section>

      <section className={`${SPLIT} py-14 lg:py-24`}>
        <h2 className="home-h2">Find me everywhere else</h2>
        <ul>
          {ACCOUNTS.map(({ id, name, handle, href, Icon }) => (
            <li key={id} className="home-rule">
              <ClickLink href={href} click={`${id}-podcast-page`} className="home-follow">
                <Icon size={24} />
                <span>{name}</span>
                <span className="home-muted text-[15px] font-normal">{handle}</span>
              </ClickLink>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
