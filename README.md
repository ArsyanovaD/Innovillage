# Weather API - REST API Data Cuaca

Program REST API sederhana untuk mengambil data cuaca dari database SQLite atau Supabase.

## Fitur
- ✅ REST API dengan Express.js
- ✅ Database SQLite (lokal) atau Supabase (cloud)
- ✅ Data dummy cuaca untuk 10 kota di Indonesia
- ✅ CRUD operations (Create, Read, Update, Delete)

## Instalasi

1. Install dependencies:
```bash
npm install
```

### Pilihan 1: Menggunakan SQLite (Lokal)

2. Inisialisasi database dan insert data dummy:
```bash
npm run init-db
```

3. Jalankan server:
```bash
npm start
```

### Pilihan 2: Menggunakan Supabase (Cloud)

2. Setup Supabase (lihat bagian "Koneksi ke Database Supabase" di bawah)

3. Buat file `.env` berdasarkan `.env.example` dan isi credentials Supabase

4. Jalankan server Supabase:
```bash
npm run start:supabase
```

Untuk development dengan auto-reload:
```bash
npm run dev:supabase
```

## API Endpoints

### SQLite Version
- Base URL: `http://localhost:3000`
- Endpoints: GET, POST saja

### Supabase Version  
- Base URL: `http://localhost:3000`
- Endpoints: GET, POST, PUT, DELETE (Full CRUD)

### 1. Home
```
GET http://localhost:3000/
```

### 2. Mendapatkan Semua Data Cuaca
```
GET http://localhost:3000/api/weather
```

### 3. Mendapatkan Data Cuaca Berdasarkan ID
```
GET http://localhost:3000/api/weather/:id
```
Contoh: `http://localhost:3000/api/weather/1`

### 4. Mendapatkan Data Cuaca Berdasarkan Kota
```
GET http://localhost:3000/api/weather/city/:city
```
Contoh: `http://localhost:3000/api/weather/city/Jakarta`

### 5. Menambahkan Data Cuaca Baru
```
POST http://localhost:3000/api/weather
Content-Type: application/json

{
  "city": "Bali",
  "temperature": 33.5,
  "humidity": 70,
  "condition": "Cerah",
  "wind_speed": 12.0,
  "date": "2026-01-04"
}
```

### 6. Update Data Cuaca (Supabase Only)
```
PUT http://localhost:3000/api/weather/:id
Content-Type: application/json

{
  "temperature": 35.0,
  "condition": "Sangat Panas"
}
```

### 7. Hapus Data Cuaca (Supabase Only)
```
DELETE http://localhost:3000/api/weather/:id
```

## Struktur Data

```json
{
  "id": 1,
  "city": "Jakarta",
  "temperature": 32.5,
  "humidity": 75,
  "condition": "Cerah Berawan",
  "wind_speed": 12.5,
  "date": "2026-01-04",
  "created_at": "2026-01-04 10:00:00"
}
```

## Development

### SQLite (Lokal)
```bash
npm run dev
```

### Supabase (Cloud)
```bash
npm run dev:supabase
```

## Koneksi ke Database Supabase

### Langkah 1: Buat Project di Supabase

1. **Daftar/Login ke Supabase**
   - Kunjungi https://supabase.com/
   - Login atau buat akun baru (gratis)

2. **Buat Project Baru**
   - Klik "New Project"
   - Isi:
     - Project name: `weather-api` (atau nama lain)
     - Database password: buat password yang kuat
     - Region: pilih yang terdekat (Singapore untuk Indonesia)
   - Klik "Create new project"
   - Tunggu ~2 menit hingga project siap

### Langkah 2: Dapatkan Credentials

1. **Buka Project Settings**
   - Klik icon ⚙️ (Settings) di sidebar
   - Pilih "API"

