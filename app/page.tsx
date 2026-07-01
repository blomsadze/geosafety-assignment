import { Suspense } from "react";
import { LuLayoutDashboard } from "react-icons/lu";
import { DashboardContent } from "@/components/dashboard";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 bg-radial-hero p-4 md:p-8 text-slate-100">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="shrink-0 p-2 rounded-xl bg-blue-500/10 border border-blue-500/20">
            <LuLayoutDashboard className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl bg-linear-to-r from-white to-slate-400 bg-clip-text text-transparent">
              გადახდების შედარების დეშბორდი
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              საბანკო ტრანზაქციებისა და სახელშეკრულებო ვალდებულებების
              რეკონსილაციის ინსტრუმენტი
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="flex h-40 w-full items-center justify-center rounded-xl bg-white/3 border border-white/6">
              <span className="text-sm text-slate-400 animate-pulse">
                მონაცემები იტვირთება...
              </span>
            </div>
          }
        >
          <DashboardContent />
        </Suspense>
      </div>
    </main>
  );
}
