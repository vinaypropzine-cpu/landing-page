import Link from "next/link";

const footerLinks = {
  Product: ["Token Engine", "Lifecycle", "Custodian", "Cap Table"],
  Vision: ["Decentralization", "Diversification", "Democratization"],
  Company: ["About Us", "Careers", "Press", "Contact"],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0a0a0a] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg" />
              <span className="text-xl font-bold tracking-tight">PLATFORM</span>
            </div>
            <p className="text-gray-400 max-w-xs mb-6">
              The institutional standard for bridging traditional finance with 
              the decentralized future.
            </p>
            <div className="flex gap-4">
              {/* Simple placeholder social icons */}
              <div className="w-5 h-5 bg-gray-700 rounded-full hover:bg-blue-500 cursor-pointer transition-colors" />
              <div className="w-5 h-5 bg-gray-700 rounded-full hover:bg-blue-500 cursor-pointer transition-colors" />
              <div className="w-5 h-5 bg-gray-700 rounded-full hover:bg-blue-500 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-6">{category}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <Link 
                      href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Platform Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
            <Link href="#" className="hover:text-white">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}