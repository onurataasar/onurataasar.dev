import type { ArtName } from "@/lib/projects";

const box = (x: number, y: number, w: number, h: number, fill: string, key?: string) => (
  <g key={key}>
    <path d={`M${x} ${y}h${w}v${h}h${-w}z`} fill={fill} />
    <path d={`M${x + w * 0.72} ${y}h${w * 0.28}v${h}h${-w * 0.28}z`} fill="#06283a" opacity=".14" />
    <path d={`M${x + 12} ${y + h * 0.3}h${w * 0.4}M${x + 12} ${y + h * 0.3 + 12}h${w * 0.26}`} stroke="#fff" strokeWidth="5" />
  </g>
);

/** One product, three competing offers; the cheapest one is picked. */
function Offers() {
  return (
    <>
      <rect width="720" height="480" fill="#c0175d" />
      <path d="M0 372h720v108H0z" fill="#960f47" />
      <path d="M96 384h176l60 22H130z" fill="#6d0932" opacity=".6" />
      <path d="M96 150h150v234H96z" fill="#fff" />
      <path d="M246 150l36-26v234l-36 26z" fill="#e9c3d3" />
      <path d="M96 150l36-26h150l-36 26z" fill="#ffe3ee" />
      <path d="M96 290h150v44H96z" fill="#0b6385" />
      <path d="M160 190h22v24h24v22h-24v24h-22v-24h-24v-22h24z" fill="#c0175d" />
      {[
        { y: 84, w: 190 },
        { y: 190, w: 128 },
        { y: 296, w: 234 },
      ].map(({ y, w }, i) => (
        <g key={y}>
          <path d={`M364 ${y + 10}h290v78H364z`} fill="#6d0932" opacity=".45" />
          <rect x="352" y={y} width="290" height="78" rx="12" fill={i === 1 ? "#fff" : "#f7bcd3"} />
          <rect x="372" y={y + 20} width={w * 0.5} height="10" rx="5" fill="#06283a" opacity=".35" />
          <rect x="372" y={y + 44} width={w} height="14" rx="7" fill={i === 1 ? "#0b6385" : "#c0175d"} />
          {i === 1 && (
            <>
              <circle cx="602" cy={y + 39} r="18" fill="#0b6385" />
              <path d={`M593 ${y + 39}l7 7 12-14`} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
        </g>
      ))}
    </>
  );
}

/** A transfer van on the coast road, heading for its pin. */
function Route() {
  return (
    <>
      <rect width="720" height="480" fill="#8fd3ec" />
      <path d="M0 250L110 150l70 60 120-110 130 130 90-60 200 110v80H0z" fill="#4e93b1" />
      <path d="M300 100l130 130 90-60 200 110v10H330l-20-70z" fill="#3d809f" />
      <path d="M0 262h720v90H0z" fill="#0b6385" />
      <path d="M60 290h90M220 312h130M470 288h80M560 320h110" stroke="#8fd3ec" strokeWidth="4" strokeLinecap="round" opacity=".6" />
      <path d="M0 340h720v140H0z" fill="#0a2a38" />
      <path d="M0 340h720v10H0z" fill="#eaf4f7" />
      <path d="M20 440h80M160 440h80M300 440h80M440 440h80M580 440h80" stroke="#fff" strokeWidth="6" />
      <path d="M120 412h350l20 12H110z" fill="#041820" />
      <path d="M116 272q2-32 34-32h196q20 0 34 16l42 48 38 10q16 5 16 22v54q0 14-14 14H132q-16 0-16-16z" fill="#fff" />
      <path d="M116 340h360v50q0 14-14 14H132q-16 0-16-16z" fill="#d3e5ec" />
      <path d="M140 262h74v44h-74zM226 262h74v44h-74zM312 262h34q10 0 17 8l32 36h-83z" fill="#0a2a38" />
      <path d="M140 262h30l-24 44h-6zM226 262h30l-24 44h-6z" fill="#2c5568" />
      <path d="M460 330h16v18h-16z" fill="#ffd98a" />
      {[186, 408].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="402" r="31" fill="#041820" />
          <circle cx={cx} cy="402" r="15" fill="#a9c4cf" />
        </g>
      ))}
      <path d="M606 346c-44-58-58-82-58-112a58 58 0 0 1 116 0c0 30-14 54-58 112z" fill="#c0175d" />
      <path d="M606 346c44-58 58-82 58-112a58 58 0 0 0-58-58z" fill="#960f47" />
      <circle cx="606" cy="234" r="23" fill="#fff" />
    </>
  );
}

/** Pharmacy shelves, one slot running out of stock. */
function Shelf() {
  return (
    <>
      <rect width="720" height="480" fill="#2f7d4f" />
      <path d="M0 0h720v34H0z" fill="#1f6140" />
      {[176, 320, 464].map((y) => (
        <g key={y}>
          <path d={`M0 ${y}h720v16H0z`} fill="#f3ead7" />
          <path d={`M0 ${y + 16}h720v14H0z`} fill="#17492f" />
        </g>
      ))}
      {box(40, 76, 92, 100, "#fff6e6")}
      {box(140, 96, 76, 80, "#c0175d")}
      {box(224, 76, 92, 100, "#0b6385")}
      <path d="M356 104h52v72h-52zM364 84h36v20h-36z" fill="#f0a63a" />
      <path d="M356 124h52v34h-52z" fill="#fff6e6" />
      <path d="M424 104h52v72h-52zM432 84h36v20h-36z" fill="#f0a63a" />
      <path d="M424 124h52v34h-52z" fill="#fff6e6" />
      {box(520, 66, 150, 110, "#8fd3ec")}
      {box(40, 226, 150, 94, "#8fd3ec")}
      {box(206, 240, 84, 80, "#fff6e6")}
      <rect x="316" y="226" width="186" height="90" rx="10" fill="none" stroke="#bfe3cc" strokeWidth="5" strokeDasharray="14 12" />
      <path d="M409 250v42M388 271h42" stroke="#bfe3cc" strokeWidth="7" strokeLinecap="round" />
      {box(530, 216, 66, 104, "#c0175d")}
      {box(604, 216, 66, 104, "#c0175d")}
      {box(40, 372, 84, 92, "#0b6385")}
      {box(132, 372, 84, 92, "#0b6385")}
      <path d="M252 392h56v72h-56zM260 370h40v22h-40z" fill="#fff6e6" />
      <path d="M252 412h56v32h-56z" fill="#c0175d" />
      {box(344, 360, 150, 104, "#f0a63a")}
      {box(520, 380, 150, 84, "#fff6e6")}
    </>
  );
}

const arts = { offers: Offers, route: Route, shelf: Shelf };

export function ProjectArt({ name }: { name: ArtName }) {
  const Art = arts[name];
  return (
    <svg viewBox="0 0 720 480" className="block w-full rounded-2xl" aria-hidden="true">
      <Art />
    </svg>
  );
}
