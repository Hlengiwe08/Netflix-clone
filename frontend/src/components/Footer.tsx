import { Globe, MessageCircle, Share2, Video } from 'lucide-react';

const Footer = () => {
  const columns = [
    ['FAQ', 'Investor Relations', 'Privacy', 'Speed Test'],
    ['Help Centre', 'Jobs', 'Cookie Preferences', 'Legal Notices'],
    ['Account', 'Ways to Watch', 'Corporate Information', 'Only on Netflix'],
    ['Media Centre', 'Terms of Use', 'Contact Us'],
  ];

  return (
    <footer className="bg-black text-neutral-500 px-4 md:px-12 py-12">
      <div className="max-w-5xl">
        <div className="flex gap-6 mb-6">
          <a href="#" className="hover:text-neutral-300 transition">
            <Globe size={24} />
          </a>
          <a href="#" className="hover:text-neutral-300 transition">
            <MessageCircle size={24} />
          </a>
          <a href="#" className="hover:text-neutral-300 transition">
            <Share2 size={24} />
          </a>
          <a href="#" className="hover:text-neutral-300 transition">
            <Video size={24} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-3 mb-8">
          {columns.map((col, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-3">
              {col.map((link) => (
                <a key={link} href="#" className="text-sm hover:underline hover:text-neutral-300 transition">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        <button className="border border-neutral-600 text-neutral-400 text-sm px-3 py-2 mb-6 hover:text-white transition">
          Service Code
        </button>

        <p className="text-xs text-neutral-600">
          © {new Date().getFullYear()} Netflix Clone. Built by Hlengiwe Mazibuko as a personal learning project. Not affiliated with Netflix, Inc.
        </p>
      </div>
    </footer>
  );
};

export default Footer;