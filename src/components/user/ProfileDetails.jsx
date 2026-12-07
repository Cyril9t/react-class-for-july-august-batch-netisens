
export function ProfileDetail({ icon: Icon, children }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5 text-sm text-slate-600">
      <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400" />
      <span className="truncate">{children}</span>
    </div>
  );
}

