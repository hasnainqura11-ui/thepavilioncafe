import React from 'react';
import { Bell, BellRing, Check, ChefHat, Clock, PackageCheck, Truck } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import { CafeOrder, Language, OrderStage } from '../types/cafe';

interface OrderTrackingSectionProps {
  lang: Language;
  orders: CafeOrder[];
  onAdvanceOrderStage: (orderId: string) => void;
  onBrowseMenu: () => void;
  pushPermission: NotificationPermission;
  onRequestPush: () => void;
}

const STAGE_ORDER: OrderStage[] = [
  'placed',
  'preparing',
  'quality_check',
  'out_for_delivery',
  'delivered',
];

export const OrderTrackingSection: React.FC<OrderTrackingSectionProps> = ({
  lang,
  orders,
  onAdvanceOrderStage,
  onBrowseMenu,
  pushPermission,
  onRequestPush,
}) => {
  const copy = UI_COPY[lang].trackingPage;

  const getStageIcon = (stage: OrderStage) => {
    switch (stage) {
      case 'placed':
        return Check;
      case 'preparing':
        return ChefHat;
      case 'quality_check':
        return PackageCheck;
      case 'out_for_delivery':
        return Truck;
      case 'delivered':
        return Check;
    }
  };

  return (
    <section className="bg-[#EAD4B2] py-12 sm:py-16 min-h-[65vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#3A1B0D]">
              {copy.title}
            </h1>
            <p className="text-sm text-[#593A23] mt-1.5">{copy.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onRequestPush}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              pushPermission === 'granted'
                ? 'bg-[#6D7D3B] text-white'
                : 'bg-[#F4E4C8] border border-[#8E481F]/40 text-[#3A1B0D] hover:bg-white'
            }`}
          >
            {pushPermission === 'granted' ? (
              <BellRing className="w-4 h-4" />
            ) : (
              <Bell className="w-4 h-4" />
            )}
            <span>
              {pushPermission === 'granted' ? copy.pushEnabled : copy.enablePush}
            </span>
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl bg-[#F4E4C8] border border-[#C9A472]/50 p-10 text-center space-y-4">
            <p className="text-sm text-[#593A23]">{copy.noOrders}</p>
            <button
              type="button"
              onClick={onBrowseMenu}
              className="px-5 py-2.5 rounded-lg bg-[#592B15] text-[#FBF3E6] text-xs font-semibold hover:bg-[#3A1B0D]"
            >
              {copy.placeOrderCta}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const currentIdx = STAGE_ORDER.indexOf(order.stage);
              const isComplete = order.stage === 'delivered';

              return (
                <article
                  key={order.id}
                  className="rounded-2xl bg-[#F4E4C8] border border-[#C9A472]/60 p-6 space-y-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C9A472]/40 pb-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#6B4A31] tabular-nums">
                        <span className="font-bold text-[#3A1B0D]">{order.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>{new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        <span aria-hidden="true">·</span>
                        <span className="uppercase">{order.paymentMethod}</span>
                      </div>
                      <p className="text-sm font-semibold text-[#2A1810] mt-1">
                        {order.customerName} · {order.deliveryAddress}
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-end">
                        <p className="text-xs text-[#6B4A31] flex items-center gap-1 justify-end">
                          <Clock className="w-3.5 h-3.5" />
                          <span className="tabular-nums">
                            {isComplete ? 'Delivered' : `~${order.estimatedMinutes} min`}
                          </span>
                        </p>
                        <p className="text-base font-bold text-[#3A1B0D] tabular-nums">
                          PKR {order.totalPkr.toLocaleString()}
                        </p>
                      </div>

                      {!isComplete && (
                        <button
                          type="button"
                          onClick={() => onAdvanceOrderStage(order.id)}
                          className="px-3.5 py-2 rounded-lg bg-[#8E481F] hover:bg-[#592B15] text-[#FBF3E6] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                        >
                          {copy.advanceStage}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 5-Stage Progress Bar */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {STAGE_ORDER.map((stageKey, idx) => {
                      const Icon = getStageIcon(stageKey);
                      const reached = idx <= currentIdx;
                      const isCurrent = idx === currentIdx;
                      return (
                        <div
                          key={stageKey}
                          className={`rounded-xl p-3 border transition-colors ${
                            isCurrent
                              ? 'bg-[#592B15] text-[#FBF3E6] border-[#592B15]'
                              : reached
                              ? 'bg-[#6D7D3B]/15 text-[#2A1810] border-[#6D7D3B]/40'
                              : 'bg-[#EAD4B2]/60 text-[#7A593E] border-[#C9A472]/40'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <Icon className="w-4 h-4 shrink-0" />
                            <span className="text-[11px] font-bold tabular-nums">
                              0{idx + 1}
                            </span>
                          </div>
                          <p className="text-xs font-semibold leading-snug">
                            {copy.stages[stageKey]}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Order Items Summary */}
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-[#593A23] pt-1">
                    {order.items.map((it) => (
                      <span key={it.id} className="tabular-nums">
                        {it.quantity}× {lang === 'ur' ? it.nameUr : it.nameEn}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
