import { Eye, EyeOff } from "lucide-react";
import ProfileField from "./ProfileField";

export default function PasswordField({ id, label, icon }: { id: string, label: string, icon: "eye" | "eye-off" }) {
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
