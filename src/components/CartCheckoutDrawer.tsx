import React, { useState } from 'react';
import {
  CreditCard,
  Lock,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { UI_COPY } from '../data/translations';
import {
  CafeOrder,
  CartItem,
  Language,
  PaymentMethod,
  UserProfile,
} from '../types/cafe';

interface CartCheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  profile: UserProfile;
  onPlaceOrder: (payload: {
    deliveryType: CafeOrder['deliveryType'];
    paymentMethod: PaymentMethod;
    paymentLast4?: string;
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
  }) => CafeOrder;
}

export const CartCheckoutDrawer: React.FC<CartCheckoutDrawerProps> = ({
  isOpen,
  onClose,
  lang,
  items,
  onUpdateQty,
  onRemoveItem,
  profile,
  onPlaceOrder,
}) => {
  const copy = UI_COPY[lang].cart;
  const [deliveryType, setDeliveryType] = useState<CafeOrder['deliveryType']>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [customerName, setCustomerName] = useState(profile.fullName || '');
  const [customerPhone, setCustomerPhone] = useState(profile.phone || '');
  const [deliveryAddress, setDeliveryAddress] = useState(profile.address || '');
  const [walletNumber, setWalletNumber] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, ci) => sum + ci.item.pricePkr * ci.quantity, 0);
  const deliveryFee = deliveryType === 'delivery' && subtotal > 0 ? 150 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!customerName.trim() || customerPhone.trim().length < 7) {
      setErrorMsg(
        lang === 'ur'
          ? 'نام اور موبائل نمبر لازمی ہیں۔'
          : 'Customer name and phone number are required.'
      );
      return;
    }
    if (deliveryType === 'delivery' && !deliveryAddress.trim()) {
      setErrorMsg(
        lang === 'ur'
          ? 'ڈیلیوری کے لیے گوجرانوالہ کا پتہ درج کریں۔'
          : 'Please enter a delivery address in Gujranwala.'
      );
      return;
    }

    let last4: string | undefined;
    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 12 || !cardExpiry.trim() || cardCvv.trim().length < 3) {
        setErrorMsg(
          lang === 'ur'
            ? 'کارڈ کی درست تفصیلات درج کریں۔'
            : 'Please enter valid card number, expiry, and CVV.'
        );
        return;
      }
      last4 = digits.slice(-4);
    } else if (
      (paymentMethod === 'jazzcash' || paymentMethod === 'easypaisa') &&
      walletNumber.trim().length < 10
    ) {
      setErrorMsg(
        lang === 'ur'
          ? 'والٹ موبائل نمبر درج کریں۔'
          : 'Please enter your 11-digit mobile wallet account number.'
      );
      return;
    }

    setErrorMsg('');
    onPlaceOrder({
      deliveryType,
      paymentMethod,
      paymentLast4: last4,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deliveryAddress:
        deliveryType === 'delivery'
          ? deliveryAddress.trim()
          : 'CBG Sports Complex, Phase II Cantt, Gujranwala',
    });
    setCardCvv('');
  };

  const whatsappCheckoutUrl = () => {
    const lines = items.map(
      (ci) => `• ${ci.quantity}x ${ci.item.name.en} (PKR ${ci.item.pricePkr * ci.quantity})`
    );
    const text = `Assalam-o-Alaikum The Pavilion Cafe!\nNew Order (${deliveryType.toUpperCase()}):\n${lines.join(
      '\n'
    )}\nTotal: PKR ${total.toLocaleString()}\nName: ${customerName || 'Guest'}\nPhone: ${
      customerPhone || 'N/A'
    }\nAddress: ${deliveryAddress || 'Dine-in / Takeaway'}`;
    return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]">
      <div className="w-full max-w-md bg-[#F4E4C8] text-[#2A1810] h-full flex flex-col shadow-2xl overflow-hidden">
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-[#8E481F] text-[#FBF3E6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            <h2 className="text-base font-bold">{copy.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag drawer"
            className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 mx-auto text-[#8E481F]/50" />
              <p className="text-sm text-[#593A23]">{copy.empty}</p>
            </div>
          ) : (
            <>
              {/* Bag Items */}
              <div className="space-y-3">
                {items.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-[#FBF3E6] border border-[#C9A472]/50 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#2A1810] truncate">
                        {lang === 'ur' ? item.name.ur : item.name.en}
                      </p>
                      <p className="text-xs text-[#6B4A31] tabular-nums">
                        PKR {(item.pricePkr * quantity).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 rounded-md bg-[#EAD4B2] text-[#3A1B0D] flex items-center justify-center hover:bg-[#DCC097]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold tabular-nums w-5 text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 rounded-md bg-[#EAD4B2] text-[#3A1B0D] flex items-center justify-center hover:bg-[#DCC097]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label="Remove item"
                        className="w-7 h-7 rounded-md text-[#8B2E1E] hover:bg-[#8B2E1E]/10 flex items-center justify-center"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Checkout Form */}
              <form id="pavilion-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                {errorMsg && (
                  <p className="text-xs font-medium text-[#7B1E14] bg-[#8B2E1E]/10 p-2.5 rounded-lg">
                    {errorMsg}
                  </p>
                )}

                {/* Order Type */}
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'delivery', label: copy.delivery },
                      { id: 'dine-in', label: copy.dineIn },
                      { id: 'takeaway', label: copy.takeaway },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDeliveryType(opt.id)}
                      className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors ${
                        deliveryType === opt.id
                          ? 'bg-[#592B15] text-[#FBF3E6] border-[#592B15]'
                          : 'bg-[#FBF3E6] text-[#3A1B0D] border-[#C9A472]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={lang === 'ur' ? 'آپ کا نام' : 'Full Name'}
                    className="rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-xs"
                  />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+92 3XX XXXXXXX"
                    className="rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-xs tabular-nums"
                  />
                </div>

                {deliveryType === 'delivery' && (
                  <input
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder={
                      lang === 'ur'
                        ? 'گوجرانوالہ ڈیلیوری پتہ'
                        : 'Delivery address (Cantt, DOHS, Satellite Town...)'
                    }
                    className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-xs"
                  />
                )}

                {/* Secure Payment Gateway */}
                <div className="space-y-2.5 pt-2 border-t border-[#C9A472]/40">
                  <div className="flex items-center justify-between text-xs font-bold text-[#3A1B0D]">
                    <span className="flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#6D7D3B]" />
                      {copy.paymentMethod}
                    </span>
                    <CreditCard className="w-4 h-4 text-[#7A3E1D]" />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'cod', label: copy.cod },
                        { id: 'jazzcash', label: copy.jazzcash },
                        { id: 'easypaisa', label: copy.easypaisa },
                        { id: 'card', label: copy.card },
                      ] as const
                    ).map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-colors ${
                          paymentMethod === pm.id
                            ? 'bg-[#8E481F] text-[#FBF3E6] border-[#8E481F]'
                            : 'bg-[#FBF3E6] text-[#3A1B0D] border-[#C9A472]'
                        }`}
                      >
                        {pm.label}
                      </button>
                    ))}
                  </div>

                  {(paymentMethod === 'jazzcash' || paymentMethod === 'easypaisa') && (
                    <input
                      type="tel"
                      value={walletNumber}
                      onChange={(e) => setWalletNumber(e.target.value)}
                      placeholder="03XX XXXXXXX Wallet Account"
                      className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-xs tabular-nums"
                    />
                  )}

                  {paymentMethod === 'card' && (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4242 •••• •••• 4242"
                        className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-xs tabular-nums"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-xs tabular-nums"
                        />
                        <input
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="CVV"
                          className="rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-xs tabular-nums"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </form>
            </>
          )}
        </div>

        {/* Sticky Footer Totals & CTAs */}
        {items.length > 0 && (
          <div className="p-5 bg-[#EAD4B2] border-t border-[#C9A472]/60 space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#593A23]">
                <span>{copy.subtotal}</span>
                <span className="tabular-nums font-semibold">
                  PKR {subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-[#593A23]">
                <span>{copy.deliveryFee}</span>
                <span className="tabular-nums font-semibold">
                  PKR {deliveryFee.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#3A1B0D] pt-1 border-t border-[#C9A472]/40">
                <span>{copy.total}</span>
                <span className="tabular-nums">PKR {total.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="submit"
              form="pavilion-checkout-form"
              className="w-full py-2.5 rounded-lg bg-[#592B15] hover:bg-[#3A1B0D] text-[#FBF3E6] text-sm font-semibold transition-colors"
            >
              {copy.placeOrder}
            </button>

            <a
              href={whatsappCheckoutUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg border border-[#7A3E1D]/50 bg-[#FBF3E6] hover:bg-white text-[#3A1B0D] text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#592B15]" />
              <span>{copy.orderViaWhatsapp}</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
