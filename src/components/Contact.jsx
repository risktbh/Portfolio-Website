import styled from "styled-components";
import { FiBriefcase, FiCheck, FiMapPin, FiMonitor } from "react-icons/fi";
import { GiEarthAsiaOceania } from "react-icons/gi";
import MusicPlayer from "./MusicPlayer";
import styles from "./Contact.module.css";

const StyledWrapper = styled.div`
  display: inline-flex;

  button,
  a {
    font-family: inherit;
    font-size: 14.5px;
    font-weight: 600;
    letter-spacing: 0.01em;
    line-height: 1;
    background: royalblue;
    color: white;
    height: 40px;
    padding: 0 18px 0 14px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 12px;
    overflow: hidden;
    transition: all 0.25s ease-in-out;
    cursor: pointer;
    text-decoration: none;
    box-shadow: 0 4px 14px rgba(65, 105, 225, 0.35);
  }

  button:hover,
  a:hover {
    background: #3b60d1;
    box-shadow: 0 6px 18px rgba(65, 105, 225, 0.45);
  }

  button:focus-visible,
  a:focus-visible {
    outline: 2px solid #93c5fd;
    outline-offset: 2px;
  }

  button .svg-wrapper-1,
  a .svg-wrapper-1,
  button .svg-wrapper,
  a .svg-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  button span,
  a span {
    display: block;
    margin-left: 0.35em;
    transition: all 0.3s ease-in-out;
  }

  button svg,
  a svg {
    display: block;
    width: 18px;
    height: 18px;
    transform-origin: center center;
    transition: transform 0.3s ease-in-out;
  }

  button:hover .svg-wrapper,
  a:hover .svg-wrapper {
    animation: fly-1 0.6s ease-in-out infinite alternate;
  }

  button:hover svg,
  a:hover svg {
    transform: translateX(1.1em) rotate(45deg) scale(1.15);
  }

  button:hover span,
  a:hover span {
    transform: translateX(4.5em);
    opacity: 0;
  }

  button:active,
  a:active {
    transform: scale(0.96);
  }

  @media (max-width: 360px) {
    a, button { padding: 0 7px; height: 36px; font-size: 13px; }
  }

  @keyframes fly-1 {
    from {
      transform: translateY(0.1em);
    }

    to {
      transform: translateY(-0.1em);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    button:hover .svg-wrapper,
    a:hover .svg-wrapper {
      animation: none;
    }
    button,
    a,
    button span,
    a span,
    button svg,
    a svg {
      transition: none;
    }
  }
`;

