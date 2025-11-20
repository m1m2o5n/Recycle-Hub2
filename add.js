const form = document.getElementById("addProductForm");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  // قراءة القيم من الفورم
  const newProduct = {
    id: Date.now(),
    title: document.getElementById("title").value.trim(),
    desc: document.getElementById("desc").value.trim(),
    price: document.getElementById("price").value.trim(),
    qty: document.getElementById("qty").value.trim(),
    category: document.getElementById("category").value,
    phone: document.getElementById("phone").value.trim(),
    img: document.getElementById("img").value.trim() || "https://via.placeholder.com/300x200?text=خردة"
  };

  // جلب المنتجات الحالية
  let products = JSON.parse(localStorage.getItem("products")) || [];

  // إضافة المنتج الجديد
  products.push(newProduct);

  // حفظ في LocalStorage
  localStorage.setItem("products", JSON.stringify(products));

  // إعادة توجيه للصفحة الرئيسية
  alert("تم نشر المنتج بنجاح!");
  window.location.href = "index.html";
});
