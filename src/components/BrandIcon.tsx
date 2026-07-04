import {
  siGithub,
  siGooglegemini,
  siHermes,
  siLibretube,
  siObsidian,
  siOpenaigym,
  siVscodium,
} from 'simple-icons'

import './BrandIcon.css'

export type IconName = 'GPT' | 'Codex' | 'Gemini' | 'Obsidian' | 'Hermes' | 'LibTV' | 'VS Code' | 'GitHub'

const simpleIconMap: Partial<Record<IconName, { path: string; title: string; source: string }>> = {
  GPT: { ...siOpenaigym, source: 'openai' },
  Gemini: { ...siGooglegemini, source: 'gemini' },
  Obsidian: { ...siObsidian, source: 'obsidian' },
  Hermes: { ...siHermes, source: 'hermes' },
  LibTV: { ...siLibretube, source: 'libtv' },
  'VS Code': { ...siVscodium, source: 'vscode' },
  GitHub: { ...siGithub, source: 'github' },
}

function CodexIcon() {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label="Codex">
      <defs>
        <linearGradient id="codex-mark" x1="10" y1="12" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7C7CFF" />
          <stop offset="0.58" stopColor="#5867F2" />
          <stop offset="1" stopColor="#31B6FF" />
        </linearGradient>
      </defs>
      <path
        d="M17.8 16.8c8.5-7.8 21.8-7 29.3 1.5 8.4 9.5 7 24.1-3.1 31.6-9.2 6.8-22.5 4.8-29.3-4.4-5.9-8-4.7-21.6 3.1-28.7Z"
        fill="url(#codex-mark)"
      />
      <path
        d="M20.5 36.4c4.7 5.2 11.6 6.4 17.2 3.1 3.8-2.2 7.9-1.8 11.6 1.1-2.3 5.1-6.9 9.1-12.5 10.5-8.9 2.2-18.2-2.7-21.5-11.4 1.6-.9 3.4-2 5.2-3.3Z"
        fill="#FFFFFF"
        opacity="0.32"
      />
      <circle cx="24.5" cy="25.5" r="4.4" fill="#FFFFFF" opacity="0.7" />
      <circle cx="37.8" cy="30.4" r="3.2" fill="#FFFFFF" opacity="0.48" />
    </svg>
  )
}

export default function BrandIcon({ name }: { name: IconName }) {
  const icon = simpleIconMap[name]

  if (name === 'Codex') {
    return (
      <div className="brand-icon brand-icon-codex">
        <CodexIcon />
      </div>
    )
  }

  if (!icon) return null

  return (
    <div className={`brand-icon brand-icon-${icon.source}`}>
      <svg viewBox="0 0 24 24" role="img" aria-label={icon.title}>
        <path d={icon.path} fill="currentColor" />
      </svg>
    </div>
  )
}
