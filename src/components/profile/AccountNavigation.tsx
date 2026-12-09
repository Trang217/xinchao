import { ArrowUpRight, LogOut, Package, UserRound } from "lucide-react";

export default function AccountNavigation() {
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