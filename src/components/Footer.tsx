import React from 'react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  return (
    <footer className="relative bg-white text-[#FAF8F3] overflow-hidden mt-8 sm:mt-10">
      {/* Top Wavy Silhouette with Metallic, White & Black Contrast Ribbon */}
      <div className="relative w-full leading-none overflow-hidden select-none pointer-events-none">
        <svg
          className="w-full h-7 sm:h-16 block"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="footerGoldTrim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A67C2E" />
              <stop offset="25%" stopColor="#F5E7B2" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="75%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#A67C2E" />
            </linearGradient>
          </defs>

          {/* Upper Contrast Wave */}
          <path
            d="M0,24 C260,64 500,4 740,34 C980,64 1220,8 1440,32 L1440,70 L0,70 Z"
            fill="#FAF8F3"
          />
          {/* Deep Black Wave Body */}
          <path
            d="M0,30 C260,70 500,10 740,40 C980,70 1220,14 1440,38 L1440,70 L0,70 Z"
            fill="#070707"
          />
          {/* Metallic Crest Wave */}
          <path
            d="M0,37 C260,74 500,16 740,46 C980,74 1220,20 1440,44"
            fill="none"
            stroke="url(#footerGoldTrim)"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      {/* Main Body with Champagne-White-Black Contrast Boundary Frame */}
      <div className="bg-[#070707] px-3 sm:px-5 lg:px-6 pb-6 sm:pb-8 pt-1.5 sm:pt-2">
        <div className="max-w-[1500px] mx-auto relative rounded-2xl border border-white/80 bg-[#0B0B0B] p-[2px] sm:p-[3px] shadow-[0_8px_35px_rgba(0,0,0,0.9)]">
          {/* Inner Metallic Boundary Frame */}
          <div className="rounded-[13px] border border-[#D4AF37] bg-gradient-to-r from-[#0E0D0B] via-[#13110D] to-[#0E0D0B] px-5 sm:px-12 py-6 sm:py-10 relative overflow-hidden">
            
            {/* Corner Geometric Accents */}
            <div className="absolute top-1.5 left-1.5 w-3 sm:w-3.5 h-3 sm:h-3.5 border-t-2 border-l-2 border-[#D4AF37]" />
            <div className="absolute top-1.5 right-1.5 w-3 sm:w-3.5 h-3 sm:h-3.5 border-t-2 border-r-2 border-white/80" />
            <div className="absolute bottom-1.5 left-1.5 w-3 sm:w-3.5 h-3 sm:h-3.5 border-b-2 border-l-2 border-white/80" />
            <div className="absolute bottom-1.5 right-1.5 w-3 sm:w-3.5 h-3 sm:h-3.5 border-b-2 border-r-2 border-[#D4AF37]" />

            {/* Mobile: Compact Brand Row + 2-Col Links/Contact | Desktop: 3-Column Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 items-start">
              
              {/* Column 1: Brand Badge & Wordmark */}
              <div className="flex flex-row sm:flex-col items-center justify-center sm:items-start gap-3 sm:gap-0 sm:space-y-3 self-center pb-4 border-b border-white/10 sm:border-none sm:pb-0">
                <div className="w-11 h-11 sm:w-16 sm:h-16 rounded-full p-0.5 border-2 border-[#D4AF37] ring-1 ring-white/75 bg-[#121212] shrink-0 overflow-hidden shadow-md">
                  <img
                    src="/public/assets/aistudio/image_7c5f93e8.png"
                    alt="Zavayaa Brand Badge"
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="font-serif text-xl sm:text-3xl font-bold tracking-widest text-[#D4AF37]">
                  ZAVAYAA
                </span>
              </div>

              {/* Mobile wrapper places Explore & Contact Us cleanly side-by-side with a centered divider line */}
              <div className="relative grid grid-cols-2 gap-7 sm:contents">
                <div
                  aria-hidden="true"
                  className="sm:hidden pointer-events-none absolute inset-y-1 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-[#D4AF37]/15 via-[#D4AF37]/60 to-[#D4AF37]/15"
                />
                {/* Column 2: Explore */}
                <div className="space-y-2.5 sm:space-y-3.5 text-left sm:border-x sm:border-[#D4AF37]/25 sm:px-7">
                  <h2 className="font-serif text-base sm:text-xl font-bold text-[#D4AF37] tracking-wider uppercase">
                    Explore
                  </h2>
                  <ul className="flex flex-col space-y-2 sm:space-y-2.5 text-xs sm:text-base text-gray-300">
                    <li>
                      <a
                        href="/"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('home');
                        }}
                        className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                      >
                        Home
                      </a>
                    </li>
                    <li>
                      <a
                        href="/jewellery"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('jewellery');
                        }}
                        className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                      >
                        Jewellery
                      </a>
                    </li>
                    <li>
                      <a
                        href="/shop"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('shop');
                        }}
                        className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                      >
                        Shop All
                      </a>
                    </li>
                    <li>
                      <a
                        href="/blog"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('blog');
                        }}
                        className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                      >
                        Blog
                      </a>
                    </li>
                    <li>
                      <a
                        href="/about-us"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('about-us');
                        }}
                        className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                      >
                        About Us
                      </a>
                    </li>
                    <li>
                      <a
                        href="/contact-us"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('contact-us');
                        }}
                        className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                      >
                        Contact Us
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Column 3: Contact Us (WhatsApp, Messenger, Instagram) */}
                <div className="space-y-2.5 sm:space-y-3.5 text-left flex flex-col items-start sm:pl-3">
                  <h2 className="font-serif text-base sm:text-xl font-bold text-[#D4AF37] tracking-wider uppercase">
                    Contact Us
                  </h2>
                  <div className="flex flex-col gap-2.5 sm:gap-3 w-fit">
                    {/* WhatsApp */}
                    <a
                      href="https://wa.me/923156658726"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2.5 sm:gap-3 hover:opacity-90 transition-opacity"
                      title="Chat on WhatsApp"
                    >
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#25D366] ring-1 ring-white/75 flex items-center justify-center shadow group-hover:scale-105 transition-transform shrink-0">
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" viewBox="0 0 24 24">
                          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.53 7.35C9.36 7.35 9.09 7.41 8.86 7.66C8.63 7.91 8 8.5 8 9.72C8 10.94 8.89 12.12 9.01 12.28C9.13 12.44 10.74 14.93 13.2 16C15.26 16.89 15.68 16.71 16.12 16.67C16.57 16.63 17.58 16.07 17.79 15.49C18 14.9 18 14.4 17.93 14.3C17.86 14.19 17.69 14.13 17.43 14C17.18 13.88 15.95 13.27 15.72 13.19C15.49 13.11 15.33 13.07 15.16 13.31C15 13.56 14.53 14.13 14.39 14.29C14.25 14.46 14.11 14.48 13.86 14.36C13.61 14.23 12.81 13.97 11.86 13.13C11.12 12.47 10.63 11.66 10.49 11.41C10.34 11.17 10.47 11.03 10.6 10.91C10.71 10.8 10.86 10.61 10.99 10.46C11.11 10.31 11.16 10.2 11.24 10.04C11.32 9.87 11.28 9.73 11.22 9.61C11.16 9.48 10.66 8.26 10.46 7.77C10.26 7.29 10.06 7.35 9.9 7.35H9.53Z" />
                        </svg>
                      </div>
                      <span className="text-xs sm:text-base font-medium text-gray-200 group-hover:text-[#25D366] transition-colors">WhatsApp</span>
                    </a>

                    {/* Messenger */}
                    <a
                      href="https://m.me/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2.5 sm:gap-3 hover:opacity-90 transition-opacity"
                      title="Contact on Messenger"
                    >
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-b from-[#00B2FF] via-[#006AFF] to-[#9900FF] ring-1 ring-white/75 flex items-center justify-center shadow group-hover:scale-105 transition-transform shrink-0">
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" viewBox="0 0 24 24">
                          <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.909 1.455 5.518 3.736 7.21V22l3.418-1.875c.91.252 1.873.388 2.846.388 5.523 0 10-4.145 10-9.255C22 6.145 17.523 2 12 2zm1.05 12.434l-2.684-2.863-5.237 2.863 5.764-6.118 2.755 2.863 5.166-2.863-5.764 6.118z" />
                        </svg>
                      </div>
                      <span className="text-xs sm:text-base font-medium text-gray-200 group-hover:text-[#0084FF] transition-colors">Messenger</span>
                    </a>

                    {/* Instagram */}
                    <a
                      href="https://www.instagram.com/zavayaa.pk?lqvp=MW5qa2hydW9zMzE5bQ=="
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2.5 sm:gap-3 hover:opacity-90 transition-opacity"
                      title="Follow on Instagram"
                    >
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] ring-1 ring-white/75 flex items-center justify-center shadow group-hover:scale-105 transition-transform shrink-0 p-1">
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-none stroke-white stroke-[2]" viewBox="0 0 24 24">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                          <circle cx="17.5" cy="6.5" r="1" fill="white"></circle>
                        </svg>
                      </div>
                      <span className="text-xs sm:text-base font-medium text-gray-200 group-hover:text-[#DD2A7B] transition-colors">Instagram</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Copyright Strip */}
            <div className="mt-5 sm:mt-7 pt-3.5 sm:pt-4 border-t border-white/15 flex items-center justify-center gap-2 sm:gap-3 text-[11px] sm:text-sm text-gray-400">
              <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-[#D4AF37]" />
              <p>© {new Date().getFullYear()} ZAVAYAA. All rights reserved.</p>
              <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent via-white/60 to-[#D4AF37]" />
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Wavy Contrast Border */}
      <div className="w-full leading-none overflow-hidden select-none pointer-events-none bg-[#070707]">
        <svg
          className="w-full h-4 sm:h-8 block"
          viewBox="0 0 1440 30"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,14 C360,28 720,2 1080,18 C1260,25 1380,12 1440,10 L1440,30 L0,30 Z"
            fill="#020202"
          />
          <path
            d="M0,14 C360,28 720,2 1080,18 C1260,25 1380,12 1440,10"
            fill="none"
            stroke="url(#footerGoldTrim)"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </footer>
  );
};
