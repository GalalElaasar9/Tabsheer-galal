// Visual SVG Illustrations and Architectural Components for Unit 1 Lesson 1 (Evolution of IT & Social Transformation)

/** 1. Stylized Vacuum Tube (الصمامات المفرغة - الأربعينيات والستينيات) */
export const VacuumTubeSvg = ({ size = 110 }: { size?: number }) => (
  <svg width={size} height={size * 1.25} viewBox="0 0 100 125" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Glass envelope glow & shadow */}
    <rect x="25" y="10" width="50" height="75" rx="25" fill="#1e1822" stroke="#f43f5e" strokeWidth="2.5" />
    <path d="M32 20 Q50 15 68 20" stroke="#fda4af" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    
    {/* Internal glowing anode plate & hot filament */}
    <rect x="36" y="28" width="28" height="42" rx="4" fill="#2d1520" stroke="#fb7185" strokeWidth="1.5" />
    <path d="M43 70 V38 Q50 32 57 38 V70" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="50" cy="48" r="8" fill="#f59e0b" opacity="0.3" filter="blur(2px)" />
    <circle cx="50" cy="48" r="4" fill="#fef08a" />
    
    {/* Grid wire spiral */}
    <path d="M38 42 H62 M38 50 H62 M38 58 H62" stroke="#fda4af" strokeWidth="1" strokeDasharray="2 2" opacity="0.8" />
    
    {/* Base collar */}
    <rect x="30" y="82" width="40" height="18" rx="3" fill="#334155" stroke="#64748b" strokeWidth="2" />
    <rect x="33" y="85" width="34" height="4" fill="#475569" />
    
    {/* Connecting metal pins */}
    <rect x="35" y="100" width="4" height="15" rx="1.5" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
    <rect x="43" y="100" width="4" height="15" rx="1.5" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
    <rect x="53" y="100" width="4" height="15" rx="1.5" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
    <rect x="61" y="100" width="4" height="15" rx="1.5" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
    
    {/* Caption */}
    <text x="50" y="122" fill="#fb7185" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">صمام مفرغ</text>
  </svg>
);

/** 2. Stylized ENIAC Mainframe Cabinet (حاسب إينياك العملاق - الأربعينيات) */
export const EniacMachineSvg = ({ size = 140 }: { size?: number }) => (
  <svg width={size} height={size * 0.9} viewBox="0 0 160 144" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Giant rack frame */}
    <rect x="10" y="12" width="140" height="116" rx="6" fill="#131622" stroke="#f43f5e" strokeWidth="2.5" />
    
    {/* 3 Main vertical panels */}
    <line x1="56" y1="12" x2="56" y2="128" stroke="#334155" strokeWidth="2" />
    <line x1="104" y1="12" x2="104" y2="128" stroke="#334155" strokeWidth="2" />
    
    {/* Panel 1: Indicator lights matrix */}
    <g fill="#fb7185">
      <circle cx="22" cy="26" r="2.5" /><circle cx="33" cy="26" r="2.5" /><circle cx="44" cy="26" r="2.5" />
      <circle cx="22" cy="36" r="2.5" /><circle cx="33" cy="36" r="2.5" /><circle cx="44" cy="36" r="2.5" fill="#f59e0b" />
      <circle cx="22" cy="46" r="2.5" fill="#38bdf8" /><circle cx="33" cy="46" r="2.5" /><circle cx="44" cy="46" r="2.5" />
      <circle cx="22" cy="56" r="2.5" /><circle cx="33" cy="56" r="2.5" fill="#f59e0b" /><circle cx="44" cy="56" r="2.5" />
    </g>
    <rect x="18" y="68" width="30" height="20" rx="2" fill="#1e293b" stroke="#475569" strokeWidth="1" />
    <rect x="20" y="94" width="26" height="24" rx="2" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
    
    {/* Panel 2: Dial knobs and patch cables */}
    <rect x="62" y="20" width="36" height="42" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1" />
    <circle cx="71" cy="30" r="4" fill="#334155" stroke="#cbd5e1" strokeWidth="1" />
    <circle cx="89" cy="30" r="4" fill="#334155" stroke="#cbd5e1" strokeWidth="1" />
    <circle cx="71" cy="48" r="4" fill="#334155" stroke="#cbd5e1" strokeWidth="1" />
    <circle cx="89" cy="48" r="4" fill="#334155" stroke="#cbd5e1" strokeWidth="1" />
    
    {/* Plugged patch wires */}
    <path d="M71 52 C 71 85, 95 85, 95 105" stroke="#f59e0b" strokeWidth="2" fill="none" />
    <path d="M89 34 C 89 75, 40 75, 40 105" stroke="#38bdf8" strokeWidth="2" fill="none" />
    <path d="M71 34 C 71 65, 125 65, 125 90" stroke="#f43f5e" strokeWidth="2" fill="none" />
    
    {/* Panel 3: Punch card slots & registers */}
    <rect x="110" y="20" width="34" height="28" rx="2" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
    <rect x="115" y="28" width="24" height="3" fill="#e2e8f0" />
    <rect x="115" y="36" width="24" height="3" fill="#e2e8f0" />
    
    <rect x="110" y="56" width="34" height="60" rx="3" fill="#0f172a" stroke="#475569" strokeWidth="1" />
    <circle cx="127" cy="74" r="9" stroke="#fb7185" strokeWidth="1.5" strokeDasharray="3 2" />
    <circle cx="127" cy="74" r="3" fill="#fb7185" />
    <rect x="116" y="96" width="22" height="12" rx="2" fill="#334155" />
    
    {/* Rack bottom feet */}
    <rect x="18" y="128" width="14" height="6" rx="2" fill="#475569" />
    <rect x="128" y="128" width="14" height="6" rx="2" fill="#475569" />
    
    {/* Plaque label */}
    <rect x="58" y="105" width="44" height="14" rx="2" fill="#1e293b" stroke="#f43f5e" strokeWidth="1" />
    <text x="80" y="115" fill="#f43f5e" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">ENIAC 1946</text>
  </svg>
);

/** 3. Stylized Retro Personal Computer (الحاسب الشخصي PC - السبعينيات والثمانينيات) */
export const RetroPcSvg = ({ size = 135 }: { size?: number }) => (
  <svg width={size} height={size * 0.95} viewBox="0 0 150 142" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* CRT Monitor housing */}
    <rect x="25" y="10" width="100" height="76" rx="8" fill="#1f2438" stroke="#3b82f6" strokeWidth="2.5" />
    {/* Curved screen bezel */}
    <rect x="32" y="16" width="86" height="58" rx="6" fill="#0b0f19" stroke="#60a5fa" strokeWidth="1.5" />
    {/* Glowing Green Phosphor Display with terminal prompt */}
    <rect x="36" y="20" width="78" height="50" rx="4" fill="#061a12" />
    <text x="42" y="35" fill="#22c55e" fontSize="7.5" fontWeight="bold" fontFamily="monospace">C:\&gt; RUN SYSTEM</text>
    <text x="42" y="47" fill="#4ade80" fontSize="7" fontFamily="monospace">PERSONAL COMPUTER</text>
    <text x="42" y="58" fill="#86efac" fontSize="7" fontFamily="monospace">1980s ERA READY_</text>
    <rect x="100" y="52" width="5" height="7" fill="#22c55e" opacity="0.8" />
    
    {/* Monitor neck / swivel stand */}
    <rect x="65" y="86" width="20" height="8" fill="#334155" stroke="#475569" strokeWidth="1" />
    
    {/* Desktop Case Unit (أفقي تحت الشاشة) */}
    <rect x="15" y="94" width="120" height="28" rx="4" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
    {/* Dual 5.25" / 3.5" Floppy Disk Slots */}
    <rect x="85" y="100" width="42" height="7" rx="1.5" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
    <line x1="88" y1="103.5" x2="124" y2="103.5" stroke="#475569" strokeWidth="1.5" />
    <circle cx="121" cy="103.5" r="1.5" fill="#22c55e" />
    
    <rect x="85" y="110" width="42" height="7" rx="1.5" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
    <line x1="88" y1="113.5" x2="124" y2="113.5" stroke="#475569" strokeWidth="1.5" />
    <circle cx="121" cy="113.5" r="1.5" fill="#f59e0b" />
    
    {/* Ventilation slats and power button */}
    <line x1="25" y1="102" x2="60" y2="102" stroke="#475569" strokeWidth="1.5" />
    <line x1="25" y1="107" x2="60" y2="107" stroke="#475569" strokeWidth="1.5" />
    <line x1="25" y1="112" x2="60" y2="112" stroke="#475569" strokeWidth="1.5" />
    <circle cx="70" cy="107" r="3.5" fill="#ef4444" stroke="#fca5a5" strokeWidth="1" />
    
    {/* Keyboard on desk */}
    <rect x="22" y="126" width="96" height="12" rx="2" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
    <g fill="#475569">
      <rect x="26" y="128" width="6" height="3" rx="0.5" />
      <rect x="34" y="128" width="6" height="3" rx="0.5" />
      <rect x="42" y="128" width="6" height="3" rx="0.5" />
      <rect x="50" y="128" width="6" height="3" rx="0.5" />
      <rect x="58" y="128" width="6" height="3" rx="0.5" />
      <rect x="66" y="128" width="6" height="3" rx="0.5" />
      <rect x="74" y="128" width="14" height="3" rx="0.5" fill="#3b82f6" />
      
      <rect x="30" y="133" width="50" height="3" rx="0.5" fill="#64748b" />
      <rect x="84" y="133" width="10" height="3" rx="0.5" />
      <rect x="98" y="133" width="14" height="3" rx="0.5" fill="#22c55e" />
    </g>
    
    {/* Retro Mouse with cord */}
    <rect x="124" y="126" width="12" height="12" rx="3" fill="#334155" stroke="#64748b" strokeWidth="1" />
    <line x1="130" y1="126" x2="130" y2="132" stroke="#64748b" strokeWidth="1" />
    <path d="M130 126 Q130 120 122 120" stroke="#64748b" strokeWidth="1" fill="none" />
  </svg>
);

