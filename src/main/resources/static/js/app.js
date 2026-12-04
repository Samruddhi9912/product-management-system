const API_URL = "https://productdesk-backend.onrender.com/api/v1/products";

let allProducts = [];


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
   GENERIC PRODUCT SUGGESTIONS
========================================= */

function populateProductSuggestions(
    productInput,
    dropdown,
    selectedCategory = "",
    selectedProduct = "",
    showDropdown = true
) {

    if (!productInput || !dropdown) return;

    let products = [];

    if (
        selectedCategory &&
        categoryProducts[selectedCategory]
    ) {

        products = [...categoryProducts[selectedCategory]];

    } else {

        products = Object.values(categoryProducts).flat();

    }

    if (
        selectedProduct &&
        !products.includes(selectedProduct)
    ) {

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
   ADD PRODUCT SUGGESTIONS
========================================= */

function updateProductOptions(
    selectedCategory = "",
    selectedProduct = "",
    showDropdown = true
) {

    const productInput = document.getElementById("productName");
    const dropdown = document.getElementById("productDropdown");

    populateProductSuggestions(
        productInput,
        dropdown,
        selectedCategory,
        selectedProduct,
        showDropdown
    );

}


/* =========================================
   UPDATE PRODUCT SUGGESTIONS
========================================= */

function updateUpdateProductOptions(
    selectedCategory = "",
    selectedProduct = "",
    showDropdown = true
) {

    const productInput = document.getElementById("updateProductName");
    const dropdown = document.getElementById("updateProductDropdown");

    populateProductSuggestions(
        productInput,
        dropdown,
        selectedCategory,
        selectedProduct,
        showDropdown
    );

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

    if (sectionId === "addSection") {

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

    if (!alertContainer) return;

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

    const messageElement =
        document.getElementById("confirmationMessage");

    const modalElement =
        document.getElementById("confirmationModal");

    if (!messageElement || !modalElement) return;

    messageElement.textContent = message;

    confirmationCallback = callback;

    const modal = bootstrap.Modal.getOrCreateInstance(modalElement);

    modal.show();

}


document.getElementById("confirmYesButton").addEventListener(
    "click",
    function() {

        const modalElement =
            document.getElementById("confirmationModal");

        const modal =
            bootstrap.Modal.getOrCreateInstance(modalElement);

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

    if (!productIdField) return;

    try {

        const nextId = await apiRequest(`${API_URL}/next-id`);

        productIdField.value = nextId;

    } catch (error) {

        console.error("Loading next product ID failed:", error);

        productIdField.value = "Unavailable";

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

        displayUpdateProductIdOptions();
        displayDeleteProductIdOptions();

        updateDashboard();

    } catch (error) {

        console.error("Loading products failed:", error);

        showAlert(error.message, "danger");

        const productTableBody =
            document.getElementById("productTableBody");

        const updateTableBody =
            document.getElementById("updateTableBody");

        const deleteTableBody =
            document.getElementById("deleteTableBody");

        if (productTableBody) {
            productTableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center text-danger">
                        Unable to load products.
                    </td>
                </tr>
            `;
        }

        if (updateTableBody) {
            updateTableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center text-danger">
                        Unable to load products.
                    </td>
                </tr>
            `;
        }

        if (deleteTableBody) {
            deleteTableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center text-danger">
                        Unable to load products.
                    </td>
                </tr>
            `;
        }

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

    const totalProductsElement =
        document.getElementById("totalProducts");

    const totalStockElement =
        document.getElementById("totalStock");

    const lowStockElement =
        document.getElementById("lowStockProducts");

    const inventoryValueElement =
        document.getElementById("inventoryValue");

    if (totalProductsElement) {
        totalProductsElement.textContent = totalProducts;
    }

    if (totalStockElement) {
        totalStockElement.textContent = totalStock;
    }

    if (lowStockElement) {
        lowStockElement.textContent = lowStockCount;
    }

    if (inventoryValueElement) {
        inventoryValueElement.textContent =
            formatPrice(inventoryValue);
    }

}


/* =========================================
   VIEW PRODUCTS TABLE
========================================= */

function displayProducts() {

    const tableBody = document.getElementById("productTableBody");

    if (!tableBody) return;

    if (allProducts.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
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
            </tr>
        `;

    }).join("");

}


/* =========================================
   UPDATE PRODUCTS TABLE
========================================= */

function displayUpdateProducts() {

    const tableBody = document.getElementById("updateTableBody");

    if (!tableBody) return;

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
   OLD DELETE TABLE - OPTIONAL
========================================= */

function displayDeleteProducts() {

    const tableBody = document.getElementById("deleteTableBody");

    if (!tableBody) return;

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
   UPDATE PRODUCT ID DROPDOWN
========================================= */

function displayUpdateProductIdOptions() {

    const dropdown =
        document.getElementById("updateProductIdDropdown");

    if (!dropdown) return;

    dropdown.innerHTML = "";

    if (allProducts.length === 0) {

        const noResults = document.createElement("div");

        noResults.className = "product-no-results";
        noResults.textContent = "No products available.";

        dropdown.appendChild(noResults);

        return;

    }

    allProducts.forEach(product => {

        const option = document.createElement("button");

        option.type = "button";
        option.className = "product-option";

        option.textContent =
            `${product.productId} – ${product.productName}`;

        option.addEventListener("click", function() {

            document.getElementById("updateProductId").value =
                product.productId;

            dropdown.classList.add("d-none");

            loadUpdateProductDetails(product.productId);

        });

        dropdown.appendChild(option);

    });

}


/* =========================================
   LOAD SELECTED UPDATE PRODUCT DETAILS
========================================= */

async function loadUpdateProductDetails(productId) {

    try {

        const product = await apiRequest(`${API_URL}/${productId}`);

        document.getElementById("updateProductId").value =
            product.productId;

        document.getElementById("updateCategory").value =
            product.category;

        document.getElementById("updateProductName").value =
            product.productName;

        document.getElementById("updatePrice").value =
            product.price;

        document.getElementById("updateQuantity").value =
            product.quantity;

        updateUpdateProductOptions(
            product.category,
            product.productName,
            false
        );

    } catch (error) {

        showAlert(error.message, "danger");

    }

}


/* =========================================
   DELETE PRODUCT FORM VISIBILITY
========================================= */

function setDeleteFormDetailsVisibility(showDetails) {

    const productIdInput =
        document.getElementById("deleteProductId");

    const productIdColumn = productIdInput?.parentElement?.parentElement;

    const detailFields = [
        "deleteCategory",
        "deleteProductName",
        "deleteQuantity",
        "deletePrice"
    ];

    // Center Product ID initially.
    if (productIdColumn) {

        if (showDetails) {
            productIdColumn.classList.remove("mx-auto");
        } else {
            productIdColumn.classList.add("mx-auto");
        }

    }

    // Hide or show the other form fields.
    detailFields.forEach(id => {

        const field = document.getElementById(id);

        if (field && field.parentElement) {

            field.parentElement.classList.toggle(
                "d-none",
                !showDetails
            );

        }

    });

    // Hide or show the warning.
    const warning = document.querySelector(
        "#deleteProductForm .delete-warning"
    );

    if (warning && warning.parentElement) {

        warning.parentElement.classList.toggle(
            "d-none",
            !showDetails
        );

    }

    // Hide or show Delete and Clear buttons.
    const formActions = document.querySelector(
        "#deleteProductForm .form-actions"
    );

    if (formActions) {

        formActions.classList.toggle(
            "d-none",
            !showDetails
        );

    }

}


/* =========================================
   DELETE PRODUCT ID DROPDOWN
========================================= */

function displayDeleteProductIdOptions() {

    const dropdown =
        document.getElementById("deleteProductIdDropdown");

    if (!dropdown) return;

    dropdown.innerHTML = "";

    if (allProducts.length === 0) {

        const noResults = document.createElement("div");

        noResults.className = "product-no-results";
        noResults.textContent = "No products available.";

        dropdown.appendChild(noResults);

        return;

    }

    allProducts.forEach(product => {

        const option = document.createElement("button");

        option.type = "button";
        option.className = "product-option";

        option.textContent =
            `${product.productId} – ${product.productName}`;

        option.addEventListener("click", async function() {

            document.getElementById("deleteProductId").value =
                product.productId;

            dropdown.classList.add("d-none");

            await loadDeleteProductDetails(product.productId);

        });

        dropdown.appendChild(option);

    });

}


/* =========================================
   LOAD SELECTED DELETE PRODUCT DETAILS
========================================= */

async function loadDeleteProductDetails(productId) {

    const deleteButton =
        document.getElementById("deleteSubmitButton");

    if (deleteButton) {
        deleteButton.disabled = true;
    }

    setDeleteFormDetailsVisibility(false);

    try {

        const product = await apiRequest(`${API_URL}/${productId}`);

        document.getElementById("deleteProductId").value =
            product.productId;

        document.getElementById("deleteCategory").value =
            product.category;

        document.getElementById("deleteProductName").value =
            product.productName;

        document.getElementById("deletePrice").value =
            product.price;

        document.getElementById("deleteQuantity").value =
            product.quantity;

        // Show complete form after details are loaded.
        setDeleteFormDetailsVisibility(true);

        if (deleteButton) {
            deleteButton.disabled = false;
        }

    } catch (error) {

        resetDeleteForm();

        showAlert(error.message, "danger");

    }

}


/* =========================================
   ADD PRODUCT SUGGESTION EVENTS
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


productInput.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        productDropdown.classList.add("d-none");

    }

});


/* =========================================
   UPDATE PRODUCT DROPDOWN EVENTS
========================================= */

const updateProductIdInput =
    document.getElementById("updateProductId");

const updateProductIdDropdown =
    document.getElementById("updateProductIdDropdown");

const updateProductNameInput =
    document.getElementById("updateProductName");

const updateProductDropdown =
    document.getElementById("updateProductDropdown");

const updateCategoryInput =
    document.getElementById("updateCategory");


updateProductIdInput.addEventListener("click", function() {

    displayUpdateProductIdOptions();

    updateProductIdDropdown.classList.remove("d-none");

});


updateProductNameInput.addEventListener("focus", function() {

    updateUpdateProductOptions(updateCategoryInput.value);

});


updateProductNameInput.addEventListener("input", function() {

    updateUpdateProductOptions(updateCategoryInput.value);

});


updateCategoryInput.addEventListener("change", function() {

    updateUpdateProductOptions(this.value);

});


updateProductNameInput.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        updateProductDropdown.classList.add("d-none");

    }

});


/* =========================================
   DELETE PRODUCT DROPDOWN EVENTS
========================================= */

const deleteProductIdInput =
    document.getElementById("deleteProductId");

const deleteProductIdDropdown =
    document.getElementById("deleteProductIdDropdown");


deleteProductIdInput.addEventListener("click", function() {

    displayDeleteProductIdOptions();

    deleteProductIdDropdown.classList.remove("d-none");

});


deleteProductIdInput.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        deleteProductIdDropdown.classList.add("d-none");

    }

});


