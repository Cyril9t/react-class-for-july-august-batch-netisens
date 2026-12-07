export default function AuthButton({
  children,
  type = "submit",
}) {
  return (
    <button
      type={type}
      className="w-full rounded-xl bg-purple-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-900 focus-visible:ring-offset-2 active:scale-[0.99]"
    >
      {children}
    </button>
  );
}
