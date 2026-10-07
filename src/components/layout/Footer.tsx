import React from 'react';
import { Link } from 'react-router-dom';
import desktopLogo from '../../assets/logo/desktopLogo.png';
import { footerNavs } from './footerData';
import SocialMediaIcons from './SocialMediaIcons';
import './style.css';
// import footerImg from '../../assets/images/footer/footer-bg.jpg'

export const Footer: React.FC = () => {
  return (
    <>
      <footer className="mx-auto mt-2 w-full bg-black px-4 pb-14 pt-8 text-white md:px-8">
        <div className="max-full mx-auto xl:max-w-[90%]">
          <div className="flex-wrap justify-between gap-6 md:flex lg:gap-10">
            {/* Block 1 */}
            <div className="min-w-full sm:min-w-[22rem]">
              <div className="max-w-xs">
                <img loading="lazy" alt="Glowingsoft Technologies" title="logo" src={desktopLogo} className="w-[13rem] sm:w-[15rem]" />
                <p className="mt-4 text-[15px] leading-relaxed text-gray-300">
                  At Glowingsoft Technologies, our dedicated team of innovators, designers, and developers work tirelessly to deliver cutting-edge
                  solutions tailored to your business needs.
                </p>
              </div>

              <form data-glw-capture="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <label className="block pb-2 pt-4">Email Address</label>
                <div className="flex max-w-sm items-center rounded-full border border-gray-500 p-1">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="w-full bg-transparent px-2 py-1 outline-none placeholder:text-sm"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-primary p-2 py-1.5 text-sm text-white shadow-md outline-none focus:shadow-none sm:px-4"
                  >
                    Subscribe
                  </button>
                </div>
              </form>

              <div className="mt-3 items-center justify-between py-6 sm:flex">
                <SocialMediaIcons />
              </div>
            </div>

            {/* Block 2 */}
            <div className="mt-10 flex-1 items-start justify-between space-y-6 sm:flex md:mt-14 md:space-y-0">
              {footerNavs.map((item, idx) => (
                <ul className="space-y-2.5" key={idx}>
                  <h4 className="text-lg font-medium text-white">{item.label}</h4>
                  {item.items.map((el, idx) => (
                    <li key={idx}>
                      <Link to={el.href} className="text-[15px] text-gray-300 hover:text-gray-200 hover:underline">
                        {el.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}

              {/* Block 3: Contact Information */}
              <div className="mt-10 space-y-6 sm:flex md:mt-12 md:space-y-0">
                <ul className="space-y-4">
                  <h4 className="text-lg font-medium text-white">Contact Information 🇵🇰</h4>
                  <li>
                    <p className="mb-2 flex items-center justify-start gap-x-2 text-[15px] text-white">
                      <b>Address</b>
                    </p>
                    <p className="max-w-[15rem] text-[15px] text-gray-300 underline-offset-2 hover:underline">
                      <a title="Google Map" href="https://maps.app.goo.gl/WsuPKaNJVNt82PVs9" target="_blank" rel="noopener noreferrer">
                        2nd Floor, 92-B Commercial Broadway, DHA Phase 8, Lahore
                      </a>
                    </p>
                  </li>

                  <li>
                    <p className="mb-2 text-[15px] text-white">
                      <b>Phone Number</b>
                    </p>
                    <a href="tel:+923077898122" className="text-[15px] text-gray-300 hover:text-gray-200 hover:underline">
                      +92 307 7898122
                    </a>
                  </li>

                  <li>
                    <p className="mb-2 text-[15px] text-white">
                      <b>Email Address</b>
                    </p>
                    <div className="flex flex-col gap-1">
                      <a
                        href="mailto:info@glowingsoft.com"
                        title="Email info@glowingsoft.com"
                        className="text-[15px] text-gray-300 hover:text-gray-200 hover:underline"
                      >
                        info@glowingsoft.com
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              <style>{`
                .svg-icon path,
                .svg-icon polygon,
                .svg-icon rect {
                  fill: currentColor;
                }
              `}</style>
            </div>
          </div>
        </div>
      </footer>

      <div className="border-t border-dashed border-gray-500 bg-black px-2 py-8 text-center text-xs text-gray-300 sm:text-sm">
        <p>
          © {new Date().getFullYear()} <b>GLOWINGSOFT</b> Technologies. All Rights Reserved.
        </p>
      </div>
    </>
  );
};
