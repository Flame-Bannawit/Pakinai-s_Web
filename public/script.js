// =======================
// 1. ตั้งค่า Firebase
// =======================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc, collection, addDoc, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAJFy3EM-pR59tL_5m5M7Ph3WuWL-eOScY",
  authDomain: "web-books-store.firebaseapp.com",
  projectId: "web-books-store",
  storageBucket: "web-books-store.firebasestorage.app",
  messagingSenderId: "623125934027",
  appId: "1:623125934027:web:ba7203585119b0b02ad04e"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// =======================
// ข้อมูลหนังสือ (Demo)
// =======================
const books = [
  {
    id: "b1",
    title: "นางชฏา",
    series: "เรื่องเดี่ยว",
    price: 320,
    stock: 13,
    tags: ["bestseller", "popular"],
    cover: "https://ff.lnwfile.com/5ajo64.jpg"
  },
  {
    id: "b2",
    title: "ห้องคลอดมรณะ",
    series: "ชุด 7 วันจองเวร",
    price: 350,
    stock: 5,
    tags: ["series", "popular", "bestseller"],
    cover: "https://storage.naiin.com/system/application/bookstore/resource/product/202410/625986/6000099382_front_XL.jpg?v=1728725182"
  },
  {
    id: "b3",
    title: "กระจกสั่งตาย",
    series: "ชุด 7 วันจองเวร",
    price: 340,
    stock: 8,
    tags: ["series", "popular"],
    cover: "https://storage.naiin.com/system/application/bookstore/resource/product/202410/625978/6000099383_front_XL.jpg?v=1728725183"
  },
  {
    id: "b4",
    title: "อาถรรพ์เรือนลั่นทม",
    series: "ชุด 7 วันจองเวร",
    price: 300,
    stock: 10,
    tags: ["series", "popular", "bestseller"],
    cover: "https://storage.naiin.com/system/application/bookstore/resource/product/202410/625972/6000099384_front_XL.jpg?v=1728725184"
  },
  {
    id: "b5",
    title: "ตีตั๋วไปตาย",
    series: "ชุด 7 วันจองเวร",
    price: 390,
    stock: 14,
    tags: ["series", "popular"],
    cover: "https://storage.naiin.com/system/application/bookstore/resource/product/202409/623750/6000098223_front_XL.jpg?v=1728724924"
  },
  {
    id: "b6",
    title: "12 ขั้นบันไดผี",
    series: "ชุด 7 วันจองเวร",
    price: 360,
    stock: 11,
    tags: ["series", "popular", "bestseller"],
    cover: "https://storage.naiin.com/system/application/bookstore/resource/product/202409/623751/6000098224_front_XL.jpg?v=1728724925"
  },
  {
    id: "b7",
    title: "ท้าคนเป็นเห็นคนตาย",
    series: "ชุด 7 วันจองเวร",
    price: 370,
    stock: 8,
    tags: ["series", "popular"],
    cover: "https://storage.naiin.com/system/application/bookstore/resource/product/202409/624318/6000098499_front_XL.jpg?v=1728724931"
  },
  {
    id: "b8",
    title: "ศพ เซ่น ศาล",
    series: "ชุด 7 วันจองเวร",
    price: 400,
    stock: 10,
    tags: ["series", "popular", "bestseller"],
    cover: "https://storage.naiin.com/system/application/bookstore/resource/product/202409/624322/6000098500_front_XL.jpg?v=1728724932"
  },
  {
    id: "b9",
    title: "คดีหลอนลิฟต์ซ่อนศพ",
    series: "เรื่องเดี่ยว",
    price: 370,
    stock: 9,
    tags: ["bestseller", "popular"],
    cover: "https://storage.naiin.com/system/application/bookstore/resource/product/202407/616421/6000094313_front_XL.jpg?v=1725938015"
  },
  {
    id: "b10",
    title: "The Shoes รองเท้าอาถรรพ์",
    series: "เรื่องเดี่ยว",
    price: 300,
    stock: 3,
    tags: ["bestseller", "latest", "popular"],
    cover: "https://storage.naiin.com/system/application/bookstore/resource/product/202508/681296/6000116388_front_XL.jpg?v=1755593408"
  },
  {
    id: "b11",
    title: "Diet ขนมผสมศพ",
    series: "เรื่องเดี่ยว",
    price: 370,
    stock: 3,
    tags: ["latest", "popular"],
    cover: "https://storage.naiin.com/system/application/bookstore/resource/product/202510/687599/1000286229_front_XL.jpg?v=1761117066"
  },
  {
    id: "b12",
    title: "The Dome เคหาสน์สาปสยอง",
    series: "เรื่องเดี่ยว",
    price: 360,
    stock: 3,
    tags: ["bestseller", "latest", "popular"],
    cover: "https://storage.naiin.com/system/application/bookstore/resource/product/202503/642671/1000280986_front_XL.jpg?v=1743051065"
  },
];

