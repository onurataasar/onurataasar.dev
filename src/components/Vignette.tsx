const scenes = {
  /* A kite in the bougainvillea's colours over the hills. */
  kite: (
    <>
      <path className="vg-sky" d="M0 0h420v280H0z" />
      <path className="vg-far" d="M0 196l48-34 40 22 58-58 46 40 42-22 62 46 50-30 74 40v80H0z" />
      <path className="vg-near" d="M0 236q90-44 190-14t230-10v68H0z" />
      <g className="kite">
        <path className="vg-string" d="M90 290Q150 190 268 112" />
        <path className="vg-pink" d="M268 112l-12-66 62 26z" />
        <path className="vg-rose" d="M268 112l50-40 14 52z" />
        <path className="vg-string" d="M332 124q20 8 14 24t12 26" />
        <path className="vg-pink" d="M340 142l14-4-4 14zM352 168l14 0-8 12z" />
      </g>
    </>
  ),
  /* The lighthouse works every night, by itself. */
  lighthouse: (
    <>
      <path className="vg-night" d="M0 0h420v280H0z" />
      <g className="vg-white">
        <circle cx="52" cy="44" r="1.8" />
        <circle cx="128" cy="26" r="1.4" />
        <circle cx="330" cy="38" r="2" />
        <circle cx="384" cy="92" r="1.4" />
        <circle cx="292" cy="70" r="1.2" />
      </g>
      <path className="lighthouse-beam vg-beam" d="M236 104L-60 36v124z" />
      <path className="vg-sea" d="M0 214h420v66H0z" />
      <path className="vg-night-land" d="M150 280q20-52 74-58 60-4 92 20t104 14v24z" />
      <path className="vg-white" d="M220 122h32l8 104h-48z" />
      <path className="vg-pink" d="M217.4 156h37.2l2 26h-41.2z" />
      <path className="vg-pink" d="M218 92q18-20 36 0z" />
      <path className="vg-light" d="M222 92h28v24h-28z" />
      <path className="vg-white" d="M212 116h48v7h-48z" />
    </>
  ),
  /* An open-air cinema. */
  cinema: (
    <>
      <path className="vg-night" d="M0 0h420v280H0z" />
      <g className="vg-white">
        <circle cx="40" cy="34" r="1.6" />
        <circle cx="382" cy="30" r="2" />
        <circle cx="356" cy="76" r="1.2" />
        <circle cx="66" cy="88" r="1.2" />
      </g>
      <path className="vg-night-land" d="M104 170h8v60h-8zM308 170h8v60h-8z" />
      <path className="vg-light" d="M92 44h236v132H92z" />
      <path className="vg-rose" d="M92 128q60-34 118-8t118-14v70H92z" />
      <circle className="vg-white" cx="262" cy="84" r="15" />
      <path className="vg-pink" d="M92 152q80-22 236 0v24H92z" />
      <path className="projector-beam vg-beam" d="M210 292L92 44h236z" />
      <g className="vg-night-land">
        <path d="M0 246h420v34H0z" />
        <circle cx="58" cy="236" r="14" />
        <circle cx="106" cy="238" r="13" />
        <circle cx="166" cy="235" r="14" />
        <circle cx="262" cy="237" r="13" />
        <circle cx="296" cy="234" r="14" />
        <circle cx="366" cy="237" r="14" />
      </g>
    </>
  ),
};

/** Small illustration for one of the interests on the home page. */
export function Vignette({ scene }: { scene: keyof typeof scenes }) {
  return (
    <svg className="vignette" viewBox="0 0 420 280" aria-hidden="true">
      {scenes[scene]}
    </svg>
  );
}
