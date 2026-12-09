import { Suspense } from "react";
import { requireLogin } from "@/lib/auth";
import ChangePassword from "@/components/profile/ChangePassword";
import ProfilePhotoCard from "@/components/profile/ProfilePhotoCard";
import AccountNavigation from "@/components/profile/AccountNavigation";
import PersonalInformation from "@/components/profile/PersonalInformation";

export default async function ProfilePage() {
   return (
    <div className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_90%_0%,rgba(82,107,76,0.08),transparent_28%),#fbf8f1] px-[5%] pb-16 pt-9 sm:pb-20 sm:pt-12 lg:px-[6.25%]">
      <span
        className="pointer-events-none absolute -right-10 top-4 -z-10 font-[Georgia,serif] text-[210px] leading-none text-[#526b4c]/[0.035] sm:right-[4%] sm:text-[280px]"
        aria-hidden="true"
      > ✳
      </span>
      <div className="mx-auto w-full max-w-295">
        <div className="mb-7 sm:mb-9">
          <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#b94f39]">
            YOUR XINCHAO ACCOUNT
          </p>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-[Georgia,serif] text-[38px] font-normal leading-[1.08] tracking-[-1.5px] text-[#25352c] sm:text-[48px]">
                My Profile
              </h1>
              <p className="mt-2.5 max-w-lg text-[12px] leading-relaxed text-[#72796f] sm:text-[13px]">
                Manage your personal information and preferences.
              </p>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6">
          <div className="flex flex-col gap-4 lg:sticky lg:top-6">
            <AccountNavigation />
            <div className="hidden overflow-hidden rounded-xl border border-[#e8e2d7] bg-[#f1eee4] p-5 lg:block">
              <span className="mb-3 grid size-9 place-items-center rounded-full bg-white/80 text-[#b94f39]">
                <span className="font-[Georgia,serif] text-[19px] leading-none">
                  ✳
                </span>
              </span>
              <p className="font-[Georgia,serif] text-[17px] leading-snug text-[#344237]">
                Good food,
                <br />
                good to see you.
              </p>
              <p className="mt-2 text-[10px] leading-relaxed text-[#72796f]">
                Your favorite little corner of Vietnam is always here.
              </p>
            </div>
          </div>
        
          <Suspense fallback={<div>Loading profile...</div>}>
            <ProfileContent/>
          </Suspense>
        </div>
      </div>
    </div>
  );
}

async function ProfileContent() {
  await requireLogin();
  return (
    <div className="flex min-w-0 flex-col gap-5">
      <ProfilePhotoCard />
      <PersonalInformation />
      <ChangePassword />
    </div>
  )
}


