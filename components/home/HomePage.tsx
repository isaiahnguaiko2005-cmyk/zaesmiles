import Image from "next/image";
import Link from "next/link";
import ClickLink from "@/components/ClickLink";
import WaitlistForm from "@/components/WaitlistForm";
import ListenButtons from "@/components/podcast/ListenButtons";
import { SOCIALS } from "@/components/SocialIcons";
import { PODCAST } from "@/data/podcast";
import guides from "@/data/guides.json";
import { UGC_EMAIL } from "@/data/ugc";

function guide(id: string) {
  const found = guides.find((g) => g.id === id);
  if (!found) throw new Error(`Home page links to a guide that is not in guides.json: ${id}`);
  return found;
}

const FORMULA = guide("the-mitch-effect");
const FRAMEWORK = guide("friendship-framework");

const MOVES = [
  ["Open", "Say what you notice, plus your opinion on it."],
  ["Hold", "Stay in it past the point where most conversations die."],
  ["Pivot", "Follow one detail, opinion or feeling they gave you."],
  ["Spark", "Notice what lights them up, and stay on it."],
  ["Bridge", "Invite them to something real, on a real day."],
];

const SOUNDS_LIKE = [
  { line: "I freeze before I walk up to someone.", guide: guide("three-second-door") },
  { line: "I always assume they won't like me.", guide: guide("the-acceptance-premise") },
  { line: "I have a date and I'm nervous.", guide: guide("date-night-psychology-guide") },
  { line: "I want to get comfortable going out alone.", guide: guide("solo-date-protocol") },
];

const MORE_PAGES = [
  { label: "About", href: "/about" },
  { label: "Free guides", href: "/guides" },
  { label: "Podcast", href: "/podcast" },
  { label: "Products", href: "/products" },
  { label: "Ask me something", href: "/ask" },
];

const WRAP = "mx-auto w-full max-w-[1120px] px-5 lg:px-10";
// On a laptop every section keeps its heading on the left and its content on the right.
const SPLIT = `${WRAP} grid gap-5 lg:grid-cols-[5fr_6fr] lg:gap-x-16`;

