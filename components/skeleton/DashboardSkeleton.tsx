export const DashboardSkeleton = () => {
  return (
    <div className="space-y-6">
      <div className="grid gap-6">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 animate-pulse">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-16 rounded-2xl bg-slate-800" />
              ))}
            </div>
            <div className="flex items-start justify-end">
              <div className="h-14 w-full max-w-xs rounded-2xl bg-slate-800" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-28 rounded-2xl bg-slate-800 animate-pulse"
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden h-full lg:h-160 animate-pulse">
            <div className="p-5 border-b border-slate-800">
              <div className="h-5 w-36 rounded-full bg-slate-800 mb-3" />
              <div className="h-4 w-28 rounded-full bg-slate-800" />
            </div>
            <div className="p-4 min-h-0 flex-1 space-y-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-4 rounded-full bg-slate-800" />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden h-full lg:h-160 animate-pulse">
            <div className="p-5 border-b border-slate-800">
              <div className="h-5 w-44 rounded-full bg-slate-800 mb-3" />
              <div className="h-4 w-32 rounded-full bg-slate-800" />
            </div>
            <div className="p-4 min-h-0 flex-1 space-y-3">
              {Array.from({ length: 10 }).map((_, index) => (
                <div key={index} className="h-4 rounded-full bg-slate-800" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
