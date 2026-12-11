import {Camera, UserRound } from "lucide-react";
import Image from "next/image";

type ProfileAvatarProps = {
  size?: "small" | "large",
  imageUrl?: string
}

export default function ProfileAvatar({size = "large", imageUrl}: ProfileAvatarProps) {
  const isLarge = size === "large";

  return (
    <div
      className={`relative grid shrink-0 place-items-center rounded-full bg-[#e8eee4] text-[#526b4c] ${
        isLarge ? "size-24 sm:size-28" : "size-17"
      }`}
      aria-label={`Default profile picture for`}
      role="img"
    >
     { imageUrl ? (
      <Image alt="profile picture" fill src={imageUrl} className="rounded-full object-cover" />
     )
     : (<UserRound
        className={isLarge ? "size-11 stroke-[1.2]" : "size-8 stroke-[1.3]"}
        aria-hidden="true"
      />)}
      {isLarge && (
        <span className="absolute -right-0.5 bottom-0 grid size-9 place-items-center rounded-full border-[3px] border-white bg-[#b94f39] text-white shadow-sm">
          <Camera size={15} strokeWidth={2} aria-hidden="true" />
        </span>
      )}
    </div>
 );
}