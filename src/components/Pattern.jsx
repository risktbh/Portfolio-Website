import styled from 'styled-components';
import { starTiles } from '../data/starTiles';

export default function Pattern() {
  return (
    <Sky aria-hidden="true">
      {starTiles.map(tile => (
        <div key={tile} className="stars" style={{ backgroundImage: `url("${tile}")` }} />
      ))}
    </Sky>
  );
}

const Sky = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  contain: strict;
  background: radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%);

  /* Reuse a strip of the original stars per layer. One tile height makes a seamless loop. */
  .stars {
    position: absolute;
    inset: 0 0 -512px;
    animation: star-rise linear infinite;
  }

  .stars:nth-child(1) {
    animation-duration: 12.8s;
  }

  .stars:nth-child(2) {
    animation-duration: 25.6s;
  }

  .stars:nth-child(3) {
    animation-duration: 38.4s;
  }

  @keyframes star-rise {
    to { transform: translateY(-512px); }
  }

  @media (prefers-reduced-motion: reduce) {
    .stars { animation: none; }
  }
`;