/** 4. Stylized Web & Internet Browser (الإنترنت والويب والبريد الإلكتروني - التسعينيات) */
export const WebInternetSvg = ({ size = 140 }: { size?: number }) => (
  <svg width={size} height={size * 0.92} viewBox="0 0 150 138" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Global network globe background */}
    <circle cx="115" cy="40" r="28" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" opacity="0.7" />
    <ellipse cx="115" cy="40" rx="28" ry="12" stroke="#34d399" strokeWidth="1" opacity="0.6" />
    <line x1="115" y1="12" x2="115" y2="68" stroke="#34d399" strokeWidth="1" opacity="0.6" />
    <circle cx="102" cy="35" r="2.5" fill="#a7f3d0" />
    <circle cx="128" cy="45" r="2.5" fill="#a7f3d0" />
    
    {/* 90s Web Browser Window (Netscape / WWW style) */}
    <rect x="8" y="20" width="112" height="88" rx="6" fill="#13231f" stroke="#10b981" strokeWidth="2.5" />
    
    {/* Window Title Bar */}
    <rect x="8" y="20" width="112" height="16" rx="6" fill="#047857" />
    <circle cx="16" cy="28" r="2.5" fill="#f87171" />
    <circle cx="23" cy="28" r="2.5" fill="#fbbf24" />
    <circle cx="30" cy="28" r="2.5" fill="#34d399" />
    <text x="40" y="31" fill="#ecfdf5" fontSize="7.5" fontWeight="bold" fontFamily="monospace">WorldWideWeb · 1990s</text>
    
    {/* URL Address Bar */}
    <rect x="14" y="40" width="100" height="12" rx="2" fill="#0f172a" stroke="#34d399" strokeWidth="1" />
    <text x="18" y="49" fill="#34d399" fontSize="6.5" fontFamily="monospace">http://www.info.org</text>
    
    {/* Web Page Content Wireframe */}
    <rect x="14" y="56" width="46" height="5" rx="1" fill="#34d399" />
    <rect x="14" y="64" width="70" height="3" rx="0.5" fill="#6ee7b7" opacity="0.8" />
    <rect x="14" y="70" width="60" height="3" rx="0.5" fill="#6ee7b7" opacity="0.8" />
    <rect x="14" y="76" width="65" height="3" rx="0.5" fill="#38bdf8" /> {/* Hyperlink */}
    
    <rect x="86" y="56" width="28" height="26" rx="2" fill="#064e3b" stroke="#34d399" strokeWidth="1" />
    <path d="M92 76 L100 64 L108 76 Z" fill="#10b981" />
    <circle cx="106" cy="62" r="2" fill="#fef08a" />
    
    {/* Flying Email Envelope (البريد الإلكتروني) */}
    <g transform="translate(68, 76)">
      {/* Motion trail */}
      <path d="M-15 30 Q 5 28, 20 20" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" fill="none" />
      {/* Envelope body */}
      <rect x="10" y="8" width="58" height="38" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
      {/* Flap lines */}
      <path d="M12 10 L39 30 L66 10" stroke="#38bdf8" strokeWidth="2" fill="none" />
      <path d="M12 44 L28 28 M66 44 L50 28" stroke="#64748b" strokeWidth="1.5" />
      {/* Center @ badge */}
      <circle cx="39" cy="27" r="7" fill="#0284c7" />
      <text x="39" y="31" fill="#f0f9ff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">@</text>
    </g>
    
    {/* Caption */}
    <text x="50" y="128" fill="#34d399" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">الويب + البريد الإلكتروني</text>
  </svg>
);

/** 5. Stylized Modern Smartphone (الهواتف الذكية - العقد الأول من الألفية) */
export const SmartphoneSvg = ({ size = 125 }: { size?: number }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Sleek smartphone body */}
    <rect x="18" y="6" width="64" height="116" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
    <rect x="22" y="10" width="56" height="108" rx="10" fill="#090d16" />
    
    {/* Speaker earpiece & front camera */}
    <rect x="42" y="14" width="16" height="3" rx="1.5" fill="#475569" />
    <circle cx="63" cy="15.5" r="1.5" fill="#38bdf8" />
    
    {/* Screen Display */}
    <rect x="25" y="22" width="50" height="84" rx="4" fill="#171e2e" />
    
    {/* Status Bar */}
    <text x="29" y="30" fill="#cbd5e1" fontSize="5" fontWeight="bold" fontFamily="sans-serif">09:41</text>
    <path d="M64 26 H70 V30 H64 Z" stroke="#38bdf8" strokeWidth="0.8" fill="none" />
    <rect x="65" y="27" width="3" height="2" fill="#38bdf8" />
    
    {/* App Icons Grid */}
    <g transform="translate(28, 36)">
      {/* Row 1 */}
      <rect x="0" y="0" width="9" height="9" rx="2.5" fill="#3b82f6" />
      <text x="4.5" y="7" fill="#fff" fontSize="5" textAnchor="middle">🌐</text>
      
      <rect x="15" y="0" width="9" height="9" rx="2.5" fill="#10b981" />
      <text x="19.5" y="7" fill="#fff" fontSize="5" textAnchor="middle">✉️</text>
      
      <rect x="30" y="0" width="9" height="9" rx="2.5" fill="#f59e0b" />
      <text x="34.5" y="7" fill="#fff" fontSize="5" textAnchor="middle">📷</text>
      
      {/* Row 2 */}
      <rect x="0" y="14" width="9" height="9" rx="2.5" fill="#ef4444" />
      <text x="4.5" y="21" fill="#fff" fontSize="5" textAnchor="middle">🗺️</text>
      
      <rect x="15" y="14" width="9" height="9" rx="2.5" fill="#8b5cf6" />
      <text x="19.5" y="21" fill="#fff" fontSize="5" textAnchor="middle">💬</text>
      
      <rect x="30" y="14" width="9" height="9" rx="2.5" fill="#06b6d4" />
      <text x="34.5" y="21" fill="#fff" fontSize="5" textAnchor="middle">🎵</text>
      
      {/* Row 3 */}
      <rect x="0" y="28" width="9" height="9" rx="2.5" fill="#ec4899" />
      <text x="4.5" y="35" fill="#fff" fontSize="5" textAnchor="middle">🛒</text>
      
      <rect x="15" y="28" width="9" height="9" rx="2.5" fill="#6366f1" />
      <text x="19.5" y="35" fill="#fff" fontSize="5" textAnchor="middle">💳</text>
      
      <rect x="30" y="28" width="9" height="9" rx="2.5" fill="#14b8a6" />
      <text x="34.5" y="35" fill="#fff" fontSize="5" textAnchor="middle">📚</text>
    </g>
    
    {/* Notification Banner */}
    <rect x="28" y="80" width="44" height="14" rx="3" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
    <text x="50" y="87" fill="#fbbf24" fontSize="4.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">الإنترنت في جيبك 24/7</text>
    <text x="50" y="92" fill="#cbd5e1" fontSize="4" textAnchor="middle" fontFamily="Cairo, sans-serif">وصول فوري أينما ذهبت</text>
    
    {/* Bottom Touch Home Button / Bar */}
    <circle cx="50" cy="112" r="4.5" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
    
    {/* Wireless Signal Waves (WiFi / 4G) */}
    <path d="M12 36 Q6 45 12 54" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M8 30 Q-1 45 8 60" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
    <path d="M88 36 Q94 45 88 54" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M92 30 Q101 45 92 60" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
  </svg>
);

