// components/Video/index.tsx
import YouTubeEmbed from "@/shared/youtube";
import "./index.scss";
import Link from "next/link";

export interface VideoSectionProps {
  videoId: string;
  title: string;
  description: string;
  FreeConsult?:string;
}

export default function Video({
  videoId,
  title,
  description, FreeConsult
}: VideoSectionProps) {
  return (
    <section className="video-area pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="video-inner flex items-stretch">
          <div className="w-1/2">
            <YouTubeEmbed videoId={videoId} />
          </div>
          <div className="w-1/2 text-white video-description px-10 py-14">
            <h2 className="text-3xl font-bold text-white uppercase">{title}</h2>
            <div className="w-16 h-1 bg-white mr-auto mb-6 mt-2"></div>
            <p className="mb-3 text-[18px] leading-7">{description}</p>
{FreeConsult &&
            <Link
              href="/"
              rel="noopener noreferrer"
              className="bg-white rounded py-2 px-6 text-green-800 inline-block text-center"
              aria-label=""
            >
              {FreeConsult}
            </Link>
            }
          </div>
        </div>
      </div>
    </section>
  );
}