// =======================
// localStorage helpers (ตะกร้าสินค้า)
// =======================
const LS_CART_KEY = "darkpages_cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(LS_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(LS_CART_KEY, JSON.stringify(cart));
}

let cart = loadCart();

// --- ส่วนที่เพิ่มใหม่: หักลบสต็อกเริ่มต้นจากของที่มีในตะกร้าอยู่แล้ว ---
cart.forEach(item => {
  const book = books.find(b => b.id === item.bookId);
  if (book) {
    book.stock -= item.qty; // หักสต็อกออกตามจำนวนที่อยู่ในตะกร้าแล้ว
  }
});

// --- ส่วนที่เพิ่มใหม่: ฟังก์ชันอัปเดตตัวเลขหน้าเว็บแบบ Real-time ---
function updateAllStockUI() {
  // อัปเดตการ์ดหนังสือทั่วไปตามหน้าต่างๆ
  const stockDisplays = document.querySelectorAll(".stock-display");
  stockDisplays.forEach(el => {
    const bId = el.dataset.id;
    const b = books.find(x => x.id === bId);
    if (b) {
      el.textContent = `คงเหลือ ${b.stock} เล่ม`;
      el.style.color = b.stock <= 2 ? "#ff6b81" : "#cccccc";
    }
  });

  // อัปเดตหน้าแรกตรงรูปใหญ่ (Hero)
  const heroStock = document.getElementById("hero-book-stock");
  const heroBtn = document.getElementById("hero-buy-btn");
  if (heroStock && heroBtn) {
    const hbId = heroBtn.dataset.bookId;
    const hb = books.find(x => x.id === hbId);
    if (hb) heroStock.textContent = `คงเหลือ ${hb.stock} เล่ม`;
  }
}

// =======================
// ฟังก์ชันตะกร้า (ระบบหัก/คืนสต็อก)
// =======================
function addToCart(bookId) {
  const book = books.find(b => b.id === bookId);
  if (!book) return;

  // ถ้าสต็อกหมดแล้ว
  if (book.stock <= 0) {
    alert(`ขออภัยครับ สินค้า "${book.title}" หยิบเกินสต็อกไม่ได้แล้ว`);
    return;
  }

  const existing = cart.find(i => i.bookId === bookId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ bookId, qty: 1 });
  }

  book.stock -= 1; // ลดสต็อกในระบบ
  saveCart(cart);
  updateAllStockUI(); // สั่งให้หน้าเว็บอัปเดตตัวเลขทันที
  alert(`หยิบ "${book.title}" ลงตะกร้าแล้ว (เหลือ ${book.stock} เล่ม)`);
}

function removeFromCart(bookId) {
  const item = cart.find(i => i.bookId === bookId);
  if(item) {
     const book = books.find(b => b.id === bookId);
     if(book) book.stock += item.qty; // คืนสต็อกทั้งหมดของเล่มนี้กลับเข้าระบบ
  }
  cart = cart.filter(item => item.bookId !== bookId);
  saveCart(cart);
  updateAllStockUI();
}

function changeQty(bookId, delta) {
  const item = cart.find(i => i.bookId === bookId);
  if (!item) return;
  const book = books.find(b => b.id === bookId);

  // ดักเวลาจะกดปุ่ม + ในหน้าตะกร้าแต่ของหมดสต็อก
  if (delta > 0 && book.stock <= 0) {
    alert(`เพิ่มจำนวนไม่ได้แล้วครับ สินค้าหมดสต็อก`);
    return;
  }

  item.qty += delta;
  
  // ปรับสต็อกคืน หรือ หักออก ตามการกด + / -
  if (delta > 0) {
      book.stock -= 1;
  } else {
      book.stock += 1;
  }

  if (item.qty <= 0) {
    cart = cart.filter(i => i.bookId !== bookId);
  }
  
  saveCart(cart);
  updateAllStockUI();
}

