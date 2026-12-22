import type { ArtworkKey } from '../data/portfolio';

function ResidentialArt() {
  return (
    <>
      <div className="cv-blueprint" aria-hidden="true" />
      <div className="cv-top">
        <span>R-01 / Residential building</span>
        <span>Plan · Model · BIM</span>
      </div>
      <svg
        className="cv-svg cv-res-svg"
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <g className="cv-res-plan">
          <rect x="42" y="112" width="234" height="208" strokeWidth="2" />
          <line x1="42" y1="214" x2="152" y2="214" />
          <line x1="152" y1="112" x2="152" y2="214" />
          <line x1="152" y1="270" x2="276" y2="270" />
          <line x1="214" y1="214" x2="214" y2="320" />
          <path d="M152 214 A32 32 0 0 1 184 182" strokeDasharray="3 4" strokeOpacity="0.7" />
          <path d="M214 270 A26 26 0 0 1 240 244" strokeDasharray="3 4" strokeOpacity="0.7" />
          <line x1="80" y1="112" x2="118" y2="112" stroke="#e0222d" strokeWidth="4" />
          <line x1="194" y1="320" x2="232" y2="320" stroke="#e0222d" strokeWidth="4" />
          <line x1="42" y1="214" x2="56" y2="214" stroke="#e0222d" strokeWidth="3" />
          <line x1="42" y1="96" x2="276" y2="96" strokeOpacity="0.5" />
          <line x1="42" y1="90" x2="42" y2="102" strokeOpacity="0.5" />
          <line x1="276" y1="90" x2="276" y2="102" strokeOpacity="0.5" />
          <line x1="26" y1="112" x2="26" y2="320" strokeOpacity="0.5" />
          <line x1="20" y1="112" x2="32" y2="112" strokeOpacity="0.5" />
          <line x1="20" y1="320" x2="32" y2="320" strokeOpacity="0.5" />
          <text x="159" y="142" fill="currentColor" stroke="none">
            BED 01
          </text>
          <text x="159" y="232" fill="currentColor" stroke="none">
            BED 02
          </text>
          <text x="65" y="142" fill="currentColor" stroke="none">
            LIVING
          </text>
          <text x="66" y="296" fill="currentColor" stroke="none">
            KITCHEN
          </text>
          <text x="226" y="300" fill="currentColor" stroke="none">
            BATH
          </text>
          <text x="142" y="84" fill="currentColor" stroke="none" textAnchor="middle">
            12.00 m
          </text>
        </g>

        <g className="cv-res-iso">
          <ellipse cx="482" cy="326" rx="118" ry="16" fill="rgba(247,243,236,0.05)" strokeOpacity="0.3" />
          <polygon points="398,166 458,136 568,136 508,166" fill="rgba(224,34,45,0.24)" stroke="#e0222d" />
          <polygon points="508,166 568,136 568,286 508,318" fill="rgba(247,243,236,0.05)" />
          <rect x="398" y="166" width="110" height="152" fill="rgba(247,243,236,0.08)" />
          <line x1="398" y1="216" x2="508" y2="216" />
          <line x1="508" y1="216" x2="568" y2="186" />
          <line x1="398" y1="266" x2="508" y2="266" />
          <line x1="508" y1="266" x2="568" y2="236" />
          <rect x="414" y="180" width="28" height="22" fill="rgba(247,243,236,0.18)" />
          <rect x="462" y="180" width="28" height="22" fill="rgba(247,243,236,0.18)" />
          <rect x="414" y="230" width="28" height="22" fill="rgba(247,243,236,0.14)" />
          <rect x="462" y="230" width="28" height="22" fill="rgba(224,34,45,0.55)" stroke="#e0222d" />
          <rect x="429" y="280" width="30" height="38" fill="rgba(10,10,10,0.4)" />
          <polygon points="520,184 552,168 552,190 520,206" fill="rgba(247,243,236,0.15)" />
          <polygon points="520,234 552,218 552,240 520,256" fill="rgba(247,243,236,0.15)" />
          <line x1="384" y1="318" x2="390" y2="318" stroke="#e0222d" strokeWidth="3" />
          <line x1="384" y1="166" x2="384" y2="318" stroke="#e0222d" strokeWidth="1.6" />
          <text x="372" y="244" fill="#e0222d" stroke="none" transform="rotate(-90 372 244)" textAnchor="middle">
            3 STOREYS
          </text>
        </g>
      </svg>
      <div className="cv-tags">
        <span>AutoCAD</span>
        <span>Revit / BIM</span>
        <span>SketchUp</span>
        <span>Excel</span>
      </div>
    </>
  );
}

