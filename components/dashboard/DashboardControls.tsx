"use client";
import { motion } from "framer-motion";
import { LuSearch, LuZap, LuLoader } from "react-icons/lu";
import { useDashboardState } from "@/hooks/useDashboardState";
import { FormInput, MonthTabs, StatusTabs } from "@/components/ui";
import { MONTHS, STATUS_OPTIONS } from "@/constants/dashboard";
import { ANIMATION_PRESETS } from "@/constants/animations";
import { UI_CLASSES } from "@/constants/ui";

type TDashboardControlsProps = {
  state: ReturnType<typeof useDashboardState>;
};

export const DashboardControls = ({ state }: TDashboardControlsProps) => {
  return (
    <motion.div
      initial={ANIMATION_PRESETS.fadeInUp.initial}
      animate={ANIMATION_PRESETS.fadeInUp.animate}
      transition={ANIMATION_PRESETS.fadeInUp.transition}
      className="flex flex-col gap-4 p-4 rounded-xl bg-white/3 border border-white/6 shadow-2xl backdrop-blur-sm"
    >
      {/* Row 1: Period + Status tabs */}
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <div className="flex flex-col gap-1.5">
          <p className={UI_CLASSES.headingSmall}>პერიოდი</p>
          <MonthTabs
            value={state.selectedMonth}
            onChange={state.setSelectedMonth}
            options={MONTHS}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <p className={UI_CLASSES.headingSmall}>სტატუსი</p>
          <StatusTabs
            value={state.statusFilter}
            onChange={state.setStatusFilter}
            options={STATUS_OPTIONS}
          />
        </div>
      </div>

      {/* Row 2: Search + Auto-match button */}
      <div className="flex items-center gap-3">
        <FormInput
          label=""
          placeholder="დასახელება ან საიდენტიფ. კოდი..."
          value={state.searchQuery}
          onChange={state.setSearchQuery}
          icon={<LuSearch className="w-4 h-4" />}
        />

        <motion.button
          type="button"
          onClick={() => {
            if (!state.isMatching) state.autoMatch();
          }}
          disabled={state.isMatching}
          whileHover={!state.isMatching ? { scale: 1.01, y: -1 } : undefined}
          whileTap={!state.isMatching ? { scale: 0.98 } : undefined}
          className={`${UI_CLASSES.buttonPrimaryGradient} shrink-0 flex items-center gap-2 ${state.isMatching ? "opacity-70 cursor-not-allowed" : ""}`}
          aria-busy={state.isMatching}
        >
          {state.isMatching ? (
            <>
              <LuLoader className="w-4 h-4 animate-spin" />
              მიმდინარეობს...
            </>
          ) : (
            <>
              <LuZap className="w-4 h-4" />
              ავტომატური მატჩინგი
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};
