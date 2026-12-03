import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => (
  <section className="flex min-h-[70vh] items-center justify-center bg-[#FFFAF2] px-5 py-20">
    <div className="max-w-xl text-center">
      <p className="text-8xl font-extrabold tracking-[-.07em] text-[#C94E08]">404</p>
      <h1 className="mt-5 text-3xl font-extrabold tracking-[-.04em] text-[#572014] sm:text-4xl">This page could not be found.</h1>
      <p className="mt-4 text-base leading-7 text-[#46352B]">The page may have moved or the address may be incorrect.</p>
      <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#C94E08] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#A83D06]"><ArrowLeft size={17} />Back to home</Link>
    </div>
  </section>
);

export default NotFound;
