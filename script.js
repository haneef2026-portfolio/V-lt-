const $ = id => document.getElementById(id);

const money = n =>
  "₦" + Number(n).toLocaleString("en-NG");

function load(key, fallback) {
  try {
    return JSON.parse(
      localStorage.getItem(key)
    ) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(
    key,
    JSON.stringify(value)
  );
}

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]
  );
}


// CLOTHING TYPES

const styles = {

  Trousers: [
    "Baggy",
    "Tracksuit",
    "Skinny Jeans",
    "Cargo",
    "Straight",
    "Wide Leg",
    "Joggers",
    "Shorts",
    "Flared"
  ],

  Shirts: [
    "Oversized",
    "Graphic",
    "Polo",
    "Regular",
    "Long Sleeve",
    "Football Jersey",
    "Formal"
  ],

  Hoodies: [
    "Pullover",
    "Zip-up",
    "Oversized"
  ],

  Jackets: [
    "Bomber",
    "Denim",
    "Puffer",
    "Leather"
  ],

  Accessories: [
    "Cap",
    "Bag",
    "Belt",
    "Sunglasses",
    "Watch"
  ]
};


// DEFAULT PRODUCTS

const defaultProducts = [

  {
    id: 1,
    name: "Urban Baggy",
    category: "Trousers",
    style: "Baggy",
    color: "Black",
    vibe: "Streetwear",
    condition: "New",
    price: 18500,
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"
  },

  {
    id: 2,
    name: "Voltage Tee",
    category: "Shirts",
    style: "Graphic",
    color: "Purple",
    vibe: "Crazy",
    condition: "New",
    price: 12000,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  },

  {
    id: 3,
    name: "Classic Denim",
    category: "Trousers",
    style: "Skinny Jeans",
    color: "Blue",
    vibe: "Normal",
    condition: "Vintage",
    price: 15000,
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600"
  },

  {
    id: 4,
    name: "Shadow Hoodie",
    category: "Hoodies",
    style: "Pullover",
    color: "Black",
    vibe: "Luxury",
    condition: "New",
    price: 24000,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
  },

  {
    id: 5,
    name: "Urban Jacket",
    category: "Jackets",
    style: "Denim",
    color: "Blue",
    vibe: "Streetwear",
    condition: "Used",
    price: 22000,
    image:
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600"
  },

  {
    id: 6,
    name: "Essential Tee",
    category: "Shirts",
    style: "Regular",
    color: "White",
    vibe: "Normal",
    condition: "New",
    price: 8500,
    image:
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600"
  }

];


// LOAD SAVED DATA

let products = load(
  "volteProducts",
  defaultProducts
);

let cart = load("volteCart", []);


// SAVE PRODUCTS

function saveProducts() {

  save("volteProducts", products);

}


// SAVE CART

function saveCart() {

  save("volteCart", cart);

  $("count").textContent = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

}


// UPDATE SHOP STYLES

function updateStyles() {

  const category = $("category").value;

  const list = category === "All"
    ? Object.values(styles).flat()
    : styles[category];

  $("style").innerHTML =

    '<option value="All">All Types</option>'

    + [...new Set(list)].map(s =>

      `<option>${s}</option>`

    ).join("");

}


// UPDATE MANAGER STYLES

function managerStyles() {

  const category =
    $("productCategory").value;

  $("productStyle").innerHTML =
    styles[category].map(s =>

      `<option>${s}</option>`

    ).join("");

}


// DISPLAY PRODUCTS

function render() {

  const fields = [
    "category",
    "style",
    "color",
    "vibe",
    "condition"
  ];

  const search =
    $("search").value.toLowerCase();

  const filtered = products.filter(p => {

    const matchesFilters =
      fields.every(f =>

        $(f).value === "All"
        || p[f] === $(f).value

      );

    const matchesSearch =
      p.name.toLowerCase().includes(search);

    return matchesFilters && matchesSearch;

  });


  $("products").innerHTML = filtered.length

    ? filtered.map(p => `

      <article class="product">

        <img
          src="${escapeHTML(p.image)}"
          alt="${escapeHTML(p.name)}"
        >

        <h3>${escapeHTML(p.name)}</h3>

        <p>
          ${p.style} • ${p.color}
        </p>

        <p>
          ${p.vibe} • ${p.condition}
        </p>

        <select id="size${p.id}">

          <option>S</option>
          <option>M</option>
          <option>L</option>
          <option>XL</option>
          <option>XXL</option>
          <option>XXXL</option>
          <option>One Size</option>

        </select>

        <div class="price">
          ${money(p.price)}
        </div>

        <button onclick="addCart(${p.id})">
          Add to Cart
        </button>

      </article>

    `).join("")

    : "<p>No matching products found.</p>";

}


// RESET FILTERS

function resetFilters() {

  [
    "category",
    "color",
    "vibe",
    "condition"
  ].forEach(id => {

    $(id).value = "All";

  });

  $("search").value = "";

  updateStyles();
  render();

}


// ADD TO CART

function addCart(id) {

  const size = $("size" + id).value;

  const existing = cart.find(item =>

    item.id === id &&
    item.size === size

  );

  if (existing) {

    existing.qty++;

  } else {

    cart.push({
      id: id,
      size: size,
      qty: 1
    });

  }

  saveCart();

  alert("Added to your cart!");

}


// OPEN CART

function openCart() {

  showCart();

  $("cart").showModal();

}


// DISPLAY CART AND TOTAL