// =======================
// สร้างการ์ดหนังสือ
// =======================
function createBookCard(book) {
  const card = document.createElement("div");
  card.className = "book-card";
  const lowStock = book.stock <= 2;
  const badgeText = book.tags.includes("bestseller")
    ? "Bestseller"
    : book.tags.includes("latest")
    ? "ใหม่ล่าสุด"
    : "พร้อมส่ง";

  card.innerHTML = `
    <img src="${book.cover}" alt="${book.title}" class="book-cover">
    <div class="book-title">${book.title}</div>
    <div class="book-series">${book.series}</div>
    <div class="book-meta">
      <span class="price-tag">฿${book.price.toLocaleString()}</span>
      <span class="stock-display" data-id="${book.id}" style="font-size:0.75rem;color:${lowStock ? "#ff6b81" : "#cccccc"};">
        คงเหลือ ${book.stock} เล่ม
      </span>
    </div>
    <div class="book-actions">
      <span class="badge-small">${badgeText}</span>
      <button class="btn-primary add-to-cart" data-book-id="${book.id}">
        หยิบใส่ตะกร้า
      </button>
    </div>
  `;
  return card;
}

// =======================
// หน้า index (home)
// =======================
function initHomePage() {
  const heroBook = books.find(b => b.tags.includes("bestseller")) || books[0];
  if (heroBook) {
    const titleEl = document.getElementById("hero-book-title");
    const seriesEl = document.getElementById("hero-book-series");
    const priceEl = document.getElementById("hero-book-price");
    const stockEl = document.getElementById("hero-book-stock");
    const coverEl = document.querySelector(".hero-cover");
    const buyBtn = document.getElementById("hero-buy-btn");

    if (titleEl) titleEl.textContent = heroBook.title;
    if (seriesEl) seriesEl.textContent = heroBook.series;
    if (priceEl) priceEl.textContent = "฿" + heroBook.price.toLocaleString();
    if (stockEl) stockEl.textContent = `คงเหลือ ${heroBook.stock} เล่ม`;
    if (coverEl) coverEl.src = heroBook.cover;
    if (buyBtn) {
      buyBtn.dataset.bookId = heroBook.id;
    }
  }

  const bestsellerGrid = document.getElementById("bestseller-grid");
  const seriesGrid = document.getElementById("series-grid");
  
  if (bestsellerGrid) {
    const bestsellers = books.filter(b => b.tags.includes("bestseller"));
    bestsellers.forEach(b => bestsellerGrid.appendChild(createBookCard(b)));
  }
  if (seriesGrid) {
    const seriesBooks = books.filter(b => b.tags.includes("series"));
    seriesBooks.forEach(b => seriesGrid.appendChild(createBookCard(b)));
  }
}

// =======================
// หน้า books
// =======================
function initBooksPage() {
  const grid = document.getElementById("all-books-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  if (!grid) return;

  function render(filter) {
    grid.innerHTML = "";
    let list = [...books];

    if (filter === "bestseller") {
      list = list.filter(b => b.tags.includes("bestseller"));
    } else if (filter === "latest") {
      list = list.filter(b => b.tags.includes("latest"));
    } else if (filter === "series") {
      list = list.filter(b => b.tags.includes("series"));
    } else if (filter === "single") {
      list = list.filter(b => !b.tags.includes("series"));
    }

    list.forEach(b => grid.appendChild(createBookCard(b)));
  }

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.filter);
    });
  });

  render("all");
}

