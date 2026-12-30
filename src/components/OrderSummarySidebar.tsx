import { Building2, CheckCircle2, Clock, Download, ExternalLink, FileText, Info, Mail, MapPin } from 'lucide-react';
import { PROCESSING_STAGES, STAGE_INDEX_MAP } from '../data/orderData';
import { OrderData, ProcessingStageId } from '../types/order';
import { formatRubles, pluralizePositions } from '../utils/format';

interface OrderSummarySidebarProps {
  order: OrderData;
  stageId: ProcessingStageId;
}

export function OrderSummarySidebar({ order, stageId }: OrderSummarySidebarProps) {
  const stage = PROCESSING_STAGES[STAGE_INDEX_MAP[stageId]];
  const pendingCount = order.totalCount - order.processedCount;
  const isPaid = order.paymentStatus === 'paid';

  return (
    <aside className="space-y-4">
      {/* Financial & Invoice Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {pendingCount > 0 ? 'Итого по оценённым позициям' : 'Итого по заявке'}
            </p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
              {order.processedCount === 0 ? 'Ожидает расчёта' : formatRubles(order.totalKopecks)}
            </p>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              Подобрано {order.processedCount} из {order.totalCount} позиций
            </p>
          </div>

          {/* Separate Payment Status */}
          <div className="text-right">
            <p className="text-[11px] font-medium text-slate-400">Статус оплаты</p>
            <span
              className={`mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                isPaid
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                  : 'bg-slate-100 text-slate-700 ring-1 ring-slate-200'
              }`}
            >
              {isPaid ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Clock className="h-3.5 w-3.5 text-slate-500" />
              )}
              {isPaid ? 'Оплачен' : 'Не оплачен'}
            </span>
          </div>
        </div>

        {/* Preliminary total explanation */}
        {pendingCount > 0 && order.processedCount > 0 && (
          <div className="mt-4 flex gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="font-medium">Сумма предварительная и может измениться</p>
              <p className="mt-0.5 text-amber-800/90">
                Ещё {pluralizePositions(pendingCount)} ожидает подбора поставщика — её стоимость
                добавится к текущему итогу после подтверждения цены.
              </p>
            </div>
          </div>
        )}

        {/* Invoice Section */}
        <div className="mt-5 border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <FileText className="h-4 w-4 text-slate-400" />
              Счёт № {order.invoice.number}
            </span>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-500">
              PDF
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{stage.invoiceHint}</p>

          {stage.invoiceAvailable ? (
            <div className="mt-3 flex flex-col gap-2">
              <a
                href={order.invoice.url}
                download={order.invoice.filename}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Download className="h-4 w-4" />
                Скачать счёт (PDF)
              </a>
              <a
                href={order.invoice.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                Открыть в новой вкладке
              </a>
            </div>
          ) : (
            <button
              type="button"
              disabled
              className="mt-3 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-400"
            >
              <Download className="h-4 w-4" />
              Счёт ещё формируется
            </button>
          )}

          {order.invoice.isTraining && (
            <p className="mt-2.5 text-center text-[11px] text-slate-400">{order.invoice.note}</p>
          )}
        </div>
      </div>

      {/* Payer Details Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-900">Реквизиты плательщика</h3>
          {order.payer.isFictional && (
            <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
              Учебные
            </span>
          )}
        </div>

        <dl className="mt-3.5 space-y-2.5 text-xs">
          <div className="flex items-start gap-2">
            <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
            <div>
              <dt className="sr-only">Организация</dt>
              <dd className="font-semibold text-slate-900">{order.payer.name}</dd>
              <dd className="mt-0.5 text-slate-500 tabular-nums">
                ИНН {order.payer.inn} · КПП {order.payer.kpp}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
            <div>
              <dt className="sr-only">Адрес</dt>
              <dd className="text-slate-600">{order.payer.address}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
            <div>
              <dt className="sr-only">Email</dt>
              <dd className="text-slate-600">{order.payer.email}</dd>
            </div>
          </div>
        </dl>

        {order.payer.isFictional && (
          <p className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] text-slate-400">
            {order.payer.note}
          </p>
        )}
      </div>
    </aside>
  );
}
