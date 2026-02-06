import React from 'react';

export default function Footer() {
  return (
    <footer className="py-16 px-8 bg-[#020618] border border-[#1D293D]">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Left Section: About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="https://www.njp.gov.pk/assets/njp-logo-web.svg"
                alt="National Jobs Portal Logo"
              />
              <div>
                <p className="text-[16px] text-white">National Jobs Portal</p>
                <p className="text-[12px] text-[#62748E]">Gov. of Pakistan</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Pakistan's premier platform for government employment opportunities, connecting talent with
              purpose.
            </p>
            <div className="flex gap-3">
              {[
                { href: '#', src: 'https://www.njp.gov.pk/assets/fb-icon.svg', alt: 'Facebook' },
                { href: '#', src: 'https://www.njp.gov.pk/assets/twitter-icon.svg', alt: 'Twitter' },
                { href: '#', src: 'https://www.njp.gov.pk/assets/linkedin.svg', alt: 'LinkedIn' },
                { href: '#', src: 'https://www.njp.gov.pk/assets/insta.svg', alt: 'Instagram' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition"
                >
                  <img src={social.src} alt={social.alt} />
                </a>
              ))}
            </div>
          </div>

          {/* For Job Seekers */}
          <div>
            <h3 className="text-white font-semibold mb-4">For Job Seekers</h3>
            <ul className="space-y-3 text-sm">
              {['Browse Jobs', 'Browse Categories', 'Job Alerts', 'Career Resources', 'Resume Builder'].map(
                (item, i) => (
                  <li key={i}>
                    <a href="#" className="text-gray-400 hover:text-white transition">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3 text-sm">
              {['About Us', 'Contact', 'FAQs', 'Privacy Policy', 'Terms of Service'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-gray-400 hover:text-white transition">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h3 className="text-white font-semibold mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="#8FA985"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  ></path>
                </svg>
                <div>
                  <p className="text-gray-400">051-9265411, 051-9265062</p>
                  <p className="text-xs text-gray-500">Mon-Fri 8:30am-4:30pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="#8FA985"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  ></path>
                </svg>
                <p className="text-gray-400">info@njp.gov.pk</p>
              </li>
              <li className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="#8FA985"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  ></path>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  ></path>
                </svg>
                <p className="text-gray-400">Plot # 24-B, Street # 06, Sector H-9/1, Islamabad</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row md:justify-between md:items-center gap-4 text-sm text-gray-400">
          <p>© 2026 National Jobs Portal. All rights reserved. Government of Pakistan</p>
          <div className="flex items-center gap-2">
            <img src="https://www.njp.gov.pk/assets/sheild-green.svg" alt="Secured" />
            <p>PAK-ID Secured &amp; Verified</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
