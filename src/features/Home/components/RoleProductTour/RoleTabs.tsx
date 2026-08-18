import type { RoleId, RoleItem } from "./types";

type RoleTabsProps = {
  roles: RoleItem[];
  activeId: RoleId;
  onChange: (id: RoleId) => void;
};

export const RoleTabs = ({ roles, activeId, onChange }: RoleTabsProps) => {
  return (
    <div
      role="tablist"
      aria-label="نقش‌های پلتفرم GeekTest"
      className="
        -mx-4 flex gap-2 overflow-x-auto px-4 pb-1
        [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
        sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0
      "
    >
      {roles.map((role) => {
        const Icon = role.icon;
        const isActive = role.id === activeId;

        return (
          <button
            key={role.id}
            type="button"
            role="tab"
            id={`role-tab-${role.id}`}
            aria-selected={isActive}
            aria-controls={`role-panel-${role.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(role.id)}
            className={`
              inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl
              px-3.5 py-2.5 text-xs font-bold transition-all duration-200
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-offset-2 sm:px-4 sm:text-sm
              ${role.accent.ring}
              ${
                isActive
                  ? `${role.accent.solid} text-white shadow-sm`
                  : "border border-slate-200 bg-white text-slate-600 hover:border-[#169976]/25 hover:text-[#137a5e]"
              }
            `}
          >
            <Icon size={15} strokeWidth={2.2} aria-hidden="true" />
            {role.label}
          </button>
        );
      })}
    </div>
  );
};
