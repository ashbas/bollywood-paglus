// Original poster art with made-up titles. Decorative only.
const posters = [
  { title: ["DIL KA", "EXPRESS"], tag: "Romance on every platform", bg: "#d6246e", sun: "#ffb000", ink: "#fff3d6", art: "train" },
  { title: ["TOOFANI", "RAAT"], tag: "One night. Full drama.", bg: "#241552", sun: "#e8432e", ink: "#ffd23f", art: "storm" },
  { title: ["MASALA", "JUNCTION"], tag: "Extra spicy entertainer", bg: "#e8432e", sun: "#ffd23f", ink: "#fff3d6", art: "star" },
  { title: ["PYAAR KI", "PATANG"], tag: "Love is in the air", bg: "#0f8b8d", sun: "#ffd23f", ink: "#fff3d6", art: "kite" },
  { title: ["DHOL", "DHAMAKA"], tag: "Turn up the volume", bg: "#ffb000", sun: "#d6246e", ink: "#241552", art: "dhol" },
  { title: ["CHAI PE", "ISHQ"], tag: "A love story, freshly brewed", bg: "#7a1f3d", sun: "#0f8b8d", ink: "#ffd9a0", art: "chai" },
];

const art: Record<string, React.ReactNode> = {
  train: <><path d="M55 190h90v-55q0-30-45-30t-45 30z" /><rect x="68" y="125" width="64" height="26" rx="5" fill="#fff3d6" /><circle cx="75" cy="172" r="8" fill="#ffb000" /><circle cx="125" cy="172" r="8" fill="#ffb000" /><path d="M70 190l-22 30M130 190l22 30M62 203h76" stroke="currentColor" strokeWidth="6" fill="none" /></>,
  storm: <><path d="M55 140a25 25 0 0 1 12-48 38 38 0 0 1 70-4 28 28 0 0 1 8 52z" /><path d="M105 130l-30 50h22l-10 42 44-60h-24l16-32z" fill="#ffd23f" /></>,
  star: <path d="M100 85l17 42 45 3-35 29 11 44-38-24-38 24 11-44-35-29 45-3z" />,
  kite: <><path d="M100 80l48 55-48 65-48-65z" /><path d="M100 80v120M52 135q48-30 96 0" stroke="#ffd23f" strokeWidth="5" fill="none" /><path d="M100 200q25 10 5 25" stroke="currentColor" strokeWidth="4" fill="none" /></>,
  dhol: <><rect x="52" y="115" width="96" height="80" rx="26" /><path d="M66 118l20 74 20-74 20 74 12-60" stroke="#ffb000" strokeWidth="5" fill="none" /><path d="M48 90l42 32M152 90l-42 32" stroke="currentColor" strokeWidth="8" strokeLinecap="round" /></>,
  chai: <><path d="M62 130h70l-9 75H71z" /><path d="M130 145q30 2 20 25t-25 20" stroke="currentColor" strokeWidth="8" fill="none" /><path d="M80 118q-14-16 0-32M100 118q-14-16 0-32M120 118q-14-16 0-32" stroke="#ffd9a0" strokeWidth="5" fill="none" strokeLinecap="round" /></>,
};

export default function Posters() {
  return (
    <div className="posters" aria-hidden="true">
      {posters.map((p) => (
        <svg key={p.art} viewBox="0 0 200 300" style={{ color: p.ink === "#241552" ? p.ink : "#241552" }}>
          <rect width="200" height="300" fill={p.bg} />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M100 140L70-110h60z" fill={p.sun} opacity=".25" transform={`rotate(${i * 30} 100 140)`} />
          ))}
          <circle cx="100" cy="145" r="68" fill={p.sun} />
          <g fill="currentColor">{art[p.art]}</g>
          <rect x="8" y="8" width="184" height="284" fill="none" stroke={p.ink} strokeWidth="3" />
          {p.title.map((line, i) => (
            <text key={line} x="100" y={i ? 270 : 45} textAnchor="middle" fontSize={line.length > 7 ? 28 : 34} fontWeight="700" fill={p.ink}>{line}</text>
          ))}
          <text x="100" y="286" textAnchor="middle" fontSize="11" fill={p.ink}>{p.tag}</text>
        </svg>
      ))}
    </div>
  );
}