const ContactButton = ({ href, text = "Send", onClick }) => {
  const content = (
    <>
      <div className="svg-wrapper-1">
        <div className="svg-wrapper">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={18}
            height={18}
            aria-hidden="true"
          >
            <path fill="none" d="M0 0h24v24H0z" />
            <path
              fill="currentColor"
              d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
            />
          </svg>
        </div>
      </div>
      <span>{text}</span>
    </>
  );

  return (
    <StyledWrapper>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${text} via Email`}
          onClick={onClick}
        >
          {content}
        </a>
      ) : (
        <button type="button" onClick={onClick} aria-label={`${text} via Email`}>
          {content}
        </button>
      )}
    </StyledWrapper>
  );
};

const workDetails = [
  {
    label: "Work Preference",
    icon: <FiMonitor aria-hidden="true" />,
    options: ["Remote", "Hybrid", "On-site"],
    theme: styles.preference,
  },
  {
    label: "Employment Type",
    icon: <FiBriefcase aria-hidden="true" />,
    options: ["Full-time", "Freelance", "Contract"],
    theme: styles.employment,
  },
];

function LocationGlobe() {
  return (
    <svg viewBox="0 0 240 176" className={styles.globe} aria-hidden="true" focusable="false">
      <defs>
        <pattern id="contact-land" width="3" height="3" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.05" fill="#8edcff" />
        </pattern>
        <radialGradient id="contact-ocean" cx="34%" cy="24%" r="80%">
          <stop stopColor="#273b86" />
          <stop offset=".7" stopColor="#122754" />
          <stop offset="1" stopColor="#0a1431" />
        </radialGradient>
        <linearGradient id="contact-rim" x2=".3" y2="1">
          <stop stopColor="#93e4ff" />
          <stop offset="1" stopColor="#6366f1" stopOpacity=".25" />
        </linearGradient>
        <radialGradient id="contact-beacon">
          <stop stopColor="#e0faff" />
          <stop offset=".27" stopColor="#38bdf8" stopOpacity=".75" />
          <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="#bae6fd">
        <circle cx="24" cy="50" r="1.4" />
        <circle cx="54" cy="20" r="1" />
        <circle cx="177" cy="12" r="1" />
        <circle cx="216" cy="77" r="1.4" />
        <path d="m196 25 1.3 4.7L202 31l-4.7 1.3L196 37l-1.3-4.7L190 31l4.7-1.3Z" />
      </g>
      <circle cx="120" cy="101" r="91" fill="url(#contact-land)" />
      <GiEarthAsiaOceania x="16" y="-3" size={208} fill="url(#contact-ocean)" />
      <g fill="none" stroke="#7dd3fc" strokeWidth=".7" opacity=".3">
        <ellipse cx="120" cy="101" rx="39" ry="91" />
        <ellipse cx="120" cy="101" rx="71" ry="91" />
        <path d="M120 10v182M29 101h182M39 60q81-26 162 0M39 142q81 26 162 0" />
      </g>
      <circle cx="120" cy="101" r="91" stroke="url(#contact-rim)" strokeWidth="1.5" fill="none" />
      <path d="M33 104C-77 236 304 60 204 64" stroke="#818cf8" strokeWidth="1.3" fill="none" />
      <path d="M34 70Q71 56 112 123T213 89" stroke="#bae6fd" strokeDasharray="3 4" fill="none" />
      <g transform="translate(112 123)">
        <circle r="30" fill="url(#contact-beacon)" />
        <circle r="12" fill="none" stroke="#bae6fd" />
        <circle r="5" fill="white" stroke="#38bdf8" strokeWidth="2" />
      </g>
    </svg>
  );
}

function ContactDetails() {
  return (
    <dl className={styles.details}>
      <div className={styles.location}>
        <dt><FiMapPin aria-hidden="true" />Location</dt>
        <dd>
          Indonesia <span className={styles.flag} aria-hidden="true" />
          <LocationGlobe />
        </dd>
      </div>
      {workDetails.map(({ label, icon, options, theme }) => (
        <div key={label} className={theme}>
          <dt>{icon}{label}</dt>
          <dd>
            <ul className={styles.options}>
              {options.map(option => (
                <li key={option}><FiCheck aria-hidden="true" />{option}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function Contact({ ready, musicSrc, musicSlot }) {
  const emailAddress = "mardiantoriski5@gmail.com";

  const getInTouchHref = `mailto:${emailAddress}?subject=Portfolio%20Inquiry&body=Hi%20Riski,%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect%20regarding...`;

  return (
    <section
      id="contact"
      className="flex flex-col justify-between py-3 sm:py-6 w-full"
    >
      <div className="bg-slate-900/95 border border-slate-800/80 rounded-2xl lg:rounded-3xl p-4 sm:p-7 lg:p-8 shadow-2xl w-full my-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-5 pb-3 sm:pb-6 border-b border-slate-800/80">
          <div>
            <h2 className="text-3xl lg:text-4xl xl:text-[42px] font-extrabold text-white tracking-tight">Contact</h2>
            <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-xl">
              Ready to collaborate or discuss opportunities?
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4 md:shrink-0">
            <div className="inline-flex items-center gap-1.5 px-2 sm:gap-2 sm:px-4 py-2 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-medium">
              <span className="relative flex h-2.5 w-2.5">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>Open to Opportunities</span>
            </div>

            <ContactButton href={getInTouchHref} text="Send" />
          </div>
        </div>

        <div className={styles.body}>
          <ContactDetails />
          <MusicPlayer ready={ready} musicSrc={musicSrc} musicSlot={musicSlot} />
        </div>
      </div>

      <footer className="py-2 sm:pt-4 px-14 max-[360px]:px-16 sm:px-12 text-center text-slate-400 text-xs sm:text-sm">
        © {new Date().getFullYear()} Riski Mardianto. Built with React and Tailwind CSS.
      </footer>
    </section>
  );
}
