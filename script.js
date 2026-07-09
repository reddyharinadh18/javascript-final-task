const productContainer = document.getElementById("products");
const productCount = document.getElementById("productCount");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const sortFilter = document.getElementById("sortFilter");

let products = [];

// Load Products
fetchProducts();

// Event Listeners
searchInput.addEventListener("keyup", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
priceFilter.addEventListener("change", applyFilters);
sortFilter.addEventListener("change", applyFilters);

// Fetch Products
function fetchProducts() {

    fetch("https://fakestoreapi.com/products")
        .then(response => response.json())
        .then(data => {

            products = data;
            displayProducts(products);

        })
        .catch(error => {

            console.error(error);

            productCount.textContent = "Total Products : 0";

            productContainer.innerHTML = `
                <div class="error">
                    <h2>❌ Unable to Load Products</h2>
                    <p>Please try again later.</p>
                </div>
            `;

        });

}

// Display Products
function displayProducts(productList) {

    productContainer.innerHTML = "";

    productCount.textContent = `Total Products : ${productList.length}`;

    productList.forEach((product, index) => {

        const description =
            product.description.length > 100
                ? product.description.substring(0, 100) + "... Read More"
                : product.description;

        productContainer.innerHTML += `

            <div class="card">

                <img src="${product.image}" alt="${product.title}">

                <h3>Product ${index + 1}</h3>

                <h4>${product.title}</h4>

                <p><strong>Category:</strong> ${product.category}</p>

                <p><strong>Price:</strong> $${product.price}</p>

                <p><strong>Rating:</strong> ⭐ ${product.rating.rate}</p>

                <p>${description}</p>

                <button>Buy Now</button>

            </div>

        `;

    });

}

// Search + Category + Price + Sort
function applyFilters() {

    let filteredProducts = [...products];

    // Search
    const searchValue = searchInput.value.toLowerCase();

    if (searchValue !== "") {

        filteredProducts = filteredProducts.filter(product =>
            product.title.toLowerCase().includes(searchValue)
        );

    }

    // Category
    if (categoryFilter.value !== "all") {

        filteredProducts = filteredProducts.filter(product =>
            product.category === categoryFilter.value
        );

    }

    // Price
    if (priceFilter.value === "100") {

        filteredProducts = filteredProducts.filter(product =>
            product.price < 100
        );

    }
    else if (priceFilter.value === "above100") {

        filteredProducts = filteredProducts.filter(product =>
            product.price > 100
        );

    }

    // Sort
    switch (sortFilter.value) {

        case "highestRated":

            filteredProducts.sort((a, b) => b.rating.rate - a.rating.rate);

            break;

        case "cheapest":

            filteredProducts.sort((a, b) => a.price - b.price);

            break;

        case "costliest":

            filteredProducts.sort((a, b) => b.price - a.price);

            break;

        case "first5":

            filteredProducts = filteredProducts.slice(0, 5);

            break;

        case "last5":

            filteredProducts = filteredProducts.slice(-5);

            break;

        default:

            break;
    }

    // No Products Found
    if (filteredProducts.length === 0) {

        productCount.textContent = "Total Products : 0";

        productContainer.innerHTML = `
            <div class="no-products">
                ❌ No Products Found
            </div>
        `;

        return;
    }

    displayProducts(filteredProducts);

}