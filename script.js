const productContainer = document.getElementById("products");
const productCount = document.getElementById("productCount");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const displayFilter = document.getElementById("displayFilter");
const specialFilter = document.getElementById("specialFilter");

let products = [];

fetchProducts();
searchInput.addEventListener("keyup", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
priceFilter.addEventListener("change", applyFilters);
displayFilter.addEventListener("change", displayFilterProducts);
specialFilter.addEventListener("change", filterSpecialProducts);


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


function displayProducts(productList) {

    productContainer.innerHTML = "";

    productCount.textContent = `Total Products : ${productList.length}`;

    productList.forEach((product, index) => {

        productContainer.innerHTML += `

            <div class="card">

                <img src="${product.image}" alt="${product.title}">

                
                <h3>Product ${index + 1}</h3>
                <h4>${product.title}</h4>

                <p><strong>Category:</strong> ${product.category}</p>

                <p><strong>Price:</strong> $${product.price}</p>

                <p><strong>Rating:</strong> ⭐ ${product.rating.rate}</p>


                <p>${
                   product.description.length > 100
                   ? product.description.substring(0,100) + " Read More..."
                   : product.description
                    }
                </p>

                <button>Buy Now</button>

            </div>

        `;

    });

}
function searchProducts() {

    const searchValue = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);

}
function filterCategory() {

    const selectedCategory = categoryFilter.value;

    if (selectedCategory === "all") {
        displayProducts(products);
        return;
    }

    const filteredProducts = products.filter(product =>
        product.category === selectedCategory
    );

    displayProducts(filteredProducts);

}
function filterPrice() {

    const selectedPrice = priceFilter.value;

    if (selectedPrice === "all") {
        displayProducts(products);
        return;
    }

    let filteredProducts = [];

    if (selectedPrice === "100") {

        filteredProducts = products.filter(product => product.price < 100);

    } else if (selectedPrice === "above100") {

        filteredProducts = products.filter(product => product.price > 100);

    }

    displayProducts(filteredProducts);

}
function displayFilterProducts() {

    const selectedOption = displayFilter.value;

    if (selectedOption === "all") {
        displayProducts(products);
    }
    else if (selectedOption === "first5") {
        displayProducts(products.slice(0, 5));
    }
    else if (selectedOption === "last5") {
        displayProducts(products.slice(-5));
    }

}

function filterSpecialProducts() {

    const selectedOption = specialFilter.value;

    if (selectedOption === "all") {
        displayProducts(products);
        return;
    }

    let result = [];

    if (selectedOption === "highestRated") {

        const highestRated = products.reduce((max, product) =>
            product.rating.rate > max.rating.rate ? product : max
        );

        result.push(highestRated);

    }
    else if (selectedOption === "cheapest") {

        const cheapest = products.reduce((min, product) =>
            product.price < min.price ? product : min
        );

        result.push(cheapest);

    }
    else if (selectedOption === "costliest") {

        const costliest = products.reduce((max, product) =>
            product.price > max.price ? product : max
        );

        result.push(costliest);

    }

    displayProducts(result);

}
function applyFilters() {

    let filteredProducts = [...products];

    // Search Filter
    const searchValue = searchInput.value.toLowerCase();

    if (searchValue !== "") {
        filteredProducts = filteredProducts.filter(product =>
            product.title.toLowerCase().includes(searchValue)
        );
    }

    // Category Filter
    if (categoryFilter.value !== "all") {
        filteredProducts = filteredProducts.filter(product =>
            product.category === categoryFilter.value
        );
    }

    // Price Filter
    if (priceFilter.value === "100") {
        filteredProducts = filteredProducts.filter(product =>
            product.price < 100
        );
    } else if (priceFilter.value === "above100") {
        filteredProducts = filteredProducts.filter(product =>
            product.price > 100
        );
    }

    if (filteredProducts.length === 0) {
        productContainer.innerHTML = `
            <h2 style="text-align:center;">No Products Found</h2>
        `;
        productCount.textContent = "Total Products : 0";
        return;
    }

    displayProducts(filteredProducts);
}