/** 6. Stylized Cloud Computing & AI (الحوسبة السحابية والذكاء الاصطناعي - العقد الثاني وما بعده) */
export const CloudAiSvg = ({ size = 150 }: { size?: number }) => (
  <svg width={size} height={size * 0.85} viewBox="0 0 160 136" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Central Glowing Digital Cloud */}
    <path
      d="M45 75 A 22 22 0 0 1 75 52 A 28 28 0 0 1 122 58 A 20 20 0 0 1 138 78 A 18 18 0 0 1 126 98 H 42 A 18 18 0 0 1 45 75 Z"
      fill="#083344"
      stroke="#06b6d4"
      strokeWidth="2.5"
    />
    
    {/* Floating server racks inside cloud */}
    <rect x="62" y="68" width="36" height="6" rx="1.5" fill="#164e63" stroke="#22d3ee" strokeWidth="1" />
    <circle cx="67" cy="71" r="1" fill="#a5f3fc" /><circle cx="72" cy="71" r="1" fill="#a5f3fc" /><circle cx="92" cy="71" r="1" fill="#4ade80" />
    
    <rect x="62" y="77" width="36" height="6" rx="1.5" fill="#164e63" stroke="#22d3ee" strokeWidth="1" />
    <circle cx="67" cy="80" r="1" fill="#a5f3fc" /><circle cx="72" cy="80" r="1" fill="#a5f3fc" /><circle cx="92" cy="80" r="1" fill="#4ade80" />
    
    <rect x="62" y="86" width="36" height="6" rx="1.5" fill="#164e63" stroke="#22d3ee" strokeWidth="1" />
    <circle cx="67" cy="89" r="1" fill="#a5f3fc" /><circle cx="72" cy="89" r="1" fill="#a5f3fc" /><circle cx="92" cy="89" r="1" fill="#4ade80" />
    
    {/* AI Brain / Neural Network Nodes (Right Top) */}
    <g transform="translate(100, 15)">
      {/* Connections */}
      <line x1="12" y1="12" x2="28" y2="6" stroke="#c084fc" strokeWidth="1.5" />
      <line x1="12" y1="12" x2="30" y2="24" stroke="#c084fc" strokeWidth="1.5" />
      <line x1="28" y1="6" x2="44" y2="14" stroke="#c084fc" strokeWidth="1.5" />
      <line x1="30" y1="24" x2="44" y2="14" stroke="#c084fc" strokeWidth="1.5" />
      {/* Nodes */}
      <circle cx="12" cy="12" r="4.5" fill="#581c87" stroke="#a855f7" strokeWidth="1.5" />
      <circle cx="28" cy="6" r="3.5" fill="#581c87" stroke="#c084fc" strokeWidth="1.5" />
      <circle cx="30" cy="24" r="3.5" fill="#581c87" stroke="#c084fc" strokeWidth="1.5" />
      <circle cx="44" cy="14" r="5" fill="#7e22ce" stroke="#e9d5ff" strokeWidth="1.5" />
      <text x="28" y="38" fill="#c084fc" fontSize="6.5" fontWeight="bold" fontFamily="monospace">AI & ML</text>
    </g>
    
    {/* Big Data Storage Cylinders (Left Bottom) */}
    <g transform="translate(14, 82)">
      {/* Cylinder 1 */}
      <path d="M6 10 C6 6 22 6 22 10 V22 C22 26 6 26 6 22 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
      <ellipse cx="14" cy="10" rx="8" ry="3" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
      {/* Cylinder 2 */}
      <path d="M18 18 C18 14 34 14 34 18 V30 C34 34 18 34 18 30 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
      <ellipse cx="26" cy="18" rx="8" ry="3" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
      <text x="20" y="42" fill="#38bdf8" fontSize="6" fontWeight="bold" fontFamily="monospace">Big Data</text>
    </g>
    
    {/* Connected Client Devices (Bottom Arrows) */}
    <path d="M50 98 L30 115" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="3 2" />
    <path d="M80 98 L80 115" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="3 2" />
    <path d="M110 98 L130 115" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="3 2" />
    
    {/* Miniature Devices at bottom */}
    <rect x="22" y="115" width="16" height="12" rx="1.5" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
    <rect x="74" y="115" width="12" height="16" rx="2" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
    <rect x="122" y="115" width="18" height="12" rx="1" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
    
    {/* Cloud Services Label */}
    <rect x="44" y="102" width="72" height="14" rx="3" fill="#082f49" stroke="#06b6d4" strokeWidth="1" />
    <text x="80" y="112" fill="#a5f3fc" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      موارد IT كخدمات عبر الإنترنت
    </text>
  </svg>
);

/** 7. Illustrated Social Transformation Matrix (أثر التكنولوجيا على تحول حياة الناس) */
export const SocialTransformationSvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.55} viewBox="0 0 320 176" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Grid of 4 Daily Life Pillars */}
    {/* 1. العمل والتواصل */}
    <g transform="translate(10, 10)">
      <rect x="0" y="0" width="145" height="72" rx="8" fill="#181e2e" stroke="#3b82f6" strokeWidth="1.5" />
      <rect x="8" y="8" width="28" height="28" rx="6" fill="#1e3a8a" />
      <text x="22" y="27" fontSize="16" textAnchor="middle">💼</text>
      <text x="44" y="22" fill="#60a5fa" fontSize="11" fontWeight="bold" fontFamily="Cairo, sans-serif">العمل والتواصل</text>
      <text x="44" y="34" fill="#94a3b8" fontSize="8.5" fontFamily="Cairo, sans-serif">من المكاتب والأوراق</text>
      <path d="M44 48 L135 48" stroke="#334155" strokeWidth="1" />
      <text x="44" y="60" fill="#34d399" fontSize="8.5" fontWeight="bold" fontFamily="Cairo, sans-serif">➔ إلى العمل عن بُعد والفوري</text>
    </g>
    
    {/* 2. التعليم والمعرفة */}
    <g transform="translate(165, 10)">
      <rect x="0" y="0" width="145" height="72" rx="8" fill="#181e2e" stroke="#10b981" strokeWidth="1.5" />
      <rect x="8" y="8" width="28" height="28" rx="6" fill="#064e3b" />
      <text x="22" y="27" fontSize="16" textAnchor="middle">📚</text>
      <text x="44" y="22" fill="#34d399" fontSize="11" fontWeight="bold" fontFamily="Cairo, sans-serif">التعليم والمعرفة</text>
      <text x="44" y="34" fill="#94a3b8" fontSize="8.5" fontFamily="Cairo, sans-serif">من المكتبات المغلقة</text>
      <path d="M44 48 L135 48" stroke="#334155" strokeWidth="1" />
      <text x="44" y="60" fill="#60a5fa" fontSize="8.5" fontWeight="bold" fontFamily="Cairo, sans-serif">➔ إلى المعرفة العالمية بنقرة</text>
    </g>
    
    {/* 3. التسوق والتجارة */}
    <g transform="translate(10, 92)">
      <rect x="0" y="0" width="145" height="72" rx="8" fill="#181e2e" stroke="#f59e0b" strokeWidth="1.5" />
      <rect x="8" y="8" width="28" height="28" rx="6" fill="#78350f" />
      <text x="22" y="27" fontSize="16" textAnchor="middle">🛒</text>
      <text x="44" y="22" fill="#fbbf24" fontSize="11" fontWeight="bold" fontFamily="Cairo, sans-serif">التسوق والتجارة</text>
      <text x="44" y="34" fill="#94a3b8" fontSize="8.5" fontFamily="Cairo, sans-serif">من المتاجر التقليدية فقط</text>
      <path d="M44 48 L135 48" stroke="#334155" strokeWidth="1" />
      <text x="44" y="60" fill="#f43f5e" fontSize="8.5" fontWeight="bold" fontFamily="Cairo, sans-serif">➔ إلى التجارة الإلكترونية 24/7</text>
    </g>
    
    {/* 4. دفع الأموال والخدمات */}
    <g transform="translate(165, 92)">
      <rect x="0" y="0" width="145" height="72" rx="8" fill="#181e2e" stroke="#8b5cf6" strokeWidth="1.5" />
      <rect x="8" y="8" width="28" height="28" rx="6" fill="#4c1d95" />
      <text x="22" y="27" fontSize="16" textAnchor="middle">💳</text>
      <text x="44" y="22" fill="#c084fc" fontSize="11" fontWeight="bold" fontFamily="Cairo, sans-serif">دفع الأموال والمالية</text>
      <text x="44" y="34" fill="#94a3b8" fontSize="8.5" fontFamily="Cairo, sans-serif">من العملات الورقية والطوابير</text>
      <path d="M44 48 L135 48" stroke="#334155" strokeWidth="1" />
      <text x="44" y="60" fill="#22d3ee" fontSize="8.5" fontWeight="bold" fontFamily="Cairo, sans-serif">➔ إلى المحافظ والمدفوعات الذكية</text>
    </g>
  </svg>
);

/** 8. The Complete 5 Eras Visual Roadmap Strip (شريط المقارنة البصري الشامل للمراحل الخمس) */
export const EvolutionStrip = () => (
  <div className="grid grid-cols-5 gap-2.5 p-3 rounded-2xl bg-[var(--board-bg)] border border-[var(--border)] font-sans" dir="rtl">
    {/* Era 1 */}
    <div className="p-2.5 rounded-xl bg-[var(--surface-2)] border-t-4 border-t-rose-500 border border-[var(--border)] flex flex-col items-center text-center">
      <div className="h-24 flex items-center justify-center">
        <EniacMachineSvg size={95} />
      </div>
      <span className="font-mono text-[10px] text-rose-400 font-bold mt-1">1940s – 1960s</span>
      <span className="font-extrabold text-xs text-[var(--text)] mt-0.5">الحواسب الأولى</span>
      <span className="text-[10px] text-[var(--muted)] leading-tight mt-1">آلات ضخمة · صمامات مفرغة · عسكرية وعلمية</span>
    </div>

    {/* Era 2 */}
    <div className="p-2.5 rounded-xl bg-[var(--surface-2)] border-t-4 border-t-blue-500 border border-[var(--border)] flex flex-col items-center text-center">
      <div className="h-24 flex items-center justify-center">
        <RetroPcSvg size={95} />
      </div>
      <span className="font-mono text-[10px] text-blue-400 font-bold mt-1">1970s – 1980s</span>
      <span className="font-extrabold text-xs text-[var(--text)] mt-0.5">الحواسب الشخصية</span>
      <span className="text-[10px] text-[var(--muted)] leading-tight mt-1">ظهور الـ PC · انتقال الكمبيوتر للأفراد</span>
    </div>

    {/* Era 3 */}
    <div className="p-2.5 rounded-xl bg-[var(--surface-2)] border-t-4 border-t-emerald-500 border border-[var(--border)] flex flex-col items-center text-center">
      <div className="h-24 flex items-center justify-center">
        <WebInternetSvg size={95} />
      </div>
      <span className="font-mono text-[10px] text-emerald-400 font-bold mt-1">1990s</span>
      <span className="font-extrabold text-xs text-[var(--text)] mt-0.5">الإنترنت والويب</span>
      <span className="text-[10px] text-[var(--muted)] leading-tight mt-1">الويب التجاري · البريد الإلكتروني · معلومات عالمية</span>
    </div>

    {/* Era 4 */}
    <div className="p-2.5 rounded-xl bg-[var(--surface-2)] border-t-4 border-t-amber-500 border border-[var(--border)] flex flex-col items-center text-center">
      <div className="h-24 flex items-center justify-center">
        <SmartphoneSvg size={75} />
      </div>
      <span className="font-mono text-[10px] text-amber-400 font-bold mt-1">2000s</span>
      <span className="font-extrabold text-xs text-[var(--text)] mt-0.5">الهواتف الذكية</span>
      <span className="text-[10px] text-[var(--muted)] leading-tight mt-1">الآيفون · الإنترنت بالجيب في أي وقت ومكان</span>
    </div>

    {/* Era 5 */}
    <div className="p-2.5 rounded-xl bg-[var(--surface-2)] border-t-4 border-t-cyan-500 border border-[var(--border)] flex flex-col items-center text-center">
      <div className="h-24 flex items-center justify-center">
        <CloudAiSvg size={105} />
      </div>
      <span className="font-mono text-[10px] text-cyan-400 font-bold mt-1">2010s & Beyond</span>
      <span className="font-extrabold text-xs text-[var(--text)] mt-0.5">السحابة والذكاء</span>
      <span className="text-[10px] text-[var(--muted)] leading-tight mt-1">الحوسبة السحابية · Big Data · الذكاء الاصطناعي</span>
    </div>
  </div>
);