export default function HomePage() {
  return (
    <div className="font-outfit">
      <div className="bg-gold text-ink">
        <div className={`${WRAP} flex h-11 items-center justify-between text-sm`}>
          <span>The Mitch Protocol opens January 1</span>
          <ClickLink href="#waitlist" click="waitlist-top-bar" className="home-bar-link">
            Join waitlist
          </ClickLink>
        </div>
      </div>

      {/* First screen: on a phone, both free guides, the waitlist and every social fit above the fold. */}
      <section className="mx-auto w-full max-w-[1120px] lg:grid lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-x-16 lg:px-10 lg:py-14">
        <div className="relative h-[230px] w-full sm:h-[420px] lg:order-2 lg:aspect-[39/29] lg:h-auto lg:overflow-hidden lg:rounded-[10px]">
          <Image
            src="/mitch-hero.webp"
            alt="Mitch smiling with a friend on a night out"
            fill
            priority
            unoptimized
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <div className="flex flex-col gap-2 px-5 pt-4 lg:gap-4 lg:px-0 lg:pt-0">
            <h1 className="text-[46px] font-extrabold leading-none tracking-[-0.035em] lg:text-[84px]">I&apos;m Mitch.</h1>
            <p className="max-w-[26em] text-lg leading-[1.35] lg:text-[22px]">
              I teach you how to turn people you meet into real friends.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 px-5 pt-4 sm:max-w-[420px] lg:px-0 lg:pt-8">
            <ClickLink href={FORMULA.link} click="formula-top" className="home-btn home-btn-gold">
              Get the free conversation formula
            </ClickLink>
            <ClickLink href={FRAMEWORK.link} click="framework-top" className="home-btn home-btn-gold">
              Get the free friendship framework
            </ClickLink>
            <ClickLink href="#waitlist" click="waitlist-top" className="home-btn home-btn-line">
              Join the waitlist
            </ClickLink>
          </div>
          <ul className="grid grid-cols-4 gap-1 px-3 pt-2.5 sm:max-w-[436px] lg:-mx-2 lg:px-0 lg:pt-5">
            {SOCIALS.map(({ id, name, href, Icon }) => (
              <li key={id}>
                <ClickLink href={href} click={`${id}-top`} className="home-social">
                  <Icon size={24} />
                  <span>{name}</span>
                </ClickLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${SPLIT} pt-16 lg:py-24`}>
        <div className="flex flex-col gap-5">
          <h2 className="home-h2">What&apos;s in the free formula</h2>
          <p className="home-p">
            Five moves, in order. It takes you from hello to making a plan with someone. No email needed.
          </p>
        </div>
        <div>
          <ol className="mb-5">
            {MOVES.map(([name, what]) => (
              <li key={name} className="home-rule grid grid-cols-[84px_1fr] items-baseline gap-3 py-3.5 lg:grid-cols-[120px_1fr]">
                <strong className="text-[21px] font-bold tracking-[-0.01em]">{name}</strong>
                <span className="home-muted text-base leading-[1.45]">{what}</span>
              </li>
            ))}
          </ol>
          <ClickLink href={FORMULA.link} click="formula-list" className="home-btn home-btn-gold sm:max-w-[420px]">
            Get the free conversation formula
          </ClickLink>
        </div>
      </section>

      <section className="mt-16 bg-ink2 py-12 lg:mt-0 lg:py-24">
        <div className={SPLIT}>
          <div className="flex flex-col gap-5">
            <h2 className="home-h2">Which one sounds like you?</h2>
            <p className="home-p">Tap it and you get the free guide for it.</p>
            <Link href="/guides" className="home-link hidden self-start lg:inline-flex">
              See all the free guides
            </Link>
          </div>
          <ul className="flex flex-col gap-[18px]">
            {SOUNDS_LIKE.map((item) => (
              <li key={item.guide.id}>
                <ClickLink href={item.guide.link} click={`guide-${item.guide.id}`} className="home-chat">
                  <span className="home-chat-them">{item.line}</span>
                  <span className="home-chat-guide">{item.guide.title}</span>
                </ClickLink>
              </li>
            ))}
          </ul>
          <Link href="/guides" className="home-link justify-self-start lg:hidden">
            See all the free guides
          </Link>
        </div>
      </section>

      <section id="waitlist" className={`${SPLIT} py-14 lg:py-24`}>
        <div className="flex flex-col gap-4">
          <h2 className="home-h2">The Mitch Protocol opens Friday, January 1</h2>
          <p className="home-p">
            My full system for turning people you meet into real friends. The waitlist hears first.
          </p>
        </div>
        <WaitlistForm source="home" focusOnHash look="home" />
      </section>

      <section className="bg-ink2 py-14 lg:py-24">
        <div className={`${SPLIT} lg:items-center`}>
          <Image
            src={PODCAST.cover}
            alt={PODCAST.coverAlt}
            width={900}
            height={900}
            unoptimized
            className="h-auto w-full max-w-[420px] rounded-[10px]"
          />
          <div className="flex flex-col gap-4 lg:gap-5">
            <h2 className="home-h2">{PODCAST.name}</h2>
            <p className="home-p">{PODCAST.about}</p>
            <ListenButtons place="home" />
            <Link href="/podcast" className="home-link self-start">
              See the podcast page
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-24">
        <div className={SPLIT}>
          <h2 className="home-h2">I had to learn this too</h2>
          <div className="flex flex-col gap-3.5">
            <p className="home-p">
              I put thousands of hours into practicing with people and studying the psychology behind it. Now I
              teach the parts that worked.
            </p>
            <Link href="/about" className="home-link self-start">
              Read my story
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ink2 py-14 lg:py-24">
        <div className={SPLIT}>
          <h2 className="home-h2">Follow along</h2>
          <ul>
            {SOCIALS.map(({ id, name, handle, href, Icon }) => (
              <li key={id} className="home-rule">
                <ClickLink href={href} click={`${id}-bottom`} className="home-follow">
                  <Icon size={24} />
                  <span>{name}</span>
                  <span className="home-muted text-[15px] font-normal">{handle}</span>
                </ClickLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="home-rule">
        <div className={`${WRAP} pb-7 pt-4`}>
          <div className="flex justify-between lg:justify-start lg:gap-10">
            <ClickLink href="/ugc" click="brands" className="home-link">
              Brands: work with me
            </ClickLink>
            <ClickLink href={`mailto:${UGC_EMAIL}`} click="contact" className="home-link">
              Contact
            </ClickLink>
          </div>
          <nav aria-label="More pages" className="mt-3 flex flex-wrap gap-x-6">
            {MORE_PAGES.map((p) => (
              <Link key={p.href} href={p.href} className="link-muted inline-flex min-h-[44px] items-center text-[15px]">
                {p.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
