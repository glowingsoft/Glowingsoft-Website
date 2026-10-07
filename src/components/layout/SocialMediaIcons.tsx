export default function SocialMediaIcons() {
  return (
    <div className="mt-6 sm:mt-0">
      <h2 className="text-md mb-2 font-medium text-white">Follow Us</h2>
      <ul className="flex items-center space-x-4">
        <li className="flex h-10 w-10 items-center justify-center rounded-full bg-[#252525]">
          <a
            href="https://web.facebook.com/glowingsoft"
            target="_blank"
            rel="noopener noreferrer"
            title="Facebook"
          >
            <svg className="svg-icon h-6 w-6 text-blue-400" viewBox="0 0 20 20">
              <path
                fill="none"
                d="M11.344,5.71c0-0.73,0.074-1.122,1.199-1.122h1.502V1.871h-2.404c-2.886,0-3.903,1.36-3.903,3.646v1.765h-1.8V10h1.8v8.128h3.601V10h2.403l0.32-2.718h-2.724L11.344,5.71z"
              ></path>
            </svg>
          </a>
        </li>

        <li className="flex h-10 w-10 items-center justify-center rounded-full bg-[#252525]">
          <a
            href="https://www.instagram.com/glowingsoft/"
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram"
          >
            <img loading="lazy"
              src="https://cdn.shopify.com/s/files/1/0704/6378/2946/files/icons8-instagram-48.png?v=1755590534"
              className="size-7"
              alt="insta"
            />
          </a>
        </li>

        <li className="flex h-10 w-10 items-center justify-center rounded-full bg-[#252525]">
          <a
            href="https://www.linkedin.com/company/glowingsoft"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
          >
            <img loading="lazy"
              src="https://cdn.shopify.com/s/files/1/0704/6378/2946/files/Group_1686555426.png?v=1755590534"
              className="size-5"
              alt="linkedIn"
            />
          </a>
        </li>

        <li className="flex h-10 w-10 items-center justify-center rounded-full bg-[#252525]">
          <a
            href="https://x.com/GlowingsoftT"
            target="_blank"
            rel="noopener noreferrer"
            title="Twitter"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="m17.687 3.063l-4.996 5.711l-4.32-5.711H2.112l7.477 9.776l-7.086 8.099h3.034l5.469-6.25l4.78 6.25h6.102l-7.794-10.304l6.625-7.571zm-1.064 16.06L5.654 4.782h1.803l10.846 14.34z"
              />
            </svg>
          </a>
        </li>
      </ul>
    </div>
  );
}
