import { Package } from 'lucide-react';
import { useState } from 'react';
import { DemoScenarioBar } from './components/DemoScenarioBar';
import { OrderItemsTable } from './components/OrderItemsTable';
import { OrderStatusStepper } from './components/OrderStatusStepper';
import { OrderSummarySidebar } from './components/OrderSummarySidebar';
import { DEMO_SCENARIOS } from './data/orderData';
import { ProcessingStageId } from './types/order';

export function App() {
  const [activeStage, setActiveStage] = useState<ProcessingStageId>('matching');

  const currentScenario =
    DEMO_SCENARIOS.find((scenario) => scenario.id === activeStage) ?? DEMO_SCENARIOS[1];
  const { order } = currentScenario;

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900">
      <DemoScenarioBar activeStage={activeStage} onSelectStage={setActiveStage} />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  Заявка №{order.number}
                </h1>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                  Кабинет покупателя
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                Покупатель: <span className="font-medium text-slate-700">{order.payer.name}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span>
              Позиций в заявке: <strong className="text-slate-800">{order.totalCount}</strong>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              •
            </span>
            <span>
              Подобрано:{' '}
              <strong className="text-slate-800">
                {order.processedCount} из {order.totalCount}
              </strong>
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <OrderStatusStepper currentStageId={activeStage} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <OrderItemsTable
              items={order.items}
              processedCount={order.processedCount}
              totalCount={order.totalCount}
            />
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-6">
            <OrderSummarySidebar order={order} stageId={activeStage} />
          </div>
        </div>
      </main>

      <footer className="mx-auto max-w-7xl px-4 py-6 text-center text-xs text-slate-400 sm:px-6 lg:px-8">
        Прототип кабинета покупателя · Все реквизиты и PDF-счёт являются учебными и не предназначены
        для реальных платежей.
      </footer>
    </div>
  );
}

export default App;
