import { useState, useEffect } from "react";
import Simplelogo from "../../public/Logo.png";
import { FaBars, FaTimes } from "react-icons/fa";

const Menulist = ({ activeSection, setActiveSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setActiveSection]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);
  console.log("rtyuiop[", activeSection);

  return (
    <nav className="fixed top-[40px] left-0 w-full z-20 bg-white shadow-md px-4 lg:px-6 py-3">
      <div className="flex justify-between items-center max-w-screen-xl mx-auto">
        <button
          className="lg:hidden text-2xl text-rose-500"
          onClick={() => setMenuOpen(true)}
          aria-label="Open Menu"
        >
          <FaBars />
        </button>
        <img src={Simplelogo} alt="Logo" className="h-10 w-auto" />

        <div className="hidden  lg:flex space-x-6">
          {["home", "about","product","gallery", "blog",  "contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={(e) => {
                  e.preventDefault();
                  const section = document.getElementById(item);
                  if (section) {
                    const navHeight = 80; // Adjust this value to match your nav height in px
                    const y =
                      section.getBoundingClientRect().top +
                      window.scrollY -
                      navHeight;
                    window.scrollTo({ top: y, behavior: "smooth" });
                  }
                }}
                className={`text-lg font-semibold px-4 py-2 rounded-md ${
                  activeSection === item ? "text-rose-500" : "text-gray-800"
                }`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            )
          )}
        </div>
      </div>

      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      <div
        className={`fixed top-[40px] left-0 w-64 h-full bg-white shadow-lg p-6 transition-transform z-40 ${
          menuOpen ? "translate-x-0" : "-translate-x-64"
        }`}
      >
        <button
          className="absolute top-4 right-4 text-gray-700"
          onClick={() => setMenuOpen(false)}
          aria-label="Close Menu"
        >
          <FaTimes size={20} />
        </button>
        <nav className="flex flex-col space-y-6 mt-6">
          {["home", "about","product","gallery", "blog", "contact" ].map(
            (item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  const section = document.getElementById(item);
                  if (section) {
                    const navHeight = 80; // Adjust this value to match your nav height in px
                    const y =
                      section.getBoundingClientRect().top +
                      window.scrollY -
                      navHeight;
                    window.scrollTo({ top: y, behavior: "smooth" });
                  }
                }}
                className={`text-lg font-semibold px-4 py-2 rounded-md ${
                  activeSection === item ? "text-rose-500" : "text-gray-700"
                }`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            )
          )}
        </nav>
      </div>
    </nav>
  );
};

export default Menulist;
