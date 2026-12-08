import NavIcon from "./NavIcon";

const navigationItems = [
  { id: "feed", label: "Feed" },
  { id: "create", label: "Create Post" },
];

export default function Sidebar({ activePage, onPageChange }) {
  return (
    <aside className="flex w-full flex-col border-b border-slate-200 bg-white px-4 py-3 sm:px-6 lg:fixed lg:inset-y-0 lg:z-30 lg:w-64 lg:border-b-0 lg:border-r lg:px-6 lg:py-7">
      <a
        className="flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
        href="#"
        aria-label="Postly home"
        onClick={(event) => {
          event.preventDefault();
          onPageChange("feed");
        }}
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-violet-700 text-lg font-bold text-white lg:size-10">
          P
        </span>
        <span className="text-lg font-semibold tracking-tight text-slate-950">
          Postly
        </span>
      </a>

      <p className="mb-2 mt-5 hidden pxa-3 text-xs font-semibold uppercase tracking-wider text-slate-400 lg:block">
        Menu
      </p>
      <nav
        aria-label="Main navigation"
        className="mt-3 flex gap-2 lg:mt-0 lg:flex-col lg:gap-1"
      >
        {navigationItems.map((item) => {
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => onPageChange(item.id)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 lg:flex-none lg:justify-start lg:gap-3 ${
                isActive
                  ? "bg-violet-50 text-violet-800"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              }`}
            >
              <NavIcon type={item.id} />
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto hidden items-center gap-3 rounded-2xl bg-slate-50 p-4 lg:flex">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-semibold text-amber-800">
          U
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">Usman</p>
          <p className="truncate text-xs text-slate-500">Welcome back</p>
        </div>
      </div>
    </aside>
  );
}
