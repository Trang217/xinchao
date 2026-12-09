import { Camera, ImagePlus } from "lucide-react";
import ProfileAvatar from "./ProfileAvatar";

export default function ProfilePhotoCard() {
  return (
    <section
      aria-labelledby="profile-photo-heading"
      className="rounded-xl border border-[#e8e2d7] bg-white p-5 shadow-[0_8px_24px_rgba(37,53,44,0.035)] sm:p-7"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
        <div className="flex min-w-0 flex-1 items-center gap-5 sm:gap-6">
          <ProfileAvatar />
          <div className="min-w-0">
            <h2
              id="profile-photo-heading"
              className="font-[Georgia,serif] text-[19px] text-[#25352c] sm:text-[22px]"
            >
              Your profile photo
            </h2>
            <p className="mt-1 text-[11px] leading-relaxed text-[#72796f]">
              Add a little personality to your account. Your photo will appear
              alongside your orders.
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-start gap-3 rounded-lg border border-dashed border-[#d9dfd3] bg-[#fbfcf9] px-4 py-4 sm:max-w-61.25 sm:items-center sm:px-5 sm:py-5">
          <div className="flex items-center gap-3 sm:flex-col sm:text-center">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#526b4c] shadow-sm">
              <ImagePlus size={17} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <p className="text-[11px] leading-relaxed text-[#72796f]">
              <span className="mt-0.5 block text-[10px] text-[#a0a49b]">
                PNG or JPG · up to 5 MB
              </span>
            </p>
          </div>
          <button
            type="button"
            className="inline-flex min-h-9 items-center gap-2 rounded-md border border-[#dce3d6] bg-white px-3.5 text-[10px] font-semibold text-[#526b4c] shadow-sm transition hover:border-[#526b4c] hover:bg-[#f5f7f2]"
          >
            <Camera size={14} aria-hidden="true" />
            Change photo
          </button>
        </div>
      </div>
    </section>
  );
}
