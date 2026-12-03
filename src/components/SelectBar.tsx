import type { ReactNode } from 'react';

type Props = {
  total: number; count: number; onToggleAll: () => void; onDelete: () => void; onCancel: () => void;
  info?: ReactNode; extra?: ReactNode;
};

export default function SelectBar({ total, count, onToggleAll, onDelete, onCancel, info, extra }: Props) {
  const all = total > 0 && count === total;
  return (
    <div className="glass sticky top-2 z-10 mt-3 rounded-2xl p-2.5">
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="text-[13px] font-bold" aria-live="polite">{count} dipilih</span>
        <button className="btn btn-ghost !min-h-[38px] !px-3" onClick={onCancel}>Selesai</button>
      </div>
      {info && <div className="mt-1 px-1 text-xs leading-snug text-mute" aria-live="polite">{info}</div>}
      <div className="mt-2 grid grid-cols-2 gap-2">
        <button className="btn btn-ghost" onClick={onToggleAll} disabled={total === 0}>{all ? 'Batal semua' : `Pilih semua (${total})`}</button>
        <button className="btn btn-danger" onClick={onDelete} disabled={count === 0}>Hapus{count ? ` (${count})` : ''}</button>
      </div>
      {extra && <div className="mt-2 grid grid-cols-2 gap-2">{extra}</div>}
    </div>
  );
}
