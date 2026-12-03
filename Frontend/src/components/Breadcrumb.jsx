
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const Breadcrumb = ({ items = [] }) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-[#806D5B] sm:text-sm">
        <li>
          <Link
            to="/"
            className="flex items-center gap-1 transition-colors hover:text-[#A96D32]"
            aria-label="Home"
          >
            <Home size={14} />
            Home
          </Link>
        </li>

        {items.map((item, index) => (
          <li
            key={`${item.label}-${index}`}
            className="flex items-center gap-2"
          >
            <ChevronRight size={14} className="shrink-0 text-[#B9A895]" />

            {item.path && index !== items.length - 1 ? (
              <Link
                to={item.path}
                className="transition-colors hover:text-[#A96D32]"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className="font-medium text-[#38271D]"
                aria-current="page"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
