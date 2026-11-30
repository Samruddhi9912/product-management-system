
/* =========================================
   PRODUCTDESK - JAVASCRIPT
========================================= */

const API_URL = "/api/v1/products";

let allProducts = [];
let editingProductId = null;


/* =========================================
   CATEGORY AND PRODUCT SUGGESTIONS
========================================= */

const categoryProducts = {

    "Electronics": [
        "Laptop", "Desktop Computer", "Mobile Phone",
        "Tablet", "Keyboard", "Mouse", "Monitor",
        "Printer", "Headphones", "Speakers", "Webcam",
        "Router", "Power Bank", "USB Drive",
        "External Hard Disk"
    ],

    "Clothing": [
        "T-Shirt", "Shirt", "Jeans", "Trousers",
        "Jacket", "Sweater", "Dress", "Skirt",
        "Shorts", "Hoodie", "Kurta", "Saree",
        "Leggings", "Track Pants", "Blazer"
    ],

    "Groceries": [
        "Rice", "Wheat Flour", "Sugar", "Salt",
        "Cooking Oil", "Toor Dal", "Moong Dal",
        "Chana Dal", "Milk", "Bread", "Eggs",
        "Tea Powder", "Coffee Powder", "Biscuits",
        "Cornflakes"
    ],

    "Furniture": [
        "Office Chair", "Dining Chair", "Dining Table",
        "Study Table", "Sofa", "Bed", "Wardrobe",
        "Bookshelf", "Coffee Table", "TV Stand",
        "Dressing Table", "Cabinet", "Shoe Rack",
        "Computer Desk", "Bedside Table"
    ],

    "Home Appliances": [
        "Refrigerator", "Washing Machine",
        "Microwave Oven", "Mixer Grinder",
        "Air Conditioner", "Electric Kettle",
        "Water Purifier", "Vacuum Cleaner",
        "Ceiling Fan", "Room Heater", "Induction Stove",
        "Toaster", "Rice Cooker", "Dishwasher",
        "Air Cooler"
    ],

    "Books": [
        "Programming in C", "Python Programming",
        "Java Programming", "Data Structures",
        "Database Management Systems", "Computer Networks",
        "Operating Systems", "Artificial Intelligence",
        "Machine Learning", "Web Development",
        "Mathematics", "Physics", "Chemistry",
        "English Grammar", "General Knowledge"
    ],

    "Sports": [
        "Football", "Cricket Bat", "Cricket Ball",
        "Badminton Racket", "Shuttlecock", "Basketball",
        "Volleyball", "Tennis Racket", "Tennis Ball",
        "Table Tennis Bat", "Skipping Rope", "Yoga Mat",
        "Gym Gloves", "Sports Shoes", "Cricket Gloves"
    ],

    "Accessories": [
        "Wrist Watch", "Sunglasses", "Wallet",
        "Handbag", "Backpack", "Belt", "Cap",
        "Scarf", "Keychain", "Travel Bag",
        "Laptop Bag", "Hair Band", "Bracelet",
        "Necklace", "Umbrella"
    ],

    "Beauty & Personal Care": [
        "Face Wash", "Shampoo", "Conditioner",
        "Moisturizer", "Sunscreen", "Body Lotion",
        "Face Cream", "Perfume", "Deodorant",
        "Hair Oil", "Lip Balm", "Face Serum",
        "Body Wash", "Toothpaste", "Hand Wash"
    ],

    "Stationery": [
        "Ball Pen", "Gel Pen", "Pencil", "Eraser",
        "Sharpener", "Notebook", "Drawing Book",
        "Marker", "Highlighter", "Stapler",
        "Paper Clips", "File Folder", "Sticky Notes",
        "Geometry Box", "A4 Paper"
    ]

};


/* =========================================
   LOAD PRODUCT SUGGESTIONS
========================================= */