2. **Copy Credentials**
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbGc...` (key yang panjang)

### Langkah 3: Setup di Project

1. **Buat file `.env`**
   ```bash
   cp .env.example .env
   ```

2. **Isi credentials di file `.env`**
   ```env
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_KEY=your-anon-key-here
   PORT=3000
   ```
   Ganti dengan credentials yang sudah di-copy

### Langkah 4: Buat Tabel di Supabase

1. **Buka SQL Editor**
   - Di dashboard Supabase, klik "SQL Editor" di sidebar
   - Klik "New query"

2. **Jalankan Script SQL**
   - Copy isi file `supabase-schema.sql`
   - Atau paste script ini:
   ```sql
   CREATE TABLE IF NOT EXISTS weather (
     id BIGSERIAL PRIMARY KEY,
     city TEXT NOT NULL,
     temperature REAL NOT NULL,
     humidity INTEGER NOT NULL,
     condition TEXT NOT NULL,
     wind_speed REAL NOT NULL,
     date TEXT NOT NULL,
     created_at TIMESTAMP DEFAULT NOW()
   );

   CREATE INDEX IF NOT EXISTS idx_weather_city ON weather(city);
   CREATE INDEX IF NOT EXISTS idx_weather_date ON weather(date);
   ```
   - Klik "Run" atau tekan Ctrl+Enter

3. **Verifikasi Tabel**
   - Klik "Table Editor" di sidebar
   - Pastikan tabel `weather` sudah muncul

### Langkah 5: Insert Data Dummy (Opsional)

1. **Jalankan script setup**
   ```bash
   npm run setup:supabase
   ```

2. **Verifikasi Data**
   - Buka "Table Editor" → "weather"
   - Pastikan ada 10 data kota

### Langkah 6: Jalankan Server

1. **Start server Supabase**
   ```bash
   npm run start:supabase
   ```

2. **Test di browser**
   - Buka http://localhost:3000/api/weather
   - Data cuaca akan muncul dari Supabase!

### File-file Penting

- `server-supabase.js` - Server dengan Supabase (Full CRUD)
- `setupSupabase.js` - Script insert data dummy ke Supabase
- `supabase-schema.sql` - SQL schema untuk tabel weather
- `.env.example` - Template untuk credentials
- `.env` - File credentials (JANGAN di-commit ke Git!)

### Troubleshooting

**Error: "Invalid API key"**
- Pastikan SUPABASE_URL dan SUPABASE_KEY benar di `.env`
- Restart server setelah edit `.env`

**Error: "relation does not exist"**
- Tabel belum dibuat, jalankan script SQL di langkah 4

**Error: "permission denied"**
- Aktifkan RLS (Row Level Security) di Supabase
- Atau disable RLS untuk development

## Testing API dengan Postman

### Setup Postman

1. **Download & Install Postman**
   - Download dari https://www.postman.com/downloads/
   - Install dan buka aplikasi

2. **Buat Collection Baru**
   - Klik "New" → "Collection"
   - Beri nama "Weather API"
   - Simpan

### Testing Endpoints

#### 1. GET - Semua Data Cuaca
```
Method: GET
URL: http://localhost:3000/api/weather
```
- Klik tab "Headers" (tidak perlu tambahan header)
- Klik "Send"
- Response akan muncul di bagian bawah

#### 2. GET - Data Cuaca by ID
```
Method: GET
URL: http://localhost:3000/api/weather/1
```
- Ganti angka `1` dengan ID yang diinginkan
- Klik "Send"

#### 3. GET - Data Cuaca by Kota
```
Method: GET
URL: http://localhost:3000/api/weather/city/Jakarta
```
- Ganti `Jakarta` dengan nama kota lain
- Klik "Send"

#### 4. POST - Tambah Data Cuaca Baru
```
Method: POST
URL: http://localhost:3000/api/weather
```

**Setup di Postman:**
1. Pilih method "POST"
2. Masukkan URL
3. Klik tab "Headers"
   - Add: `Content-Type` : `application/json`
4. Klik tab "Body"
5. Pilih "raw" dan format "JSON"
6. Masukkan JSON data:
   ```json
   {
     "city": "Bali",
     "temperature": 33.5,
     "humidity": 70,
     "condition": "Cerah",
     "wind_speed": 12.0,
     "date": "2026-01-04"
   }
   ```
7. Klik "Send"

### Tips Postman

- **Save Request**: Klik "Save" untuk menyimpan request ke collection
- **Environment Variables**: Buat environment untuk URL base (http://localhost:3000)
- **Tests**: Gunakan tab "Tests" untuk automation testing
- **Collections**: Organize endpoints dalam folder yang berbeda

### Contoh Response Sukses

**GET All Weather:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "id": 1,
      "city": "Jakarta",
      "temperature": 32.5,
      "humidity": 75,
      "condition": "Cerah Berawan",
      "wind_speed": 12.5,
      "date": "2026-01-04",
      "created_at": "2026-01-04 10:00:00"
    }
  ]
}
```

**POST Create Weather:**
```json
{
  "success": true,
  "message": "Data cuaca berhasil ditambahkan",
  "id": 11
}
```

## Teknologi yang Digunakan
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database lokal
- **Supabase** - Database cloud (PostgreSQL)
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables management

## Struktur Project

```
Projek_Innovillage/
├── server.js              # Server dengan SQLite
├── server-supabase.js     # Server dengan Supabase (Full CRUD)
├── initDatabase.js        # Setup database SQLite
├── setupSupabase.js       # Insert data dummy ke Supabase
├── supabase-schema.sql    # SQL schema untuk Supabase
├── .env.example           # Template credentials
├── .env                   # Credentials (jangan di-commit!)
├── package.json           # Dependencies & scripts
└── README.md              # Dokumentasi
```

## NPM Scripts

```bash
# SQLite (Lokal)
npm start              # Jalankan server SQLite
npm run dev            # Development mode (auto-reload)
npm run init-db        # Setup database & insert dummy data

# Supabase (Cloud)
npm run start:supabase # Jalankan server Supabase
npm run dev:supabase   # Development mode Supabase
npm run setup:supabase # Insert data dummy ke Supabase
```
