
let products = JSON.parse(localStorage.getItem("products")) || [];
let editIndex = -1;

function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

function showProducts() {
  let list = document.getElementById("productList");
  list.innerHTML = "";

  // نمایش محصولات با ترتیب معکوس
  let displayProducts = products.slice().reverse();

  for (let i = 0; i < displayProducts.length; i++) {
    let index = products.indexOf(displayProducts[i]);
    let product = displayProducts[i];

    // نمایش ویژگی های محصول با for...in
    let details = "";
    for (let key in product) {
      details += key + ": " + product[key] + " | ";
    }

    list.innerHTML += `
      <tr>
        <td title="${details}">${product.name}</td>
        <td>${product.category}</td>
        <td>${product.price.toLocaleString("en-US")} تومان</td>
        <td>${product.quantity}</td>
        <td>
          <button onclick="editProduct(${index})">ویرایش</button>
          <button onclick="deleteProduct(${index})">حذف</button>
        </td>
      </tr>
    `;
  }

  let buySelect = document.getElementById("buyProduct");
  let sellSelect = document.getElementById("sellProduct");

  buySelect.innerHTML = '<option value="">انتخاب محصول</option>';
  sellSelect.innerHTML = '<option value="">انتخاب محصول</option>';

  for (let i = 0; i < products.length; i++) {
    let option = `<option value="${i}">
      ${products[i].name} - موجودی: ${products[i].quantity}
    </option>`;

    buySelect.innerHTML += option;
    sellSelect.innerHTML += option;
  }

  document.getElementById("totalProducts").innerText = products.length;

  let available = 0;
  let low = 0;
  let empty = 0;

  for (let i = 0; i < products.length; i++) {
    if (products[i].quantity === 0) {
      empty++;
    } else {
      available++;

      if (products[i].quantity <= 3) {
        low++;
      }
    }
  }

  document.getElementById("availableProducts").innerText = available;
  document.getElementById("lowProducts").innerText = low;
  document.getElementById("emptyProducts").innerText = empty;

  showInventoryReport();
}

function addProduct() {
  let name = document.getElementById("name").value.trim();
  let category = document.getElementById("category").value;
  let price = Number(document.getElementById("price").value);
  let quantity = Number(document.getElementById("quantity").value);

  if (
    name === "" ||
    document.getElementById("price").value === "" ||
    document.getElementById("quantity").value === "" ||
    price <= 0 ||
    quantity < 0 ||
    !Number.isInteger(quantity)
  ) {
    alert("لطفاً اطلاعات محصول را درست وارد کنید.");
    return;
  }

  let names = [];

  for (let i = 0; i < products.length; i++) {
    names.push(products[i].name.toLowerCase());
  }

  if (names.includes(name.toLowerCase())) {
    alert("این محصول قبلاً ثبت شده است.");
    return;
  }

  let product = {
    name: name,
    category: category,
    price: price,
    quantity: quantity
  };

  // افزودن محصول به ابتدای فهرست
  products.unshift(product);

  saveProducts();
  showProducts();
  clearForm();

  alert("محصول با موفقیت ثبت شد.");
}

function editProduct(index) {
  editIndex = index;

  let product = products[index];

  
  let keys = Object.keys(product);
  let values = Object.values(product);

  for (let i = 0; i < keys.length; i++) {
    document.getElementById(keys[i]).value = values[i];
  }

  document.getElementById("submitButton").innerText = "ذخیره تغییرات";
  document.getElementById("submitButton").onclick = updateProduct;
  document.getElementById("cancelButton").style.display = "inline-block";
  showPage("add");
  document.getElementById("name").focus();
}

function updateProduct() {
  let name = document.getElementById("name").value.trim();
  let category = document.getElementById("category").value;
  let price = Number(document.getElementById("price").value);
  let quantity = Number(document.getElementById("quantity").value);

  if (
    name === "" ||
    document.getElementById("price").value === "" ||
    document.getElementById("quantity").value === "" ||
    price <= 0 ||
    quantity < 0 ||
    !Number.isInteger(quantity)
  ) {
    alert("لطفاً اطلاعات محصول را درست وارد کنید.");
    return;
  }

  for (let i = 0; i < products.length; i++) {
    if (i !== editIndex &&
        products[i].name.toLowerCase() === name.toLowerCase()) {
      alert("محصول دیگری با این نام وجود دارد.");
      return;
    }
  }

  let newProduct = {
    name: name,
    category: category,
    price: price,
    quantity: quantity
  };

  // ترکیب اطلاعات جدید با آبجکت قبلی
  Object.assign(products[editIndex], newProduct);

  saveProducts();
  showProducts();
  cancelEdit();

  alert("اطلاعات محصول ویرایش شد.");
}

