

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

export default ProfileField
