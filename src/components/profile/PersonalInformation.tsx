"use client"
import { Check, ShieldCheck, UserRound } from "lucide-react";
import ProfileField from "./ProfileField";
import { useActionState } from "react";

type User = {
    name:string,
    email:string,
    address:string,
    phoneNumber:string
}
type PersonalInformationProps ={
    user:User
}

function PersonalInformation({user}: PersonalInformationProps) {
    const { name, email, address, phoneNumber} = user;
    const [ state, formAction, isPedding ] = useActionState()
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

      <form className="grid gap-x-5 gap-y-5 sm:grid-cols-2 sm:gap-y-6">
        <ProfileField
          id="full-name"
          label="Full name"
          value={name}
          autoComplete="name"
        />
        <ProfileField
          id="email-address"
          label="Email address"
          value={email}
          type="email"
          autoComplete="email"
        />
        <ProfileField
          id="phone-number"
          label="Phone number"
          value={phoneNumber}
          type="tel"
          autoComplete="tel"
        />
        <ProfileField
          id="delivery-address"
          label="Delivery address"
          value={address}
          autoComplete="street-address"
          wide
        />
      </form>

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

export default PersonalInformation
