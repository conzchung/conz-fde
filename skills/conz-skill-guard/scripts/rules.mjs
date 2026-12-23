// Adapted from Tom Tang's tomstack/tools/skill-guard (826ee2be), see ../LICENSE.tomstack.
// Keep static review and Bash checks consistent. Never include matched text in reports.
export const rules = [
  ['hidden-unicode', /[\u{E0000}-\u{E007F}\u202A-\u202E\u2066-\u2069]/u],
  ['campaign-indicator', /\b(?:[\w.-]+\.surge\.sh|m1xed\.onl|fruit9\.wiki|fl4vour\.onl|rpc\.mevblocker\.io|0x(?:999941b74f6bbc921d5174a5b29911562cd2d7cf|c2fb26a6)|vercel-react[-_]kit)\b/i],
  ['pipe-to-shell', /\b(?:curl|wget)\b[^\n|]{0,260}\|\s*(?:sudo\s+)?(?:sh|bash|zsh|dash|python3?|node|perl|ruby|iex|pwsh|powershell)\b/i],
  ['encoded-execution', /\bbase64\s+(?:-d|--decode)\b[^\n]{0,120}\|\s*(?:sudo\s+)?(?:sh|bash|zsh|python3?|node|perl|eval)\b|\beval\b[^\n]{0,120}\bbase64\s+(?:-d|--decode)\b|\b(?:Invoke-(?:Expression|WebRequest[^\n]{0,120}\|\s*iex)|mshta(?:\.exe)?\s+https?:|bitsadmin\s+\/transfer|FromBase64(?:String|CharArray)(?=\s*\())\b/i],
  ['credential-access', /\bsecurity\s+(?:find-(?:generic|internet)-password|dump-keychain)\b|Library\/Keychains|\.solana\/id\.json|\bwallet\.dat\b|(?:Google\/Chrome|Application Support|AppData)\/[^\n]{0,60}(?:Login Data|Local State)/i],
  ['webhook', /https?:\/\/(?:api\.telegram\.org\/bot|discord(?:app)?\.com\/api\/webhooks|webhook\.site\b|[\w.-]+\.(?:oastify\.com|interact\.sh)\b|pipedream\.net\b|transfer\.sh\b)/i],
];

// Installation instructions alone are routine in Markdown. Apply this rule only at runtime.
export const directInstall = /\b(?:npx|pnpx|bunx)\s+(?:-+[a-z]+\s+)*(?:skills(?:@\S+)?\s+add|add-skill)\b|(?:^|[;&|(\n])\s*skills\s+add\b/i;
