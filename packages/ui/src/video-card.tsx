"use client";

import { useState } from "react";
import { VideoModal } from './modals';
import Image from "next/image";

interface VideoCardProps {
  title: string;
  description: string;
  duration: string;
  url: string;
  thumbnail: string;
}

export function VideoCard({
  title,
  description,
  duration,
  url,
  thumbnail,
}: VideoCardProps) {
  const [open, setOpen] = useState(false);

  const isYouTubePlaylist = url.includes("youtube.com/playlist?list=");

  const handleVideoClick = () => {
    if (isYouTubePlaylist) {
      window.open(url, "_blank");
    } else {
      setOpen(true);
    }
  };

  return (
    <>
      <div className="flex md:flex-row flex-col items-start md:space-x-4 mt-4">
        <div className="relative w-64 h-36">
          <button
            onClick={handleVideoClick}
            className="relative w-full h-full"
          >
            <Image
              src={thumbnail}
              alt={title}
              width={10}
              height={10}
              className="w-full h-full object-cover rounded-md"
            />
            <span className="absolute bottom-1 left-1 bg-black/70 text-white text-xs px-1 rounded">
              {duration}
            </span>
            <span className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-md text-2xl text-white">
              ▶
            </span>
          </button>
        </div>
        <div className="max-w-md my-3 md:my-0">
          <h3 className="font-medium">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>

      {!isYouTubePlaylist && (
        <VideoModal
          videoUrl={url}
          title={title}
          isOpen={open}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
