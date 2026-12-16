import styled from 'styled-components';

export default function Pattern() {
  return (
    <Sky aria-hidden="true">
      <div className="stars" />
      <div className="stars" />
      <div className="stars" />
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
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='768' height='512'%3E%3Cpath fill='white' d='M439 472h1v1h-1zM34 382h1v1h-1zM659 18h1v1h-1zM251 458h1v1h-1zM594 510h1v1h-1zM406 18h1v1h-1zM564 239h1v1h-1zM123 33h1v1h-1zM171 97h1v1h-1zM330 257h1v1h-1zM401 275h1v1h-1zM61 223h1v1h-1zM592 456h1v1h-1zM108 172h1v1h-1zM493 301h1v1h-1zM650 138h1v1h-1zM728 448h1v1h-1zM254 293h1v1h-1zM196 316h1v1h-1zM470 352h1v1h-1zM430 158h1v1h-1zM430 361h1v1h-1zM224 323h1v1h-1zM7 271h1v1h-1zM318 256h1v1h-1zM19 422h1v1h-1zM446 430h1v1h-1zM234 232h1v1h-1zM563 140h1v1h-1zM370 204h1v1h-1zM433 100h1v1h-1zM51 198h1v1h-1zM56 495h1v1h-1zM714 428h1v1h-1zM294 196h1v1h-1zM233 149h1v1h-1zM315 231h1v1h-1zM479 199h1v1h-1zM115 385h1v1h-1zM94 23h1v1h-1zM687 56h1v1h-1zM584 346h1v1h-1zM171 361h1v1h-1zM10 344h1v1h-1zM662 60h1v1h-1zM640 264h1v1h-1zM763 37h1v1h-1zM639 396h1v1h-1zM157 346h1v1h-1zM215 194h1v1h-1zM524 327h1v1h-1zM529 436h1v1h-1zM79 482h1v1h-1zM663 394h1v1h-1zM49 392h1v1h-1zM122 387h1v1h-1zM543 2h1v1h-1zM386 355h1v1h-1zM209 307h1v1h-1zM664 352h1v1h-1zM194 323h1v1h-1zM754 292h1v1h-1zM141 281h1v1h-1zM40 456h1v1h-1zM542 469h1v1h-1zM272 443h1v1h-1zM434 98h1v1h-1z'/%3E%3C/svg%3E");
  }

  .stars:nth-child(2) {
    animation-duration: 25.6s;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='863' height='512'%3E%3Cpath fill='white' d='M270 279h2v2h-2zM806 156h2v2h-2zM218 52h2v2h-2zM137 244h2v2h-2zM102 121h2v2h-2zM97 274h2v2h-2zM111 289h2v2h-2zM820 286h2v2h-2zM302 252h2v2h-2zM620 123h2v2h-2zM542 33h2v2h-2zM699 475h2v2h-2zM778 150h2v2h-2zM645 285h2v2h-2zM274 387h2v2h-2zM174 376h2v2h-2zM464 358h2v2h-2zM379 488h2v2h-2zM214 465h2v2h-2zM6 290h2v2h-2zM708 331h2v2h-2zM668 39h2v2h-2zM727 488h2v2h-2z'/%3E%3C/svg%3E");
  }

  .stars:nth-child(3) {
    animation-duration: 38.4s;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='968' height='512'%3E%3Cpath fill='white' d='M432 153h3v3h-3zM264 297h3v3h-3zM764 282h3v3h-3zM450 415h3v3h-3zM890 281h3v3h-3zM241 217h3v3h-3zM741 121h3v3h-3zM418 414h3v3h-3zM920 471h3v3h-3z'/%3E%3C/svg%3E");
  }

  @keyframes star-rise {
    to { transform: translateY(-512px); }
  }

  @media (prefers-reduced-motion: reduce) {
    .stars { animation: none; }
  }
`;
