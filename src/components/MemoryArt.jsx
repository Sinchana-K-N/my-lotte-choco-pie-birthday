export function BouquetMemory() {
  return (
    <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0f3" />
          <stop offset="100%" stopColor="#f8d8e0" />
        </linearGradient>
        <radialGradient id="glow1" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#fff5f8" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#fff0f3" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="300" fill="url(#bg1)" />
      <rect width="300" height="300" fill="url(#glow1)" />

      {/* Soft decorative dots */}
      <circle cx="40" cy="50" r="3" fill="#f5b04a" opacity="0.4" />
      <circle cx="260" cy="70" r="2" fill="#e8788a" opacity="0.4" />
      <circle cx="50" cy="220" r="2.5" fill="#7bc99e" opacity="0.3" />
      <circle cx="250" cy="240" r="3" fill="#9b7ec9" opacity="0.3" />

      {/* Girl's hand holding bouquet */}
      {/* Forearm */}
      <path d="M 120 290 Q 125 250 140 220 L 165 225 Q 155 255 150 290 Z" fill="#f5d4b8" />
      {/* Hand */}
      <ellipse cx="152" cy="215" rx="22" ry="18" fill="#f0c8a8" />
      <path d="M 135 210 Q 140 200 148 202 L 168 205 Q 175 208 172 218 L 140 222 Q 133 220 135 210 Z" fill="#e8b890" opacity="0.6" />

      {/* Bouquet wrapping */}
      <path d="M 140 210 L 130 160 L 190 155 L 180 215 Z" fill="#e8788a" opacity="0.85" />
      <path d="M 145 210 L 140 170 L 180 165 L 175 212 Z" fill="#f4a5b4" opacity="0.7" />
      <path d="M 150 200 L 155 180 L 170 180 L 168 205 Z" fill="#fff" opacity="0.3" />

      {/* Flower stems */}
      <path d="M 155 165 Q 153 130 145 100" stroke="#7bc99e" strokeWidth="2.5" fill="none" />
      <path d="M 165 165 Q 170 125 175 95" stroke="#7bc99e" strokeWidth="2.5" fill="none" />
      <path d="M 160 165 Q 160 120 160 85" stroke="#7bc99e" strokeWidth="2.5" fill="none" />
      <path d="M 170 165 Q 178 130 185 105" stroke="#7bc99e" strokeWidth="2" fill="none" />

      {/* Leaves */}
      <ellipse cx="140" cy="130" rx="8" ry="16" fill="#7bc99e" transform="rotate(-30 140 130)" />
      <ellipse cx="180" cy="125" rx="7" ry="14" fill="#6ec5b8" transform="rotate(35 180 125)" />
      <ellipse cx="155" cy="110" rx="6" ry="12" fill="#8dd9b0" transform="rotate(-15 155 110)" />

      {/* Flowers */}
      {/* Rose 1 - pink */}
      <circle cx="145" cy="95" r="16" fill="#e8788a" />
      <circle cx="145" cy="95" r="10" fill="#f4a5b4" />
      <circle cx="145" cy="95" r="5" fill="#fff0f3" />
      <path d="M 140 90 Q 145 85 150 90 Q 148 95 145 95 Q 142 95 140 90" fill="#e8788a" opacity="0.6" />

      {/* Rose 2 - coral */}
      <circle cx="175" cy="90" r="14" fill="#f5b04a" />
      <circle cx="175" cy="90" r="9" fill="#f8cc7a" />
      <circle cx="175" cy="90" r="4" fill="#fff8e8" />

      {/* Rose 3 - white/pink */}
      <circle cx="160" cy="78" r="13" fill="#fff0f3" />
      <circle cx="160" cy="78" r="8" fill="#f8d8e0" />
      <circle cx="160" cy="78" r="4" fill="#f4a5b4" opacity="0.5" />

      {/* Rose 4 - small */}
      <circle cx="185" cy="100" r="10" fill="#e85a8e" />
      <circle cx="185" cy="100" r="6" fill="#f4a5b4" />

      {/* Rose 5 - small */}
      <circle cx="135" cy="110" r="9" fill="#9b7ec9" opacity="0.7" />
      <circle cx="135" cy="110" r="5" fill="#c4a8e8" opacity="0.7" />

      {/* Curly hair - top of girl's head visible at bottom */}
      <path d="M 110 290 Q 105 270 115 265 Q 110 255 120 252 Q 118 245 128 248 Q 128 240 138 245 Q 142 238 148 245 Q 155 240 158 248 Q 165 243 168 252 Q 175 248 175 258 Q 182 255 180 265 Q 185 270 178 275 Q 182 285 172 285 L 172 290 Z" fill="#6b4226" />
      {/* Curly hair texture */}
      <circle cx="118" cy="262" r="6" fill="#5a3520" opacity="0.5" />
      <circle cx="132" cy="255" r="5" fill="#5a3520" opacity="0.5" />
      <circle cx="148" cy="252" r="6" fill="#5a3520" opacity="0.5" />
      <circle cx="165" cy="258" r="5" fill="#5a3520" opacity="0.5" />
      <circle cx="175" cy="268" r="5" fill="#5a3520" opacity="0.5" />

      {/* Sparkles */}
      <g opacity="0.6">
        <path d="M 200 60 L 202 65 L 207 67 L 202 69 L 200 74 L 198 69 L 193 67 L 198 65 Z" fill="#f5b04a" />
        <path d="M 80 100 L 81 103 L 84 104 L 81 105 L 80 108 L 79 105 L 76 104 L 79 103 Z" fill="#e8788a" />
        <path d="M 220 180 L 221 183 L 224 184 L 221 185 L 220 188 L 219 185 L 216 184 L 219 183 Z" fill="#7bc99e" />
      </g>
    </svg>
  )
}

