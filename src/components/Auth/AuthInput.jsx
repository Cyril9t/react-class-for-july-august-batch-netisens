import { useState } from "react";

export default function AuthInput({
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  required = true,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="relative">
      <input
        type={
          isPassword && showPassword ? "text" : type
        }
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-purple-900 focus:ring-2 focus:ring-purple-900/15"
      />

      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500 transition hover:text-purple-900"
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      )}
    </div>
  );
}
