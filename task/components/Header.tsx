"use client";
const Header = () => {
  return (
    <header className="w-full py-6 px-10 flex justify-between items-center border-b bg-slate-900">
      <h1 className="text-2xl text-slate-200 font-bold">THARSH'S SPACE</h1>
      <nav className="flex gap-8 text-lg text-slate-200">
        <a href="/" className="hover:text-sky-600">Home</a>
        <a href="/about" className="hover:text-sky-600">About</a>
        <a href="/contact" className="hover:text-sky-600">Contact</a>
        <a href="/projects" className="hover:text-sky-600">Projects</a>
        <a href="/skills" className="hover:text-sky-600">Skills</a>
      </nav>
    </header>
  );
};
export default Header;