export function KissMemory() {
  return (
    <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2d2d4a" />
          <stop offset="50%" stopColor="#4a3a5a" />
          <stop offset="100%" stopColor="#5a4a6a" />
        </linearGradient>
        <radialGradient id="moonGlow" cx="50%" cy="30%" r="40%">
          <stop offset="0%" stopColor="#f5f0e0" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#f5f0e0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="300" fill="url(#bg2)" />
      <rect width="300" height="300" fill="url(#moonGlow)" />

      {/* Stars */}
      <circle cx="40" cy="40" r="1.5" fill="#fff" opacity="0.8" />
      <circle cx="80" cy="25" r="1" fill="#fff" opacity="0.6" />
      <circle cx="250" cy="35" r="1.5" fill="#fff" opacity="0.7" />
      <circle cx="220" cy="60" r="1" fill="#fff" opacity="0.5" />
      <circle cx="270" cy="100" r="1" fill="#fff" opacity="0.6" />
      <circle cx="30" cy="80" r="1" fill="#fff" opacity="0.5" />
      <circle cx="60" cy="120" r="0.8" fill="#fff" opacity="0.4" />

      {/* Moon */}
      <circle cx="240" cy="50" r="20" fill="#f5f0e0" opacity="0.6" />
      <circle cx="235" cy="45" r="18" fill="#4a3a5a" opacity="0.8" />

      {/* Two silhouettes - him kissing her forehead */}
      {/* Her silhouette (left) */}
      <path d="M 100 300 L 100 200 Q 95 180 105 165 Q 100 150 115 145 Q 110 130 125 130 Q 120 115 140 118 Q 135 105 155 110 Q 150 95 170 100 Q 165 88 180 92 L 180 300 Z" fill="#1a1a2e" opacity="0.95" />

      {/* Her curly hair */}
      <path d="M 100 200 Q 90 190 95 175 Q 85 170 92 155 Q 82 150 90 138 Q 85 125 100 125 Q 95 110 112 112 Q 108 100 125 105 Q 120 90 140 95 Q 135 82 155 88 Q 150 75 170 80 Q 165 70 185 75 Q 180 65 195 70 L 195 100 Q 180 95 170 100 Q 160 95 150 105 Q 140 100 130 110 Q 120 105 115 120 Q 105 115 100 130 Q 90 125 95 145 Q 85 140 90 160 Q 80 155 88 175 Q 78 170 85 190 Q 75 185 82 205 L 100 200 Z" fill="#6b4226" opacity="0.9" />
      {/* Curly texture */}
      <circle cx="100" cy="150" r="8" fill="#5a3520" opacity="0.5" />
      <circle cx="115" cy="135" r="7" fill="#5a3520" opacity="0.5" />
      <circle cx="130" cy="125" r="8" fill="#5a3520" opacity="0.5" />
      <circle cx="150" cy="115" r="7" fill="#5a3520" opacity="0.5" />
      <circle cx="170" cy="105" r="8" fill="#5a3520" opacity="0.5" />
      <circle cx="185" cy="95" r="6" fill="#5a3520" opacity="0.5" />
      <circle cx="95" cy="175" r="7" fill="#5a3520" opacity="0.5" />
      <circle cx="110" cy="160" r="6" fill="#5a3520" opacity="0.5" />

      {/* His silhouette (right) - leaning in for kiss */}
      <path d="M 200 300 L 200 180 Q 195 165 205 150 Q 200 135 215 130 Q 210 115 230 118 Q 225 105 245 108 Q 240 95 260 100 L 260 300 Z" fill="#1a1a2e" opacity="0.95" />

      {/* His hair */}
      <path d="M 200 180 Q 190 170 198 155 Q 188 148 200 138 Q 195 125 215 122 Q 210 108 235 110 Q 230 95 255 98 Q 250 85 270 90 L 270 120 Q 255 115 245 122 Q 235 118 225 130 Q 215 125 210 140 Q 200 135 198 152 Q 188 148 195 165 Q 185 160 192 178 L 200 180 Z" fill="#2a1a1a" opacity="0.9" />

      {/* Kiss - small heart between them */}
      <path d="M 190 110 C 186 106 180 106 180 112 C 180 118 190 124 190 124 C 190 124 200 118 200 112 C 200 106 194 106 190 110 Z" fill="#e8788a" opacity="0.9" />
      <path d="M 190 108 C 187 105 182 105 182 110 C 182 115 190 120 190 120 C 190 120 198 115 198 110 C 198 105 193 105 190 108 Z" fill="#f4a5b4" opacity="0.7" />

      {/* Floating hearts */}
      <path d="M 160 70 C 157 67 153 67 153 71 C 153 75 160 79 160 79 C 160 79 167 75 167 71 C 167 67 163 67 160 70 Z" fill="#e8788a" opacity="0.5" />
      <path d="M 210 50 C 208 48 205 48 205 51 C 205 54 210 57 210 57 C 210 57 215 54 215 51 C 215 48 212 48 210 50 Z" fill="#f4a5b4" opacity="0.4" />
      <path d="M 140 90 C 138 88 135 88 135 91 C 135 94 140 96 140 96 C 140 96 145 94 145 91 C 145 88 142 88 140 90 Z" fill="#e8788a" opacity="0.3" />

      {/* Sparkles */}
      <path d="M 175 85 L 176 88 L 179 89 L 176 90 L 175 93 L 174 90 L 171 89 L 174 88 Z" fill="#f5b04a" opacity="0.7" />
      <path d="M 225 75 L 226 77 L 228 78 L 226 79 L 225 81 L 224 79 L 222 78 L 224 77 Z" fill="#fff" opacity="0.5" />
    </svg>
  )
}