// =======================
// หน้า author (สมัคร / Login) Firebase
// =======================
function initAccountPage() {
  const registerForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");
  const registerMsg = document.getElementById("register-message");
  const loginMsg = document.getElementById("login-message");
  const userGreeting = document.getElementById("user-greeting");
  const logoutBtn = document.getElementById("logout-btn");

  onAuthStateChanged(auth, async (user) => {
    if (user) {
      const docSnap = await getDoc(doc(db, "users", user.uid));
      if (docSnap.exists() && userGreeting) {
        userGreeting.textContent = `สวัสดีคุณ ${docSnap.data().name}`;
      }
      if (logoutBtn) logoutBtn.style.display = "inline-block";
      if (loginForm) loginForm.style.display = "none";
      if (registerForm) registerForm.style.display = "none";
    } else {
      if (userGreeting) userGreeting.textContent = "";
      if (logoutBtn) logoutBtn.style.display = "none";
      if (loginForm) loginForm.style.display = "block";
      if (registerForm) registerForm.style.display = "block";
    }
  });

  if (registerForm) {
    registerForm.addEventListener("submit", async e => {
      e.preventDefault();
      const name = document.getElementById("reg-name").value.trim();
      const email = document.getElementById("reg-email").value.trim().toLowerCase();
      const password = document.getElementById("reg-password").value;
      const phone = document.getElementById("reg-phone").value.trim();
      const birth = document.getElementById("reg-birth").value;
      const address = document.getElementById("reg-address").value.trim();

      registerMsg.textContent = "กำลังสร้างบัญชี...";
      registerMsg.className = "message info";

      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        await setDoc(doc(db, "users", user.uid), {
          name: name,
          email: email,
          phone: phone,
          birth: birth,
          address: address
        });

        registerMsg.textContent = "สมัครสมาชิกสำเร็จ! ระบบได้เข้าสู่ระบบให้แล้ว";
        registerMsg.className = "message success";
        registerForm.reset();
      } catch (error) {
        registerMsg.textContent = "เกิดข้อผิดพลาด: " + error.message;
        registerMsg.className = "message error";
      }
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async e => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim().toLowerCase();
      const password = document.getElementById("login-password").value;
      
      loginMsg.textContent = "กำลังเข้าสู่ระบบ...";
      loginMsg.className = "message info";

      try {
        await signInWithEmailAndPassword(auth, email, password);
        loginMsg.textContent = "เข้าสู่ระบบสำเร็จ!";
        loginMsg.className = "message success";
        loginForm.reset();
      } catch (error) {
        loginMsg.textContent = "อีเมลหรือรหัสผ่านไม่ถูกต้อง";
        loginMsg.className = "message error";
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      await signOut(auth);
      alert("ออกจากระบบเรียบร้อยแล้ว");
    });
  }
}

// =======================
// หน้า account (โปรไฟล์ + ดึงประวัติสั่งซื้อ)
// =======================
function initProfilePage() {
  const notLoggedEl = document.getElementById("profile-not-loggedin");
  const profileCardEl = document.getElementById("profile-card");

  const nameEl = document.getElementById("profile-name");
  const emailEl = document.getElementById("profile-email");
  const phoneEl = document.getElementById("profile-phone");
  const birthEl = document.getElementById("profile-birth");
  const addressEl = document.getElementById("profile-address");

  const orderLoadingEl = document.getElementById("order-history-loading");
  const orderListEl = document.getElementById("order-history-list");

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      if (notLoggedEl) notLoggedEl.style.display = "block";
      if (profileCardEl) profileCardEl.style.display = "none";
      return;
    }

    if (notLoggedEl) notLoggedEl.style.display = "none";
    if (profileCardEl) profileCardEl.style.display = "block";

    const docSnap = await getDoc(doc(db, "users", user.uid));
    if (docSnap.exists()) {
      const userData = docSnap.data();
      if (nameEl) nameEl.textContent = userData.name || "-";
      if (emailEl) emailEl.textContent = userData.email || "-";
      if (phoneEl) phoneEl.textContent = userData.phone || "-";
      if (birthEl) {
        birthEl.textContent = userData.birth
          ? new Date(userData.birth).toLocaleDateString("th-TH")
          : "-";
      }
      if (addressEl) addressEl.textContent = userData.address || "-";
    }

    if (orderListEl && orderLoadingEl) {
      try {
        const q = query(collection(db, "orders"), where("userId", "==", user.uid));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
          orderLoadingEl.textContent = "ยังไม่มีประวัติการสั่งซื้อ";
        } else {
          orderLoadingEl.style.display = "none";
          orderListEl.style.display = "block";
          orderListEl.innerHTML = "";

          const orders = [];
          querySnapshot.forEach((doc) => {
            orders.push({ id: doc.id, ...doc.data() });
          });
          orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

          orders.forEach(order => {
            const orderDate = new Date(order.createdAt).toLocaleString("th-TH");
            
            const itemsHtml = order.items.map(item => {
              const book = books.find(b => b.id === item.bookId);
              const bookTitle = book ? book.title : 'หนังสือที่ถูกลบไปแล้ว';
              return `<li>${bookTitle} (จำนวน: ${item.qty} เล่ม)</li>`;
            }).join("");

            const div = document.createElement("div");
            div.className = "about-card";
            div.style.marginBottom = "1rem";
            div.style.backgroundColor = "rgba(0,0,0,0.3)";
            div.innerHTML = `
              <div style="display:flex; justify-content:space-between; margin-bottom: 0.5rem;">
                <h4 style="color: var(--red-main);">วันที่: ${orderDate}</h4>
                <span class="badge-small">${order.status}</span>
              </div>
              <p style="font-size: 0.85rem; color: var(--text-muted);"><strong>รหัสคำสั่งซื้อ:</strong> ${order.id}</p>
              <ul style="margin: 0.5rem 0 0.5rem 1.2rem; font-size: 0.85rem; color: var(--text-main);">
                ${itemsHtml}
              </ul>
              <p style="text-align: right; font-weight: bold;">ยอดรวม: ฿${order.totalAmount.toLocaleString()}</p>
            `;
            orderListEl.appendChild(div);
          });
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
        orderLoadingEl.textContent = "เกิดข้อผิดพลาดในการโหลดข้อมูลสั่งซื้อ";
      }
    }
  });
}

