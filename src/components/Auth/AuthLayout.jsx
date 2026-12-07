export default function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F9FB] px-4 py-8 text-slate-900 sm:px-6 sm:py-12">
      <section className="w-full max-w-[440px] rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">

        {/* Logo */}
        <div className="mb-3 flex justify-center">
          <div className="flex h-12 w-12 items-center
            justify-center rounded-full">

            <svg
              viewBox="0 0 48 48"
            className="h-9 w-9 text-purple-900"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <circle
                cx="24"
                cy="24"
                r="14"
                strokeDasharray="3 6"
              />
              <circle
                cx="24"
                cy="24"
                r="4"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </div>
        </div>

        <div className="mb-7 text-center">
          <h1 className="text-center text-3xl font-serif font-bold tracking-tight text-slate-900">
            {title}
          </h1>

          <p className="mt-2 text-sm leading-5 text-slate-600">
            {subtitle}
          </p>
        </div>

        {children}

        <div className="mt-7 text-center text-sm text-slate-600">
          {footer}
        </div>
      </section>
    </main>
  );
}
