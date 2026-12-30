import { AlertCircle, Check, Clock, PackageCheck, Truck } from 'lucide-react';
import { PROCESSING_STAGES, STAGE_INDEX_MAP } from '../data/orderData';
import { ProcessingStageId } from '../types/order';

interface OrderStatusStepperProps {
  currentStageId: ProcessingStageId;
}

export function OrderStatusStepper({ currentStageId }: OrderStatusStepperProps) {
  const currentIndex = STAGE_INDEX_MAP[currentStageId];
  const currentStage = PROCESSING_STAGES[currentIndex];

  return (
    <section
      aria-label="Этапы обработки заявки"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      {/* Stepper */}
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-5 sm:gap-2">
        {PROCESSING_STAGES.map((stage, idx) => {
          const isCompleted = idx < currentIndex;
          const isCurrent = idx === currentIndex;
          const isUpcoming = idx > currentIndex;

          return (
            <li key={stage.id} className="relative flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
              {/* Connector line on desktop */}
              {idx < PROCESSING_STAGES.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`hidden sm:block sm:absolute sm:top-3.5 sm:left-8 sm:right-2 sm:h-0.5 ${
                    isCompleted ? 'bg-emerald-500' : 'bg-slate-200'
                  }`}
                />
              )}

              <div className="relative z-10 flex items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : isCurrent
                        ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                        : 'border border-slate-300 bg-slate-50 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" strokeWidth={2.5} />
                  ) : isCurrent && stage.id === 'in_fulfillment' ? (
                    <Truck className="h-3.5 w-3.5" />
                  ) : isCurrent && stage.id === 'completed' ? (
                    <PackageCheck className="h-3.5 w-3.5" />
                  ) : (
                    idx + 1
                  )}
                </span>

                <span
                  className={`text-sm font-medium sm:hidden ${
                    isCurrent
                      ? 'text-slate-900'
                      : isCompleted
                        ? 'text-emerald-700'
                        : 'text-slate-400'
                  }`}
                >
                  {stage.shortLabel}
                </span>
              </div>

              <div className="hidden sm:block">
                <p
                  className={`text-xs font-semibold ${
                    isCurrent
                      ? 'text-blue-700'
                      : isCompleted
                        ? 'text-slate-800'
                        : 'text-slate-400'
                  }`}
                >
                  {stage.shortLabel}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {isCompleted ? 'Выполнено' : isCurrent ? 'Текущий этап' : 'Далее'}
                </p>
              </div>

              {isUpcoming && <span className="sr-only">Предстоящий этап</span>}
            </li>
          );
        })}
      </ol>

      {/* Current state explanation */}
      <div
        className={`mt-5 rounded-lg border p-4 ${
          currentStage.actionRequired
            ? 'border-blue-200 bg-blue-50/70'
            : 'border-slate-200 bg-slate-50/80'
        }`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-slate-900">{currentStage.title}</h2>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  currentStage.actionRequired
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200'
                }`}
              >
                {currentStage.actionRequired ? (
                  <AlertCircle className="h-3.5 w-3.5" />
                ) : (
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                )}
                {currentStage.actionLabel}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-700">{currentStage.description}</p>
            <p className="text-xs leading-relaxed text-slate-500">
              <span className="font-medium text-slate-700">Что дальше: </span>
              {currentStage.nextStep}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