// =======================
// หน้า payment (บันทึกออเดอร์ลง Firebase)
// =======================
function initPaymentPage() {
  const userInfoEl = document.getElementById("payment-user-info");
  const cartEmptyEl = document.getElementById("cart-empty");
  const cartWrapper = document.getElementById("cart-has-items");
  const cartItemsBody = document.getElementById("cart-items");
  const cartQtyEl = document.getElementById("cart-qty");
  const cartSubtotalEl = document.getElementById("cart-subtotal");
  const cartShippingEl = document.getElementById("cart-shipping");
  const cartTotalEl = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("checkout-btn");
  const checkoutMsg = document.getElementById("checkout-message");

  cart = loadCart();

  let isUserLoggedIn = false;
  let currentUserObj = null;

  onAuthStateChanged(auth, async (user) => {
    if (user) {
      isUserLoggedIn = true;
      currentUserObj = user;
      const docSnap = await getDoc(doc(db, "users", user.uid));
      const userName = docSnap.exists() ? docSnap.data().name : user.email;
      if (userInfoEl) {
        userInfoEl.textContent = `กำลังสั่งซื้อในชื่อผู้ใช้: ${userName} (${user.email})`;
      }
    } else {
      isUserLoggedIn = false;
      currentUserObj = null;
      if (userInfoEl) {
        userInfoEl.textContent = "ยังไม่ได้ Login – กรุณา Login ก่อนยืนยันคำสั่งซื้อ";
      }
    }
  });

  function renderCart() {
    if (!cartItemsBody || !cartEmptyEl || !cartWrapper) return;
    cartItemsBody.innerHTML = "";
    if (checkoutMsg) {
      checkoutMsg.textContent = "";
      checkoutMsg.className = "message";
    }

    if (cart.length === 0) {
      cartEmptyEl.style.display = "block";
      cartWrapper.style.display = "none";
      if (cartQtyEl) cartQtyEl.textContent = "0 เล่ม";
      if (cartSubtotalEl) cartSubtotalEl.textContent = "0";
      if (cartShippingEl) cartShippingEl.textContent = "0";
      if (cartTotalEl) cartTotalEl.textContent = "0";
      return;
    }

    cartEmptyEl.style.display = "none";
    cartWrapper.style.display = "block";

    let totalQty = 0;
    let subtotal = 0;

    cart.forEach(item => {
      const book = books.find(b => b.id === item.bookId);
      if (!book) return;
      const lineTotal = book.price * item.qty;
      totalQty += item.qty;
      subtotal += lineTotal;

      const row = document.createElement("tr");
      row.innerHTML = `
        <td class="cart-cover-cell">
          <img src="${book.cover}" alt="${book.title}">
        </td>
        <td>${book.title}</td>
        <td>
          <button class="btn-ghost small" data-action="dec" data-book-id="${book.id}">-</button>
          ${item.qty}
          <button class="btn-ghost small" data-action="inc" data-book-id="${book.id}">+</button>
        </td>
        <td>฿${book.price.toLocaleString()}</td>
        <td>฿${lineTotal.toLocaleString()}</td>
        <td>
          <button class="btn-ghost small" data-action="remove" data-book-id="${book.id}">ลบ</button>
        </td>
      `;
      cartItemsBody.appendChild(row);
    });

    const shipping = subtotal > 0 ? 40 : 0;
    const total = subtotal + shipping;

    if (cartQtyEl) cartQtyEl.textContent = `${totalQty} เล่ม`;
    if (cartSubtotalEl) cartSubtotalEl.textContent = subtotal.toLocaleString();
    if (cartShippingEl) cartShippingEl.textContent = shipping.toLocaleString();
    if (cartTotalEl) cartTotalEl.textContent = total.toLocaleString();
  }

  if (cartItemsBody) {
    cartItemsBody.addEventListener("click", e => {
      const btn = e.target;
      const action = btn.dataset.action;
      const bookId = btn.dataset.bookId;
      if (!action || !bookId) return;

      if (action === "inc") changeQty(bookId, 1);
      else if (action === "dec") changeQty(bookId, -1);
      else if (action === "remove") removeFromCart(bookId);
      
      cart = loadCart();
      renderCart();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", async () => {
      if (!checkoutMsg) return;

      if (cart.length === 0) {
        checkoutMsg.textContent = "ยังไม่มีสินค้าในตะกร้า";
        checkoutMsg.classList.add("error");
        return;
      }

      if (!isUserLoggedIn || !currentUserObj) {
        checkoutMsg.textContent = "ระบบพาคุณไปหน้า “สมัคร / Login” เพื่อเข้าสู่ระบบก่อนบันทึกคำสั่งซื้อ";
        checkoutMsg.classList.add("info");
        setTimeout(() => window.location.href = "author.html", 1000);
        return;
      }

      checkoutMsg.textContent = "กำลังสร้างคำสั่งซื้อ...";
      checkoutMsg.className = "message info";

      try {
        let subtotal = 0;
        cart.forEach(item => {
          const book = books.find(b => b.id === item.bookId);
          if (book) subtotal += book.price * item.qty;
        });
        const finalTotal = subtotal + (subtotal > 0 ? 40 : 0);

        const orderData = {
          userId: currentUserObj.uid,
          items: cart,
          totalAmount: finalTotal,
          createdAt: new Date().toISOString(),
          status: "รอดำเนินการจัดส่ง"
        };

        await addDoc(collection(db, "orders"), orderData);

        checkoutMsg.textContent = "สั่งซื้อสำเร็จ! บันทึกข้อมูลเรียบร้อยแล้ว";
        checkoutMsg.className = "message success";
        
        setTimeout(() => {
          cart = [];
          saveCart(cart);
          // ระบบเคลียร์ตะกร้า แต่สต็อกจะตัดถาวรไปเลย 
          window.location.href = "account.html"; 
        }, 2000);

      } catch (error) {
        console.error("Checkout Error:", error);
        checkoutMsg.textContent = "เกิดข้อผิดพลาดในการสั่งซื้อ: " + error.message;
        checkoutMsg.className = "message error";
      }
    });
  }

  renderCart();
}

// =======================
// Global listeners
// =======================
document.addEventListener("click", e => {
  const btn = e.target.closest(".add-to-cart");
  if (!btn) return;
  const bookId = btn.dataset.bookId;
  if (!bookId) return;
  addToCart(bookId);
});

// init ตามหน้า
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  if (page === "home") {
    initHomePage();
  } else if (page === "books") {
    initBooksPage();
  } else if (page === "author") {
    initAccountPage();
  } else if (page === "accountProfile") {
    initProfilePage();
  } else if (page === "payment") {
    initPaymentPage();
  }
});