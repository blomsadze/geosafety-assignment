export const UI_CLASSES = {
  // Card/Container styles
  card: "rounded-xl bg-slate-900 border border-slate-800 shadow-lg",
  cardSmall: "rounded-lg border border-slate-700 bg-slate-800",
  glassCard:
    "rounded-xl bg-white/[0.03] border border-white/[0.06] shadow-2xl backdrop-blur-sm",
  glassCardAccented:
    "rounded-xl bg-slate-900/80 border border-slate-700/50 shadow-2xl",

  // Table styles
  tableContainer: "overflow-x-auto",
  tableHeader:
    "border-b border-slate-800 bg-slate-800 text-slate-300 font-medium text-xs uppercase tracking-wider",
  tableHeaderGlass:
    "border-b border-white/[0.06] bg-white/[0.02] text-slate-400 font-medium text-xs uppercase tracking-wider",
  tableBodyDivider: "divide-y divide-slate-800/60",
  tableRow: "hover:bg-slate-800/50 transition-colors",

  // Text styles
  headingLarge: "text-base font-bold text-white",
  headingMedium: "text-sm font-medium text-slate-400",
  headingSmall: "text-xs font-medium text-slate-400",
  textMuted: "text-sm text-slate-400",
  textMutedSmall: "text-xs text-slate-400",
  textPrimary: "text-slate-100",
  textSecondary: "text-slate-300",

  // Form styles
  selectInput:
    "rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm font-medium text-slate-100 focus:border-blue-500 focus:outline-hidden",
  textInput:
    "rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm text-slate-100 focus:border-blue-500 focus:outline-hidden placeholder:text-slate-500",
  searchInputWrapper: "relative flex items-center",
  searchInputIcon: "absolute left-3 text-slate-500 pointer-events-none",
  searchInputWithIcon:
    "rounded-lg border border-slate-700 bg-slate-800/80 pl-9 pr-3 py-1.5 text-sm text-slate-100 focus:border-blue-500 focus:outline-none placeholder:text-slate-500 w-full transition-colors",

  // Button styles
  buttonPrimary:
    "px-4 py-2 text-sm font-semibold text-slate-950 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors shadow-lg disabled:bg-blue-400 disabled:cursor-not-allowed",
  buttonPrimaryGradient:
    "px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-lg transition-all shadow-lg disabled:opacity-60 disabled:cursor-not-allowed",
  buttonSecondary:
    "px-2 py-1 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors",
  buttonDanger: "px-2 py-1 text-xs font-medium rounded-md transition-colors",

  // Header section
  headerSection: "p-5 border-b border-slate-800 bg-slate-800/50",
  headerSectionPremium: "p-5 border-b border-white/[0.06] bg-white/[0.02]",

  // Stat card glow variants
  statCardGlowGreen: "shadow-[0_0_24px_-4px_rgba(16,185,129,0.2)]",
  statCardGlowRed: "shadow-[0_0_24px_-4px_rgba(239,68,68,0.2)]",
  statCardGlowBlue: "shadow-[0_0_24px_-4px_rgba(59,130,246,0.2)]",

  // Pill tab styles
  pillTabBase:
    "px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-150 cursor-pointer whitespace-nowrap",
  pillTabActive: "bg-blue-600 text-white shadow-md",
  pillTabInactive:
    "bg-slate-800/60 text-slate-400 hover:bg-slate-700 hover:text-slate-200",

  // Status tab active classes (keyed to STATUS_OPTIONS values)
  statusTabActive: {
    all: "bg-slate-700 text-white",
    matched:
      "bg-emerald-900/70 text-emerald-300 border border-emerald-700/50",
    unmatched: "bg-red-900/70 text-red-300 border border-red-700/50",
    ignored: "bg-slate-700/70 text-slate-300 border border-slate-600",
  } as const,

  // Layout
  gridContainer: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
  flexRow: "flex flex-wrap items-center gap-3",
};