function updateProductOptions(
    selectedCategory = "",
    selectedProduct = "",
    showDropdown = true
) {

    const productInput = document.getElementById("productName");
    const dropdown = document.getElementById("productDropdown");

    let products = [];

    if (selectedCategory && categoryProducts[selectedCategory]) {

        products = [...categoryProducts[selectedCategory]];

    } else {

        products = Object.values(categoryProducts).flat();

    }

    if (selectedProduct && !products.includes(selectedProduct)) {

        products.unshift(selectedProduct);

    }

    const searchText = productInput.value.trim().toLowerCase();

    const filteredProducts = products.filter(product =>
        product.toLowerCase().includes(searchText)
    );

    dropdown.innerHTML = "";

    if (filteredProducts.length === 0) {

        const noResults = document.createElement("div");

        noResults.className = "product-no-results";

        noResults.textContent =
            "No matching products. You can type your own product name.";

        dropdown.appendChild(noResults);

    } else {

        filteredProducts.forEach(product => {

            const option = document.createElement("button");

            option.type = "button";
            option.className = "product-option";
            option.textContent = product;

            option.addEventListener("click", function() {

                productInput.value = product;

                dropdown.classList.add("d-none");

            });

            dropdown.appendChild(option);

        });

    }

    if (showDropdown) {

        dropdown.classList.remove("d-none");

    } else {

        dropdown.classList.add("d-none");

    }

}


/* =========================================
   SECTION NAVIGATION
========================================= */

function showSection(sectionId) {

    const sections = [
        "homeSection",
        "addSection",
        "updateSection",
        "viewSection",
        "deleteSection",
        "reportsSection"
    ];

    sections.forEach(id => {

        const section = document.getElementById(id);

        if (section) {
            section.classList.add("d-none");
        }

    });

    const selectedSection = document.getElementById(sectionId);

    if (!selectedSection) return;

    selectedSection.classList.remove("d-none");

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => link.classList.remove("active"));

    const sectionIndex = {
        homeSection: 0,
        addSection: 1,
        updateSection: 2,
        viewSection: 3,
        deleteSection: 4,
        reportsSection: 5
    };

    if (
        sectionIndex[sectionId] !== undefined &&
        navLinks[sectionIndex[sectionId]]
    ) {

        navLinks[sectionIndex[sectionId]].classList.add("active");

    }

    const navbar = document.getElementById("mainNavbar");

    if (navbar && navbar.classList.contains("show")) {

        bootstrap.Collapse.getOrCreateInstance(navbar).hide();

    }

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (
        sectionId === "updateSection" ||
        sectionId === "viewSection" ||
        sectionId === "deleteSection"
    ) {

        loadProducts();

    }

    if (sectionId === "addSection" && editingProductId === null) {

        loadNextProductId();

    }

}


/* =========================================
   API REQUEST HANDLER
========================================= */

async function apiRequest(url, options = {}) {

    const response = await fetch(url, {

        ...options,

        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }

    });

    if (!response.ok) {

        let message = "Something went wrong.";

        try {

            const errorData = await response.json();

            message =
                errorData.message ||
                errorData.detail ||
                errorData.error ||
                JSON.stringify(errorData);

        } catch {

            message = response.statusText || message;

        }

        throw new Error(message);

    }

    if (response.status === 204) {
        return null;
    }

    return response.json();

}


/* =========================================
   ALERT MESSAGES
========================================= */


function showAlert(message, type = "success") {

    const alertContainer = document.getElementById("alertContainer");

    // Clear any previous alert timer
    if (window.alertTimer) {
        clearTimeout(window.alertTimer);
    }

    alertContainer.innerHTML = `

        <div class="alert alert-${type} alert-dismissible fade show"
             role="alert">

            ${escapeHTML(message)}

            <button type="button" class="btn-close"
                    data-bs-dismiss="alert"></button>

        </div>

    `;

    window.scrollTo({ top: 0, behavior: "smooth" });

    // Automatically remove notification after 5 seconds
    window.alertTimer = setTimeout(function() {

        const alert = alertContainer.querySelector(".alert");

        if (alert) {
            bootstrap.Alert.getOrCreateInstance(alert).close();
        }

    }, 5000);

}



/* =========================================
   CUSTOM CONFIRMATION MODAL
========================================= */

let confirmationCallback = null;

function showConfirmation(message, callback) {

    document.getElementById("confirmationMessage").textContent = message;

    confirmationCallback = callback;

    const modalElement = document.getElementById("confirmationModal");

    const modal = bootstrap.Modal.getOrCreateInstance(modalElement);

    modal.show();

}


