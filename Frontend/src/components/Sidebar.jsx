
import { NavLink } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const Sidebar = ({
  title = "Explore",
  items = [],
}) => {
  return (
    <aside className="h-fit overflow-hidden rounded-2xl border border-[#E9DFD1] bg-white">
      <div className="bg-[#38271D] px-5 py-4">
        <h3 className="font-serif text-lg font-semibold text-white">
          {title}
        </h3>
      </div>

      <nav aria-label={title} className="p-3">
        <ul className="space-y-1">
          {items.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${
                    isActive
                      ? "bg-[#F8EFE1] font-semibold text-[#8B5524]"
                      : "text-[#594738] hover:bg-[#FBF6EF] hover:text-[#8B5524]"
                  }`
                }
              >
                <span>{item.label}</span>
                <ChevronRight size={16} className="shrink-0" />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
