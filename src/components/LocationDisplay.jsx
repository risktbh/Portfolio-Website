import { useEffect, useState } from "react";
import { region } from "../data/contactMap";
import styles from "./Contact.module.css";

const zones = [
  ["WIB", "Asia/Jakarta"],
  ["WITA", "Asia/Makassar"],
  ["WIT", "Asia/Jayapura"],
].map(([name, timeZone]) => ({
  name,
  clock: new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" }),
}));

function LocalTimes({ visible }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!visible) return;
    let timer;
    const update = () => {
      setNow(new Date());
      timer = setTimeout(update, 60000 - Date.now() % 60000);
    };
    update();
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <ul className={styles.clocks} aria-label="Local times in Indonesia">
      {zones.map(({ name, clock }) => (
        <li key={name}>{name}<time>{clock.format(now)}</time></li>
      ))}
    </ul>
  );
}

// The regional SVG uses 9.6 units per degree, with 118° E on its centerline.
const purworejo = { longitude: 110.02, latitude: -7.72 };
const homeX = 280 + (purworejo.longitude - 118) * 9.6;
const homeY = 100 - purworejo.latitude * 9.6;

function IndonesiaMap() {
  const { coast, indonesia } = region;
  return (
    <svg viewBox="36 28 488 196" className={styles.chart} role="img"
      aria-label="Map of Indonesia with a home marker on Java">
      <g transform="scale(.5)" strokeLinejoin="round">
        <path d={coast} fill="#20334a" stroke="#344a66" strokeWidth="1" />
        <path d={indonesia} fill="#91b5da" stroke="#c3ddf4" strokeWidth="1.5" />
      </g>
      <g transform={`translate(${homeX} ${homeY})`} fill="none" stroke="#ffce9d"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle r="5" fill="#ffbe87" stroke="#142439" strokeWidth="2" />
        <path d="M-30 25Q-12 27-4 9m-10 5 10-5 2 11" />
        <g transform="translate(-102 12) rotate(-6)">
          <path d="M1 25C4 14 12-3 8 4S2 20 1 25C6 14 14 9 12 17S9 29 17 21" />
          <path d="M24 14C20 11 13 25 19 26C25 27 30 12 24 14C21 15 25 21 31 17" />
          <path d="M33 14L30 25C33 17 42 8 39 17L37 25C41 16 48 10 47 16S43 30 52 22" />
          <path d="M52 21C60 20 63 11 57 14C50 18 48 32 65 22" />
        </g>
      </g>
    </svg>
  );
}

export default function LocationDisplay({ visible }) {
  return (
    <div className={styles.display}>
      <div className={styles.viewport}>
        <IndonesiaMap />
      </div>
      <LocalTimes visible={visible} />
    </div>
  );
}
