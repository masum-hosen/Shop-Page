const showProducts = document.querySelector(".showProducts");
const pagination = document.querySelector(".pagination");
const searchInput = document.querySelector("#search");
const sortSelect = document.querySelector("#sort");

let allProducts = [];
let currentPage = 1;
const perPage = 6;

const loadProducts = async () => {
  const res = await fetch("https://fakestoreapi.com/products");
  allProducts = await res.json();
  render();
};

const render = () => {
  let filtered = filterProducts(allProducts);
  let sorted = sortProducts(filtered);

  const start = (currentPage - 1) * perPage;
  const end = start + perPage;

  const pageItems = sorted.slice(start, end);
  showProducts.innerHTML = pageItems
    .map(
      product =>
        `
    <div class="product">
    <div>
    <img src = "${product.image}">
    </div>
      <h3>${product.title}</h3>
      <p>Price: $${product.price}</p>
<button>Add to cart</button>
    </div>
  `
    )
    .join("");

  setupPagination(sorted.length);
};
// Step 2 – Filter Function
const filterProducts = products => {
  const searchText = searchInput.value.toLowerCase();
  return products.filter(product =>
    product.title.toLowerCase().includes(searchText)
  );
};
// Step 3 – Sort Function
const sortProducts = products => {
  const sortValue = sortSelect.value;
  return products.sort((a, b) => {
    if (sortValue === "az") return a.title.localeCompare(b.title);

    if (sortValue === "za") return b.title.localeCompare(a.title);
    if (sortValue === "low") return a.price - b.price;
    if (sortValue === "high") return b.price - a.price;
    return 0;
  });
};

const setupPagination = totalItems => {
  pagination.innerHTML = "";
  const totalPages = Math.ceil(totalItems / perPage);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    if (i === currentPage) btn.classList.add("active");
    btn.addEventListener("click", () => {
      currentPage = i;
      render();
    });
    pagination.appendChild(btn);
  }
};
searchInput.addEventListener("input", () => {
  currentPage = 1;
  render();
});

sortSelect.addEventListener("change", () => {
  currentPage = 1;
  render();
});

loadProducts();
