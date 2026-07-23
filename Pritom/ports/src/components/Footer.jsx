import Logo from '../assets/letter-p.png'
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa'

const footerLinks = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/rudro33', label: 'GitHub' },
  { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/pritom-majumder-7b4008314', label: 'LinkedIn' },
  { icon: FaInstagram, href: 'https://www.instagram.com/_itzrudro_/', label: 'Instagram' },
]

export default function Footer() {
  const handleClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-[#D1CFCA] py-16 px-6 md:px-12 bg-[#FAF9F5] bg-grain relative overflow-hidden text-[#0A0A0A]" role="contentinfo">
      
      {/* Grid Lines */}
      <div className="absolute inset-0 pointer-events-none hidden md:block" aria-hidden="true">
        <div className="absolute left-[25%] top-0 bottom-0 w-[1px] bg-[#D1CFCA]" />
        <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-[#D1CFCA]" />
        <div className="absolute left-[75%] top-0 bottom-0 w-[1px] bg-[#D1CFCA]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-0 items-center border-b border-[#D1CFCA] pb-12">
          
          {/* Logo and Branding (Span 4) */}
          <div className="md:col-span-4 flex items-center gap-4">
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); handleClick('hero') }}
              className="flex items-center gap-3 font-editorial font-bold text-base tracking-widest text-[#0A0A0A] hover:text-[#E55B4C] transition-colors group"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden border border-[#0A0A0A] bg-[#FAF9F5]">
                <img
                  src={Logo}
                  alt="P"
                  className="w-full h-full object-cover grayscale"
                />
              </div>
              <span className="font-bold">PRITOM MAJUMDER</span>
            </a>
          </div>

          {/* Navigation Links (Span 5) */}
          <div className="md:col-span-5 flex justify-start md:justify-center">
            <nav aria-label="Footer navigation">
              <ul className="flex items-center gap-4 sm:gap-6 flex-wrap" role="list">
                {footerLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => { e.preventDefault(); handleClick(link.id) }}
                      className="text-xs font-editorial font-bold uppercase tracking-wider text-[#0A0A0A] hover:text-[#E55B4C] transition-colors relative py-1"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Social Icons (Span 3) */}
          <div className="md:col-span-3 flex justify-start md:justify-end gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-[#D1CFCA] hover:border-[#E55B4C] flex items-center justify-center text-gray-500 hover:text-[#E55B4C] transition-colors"
                  aria-label={social.label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            })}
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="mt-8 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
          <p>DESIGNED & DEVELOPED BY PRITOM MAJUMDER</p>
          <p>© 2026 ALL RIGHTS RESERVED</p>
        </div>

      </div>
    </footer>
  )
}