function cancelEdit() {
  editIndex = -1;
  clearForm();

  document.getElementById("submitButton").innerText = "ثبت محصول";
  document.getElementById("submitButton").onclick = addProduct;
  document.getElementById("cancelButton").style.display = "none";
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("quantity").value = "";
}

function deleteProduct(index) {
  if (confirm("آیا از حذف این محصول مطمئن هستید؟")) {

    // حذف با توجه به موقعیت محصول
    if (index === 0) {
      products.shift();
    } else if (index === products.length - 1) {
      products.pop();
    } else {
      products.splice(index, 1);
    }

    saveProducts();
    showProducts();

    if (editIndex === index) {
      cancelEdit();
    } else if (editIndex > index) {
      editIndex--;
    }
  }
}

function sellProduct() {
  let index = Number(document.getElementById("sellProduct").value);
  let amount = Number(document.getElementById("sellAmount").value);

  if (
    document.getElementById("sellProduct").value === "" ||
    amount <= 0 ||
    !Number.isInteger(amount)
  ) {
    alert("لطفاً محصول و تعداد معتبر انتخاب کنید.");
  } else if (amount > products[index].quantity) {
    alert("موجودی این محصول کافی نیست.");
  } else {
    products[index].quantity -= amount;

    saveProducts();
    showProducts();

    document.getElementById("sellAmount").value = "";
    alert("فروش با موفقیت ثبت شد.");
  }
}

function buyProduct() {
  let index = Number(document.getElementById("buyProduct").value);
  let amount = Number(document.getElementById("buyAmount").value);

  if (
    document.getElementById("buyProduct").value === "" ||
    amount <= 0 ||
    !Number.isInteger(amount)
  ) {
    alert("لطفاً محصول و تعداد معتبر انتخاب کنید.");
  } else {
    products[index].quantity += amount;

    saveProducts();
    showProducts();

    document.getElementById("buyAmount").value = "";
    alert("خرید با موفقیت ثبت شد.");
  }
}

function searchProducts() {
  let search = document.getElementById("searchInput").value.trim().toLowerCase();

  let byName = [];
  let byCategory = [];
  let i = 0;

  // جست وجو با while
  while (i < products.length) {
    if (products[i].name.toLowerCase().includes(search)) {
      byName.push(i);
    }

    if (products[i].category.toLowerCase().includes(search)) {
      byCategory.push(i);
    }

    i++;
  }

  // ترکیب نتایج دو جست وجو
  let matches = byName.concat(byCategory);
  let uniqueMatches = [];

  for (let i = 0; i < matches.length; i++) {
    if (uniqueMatches.lastIndexOf(matches[i]) === -1) {
      uniqueMatches.push(matches[i]);
    }
  }

  let list = document.getElementById("productList");
  list.innerHTML = "";

  // نمایش نتایج با do...while
  let j = 0;

  if (uniqueMatches.length === 0) {
    list.innerHTML = `
      <tr>
        <td colspan="5">محصولی پیدا نشد.</td>
      </tr>
    `;
  } else {
    do {
      let index = uniqueMatches[j];
      let product = products[index];

      list.innerHTML += `
        <tr>
          <td>${product.name}</td>
          <td>${product.category}</td>
          <td>${product.price.toLocaleString("en-US")} تومان</td>
          <td>${product.quantity}</td>
          <td>
            <button onclick="editProduct(${index})">ویرایش</button>
            <button onclick="deleteProduct(${index})">حذف</button>
          </td>
        </tr>
      `;

      j++;
    } while (j < uniqueMatches.length);
  }
}

function showInventoryReport() {
  let report = document.getElementById("inventoryReport");
  report.innerHTML = "";

  let total = 0;
  let i = 0;

  // محاسبه ارزش موجودی با while
  while (i < products.length) {
    let product = products[i];
    let value = product.price * product.quantity;

    total += value;

    report.innerHTML += `
      <tr>
        <td>${product.name}</td>
        <td>${product.price.toLocaleString("en-US")} تومان</td>
        <td>${product.quantity}</td>
        <td>${value.toLocaleString("en-US")} تومان</td>
      </tr>
    `;

    i++;
  }

  document.getElementById("totalValue").innerText =
    total.toLocaleString("en-US") + " تومان";
}

showProducts();