// Execute the action when Yes is clicked

document.getElementById("confirmYesButton").addEventListener(
    "click",
    function() {

        const modalElement = document.getElementById("confirmationModal");

        const modal = bootstrap.Modal.getOrCreateInstance(modalElement);

        modal.hide();

        if (confirmationCallback) {

            const callback = confirmationCallback;

            confirmationCallback = null;

            callback();

        }

    }
);


/* =========================================
   HTML SECURITY HELPER
========================================= */

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"

    })[character]);

}


/* =========================================
   PRICE FORMAT
========================================= */

function formatPrice(price) {

    return Number(price).toLocaleString("en-IN", {

        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2

    });

}


/* =========================================
   LOAD NEXT PRODUCT ID
========================================= */

async function loadNextProductId() {

    const productIdField = document.getElementById("productId");

    try {

        const nextId = await apiRequest(`${API_URL}/next-id`);

        if (editingProductId === null) {
            productIdField.value = nextId;
        }

    } catch (error) {

        console.error("Loading next product ID failed:", error);

        if (editingProductId === null) {
            productIdField.value = "Unavailable";
        }

    }

}


/* =========================================
   LOAD ALL PRODUCTS
========================================= */

async function loadProducts() {

    try {

        allProducts = await apiRequest(API_URL);

        displayProducts();
        displayUpdateProducts();
        displayDeleteProducts();
        updateDashboard();

    } catch (error) {

        console.error("Loading products failed:", error);

        showAlert(error.message, "danger");

        document.getElementById("productTableBody").innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger">
                    Unable to load products.
                </td>
            </tr>
        `;

        document.getElementById("updateTableBody").innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger">
                    Unable to load products.
                </td>
            </tr>
        `;

        document.getElementById("deleteTableBody").innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger">
                    Unable to load products.
                </td>
            </tr>
        `;

    }

}


/* =========================================
   DASHBOARD STATISTICS
========================================= */

function updateDashboard() {

    const totalProducts = allProducts.length;

    const totalStock = allProducts.reduce(
        (total, product) => total + Number(product.quantity), 0
    );

    const lowStockCount = allProducts.filter(
        product => Number(product.quantity) <= 5
    ).length;

    const inventoryValue = allProducts.reduce(
        (total, product) =>
            total + Number(product.price) * Number(product.quantity), 0
    );

    document.getElementById("totalProducts").textContent = totalProducts;
    document.getElementById("totalStock").textContent = totalStock;
    document.getElementById("lowStockProducts").textContent = lowStockCount;

    document.getElementById("inventoryValue").textContent =
        formatPrice(inventoryValue);

}


/* =========================================
   VIEW PRODUCTS TABLE
========================================= */

function displayProducts() {

    const tableBody = document.getElementById("productTableBody");

    if (allProducts.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-muted py-4">
                    No products found.
                </td>
            </tr>
        `;

        return;

    }

    tableBody.innerHTML = allProducts.map(product => {

        const status = Number(product.quantity) <= 5
            ? `<span class="low-stock">Low Stock</span>`
            : `<span class="in-stock">In Stock</span>`;

        return `
            <tr>
                <td>${product.productId}</td>
                <td>${escapeHTML(product.productName)}</td>
                <td>${escapeHTML(product.category)}</td>
                <td>${formatPrice(product.price)}</td>
                <td>${product.quantity}</td>
                <td>${status}</td>
                <td>
                    <button class="action-btn edit-btn"
                            onclick="editProduct(${product.productId})">
                        <i class="bi bi-pencil"></i> Edit
                    </button>

                    <button class="action-btn delete-btn"
                            onclick="deleteProduct(${product.productId})">
                        <i class="bi bi-trash"></i> Delete
                    </button>
                </td>
            </tr>
        `;

    }).join("");

}


/* =========================================
   UPDATE PRODUCTS TABLE
========================================= */