/** 9. WhatsApp Message Flow Diagram (مثال رسالة الواتساب الأربعة خطوات) */
export const WhatsAppFlowSvg = ({ size = 260 }: { size?: number }) => (
  <svg width={size} height={size * 0.9} viewBox="0 0 280 250" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Step 1: تكتب الرسالة */}
    <g transform="translate(20, 10)">
      <rect x="0" y="0" width="240" height="42" rx="10" fill="#14532d" stroke="#22c55e" strokeWidth="2" />
      <circle cx="216" cy="21" r="14" fill="#15803d" />
      <text x="216" y="26" fontSize="14" textAnchor="middle">📱</text>
      <text x="102" y="18" fill="#86efac" fontSize="11" fontWeight="bold" fontFamily="Cairo, sans-serif" textAnchor="middle">1. تكتب الرسالة</text>
      <text x="102" y="32" fill="#dcfce7" fontSize="8.5" fontFamily="Cairo, sans-serif" textAnchor="middle">كتابة نص الرسالة على شاشة الهاتف</text>
    </g>

    {/* Down Arrow 1 */}
    <path d="M140 54 V68 M135 63 L140 68 L145 63" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

    {/* Step 2: يتم تخزينها/معالجتها */}
    <g transform="translate(20, 72)">
      <rect x="0" y="0" width="240" height="42" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
      <circle cx="216" cy="21" r="14" fill="#0284c7" />
      <text x="216" y="26" fontSize="14" textAnchor="middle">💾</text>
      <text x="102" y="18" fill="#7dd3fc" fontSize="11" fontWeight="bold" fontFamily="Cairo, sans-serif" textAnchor="middle">2. يتم تخزينها / معالجتها</text>
      <text x="102" y="32" fill="#e0f2fe" fontSize="8.5" fontFamily="Cairo, sans-serif" textAnchor="middle">معالجة وتشفير البيانات وتخزينها بالذاكرة</text>
    </g>

    {/* Down Arrow 2 */}
    <path d="M140 116 V130 M135 125 L140 130 L145 125" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

    {/* Step 3: تنتقل عبر الشبكة */}
    <g transform="translate(20, 134)">
      <rect x="0" y="0" width="240" height="42" rx="10" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
      <circle cx="216" cy="21" r="14" fill="#4338ca" />
      <text x="216" y="26" fontSize="14" textAnchor="middle">🌐</text>
      <text x="102" y="18" fill="#c7d2fe" fontSize="11" fontWeight="bold" fontFamily="Cairo, sans-serif" textAnchor="middle">3. تنتقل عبر الشبكة</text>
      <text x="102" y="32" fill="#e0e7ff" fontSize="8.5" fontFamily="Cairo, sans-serif" textAnchor="middle">نقل حزم البيانات عبر الإنترنت والأبراج</text>
    </g>

    {/* Down Arrow 3 */}
    <path d="M140 178 V192 M135 187 L140 192 L145 187" stroke="#818cf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

    {/* Step 4: تصل للشخص الآخر */}
    <g transform="translate(20, 196)">
      <rect x="0" y="0" width="240" height="42" rx="10" fill="#3b0764" stroke="#c084fc" strokeWidth="2" />
      <circle cx="216" cy="21" r="14" fill="#7e22ce" />
      <text x="216" y="26" fontSize="14" textAnchor="middle">📲</text>
      <text x="102" y="18" fill="#e9d5ff" fontSize="11" fontWeight="bold" fontFamily="Cairo, sans-serif" textAnchor="middle">4. تصل للشخص الآخر</text>
      <text x="102" y="32" fill="#f3e8ff" fontSize="8.5" fontFamily="Cairo, sans-serif" textAnchor="middle">استلام الرسالة وظهورها مع علامتي الصح ✓✓</text>
    </g>
  </svg>
);

/** 10. IT Umbrella & Scope Diagram (تنبيه مهم: الكمبيوتر جزء فقط من تكنولوجيا المعلومات) */
export const ItUmbrellaSvg = ({ size = 260 }: { size?: number }) => (
  <svg width={size} height={size * 0.9} viewBox="0 0 280 250" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Big IT Umbrella Outline */}
    <rect x="10" y="10" width="260" height="230" rx="16" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
    
    {/* Header Banner */}
    <rect x="10" y="10" width="260" height="46" rx="16" fill="#78350f" />
    <text x="140" y="32" fill="#fef3c7" fontSize="13" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      تكنولوجيا المعلومات (IT) ☂️
    </text>
    <text x="140" y="46" fill="#fde68a" fontSize="8.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
      التكنولوجيا التي نستخدمها للتعامل مع المعلومات
    </text>

    {/* The 6 Sub-components — centered cleanly in each cell */}
    <g transform="translate(22, 66)">
      {/* 1. الكمبيوتر (مع تمييز أنه جزء فقط) — left column x=0..112 */}
      <rect x="0" y="0" width="112" height="48" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="2" />
      <text x="56" y="21" fill="#fca5a5" fontSize="9.5" fontWeight="bold" fontFamily="Cairo, sans-serif" textAnchor="middle">💻 أجهزة الكمبيوتر</text>
      <text x="56" y="36" fill="#ef4444" fontSize="8" fontWeight="bold" fontFamily="Cairo, sans-serif" textAnchor="middle">⚠️ جزء فقط وليس الكل</text>

      {/* 2. الشبكات والإنترنت — right column x=124..236 */}
      <rect x="124" y="0" width="112" height="48" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
      <text x="180" y="21" fill="#93c5fd" fontSize="9.5" fontWeight="bold" fontFamily="Cairo, sans-serif" textAnchor="middle">🌐 الشبكات والإنترنت</text>
      <text x="180" y="36" fill="#60a5fa" fontSize="8" fontFamily="Cairo, sans-serif" textAnchor="middle">نقل ومشاركة البيانات</text>

      {/* 3. البرامج والأنظمة — left column */}
      <rect x="0" y="56" width="112" height="48" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
      <text x="56" y="77" fill="#86efac" fontSize="9.5" fontWeight="bold" fontFamily="Cairo, sans-serif" textAnchor="middle">⚙️ البرامج والأنظمة</text>
      <text x="56" y="92" fill="#34d399" fontSize="8" fontFamily="Cairo, sans-serif" textAnchor="middle">تشغيل ومعالجة البيانات</text>

      {/* 4. قواعد البيانات — right column */}
      <rect x="124" y="56" width="112" height="48" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
      <text x="180" y="77" fill="#c4b5fd" fontSize="9.5" fontWeight="bold" fontFamily="Cairo, sans-serif" textAnchor="middle">🗄️ قواعد البيانات</text>
      <text x="180" y="92" fill="#a78bfa" fontSize="8" fontFamily="Cairo, sans-serif" textAnchor="middle">تنظيم وحفظ واسترجاع</text>

      {/* 5. الحوسبة السحابية — left column */}
      <rect x="0" y="112" width="112" height="48" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="1.5" />
      <text x="56" y="133" fill="#a5f3fc" fontSize="9.5" fontWeight="bold" fontFamily="Cairo, sans-serif" textAnchor="middle">☁️ الحوسبة السحابية</text>
      <text x="56" y="148" fill="#22d3ee" fontSize="8" fontFamily="Cairo, sans-serif" textAnchor="middle">تخزين وخدمات أونلاين</text>

      {/* 6. الأجهزة الذكية — right column */}
      <rect x="124" y="112" width="112" height="48" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="180" y="133" fill="#fde68a" fontSize="9.5" fontWeight="bold" fontFamily="Cairo, sans-serif" textAnchor="middle">📱 الأجهزة الذكية</text>
      <text x="180" y="148" fill="#fbbf24" fontSize="8" fontFamily="Cairo, sans-serif" textAnchor="middle">تطبيقات محمولة 24/7</text>
    </g>
  </svg>
);


