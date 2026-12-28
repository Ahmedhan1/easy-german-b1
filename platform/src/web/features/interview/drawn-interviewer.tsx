import type { Voice } from "./interview";

const LOOKS = {
  A: { name: "Interviewerin", skin: "#e8b996", hair: "#3b2416", suit: "#1e3a5f", shirt: "#f8fafc", lips: "#be5a5a" },
  B: { name: "Interviewer", skin: "#d9a27c", hair: "#2a211b", suit: "#2b2f38", shirt: "#eaf2fb", lips: "#9a5b48" },
};

/** Stands in when the photo cannot be loaded: a drawn person in an office. */
export function DrawnInterviewer({ voice, speaks, listens }: { voice: Voice; speaks: boolean; listens: boolean }) {
  const { name, skin, hair, suit, shirt, lips } = LOOKS[voice];
  const woman = voice === "A";
  return (
    <svg
      viewBox="0 0 400 420"
      role="img"
      aria-label={name}
      preserveAspectRatio="xMidYMax slice"
      className="ivAv absolute inset-0 size-full bg-[#d3dfec]"
    >
      <rect x="-400" y="330" width="1200" height="90" fill="#7a5b43" />
      <rect x="20" y="30" width="90" height="120" fill="#d9eeff" stroke="#f4f7fb" strokeWidth="6" />
      <path d="M300 60 H380 M300 100 H380 M300 140 H380" stroke="#6b4f3a" strokeWidth="6" />
      <path d="M308 60 V34 M320 60 V30 M344 100 V72 M356 100 V68 M314 140 V114" stroke="#1d4ed8" strokeWidth="9" />
      <path d="M332 60 V36 M314 100 V74 M330 140 V110 M362 140 V116" stroke="#b45309" strokeWidth="9" />
      {woman && <path d="M136 150C104 220 100 300 124 352Q200 376 276 352C300 300 296 220 264 150Z" fill={hair} />}
      <path d="M70 420C74 345 112 312 160 300H240C288 312 326 345 330 420Z" fill={suit} />
      <path d="M168 300 200 360 232 300Z" fill={shirt} />
      {!woman && <path d="M193 306H207L211 318 200 372 189 318Z" fill="#9b1c1c" />}
      <path d="M160 300 200 360 178 410ZM240 300 200 360 222 410Z" fill="rgb(0 0 0/.18)" />
      <rect x="182" y="262" width="36" height="44" rx="14" fill={skin} />
      <g className={listens ? "animate-nod motion-reduce:animate-none" : ""}>
        <ellipse cx="200" cy="190" rx="66" ry="80" fill={skin} />
        <ellipse cx="134" cy="196" rx="10" ry="16" fill={skin} />
        <ellipse cx="266" cy="196" rx="10" ry="16" fill={skin} />
        <path
          d={
            woman
              ? "M132 190C126 120 160 100 200 102C246 100 278 126 268 196C262 160 244 138 214 132C190 150 160 150 140 160Z"
              : "M136 176C132 122 166 104 202 104C240 104 270 124 264 178C258 150 246 136 226 132C200 140 170 138 146 146Z"
          }
          fill={hair}
        />
        <path d="M160 160H184M216 160H240" stroke={hair} strokeWidth="5" strokeLinecap="round" />
        <g className="origin-[200px_178px] animate-blink motion-reduce:animate-none">
          <ellipse cx="172" cy="178" rx="9" ry="7" fill="#fff" />
          <ellipse cx="228" cy="178" rx="9" ry="7" fill="#fff" />
          <circle cx="173" cy="178" r="4.6" fill="#3b2a1f" />
          <circle cx="229" cy="178" r="4.6" fill="#3b2a1f" />
        </g>
        <path
          d="M200 186C196 200 194 206 200 208"
          stroke="rgb(120 60 30/.45)"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse
          cx="200"
          cy="224"
          rx="17"
          ry="9"
          fill="#7f1d1d"
          className={`origin-[200px_222px] ${speaks ? "animate-talk motion-reduce:animate-none" : "scale-y-25"}`}
        />
        <path d="M181 219Q200 214 219 219" stroke={lips} strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
