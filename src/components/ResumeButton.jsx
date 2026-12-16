import React from 'react';
import styled from 'styled-components';

const ResumeButton = ({
  href = "https://drive.google.com/uc?export=download&id=1rczEFeuyN_a_3YW6qSv4gpVPrOtyifkk",
  text = "Download CV",
  className = "",
  onClick,
}) => {
  return (
    <StyledWrapper className={className}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="btn"
        onClick={onClick}
        aria-label="Download CV"
      >
        <span className="btn-text">{text}</span>
        <div className="container-stars">
          <div className="stars" />
        </div>
        <div className="glow">
          <div className="circle" />
          <div className="circle" />
        </div>
      </a>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  display: inline-flex;
  align-items: center;

  .btn {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    min-width: 10.25rem;
    padding: 0 1.25rem;
    height: 2.5rem;
    position: relative;
    overflow: hidden;
    cursor: pointer;
    text-decoration: none;
    border-radius: 9999px;
    background-size: 300% 300%;
    transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
    animation: gradient_301 5s ease infinite;
    border: double 3px transparent;
    background-image: linear-gradient(#0b0f19, #0b0f19),
      linear-gradient(
        137.48deg,
        #38bdf8 10%,
        #fe53bb 45%,
        #8f51ea 67%,
        #6366f1 87%
      );
    background-origin: border-box;
    background-clip: padding-box, border-box;
    box-shadow: 0 4px 15px -2px rgba(99, 102, 241, 0.25);
  }

  @media (min-width: 768px) and (max-width: 919px) {
    .btn {
      min-width: 8.5rem;
      padding: 0 0.625rem;
    }
  }

  .btn:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.6);
  }

  .container-stars {
    position: absolute;
    inset: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    overflow: hidden;
    transition: 0.5s ease;
    border-radius: 9999px;
    pointer-events: none;
  }

  .btn-text {
    position: relative;
    z-index: 3;
    font-family: inherit;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 1.2px;
    color: #ffffff;
    text-shadow: 0 0 6px rgba(255, 255, 255, 0.6), 0 0 12px rgba(129, 140, 248, 0.5);
    user-select: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .glow {
    position: absolute;
    display: flex;
    width: 10rem;
    inset: 0;
    margin: auto;
    pointer-events: none;
    z-index: 0;
  }

  .circle {
    width: 100%;
    height: 26px;
    animation: pulse_3011 4s infinite;
  }

  .circle:nth-of-type(1) {
    background: radial-gradient(ellipse, rgba(99, 102, 241, 0.45), transparent 75%);
  }

  .circle:nth-of-type(2) {
    background: radial-gradient(ellipse, rgba(56, 189, 248, 0.4), transparent 75%);
  }

  .btn:hover .container-stars {
    background-color: #0b0f19;
  }

  .btn:hover {
    transform: scale(1.05);
    box-shadow: 0 6px 22px -2px rgba(99, 102, 241, 0.45);
  }

  .btn:active {
    border: double 3px #818cf8;
    background-origin: border-box;
    background-clip: padding-box, border-box;
    animation: none;
    transform: scale(0.98);
  }

  .btn:active .circle {
    background: #6366f1;
  }

  .stars {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }

  .stars::after,
  .stars::before {
    content: "";
    position: absolute;
    background-image: radial-gradient(#fff 0.8px, transparent 1px);
    background-size: 50px 50px;
  }

  .stars::after {
    width: 110%;
    aspect-ratio: 1;
    top: 50%;
    left: -5%;
    translate: 0 -50%;
    animation: animStarRotate 90s linear infinite;
  }

  .stars::before {
    inset: 0 0 -50px;
    animation: animStar 1.4s linear infinite;
    opacity: 0.6;
  }

  @keyframes animStar {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(-50px);
    }
  }

  @keyframes animStarRotate {
    from {
      transform: rotate(360deg);
    }
    to {
      transform: rotate(0);
    }
  }

  @keyframes gradient_301 {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }

  @keyframes pulse_3011 {
    0% {
      transform: scale(0.75);
      opacity: 0.65;
    }
    70% {
      transform: scale(1);
      opacity: 1;
    }
    100% {
      transform: scale(0.75);
      opacity: 0.65;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .btn,
    .stars::after,
    .stars::before,
    .circle {
      animation: none !important;
      transition: none !important;
    }
  }
`;

export default ResumeButton;
