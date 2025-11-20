// جلب العناصر
const productsGrid = document.getElementById("productsGrid");
const noResults = document.getElementById("noResults");
const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");

// فورم الإضافة
const addForm = document.getElementById("addProductForm");

// جلب المنتجات من LocalStorage أو مصفوفة فارغة
let products = JSON.parse(localStorage.getItem("products")) || [];

// تحديث سنة الفوتر
document.getElementById("year").textContent = new Date().getFullYear();

// عرض المنتجات
function renderProducts(list) {
  productsGrid.innerHTML = "";
  if(list.length === 0){
    noResults.hidden = false;
    return;
  } else {
    noResults.hidden = true;
  }

  list.forEach(p => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <div class="card-media">
          <img src="${p.img || 'https://via.placeholder.com/300x200?text=خردة'}" alt="${p.title}" />
        </div>
        <div class="card-body">
          <h3 class="card-title">${p.title}</h3>
          <p class="card-desc">${p.desc}</p>
        </div>
      </div>
      <div class="card-meta">
        <div class="meta-left">
          <div class="price">${p.price} جنيه</div>
          <div class="qty">${p.qty} · ${p.category}</div>
        </div>
        <button class="btn btn-contact" onclick="alert('رقم البائع: ${p.phone}')">اتصل بالبائع</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

// حفظ المنتجات في LocalStorage
function saveProducts(){
  localStorage.setItem("products", JSON.stringify(products));
}

// إضافة منتج جديد
addForm.addEventListener("submit", function(e){
  e.preventDefault();
  const newProduct = {
    id: Date.now(),
    title: document.getElementById("title").value.trim(),
    desc: document.getElementById("desc").value.trim(),
    price: document.getElementById("price").value.trim(),
    qty: document.getElementById("qty").value.trim(),
    category: document.getElementById("category").value,
    phone: document.getElementById("phone").value.trim(),
    img: document.getElementById("img").value.trim()
  };
  products.push(newProduct);
  saveProducts();
  renderProducts(products);
  addForm.reset();
  alert("تم نشر المنتج بنجاح!");
});

// البحث المباشر
searchInput.addEventListener("input", () => {
  const text = searchInput.value.toLowerCase();
  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(text) ||
    p.desc.toLowerCase().includes(text) ||
    p.category.toLowerCase().includes(text)
  );
  renderProducts(filtered);
});

// مسح البحث
clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderProducts(products);
});

// عرض المنتجات عند تحميل الصفحة
renderProducts(products);