function displayUpdateProducts() {

    const tableBody = document.getElementById("updateTableBody");

    if (allProducts.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
                    No products available to update.
                </td>
            </tr>
        `;

        return;

    }

    tableBody.innerHTML = allProducts.map(product => `

        <tr>
            <td>${product.productId}</td>
            <td>${escapeHTML(product.productName)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>${formatPrice(product.price)}</td>
            <td>${product.quantity}</td>
            <td>
                <button class="action-btn edit-btn"
                        onclick="editProduct(${product.productId})">
                    <i class="bi bi-pencil"></i> Edit
                </button>
            </td>
        </tr>

    `).join("");

}


/* =========================================
   DELETE PRODUCTS TABLE
========================================= */

function displayDeleteProducts() {

    const tableBody = document.getElementById("deleteTableBody");

    if (allProducts.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
                    No products available to delete.
                </td>
            </tr>
        `;

        return;

    }

    tableBody.innerHTML = allProducts.map(product => `

        <tr>
            <td>${product.productId}</td>
            <td>${escapeHTML(product.productName)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>${formatPrice(product.price)}</td>
            <td>${product.quantity}</td>
            <td>
                <button class="action-btn delete-btn"
                        onclick="deleteProduct(${product.productId})">
                    <i class="bi bi-trash"></i> Delete
                </button>
            </td>
        </tr>

    `).join("");

}


/* =========================================
   SEARCHABLE PRODUCT DROPDOWN EVENTS
========================================= */

const productInput = document.getElementById("productName");
const productDropdown = document.getElementById("productDropdown");
const categoryInput = document.getElementById("category");


productInput.addEventListener("focus", function() {

    updateProductOptions(categoryInput.value);

});


productInput.addEventListener("input", function() {

    updateProductOptions(categoryInput.value);

});


categoryInput.addEventListener("change", function() {

    updateProductOptions(this.value);

});


document.addEventListener("click", function(event) {

    if (!event.target.closest(".product-search-container")) {

        productDropdown.classList.add("d-none");

    }

});


productInput.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        productDropdown.classList.add("d-none");

    }

});


/* =========================================
   ADD / UPDATE PRODUCT
========================================= */

// Form submission opens the custom confirmation modal

document.getElementById("productForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const isEditing = editingProductId !== null;

        const message = isEditing
            ? "Are you sure you want to update this product?"
            : "Are you sure you want to add this product?";

        showConfirmation(message, saveProduct);

    }
);


// Save product after the user clicks Yes

async function saveProduct() {

    const product = {

        productName: document.getElementById("productName").value.trim(),

        category: document.getElementById("category").value.trim(),

        price: Number(document.getElementById("price").value),

        quantity: Number(document.getElementById("quantity").value)

    };


    if (!product.productName) {

        showAlert("Please enter a product name.", "warning");
        return;

    }


    if (!Number.isFinite(product.price) || product.price <= 0) {

        showAlert("Price must be greater than zero.", "warning");
        return;

    }


    if (!Number.isInteger(product.quantity) || product.quantity < 0) {

        showAlert("Quantity must be a non-negative integer.", "warning");
        return;

    }


    try {

        if (editingProductId === null) {

            await apiRequest(API_URL, {
                method: "POST",
                body: JSON.stringify(product)
            });

            showAlert("Product added successfully!");

        } else {

            await apiRequest(`${API_URL}/${editingProductId}`, {
                method: "PUT",
                body: JSON.stringify(product)
            });

            showAlert("Product updated successfully!");

        }


        resetForm();

        await loadProducts();

        showSection("homeSection");

    } catch (error) {

        showAlert(error.message, "danger");

    }

}


/* =========================================
   EDIT PRODUCT
========================================= */

async function editProduct(productId) {

    try {

        const product = await apiRequest(`${API_URL}/${productId}`);

        editingProductId = productId;

        document.getElementById("productId").value = product.productId;

        document.getElementById("category").value = product.category;

        document.getElementById("productName").value = product.productName;

        updateProductOptions(
            product.category,
            product.productName,
            false
        );

        document.getElementById("price").value = product.price;

        document.getElementById("quantity").value = product.quantity;

        document.getElementById("formHeading").textContent =
            "Update Product";

        document.getElementById("submitButton").innerHTML =
            `<i class="bi bi-check-lg"></i> Save Changes`;

        document.getElementById("cancelEditButton").classList.remove("d-none");

        showSection("addSection");

    } catch (error) {

        showAlert(error.message, "danger");

    }

}


