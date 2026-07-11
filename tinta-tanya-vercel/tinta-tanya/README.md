# Tinta Tanya — Sahabat Belajar AI

Chatbot tutor AI untuk siswa SD/SMP/SMA. Frontend (`index.html`) + backend
(`api/chat.js`) dalam satu project, siap deploy ke Vercel.

Backend menggunakan **Google Gemini API** (gratis, tanpa kartu kredit) supaya
API key tidak pernah terlihat di browser — aman untuk dideploy publik.

---

## 1. Ambil API key Gemini (gratis)

1. Buka https://aistudio.google.com/apikey
2. Login pakai akun Google
3. Klik **Create API key** → pilih project (atau buat baru) → copy key-nya

## 2. Deploy ke Vercel

### Cara termudah — lewat website Vercel (tanpa terminal)

1. Upload folder project ini ke GitHub (buat repo baru, upload semua file di
   folder `tinta-tanya`)
2. Buka https://vercel.com → login (bisa pakai akun GitHub)
3. Klik **Add New → Project** → pilih repo yang baru dibuat
4. Sebelum klik Deploy, buka bagian **Environment Variables**, tambahkan:
   - Name: `GEMINI_API_KEY`
   - Value: (paste API key dari langkah 1)
5. Klik **Deploy**, tunggu ± 1 menit
6. Selesai! Vercel akan kasih URL publik, misalnya `tinta-tanya.vercel.app`

### Cara lewat terminal (Vercel CLI)

```bash
npm i -g vercel
cd tinta-tanya
vercel login
vercel                     # deploy percobaan (preview)
vercel env add GEMINI_API_KEY   # paste API key kamu saat diminta
vercel --prod               # deploy ke production
```

## 3. Struktur project

```
tinta-tanya/
├── index.html       # Frontend (UI notebook + chat)
├── api/
│   └── chat.js       # Backend serverless: proxy aman ke Gemini API
├── package.json
├── vercel.json
└── .env.example
```

Frontend memanggil `/api/chat` (bukan Gemini langsung), lalu `api/chat.js`
yang jalan di server Vercel meneruskan request ke Gemini menggunakan
`GEMINI_API_KEY` dari environment variable — jadi key tidak pernah terkirim
ke browser pengguna.

## 4. Coba lokal (opsional)

```bash
npm i -g vercel
cd tinta-tanya
vercel dev
```
Buka `http://localhost:3000`. Vercel CLI akan otomatis baca `.env` jika ada
(copy `.env.example` jadi `.env` lalu isi API key kamu).

## 5. Untuk laporan UAS

- **Latar Belakang**: kebutuhan siswa SD/SMP/SMA akan bantuan belajar
  personal yang tersedia kapan saja.
- **Metode Pengembangan**: frontend HTML/CSS/JS statis + backend serverless
  Node.js (Vercel Functions), terintegrasi dengan Google Gemini API sebagai
  layanan Artificial Intelligence.
- **Petunjuk Instalasi**: ikuti langkah 1–2 di atas.
