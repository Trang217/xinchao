import { Suspense } from "react";
import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import {
  ArrowUpRight,
  Camera,
  Check,
  Eye,
  EyeOff,
  ImagePlus,
  LockKeyhole,
  LogOut,
  Package,
  ShieldCheck,
  UserRound,
} from "lucide-react";

function ProfileAvatar({ size = "large" }: { size?: "small" | "large" }) {
  const isLarge = size === "large";

  return (
    <div
      className={`relative grid shrink-0 place-items-center rounded-full bg-[#e8eee4] text-[#526b4c] ${
        isLarge ? "size-24 sm:size-28" : "size-17"
      }`}
      aria-label={`Default profile picture for`}
      role="img"
    >
      <UserRound
        className={isLarge ? "size-11 stroke-[1.2]" : "size-8 stroke-[1.3]"}
        aria-hidden="true"
      />
      {isLarge && (
        <span className="absolute -right-0.5 bottom-0 grid size-9 place-items-center rounded-full border-[3px] border-white bg-[#b94f39] text-white shadow-sm">
          <Camera size={15} strokeWidth={2} aria-hidden="true" />
        </span>
      )}
    </div>
  );
}

function ProfileField({
  id,
  label,
  value,
  type = "text",
  autoComplete,
  wide = false,
}: {
  id: string;
  label: string;
  value?: string;
  type?: string;
  autoComplete?: string;
  wide?: boolean;
}) {
  return (
    <div className={`flex min-w-0 flex-col gap-2 ${wide ? "sm:col-span-2" : ""}`}>
      <label
        htmlFor={id}
        className="text-[11px] font-semibold tracking-[0.01em] text-[#414c43]"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        defaultValue={value}
        autoComplete={autoComplete}
        placeholder={type === "password" ? "Enter your new password" : undefined}
        className="h-12 w-full rounded-md border border-[#e8e2d7] bg-[#fffefa] px-4 pr-11 text-[13px] text-[#25352c] outline-none transition placeholder:text-[#a4a69e] focus:border-[#526b4c] focus:ring-4 focus:ring-[#526b4c]/10"
      />
    </div>
  );
}

function PasswordField({
  id,
  label,
  icon,
}: {
  id: string;
  label: string;
  icon: "eye" | "eye-off";
}) {
  const VisibilityIcon = icon === "eye" ? Eye : EyeOff;

  return (
    <div className="relative">
      <ProfileField id={id} label={label} type="password" autoComplete="new-password" />
      <span className="pointer-events-none absolute right-4 bottom-3.5 text-[#899086]">
        <VisibilityIcon size={17} strokeWidth={1.7} aria-hidden="true" />
      </span>
    </div>
  );
}