/** 11. Cloud Photo Upload & Multi-Device Access Flow (مثال الصورة على السحابة) */
export const CloudPhotoFlowSvg = ({ size = 260 }: { size?: number }) => (
  <svg width={size} height={size * 0.75} viewBox="0 0 280 210" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Device 1: Mobile Phone (Left) */}
    <g transform="translate(15, 25)">
      <rect x="0" y="0" width="46" height="82" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
      <rect x="4" y="6" width="38" height="64" rx="4" fill="#0f172a" />
      {/* Photo Thumbnail */}
      <rect x="9" y="14" width="28" height="24" rx="3" fill="#0284c7" />
      <circle cx="16" cy="22" r="3" fill="#fef08a" />
      <path d="M12 34 L20 26 L34 34 Z" fill="#38bdf8" />
      <text x="23" y="52" fill="#cbd5e1" fontSize="5.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">1. الموبايل</text>
      <text x="23" y="60" fill="#94a3b8" fontSize="4.5" textAnchor="middle" fontFamily="Cairo, sans-serif">رفع الصورة</text>
    </g>

    {/* Arrow: Phone -> Cloud */}
    <path d="M68 60 Q 90 40, 115 50" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" fill="none" />
    <path d="M115 50 L108 45 M115 50 L110 56" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
    <text x="92" y="38" fill="#38bdf8" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">🌐 الإنترنت</text>

    {/* Central Cloud Storage Server */}
    <g transform="translate(112, 35)">
      <path
        d="M20 40 A 14 14 0 0 1 40 25 A 18 18 0 0 1 70 30 A 13 13 0 0 1 80 43 A 12 12 0 0 1 72 56 H 18 A 12 12 0 0 1 20 40 Z"
        fill="#083344"
        stroke="#06b6d4"
        strokeWidth="2"
      />
      {/* Stored Photo inside cloud */}
      <rect x="36" y="34" width="20" height="15" rx="2" fill="#0284c7" stroke="#22d3ee" strokeWidth="1" />
      <circle cx="41" cy="38" r="1.5" fill="#fef08a" />
      <text x="46" y="70" fill="#22d3ee" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
        2. خدمة سحابية
      </text>
      <text x="46" y="79" fill="#a5f3fc" fontSize="5.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
        تخزين ومعالجة
      </text>
    </g>

    {/* Arrow: Cloud -> Laptop */}
    <path d="M198 55 Q 220 50, 235 75" stroke="#22c55e" strokeWidth="2" strokeDasharray="3 2" fill="none" />
    <path d="M235 75 L235 68 M235 75 L228 72" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
    <text x="226" y="52" fill="#4ade80" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">🌐 الإنترنت</text>

    {/* Device 2: Laptop (Right) */}
    <g transform="translate(220, 80)">
      {/* Screen */}
      <rect x="0" y="0" width="52" height="34" rx="3" fill="#1e293b" stroke="#22c55e" strokeWidth="1.5" />
      <rect x="3" y="3" width="46" height="28" rx="2" fill="#0f172a" />
      {/* Same Photo shown on Laptop */}
      <rect x="14" y="8" width="24" height="18" rx="2" fill="#0284c7" />
      <circle cx="19" cy="13" r="2" fill="#fef08a" />
      <path d="M16 22 L22 16 L34 22 Z" fill="#38bdf8" />
      {/* Keyboard Base */}
      <path d="M-6 34 H58 L54 42 H-2 Z" fill="#334155" stroke="#475569" strokeWidth="1" />
      <text x="26" y="52" fill="#cbd5e1" fontSize="5.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">3. جهاز آخر</text>
      <text x="26" y="60" fill="#86efac" fontSize="4.5" textAnchor="middle" fontFamily="Cairo, sans-serif">فتح الصورة فوراً</text>
    </g>

    {/* Bottom Takeaway Pill */}
    <rect x="30" y="165" width="220" height="32" rx="6" fill="#082f49" stroke="#0284c7" strokeWidth="1.2" />
    <text x="140" y="179" fill="#38bdf8" fontSize="7.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      💡 الصورة لم تعد معتمدة على وجودها في موبايلك فقط!
    </text>
    <text x="140" y="190" fill="#e0f2fe" fontSize="6" textAnchor="middle" fontFamily="Cairo, sans-serif">
      محفوظة على خوادم متصلة بالإنترنت ويمكن الوصول إليها من أي مكان
    </text>
  </svg>
);


/** 12. Moore's Law Exponential Doubling Chart (نمو الترانزستورات ×2 كل عامين) */
export const MooreDoublingChartSvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Background Card */}
    <rect x="6" y="6" width="288" height="204" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />

    {/* Top Title */}
    <text x="150" y="26" fill="#fde68a" fontSize="11" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      📈 تضاعف عدد الترانزستورات كل عامين تقريباً (×2)
    </text>

    {/* Baseline Axis */}
    <line x1="28" y1="168" x2="274" y2="168" stroke="#475569" strokeWidth="2" />

    {/* Bar 1: 2020 -> 1B */}
    <rect x="40" y="144" width="38" height="24" rx="4" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
    <text x="59" y="138" fill="#7dd3fc" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">1 مليار</text>
    <text x="59" y="182" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">2020</text>

    {/* Arrow 1 -> 2 */}
    <path d="M80 132 Q 92 115 104 118" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
    <text x="92" y="112" fill="#fbbf24" fontSize="8" fontWeight="black" textAnchor="middle" fontFamily="monospace">×2</text>

    {/* Bar 2: 2022 -> 2B */}
    <rect x="102" y="122" width="38" height="46" rx="4" fill="#0d9488" stroke="#2dd4bf" strokeWidth="1.5" />
    <text x="121" y="116" fill="#5eead4" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">2 مليار</text>
    <text x="121" y="182" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">2022</text>

    {/* Arrow 2 -> 3 */}
    <path d="M142 104 Q 154 84 166 86" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
    <text x="154" y="80" fill="#fbbf24" fontSize="8" fontWeight="black" textAnchor="middle" fontFamily="monospace">×2</text>

    {/* Bar 3: 2024 -> 4B */}
    <rect x="164" y="86" width="38" height="82" rx="4" fill="#7c3aed" stroke="#a78bfa" strokeWidth="1.5" />
    <text x="183" y="80" fill="#c4b5fd" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">4 مليارات</text>
    <text x="183" y="182" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">2024</text>

    {/* Arrow 3 -> 4 */}
    <path d="M204 68 Q 216 48 228 46" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
    <text x="216" y="44" fill="#fbbf24" fontSize="8" fontWeight="black" textAnchor="middle" fontFamily="monospace">×2</text>

    {/* Bar 4: 2026 -> 8B */}
    <rect x="226" y="44" width="38" height="124" rx="4" fill="#d97706" stroke="#fbbf24" strokeWidth="2" />
    <text x="245" y="38" fill="#fef08a" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">8 مليارات</text>
    <text x="245" y="182" fill="#fde68a" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="monospace">2026</text>

    {/* Bottom Caption */}
    <text x="150" y="200" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">
      يتضاعف = العدد يصبح ضعف العدد السابق كل سنتين تقريباً
    </text>
  </svg>
);


/** 13. Chip Transistor Density Comparison (شريحة قليلة الترانزستورات vs شريحة كثيفة) */
export const ChipDensitySvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.65} viewBox="0 0 300 195" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Left: Low Density Chip */}
    <g transform="translate(12, 16)">
      <rect x="0" y="0" width="124" height="162" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <text x="62" y="20" fill="#cbd5e1" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">شريحة بعدد قليل</text>
      {/* Chip Body */}
      <rect x="30" y="34" width="64" height="64" rx="6" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
      {/* Few dots */}
      <circle cx="48" cy="52" r="5" fill="#64748b" />
      <circle cx="76" cy="52" r="5" fill="#64748b" />
      <circle cx="48" cy="80" r="5" fill="#64748b" />
      <circle cx="76" cy="80" r="5" fill="#64748b" />
      {/* Pins */}
      <path d="M22 46 H30 M22 66 H30 M22 86 H30 M94 46 H102 M94 66 H102 M94 86 H102" stroke="#94a3b8" strokeWidth="2" />
      <text x="62" y="122" fill="#94a3b8" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">إمكانيات معالجة</text>
      <text x="62" y="136" fill="#f87171" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">محدودة وبطيئة</text>
    </g>

    {/* Center Arrow */}
    <path d="M140 95 H160 M154 89 L160 95 L154 101" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

    {/* Right: High Density Chip */}
    <g transform="translate(164, 16)">
      <rect x="0" y="0" width="124" height="162" rx="12" fill="#082f49" stroke="#38bdf8" strokeWidth="2" />
      <text x="62" y="20" fill="#7dd3fc" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">شريحة بمليارات</text>
      {/* Chip Body */}
      <rect x="30" y="34" width="64" height="64" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
      {/* Dense grid of transistors */}
      {[40, 50, 60, 70, 80].map((cx) =>
        [44, 54, 64, 74, 84].map((cy) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.2" fill="#22d3ee" />
        ))
      )}
      {/* Pins */}
      <path d="M22 42 H30 M22 54 H30 M22 66 H30 M22 78 H30 M22 90 H30 M94 42 H102 M94 54 H102 M94 66 H102 M94 78 H102 M94 90 H102" stroke="#38bdf8" strokeWidth="2" />
      <text x="62" y="122" fill="#bae6fd" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">قدرات حوسبة ضخمة</text>
      <text x="62" y="136" fill="#4ade80" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">سرعة وأداء عالٍ ⚡</text>
    </g>
  </svg>
);


