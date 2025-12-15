"use client";
import { footerLinks } from "../lib/utils";
import { Linkedin, Github, Mail } from "lucide-react";
const socialIcons: any = {
  LinkedIn: Linkedin,
  Github:Github,
  Email: Mail,
};
const Footer = () => {
  const pagesSection = footerLinks.find((s) => s.title === "Pages");
  const socialSection = footerLinks.find((s) => s.title === "Social Links");
  return (
    <footer className="w-full bg-slate-950 text-slate-100 py-16 px-10 mt-20">
      <div className="flex flex-col md:flex-row justify-between gap-16">
        <div className="flex-1">
          <p className="text-slate-100 mb-2">Get in touch</p>

          <h2 className="text-3xl font-bold leading-snug">
            I'm growing as a developer every day.<br />
            Excited to build somethiing new with you<br />
            <span className="text-white">Let’s Connect.</span>
          </h2>
        </div>
        <div className="flex-1">
          <h4 className="font-semibold mb-3">{pagesSection?.title}</h4>
          <ul className="space-y-2">
            {pagesSection?.links.map((item, i) => (
              <li key={i}>
                <a href={item.url} className="hover:text-sky-400">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex-1">
          <h4 className="font-semibold mb-3">Location</h4>

          <p>Rajesh Nagar 4th main road Pallikaranai</p>
          <p>Chennai 600100</p>

          <h4 className="font-semibold mt-6 mb-3">Social links:</h4>
          <div className="flex items-center gap-4 text-xl">
            {socialSection?.links.map((item, i) => {
              const Icon = socialIcons[item.name];
              return (
                <a key={i} 
                href={item.url} 
                target="_blank">
                  <Icon
                    size={24}
                    className="hover:text-sky-600 cursor-pointer"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <p className="text-center text-gray-500 mt-10 text-sm">
        ©2025 Durga Tharshini| Designed & Built with passion.
      </p>
    </footer>
  );
};
export default Footer;