function AccountNavigation() {
  return (
    <nav
      aria-label="Account navigation"
      className="rounded-xl border border-[#e8e2d7] bg-white p-2.5 shadow-[0_8px_24px_rgba(37,53,44,0.035)] sm:p-3"
    >
      <p className="px-3 pb-2 pt-2 text-[9px] font-bold uppercase tracking-[0.19em] text-[#92978e]">
        Account menu
      </p>
      <div className="grid grid-cols-3 gap-1 sm:grid-cols-1">
        <button
          type="button"
          aria-current="page"
          className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#edf1e9] px-2 text-[11px] font-semibold text-[#526b4c] sm:justify-start sm:gap-3 sm:px-3 sm:text-[12px]"
        >
          <UserRound size={17} strokeWidth={1.8} aria-hidden="true" />
          <span>My Profile</span>
          <span className="ml-auto hidden size-1.5 rounded-full bg-[#b94f39] sm:block" />
        </button>
        <button
          type="button"
          className="flex min-h-11 items-center justify-center gap-2 rounded-lg px-2 text-[11px] font-medium text-[#687066] transition hover:bg-[#fbf8f1] hover:text-[#25352c] sm:justify-start sm:gap-3 sm:px-3 sm:text-[12px]"
        >
          <Package size={17} strokeWidth={1.7} aria-hidden="true" />
          <span>My Orders</span>
          <ArrowUpRight
            size={14}
            className="ml-auto hidden text-[#a6aaa1] sm:block"
            aria-hidden="true"
          />
        </button>
        <button
          type="button"
          className="flex min-h-11 items-center justify-center gap-2 rounded-lg px-2 text-[11px] font-medium text-[#9b5948] transition hover:bg-[#fbf3ef] sm:justify-start sm:gap-3 sm:px-3 sm:text-[12px]"
        >
          <LogOut size={17} strokeWidth={1.7} aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-[#b94f39]">
        {eyebrow}
      </p>
      <h2 className="font-[Georgia,serif] text-[24px] font-normal leading-tight tracking-[-0.7px] text-[#25352c] sm:text-[27px]">
        {title}
      </h2>
      <p className="mt-2 text-[12px] leading-relaxed text-[#72796f]">
        {description}
      </p>
    </div>
  );
}

function ProfilePhotoCard() {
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

function PersonalInformation() {
  return (
    <section
      id="profile-details"
      aria-labelledby="personal-information-heading"
      className="rounded-xl border border-[#e8e2d7] bg-white p-5 shadow-[0_8px_24px_rgba(37,53,44,0.035)] sm:p-7"
    >
      <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#f0ece4] pb-5">
        <div>
          <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-[#b94f39]">
            The essentials
          </p>
          <h2
            id="personal-information-heading"
            className="font-[Georgia,serif] text-[24px] font-normal tracking-[-0.7px] text-[#25352c] sm:text-[27px]"
          >
            Personal information
          </h2>
          <p className="mt-2 text-[12px] leading-relaxed text-[#72796f]">
            Keep your details up to date for a smoother order.
          </p>
        </div>
        <span className="mt-1 hidden size-9 shrink-0 place-items-center rounded-full bg-[#f7f4ed] text-[#526b4c] sm:grid">
          <UserRound size={16} aria-hidden="true" />
        </span>
      </div>

      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2 sm:gap-y-6">
        <ProfileField
          id="full-name"
          label="Full name"
          value=""
          autoComplete="name"
        />
        <ProfileField
          id="email-address"
          label="Email address"
          value=""
          type="email"
          autoComplete="email"
        />
        <ProfileField
          id="phone-number"
          label="Phone number"
          value=""
          type="tel"
          autoComplete="tel"
        />
        <ProfileField
          id="delivery-address"
          label="Delivery address"
          value=""
          autoComplete="street-address"
          wide
        />
      </div>

      <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[#f0ece4] pt-5 sm:flex-row sm:items-center">
        <p className="flex items-center gap-1.5 text-[10px] text-[#92978e]">
          <ShieldCheck size={14} className="text-[#71866a]" aria-hidden="true" />
          Your information stays private and secure.
        </p>
        <button
          type="button"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#b94f39] px-5 text-[11px] font-semibold text-[#fffaf3] shadow-[0_5px_12px_rgba(185,79,57,0.16)] transition hover:-translate-y-0.5 hover:bg-[#9f3f2d]"
        >
          Save changes
          <Check size={15} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

function ChangePassword() {
  return (
    <section
      aria-labelledby="change-password-heading"
      className="rounded-xl border border-[#e8e2d7] bg-white p-5 shadow-[0_8px_24px_rgba(37,53,44,0.035)] sm:p-7"
    >
      <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#f0ece4] pb-5">
        <div>
          <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-[#b94f39]">
            Keep it safe
          </p>
          <h2
            id="change-password-heading"
            className="font-[Georgia,serif] text-[24px] font-normal tracking-[-0.7px] text-[#25352c] sm:text-[27px]"
          >
            Change password
          </h2>
          <p className="mt-2 text-[12px] leading-relaxed text-[#72796f]">
            Choose a password you haven&apos;t used before.
          </p>
        </div>
        <span className="mt-1 hidden size-9 shrink-0 place-items-center rounded-full bg-[#f7f4ed] text-[#526b4c] sm:grid">
          <ShieldCheck size={16} aria-hidden="true" />
        </span>
      </div>

      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <PasswordField id="new-password" label="New password" icon="eye" />
        <PasswordField
          id="confirm-new-password"
          label="Confirm new password"
          icon="eye-off"
        />
      </div>

      <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[#f0ece4] pt-5 sm:flex-row sm:items-center">
        <p className="flex items-center gap-1.5 text-[10px] text-[#92978e]">
          <LockKeyhole
            size={13}
            className="text-[#71866a]"
            aria-hidden="true"
          />
          Use at least 8 characters for a stronger password.
        </p>
        <button
          type="button"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#dce3d6] bg-white px-5 text-[11px] font-semibold text-[#526b4c] transition hover:bg-[#f5f7f2]"
        >
          Update password
          <ArrowUpRight size={14} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export default function ProfilePage() {
  return (
    <>
      <Suspense fallback={<div className="h-22 bg-[#fbf8f1]" aria-hidden="true" />}>
        <Header />
      </Suspense>
      <main className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_90%_0%,rgba(82,107,76,0.08),transparent_28%),#fbf8f1] px-[5%] pb-16 pt-9 sm:pb-20 sm:pt-12 lg:px-[6.25%]">
        <span
          className="pointer-events-none absolute -right-10 top-4 -z-10 font-[Georgia,serif] text-[210px] leading-none text-[#526b4c]/[0.035] sm:right-[4%] sm:text-[280px]"
          aria-hidden="true"
        >
          ✳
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

            <div className="flex min-w-0 flex-col gap-5">
              <ProfilePhotoCard />
              <PersonalInformation />
              <ChangePassword />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