/* =========================================
   CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener("click", function(event) {

    const clickedInsideSearch =
        event.target.closest("#productDropdown") ||
        event.target.closest("#productName") ||
        event.target.closest("#updateProductDropdown") ||
        event.target.closest("#updateProductName") ||
        event.target.closest("#updateProductIdDropdown") ||
        event.target.closest("#updateProductId") ||
        event.target.closest("#deleteProductIdDropdown") ||
        event.target.closest("#deleteProductId");

    if (!clickedInsideSearch) {

        productDropdown.classList.add("d-none");
        updateProductDropdown.classList.add("d-none");
        updateProductIdDropdown.classList.add("d-none");
        deleteProductIdDropdown.classList.add("d-none");

    }

});


/* =========================================
   ADD PRODUCT FORM SUBMISSION
========================================= */

document.getElementById("productForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        showConfirmation(
            "Are you sure you want to add this product?",
            saveProduct
        );

    }
);


/* =========================================
   SAVE NEW PRODUCT
========================================= */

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


    if (!product.category) {

        showAlert("Please select a category.", "warning");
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

        await apiRequest(API_URL, {

            method: "POST",

            body: JSON.stringify(product)

        });

        showAlert("Product added successfully!");

        resetForm();

        await loadProducts();

        showSection("homeSection");

    } catch (error) {

        showAlert(error.message, "danger");

    }

}


