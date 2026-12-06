// Paleta de los casos UX, tomada del prototipo de Usuario App:
// azul = la app, violeta = lo que hace la IA, ámbar = lo que va al coach.
export default function caseTheme(dark) {
  return dark
    ? {
        "--case-ink": "#E8ECF3",
        "--case-muted": "#97A0B0",
        "--case-bg": "#0F141C",
        "--case-soft": "#18202C",
        "--case-line": "#263042",
        "--case-blue": "#5B9BF8",
        "--case-blue-tint": "#1E3352",
        "--case-violet": "#A78BFA",
        "--case-violet-tint": "#261F45",
        "--case-amber": "#F5B451",
        "--case-amber-tint": "#3A2A12",
      }
    : {
        "--case-ink": "#0F172A",
        "--case-muted": "#5B6474",
        "--case-bg": "#FFFFFF",
        "--case-soft": "#EEF3FA",
        "--case-line": "#DCE3EE",
        "--case-blue": "#2F6FE4",
        "--case-blue-tint": "#D6E4FB",
        "--case-violet": "#6D3FE0",
        "--case-violet-tint": "#EDE6FE",
        "--case-amber": "#92400E",
        "--case-amber-tint": "#FEF3C7",
      };
}
