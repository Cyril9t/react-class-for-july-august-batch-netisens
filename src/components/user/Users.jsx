import { ProfileDetail } from "./ProfileDetails";
import { StatusBadge } from "./StatusBadge";
import { CalendarDays, Ellipsis, Mail, Phone } from "lucide-react";


export default function UserCard({ user }) {

  const fullName = [user.firstName, user.lastName].join(" ");

  // const joinedDate = user.birthDate ? new Intl.DateTimeFormat("en", {
  //       year: "numeric",
  //       month: "short",
  //       day: "numeric",
  //     }).format(new Date(`${user.joinedAt}T00:00:00`))
  //   : "Not provided";

  return (
    <article className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <img
            src={user.image}
            alt={`${fullName} profile`}
            className="h-14 w-14 shrink-0 rounded-full border border-slate-200 object-cover"
            loading="lazy"
          />
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold text-slate-900">
              {fullName}
            </h2>
            <p className="mt-0.5 truncate text-sm text-slate-500">{user.company.department}</p>
          </div>
        </div>
        <button
          type="button"
          aria-label={`More actions for ${fullName}`}
          className="-mr-2 -mt-2 rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-purple-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-900"
        >
          <Ellipsis aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <StatusBadge status={user.status} />
        <span className="text-xs font-medium text-slate-500">{user.company.title}</span>
      </div>

      <div className="mt-4 space-y-3">
        <ProfileDetail icon={Mail}>{user.email}</ProfileDetail>
        <ProfileDetail icon={Phone}>{user.phone}</ProfileDetail>
        <ProfileDetail icon={CalendarDays}>BirthDate {user.birthDate}</ProfileDetail>
      </div>
    </article>
  );
}