function TakeoffArt() {
  const rows = [
    ['Excavation', 'm³', '=L×W×D'],
    ['Concrete', 'm³', '=SUM(E12:E48)'],
    ['Reinforcement', 'kg', '=BBS total'],
    ['Masonry', 'm³', '=area×thk'],
    ['Finishes', 'm²', '=room schedule'],
  ];

  return (
    <>
      <div className="cv-top cv-top--dark">
        <span>Q-02 / Quantity takeoff</span>
        <span>Sample calculation sheet</span>
      </div>
      <div className="cv-ledger">
        <div className="cv-ledger-head">
          <span>Item</span>
          <span>Unit</span>
          <span>Calculation</span>
          <span>Check</span>
        </div>
        {rows.map(([item, unit, calc], index) => (
          <div className="cv-ledger-row" key={item}>
            <span>
              <i>{String(index + 1).padStart(2, '0')}</i>
              {item}
            </span>
            <span>{unit}</span>
            <span className="cv-formula">{calc}</span>
            <span className="cv-check">Linked</span>
          </div>
        ))}
        <div className="cv-ledger-total">
          <span>Summary</span>
          <strong>Auto total</strong>
          <span>By work item</span>
        </div>
      </div>
      <div className="cv-takeoff-foot">
        <span>Excel · transparent formulas</span>
        <span>Qty × Rate = Amount</span>
      </div>
    </>
  );
}

function EarthworkArt() {
  return (
    <>
      <div className="cv-top">
        <span>R-03 / Road · Earthwork</span>
        <span>Cross-section · Chainage</span>
      </div>
      <svg
        className="cv-svg cv-road-svg"
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <defs>
          <pattern id="cvRoadCut" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="9" stroke="#f7f3ec" strokeOpacity="0.36" strokeWidth="1.4" />
          </pattern>
          <pattern id="cvRoadFill" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
            <line x1="0" y1="0" x2="0" y2="9" stroke="#f7f3ec" strokeOpacity="0.2" strokeWidth="1.4" />
          </pattern>
        </defs>

        <line x1="36" y1="340" x2="604" y2="340" strokeOpacity="0.18" />
        <line x1="36" y1="80" x2="36" y2="340" strokeOpacity="0.18" />
        <line x1="604" y1="80" x2="604" y2="340" strokeOpacity="0.18" />

        {/* Cut zone between existing ground and proposed road */}
        <path
          d="M110 162 C 150 196, 190 208, 252 222 L 110 222 Z"
          fill="url(#cvRoadCut)"
          stroke="none"
        />
        {/* Fill zone between proposed road and existing ground */}
        <path
          d="M392 222 L 512 268 C 550 278, 580 286, 606 292 L 606 292 C 560 290, 470 272, 392 246 Z"
          fill="url(#cvRoadFill)"
          stroke="none"
        />

        {/* Existing ground */}
        <path
          d="M40 136 C 130 166, 210 200, 300 230 C 400 262, 510 284, 604 300"
          strokeDasharray="7 7"
          strokeOpacity="0.72"
        />

        {/* Proposed road surface */}
        <path d="M110 222 C 150 206, 196 222, 252 222" strokeOpacity="0.4" />
        <path d="M252 222 L 392 222" stroke="#f7f3ec" strokeWidth="4" />
        <path d="M252 232 L 392 232" strokeOpacity="0.5" strokeDasharray="4 4" />
        <path d="M252 242 L 392 242" strokeOpacity="0.28" />
        <path d="M392 222 C 430 238, 470 254, 512 268" strokeOpacity="0.5" />

        {/* Centre line */}
        <line x1="322" y1="112" x2="322" y2="332" strokeDasharray="4 6" strokeOpacity="0.55" />
        <line x1="306" y1="222" x2="338" y2="222" stroke="#f7f3ec" strokeWidth="2" />

        {/* Dimension marks */}
        <line x1="252" y1="196" x2="392" y2="196" strokeOpacity="0.5" />
        <line x1="252" y1="190" x2="252" y2="202" strokeOpacity="0.5" />
        <line x1="392" y1="190" x2="392" y2="202" strokeOpacity="0.5" />
        <text x="322" y="186" fill="currentColor" stroke="none" textAnchor="middle">
          FORMATION WIDTH
        </text>

        <text x="164" y="244" fill="currentColor" stroke="none" textAnchor="middle">
          CUT
        </text>
        <text x="478" y="292" fill="currentColor" stroke="none" textAnchor="middle">
          FILL
        </text>
        <text x="322" y="350" fill="currentColor" stroke="none" textAnchor="middle">
          EXISTING GROUND
        </text>
        <text x="322" y="112" fill="currentColor" stroke="none" textAnchor="middle">
          CL
        </text>
      </svg>
      <div className="cv-road-legend">
        <span>Cut</span>
        <span>Fill</span>
        <span>Balance</span>
        <span>Civil 3D · Excel</span>
      </div>
    </>
  );
}

