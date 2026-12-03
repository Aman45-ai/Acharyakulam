import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, BookOpen, Download, FileText, Search, Send, ShieldCheck, Users } from "lucide-react";
import PageLayout from "../layout/PageLayout";
import pageContent from "../data/pageContent";
import { sampleStudents, sampleEvents, schedule, mockDownloads } from "../data/innerPageData";

const ContentPage = () => {
  const location = useLocation();
  const key = location.pathname.replace(/^\//, "") || "about";
  const page = pageContent[key] || pageContent.about;
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [expanded, setExpanded] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const filteredStudents = useMemo(() => sampleStudents.filter((student) => `${student.name} ${student.className}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const isResults = key.includes("result") || key.includes("achievers") || key.includes("entrance-results");
  const isGallery = key.includes("gallery") || key.includes("photos");
  const isEvents = key === "events";
  const isSchedule = key.includes("dincharya");
  const isForm = ["contact", "careers", "academics/transfer-certificate", "admissions/2027-28"].includes(key);
  const isDownloads = key.includes("sample-papers") || key.includes("previous-exams") || key.includes("articles") || key.includes("calendar");
  const categories = ["All", "Campus", "Learning", "Activities", "Celebrations"];
  const cards = isEvents ? sampleEvents : [
    { title: "Campus & Learning Spaces", image: "/images/mock/campus.svg", category: "Campus" },
    { title: "Classroom Learning", image: "/images/mock/classroom.svg", category: "Learning" },
    { title: "Yoga & Wellbeing", image: "/images/mock/yoga.svg", category: "Activities" },
    { title: "Sports & Teamwork", image: "/images/mock/sports.svg", category: "Activities" },
    { title: "Library & Reading", image: "/images/mock/library.svg", category: "Learning" },
    { title: "Residential Life", image: "/images/mock/hostel.svg", category: "Campus" }
  ];
  const visibleCards = cards.filter((card) => (activeCategory === "All" || card.category === activeCategory) && card.title.toLowerCase().includes(query.toLowerCase()));
  return (
    <PageLayout title={page.title} eyebrow={page.eyebrow} description={page.description}>
      <div className="content-page">
        <section className="content-intro">
          <div><span className="section-kicker">ACHARYAKULAM · {page.eyebrow}</span><h2>{page.heading}</h2><p>{page.body}</p></div>
          <img src="/images/mock/campus.svg" alt="Illustrated campus placeholder" loading="lazy" />
        </section>
        <div className="highlight-grid">
          {page.highlights.map((item, index) => <article className="highlight-card" key={item}><span className="highlight-icon">{[<BookOpen size={22}/>, <Users size={22}/>, <ShieldCheck size={22}/>][index % 3]}</span><h3>{item}</h3><p>Explore this part of the Acharyakulam experience and learn how it supports student growth.</p></article>)}
        </div>
        {isSchedule && <section className="data-panel"><div className="section-heading"><span>DAILY ROUTINE</span><h2>A balanced rhythm for every day</h2></div><div className="schedule-list">{schedule.map(([time, activity]) => <div className="schedule-row" key={time}><b>{time}</b><span>{activity}</span></div>)}</div></section>}
        {isResults && <section className="data-panel"><div className="section-heading"><span>ILLUSTRATIVE RECORDS · MOCK</span><h2>Student highlights</h2></div><label className="search-box"><Search size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search sample records" /></label><div className="student-grid">{filteredStudents.map((student) => <article className="student-card" key={student.name}><div className="student-avatar">{student.name.split(" ").map((part) => part[0]).join("")}</div><span>{student.note}</span><h3>{student.name}</h3><p>{student.className}</p><strong>{student.score}</strong></article>)}</div><p className="mock-note">All names and percentages above are fictional demonstration data, not official results.</p></section>}
        {(isGallery || isEvents) && <section className="data-panel"><div className="section-heading"><span>{isEvents ? "SCHOOL UPDATES" : "CAMPUS MOMENTS"}</span><h2>{isEvents ? "Events & activities" : "Explore the gallery"}</h2></div><div className="filter-row">{categories.map((category) => <button className={activeCategory === category ? "filter-chip active" : "filter-chip"} key={category} onClick={() => setActiveCategory(category)}>{category}</button>)}</div><div className="photo-grid">{visibleCards.map((card) => <article className="photo-card" key={card.title}><img src={card.image} alt={`${card.title} mock image`} loading="lazy"/><div><small>{card.date || card.category}</small><h3>{card.title}</h3></div></article>)}</div></section>}
        {isDownloads && <section className="data-panel"><div className="section-heading"><span>RESOURCE CENTRE</span><h2>Downloads and resources</h2></div><div className="download-list">{mockDownloads.map((item) => <div className="download-row" key={item}><FileText/><span>{item}<small>PDF resource placeholder · replace with approved file</small></span><button onClick={() => setSubmitted(true)} aria-label={`Download ${item}`}><Download size={17}/> Download</button></div>)}</div>{submitted && <p className="form-success">The sample resource is a placeholder. Add the approved PDF file to enable downloads.</p>}</section>}
        {!isGallery && !isEvents && !isResults && !isSchedule && <section className="data-panel"><div className="section-heading"><span>EXPLORE MORE</span><h2>Discover the Acharyakulam experience</h2></div><div className="feature-grid">{["A supportive learning environment", "Opportunities beyond the classroom", "A community built on shared values"].map((item, index) => <article key={item}><span>0{index + 1}</span><h3>{item}</h3><p>Students are encouraged to develop knowledge, discipline, confidence and consideration for others through meaningful everyday experiences.</p></article>)}</div></section>}
        {key.includes("rules") || key.includes("scholarship") || key.includes("syllabus") || key.includes("privacy") ? <section className="data-panel"><div className="section-heading"><span>QUICK INFORMATION</span><h2>Frequently asked questions</h2></div>{["Where can I find the latest official information?", "Who can I contact for further guidance?", "Can these details change during the session?"].map((question, index) => <div className="faq-item" key={question}><button onClick={() => setExpanded(expanded === index ? -1 : index)}>{question}<span>{expanded === index ? "−" : "+"}</span></button>{expanded === index && <p>Please refer to the latest official school notice or contact Acharyakulam directly using the verified contact details on this website.</p>}</div>)}</section> : null}
        {isForm && <section className="data-panel form-panel"><div className="section-heading"><span>GET IN TOUCH</span><h2>{key === "contact" ? "Send an enquiry" : "Share your details"}</h2></div>{submitted ? <div className="form-success">Thank you. Your details have been validated in this demo. This form is not connected to the school server.</div> : <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}><label>Full name<input required minLength="2" placeholder="Your name" /></label><label>Email address<input type="email" required placeholder="you@example.com" /></label><label>Phone number<input type="tel" required pattern="[0-9+() -]{8,}" placeholder="Your contact number" /></label><label>Message<textarea required minLength="10" placeholder="How can we help?" rows="4" /></label><button className="primary-button" type="submit">Submit enquiry <Send size={16}/></button></form>}</section>}
        <div className="content-bottom-cta"><div><span>ADMISSIONS 2027–28</span><h2>Take the next step with Acharyakulam</h2><p>Contact the school for current admission information and guidance.</p></div><Link to="/admissions/2027-28">Explore Admissions <ArrowRight size={17}/></Link></div>
      </div>
    </PageLayout>
  );
};

export default ContentPage;
