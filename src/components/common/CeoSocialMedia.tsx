import './style.css';

export default function CeoSocialMedia() {
  return (
    <div>
      <ul className="example-2">
        {/* Facebook */}
        <li className="icon-content">
          <a
            rel="noopener noreferrer"
            data-social="facebook"
            aria-label="Facebook"
            href="https://www.facebook.com/cwtausif"
            target="_blank"
            className="!bg-[#efefef]"
          >
            <div className="filled" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z"
              />
            </svg>
          </a>
          <div className="tooltip">Facebook</div>
        </li>

        {/* Instagram */}
        <li className="icon-content">
          <a
            rel="noopener noreferrer"
            data-social="instagram"
            aria-label="Instagram"
            href="https://www.instagram.com/cwtausif"
            target="_blank"
            className="!bg-[#efefef]"
          >
            <div className="filled" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="M17.34 5.46a1.2 1.2 0 1 0 1.2 1.2a1.2 1.2 0 0 0-1.2-1.2m4.6 2.42a7.6 7.6 0 0 0-.46-2.43a4.9 4.9 0 0 0-1.16-1.77a4.7 4.7 0 0 0-1.77-1.15a7.3 7.3 0 0 0-2.43-.47C15.06 2 14.72 2 12 2s-3.06 0-4.12.06a7.3 7.3 0 0 0-2.43.47a4.8 4.8 0 0 0-1.77 1.15a4.7 4.7 0 0 0-1.15 1.77a7.3 7.3 0 0 0-.47 2.43C2 8.94 2 9.28 2 12s0 3.06.06 4.12a7.3 7.3 0 0 0 .47 2.43a4.7 4.7 0 0 0 1.15 1.77a4.8 4.8 0 0 0 1.77 1.15a7.3 7.3 0 0 0 2.43.47C8.94 22 9.28 22 12 22s3.06 0 4.12-.06a7.3 7.3 0 0 0 2.43-.47a4.7 4.7 0 0 0 1.77-1.15a4.85 4.85 0 0 0 1.16-1.77a7.6 7.6 0 0 0 .46-2.43c0-1.06.06-1.4.06-4.12s0-3.06-.06-4.12M20.14 16a5.6 5.6 0 0 1-.34 1.86a3.06 3.06 0 0 1-.75 1.15a3.2 3.2 0 0 1-1.15.75a5.6 5.6 0 0 1-1.86.34c-1 .05-1.37.06-4 .06s-3 0-4-.06a5.7 5.7 0 0 1-1.94-.3a3.3 3.3 0 0 1-1.1-.75a3 3 0 0 1-.74-1.15a5.5 5.5 0 0 1-.4-1.9c0-1-.06-1.37-.06-4s0-3 .06-4a5.5 5.5 0 0 1 .35-1.9A3 3 0 0 1 5 5a3.1 3.1 0 0 1 1.1-.8A5.7 5.7 0 0 1 8 3.86c1 0 1.37-.06 4-.06s3 0 4 .06a5.6 5.6 0 0 1 1.86.34a3.06 3.06 0 0 1 1.19.8a3.1 3.1 0 0 1 .75 1.1a5.6 5.6 0 0 1 .34 1.9c.05 1 .06 1.37.06 4s-.01 3-.06 4M12 6.87A5.13 5.13 0 1 0 17.14 12A5.12 5.12 0 0 0 12 6.87m0 8.46A3.33 3.33 0 1 1 15.33 12A3.33 3.33 0 0 1 12 15.33"
              />
            </svg>
          </a>
          <div className="tooltip">Instagram</div>
        </li>

        {/* LinkedIn */}
        <li className="icon-content">
          <a
            rel="noopener noreferrer"
            data-social="linkedin"
            aria-label="LinkedIn"
            href="https://www.linkedin.com/in/cwtausif/"
            target="_blank"
            className="!bg-[#efefef]"
          >
            <div className="filled" />
            <svg viewBox="0 0 448 512">
              <path
                fill="currentColor"
                d="M100.28 448H7.4V148.9h92.88zM53.79 
                108.1C24.09 108.1 0 83.5 0 
                53.4a53.4 53.4 0 01107 
                0c0 30.1-24.09 54.7-53.21 
                54.7zM447.9 448h-92.4V306.4c0-33.7-12.1-56.7-42.3-56.7-23.1 
                0-36.9 15.5-43 30.6-2.2 5.3-2.8 
                12.6-2.8 20v147.7H174.9s1.2-239.5 
                0-263.1h92.4v37.3c12.3-19 
                34.4-45.9 83.9-45.9 61.3 
                0 107.7 40 107.7 125.8V448z"
              />
            </svg>
          </a>
          <div className="tooltip">LinkedIn</div>
        </li>

        {/* X (Twitter) */}
        <li className="icon-content">
          <a
            rel="noopener noreferrer"
            data-social="x"
            aria-label="X"
            href="https://x.com/cwtausif"
            target="_blank"
            className="!bg-[#efefef]"
          >
            <div className="filled" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="M10.488 14.651L15.25 21h7l-7.858-10.478L20.93 3h-2.65l-5.117 5.886L8.75 3h-7l7.51 10.015L2.32 21h2.65zM16.25 19L5.75 5h2l10.5 14z"
              />
            </svg>
          </a>
          <div className="tooltip">X</div>
        </li>
      </ul>
    </div>
  );
}