function GradingArt() {
  return (
    <>
      <div className="cv-top cv-top--dark">
        <span>G-04 / Site grading plan</span>
        <span>Existing · Proposed</span>
      </div>
      <svg
        className="cv-svg cv-grading-svg"
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="#14110f"
        aria-hidden="true"
      >
        <g strokeOpacity="0.09" strokeWidth="1">
          {[80, 160, 240, 320, 400].map((y) => (
            <line key={`h-${y}`} x1="0" y1={y} x2="640" y2={y} />
          ))}
          {[80, 160, 240, 320, 400, 480, 560].map((x) => (
            <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="400" />
          ))}
        </g>

        <g strokeOpacity="0.26" strokeWidth="1.2">
          {[0, 22, 44, 66, 88, 110, 132].map((offset) => (
            <path
              key={offset}
              d={`M-30 ${286 - offset} C 90 ${236 - offset}, 190 ${318 - offset}, 320 ${274 - offset} S 520 ${192 - offset}, 670 ${244 - offset}`}
            />
          ))}
        </g>

        <g strokeOpacity="0.14" strokeWidth="1">
          {[0, 22, 44, 66, 88].map((offset) => (
            <path
              key={`b-${offset}`}
              d={`M-20 ${430 - offset} C 130 ${372 - offset}, 250 ${456 - offset}, 410 ${394 - offset} S 590 ${332 - offset}, 680 ${360 - offset}`}
            />
          ))}
        </g>

        {/* Proposed surface */}
        <path
          d="M42 176 C 128 128, 226 150, 306 182 C 390 216, 478 166, 590 132"
          stroke="#b91c1c"
          strokeWidth="2.6"
          strokeDasharray="12 7"
        />

        {/* Cut zone */}
        <path
          d="M362 112 C 446 88, 534 110, 576 164 C 536 214, 446 224, 370 192 C 344 168, 344 134, 362 112 Z"
          fill="rgba(185, 28, 28, 0.14)"
          stroke="#b91c1c"
          strokeWidth="1.6"
          strokeDasharray="5 5"
        />
        {/* Fill zone */}
        <path
          d="M84 300 C 142 262, 222 272, 270 308 C 238 356, 144 366, 92 338 Z"
          fill="rgba(20, 17, 15, 0.07)"
          strokeOpacity="0.42"
          strokeWidth="1.4"
          strokeDasharray="4 5"
        />

        <g fill="#b91c1c" stroke="none">
          {[
            [112, 168],
            [208, 156],
            [292, 188],
            [402, 252],
            [506, 244],
            [566, 186],
            [456, 132],
            [168, 322],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="3.4" />
              <line x1={cx - 7} y1={cy} x2={cx + 7} y2={cy} stroke="#b91c1c" strokeWidth="1" />
              <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} stroke="#b91c1c" strokeWidth="1" />
            </g>
          ))}
        </g>

        <text x="470" y="158" fill="#b91c1c" stroke="none" textAnchor="middle" className="cv-svg-red">
          CUT
        </text>
        <text x="182" y="320" fill="#14110f" stroke="none" textAnchor="middle" opacity="0.68">
          FILL
        </text>
      </svg>
      <div className="cv-grading-legend">
        <span>Existing surface</span>
        <span>Proposed surface</span>
        <span>Spot levels</span>
        <span>Slopes</span>
      </div>
    </>
  );
}

