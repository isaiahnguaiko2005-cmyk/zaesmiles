import ClickLink from "@/components/ClickLink";
import { SpotifyIcon, YouTubeIcon } from "@/components/SocialIcons";
import { PODCAST } from "@/data/podcast";

/** YouTube and Spotify together. Spotify stays a plain note until its page is public. */
export default function ListenButtons({ place }: { place: string }) {
  return (
    <div className="flex w-full flex-col gap-2.5 sm:max-w-[420px]">
      <ClickLink href={PODCAST.youtube} click={`podcast-youtube-${place}`} className="home-btn home-btn-gold gap-2.5">
        <YouTubeIcon size={22} />
        Watch on YouTube
      </ClickLink>
      {PODCAST.spotifyLive ? (
        <ClickLink href={PODCAST.spotify} click={`podcast-spotify-${place}`} className="home-btn home-btn-gold gap-2.5">
          <SpotifyIcon size={22} />
          Listen on Spotify
        </ClickLink>
      ) : (
        <p className="home-muted flex min-h-[48px] items-center justify-center gap-2.5 text-base">
          <SpotifyIcon size={20} />
          Spotify opens with episode 1
        </p>
      )}
    </div>
  );
}
