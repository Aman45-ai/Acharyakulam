
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const Button = ({
  children,
  to,
  href,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
  disabled = false,
  showIcon = false,
}) => {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B77932] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  const variants = {
    primary:
      "bg-[#A96D32] text-white hover:bg-[#875224] shadow-sm hover:shadow-md",
    secondary:
      "border border-[#A96D32] text-[#875224] hover:bg-[#F8EFE1]",
    dark:
      "bg-[#38271D] text-white hover:bg-[#523B2B]",
    light:
      "bg-[#F8EFE1] text-[#875224] hover:bg-[#F0E2CE]",
  };

  const classes = `${baseClasses} ${variants[variant] || variants.primary} ${className}`;

  const content = (
    <>
      {children}
      {showIcon && <ArrowUpRight size={17} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {content}
    </button>
  );
};

export default Button;
