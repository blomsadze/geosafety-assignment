"use client";
import { LuReceipt, LuCircleCheck, LuTriangleAlert, LuTrendingUp } from "react-icons/lu";
import type { IconType } from "react-icons";
import { StatCard } from "@/components/ui";
import { formatGEL } from "@/utils/dashboard.util";
import { ANIMATION_DELAYS } from "@/constants/animations";
import { UI_CLASSES } from "@/constants/ui";
import type { IDashboardStats } from "@/@types";

type TStatCardConfig = {
  icon: IconType;
  label: string;
  value: (s: IDashboardStats) => string;
  subtitle: (s: IDashboardStats) => string;
  iconBg: string;
  accentColor: string;
  valueColor?: string;
  className?: string;
  progressPercent?: (s: IDashboardStats) => number;
  delay: number;
};

const STAT_CARDS: TStatCardConfig[] = [
  {
    icon: LuReceipt,
    label: "ტრანზაქცია",
    value: (s) => formatGEL(s.totalAmount),
    subtitle: (s) => `${s.totalCount} ჩანაწერი`,
    iconBg: "bg-linear-to-br from-slate-700 to-slate-800",
    accentColor: "border-t-slate-500/50",
    delay: ANIMATION_DELAYS.card1,
  },
  {
    icon: LuCircleCheck,
    label: "იდენტიფიცირებული",
    value: (s) => formatGEL(s.matchedAmount),
    subtitle: (s) => `${s.matchedCount} ტრანზაქცია`,
    valueColor: "text-emerald-400",
    iconBg: "bg-linear-to-br from-emerald-900 to-emerald-800",
    accentColor: "border-t-emerald-500/60",
    className: UI_CLASSES.statCardGlowGreen,
    delay: ANIMATION_DELAYS.card2,
  },
  {
    icon: LuTriangleAlert,
    label: "გაურკვეველი",
    value: (s) => formatGEL(s.unmatchedAmount),
    subtitle: (s) => `${s.unmatchedCount} ტრანზაქცია`,
    valueColor: "text-red-400",
    iconBg: "bg-linear-to-br from-red-950 to-red-900",
    accentColor: "border-t-red-500/60",
    className: UI_CLASSES.statCardGlowRed,
    delay: ANIMATION_DELAYS.card3,
  },
  {
    icon: LuTrendingUp,
    label: "ავტომატური მატჩინგის სიზუსტე",
    value: (s) => `${s.matchRate.toFixed(1)}%`,
    subtitle: () => "მატჩინგის მაჩვენებელი",
    valueColor: "text-blue-400",
    iconBg: "bg-linear-to-br from-blue-950 to-blue-900",
    accentColor: "border-t-blue-500/60",
    progressPercent: (s) => s.matchRate,
    className: UI_CLASSES.statCardGlowBlue,
    delay: ANIMATION_DELAYS.card4,
  },
];

type TStatsBarProps = {
  stats: IDashboardStats;
};

export const StatsBar = ({ stats }: TStatsBarProps) => {
  return (
    <div className={UI_CLASSES.gridContainer}>
      {STAT_CARDS.map((card) => (
        <StatCard
          key={card.label}
          icon={<card.icon className="h-5 w-5" />}
          label={card.label}
          value={card.value(stats)}
          subtitle={card.subtitle(stats)}
          iconBg={card.iconBg}
          accentColor={card.accentColor}
          valueColor={card.valueColor}
          className={card.className}
          progressPercent={card.progressPercent?.(stats)}
          delay={card.delay}
        />
      ))}
    </div>
  );
};
