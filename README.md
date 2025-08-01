# Kos Hunter 🏠

Sistem manajemen kos berbasis Node.js + Express + Sequelize + MySQL, dilengkapi autentikasi (session + JWT), CRUD kos/kamar, dan upload foto menggunakan Multer.

---

## 📌 Fitur
✅ Register & Login dengan Session dan JWT  
✅ CRUD Kos (dengan thumbnail + banyak foto)  
✅ CRUD Kamar (bisa punya banyak foto)  
✅ Relasi **Kos → Kamar → Foto**  
✅ Middleware Upload File (Multer)  
✅ API untuk Booking, Komentar, dan Transaksi (siap dikembangkan)  

---

## 📂 Struktur Folder
```
kos_hunter/
│-- config/          # Konfigurasi database
│-- controllers/     # Logic untuk setiap route
│-- middlewares/     # Middleware (upload, auth, dll.)
│-- models/          # Sequelize Models (User, Kos, Kamar, dll.)
│-- routes/          # Routing API
│-- uploads/         # Folder penyimpanan foto
│-- server.js        # Entry point server
│-- package.json
│-- README.md
```

---

## ⚙️ Instalasi

### 1️⃣ Clone Repository
```bash
git clone <repo-url>
cd kos_hunter
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Konfigurasi Environment
Buat file `.env` di root project:

```env
PORT=5000
DB_HOST=127.0.0.1
DB_USER=root
DB_PASS=
DB_NAME=kos_hunter
JWT_SECRET=your_secret_key
SESSION_SECRET=your_session_key
```

### 4️⃣ Jalankan Server
Tanpa script:
```bash
npx nodemon server.js
```

Atau tambahkan script di `package.json`:

```json
"scripts": {
  "dev": "nodemon server.js"
}
```

Lalu jalankan:
```bash
npm run dev
```

---

## 📌 API Utama

### 🔹 Auth
| Method | Endpoint             | Deskripsi             |
|--------|----------------------|-----------------------|
| POST   | `/api/auth/register` | Register user baru    |
| POST   | `/api/auth/login`    | Login user            |
| GET    | `/api/auth/check-session` | Cek session aktif |
| POST   | `/api/auth/logout`   | Logout user           |

---

### 🔹 Kos
| Method | Endpoint   | Deskripsi           |
|--------|-----------|---------------------|
| POST   | `/api/kos` | Tambah kos baru (thumbnail + foto) |
| GET    | `/api/kos` | Ambil semua kos     |
| GET    | `/api/kos/:id` | Ambil detail kos |
| PUT    | `/api/kos/:id` | Update kos (thumbnail + foto) |
| DELETE | `/api/kos/:id` | Hapus kos        |

📌 **Upload form-data di Postman:**  
- `thumbnail` → file (1 file)  
- `photos` → file (multiple, max 10)  
- Field lainnya → text (`owner_id`, `nama_kos`, `alamat`, dll.)

---

### 🔹 Kamar
| Method | Endpoint   | Deskripsi           |
|--------|-----------|---------------------|
| POST   | `/api/kamar` | Tambah kamar baru (thumbnail + foto) |
| GET    | `/api/kamar` | Ambil semua kamar  |
| GET    | `/api/kamar/:id` | Ambil detail kamar |
| PUT    | `/api/kamar/:id` | Update kamar (thumbnail + foto) |
| DELETE | `/api/kamar/:id` | Hapus kamar     |

---

## 📸 Upload Foto
- Semua file disimpan di folder `uploads/`.
- Field:
  - `thumbnail` → 1 file (foto utama)
  - `photos` → banyak file (foto tambahan)

---

## 🚀 Jalankan
```bash
npm run dev
```
Atau:
```bash
npx nodemon server.js
```

Server berjalan di:  
👉 **http://localhost:5050**