/** 14. Transistor Physical Component + Switch Analogy (الترانزستور كمكون إلكتروني) */
export const TransistorComponentSvg = ({ size = 220 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 240 172" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="228" height="160" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
    {/* Classic 3-pin Transistor */}
    <g transform="translate(26, 22)">
      {/* Metal Tab */}
      <rect x="14" y="0" width="32" height="12" rx="2" fill="#94a3b8" />
      <circle cx="30" cy="6" r="3" fill="#0f172a" />
      {/* Black Plastic Package */}
      <rect x="8" y="12" width="44" height="36" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
      <text x="30" y="34" fill="#34d399" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">TRANS</text>
      {/* 3 Legs */}
      <line x1="18" y1="48" x2="18" y2="80" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="30" y1="48" x2="30" y2="80" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="42" y1="48" x2="42" y2="80" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
      <text x="30" y="96" fill="#a7f3d0" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">الترانزستور</text>
    </g>

    {/* Equals Sign */}
    <text x="108" y="68" fill="#fbbf24" fontSize="22" fontWeight="black" textAnchor="middle">=</text>

    {/* Light Switch Analogy */}
    <g transform="translate(130, 24)">
      <rect x="8" y="6" width="68" height="72" rx="8" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
      <rect x="26" y="20" width="32" height="44" rx="4" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
      <rect x="30" y="24" width="24" height="18" rx="2" fill="#22c55e" />
      <text x="42" y="36" fill="#052e16" fontSize="8" fontWeight="black" textAnchor="middle" fontFamily="monospace">ON</text>
      <text x="42" y="55" fill="#94a3b8" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="monospace">OFF</text>
      <text x="42" y="94" fill="#fde68a" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">مفتاح إلكتروني</text>
    </g>

    <text x="120" y="148" fill="#cbd5e1" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      يتحكم في مرور الإشارات الكهربائية داخل المعالج
    </text>
  </svg>
);


/** 15. Transistor ON (1) vs OFF (0) Binary Circuit Diagram (حالتا الترانزستور) */
export const TransistorSwitchSvg = ({ size = 320 }: { size?: number }) => (
  <svg width={size} height={size * 0.54} viewBox="0 0 340 184" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* LEFT: OFF = 0 (Open Circuit) */}
    <g transform="translate(8, 8)">
      <rect x="0" y="0" width="156" height="168" rx="12" fill="#1e1b2e" stroke="#ef4444" strokeWidth="2" />
      {/* Badge */}
      <rect x="108" y="8" width="40" height="18" rx="9" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1" />
      <text x="128" y="20" fill="#fca5a5" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="monospace">OFF</text>
      <text x="44" y="22" fill="#f87171" fontSize="16" fontWeight="black" textAnchor="middle" fontFamily="monospace">0</text>

      {/* Open Circuit Drawing */}
      <rect x="18" y="36" width="120" height="78" rx="6" fill="#0f172a" />
      {/* Wire loop with open gap at top */}
      <path d="M36 56 H58 M88 56 H118 V100 H36 V56" stroke="#94a3b8" strokeWidth="2" />
      {/* Open Switch */}
      <circle cx="58" cy="56" r="2.5" fill="#f87171" />
      <circle cx="88" cy="56" r="2.5" fill="#f87171" />
      <line x1="58" y1="56" x2="82" y2="42" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
      {/* Off Bulb */}
      <circle cx="77" cy="100" r="9" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
      <path d="M72 95 L82 105 M82 95 L72 105" stroke="#64748b" strokeWidth="1.5" />

      {/* Labels */}
      <text x="78" y="134" fill="#fca5a5" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">حالة الإيقاف (0)</text>
      <text x="78" y="150" fill="#cbd5e1" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">دائرة مفتوحة · يمنع مرور التيار</text>
    </g>

    {/* RIGHT: ON = 1 (Closed Circuit) */}
    <g transform="translate(176, 8)">
      <rect x="0" y="0" width="156" height="168" rx="12" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
      {/* Badge */}
      <rect x="108" y="8" width="40" height="18" rx="9" fill="#14532d" stroke="#22c55e" strokeWidth="1" />
      <text x="128" y="20" fill="#86efac" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="monospace">ON</text>
      <text x="44" y="22" fill="#4ade80" fontSize="16" fontWeight="black" textAnchor="middle" fontFamily="monospace">1</text>

      {/* Closed Circuit Drawing */}
      <rect x="18" y="36" width="120" height="78" rx="6" fill="#0f172a" />
      {/* Complete Wire Loop */}
      <rect x="36" y="56" width="82" height="44" stroke="#38bdf8" strokeWidth="2" fill="none" />
      {/* Closed Switch */}
      <circle cx="58" cy="56" r="2.5" fill="#4ade80" />
      <circle cx="88" cy="56" r="2.5" fill="#4ade80" />
      <line x1="58" y1="56" x2="88" y2="56" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />
      {/* Glowing Bulb */}
      <circle cx="77" cy="100" r="12" fill="#facc15" fillOpacity="0.25" />
      <circle cx="77" cy="100" r="8" fill="#fef08a" stroke="#eab308" strokeWidth="2" />

      {/* Labels */}
      <text x="78" y="134" fill="#86efac" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">حالة التشغيل (1)</text>
      <text x="78" y="150" fill="#dcfce7" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">دائرة مغلقة · يسمح بمرور التيار</text>
    </g>
  </svg>
);


/** 16. Leakage Current Faucet Analogy (تشبيه صنبور المياه وتيار التسرب) */
export const LeakageFaucetSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#f97316" strokeWidth="2" />

    <text x="160" y="26" fill="#fdba74" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🚰 تشبيه يثبت الفكرة: الصنبور المغلق vs الترانزستور OFF
    </text>

    {/* Left Box: Leaking Faucet */}
    <g transform="translate(16, 40)">
      <rect x="0" y="0" width="136" height="122" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="68" y="18" fill="#7dd3fc" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">صنبور مياه مغلق</text>
      {/* Faucet Pipe */}
      <path d="M40 44 H76 V56" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="48" y="32" width="16" height="6" rx="2" fill="#ef4444" />
      <text x="88" y="42" fill="#fca5a5" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">مغلق</text>
      {/* Water Drops Leaking */}
      <path d="M76 66 C73 72 73 76 76 76 C79 76 79 72 76 66 Z" fill="#38bdf8" />
      <path d="M76 84 C73 90 73 94 76 94 C79 94 79 90 76 84 Z" fill="#0284c7" />
      <text x="68" y="112" fill="#bae6fd" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">قطرات مياه تتسرب 💧</text>
    </g>

    {/* Equals / Analogy Arrow */}
    <text x="160" y="105" fill="#fbbf24" fontSize="16" fontWeight="black" textAnchor="middle">≈</text>

    {/* Right Box: Transistor Leakage */}
    <g transform="translate(168, 40)">
      <rect x="0" y="0" width="136" height="122" rx="10" fill="#1e1b2e" stroke="#ef4444" strokeWidth="1.5" />
      <text x="68" y="18" fill="#fca5a5" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">ترانزستور صغير جداً (OFF)</text>
      {/* Barrier / Gate */}
      <line x1="20" y1="62" x2="54" y2="62" stroke="#64748b" strokeWidth="4" />
      <rect x="56" y="46" width="24" height="32" rx="4" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.5" />
      <text x="68" y="65" fill="#fca5a5" fontSize="7.5" fontWeight="black" textAnchor="middle" fontFamily="monospace">OFF</text>
      <line x1="82" y1="62" x2="116" y2="62" stroke="#64748b" strokeWidth="4" />
      {/* Sneaking electrons */}
      <path d="M30 56 Q 68 88 106 56" stroke="#facc15" strokeWidth="2" strokeDasharray="3 3" fill="none" />
      <circle cx="96" cy="64" r="3" fill="#facc15" />
      <text x="68" y="112" fill="#fde047" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">تيار غير مرغوب يتسرب ⚡</text>
    </g>

    {/* Bottom Impact Chain */}
    <rect x="16" y="172" width="288" height="40" rx="8" fill="#431407" stroke="#f97316" strokeWidth="1.5" />
    <text x="160" y="190" fill="#fed7aa" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      تيار التسرب (Leakage) ➔ استهلاك طاقة أكبر ➔ حرارة أعلى 🔥
    </text>
    <text x="160" y="204" fill="#fdba74" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
      تحدٍّ هندسي كبير عند تصميم الشرائح والمعالجات الدقيقة
    </text>
  </svg>
);


/** 17. Quantum Tunneling Diagram (الفيزياء الكلاسيكية vs النفق الكمومي) */
export const QuantumTunnelingSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />

    <text x="160" y="26" fill="#e9d5ff" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ⚛️ العالم العادي vs النفق الكمومي (Quantum Tunneling)
    </text>

    {/* Top Half: Classical World */}
    <g transform="translate(16, 38)">
      <rect x="0" y="0" width="288" height="78" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <text x="144" y="16" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
        1. في عالمنا العادي (الفيزياء الكلاسيكية): الحاجز يمنع العبور
      </text>
      {/* Thick Wall */}
      <rect x="136" y="24" width="20" height="44" rx="2" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
      {/* Ball hitting wall and bouncing */}
      <circle cx="90" cy="46" r="8" fill="#38bdf8" />
      <path d="M56 46 H78 M72 41 L78 46 L72 51" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
      <path d="M128 38 L106 32" stroke="#f87171" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="220" y="50" fill="#f87171" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        ❌ لا يعبر الحاجز
      </text>
    </g>

    {/* Bottom Half: Quantum Level */}
    <g transform="translate(16, 126)">
      <rect x="0" y="0" width="288" height="86" rx="10" fill="#2e1065" stroke="#c084fc" strokeWidth="2" />
      <text x="144" y="16" fill="#e9d5ff" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        2. على المستوى الكمومي (حاجز رقيق جداً): الجسيم يعبر عبر الحاجز!
      </text>
      {/* Ultra-thin Barrier */}
      <rect x="142" y="24" width="6" height="48" rx="1" fill="#f43f5e" fillOpacity="0.8" stroke="#fda4af" strokeWidth="1" />
      {/* Quantum Wave passing through */}
      <path
        d="M36 48 Q 48 32 60 48 T 84 48 T 108 48 T 132 48 L 154 48 Q 166 40 178 48 T 202 48 T 226 48"
        stroke="#22d3ee"
        strokeWidth="2.5"
        fill="none"
      />
      <circle cx="226" cy="48" r="5" fill="#22d3ee" />
      <path d="M234 48 H252 M246 43 L252 48 L246 53" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" />
      <text x="144" y="80" fill="#67e8f9" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
        ✅ احتمال عبور الجسيمات للحاجز الرقيق ➔ قد يسبب تسرباً للتيار!
      </text>
    </g>
  </svg>
);


