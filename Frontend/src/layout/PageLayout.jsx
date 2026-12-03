import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import navigation from "../data/navigation";

const PageLayout = ({ title, eyebrow, description, children, sidebarItems }) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const parentSection = navigation.find((item) => item.path === currentPath || item.children?.some((child) => child.path === currentPath));
  const currentPage = navigation.flatMap((item) => [item, ...(item.children || [])]).find((item) => item.path === currentPath);
  const pageTitle = title || currentPage?.title || "Page";
  const siblings = sidebarItems || parentSection?.children || [];

  return (
    <main className="min-h-screen bg-[#FFFAF2]">
      <section className="border-b border-[#DFC3A6] bg-[#FFF0DF]">
        <div className="mx-auto max-w-310 px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7A3A25]">
            <Link to="/" className="hover:text-[#A83D06]">Home</Link>
            {parentSection && parentSection.path !== "/" && <><ChevronRight size={14} />{parentSection.path === currentPath ? <span aria-current="page">{pageTitle}</span> : <Link to={parentSection.path} className="hover:text-[#A83D06]">{parentSection.title}</Link>}</>}
            {parentSection && parentSection.path !== currentPath && <><ChevronRight size={14} /><span aria-current="page">{pageTitle}</span></>}
          </nav>
          {eyebrow && <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#A83D06]">{eyebrow}</p>}
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-[-.045em] text-[#572014] sm:text-5xl">{pageTitle}</h1>
          {description && <p className="mt-5 max-w-2xl text-base leading-8 text-[#46352B]">{description}</p>}
        </div>
      </section>
      <section className="mx-auto max-w-310 px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className={`grid gap-9 ${siblings.length ? "lg:grid-cols-[270px_minmax(0,1fr)]" : "grid-cols-1"}`}>
          {siblings.length > 0 && <aside className="h-fit rounded-[20px] border border-[#DFC3A6] bg-white p-5 lg:sticky lg:top-32"><h2 className="mb-4 border-b border-[#DFC3A6] pb-4 text-lg font-extrabold text-[#572014]">{parentSection?.title || pageTitle}</h2><nav aria-label="Section navigation"><ul className="space-y-1">{siblings.map((item) => <li key={item.path}><NavLink to={item.path} className={({ isActive }) => `flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold ${isActive ? "bg-[#FFF0DF] text-[#A83D06]" : "text-[#46352B] hover:bg-[#FFF0DF]"}`}>{item.title}<ChevronRight size={15} /></NavLink></li>)}</ul></nav></aside>}
          <div className="min-w-0">{children}</div>
        </div>
      </section>
    </main>
  );
};

export default PageLayout;
