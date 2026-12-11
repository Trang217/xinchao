import PasswordField from './PasswordField';
import { ArrowUpRight, LockKeyhole, ShieldCheck } from 'lucide-react';

function ChangePassword({userPassword}:{userPassword:string}) {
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

export default ChangePassword
