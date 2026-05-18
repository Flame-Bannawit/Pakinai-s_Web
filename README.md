# 📚 Pakinai's Web Store

เว็บไซต์ร้านหนังสือออนไลน์ พัฒนาด้วย Node.js + Express และ Firebase

---

## 🛠️ Tech Stack

| ส่วน | เทคโนโลยี |
|------|-----------|
| Backend | Node.js, Express 5 |
| Database | Firebase / Firestore |
| Frontend | HTML, CSS, JavaScript |
| Auth & Storage | Firebase Admin SDK |

---

## 📁 โครงสร้างโปรเจกต์

```
Pakinai-s_Web/
├── public/          # ไฟล์ HTML, CSS, JS ฝั่ง Frontend
├── server.js        # Entry point ของ Express server
├── package.json     # Dependencies
└── .gitignore
```

---

## 🚀 วิธีติดตั้งและรัน

### 1. Clone โปรเจกต์

```bash
git clone https://github.com/Flame-Bannawit/Pakinai-s_Web.git
cd Pakinai-s_Web
```

### 2. ติดตั้ง Dependencies

```bash
npm install
```

### 3. ตั้งค่า Firebase

- ไปที่ [Firebase Console](https://console.firebase.google.com/)
- สร้างโปรเจกต์ใหม่หรือใช้โปรเจกต์เดิม
- ดาวน์โหลด Service Account Key (JSON)
- เก็บไฟล์ไว้ในโฟลเดอร์โปรเจกต์ **แต่อย่า commit ขึ้น GitHub**

> ⚠️ **สำคัญ:** อย่า commit ไฟล์ `firebase-key.json` ขึ้น GitHub เด็ดขาด

### 4. รันเซิร์ฟเวอร์

```bash
node server.js
```

เปิดเบราว์เซอร์ที่ `http://localhost:3000`

---

## 🔒 Security

- ไฟล์ `firebase-key.json` ถูก ignore ไว้ใน `.gitignore` แล้ว
- ห้าม commit credentials ใดๆ ขึ้น repository สาธารณะ

---

## 👤 ผู้พัฒนา

**Pakinai** — [@Flame-Bannawit](https://github.com/Flame-Bannawit)