/** 18. Multi-Core Processor & School Analogy (تعدد الأنوية ومثال المدرسة) */
export const MultiCoreSchoolSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#3b82f6" strokeWidth="2" />
    <text x="160" y="26" fill="#93c5fd" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🏫 مثال المدرسة: نواة واحدة vs معالج متعدد الأنوية
    </text>

    {/* Left: Single Core (1 Teacher -> 4 Classes) */}
    <g transform="translate(16, 40)">
      <rect x="0" y="0" width="136" height="170" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <text x="68" y="18" fill="#cbd5e1" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">أحادي النواة (Core 1)</text>
      {/* Single Core Box */}
      <rect x="44" y="28" width="48" height="24" rx="5" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="68" y="44" fill="#f8fafc" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Core 1</text>
      <text x="68" y="68" fill="#fbbf24" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">👩‍🏫 مدرس واحد لـ 4 فصول</text>
      {/* 4 sequential boxes */}
      <rect x="20" y="80" width="96" height="16" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="1" />
      <text x="68" y="91" fill="#94a3b8" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">فصل 1 ➔ فصل 2 ➔ 3 ➔ 4</text>
      <text x="68" y="118" fill="#f87171" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">فصلاً تلو الآخر</text>
      <text x="68" y="136" fill="#94a3b8" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">قدرة محدودة في نفس اللحظة</text>
    </g>

    {/* Right: Quad Core (4 Teachers -> 4 Classes) */}
    <g transform="translate(168, 40)">
      <rect x="0" y="0" width="136" height="170" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="2" />
      <text x="68" y="18" fill="#7dd3fc" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">رباعي النواة (4 Cores)</text>
      {/* 4 Cores Grid */}
      <rect x="18" y="28" width="46" height="20" rx="4" fill="#0284c7" />
      <text x="41" y="41" fill="#fff" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Core 1</text>
      <rect x="72" y="28" width="46" height="20" rx="4" fill="#0284c7" />
      <text x="95" y="41" fill="#fff" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Core 2</text>
      <rect x="18" y="52" width="46" height="20" rx="4" fill="#0284c7" />
      <text x="41" y="65" fill="#fff" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Core 3</text>
      <rect x="72" y="52" width="46" height="20" rx="4" fill="#0284c7" />
      <text x="95" y="65" fill="#fff" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Core 4</text>

      <text x="68" y="92" fill="#4ade80" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">👩‍🏫 4 مدرسين لـ 4 فصول</text>
      <text x="68" y="110" fill="#bae6fd" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">كل مدرس لفصل في نفس الوقت</text>
      <rect x="14" y="124" width="108" height="32" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
      <text x="68" y="138" fill="#86efac" fontSize="8" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">توزيع مهام متعددة</text>
      <text x="68" y="150" fill="#dcfce7" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">بشكل أسرع وأكفأ ⚡</text>
    </g>
  </svg>
);


/** 19. Parallel Processing 100 Images Diagram (المعالجة المتتابعة vs المتوازية) */
export const ParallelImagesSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
    <text x="160" y="26" fill="#6ee7b7" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🖼️ مثال 100 صورة: معالجة متتابعة vs متوازية
    </text>

    {/* Top: Sequential */}
    <g transform="translate(16, 38)">
      <rect x="0" y="0" width="288" height="62" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <text x="144" y="17" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
        1. معالجة متتابعة (واحدة بعد الأخرى — أبطأ)
      </text>
      <rect x="20" y="26" width="44" height="22" rx="4" fill="#334155" />
      <text x="42" y="40" fill="#e2e8f0" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">صورة 1</text>
      <text x="72" y="40" fill="#94a3b8" fontSize="10" textAnchor="middle">➔</text>
      <rect x="82" y="26" width="44" height="22" rx="4" fill="#334155" />
      <text x="104" y="40" fill="#e2e8f0" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">صورة 2</text>
      <text x="134" y="40" fill="#94a3b8" fontSize="10" textAnchor="middle">➔</text>
      <rect x="144" y="26" width="44" height="22" rx="4" fill="#334155" />
      <text x="166" y="40" fill="#e2e8f0" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">صورة 3</text>
      <text x="198" y="40" fill="#94a3b8" fontSize="10" textAnchor="middle">➔ ...</text>
      <rect x="220" y="26" width="50" height="22" rx="4" fill="#334155" />
      <text x="245" y="40" fill="#e2e8f0" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">صورة 100</text>
    </g>

    {/* Bottom: Parallel */}
    <g transform="translate(16, 110)">
      <rect x="0" y="0" width="288" height="102" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
      <text x="144" y="18" fill="#86efac" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        2. معالجة متوازية (تقسيم العمل على 4 مجموعات في نفس الوقت ⚡)
      </text>
      {/* 4 Parallel Lanes */}
      {[
        { label: 'مجموعة 1', range: 'صور 1 - 25', y: 28, c: '#0284c7' },
        { label: 'مجموعة 2', range: 'صور 26 - 50', y: 46, c: '#0d9488' },
        { label: 'مجموعة 3', range: 'صور 51 - 75', y: 64, c: '#7c3aed' },
        { label: 'مجموعة 4', range: 'صور 76 - 100', y: 82, c: '#d97706' },
      ].map((lane) => (
        <g key={lane.label}>
          <rect x="18" y={lane.y} width="70" height="14" rx="3" fill={lane.c} />
          <text x="53" y={lane.y + 10} fill="#fff" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">{lane.label}</text>
          <path d={`M92 ${lane.y + 7} H120`} stroke="#4ade80" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="124" y={lane.y} width="144" height="14" rx="3" fill="#0f172a" stroke={lane.c} strokeWidth="1" />
          <text x="196" y={lane.y + 10} fill="#dcfce7" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">معالجة {lane.range} بالتوازي</text>
        </g>
      ))}
    </g>
  </svg>
);


/** 20. Specialized Hardware Designs Diagram (التصميمات المتخصصة) */
export const SpecializedChipsSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />
    <text x="160" y="26" fill="#e9d5ff" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🎛️ شرائح متخصصة: عتاد مصمم لمهمة محددة بكفاءة عالية
    </text>

    {/* 3 Specialized Chips */}
    <g transform="translate(14, 42)">
      {/* Chip 1: Graphics */}
      <rect x="0" y="0" width="90" height="132" rx="10" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.5" />
      <rect x="21" y="16" width="48" height="48" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="2" />
      <text x="45" y="46" fontSize="20" textAnchor="middle">🎮</text>
      <text x="45" y="84" fill="#c7d2fe" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">معالجة الرسومات</text>
      <text x="45" y="100" fill="#94a3b8" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">حسابات متوازية</text>
      <text x="45" y="112" fill="#94a3b8" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">للرسوم والألعاب</text>

      {/* Chip 2: Video */}
      <rect x="101" y="0" width="90" height="132" rx="10" fill="#3b0764" stroke="#c084fc" strokeWidth="1.5" />
      <rect x="122" y="16" width="48" height="48" rx="8" fill="#581c87" stroke="#d8b4fe" strokeWidth="2" />
      <text x="146" y="46" fontSize="20" textAnchor="middle">🎬</text>
      <text x="146" y="84" fill="#e9d5ff" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">معالجة الفيديو</text>
      <text x="146" y="100" fill="#cbd5e1" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">تسريع ترميز وفك</text>
      <text x="146" y="112" fill="#cbd5e1" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">ترميز الفيديو</text>

      {/* Chip 3: Images */}
      <rect x="202" y="0" width="90" height="132" rx="10" fill="#083344" stroke="#22d3ee" strokeWidth="1.5" />
      <rect x="223" y="16" width="48" height="48" rx="8" fill="#164e63" stroke="#67e8f9" strokeWidth="2" />
      <text x="247" y="46" fontSize="20" textAnchor="middle">🖼️</text>
      <text x="247" y="84" fill="#a5f3fc" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">معالجة الصور</text>
      <text x="247" y="100" fill="#bae6fd" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">تسريع عمليات</text>
      <text x="247" y="112" fill="#bae6fd" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">معالجة الصور</text>
    </g>

    <rect x="16" y="184" width="288" height="30" rx="8" fill="#2e1065" stroke="#a855f7" strokeWidth="1.2" />
    <text x="160" y="203" fill="#f3e8ff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      التصميم المتخصص = تصميم العتاد ليناسب نوعاً محدداً من العمليات بكفاءة
    </text>
  </svg>
);