function showCart() {

  let total = 0;

  cart = cart.filter(item =>

    products.some(p => p.id === item.id)

  );

  $("cartItems").innerHTML = cart.length

    ? cart.map((item, index) => {

      const p = products.find(

        p => p.id === item.id

      );

      const subtotal = p.price * item.qty;

      total += subtotal;

      return `

        <div class="cart-row">

          <strong>
            ${escapeHTML(p.name)}
          </strong>

          <p>Size: ${item.size}</p>

          <p>
            Unit Price: ${money(p.price)}
          </p>

          <div class="cart-controls">

            <button
              onclick="changeQty(${index}, -1)">
              −
            </button>

            <strong>${item.qty}</strong>

            <button
              onclick="changeQty(${index}, 1)">
              +
            </button>

          </div>

          <div class="price">
            ${money(subtotal)}
          </div>

          <button class="danger"
            onclick="removeItem(${index})">

            Remove

          </button>

        </div>

      `;

    }).join("")

    : "<p>Your shopping cart is empty.</p>";

  $("total").textContent =
    "Total: " + money(total);

  saveCart();

}


// CHANGE QUANTITY

function changeQty(index, amount) {

  cart[index].qty += amount;

  if (cart[index].qty <= 0) {

    cart.splice(index, 1);

  }

  saveCart();
  showCart();

}


// REMOVE ITEM

function removeItem(index) {

  cart.splice(index, 1);

  saveCart();
  showCart();

}


// CUSTOMER ACCOUNT

function openAccount() {

  const customer = load(
    "volteCustomer",
    null
  );

  if (customer) {

    $("customer").value = customer.name;

    $("email").value = customer.email;

    $("branch").value = customer.branch;

  }

  $("account").showModal();

}


// REGISTER CUSTOMER

$("register").addEventListener(
  "submit",
  function(e) {

    e.preventDefault();

    const customer = {

      name: $("customer").value.trim(),

      email: $("email").value.trim(),

      branch: $("branch").value

    };

    save("volteCustomer", customer);

    $("account").close();

    alert("Customer registration saved!");

  }
);


// STORE MANAGER

function openManager() {

  managerStyles();

  showPrices();

  $("manager").showModal();

}


// REGISTER NEW PRODUCT

$("productForm").addEventListener(
  "submit",
  function(e) {

    e.preventDefault();

    const price = Number(
      $("productPrice").value
    );

    if (!Number.isInteger(price) || price <= 0) {
      return;
    }

    const name =
      $("productName").value.trim();

    if (!name) return;

    const product = {

      id: Date.now(),

      name: name,

      category:
        $("productCategory").value,

      style:
        $("productStyle").value,

      color:
        $("productColor").value,

      vibe:
        $("productVibe").value,

      condition:
        $("productCondition").value,

      price: price,

      image:
        $("productImage").value.trim()

        || "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"

    };

    products.push(product);

    saveProducts();

    $("productForm").reset();

    managerStyles();

    resetFilters();

    showPrices();

    alert("Product registered successfully!");

  }
);


// DISPLAY PRODUCT PRICES

function showPrices() {

  $("priceList").innerHTML =
    products.map(p => `

      <div class="manager-row">

        <strong>
          ${escapeHTML(p.name)}
        </strong>

        <p>
          ${p.category} • ${p.style}
        </p>

        <label>Price (₦)</label>

        <input
          id="price${p.id}"
          type="number"
          min="1"
          step="1"
          value="${p.price}"
        >

        <button
          onclick="updatePrice(${p.id})">

          Save Price

        </button>

        <button class="danger"
          onclick="deleteProduct(${p.id})">

          Delete

        </button>

      </div>

    `).join("");

}


// UPDATE PRODUCT PRICE

function updatePrice(id) {

  const price = Number(
    $("price" + id).value
  );

  if (!Number.isInteger(price) || price <= 0) {

    alert("Enter a valid price.");

    return;

  }

  const product = products.find(
    p => p.id === id
  );

  if (!product) return;

  product.price = price;

  saveProducts();

  render();

  alert("Price updated!");

}


// DELETE PRODUCT

function deleteProduct(id) {

  if (!confirm("Delete this product?")) {
    return;
  }

  products = products.filter(
    p => p.id !== id
  );

  cart = cart.filter(
    item => item.id !== id
  );

  saveProducts();
  saveCart();

  showPrices();
  render();

}


// CHECKOUT

function checkout() {

  if (!cart.length) {

    alert("Your cart is empty.");

    return;

  }

  const customer = load(
    "volteCustomer",
    null
  );

  if (!customer) {

    $("cart").close();

    alert("Register before checking out.");

    openAccount();

    return;

  }

  let total = 0;

  const orderItems = cart.map(item => {

    const p = products.find(
      p => p.id === item.id
    );

    const subtotal = p.price * item.qty;

    total += subtotal;

    return {

      name: p.name,
      size: item.size,
      quantity: item.qty,
      price: p.price,
      subtotal: subtotal

    };

  });

  const order = {

    customer: customer.name,

    branch: customer.branch,

    items: orderItems,

    total: total,

    date: new Date().toISOString()

  };

  const orders = load(
    "volteOrders",
    []
  );

  orders.push(order);

  save("volteOrders", orders);

  alert(

    "Order saved!\n\n" +

    "Customer: " + customer.name + "\n" +

    "Branch: " + customer.branch + "\n" +

    "Total: " + money(total) + "\n\n" +

    "Demo order only. No payment taken."

  );

  cart = [];

  saveCart();

  showCart();

  $("cart").close();

}


// START WEBSITE

updateStyles();

managerStyles();

render();

saveCart();
