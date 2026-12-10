import type { ProjectItem } from '../data/resumeData';

interface ProjectVisualProps {
  visualType: ProjectItem['visualType'];
  expanded?: boolean;
}

export default function ProjectVisual({
  visualType,
  expanded = false,
}: ProjectVisualProps) {
  const heightClass = expanded ? 'h-52 sm:h-64' : 'h-52 sm:h-56 lg:h-64';

  switch (visualType) {
    case 'superstore':
      return (
        <div
          className={`relative w-full overflow-hidden bg-[#0A080C] ${heightClass}`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(239,35,60,0.22),transparent_60%)]"
          />
          <svg
            viewBox="0 0 420 220"
            role="img"
            aria-label="Global Superstore multi-year sales and profit trend chart"
            className="relative z-10 h-full w-full"
          >
            {/* Subtle horizontal grid */}
            {[46, 86, 126, 166].map((y) => (
              <line
                key={y}
                x1="28"
                y1={y}
                x2="392"
                y2={y}
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="3 4"
              />
            ))}

            {/* Mini KPI cards top strip */}
            <rect x="28" y="16" width="108" height="34" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.09)" />
            <text x="38" y="30" fill="#A1A1AA" fontSize="8" fontFamily="var(--font-sans)">SALES 2011–14</text>
            <text x="38" y="43" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">Multi-Region</text>

            <rect x="148" y="16" width="108" height="34" rx="6" fill="rgba(239,35,60,0.12)" stroke="rgba(239,35,60,0.38)" />
            <text x="158" y="30" fill="#FCA5A5" fontSize="8" fontFamily="var(--font-sans)">PROFIT TREND</text>
            <text x="158" y="43" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">YoY Growth</text>

            <rect x="268" y="16" width="124" height="34" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.09)" />
            <text x="278" y="30" fill="#A1A1AA" fontSize="8" fontFamily="var(--font-sans)">SEGMENTS</text>
            <text x="278" y="43" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">3 Retail Tiers</text>

            {/* Year bars */}
            {[
              { x: 46, h: 48, year: '2011' },
              { x: 112, h: 66, year: '2012' },
              { x: 178, h: 86, year: '2013' },
              { x: 244, h: 108, year: '2014' },
            ].map((bar, i) => (
              <g key={bar.year}>
                <rect
                  x={bar.x}
                  y={184 - bar.h}
                  width="34"
                  height={bar.h}
                  rx="4"
                  fill={i === 3 ? '#EF233C' : 'rgba(239,35,60,0.34)'}
                />
                <text
                  x={bar.x + 17}
                  y="202"
                  textAnchor="middle"
                  fill="#A1A1AA"
                  fontSize="9"
                  fontFamily="var(--font-sans)"
                >
                  {bar.year}
                </text>
              </g>
            ))}

            {/* Profit growth overlay curve */}
            <path
              d="M 63 146 C 110 132, 140 112, 195 96 C 235 84, 260 72, 261 68"
              fill="none"
              stroke="#FF8A65"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {[
              [63, 146],
              [129, 122],
              [195, 96],
              [261, 68],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="4"
                fill="#0A080C"
                stroke="#FFF0E5"
                strokeWidth="2"
              />
            ))}

            {/* Segment share horizontal bars on right */}
            <text x="308" y="76" fill="#D4D4D8" fontSize="9" fontWeight="600" fontFamily="var(--font-sans)">Consumer</text>
            <rect x="308" y="82" width="84" height="7" rx="3.5" fill="rgba(255,255,255,0.08)" />
            <rect x="308" y="82" width="68" height="7" rx="3.5" fill="#EF233C" />

            <text x="308" y="114" fill="#D4D4D8" fontSize="9" fontWeight="600" fontFamily="var(--font-sans)">Corporate</text>
            <rect x="308" y="120" width="84" height="7" rx="3.5" fill="rgba(255,255,255,0.08)" />
            <rect x="308" y="120" width="52" height="7" rx="3.5" fill="#FF6B4A" />

            <text x="308" y="152" fill="#D4D4D8" fontSize="9" fontWeight="600" fontFamily="var(--font-sans)">Home Office</text>
            <rect x="308" y="158" width="84" height="7" rx="3.5" fill="rgba(255,255,255,0.08)" />
            <rect x="308" y="158" width="36" height="7" rx="3.5" fill="#F4F4F5" />
          </svg>
        </div>
      );

    case 'blinkit':
      return (
        <div
          className={`relative w-full overflow-hidden bg-[#0A090C] ${heightClass}`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_24%_22%,rgba(255,145,48,0.18),transparent_58%)]"
          />
          <svg
            viewBox="0 0 420 220"
            role="img"
            aria-label="Blinkit quick-commerce outlet tier and rating analytics visual"
            className="relative z-10 h-full w-full"
          >
            {/* Outlet Tier Comparison */}
            <text x="28" y="30" fill="#E4E4E7" fontSize="10" fontWeight="600" fontFamily="var(--font-sans)">
              OUTLET TIER VELOCITY
            </text>
            {[
              { label: 'Tier 1', w: 150, y: 46, color: '#EF233C' },
              { label: 'Tier 2', w: 122, y: 78, color: '#FF5A36' },
              { label: 'Tier 3', w: 168, y: 110, color: '#FF9F1C' },
            ].map((row) => (
              <g key={row.label}>
                <text x="28" y={row.y + 12} fill="#A1A1AA" fontSize="9" fontFamily="var(--font-sans)">
                  {row.label}
                </text>
                <rect x="74" y={row.y} width="180" height="16" rx="4" fill="rgba(255,255,255,0.06)" />
                <rect x="74" y={row.y} width={row.w} height="16" rx="4" fill={row.color} fillOpacity="0.88" />
              </g>
            ))}

            {/* Radial Rating Gauge on right */}
            <circle cx="336" cy="92" r="46" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="9" />
            <circle
              cx="336"
              cy="92"
              r="46"
              fill="none"
              stroke="#EF233C"
              strokeWidth="9"
              strokeDasharray="228 289"
              strokeLinecap="round"
              transform="rotate(-90 336 92)"
            />
            <text x="336" y="90" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800" fontFamily="var(--font-sans)">
              Q-COM
            </text>
            <text x="336" y="106" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="var(--font-sans)">
              RATINGS MIX
            </text>

            {/* Bottom Inventory Category strip */}
            {[
              { x: 28, label: 'Dairy & Fresh', fill: 'rgba(239,35,60,0.22)' },
              { x: 152, label: 'Snacks & Bev', fill: 'rgba(255,159,28,0.16)' },
              { x: 276, label: 'Household', fill: 'rgba(255,255,255,0.06)' },
            ].map((tile) => (
              <g key={tile.label}>
                <rect
                  x={tile.x}
                  y="156"
                  width="116"
                  height="42"
                  rx="7"
                  fill={tile.fill}
                  stroke="rgba(255,255,255,0.09)"
                />
                <text
                  x={tile.x + 12}
                  y="181"
                  fill="#F4F4F5"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="var(--font-sans)"
                >
                  {tile.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'ecommerce':
      return (
        <div
          className={`relative w-full overflow-hidden bg-[#09080D] ${heightClass}`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_70%_75%,rgba(239,35,60,0.22),transparent_60%)]"
          />
          <svg
            viewBox="0 0 420 220"
            role="img"
            aria-label="E-commerce executive multi-page marketplace performance chart"
            className="relative z-10 h-full w-full"
          >
            {/* Multi-page tab header */}
            <rect x="26" y="16" width="368" height="24" rx="5" fill="rgba(255,255,255,0.04)" />
            <rect x="30" y="20" width="84" height="16" rx="3" fill="#EF233C" />
            <text x="72" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="var(--font-sans)">EXECUTIVE</text>
            <text x="164" y="31" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="var(--font-sans)">DELIVERY SLA</text>
            <text x="256" y="31" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="var(--font-sans)">PAYMENTS</text>
            <text x="344" y="31" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="var(--font-sans)">SELLERS</text>

            {/* Area curve for marketplace orders */}
            <defs>
              <linearGradient id="ecomArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EF233C" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#EF233C" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 28 164 C 76 150, 98 118, 138 124 C 176 130, 198 78, 244 86 C 276 92, 294 64, 314 68 L 314 188 L 28 188 Z"
              fill="url(#ecomArea)"
            />
            <path
              d="M 28 164 C 76 150, 98 118, 138 124 C 176 130, 198 78, 244 86 C 276 92, 294 64, 314 68"
              fill="none"
              stroke="#FF3B52"
              strokeWidth="2.5"
            />

            {/* Payment Split Donut */}
            <circle cx="358" cy="120" r="32" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="8" />
            <circle
              cx="358"
              cy="120"
              r="32"
              fill="none"
              stroke="#EF233C"
              strokeWidth="8"
              strokeDasharray="132 201"
              transform="rotate(-90 358 120)"
            />
            <circle
              cx="358"
              cy="120"
              r="32"
              fill="none"
              stroke="#FF8A65"
              strokeWidth="8"
              strokeDasharray="46 201"
              strokeDashoffset="-136"
              transform="rotate(-90 358 120)"
            />
            <text x="358" y="176" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="var(--font-sans)">
              PAY MIX
            </text>
          </svg>
        </div>
      );

    case 'braking-hardware':
      return (
        <div
          className={`relative w-full overflow-hidden bg-[#08070B] ${heightClass}`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_32%_50%,rgba(239,35,60,0.24),transparent_62%)]"
          />
          <svg
            viewBox="0 0 520 220"
            role="img"
            aria-label="Autonomous braking system radar sweep and Arduino ROS sensor architecture"
            className="relative z-10 h-full w-full"
          >
            {/* Left Live Radar Cone */}
            <g transform="translate(135, 112)">
              <circle r="76" fill="rgba(239,35,60,0.06)" stroke="rgba(239,35,60,0.28)" strokeWidth="1" />
              <circle r="52" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1" strokeDasharray="3 4" />
              <circle r="28" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
              <line x1="-76" y1="0" x2="76" y2="0" stroke="rgba(255,255,255,0.07)" />
              <line x1="0" y1="-76" x2="0" y2="76" stroke="rgba(255,255,255,0.07)" />

              {/* Rotating radar beam */}
              <g className="animate-radar-sweep">
                <path
                  d="M 0 0 L 0 -76 A 76 76 0 0 1 54 -53 Z"
                  fill="rgba(239,35,60,0.32)"
                />
                <line x1="0" y1="0" x2="0" y2="-76" stroke="#FF4D29" strokeWidth="1.8" />
              </g>

              {/* Obstacle target marker */}
              <circle cx="34" cy="-26" r="5" fill="#FF3B52" />
              <circle cx="34" cy="-26" r="10" fill="none" stroke="#FF3B52" strokeOpacity="0.55" />
              <circle cx="0" cy="0" r="3.5" fill="#FFFFFF" />
            </g>

            {/* Right Embedded Sensor Bus Architecture */}
            <g>
              <line x1="252" y1="54" x2="328" y2="110" stroke="rgba(239,35,60,0.5)" strokeWidth="1.5" />
              <line x1="252" y1="110" x2="328" y2="110" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
              <line x1="252" y1="166" x2="328" y2="110" stroke="rgba(255,107,74,0.5)" strokeWidth="1.5" />
              <line x1="414" y1="110" x2="462" y2="110" stroke="#EF233C" strokeWidth="2" />

              {[
                { y: 38, label: 'RADAR / IR' },
                { y: 94, label: 'ESP32-CAM' },
                { y: 150, label: 'ROS NODE' },
              ].map((node) => (
                <g key={node.label}>
                  <rect x="228" y={node.y} width="84" height="32" rx="6" fill="rgba(20,14,18,0.9)" stroke="rgba(255,255,255,0.14)" />
                  <text x="270" y={node.y + 19} textAnchor="middle" fill="#E4E4E7" fontSize="9" fontWeight="600" fontFamily="var(--font-sans)">
                    {node.label}
                  </text>
                </g>
              ))}

              <rect x="334" y="84" width="102" height="52" rx="8" fill="rgba(239,35,60,0.16)" stroke="#EF233C" strokeWidth="1.5" />
              <text x="385" y="107" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="var(--font-sans)">
                ARDUINO MEGA
              </text>
              <text x="385" y="123" textAnchor="middle" fill="#FCA5A5" fontSize="8" fontFamily="var(--font-sans)">
                BRAKE ACTUATOR
              </text>
            </g>
          </svg>
        </div>
      );

    case 'sih-webapp':
    default:
      return (
        <div
          className={`relative w-full overflow-hidden bg-[#09070C] ${heightClass}`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_68%_32%,rgba(255,77,41,0.22),transparent_62%)]"
          />
          <svg
            viewBox="0 0 520 220"
            role="img"
            aria-label="Smart India Hackathon autonomous braking web application UI preview"
            className="relative z-10 h-full w-full"
          >
            {/* Simulated Clean Web App Frame */}
            <rect x="34" y="20" width="452" height="180" rx="12" fill="rgba(14,11,16,0.94)" stroke="rgba(255,255,255,0.12)" />
            <line x1="34" y1="48" x2="486" y2="48" stroke="rgba(255,255,255,0.08)" />
            <text x="52" y="38" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="var(--font-sans)">
              SIH AUTONOMOUS SAFETY INTERFACE
            </text>
            <text x="468" y="38" textAnchor="end" fill="#FF5266" fontSize="8" fontFamily="var(--font-sans)">
              UI/UX · IOT
            </text>

            {/* Left Top-Down Vehicle Proximity Graphic */}
            <rect x="52" y="64" width="196" height="118" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" />
            {/* Proximity warning arcs */}
            <path d="M 118 86 Q 150 70 182 86" fill="none" stroke="#EF233C" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 128 96 Q 150 84 172 96" fill="none" stroke="#FF7A2F" strokeWidth="2" strokeLinecap="round" />
            {/* Sleek top-down vehicle body */}
            <rect x="132" y="108" width="36" height="60" rx="10" fill="rgba(239,35,60,0.18)" stroke="#F4F4F5" strokeWidth="1.5" />
            <rect x="138" y="120" width="24" height="14" rx="3" fill="rgba(255,255,255,0.18)" />

            {/* Right Interface Control Blocks */}
            <rect x="266" y="64" width="200" height="52" rx="8" fill="rgba(239,35,60,0.12)" stroke="rgba(239,35,60,0.4)" />
            <text x="280" y="85" fill="#FCA5A5" fontSize="8" fontFamily="var(--font-sans)">COLLISION RESPONSE</text>
            <text x="280" y="104" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
              Auto-Brake Armed
            </text>

            <rect x="266" y="128" width="94" height="54" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
            <text x="278" y="149" fill="#A1A1AA" fontSize="8" fontFamily="var(--font-sans)">VISION FEED</text>
            <text x="278" y="168" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">ESP32-CAM</text>

            <rect x="372" y="128" width="94" height="54" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
            <text x="384" y="149" fill="#A1A1AA" fontSize="8" fontFamily="var(--font-sans)">TELEMETRY</text>
            <text x="384" y="168" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Real-Time</text>
          </svg>
        </div>
      );
  }
}