/* =========================================
   RESET PRODUCT FORM
========================================= */

function resetForm() {

    document.getElementById("productForm").reset();

    editingProductId = null;

    document.getElementById("productId").value = "";

    productDropdown.innerHTML = "";

    productDropdown.classList.add("d-none");

    document.getElementById("formHeading").textContent =
        "Add New Product";

    document.getElementById("submitButton").innerHTML =
        `<i class="bi bi-plus-lg"></i> Add Product`;

    document.getElementById("cancelEditButton").classList.add("d-none");

    loadNextProductId();

}


/* =========================================
   DELETE PRODUCT
========================================= */

async function deleteProduct(productId) {

    const confirmed = confirm(
        `Are you sure you want to delete product ID ${productId}?`
    );

    if (!confirmed) return;

    try {

        await apiRequest(`${API_URL}/${productId}`, {
            method: "DELETE"
        });

        showAlert("Product deleted successfully!");

        await loadProducts();

    } catch (error) {

        showAlert(error.message, "danger");

    }

}


/* =========================================
   PRICE REPORT
========================================= */

document.getElementById("priceReportForm").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const minPrice = Number(
            document.getElementById("minPrice").value
        );

        if (!Number.isFinite(minPrice) || minPrice < 0) {

            showAlert("Enter a valid minimum price.", "warning");
            return;

        }

        await generateReport(
            `${API_URL}/reports/price?minPrice=${encodeURIComponent(minPrice)}`,
            `Products with minimum price ${formatPrice(minPrice)}`
        );

    }
);


/* =========================================
   CATEGORY REPORT
========================================= */

document.getElementById("categoryReportForm").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const category = document.getElementById("reportCategory").value.trim();

        if (!category) {

            showAlert("Please enter a category.", "warning");
            return;

        }

        await generateReport(
            `${API_URL}/reports/category?category=${encodeURIComponent(category)}`,
            `Products in category: ${category}`
        );

    }
);


/* =========================================
   TOP STOCK REPORT:)
========================================= */

document.getElementById("topStockReportForm").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const limit = Number(
            document.getElementById("topStockLimit").value
        );

        if (!Number.isInteger(limit) || limit < 1) {

            showAlert("Enter a valid limit of at least 1.", "warning");
            return;

        }

        await generateReport(
            `${API_URL}/reports/top-stock?limit=${limit}`,
            `Top ${limit} Products by Stock`
        );

    }
);


/* =========================================
   GENERATE REPORT
========================================= */

async function generateReport(url, title) {

    try {

        const products = await apiRequest(url);

        document.getElementById("reportTitle").textContent = title;

        displayReport(products);

    } catch (error) {

        showAlert(error.message, "danger");

    }

}


/* =========================================
   DISPLAY REPORT
========================================= */

function displayReport(products) {

    const tableBody = document.getElementById("reportTableBody");

    if (products.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted py-4">
                    No matching products found.
                </td>
            </tr>
        `;

        return;

    }

    tableBody.innerHTML = products.map(product => `

        <tr>
            <td>${product.productId}</td>
            <td>${escapeHTML(product.productName)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>${formatPrice(product.price)}</td>
            <td>${product.quantity}</td>
        </tr>

    `).join("");

}


/* =========================================
   SHOW ALL PRODUCTS IN REPORTS
========================================= */

document.getElementById("showAllButton").addEventListener(
    "click",
    async function() {

        try {

            const products = await apiRequest(API_URL);

            document.getElementById("reportTitle").textContent =
                "All Products";

            displayReport(products);

        } catch (error) {

            showAlert(error.message, "danger");

        }

    }
);


/* =========================================
   REFRESH PRODUCTS
========================================= */

document.getElementById("refreshButton").addEventListener(
    "click",
    loadProducts
);


/* =========================================
   CLEAR FORM
========================================= */

document.getElementById("clearButton").addEventListener(
    "click",
    function() {

        showConfirmation(
            "Are you sure you want to clear the form?",
            resetForm
        );

    }
);


/* =========================================
   INITIALIZE APPLICATION
========================================= */

document.addEventListener("DOMContentLoaded", function() {

    loadProducts();

    loadNextProductId();

});