/** 21. Five Social Transformations Hub (التغيرات الاجتماعية الخمسة) */
export const SocialChangesWheelSvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.85} viewBox="0 0 300 255" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="288" height="243" rx="14" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
    {/* Center Hub */}
    <circle cx="150" cy="128" r="38" fill="#064e3b" stroke="#34d399" strokeWidth="2.5" />
    <text x="150" y="124" fill="#a7f3d0" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">التحول</text>
    <text x="150" y="138" fill="#6ee7b7" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">الاجتماعي 🌍</text>

    {/* Connecting Lines */}
    <path d="M150 90 V58 M185 112 L222 92 M176 156 L208 192 M124 156 L92 192 M115 112 L78 92" stroke="#34d399" strokeWidth="1.8" strokeDasharray="3 2" />

    {/* 1. Top: SNS */}
    <rect x="96" y="20" width="108" height="38" rx="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.5" />
    <text x="150" y="36" fill="#c7d2fe" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">💬 شبكات التواصل SNS</text>
    <text x="150" y="49" fill="#a5b4fc" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">تواصل + محتوى + معلومات</text>

    {/* 2. Top Right: E-commerce */}
    <rect x="192" y="68" width="94" height="40" rx="8" fill="#451a03" stroke="#f59e0b" strokeWidth="1.5" />
    <text x="239" y="85" fill="#fde68a" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">🛒 التجارة الإلكترونية</text>
    <text x="239" y="98" fill="#fcd34d" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">E-commerce</text>

    {/* 3. Bottom Right: Remote Work */}
    <rect x="178" y="192" width="106" height="40" rx="8" fill="#082f49" stroke="#38bdf8" strokeWidth="1.5" />
    <text x="231" y="209" fill="#bae6fd" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">🏠 العمل عن بُعد</text>
    <text x="231" y="222" fill="#7dd3fc" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">Remote Work</text>

    {/* 4. Bottom Left: Online Learning */}
    <rect x="16" y="192" width="106" height="40" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="1.5" />
    <text x="69" y="209" fill="#bbf7d0" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">🎓 التعلم عبر الإنترنت</text>
    <text x="69" y="222" fill="#86efac" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">Online Learning</text>

    {/* 5. Top Left: Cashless Payment */}
    <rect x="14" y="68" width="94" height="40" rx="8" fill="#3b0764" stroke="#c084fc" strokeWidth="1.5" />
    <text x="61" y="85" fill="#e9d5ff" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">💳 الدفع غير النقدي</text>
    <text x="61" y="98" fill="#d8b4fe" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">Cashless / QR</text>
  </svg>
);


/** 22. Autonomous Car + Edge Computing vs Cloud (القيادة الذاتية والحوسبة الطرفية) */
export const EdgeVsCloudCarSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
    <text x="160" y="26" fill="#67e8f9" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🚗 القيادة الذاتية: الحوسبة الطرفية (Edge) vs السحابة
    </text>

    {/* Autonomous Car with Sensors */}
    <g transform="translate(18, 44)">
      <rect x="0" y="0" width="132" height="122" rx="10" fill="#083344" stroke="#22d3ee" strokeWidth="1.8" />
      <text x="66" y="18" fill="#a5f3fc" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">الحوسبة الطرفية (Edge)</text>
      {/* Car icon */}
      <rect x="34" y="42" width="64" height="26" rx="8" fill="#0284c7" stroke="#7dd3fc" strokeWidth="1.5" />
      <rect x="44" y="32" width="44" height="14" rx="5" fill="#0369a1" />
      <circle cx="48" cy="70" r="6" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="84" cy="70" r="6" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
      {/* Sensor Waves */}
      <path d="M22 48 Q 16 55 22 62 M110 48 Q 116 55 110 62" stroke="#facc15" strokeWidth="2" strokeLinecap="round" fill="none" />
      <text x="66" y="92" fill="#fde047" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">📷 كاميرات + مستشعرات</text>
      <text x="66" y="108" fill="#4ade80" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">معالجة محلية ➔ قرار فوري ⚡</text>
    </g>

    {/* Cloud Comparison (Slower) */}
    <g transform="translate(170, 44)">
      <rect x="0" y="0" width="132" height="122" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <text x="66" y="18" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">إرسال كل البيانات للسحابة</text>
      {/* Cloud */}
      <path d="M44 58 A 10 10 0 0 1 60 46 A 14 14 0 0 1 84 50 A 10 10 0 0 1 90 62 H 42 A 8 8 0 0 1 44 58 Z" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
      <path d="M66 66 V84" stroke="#f87171" strokeWidth="2" strokeDasharray="3 2" />
      <text x="66" y="96" fill="#fca5a5" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">انتظار الرد من الخادم</text>
      <text x="66" y="110" fill="#f87171" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">قد يحدث تأخير ⏳</text>
    </g>

    {/* Bottom Takeaway */}
    <rect x="16" y="176" width="288" height="36" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="1.5" />
    <text x="160" y="192" fill="#86efac" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      بيانات ➔ معالجة محلية بالقرب من المصدر ➔ قرار سريع
    </text>
    <text x="160" y="205" fill="#bbf7d0" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
      لتقليل زمن الاستجابة واتخاذ قرارات الاتجاه والحركة بأمان
    </text>
  </svg>
);


/** 23. AR vs VR Visual Comparison (الواقع المعزز إضافة vs الواقع الافتراضي دخول) */
export const ArVsVrSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#ec4899" strokeWidth="2" />
    <text x="160" y="26" fill="#f9a8d4" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🥽 الفرق البصري: الواقع المعزز (AR) vs الواقع الافتراضي (VR)
    </text>

    {/* Left: AR (Addition) */}
    <g transform="translate(16, 40)">
      <rect x="0" y="0" width="136" height="172" rx="10" fill="#083344" stroke="#22d3ee" strokeWidth="2" />
      <text x="68" y="18" fill="#67e8f9" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">الواقع المعزز (AR)</text>
      {/* Real world scene + phone */}
      <rect x="24" y="28" width="88" height="72" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
      {/* Real tree/building */}
      <rect x="34" y="62" width="18" height="30" fill="#475569" />
      {/* Digital hologram added */}
      <polygon points="82,42 98,66 66,66" fill="#22d3ee" fillOpacity="0.4" stroke="#67e8f9" strokeWidth="1.5" strokeDasharray="2 2" />
      <text x="82" y="82" fill="#67e8f9" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">+ عنصر رقمي</text>

      <rect x="18" y="110" width="100" height="24" rx="6" fill="#0284c7" />
      <text x="68" y="126" fill="#fff" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">AR = إضافة</text>
      <text x="68" y="148" fill="#bae6fd" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">العالم الحقيقي ما زال موجوداً</text>
      <text x="68" y="160" fill="#7dd3fc" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">ونضيف عليه عناصر رقمية</text>
    </g>

    {/* Right: VR (Immersion/Entry) */}
    <g transform="translate(168, 40)">
      <rect x="0" y="0" width="136" height="172" rx="10" fill="#3b0764" stroke="#c084fc" strokeWidth="2" />
      <text x="68" y="18" fill="#e9d5ff" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">الواقع الافتراضي (VR)</text>
      {/* Full Virtual World + Headset */}
      <rect x="24" y="28" width="88" height="72" rx="6" fill="#1e1b4b" stroke="#a855f7" strokeWidth="1.5" />
      {/* VR Grid */}
      <path d="M24 76 H112 M44 64 L34 100 M68 64 V100 M92 64 L102 100" stroke="#7c3aed" strokeWidth="1" />
      {/* VR Goggles */}
      <rect x="44" y="40" width="48" height="22" rx="6" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1.5" />
      <circle cx="57" cy="51" r="5" fill="#1e1b4b" />
      <circle cx="79" cy="51" r="5" fill="#1e1b4b" />

      <rect x="18" y="110" width="100" height="24" rx="6" fill="#7e22ce" />
      <text x="68" y="126" fill="#fff" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">VR = دخول</text>
      <text x="68" y="148" fill="#e9d5ff" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">بيئة افتراضية كاملة</text>
      <text x="68" y="160" fill="#d8b4fe" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">مولدة حاسوبياً بالكامل</text>
    </g>
  </svg>
);


/** 24. Bit vs Qubit Diagram (الكمبيوتر التقليدي vs الكمومي) */
export const BitVsQubitSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#6366f1" strokeWidth="2" />
    <text x="160" y="26" fill="#c7d2fe" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ⚛️ الحوسبة الكمومية: الفرق بين Bit و Qubit
    </text>

    {/* Left: Classical Bit */}
    <g transform="translate(16, 42)">
      <rect x="0" y="0" width="136" height="132" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <text x="68" y="20" fill="#cbd5e1" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">الكمبيوتر التقليدي (Bit)</text>
      <rect x="26" y="38" width="34" height="34" rx="6" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="43" y="61" fill="#f87171" fontSize="16" fontWeight="black" textAnchor="middle" fontFamily="monospace">0</text>
      <text x="68" y="59" fill="#94a3b8" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">أو</text>
      <rect x="76" y="38" width="34" height="34" rx="6" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="93" y="61" fill="#4ade80" fontSize="16" fontWeight="black" textAnchor="middle" fontFamily="monospace">1</text>
      <text x="68" y="98" fill="#cbd5e1" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">حالة واحدة فقط</text>
      <text x="68" y="114" fill="#94a3b8" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">إما 0 وإما 1 في اللحظة</text>
    </g>

    {/* Right: Quantum Qubit */}
    <g transform="translate(168, 42)">
      <rect x="0" y="0" width="136" height="132" rx="10" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
      <text x="68" y="20" fill="#c7d2fe" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">الكمبيوتر الكمومي (Qubit)</text>
      {/* Superposition Sphere */}
      <circle cx="68" cy="56" r="24" fill="#312e81" stroke="#22d3ee" strokeWidth="2" />
      <ellipse cx="68" cy="56" rx="24" ry="8" stroke="#818cf8" strokeWidth="1.2" strokeDasharray="2 2" fill="none" />
      <text x="68" y="60" fill="#67e8f9" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="monospace">0 + 1</text>
      <text x="68" y="98" fill="#a5f3fc" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">مبدأ التراكب الكمّي</text>
      <text x="68" y="114" fill="#c7d2fe" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">مزيج من الحالات الكمومية</text>
    </g>

    <rect x="16" y="182" width="288" height="32" rx="8" fill="#312e81" stroke="#6366f1" strokeWidth="1.2" />
    <text x="160" y="202" fill="#e0e7ff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      معالجة متوازية ضخمة في مسائل محددة — وليس أسرع في جميع الحسابات!
    </text>
  </svg>
);
