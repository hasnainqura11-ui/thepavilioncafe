import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Printer, QrCode, X } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { Language } from '../types/cafe';
import { playMenuClick, playSuccessBell } from '../utils/soundEffects';
import { TransparentLogo } from './TransparentLogo';

interface PrintableQrModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

type QrPreset = 'full-menu' | 'daily-menu' | 'table-qr' | 'whatsapp';

const TABLE_OPTIONS = [
  'Table 01',
  'Table 02',
  'Table 03',
  'Table 04',
  'Table 05',
  'Table 06',
  'Outdoor Patio 01',
  'Outdoor Patio 02',
  'Family Lounge 01',
  'Family Lounge 02',
];

export const PrintableQrModal: React.FC<PrintableQrModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [preset, setPreset] = useState<QrPreset>('full-menu');
  const [selectedTable, setSelectedTable] = useState('Table 01');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://thepavilioncafe.vercel.app';

  const targetUrl = (() => {
    switch (preset) {
      case 'full-menu':
        return `${origin}/?view=menu`;
      case 'daily-menu':
        return `${origin}/?view=menu&daily=1`;
      case 'table-qr':
        return `${origin}/?view=menu&table=${encodeURIComponent(selectedTable)}`;
      case 'whatsapp':
        return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
          'Assalam-o-Alaikum The Pavilion Cafe! Please share today’s menu.'
        )}`;
    }
  })();

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    QRCode.toDataURL(targetUrl, {
      width: 480,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#3A1B0D',
        light: '#FBF3E6',
      },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [isOpen, targetUrl]);

  if (!isOpen) return null;

  const presetLabel =
    preset === 'full-menu'
      ? lang === 'ur'
        ? 'مکمل ڈیجیٹل مینیو'
        : 'Full Digital Menu'
      : preset === 'daily-menu'
      ? lang === 'ur'
        ? 'آج کا خاص مینیو'
        : "Today's Daily Menu"
      : preset === 'table-qr'
      ? `${selectedTable} · ${lang === 'ur' ? 'فوری آرڈر' : 'Table Menu'}`
      : lang === 'ur'
      ? 'واٹس ایپ ڈائریکٹ مینیو'
      : 'WhatsApp Menu & Order';

  const handlePrint = () => {
    playSuccessBell();
    window.print();
  };

  const handleDownloadPoster = async () => {
    playSuccessBell();
    if (!qrDataUrl) return;

    // Compose a crisp 800x1040 printable table tent card PNG
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 1040;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background parchment
    ctx.fillStyle = '#EAD4B2';
    ctx.fillRect(0, 0, 800, 1040);

    // Inner luxury card frame
    ctx.fillStyle = '#FBF3E6';
    ctx.strokeStyle = '#592B15';
    ctx.lineWidth = 6;
    ctx.fillRect(48, 48, 704, 944);
    ctx.strokeRect(48, 48, 704, 944);

    // Top espresso header bar
    ctx.fillStyle = '#8E481F';
    ctx.fillRect(48, 48, 704, 130);

    ctx.fillStyle = '#FBF3E6';
    ctx.textAlign = 'center';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText('The Pavilion Cafe', 400, 114);
    ctx.font = '500 18px sans-serif';
    ctx.fillStyle = '#F3E2C5';
    ctx.fillText('CBG Sports Complex · Phase II Cantt, Gujranwala', 400, 152);

    // Preset title
    ctx.fillStyle = '#3A1B0D';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText(presetLabel, 400, 245);

    ctx.fillStyle = '#6B4A31';
    ctx.font = '500 20px sans-serif';
    ctx.fillText('Scan with your phone camera to view prices & order', 400, 284);

    // Draw QR image
    const qrImg = new Image();
    qrImg.src = qrDataUrl;
    await new Promise<void>((resolve) => {
      qrImg.onload = () => resolve();
      qrImg.onerror = () => resolve();
    });
    ctx.drawImage(qrImg, 175, 325, 450, 450);

    // Footer info
    ctx.fillStyle = '#3A1B0D';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('Open Daily: 4:30 PM – 1:00 AM', 400, 845);
    ctx.fillStyle = '#592B15';
    ctx.font = '600 20px sans-serif';
    ctx.fillText(`WhatsApp: ${CAFE_INFO.whatsappDisplay}  ·  Phone: ${CAFE_INFO.phoneDisplay}`, 400, 888);
    ctx.fillStyle = '#7A593E';
    ctx.font = '500 16px sans-serif';
    ctx.fillText(targetUrl, 400, 945);

    const pngUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = pngUrl;
    a.download = `pavilion-cafe-${preset}-${selectedTable.toLowerCase().replace(/\s+/g, '-')}.png`;
    a.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4 overflow-y-auto">
      <div className="w-full max-w-3xl rounded-2xl bg-[#F4E4C8] text-[#2A1810] shadow-2xl border border-[#C9A472] overflow-hidden my-auto">
        {/* Modal Top Bar */}
        <div className="px-6 py-4 bg-[#8E481F] text-[#FBF3E6] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <QrCode className="w-5 h-5" />
            <h2 className="text-base font-bold">
              {lang === 'ur'
                ? 'پرنٹ ایبل مینیو QR کوڈ اسٹوڈیو'
                : 'Printable Menu QR Code Studio'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              playMenuClick();
              onClose();
            }}
            aria-label="Close QR code studio"
            className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Left Controls */}
          <div className="md:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-bold text-[#4A2210] mb-2">
                {lang === 'ur' ? 'QR کوڈ کی قسم منتخب کریں' : 'Select QR Destination'}
              </p>
              <div className="space-y-2">
                {(
                  [
                    {
                      id: 'full-menu',
                      en: 'Full Cafe Menu',
                      ur: 'مکمل کیفے مینیو',
                    },
                    {
                      id: 'daily-menu',
                      en: "Today's Daily Specials",
                      ur: 'آج کا خاص مینیو',
                    },
                    {
                      id: 'table-qr',
                      en: 'Table Tent Sticker QR',
                      ur: 'ٹیبل اسٹیکر QR',
                    },
                    {
                      id: 'whatsapp',
                      en: 'Direct WhatsApp Order QR',
                      ur: 'واٹس ایپ ڈائریکٹ آرڈر QR',
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      playMenuClick();
                      setPreset(item.id);
                    }}
                    className={`w-full text-start px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                      preset === item.id
                        ? 'bg-[#592B15] text-[#FBF3E6] border-[#592B15]'
                        : 'bg-[#FBF3E6] text-[#3A1B0D] border-[#C9A472] hover:bg-[#EAD4B2]'
                    }`}
                  >
                    {lang === 'ur' ? item.ur : item.en}
                  </button>
                ))}
              </div>
            </div>

            {preset === 'table-qr' && (
              <div>
                <label className="block text-xs font-bold text-[#4A2210] mb-1.5">
                  {lang === 'ur' ? 'ٹیبل یا سیٹنگ نمبر' : 'Assign Table / Patio Label'}
                </label>
                <select
                  value={selectedTable}
                  onChange={(e) => {
                    playMenuClick();
                    setSelectedTable(e.target.value);
                  }}
                  className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-xs font-semibold text-[#2A1810]"
                >
                  {TABLE_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="pt-2 space-y-2.5">
              <button
                type="button"
                onClick={handlePrint}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#592B15] hover:bg-[#3A1B0D] text-[#FBF3E6] text-xs font-semibold transition-colors"
              >
                <Printer className="w-4 h-4" />
                <span>
                  {lang === 'ur' ? 'ٹیبل کارڈ پرنٹ کریں' : 'Print Table Card'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPoster}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#7A3E1D]/50 bg-[#FBF3E6] hover:bg-white text-[#3A1B0D] text-xs font-semibold transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>
                  {lang === 'ur' ? 'PNG کارڈ ڈاؤن لوڈ کریں' : 'Download Printable PNG'}
                </span>
              </button>
            </div>
          </div>

          {/* Right Printable Card Preview */}
          <div className="md:col-span-7 flex justify-center">
            <div
              id="printable-qr-card"
              className="w-full max-w-sm rounded-2xl bg-[#FBF3E6] border-2 border-[#592B15] overflow-hidden shadow-md text-center"
            >
              <div className="bg-[#8E481F] text-[#FBF3E6] px-4 py-3.5 flex flex-col items-center">
                <TransparentLogo variant="light" className="h-12 w-auto mb-1" />
                <p className="font-display text-xl font-bold leading-none">
                  {CAFE_INFO.name}
                </p>
                <p className="text-[11px] text-[#F3E2C5] mt-1">
                  Phase II Cantt, Gujranwala
                </p>
              </div>

              <div className="p-5 space-y-3">
                <div>
                  <p className="text-sm font-bold text-[#3A1B0D]">{presetLabel}</p>
                  <p className="text-[11px] text-[#6B4A31] mt-0.5">
                    {lang === 'ur'
                      ? 'ڈیجیٹل مینیو دیکھنے اور آرڈر کرنے کے لیے اسکین کریں'
                      : 'Scan to view menu, prices & place an order'}
                  </p>
                </div>

                <div className="inline-flex p-3 rounded-xl bg-white border border-[#C9A472]/50 shadow-inner">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`QR Code for ${presetLabel}`}
                      className="w-48 h-48 object-contain"
                    />
                  ) : (
                    <div className="w-48 h-48 flex items-center justify-center text-xs text-[#6B4A31]">
                      Generating QR...
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-[#C9A472]/40 text-[11px] text-[#593A23] space-y-0.5 tabular-nums">
                  <p className="font-semibold text-[#3A1B0D]">
                    {lang === 'ur' ? CAFE_INFO.timingUr : CAFE_INFO.timingEn}
                  </p>
                  <p>
                    WhatsApp: {CAFE_INFO.whatsappDisplay} · {CAFE_INFO.phoneDisplay}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
