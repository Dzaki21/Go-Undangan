import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface OrderStepsSectionProps {
  onNavigateLogin: () => void;
}

const steps = [
  {
    title: 'Pilih template',
    description:
      'Bandingkan tema lewat fitur preview, lalu gunakan template yang paling cocok dengan acara Anda.',
    estimate: 'sekitar 5 menit',
  },
  {
    title: 'Lengkapi data undangan',
    description:
      'Isi nama mempelai, jadwal akad dan resepsi, lokasi, galeri, sampai rekening hadiah. Semua masih bisa diubah sebelum dipublikasikan.',
    estimate: 'sekitar 15 menit',
  },
  {
    title: 'Bayar dan unggah bukti',
    description:
      'Selesaikan pembayaran satu kali, lalu unggah foto struk transfer di halaman pembayaran undangan Anda.',
    estimate: 'sekitar 5 menit',
  },
  {
    title: 'Tunggu verifikasi admin',
    description:
      'Tim kami memeriksa bukti transfer Anda. Status pembayaran bisa dipantau kapan saja dari dashboard.',
    estimate: 'maksimal 1×24 jam',
  },
  {
    title: 'Publikasikan dan bagikan',
    description:
      'Klik deploy dan undangan langsung online di domain .vercel.app. Buat link personal per tamu untuk disebar lewat WhatsApp.',
    estimate: 'otomatis',
  },
];

export const OrderStepsSection: React.FC<OrderStepsSectionProps> = ({ onNavigateLogin }) => {
  return (
    <section
      id="cara-order"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 px-6 py-20 sm:py-24 scroll-mt-24 text-white"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-44 left-1/2 h-[34rem] w-[56rem] -translate-x-1/2 rounded-full bg-emerald-700/20 blur-3xl" />
        <div className="absolute -bottom-44 -right-28 h-[30rem] w-[30rem] rounded-full bg-gold-500/10 blur-3xl" />
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />
      </div>

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-12 lg:gap-16 items-start">
        {/* Intro */}
        <div className="lg:sticky lg:top-24">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-white">
            Tata cara order
          </h2>
          <p className="mt-4 max-w-md text-sm sm:text-base font-light leading-relaxed text-emerald-100/85">
            Dari memilih tema sampai undangan online, semuanya dikerjakan sendiri lewat dashboard.
            Rata-rata selesai dalam satu hari.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#katalog"
              className="px-6 py-3 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-emerald-950 text-sm font-semibold rounded-full shadow-lg shadow-black/25 transition-all cursor-pointer"
            >
              Pilih template
            </a>
            <button
              type="button"
              onClick={onNavigateLogin}
              className="text-sm text-emerald-200 hover:text-gold-300 transition-colors cursor-pointer"
            >
              Sudah punya akun? Masuk
            </button>
          </div>

          <div className="mt-10 flex items-start gap-3 border-t border-emerald-800/80 pt-6 max-w-md">
            <ShieldCheck className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed text-emerald-200/80">
              Pembayaran hanya satu kali per undangan dan diverifikasi manual oleh tim kami,
              maksimal 1×24 jam pada hari kerja.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="rounded-3xl border border-emerald-700/60 bg-emerald-900/55 p-6 sm:p-9 shadow-2xl backdrop-blur-md">
          <ol className="space-y-0">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="grid grid-cols-[2rem_1fr] sm:grid-cols-[2.75rem_1fr] gap-4 sm:gap-6"
              >
                <div className="flex flex-col items-center">
                  <span className="font-serif text-lg sm:text-xl leading-none text-gold-400 pt-0.5 tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mt-3 w-px flex-1 bg-gradient-to-b from-gold-400/60 to-emerald-700/40"
                    />
                  )}
                </div>

                <div className={index < steps.length - 1 ? 'pb-9' : 'pb-1'}>
                  <h3 className="text-base sm:text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-emerald-100/80">
                    {step.description}
                  </p>
                  <span className="mt-3 inline-flex items-center rounded-full border border-emerald-600/70 bg-emerald-950/70 px-2.5 py-0.5 text-[11px] font-medium text-gold-300">
                    {step.estimate}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
