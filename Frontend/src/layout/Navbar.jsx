import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Download, Mail, Menu, Phone, X } from "lucide-react";
import navigation from "../data/navigation";
import notices from "../data/notices";
import schoolInfo from "../data/schoolInfo";
import siteUI from "../data/siteUI";

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const location = useLocation();
  const admissionNotice = notices.find((notice) => notice.isImportant && notice.link);
  const moreSection = navigation.find((item) => item.title === "More");
  const academicsSection = navigation.find((item) => item.title === "Academics");
  const noticesPage = moreSection?.children?.find((item) => item.path === "/events");
  const downloadsPage = academicsSection?.children?.find((item) => item.path === "/academics/school-calendar");

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileExpanded(null);
  };

  const isCurrent = (item) => location.pathname === item.path || item.children?.some((child) => location.pathname === child.path || location.pathname.startsWith(`${child.path}/`));

  return (
    <>
      <div className="bg-linear-to-r from-[#B94308] to-[#A93605] text-[#FFFAF2]">
        <div className="mx-auto flex max-w-330-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2 text-[10px] font-semibold sm:px-8 sm:text-[11px] lg:px-10">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={`tel:${schoolInfo.contact.phone[0].replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-2 hover:text-[#D9A441]"><Phone size={13} />{schoolInfo.contact.phone[0]}</a>
            <a href={`mailto:${schoolInfo.contact.email}`} className="hidden items-center gap-2 hover:text-[#D9A441] sm:inline-flex"><Mail size={13} />{schoolInfo.contact.email}</a>
          </div>
          <div className="flex items-center gap-5 uppercase tracking-[.12em]">
            <Link to={noticesPage?.path || "/events"} className="hover:text-[#D9A441]">{siteUI.utility.notices}</Link>
            <Link to={downloadsPage?.path || "/academics/school-calendar"} className="inline-flex items-center gap-1.5 hover:text-[#D9A441]"><Download size={12} />{siteUI.utility.downloads}</Link>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-[#DFC3A6] bg-[#FFFAF2]/98 shadow-[0_5px_22px_rgba(87,32,20,.06)]">
      <div className="mx-auto flex max-w-330 items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10">
        <Link to="/" onClick={closeMenus} className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94E08] focus-visible:ring-offset-2" aria-label={`${schoolInfo.name} home`}>
          <img src={schoolInfo.images.logo} alt={`${schoolInfo.name} logo`} className="h-12 w-12 shrink-0 object-contain sm:h-13.5 sm:w-13.5" onError={(event) => { event.currentTarget.style.display = "none"; }} />
          <span className="min-w-0">
            <span className="block truncate text-[18px] font-extrabold leading-tight tracking-[-.04em] text-[#572014] sm:text-[21px]">{schoolInfo.name.toUpperCase()}</span>
            <span className="mt-1 block text-[9px] font-bold uppercase tracking-[.2em] text-[#7A3A25]">{schoolInfo.location.city} · {schoolInfo.location.state}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <div key={item.title} className="relative flex items-center">
              {item.title === "More" ? (
                <button type="button" onClick={() => setActiveMenu(activeMenu === item.title ? null : item.title)} onMouseEnter={() => setActiveMenu(item.title)} className={`nav-top-link ${activeMenu === item.title || isCurrent(item) ? "nav-top-link-active" : ""}`} aria-expanded={activeMenu === item.title}>{item.title}<ChevronDown size={14} className={`transition-transform ${activeMenu === item.title ? "rotate-180" : ""}`} /></button>
              ) : (
                <>
                  <NavLink to={item.path} onClick={closeMenus} className={({ isActive }) => `nav-top-link ${isActive || isCurrent(item) ? "nav-top-link-active" : ""}`}>{item.title}</NavLink>
                  {item.children?.length > 0 && <button type="button" aria-label={`Open ${item.title} menu`} aria-expanded={activeMenu === item.title} onClick={() => setActiveMenu(activeMenu === item.title ? null : item.title)} onMouseEnter={() => setActiveMenu(item.title)} className={`-ml-1.25 rounded-lg p-2 text-[#7A3A25] hover:bg-[#FFF0DF] ${activeMenu === item.title ? "bg-[#FFF0DF]" : ""}`}><ChevronDown size={14} className={`transition-transform ${activeMenu === item.title ? "rotate-180" : ""}`} /></button>}
                </>
              )}
              {item.children?.length > 0 && activeMenu === item.title && (
                <div onMouseLeave={() => setActiveMenu(null)} className={`absolute ${item.title === "More" ? "right-0" : "left-0"} top-full z-50 mt-4 animate-menu-in w-[min(760px,calc(100vw-40px))] rounded-[20px] border border-[#DFC3A6] bg-[#FFFAF2] p-6 shadow-[0_22px_55px_rgba(87,32,20,.16)]`}>
                  <div className="mb-5 flex items-center justify-between border-b border-[#DFC3A6] pb-4">
                    <div><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#A83D06]">{siteUI.navigation.explore}</p><p className="mt-1 text-xl font-extrabold tracking-[-.03em] text-[#572014]">{item.title}</p></div>
                    {item.path !== "/more" && <Link to={item.path} onClick={closeMenus} className="inline-flex items-center gap-2 text-xs font-extrabold text-[#A83D06]">{siteUI.navigation.viewSection} <ArrowUpRight size={15} /></Link>}
                  </div>
                  <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
                    {item.children.map((child) => <Link key={child.path} to={child.path} onClick={closeMenus} className={`group flex min-h-12 items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition hover:bg-[#FFF0DF] ${location.pathname === child.path ? "bg-[#FFF0DF] text-[#A83D06]" : "text-[#46352B]"}`}><span>{child.title}</span><ArrowUpRight size={14} className="shrink-0 text-[#C65312] opacity-0 transition group-hover:opacity-100" /></Link>)}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden xl:block">
          {admissionNotice && <Link to={admissionNotice.link} onClick={closeMenus} className="inline-flex items-center gap-2 rounded-xl bg-[#C94E08] px-4 py-3 text-xs font-extrabold text-white transition hover:bg-[#A83D06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#572014] focus-visible:ring-offset-2">{siteUI.navigation.apply} <ArrowUpRight size={15} /></Link>}
        </div>

        <button type="button" onClick={() => { setMobileOpen(!mobileOpen); setActiveMenu(null); }} className="rounded-xl border border-[#DFC3A6] p-2.5 text-[#572014] transition hover:bg-[#FFF0DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94E08] xl:hidden" aria-label={mobileOpen ? siteUI.navigation.closeMenu : siteUI.navigation.openMenu} aria-expanded={mobileOpen} aria-controls="mobile-navigation">{mobileOpen ? <X size={23} /> : <Menu size={23} />}</button>
      </div>

      {mobileOpen && <div id="mobile-navigation" className="border-t border-[#DFC3A6] bg-[#FFFAF2] xl:hidden">
        <nav className="mx-auto max-h-[75vh] max-w-330 space-y-1 overflow-y-auto px-5 py-4 sm:px-8" aria-label="Mobile navigation">
          {navigation.map((item) => <div key={item.title} className="border-b border-[#DFC3A6] pb-1">
            <div className="flex items-center gap-2">
              {item.title !== "More" ? <Link to={item.path} onClick={closeMenus} className={`flex-1 rounded-lg px-3 py-3 text-sm font-bold ${isCurrent(item) ? "text-[#C94E08]" : "text-[#572014]"}`}>{item.title}</Link> : <span className="flex-1 px-3 py-3 text-sm font-bold text-[#572014]">{item.title}</span>}
              {item.children?.length > 0 && <button type="button" onClick={() => setMobileExpanded(mobileExpanded === item.title ? null : item.title)} aria-label={`Toggle ${item.title} submenu`} aria-expanded={mobileExpanded === item.title} className="rounded-lg p-3 text-[#A83D06] hover:bg-[#FFF0DF]"><ChevronDown size={17} className={`transition-transform ${mobileExpanded === item.title ? "rotate-180" : ""}`} /></button>}
            </div>
            {item.children?.length > 0 && mobileExpanded === item.title && <div className="mb-3 ml-3 grid grid-cols-1 gap-1 border-l-2 border-[#D9A441] pl-3 sm:grid-cols-2">{item.children.map((child) => <Link key={child.path} to={child.path} onClick={closeMenus} className="rounded-lg px-3 py-2.5 text-sm text-[#46352B] hover:bg-[#FFF0DF] hover:text-[#A83D06]">{child.title}</Link>)}</div>}
          </div>)}
          {admissionNotice && <Link to={admissionNotice.link} onClick={closeMenus} className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#C94E08] px-5 py-3.5 text-sm font-extrabold text-white">{siteUI.navigation.apply} <ArrowUpRight size={16} /></Link>}
        </nav>
      </div>}
      </header>
    </>
  );
};

export default Navbar;
