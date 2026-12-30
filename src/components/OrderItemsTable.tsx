import { ArrowRight, CheckCircle2, Clock, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { OrderItem } from '../types/order';
import { formatRubles } from '../utils/format';

type ItemFilter = 'all' | 'matched' | 'pending';

interface OrderItemsTableProps {
  items: OrderItem[];
  processedCount: number;
  totalCount: number;
}

export function OrderItemsTable({ items, processedCount, totalCount }: OrderItemsTableProps) {
  const [filter, setFilter] = useState<ItemFilter>('all');
  const [query, setQuery] = useState('');

  const pendingCount = totalCount - processedCount;

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== 'all' && item.status !== filter) return false;
      if (!normalized) return true;
      return (
        item.clientName.toLowerCase().includes(normalized) ||
        (item.supplierName?.toLowerCase().includes(normalized) ?? false) ||
        (item.supplierSku?.toLowerCase().includes(normalized) ?? false)
      );
    });
  }, [items, filter, query]);

  return (
    <section
      aria-label="Товарные позиции заявки"
      className="rounded-xl border border-slate-200 bg-white shadow-xs"
    >
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Товарные позиции</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Сопоставление исходных строк заявки с подобранными товарами поставщиков
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              id="items-search"
              name="items-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по товару или артикулу"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:w-60"
            />
          </div>

          <div className="inline-flex shrink-0 rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 font-medium transition-colors ${
                filter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Все ({totalCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('matched')}
              className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 font-medium transition-colors ${
                filter === 'matched'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Подобрано ({processedCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('pending')}
              className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 font-medium transition-colors ${
                filter === 'pending'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ожидает ({pendingCount})
            </button>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {filteredItems.length === 0 ? (
        <div className="p-8 text-center text-sm text-slate-500">
          По выбранному фильтру позиций не найдено.
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                  <th className="py-3 pr-2 pl-5 w-10">№</th>
                  <th className="px-3 py-3">Позиция в заявке → Товар поставщика</th>
                  <th className="px-3 py-3 text-right whitespace-nowrap">Кол-во</th>
                  <th className="px-3 py-3 text-right whitespace-nowrap">Цена</th>
                  <th className="px-3 py-3 text-right whitespace-nowrap">Сумма</th>
                  <th className="py-3 pr-5 pl-3 whitespace-nowrap">Срок отгрузки</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.map((item) => {
                  const isPending = item.status === 'pending';

                  return (
                    <tr
                      key={item.id}
                      className={`transition-colors ${
                        isPending
                          ? 'border-l-4 border-l-amber-400 bg-amber-50/35 hover:bg-amber-50/55'
                          : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <td className="py-3.5 pr-2 pl-5 align-top text-xs font-medium text-slate-400 tabular-nums">
                        {item.id}
                      </td>
                      <td className="px-3 py-3.5 align-top">
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-medium text-slate-900">{item.clientName}</p>
                          </div>

                          {isPending ? (
                            <div className="inline-flex items-center gap-1.5 rounded-md bg-amber-100/80 px-2 py-0.5 text-xs font-medium text-amber-900">
                              <Clock className="h-3.5 w-3.5 text-amber-700" />
                              Ожидает подбора поставщика
                            </div>
                          ) : (
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                              <span className="inline-flex items-center gap-1 text-slate-400">
                                <ArrowRight className="h-3 w-3" />
                                Предложение:
                              </span>
                              <span className="font-medium text-slate-700">{item.supplierName}</span>
                              {item.supplierSku && (
                                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-500">
                                  {item.supplierSku}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-3 py-3.5 text-right align-top whitespace-nowrap text-slate-700 tabular-nums">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="px-3 py-3.5 text-right align-top whitespace-nowrap tabular-nums">
                        {isPending || item.unitPriceKopecks === null ? (
                          <span className="text-xs font-medium text-amber-700">Уточняется</span>
                        ) : (
                          <span className="text-slate-700">{formatRubles(item.unitPriceKopecks)}</span>
                        )}
                      </td>
                      <td className="px-3 py-3.5 text-right align-top whitespace-nowrap tabular-nums">
                        {isPending || item.lineTotalKopecks === null ? (
                          <span className="text-xs text-slate-400">После подбора</span>
                        ) : (
                          <span className="font-semibold text-slate-900">
                            {formatRubles(item.lineTotalKopecks)}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 pr-5 pl-3 align-top text-xs">
                        {isPending || !item.shippingEta ? (
                          <span className="text-slate-400">После подтверждения</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-600">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            {item.shippingEta}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="divide-y divide-slate-200 md:hidden">
            {filteredItems.map((item) => {
              const isPending = item.status === 'pending';

              return (
                <article
                  key={item.id}
                  className={`p-4 ${
                    isPending ? 'border-l-4 border-l-amber-400 bg-amber-50/35' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
                      Позиция #{item.id}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        isPending
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {isPending ? (
                        <>
                          <Clock className="h-3 w-3" />
                          Ожидает подбора
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-3 w-3" />
                          Подобрано
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-sm font-semibold text-slate-900">{item.clientName}</h3>

                  {!isPending && item.supplierName && (
                    <div className="mt-2 rounded-lg bg-slate-50 p-2.5 text-xs text-slate-700">
                      <p className="text-[11px] font-medium text-slate-400">Предложение поставщика</p>
                      <p className="mt-0.5 font-medium text-slate-800">{item.supplierName}</p>
                      {item.supplierSku && (
                        <p className="mt-1 font-mono text-[11px] text-slate-500">
                          Арт.: {item.supplierSku}
                        </p>
                      )}
                    </div>
                  )}

                  <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <dt className="text-slate-400">Кол-во</dt>
                      <dd className="mt-0.5 font-medium text-slate-800 tabular-nums">
                        {item.quantity} {item.unit}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Цена</dt>
                      <dd className="mt-0.5 font-medium text-slate-800 tabular-nums">
                        {isPending || item.unitPriceKopecks === null ? (
                          <span className="text-amber-700">Уточняется</span>
                        ) : (
                          formatRubles(item.unitPriceKopecks)
                        )}
                      </dd>
                    </div>
                    <div className="text-right">
                      <dt className="text-slate-400">Сумма</dt>
                      <dd className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                        {isPending || item.lineTotalKopecks === null ? (
                          <span className="font-normal text-slate-400">—</span>
                        ) : (
                          formatRubles(item.lineTotalKopecks)
                        )}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-2.5 text-xs text-slate-500">
                    <span className="text-slate-400">Отгрузка: </span>
                    {isPending || !item.shippingEta
                      ? 'срок уточняется после подбора'
                      : item.shippingEta}
                  </p>
                </article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
