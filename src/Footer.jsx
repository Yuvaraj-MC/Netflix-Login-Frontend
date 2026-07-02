function Footer() {
  const footerLinks = [
    "FAQ",
    "Help Centre",
    "Terms of Use",
    "Privacy",
    "Cookie Preferences",
    "Corporate Information",
  ];

  return (
    <footer className="relative z-10 bg-black text-gray-400 mt-10 px-6 py-10 md:px-20">
      <p className="mb-6 text-sm">Questions? Call 000-800-919-1743 (Toll-Free)</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-8 text-sm mb-8">
        {footerLinks.map(function (link) {
          return (
            <a            
              key={link}
              href="#"
              className="hover:underline hover:text-white transition duration-200"
            >
              {link}
            </a>
          );
        })}
      </div>

      {/* Language selector */}
      <button
        className="flex items-center gap-2 border border-gray-600 text-white
                   text-sm px-4 py-2 rounded bg-black/40 hover:border-white
                   cursor-pointer w-fit"
      >
        <span>🅰</span>
        <span>English</span>
        <span className="text-xs">▾</span>
      </button>
    </footer>
  );
}

export default Footer;