/* =========================================
   UPDATE PRODUCT FORM SUBMISSION
========================================= */

document.getElementById("updateProductForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const productId =
            document.getElementById("updateProductId").value.trim();

        if (!productId) {

            showAlert("Please select a product ID.", "warning");
            return;

        }

        showConfirmation(
            "Are you sure you want to update this product?",
            saveUpdatedProduct
        );

    }
);


/* =========================================
   SAVE UPDATED PRODUCT
========================================= */

async function saveUpdatedProduct() {

    const productId =
        document.getElementById("updateProductId").value.trim();

    const product = {

        productName:
            document.getElementById("updateProductName").value.trim(),

        category:
            document.getElementById("updateCategory").value.trim(),

        price:
            Number(document.getElementById("updatePrice").value),

        quantity:
            Number(document.getElementById("updateQuantity").value)

    };


    if (!productId) {

        showAlert("Please select a product ID.", "warning");
        return;

    }


    if (!product.productName) {

        showAlert("Please enter a product name.", "warning");
        return;

    }


    if (!product.category) {

        showAlert("Please select a category.", "warning");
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

        await apiRequest(`${API_URL}/${productId}`, {

            method: "PUT",

            body: JSON.stringify(product)

        });

        showAlert("Product updated successfully!");

        resetUpdateForm();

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

        document.getElementById("updateProductId").value =
            product.productId;

        document.getElementById("updateCategory").value =
            product.category;

        document.getElementById("updateProductName").value =
            product.productName;

        document.getElementById("updatePrice").value =
            product.price;

        document.getElementById("updateQuantity").value =
            product.quantity;

        updateUpdateProductOptions(
            product.category,
            product.productName,
            false
        );

        showSection("updateSection");

    } catch (error) {

        showAlert(error.message, "danger");

    }

}


