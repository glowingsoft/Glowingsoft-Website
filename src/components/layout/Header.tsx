import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import desktopLogo from '../../assets/logo/desktopLogo.png';
import { servicesWeOfferData } from '../../data/MockData';
import { useI18n } from '../../hooks/useI18n';
import { scrollToTop } from '../../utils';
import { Button } from '../ui/Button';
// import { LanguageSwitcher } from '../ui/LanguageSwitcher';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useI18n();
  const menuRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLLIElement>(null); // Changed to HTMLLIElement

  const navigation = [
    { name: t('navigation.portfolio'), href: '/portfolio' },
    { name: t('navigation.careers'), href: '/careers' },
    { name: t('navigation.aboutUs'), href: '/about-us' },
    { name: t('navigation.remoteTeam'), href: '/remote-team' },
  ];

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [jobsModalOpen, setJobsModalOpen] = useState(false);

  const handleToggle = () => setMenuOpen((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuOpen && menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }

      if (dropdownOpen && dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    if (menuOpen || dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen, dropdownOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!jobsModalOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setJobsModalOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [jobsModalOpen]);

  const isActive = location.pathname === '/services';

  const half = Math.ceil(servicesWeOfferData.length / 2);
  const firstHalf = servicesWeOfferData.slice(0, half);
  const secondHalf = servicesWeOfferData.slice(half);

  const handleNavigate = (url: string) => {
    setDropdownOpen(false);
    setMenuOpen(false);
    setMobileServicesOpen(false);
    navigate(url);
  };

  return (
    <div className="sticky top-0 z-50 min-h-[70px] w-full bg-white">
      <header className="flex px-4 py-4 tracking-wide shadow-md sm:px-10 sm:py-5">
        <div className="relative flex w-full items-center justify-between gap-5">
          {/* ------------ LOGO FOR LARGER SCREENS ------------*/}
          <Link to="/" onClick={scrollToTop} className="max-sm:hidden">
            <img src={desktopLogo} alt="logo" className="w-44" />
          </Link>

          {/* ------------ LOGO FOR SMALLER SCREENS ------------*/}
          <Link to="/" onClick={scrollToTop} className="hidden max-sm:block">
            <img src={desktopLogo} alt="logo" className="w-44" />
          </Link>

          {/* ------------ DESKTOP NAVIGATION ------------*/}
          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-x-6 whitespace-nowrap xl:flex">
            <li
              ref={dropdownRef}
              className="group relative text-[14px] max-lg:px-3 max-lg:py-2"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <Link to="/services" className={`text-[15px] hover:text-primary ${isActive ? 'font-semibold text-primary' : 'font-normal text-black'}`}>
                Services
                <svg xmlns="http://www.w3.org/2000/svg" width="16px" height="16px" className="ml-1 inline-block" viewBox="0 0 24 24">
                  <path
                    d="M12 16a1 1 0 0 1-.71-.29l-6-6a1 1 0 0 1 1.42-1.42l5.29 5.3 5.29-5.29a1 1 0 0 1 1.41 1.41l-6 6a1 1 0 0 1-.7.29z"
                    data-name="16"
                    data-original="#000000"
                  />
                </svg>
              </Link>

              <div
                className={`absolute -left-6 z-50 flex overflow-hidden rounded-md bg-white px-2 shadow-lg transition-all duration-500 max-lg:top-8 lg:top-10 ${
                  dropdownOpen ? 'max-h-[700px] pb-5 pt-4 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="max-lg:min-w-[140px] lg:min-w-[16rem]">
                  <ul className="space-y-0">
                    {firstHalf.map((service) => (
                      <li
                        key={service.title}
                        onClick={() => handleNavigate(service.url)}
                        className={`max-w-[15rem] cursor-pointer rounded-md px-3 py-3 text-slate-900 transition-colors duration-0 hover:bg-primary hover:text-white`}
                      >
                        <p className={`'block text-[15px] font-normal`}>{service.title}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="max-lg:min-w-[140px] lg:min-w-[16rem]">
                  <ul className="space-y-0">
                    {secondHalf.map((service) => (
                      <li
                        key={service.title}
                        onClick={() => handleNavigate(service.url)}
                        className={`max-w-[15rem] cursor-pointer rounded-md px-3 py-3 text-slate-900 transition-colors duration-0 hover:bg-primary hover:text-white`}
                      >
                        <p className={`'block text-[15px] font-normal`}>{service.title}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>

            <li>
              <Link
                to="/products"
                className={`text-[15px] hover:text-primary ${
                  location.pathname.startsWith('/products') ? 'font-semibold text-primary' : 'font-normal text-black'
                }`}
              >
                Products
              </Link>
            </li>

            <li>
              <Link
                to="/case-studies"
                className={`text-[15px] hover:text-primary ${
                  location.pathname.startsWith('/case-studies') ? 'font-semibold text-primary' : 'font-normal text-black'
                }`}
              >
                Case Study
              </Link>
            </li>

            {navigation.map(({ name, href }) => {
              const isActive = location.pathname === href;
              return (
                <li key={href}>
                  <Link to={href} className={`text-[15px] hover:text-primary ${isActive ? 'font-semibold text-primary' : 'font-normal text-black'}`}>
                    {name}
                  </Link>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                onClick={() => setJobsModalOpen(true)}
                className="text-[15px] font-normal text-black hover:text-primary"
              >
                Jobs
              </button>
            </li>
          </ul>

          {/* ------------ RIGHT SIDE BUTTON - DESKTOP ------------*/}
          <div className="hidden items-center space-x-4 xl:flex">
            {/* <LanguageSwitcher /> */}
            <Link to="/contact-us">
              <Button variant="primary" className="gap-x-1 rounded-lg py-2.5" size="md">
                Contact Us
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 25 25">
                  <path
                    fill="currentColor"
                    d="M21.08 12.519a.75.75 0 0 1-.22.51l-5.996 6.001a.75.75 0 0 1-1.061-1.06l4.72-4.724H4.328a.75.75 0 0 1 0-1.5h14.188L13.803 7.03a.75.75 0 1 1 1.06-1.06l5.95 5.953a.75.75 0 0 1 .266.596"
                  />
                </svg>
              </Button>
            </Link>
          </div>

          {/* ------------ MOBILE MENU BUTTON ------------*/}
          <button type="button" title="Open menu" onClick={handleToggle} className="z-[100] cursor-pointer xl:hidden">
            <svg className="h-7 w-7" fill="#000" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path
                fillRule="evenodd"
                d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        {/* ------------ MOBILE SIDE MENU ------------*/}
        <div ref={menuRef} className={`${menuOpen ? 'block' : 'hidden'}`}>
          {/* Backdrop overlay */}
          <div className="fixed inset-0 z-40 bg-black opacity-50 xl:hidden" onClick={() => setMenuOpen(false)} />
          {/* Close button for mobile */}
          <button
            type="button"
            onClick={handleToggle}
            className="fixed right-4 top-2 z-[100] flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white xl:hidden"
          >
            ✕
          </button>

          <ul className="fixed left-0 top-0 z-50 h-full w-1/2 min-w-[300px] space-y-3 overflow-auto bg-white p-6 shadow-md xl:hidden">
            <li className="mb-6">
              <Link to="/" onClick={() => setMenuOpen(false)}>
                <img src={desktopLogo} alt="logo" className="w-40" />
              </Link>
            </li>

            {/* ------------ SERVICES DROPDOWN FOR MOBILE ------------*/}
            <li className="border-b border-gray-300">
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className={`flex w-full items-center justify-between px-2 py-3 text-left text-[15px] font-medium hover:text-primary ${
                  isActive ? 'text-primary' : 'text-slate-900'
                }`}
              >
                <span>Services</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16px"
                  height="16px"
                  className={`transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M12 16a1 1 0 0 1-.71-.29l-6-6a1 1 0 0 1 1.42-1.42l5.29 5.3 5.29-5.29a1 1 0 0 1 1.41 1.41l-6 6a1 1 0 0 1-.7.29z"
                    data-name="16"
                    fill="currentColor"
                  />
                </svg>
              </button>

              {/* Services Submenu */}
              <div className={`overflow-hidden transition-all duration-300 ${mobileServicesOpen ? 'max-h-[1000px]' : 'max-h-0'}`}>
                <ul className="space-y-1 pb-2 pl-4 pt-2">
                  {servicesWeOfferData.map((service) => (
                    <li
                      key={service.title}
                      onClick={() => handleNavigate(service.url)}
                      className="cursor-pointer rounded-md px-2 py-2 text-[14px] text-slate-700 hover:bg-primary hover:text-white"
                    >
                      {service.title}
                    </li>
                  ))}
                </ul>
              </div>
            </li>

            {/* ------------ PRODUCTS LINK ------------*/}
            <li className="border-b border-gray-300 px-2 py-3">
              <Link
                to="/products"
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-2 text-nowrap text-[15px] font-medium hover:text-primary ${
                  location.pathname.startsWith('/products') ? 'text-primary' : 'text-slate-900'
                }`}
              >
                Products
              </Link>
            </li>

            {/* ------------ CASE STUDY LINK ------------*/}
            <li className="border-b border-gray-300 px-2 py-3">
              <Link
                to="/case-studies"
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-2 text-nowrap text-[15px] font-medium hover:text-primary ${
                  location.pathname.startsWith('/case-studies') ? 'text-primary' : 'text-slate-900'
                }`}
              >
                Case Studies
              </Link>
            </li>

            {/* ------------ OTHER NAVIGATION LINKS ------------*/}
            {navigation.map(({ name, href }) => {
              const isActive = location.pathname === href;
              return (
                <li key={href} className="border-b border-gray-300 px-2 py-3">
                  <Link
                    to={href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-2 text-nowrap text-[15px] font-medium hover:text-primary ${
                      isActive ? 'text-primary' : 'text-slate-900'
                    }`}
                  >
                    {name}
                  </Link>
                </li>
              );
            })}
            <li className="border-b border-gray-300 px-2 py-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setJobsModalOpen(true);
                }}
                className="flex w-full items-center text-nowrap text-[15px] font-medium text-slate-900 hover:text-primary"
              >
                Jobs
              </button>
            </li>

            {/* ------------ BUTTONS INSIDE MOBILE MENU ------------*/}
            <li className="mt-6 flex flex-col flex-wrap gap-3">
              <div className="min-w-[120px] flex-1">{/* <LanguageSwitcher /> */}</div>
              <div className="min-w-[120px] flex-1">
                <Link to="/contact-us" className="block w-full" onClick={() => setMenuOpen(false)}>
                  <Button variant="primary" className="w-full rounded-lg py-2.5 text-sm" size="md">
                    {t('buttons.getStarted')}
                  </Button>
                </Link>
              </div>
            </li>
          </ul>
        </div>
      </header>
      {jobsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Glowingsoft Jobs"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setJobsModalOpen(false);
          }}
        >
          <div className="relative h-[calc(100vh-24px)] w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl sm:h-[calc(100vh-48px)]">
            <button
              type="button"
              onClick={() => setJobsModalOpen(false)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-bold text-slate-700 shadow-lg hover:text-primary"
              aria-label="Close Jobs"
            >
              x
            </button>
            <iframe
              title="Glowingsoft Jobs"
              src="https://glowingify.com/jobs"
              className="h-full w-full border-0"
              allow="clipboard-read; clipboard-write"
            />
          </div>
        </div>
      )}
    </div>
  );
};