function DrainageArt() {
  const nodes = [
    [110, 150],
    [220, 160],
    [310, 224],
    [420, 192],
    [500, 244],
    [566, 260],
    [180, 262],
    [330, 304],
    [440, 300],
  ];

  return (
    <>
      <div className="cv-glow cv-glow--drain" aria-hidden="true" />
      <div className="cv-top">
        <span>D-05 / Stormwater drainage</span>
        <span>Catchments · Flows · Sizing</span>
      </div>
      <svg
        className="cv-svg cv-drain-svg"
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path
          d="M58 96 L 282 66 L 360 190 L 220 300 L 66 252 Z"
          fill="rgba(224,34,45,0.1)"
          stroke="#e0222d"
          strokeDasharray="6 6"
        />
        <path
          d="M360 190 L 480 82 L 600 142 L 574 300 L 430 336 L 322 272 Z"
          fill="rgba(224,34,45,0.06)"
          stroke="#e0222d"
          strokeDasharray="6 6"
        />

        <g strokeWidth="2.6" strokeLinecap="round" strokeOpacity="0.86">
          <path d="M110 150 L 220 160 L 310 224 L 420 192 L 500 244 L 566 260" />
          <path d="M180 262 L 310 224" />
          <path d="M420 192 L 440 300" />
          <path d="M310 224 L 330 304" />
        </g>

        <g strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 5">
          <line x1="150" y1="118" x2="240" y2="126" />
          <line x1="360" y1="150" x2="446" y2="120" />
          <line x1="526" y1="306" x2="558" y2="284" />
        </g>

        <g fill="#0d0b0b" stroke="#f7f3ec" strokeWidth="2">
          {nodes.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="9" />
          ))}
        </g>
        <g fill="#e0222d" stroke="none">
          <circle cx="310" cy="224" r="5" />
          <circle cx="566" cy="260" r="5" />
        </g>

        <g fill="currentColor" stroke="none">
          <text x="110" y="132" textAnchor="middle">MH-01</text>
          <text x="220" y="142" textAnchor="middle">MH-02</text>
          <text x="310" y="204" textAnchor="middle">MH-03</text>
          <text x="420" y="174" textAnchor="middle">MH-04</text>
          <text x="500" y="226" textAnchor="middle">MH-05</text>
          <text x="180" y="284" textAnchor="middle">C-01</text>
          <text x="330" y="326" textAnchor="middle">C-02</text>
        </g>

        <text x="150" y="92" fill="#e0222d" stroke="none" textAnchor="middle">
          CATCHMENT A
        </text>
        <text x="500" y="112" fill="#e0222d" stroke="none" textAnchor="middle">
          CATCHMENT B
        </text>
      </svg>
      <div className="cv-tags">
        <span>Civil 3D</span>
        <span>StormCAD-type tools</span>
        <span>Excel</span>
      </div>
    </>
  );
}

