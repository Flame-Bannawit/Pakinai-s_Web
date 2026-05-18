const express = require('express');
const path = require('path');
const admin = require('firebase-admin');

const app = express();
const PORT = 3000;

// นำเข้าไฟล์ Firebase
const serviceAccount = require('./firebase-key.json');

// เริ่มต้นเชื่อมต่อกับ Firebase
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

//เรียกใช้งานฐานข้อมูล Firestore
const db = admin.firestore();

// ตั้งค่าให้ Express อ่าน JSON และดึงไฟล์จาก public
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// เมื่อเข้าหน้าแรก
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ---------------------------------------------------
// API ทดสอบการเชื่อมต่อฐานข้อมูล (พิมพ์ URL นี้เพื่อทดสอบ)
// ---------------------------------------------------
app.get('/api/test-db', async (req, res) => {
  try {
    // ลองสร้างข้อมูลจำลองโยนเข้า Firestore ใน Collection ชื่อ 'SystemTest'
    const docRef = db.collection('SystemTest').doc('ping');
    await docRef.set({ 
        message: 'Hello Firebase! จากเว็บของทิว', 
        time: new Date().toISOString() 
    });
    
    res.json({ success: true, message: 'เชื่อมต่อ Firebase สำเร็จและเขียนข้อมูลได้แล้ว!' });
  } catch (error) {
    console.error('Firebase Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// เปิดเซิร์ฟเวอร์
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

