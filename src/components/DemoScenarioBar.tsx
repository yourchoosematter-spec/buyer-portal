import { RotateCcw } from 'lucide-react';
import { DEMO_SCENARIOS } from '../data/orderData';
import { ProcessingStageId } from '../types/order';

interface DemoScenarioBarProps {
  activeStage: ProcessingStageId;
  onSelectStage: (stage: ProcessingStageId) => void;
}

export function DemoScenarioBar({ activeStage, onSelectStage }: DemoScenarioBarProps) {
  return (
    <div className="border-b border-slate-200 bg-slate-900 text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-2.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-2 text-xs shrink-0">
          <span className="inline-flex items-center rounded bg-slate-800 px-2 py-0.5 font-medium text-slate-300 ring-1 ring-slate-700 whitespace-nowrap">
            Демо-переключатель состояний
          </span>
          <span className="hidden text-slate-400 2xl:inline">
            Показывает, как интерфейс меняется на разных этапах обработки заявки
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {DEMO_SCENARIOS.map((scenario) => {
            const isActive = scenario.id === activeStage;
            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => onSelectStage(scenario.id)}
                className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {scenario.tabLabel}
                {scenario.isDefaultTrainingData && (
                  <span
                    className={`ml-1.5 rounded px-1 py-0.5 text-[10px] ${
                      isActive ? 'bg-blue-500/70 text-white' : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    ТЗ
                  </span>
                )}
              </button>
            );
          })}

          {activeStage !== 'matching' && (
            <button
              type="button"
              onClick={() => onSelectStage('matching')}
              title="Вернуться к исходным учебным данным (9 из 10)"
              className="ml-1 inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200"
            >
              <RotateCcw className="h-3 w-3" />
              Сброс
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