function HydraulicArt() {
  return (
    <>
      <div className="cv-top cv-top--dark">
        <span>H-06 / HEC-RAS hydraulic model</span>
        <span>Water surface profile</span>
      </div>
      <svg
        className="cv-svg cv-hyd-svg"
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        stroke="#14110f"
        aria-hidden="true"
      >
        <g strokeOpacity="0.1" strokeWidth="1">
          {[110, 150, 190, 230, 270, 310].map((y) => (
            <line key={`h-${y}`} x1="70" y1={y} x2="600" y2={y} />
          ))}
          {[150, 240, 330, 420, 510].map((x) => (
            <line key={`v-${x}`} x1={x} y1="88" x2={x} y2="320" />
          ))}
        </g>

        <line x1="70" y1="78" x2="70" y2="320" strokeWidth="1.6" />
        <line x1="70" y1="320" x2="606" y2="320" strokeWidth="1.6" />

        {/* Water body under surface */}
        <path
          d="M70 226 C 160 214, 248 236, 348 220 S 512 186, 600 198 L 600 320 L 70 320 Z"
          fill="rgba(185, 28, 28, 0.09)"
          stroke="none"
        />
        {/* Energy grade faint */}
        <path
          d="M70 190 C 170 176, 260 202, 360 182 S 522 142, 600 154"
          stroke="#b91c1c"
          strokeOpacity="0.32"
          strokeWidth="1.6"
          strokeDasharray="3 6"
        />
        {/* Water surface */}
        <path
          d="M70 226 C 160 214, 248 236, 348 220 S 512 186, 600 198"
          stroke="#b91c1c"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Channel bed */}
        <path
          d="M70 286 C 168 270, 252 298, 352 284 S 520 252, 600 264"
          strokeWidth="2.2"
          strokeDasharray="8 6"
        />

        {/* Cross-section inset */}
        <g transform="translate(438 238)">
          <rect x="0" y="0" width="128" height="62" fill="rgba(247,243,236,0.72)" stroke="#14110f" strokeOpacity="0.25" />
          <path d="M10 12 L 34 50 L 94 50 L 118 12" stroke="#14110f" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M22 32 L 39 50 L 90 50 L 106 32 Z" fill="rgba(185, 28, 28, 0.22)" stroke="#b91c1c" strokeWidth="1.4" />
          <line x1="58" y1="10" x2="58" y2="54" stroke="#b91c1c" strokeWidth="1" strokeDasharray="3 4" />
          <text x="64" y="-8" fill="currentColor" stroke="none" textAnchor="middle">
            CROSS-SECTION
          </text>
        </g>

        <text x="86" y="180" fill="#b91c1c" stroke="none" className="cv-rot">
          WATER SURFACE
        </text>
        <text x="86" y="302" fill="currentColor" stroke="none" className="cv-rot">
          CHANNEL BED
        </text>
        <text x="600" y="342" fill="currentColor" stroke="none" textAnchor="end">
          DISTANCE →
        </text>
        <text x="54" y="92" fill="currentColor" stroke="none" textAnchor="middle" transform="rotate(-90 54 92)">
          ELEVATION
        </text>
      </svg>
      <div className="cv-tags">
        <span>HEC-RAS</span>
        <span>Civil 3D</span>
        <span>Short report</span>
        <span>Result figures</span>
      </div>
    </>
  );
}

const darkArtworks = new Set<ArtworkKey>(['residential', 'earthwork', 'drainage']);

export function ProjectArtwork({ artwork }: { artwork: ArtworkKey }) {
  return (
    <div
      className={`project-art project-art--${artwork}`}
      aria-hidden="true"
      data-cursor-theme={darkArtworks.has(artwork) ? 'dark' : undefined}
    >
      {artwork === 'residential' && <ResidentialArt />}
      {artwork === 'takeoff' && <TakeoffArt />}
      {artwork === 'earthwork' && <EarthworkArt />}
      {artwork === 'grading' && <GradingArt />}
      {artwork === 'drainage' && <DrainageArt />}
      {artwork === 'hydraulic' && <HydraulicArt />}
    </div>
  );
}