export function EyeContactMemory() {
  return (
    <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8f0" />
          <stop offset="50%" stopColor="#ffe8d0" />
          <stop offset="100%" stopColor="#f5d4b0" />
        </linearGradient>
        <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff5e8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffe8d0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="300" fill="url(#bg3)" />
      <rect width="300" height="300" fill="url(#warmGlow)" />

      {/* Soft circles */}
      <circle cx="50" cy="60" r="4" fill="#e8788a" opacity="0.2" />
      <circle cx="250" cy="50" r="3" fill="#f5b04a" opacity="0.2" />
      <circle cx="40" cy="240" r="3" fill="#7bc99e" opacity="0.2" />
      <circle cx="260" cy="250" r="4" fill="#9b7ec9" opacity="0.2" />

      {/* Two faces looking at each other - close up eye contact */}
      {/* Left face (her) - profile from left side */}
      <path d="M 0 300 L 0 120 Q 10 100 30 95 Q 50 85 70 90 Q 85 80 95 95 Q 100 105 95 115 Q 105 120 100 135 Q 95 150 85 155 Q 90 170 80 180 Q 75 195 80 210 Q 85 230 90 250 Q 95 275 100 300 Z" fill="#f5d4b8" opacity="0.95" />

      {/* Her curly hair */}
      <path d="M 0 120 Q 5 100 25 90 Q 15 75 35 70 Q 25 55 50 55 Q 40 40 65 42 Q 55 28 80 30 Q 70 18 95 22 Q 85 8 110 12 Q 100 0 125 5 L 125 90 Q 110 85 95 95 Q 80 90 70 100 Q 55 95 45 110 Q 30 105 25 120 Q 10 115 5 130 L 0 120 Z" fill="#6b4226" opacity="0.9" />
      {/* Curly texture */}
      <circle cx="30" cy="75" r="8" fill="#5a3520" opacity="0.5" />
      <circle cx="55" cy="60" r="7" fill="#5a3520" opacity="0.5" />
      <circle cx="80" cy="48" r="8" fill="#5a3520" opacity="0.5" />
      <circle cx="105" cy="40" r="7" fill="#5a3520" opacity="0.5" />
      <circle cx="20" cy="95" r="6" fill="#5a3520" opacity="0.5" />
      <circle cx="45" cy="85" r="7" fill="#5a3520" opacity="0.5" />
      <circle cx="70" cy="72" r="6" fill="#5a3520" opacity="0.5" />
      <circle cx="95" cy="58" r="7" fill="#5a3520" opacity="0.5" />

      {/* Her eye - looking right at him */}
      <ellipse cx="88" cy="125" rx="8" ry="5" fill="#fff" />
      <circle cx="90" cy="125" r="3.5" fill="#4a3a2a" />
      <circle cx="91" cy="124" r="1.5" fill="#1a1a1a" />
      <circle cx="89" cy="123" r="0.8" fill="#fff" />
      {/* Eyelashes */}
      <path d="M 80 121 Q 82 119 85 120" stroke="#3a2a1a" strokeWidth="1.5" fill="none" />
      <path d="M 82 119 L 81 116" stroke="#3a2a1a" strokeWidth="1" fill="none" />
      <path d="M 86 119 L 86 116" stroke="#3a2a1a" strokeWidth="1" fill="none" />
      <path d="M 90 120 L 91 117" stroke="#3a2a1a" strokeWidth="1" fill="none" />
      {/* Eyebrow */}
      <path d="M 78 115 Q 85 112 95 114" stroke="#5a3520" strokeWidth="2" fill="none" />
      {/* Blush */}
      <ellipse cx="80" cy="140" rx="8" ry="4" fill="#f4a5b4" opacity="0.4" />

      {/* Right face (him) - profile from right side */}
      <path d="M 300 300 L 300 120 Q 290 100 270 95 Q 250 85 230 90 Q 215 80 205 95 Q 200 105 205 115 Q 195 120 200 135 Q 205 150 215 155 Q 210 170 220 180 Q 225 195 220 210 Q 215 230 210 250 Q 205 275 200 300 Z" fill="#e8c8a8" opacity="0.95" />

      {/* His hair */}
      <path d="M 300 120 Q 295 100 275 90 Q 285 75 265 70 Q 275 55 250 55 Q 260 40 235 42 Q 245 28 220 30 Q 230 18 205 22 Q 215 8 190 12 Q 200 0 175 5 L 175 90 Q 190 85 205 95 Q 220 90 230 100 Q 245 95 255 110 Q 270 105 275 120 Q 290 115 295 130 L 300 120 Z" fill="#2a1a1a" opacity="0.9" />

      {/* His eye - looking left at her */}
      <ellipse cx="212" cy="125" rx="8" ry="5" fill="#fff" />
      <circle cx="210" cy="125" r="3.5" fill="#3a2a1a" />
      <circle cx="209" cy="124" r="1.5" fill="#1a1a1a" />
      <circle cx="211" cy="123" r="0.8" fill="#fff" />
      {/* Eyebrow */}
      <path d="M 205 114 Q 215 112 222 115" stroke="#2a1a1a" strokeWidth="2.5" fill="none" />

      {/* Connection spark between eyes */}
      <path d="M 150 125 L 152 122 L 154 125 L 157 127 L 154 129 L 152 132 L 150 129 L 147 127 L 150 125 Z" fill="#f5b04a" opacity="0.8" />
      <circle cx="150" cy="127" r="2" fill="#fff" opacity="0.9" />

      {/* Floating hearts between them */}
      <path d="M 140 90 C 137 87 133 87 133 91 C 133 95 140 99 140 99 C 140 99 147 95 147 91 C 147 87 143 87 140 90 Z" fill="#e8788a" opacity="0.5" />
      <path d="M 160 160 C 157 157 153 157 153 161 C 153 165 160 169 160 169 C 160 169 167 165 167 161 C 167 157 163 157 160 160 Z" fill="#f4a5b4" opacity="0.4" />

      {/* Sparkles */}
      <path d="M 130 100 L 131 103 L 134 104 L 131 105 L 130 108 L 129 105 L 126 104 L 129 103 Z" fill="#f5b04a" opacity="0.6" />
      <path d="M 170 145 L 171 147 L 173 148 L 171 149 L 170 151 L 169 149 L 167 148 L 169 147 Z" fill="#e8788a" opacity="0.5" />
      <path d="M 145 180 L 146 182 L 148 183 L 146 184 L 145 186 L 144 184 L 142 183 L 144 182 Z" fill="#7bc99e" opacity="0.4" />
    </svg>
  )
}
