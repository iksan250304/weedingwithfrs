-- Jalankan di Supabase > SQL Editor (khusus jika tabel wedding_guests sudah ada).
-- Semua tamu lama otomatis menjadi 'digital'; ubah per orang atau massal di aplikasi.
alter table public.wedding_guests
  add column if not exists invite text not null default 'digital' check (invite in ('fisik','digital'));
