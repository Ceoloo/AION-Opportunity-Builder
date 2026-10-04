import React, { useState } from 'react';
import { DayMission } from '../types';
import { Calendar, CheckSquare, Square, ChevronDown, ChevronUp, Zap, Target } from 'lucide-react';

interface SevenDayPlanCardProps {
  missions: DayMission[];
}

export const SevenDayPlanCard: React.FC<SevenDayPlanCardProps> = ({ missions }) => {
  // Track completed task keys: e.g. "day-1-0"
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
  const [expandedDay, setExpandedDay] = useState<number>(1);

  const toggleTask = (taskKey: string) => {
    setCompletedTasks((prev) => ({
      ...prev,
      [taskKey]: !prev[taskKey],
    }));
  };

  const totalTasks = missions.reduce((acc, m) => acc + m.tasks.length, 0);
  const completedCount = Object.values(completedTasks).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalTasks) * 100);

  return (
    <div className="w-full rounded-2xl bg-[#0F121C] border border-slate-800 p-4 space-y-4">
      {/* Card Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-tight">7-Day Launch Mission</h3>
            <span className="text-[11px] text-slate-400">Day-by-day executable sprint</span>
          </div>
        </div>

        <div className="text-right">
          <span className="text-[11px] font-mono text-emerald-400 font-bold">
            {completedCount}/{totalTasks} Done ({progressPercent}%)
          </span>
        </div>
      </div>

      {/* Progress track */}
      <div className="w-full h-1.5 bg-slate-800/80 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300 rounded-full"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Accordion / List of Days */}
      <div className="space-y-2 pt-1">
        {missions.map((mission) => {
          const isExpanded = expandedDay === mission.day;
          const dayTasksDone = mission.tasks.every(
            (_, idx) => completedTasks[`day-${mission.day}-${idx}`]
          );

          return (
            <div
              key={mission.day}
              className={`rounded-xl border transition-all overflow-hidden ${
                dayTasksDone
                  ? 'bg-emerald-950/20 border-emerald-800/40'
                  : isExpanded
                  ? 'bg-[#141824] border-slate-700/80'
                  : 'bg-[#11141E] border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {/* Day Header Button */}
              <button
                type="button"
                onClick={() => setExpandedDay(isExpanded ? 0 : mission.day)}
                className="w-full p-3 flex items-center justify-between text-left cursor-pointer gap-2"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                      dayTasksDone
                        ? 'bg-emerald-500 text-black'
                        : 'bg-slate-800 text-slate-300 border border-slate-700'
                    }`}
                  >
                    D{mission.day}
                  </span>
                  <div>
                    <span className="text-xs font-semibold text-white block">
                      {mission.title}
                    </span>
                    <span className="text-[11px] text-slate-400 line-clamp-1">
                      {mission.objective}
                    </span>
                  </div>
                </div>

                <div className="text-slate-400 p-1">
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </div>
              </button>

              {/* Day Expanded Tasks */}
              {isExpanded && (
                <div className="px-3.5 pb-3.5 pt-1 border-t border-slate-800/70 space-y-2">
                  <div className="text-[11px] font-medium text-emerald-400/90 flex items-center gap-1.5 py-1">
                    <Target className="w-3.5 h-3.5" />
                    <span>Objective: {mission.objective}</span>
                  </div>

                  <div className="space-y-1.5">
                    {mission.tasks.map((task, idx) => {
                      const key = `day-${mission.day}-${idx}`;
                      const isDone = !!completedTasks[key];

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => toggleTask(key)}
                          className={`w-full text-left p-2 rounded-lg border text-xs flex items-start gap-2.5 transition-colors cursor-pointer ${
                            isDone
                              ? 'bg-emerald-950/30 border-emerald-800/60 text-emerald-200 line-through opacity-80'
                              : 'bg-slate-900/60 border-slate-800/70 text-slate-300 hover:bg-slate-900'
                          }`}
                        >
                          <div className="mt-0.5 text-emerald-400 shrink-0">
                            {isDone ? (
                              <CheckSquare className="w-3.5 h-3.5" />
                            ) : (
                              <Square className="w-3.5 h-3.5 text-slate-500" />
                            )}
                          </div>
                          <span className="leading-snug">{task}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