/* =========================================
   RESET ADD PRODUCT FORM
========================================= */

function resetForm() {

    document.getElementById("productForm").reset();

    document.getElementById("productId").value = "";

    productDropdown.innerHTML = "";

    productDropdown.classList.add("d-none");

    loadNextProductId();

}


/* =========================================
   RESET UPDATE PRODUCT FORM
========================================= */

function resetUpdateForm() {

    document.getElementById("updateProductForm").reset();

    document.getElementById("updateProductId").value = "";

    updateProductIdDropdown.classList.add("d-none");

    updateProductDropdown.innerHTML = "";

    updateProductDropdown.classList.add("d-none");

}


/* =========================================
   RESET DELETE PRODUCT FORM
========================================= */

function resetDeleteForm() {

    const deleteForm =
        document.getElementById("deleteProductForm");

    if (deleteForm) {
        deleteForm.reset();
    }

    document.getElementById("deleteProductId").value = "";

    document.getElementById("deleteCategory").value = "";

    document.getElementById("deleteProductName").value = "";

    document.getElementById("deletePrice").value = "";

    document.getElementById("deleteQuantity").value = "";

    document.getElementById("deleteProductIdDropdown")
        .classList.add("d-none");

    document.getElementById("deleteSubmitButton").disabled = true;

    // Return to initial Product ID-only view.
    setDeleteFormDetailsVisibility(false);

}


/* =========================================
   DELETE FORM SUBMISSION
========================================= */

document.getElementById("deleteProductForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const productId =
            document.getElementById("deleteProductId").value.trim();

        if (!productId) {

            showAlert("Please select a product ID.", "warning");
            return;

        }

        if (document.getElementById("deleteSubmitButton").disabled) {
            return;
        }

        showConfirmation(
            `Are you sure you want to delete product ID ${productId}?`,
            deleteSelectedProduct
        );

    }
);


/* =========================================
   DELETE SELECTED PRODUCT FROM FORM
========================================= */

async function deleteSelectedProduct() {

    const productId =
        document.getElementById("deleteProductId").value.trim();

    if (!productId) {

        showAlert("Please select a product ID.", "warning");
        return;

    }

    try {

        await apiRequest(`${API_URL}/${productId}`, {

            method: "DELETE"

        });

        showAlert("Product deleted successfully!");

        resetDeleteForm();

        await loadProducts();

    } catch (error) {

        showAlert(error.message, "danger");

    }

}


/* =========================================
   DELETE PRODUCT FROM VIEW TABLE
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
   REPORT SLIDER
========================================= */

const reportSlides = document.querySelectorAll(".report-slide");

