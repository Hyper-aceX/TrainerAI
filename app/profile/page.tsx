"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState, useEffect } from "react";
import { useMutation } from "convex/react";
import NoFitnessPlan from "@/components/NoFitnessPlan";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const ProfilePage = () => {
  const { user } = useUser();
  const userId = user?.id;

  // Only run query when userId is available to avoid Convex validation error
  const allPlans = useQuery(api.plans.getPlans, userId ? { userId } : "skip");
  const [selectedPlanId, setSelectedPlanId] = useState<null | string>(null);
  const setActivePlan = useMutation(api.plans.setActivePlan);
  const removePlan = useMutation(api.plans.removePlan);
  const [updating, setUpdating] = useState(false);

  // Set default selected to active plan when data loads
  useEffect(() => {
    if (!selectedPlanId && allPlans && allPlans.length > 0) {
      const active = allPlans.find((p: any) => p.isActive);
      if (active) setSelectedPlanId(active._id);
    }
  }, [allPlans, selectedPlanId]);

  const activePlan = allPlans?.find((plan) => plan.isActive);

  const currentPlan = selectedPlanId
    ? allPlans?.find((plan) => plan._id === selectedPlanId)
    : activePlan;

  return (
    <div className={`min-h-screen bg-black text-white relative ${jakarta.variable} font-sans overflow-hidden`}>
      {/* Background grid (subtle) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        aria-hidden
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)',
            backgroundSize: '18px 18px',
          }}
        />
      </div>
      {/* cyberpunk accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-32 -left-60 w-[900px] h-[900px] rotate-[15deg] opacity-[0.07]">
          <div className="w-full h-full bg-[repeating-linear-gradient(135deg,transparent_0,transparent_16px,rgba(99,102,241,0.25)_16px,rgba(236,72,153,0.25)_17px)]" />
        </div>
        <div className="absolute top-80 -right-72 w-[1000px] h-[1000px] -rotate-6 opacity-[0.05]">
          <div className="w-full h-full bg-[repeating-linear-gradient(115deg,transparent_0,transparent_22px,rgba(236,72,153,0.18)_22px,rgba(99,102,241,0.18)_23px)]" />
        </div>
        {/* vertical rails */}
        <div className="hidden lg:block absolute left-[30%] top-0 h-full w-px bg-gradient-to-b from-transparent via-indigo-500/20 to-transparent" />
        <div className="hidden lg:block absolute right-[28%] top-0 h-full w-px bg-gradient-to-b from-transparent via-fuchsia-500/15 to-transparent" />
        {/* frame corners */}
        <div className="absolute top-0 left-0 w-60 h-60">
          <div className="absolute top-10 left-10 h-px w-40 bg-gradient-to-r from-indigo-400/0 via-indigo-400/60 to-indigo-400/0" />
          <div className="absolute top-10 left-10 w-px h-40 bg-gradient-to-b from-indigo-400/0 via-indigo-400/60 to-indigo-400/0" />
        </div>
        <div className="absolute bottom-0 right-0 w-72 h-72">
          <div className="absolute bottom-14 right-14 h-px w-56 bg-gradient-to-l from-fuchsia-500/0 via-fuchsia-500/60 to-fuchsia-500/0" />
          <div className="absolute bottom-14 right-14 w-px h-56 bg-gradient-to-t from-fuchsia-500/0 via-fuchsia-500/60 to-fuchsia-500/0" />
        </div>
  {/* scan line removed */}
        {/* glows (avoid center content) */}
        <div className="absolute top-[-140px] left-[-80px] w-[480px] h-[480px] bg-fuchsia-500/10 blur-3xl rounded-full" />
        <div className="absolute top-[18%] right-[-160px] w-[520px] h-[520px] bg-indigo-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-[38%] left-[-200px] w-[500px] h-[500px] bg-violet-500/8 blur-3xl rounded-full" />
      </div>

      {/* Outer container now full width with centered inner sections */}
      <div className="mx-auto max-w-[1600px] px-10 py-20 relative z-10">
        {/* Header */}
        <div className="w-4/5 mx-auto">
          <header className="mb-24 w-full relative">
            <h1 className="text-[3.75rem] md:text-[4.5rem] leading-[1.03] font-light tracking-[-0.01em] mb-10 text-white">
              <span className="block font-light text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.35)]">Your Fitness</span>
              <span className="block font-semibold text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.45)]">
                Profile
              </span>
            </h1>
            <p className="text-xl md:text-[1.4rem] text-gray-300 leading-relaxed font-light whitespace-nowrap overflow-hidden text-ellipsis">
              {user?.firstName
                ? `Welcome back, ${user.firstName}. Manage your personalized fitness programs here.`
                : "Manage your personalized fitness programs."}
            </p>
          </header>
        </div>

        {allPlans && allPlans.length > 0 ? (
          <div className="space-y-10 w-4/5 mx-auto">
            {/* Plan Selector */}
            <div className="bg-neutral-950/60 border border-neutral-900 rounded-xl p-8 backdrop-blur-sm">
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl font-semibold tracking-tight text-white/90">Training Plans</h2>
                  <div className="text-[11px] font-medium tracking-wider text-gray-400 uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full">{allPlans.length} total</div>
                </div>
                {selectedPlanId && (
                    <div className="flex items-center gap-5">
                      <button
                        type="button"
                        aria-label="Set this plan active"
                        disabled={updating}
                        onClick={async () => {
                          if (!userId || !selectedPlanId) return;
                          try {
                            setUpdating(true);
                            await setActivePlan({ userId, planId: selectedPlanId as any });
                          } finally {
                            setUpdating(false);
                          }
                        }}
                        className="h-8 px-4 rounded-full flex items-center justify-center bg-[rgba(100,255,218,0.82)] text-black font-medium shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:shadow-[0_0_0_1px_#64FFDA] hover:bg-[#64FFDA] backdrop-blur-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span className="block w-8 h-[2px] rounded-full bg-black/50" />
                      </button>
                      <button
                        type="button"
                        aria-label="Remove this plan"
                        disabled={updating}
                        onClick={async () => {
                          if (!selectedPlanId) return;
                          if (!confirm('Remove this plan?')) return;
                          try {
                            setUpdating(true);
                            const result = await removePlan({ planId: selectedPlanId as any }) as any;
                            if (result?.newActivePlanId) {
                              setSelectedPlanId(result.newActivePlanId);
                            } else {
                              setSelectedPlanId(null);
                            }
                          } finally {
                            setUpdating(false);
                          }
                        }}
                        className="h-8 px-4 rounded-full flex items-center justify-center bg-[rgba(244,67,54,0.82)] text-white font-medium shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:shadow-[0_0_0_1px_#F44336] hover:bg-[#F44336] backdrop-blur-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span className="block w-8 h-[2px] rounded-full bg-white/70" />
                      </button>
                    </div>
                  )}
              </div>
              <div className="flex flex-wrap gap-3">
                {allPlans.map((plan: any) => {
                  const selected = selectedPlanId === plan._id;
                  return (
                    <button
                      key={plan._id}
                      onClick={() => setSelectedPlanId(plan._id)}
                      className={`group relative flex items-center gap-2 rounded-full border px-6 py-3 text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                        selected
                          ? "bg-white text-black border-white shadow-sm"
                          : plan.isActive
                            ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10"
                            : "border-neutral-800 text-gray-300 hover:border-neutral-600 hover:text-white"
                      }`}
                    >
                      <span className="font-medium tracking-tight">{plan.name}</span>
                      {plan.isActive && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide ${
                            plan.isActive
                              ? selected
                                ? "border-emerald-500/50 bg-emerald-500/20 text-emerald-600"
                                : "border-emerald-500/40 text-emerald-400 bg-emerald-500/10"
                              : "border-neutral-700 text-gray-400"
                          }`}
                        >
                          <span className="block h-1.5 w-1.5 rounded-full bg-current" />
                          Active
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {/* Action buttons moved to header */}
            </div>

            {/* Plan Details */}
            {currentPlan && (
              <div className="bg-neutral-950/60 border border-neutral-900 rounded-xl overflow-hidden">
                <div className="p-8 border-b border-neutral-900">
                  <h3 className="text-3xl font-light tracking-wide">
                    {currentPlan.name}
                  </h3>
                </div>
                <div className="p-8 space-y-12">
                  {/* Weekly Schedule */}
                  <div>
                    <h4 className="text-base font-semibold tracking-wide text-gray-400 mb-6 uppercase">
                      Weekly Schedule
                    </h4>
                    {/* 7-day timeline */}
                    {(() => {
                      const orderedDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]; 
                      const activeSet = new Set(currentPlan.workoutPlan.schedule);
                      return (
                        <div className="w-full select-none">
                          <div className="flex w-full">
                            {orderedDays.map((day, idx) => {
                              const active = activeSet.has(day);
                              return (
                                <div key={day} className="flex-1 relative flex items-center justify-center">
                                  <span
                                    className={`text-sm md:text-base transition-colors ${
                                      active
                                        ? "text-white font-medium"
                                        : "text-gray-500 font-light"
                                    }`}
                                  >
                                    {day}
                                  </span>
                                  {idx < orderedDays.length - 1 && (
                                    <span className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-700/60 font-light">|</span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Workout Sessions */}
                  <div>
                    <h4 className="text-base font-semibold tracking-wide text-gray-400 mb-6 uppercase">
                      Workout Sessions
                    </h4>
                    <Accordion type="single" collapsible className="space-y-3">
                      {Object.entries(currentPlan.workoutPlan.exercises || {}).map(([rawDay, value]) => {
                        const dayMap: Record<string,string> = {
                          '0': 'Monday',
                          '1': 'Wednesday',
                          '2': 'Friday',
                          '3': 'Saturday',
                          '4': 'Sunday'
                        };
                        const day = dayMap[rawDay] || rawDay;
                        const routines = (value as any).routines || [];
                        return (
                          <AccordionItem key={rawDay} value={day} className="border border-neutral-900 rounded-xl bg-neutral-950/60 px-2">
                            <AccordionTrigger className="hover:no-underline px-4 py-3">
                              <div className="w-full flex items-center justify-between">
                                <span className="text-sm font-semibold tracking-wide uppercase text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.35)]">
                                  {day}
                                </span>
                                <span className="text-[11px] font-medium text-neutral-300/80 bg-white/5 border border-white/10 rounded-md px-2 py-1">
                                  {routines.length} {routines.length === 1 ? 'exercise' : 'exercises'}
                                </span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="pb-4 px-1 md:px-2">
                              <div className="space-y-3">
                                {routines.map((exercise: any, idx: number) => (
                                  <div
                                    key={idx}
                                    className="flex items-center justify-between bg-neutral-950/70 border border-neutral-900 rounded-xl px-5 py-4"
                                  >
                                    <div className="flex flex-col">
                                      <span className="text-[15px] font-medium text-neutral-400 leading-snug tracking-tight">
                                        {exercise.name}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      {exercise.sets && (
                                        <span className="text-[11px] font-medium px-2 py-1 rounded-md bg-white/12 text-white/80 border border-white/15 backdrop-blur-sm">
                                          {exercise.sets} {exercise.sets === 1 ? 'set' : 'sets'}
                                        </span>
                                      )}
                                      {exercise.reps && (
                                        <span className="text-[11px] font-medium px-2 py-1 rounded-md bg-white/12 text-white/80 border border-white/15 backdrop-blur-sm">
                                          {exercise.reps} {exercise.reps === 1 ? 'rep' : 'reps'}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        );
                      })}
                    </Accordion>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="w-4/5 mx-auto">
            <NoFitnessPlan />
          </div>
        )}
      </div>
    </div>
  );
};
export default ProfilePage;
