export default function GoogleButton() {
  return (
    <button
      type="button"
      className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-900 focus-visible:ring-offset-2"
    >
      <svg viewBox="0 0 48 48" className="h-4 w-4">
        <path
          fill="#FFC107"
          d="M43.6 24.5c0-1.5-.1-2.9-.4-4.3H24v8.1h11a9.4 9.4 0 0 1-4.1 6.2v5.2h6.7c3.9-3.6 6-8.9 6-15.2Z"
        />
        <path
          fill="#34A853"
          d="M24 44c5.5 0 10.1-1.8 13.4-4.8l-6.7-5.2c-1.8 1.2-4 2-6.7 2-5.1 0-9.4-3.4-10.9-8H6.2v5.4A20 20 0 0 0 24 44Z"
        />
        <path
          fill="#4285F4"
          d="M13.1 28c-.4-1.2-.7-2.6-.7-4s.2-2.8.7-4v-5.4H6.2A20 20 0 0 0 4 24c0 3.2.8 6.3 2.2 9.4l6.9-5.4Z"
        />
        <path
          fill="#EA4335"
          d="M24 12c3 0 5.6 1 7.7 3l5.8-5.8C34 5.9 29.4 4 24 4A20 20 0 0 0 6.2 14.6l6.9 5.4c1.5-4.6 5.8-8 10.9-8Z"
        />
      </svg>

      Continue with Google
    </button>
  );
}