let currentReportSlide = 0;

function showReportSlide(index) {

    if (reportSlides.length === 0) return;

    reportSlides.forEach(slide => {
        slide.classList.add("d-none");
    });

    currentReportSlide = index;

    reportSlides[currentReportSlide].classList.remove("d-none");

    document.getElementById("reportSlideNumber").textContent =
        `${currentReportSlide + 1} / ${reportSlides.length}`;

}

const reportPreviousButton =
    document.getElementById("reportPreviousButton");

const reportNextButton =
    document.getElementById("reportNextButton");

if (reportPreviousButton && reportNextButton) {

    reportPreviousButton.addEventListener("click", function() {

        const previousIndex =
            (currentReportSlide - 1 + reportSlides.length) %
            reportSlides.length;

        showReportSlide(previousIndex);

    });

    reportNextButton.addEventListener("click", function() {

        const nextIndex =
            (currentReportSlide + 1) % reportSlides.length;

        showReportSlide(nextIndex);

    });

}

// Display the first report initially.
showReportSlide(0);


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

        const category =
            document.getElementById("reportCategory").value.trim();

        if (!category) {

            showAlert("Please select a category.", "warning");
            return;

        }

        await generateReport(
            `${API_URL}/reports/category?category=${encodeURIComponent(category)}`,
            `Products in category: ${category}`
        );

    }
);


/* =========================================
   TOP STOCK REPORT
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

    if (!tableBody) return;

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
   PRINT REPORT RESULTS
========================================= */

const printReportButton =
    document.getElementById("printReportButton");


if (printReportButton) {

    printReportButton.addEventListener("click", function() {

        const reportTable =
            document.querySelector("#reportTableBody")?.closest("table");

        const reportTitleElement =
            document.getElementById("reportTitle");

        if (!reportTable || !reportTitleElement) {

            showAlert(
                "Report results are not available to print.",
                "warning"
            );

            return;

        }

        const printWindow =
            window.open("", "_blank", "width=900,height=650");

        if (!printWindow) {

            showAlert(
                "Please allow pop-ups to print the report.",
                "warning"
            );

            return;

        }

        const reportTitle = escapeHTML(
            reportTitleElement.textContent || "Inventory Report"
        );

        printWindow.document.open();

        printWindow.document.write(`
            <!DOCTYPE html>
            <html lang="en">

            <head>
                <meta charset="UTF-8">

                <title>${reportTitle}</title>

                <style>

                    body {
                        font-family: Arial, sans-serif;
                        padding: 30px;
                        color: #302d40;
                    }

                    h2 {
                        text-align: center;
                        margin-bottom: 25px;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                    }

                    th, td {
                        border: 1px solid #ddd;
                        padding: 10px;
                        text-align: left;
                    }

                    th {
                        background: #f2eef8;
                    }

                    @media print {

                        body {
                            padding: 0;
                        }

                    }

                </style>

            </head>

            <body>

                <h2>${reportTitle}</h2>

                ${reportTable.outerHTML}

            </body>

            </html>
        `);

        printWindow.document.close();

        printWindow.focus();

        printWindow.print();

        printWindow.close();

    });

}


/* =========================================
   REFRESH PRODUCTS
========================================= */

document.getElementById("refreshButton").addEventListener(
    "click",
    loadProducts
);


/* =========================================
   CLEAR ADD PRODUCT FORM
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
   CLEAR UPDATE PRODUCT FORM
========================================= */

document.getElementById("updateClearButton").addEventListener(
    "click",
    function() {

        showConfirmation(
            "Are you sure you want to clear the update form?",
            resetUpdateForm
        );

    }
);


/* =========================================
   CLEAR DELETE PRODUCT FORM
========================================= */

document.getElementById("deleteClearButton").addEventListener(
    "click",
    function() {

        resetDeleteForm();

    }
);


/* =========================================
   INITIALIZE APPLICATION
========================================= */

document.addEventListener("DOMContentLoaded", function() {

    // Start with only Product ID visible.
    const deleteHeading = document.querySelector(
        "#deleteSection .page-heading"
    );

    if (deleteHeading) {
        deleteHeading.classList.add("text-center");
    }

    resetDeleteForm();

    loadProducts();

    loadNextProductId();

});