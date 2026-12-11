
/* ==========================================
   NBSC IGP ONLINE CHECKER
   Front-End JavaScript
========================================== */

"use strict";

/* DEMO LOGIN */
const DEMO_ACCOUNT = {
    studentId: "2026001",
    password: "student123",
    name: "NBSC Student"
};

let currentStudent = null;

const $ = (id) => document.getElementById(id);

/* ==========================================
   PRODUCT DATABASE (SAMPLE DATA)
========================================== */

const products = [
    {
        id: 1,
        name: "School Uniform",
        category: "Uniform",
        gender: ["Male", "Female"],
        price: 450,
        sizes: ["XS", "S", "M", "L", "XL"],
        stock: 15,
        image: "images/uniform.png"
    },
    {
        id: 2,
        name: "PE Uniform",
        category: "PE Uniform",
        gender: ["Unisex"],
        price: 350,
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: 10,
        image: "images/pe-uniform.png"
    },
    {
        id: 3,
        name: "NBSC Jacket",
        category: "Jacket",
        gender: ["Unisex"],
        price: 850,
        sizes: ["S", "M", "L", "XL"],
        stock: 8,
        image: "images/jacket.png"
    },
    {
        id: 4,
        name: "NSTP Polo Shirt",
        category: "NSTP",
        gender: ["Male", "Female"],
        price: 300,
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: 12,
        image: "images/nstp-polo.png"
    },
    {
        id: 5,
        name: "NBSC Bull Cap",
        category: "Accessories",
        gender: ["Unisex"],
        price: 150,
        sizes: ["One Size"],
        stock: 20,
        image: "images/bullcap.png"
    },
    {
        id: 6,
        name: "NBSC Sling",
        category: "Accessories",
        gender: ["Unisex"],
        price: 100,
        sizes: ["One Size"],
        stock: 0,
        image: "images/sling.png"
    },
    {
        id: 7,
        name: "NBSC Logo",
        category: "Accessories",
        gender: ["Unisex"],
        price: 50,
        sizes: ["One Size"],
        stock: 25,
        image: "images/logo (2).png"
    }
];

/* ==========================================
   HELPER FUNCTIONS
========================================== */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function money(value) {
    return "₱" + Number(value).toLocaleString("en-PH");
}

function availability(product) {
    return product.stock > 0 ? "Available" : "Out of Stock";
}

function genderLabel(product) {
    return product.gender.join(" / ");
}

function getRequests() {
    try {
        const data = JSON.parse(
            localStorage.getItem("nbscRequests") || "[]"
        );

        return Array.isArray(data) ? data : [];

    } catch {
        return [];
    }
}

function saveRequests(requests) {
    localStorage.setItem(
        "nbscRequests",
        JSON.stringify(requests)
    );
}

function studentRequests() {
    if (!currentStudent) return [];

    return getRequests().filter(
        item => item.studentId === currentStudent.studentId
    );
}

function imageMarkup(product, extraClass = "") {
    return `
        <img
            class="${extraClass}"
            src="${escapeHTML(product.image)}"
            alt="${escapeHTML(product.name)}"
            onerror="this.onerror=null;this.src='https://placehold.co/500x350/f0f2f5/142d4e?text=NBSC+Merchandise'"
        >
    `;
}

/* ==========================================
   STUDENT LOGIN
========================================== */

$("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const studentId = $("studentId").value.trim();
    const password = $("password").value;

    $("loginError").textContent = "";

    if (!studentId || !password) {
        $("loginError").textContent =
            "Please enter your Student ID and password.";

        return;
    }

    if (
        studentId !== DEMO_ACCOUNT.studentId ||
        password !== DEMO_ACCOUNT.password
    ) {
        $("loginError").textContent =
            "Incorrect Student ID or password.";

        return;
    }

    currentStudent = {
        studentId: DEMO_ACCOUNT.studentId,
        name: DEMO_ACCOUNT.name
    };

    localStorage.setItem(
        "nbscStudent",
        JSON.stringify(currentStudent)
    );

    showWebsite();
});

/* RESTORE LOGIN */

function restoreSession() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("nbscStudent") || "null"
        );

        if (
            saved &&
            saved.studentId === DEMO_ACCOUNT.studentId
        ) {
            currentStudent = saved;
            showWebsite();
        }

    } catch {
        localStorage.removeItem("nbscStudent");
    }
}

/* SHOW WEBSITE */

function showWebsite() {

    $("loginPage").classList.add("hidden");
    $("mainWebsite").classList.remove("hidden");

    $("studentName").textContent = currentStudent.name;

    $("fullName").value = currentStudent.name;
    $("orderStudentId").value = currentStudent.studentId;

    $("orderForm").classList.remove("hidden");
    $("orderSuccess").classList.add("hidden");

    loadOrderProducts();

    updateDashboard();
    renderFeaturedProducts();
    renderProducts();
    renderHistory();

    showPage("dashboard");
}

/* ==========================================
   LOGOUT
========================================== */

$("logoutBtn").addEventListener("click", function() {

    if (!confirm("Are you sure you want to log out?")) {
        return;
    }

    localStorage.removeItem("nbscStudent");

    currentStudent = null;

    $("mainWebsite").classList.add("hidden");
    $("loginPage").classList.remove("hidden");

    $("loginForm").reset();
    $("loginError").textContent = "";
});

/* ==========================================
   NAVIGATION
========================================== */

function showPage(pageName) {

    const pages = [
        "dashboard",
        "products",
        "order",
        "history"
    ];

    pages.forEach(id => {
        $(id).classList.add("hidden");
    });

    $(pageName).classList.remove("hidden");

    document.querySelectorAll(".nav-link").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );

    });

    $("navigation").classList.remove("show");

    if (pageName === "history") {
        renderHistory();
    }

    if (pageName === "dashboard") {
        updateDashboard();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.querySelectorAll(".nav-link").forEach(button => {

    button.addEventListener("click", function() {
        showPage(this.dataset.page);
    });

});

document.querySelectorAll("[data-go]").forEach(button => {

    button.addEventListener("click", function() {
        showPage(this.dataset.go);
    });

});

$("menuToggle").addEventListener("click", function() {
    $("navigation").classList.toggle("show");
});

/* ==========================================
   PRODUCT CATALOG
========================================== */

function productCard(product) {

    const statusClass =
        product.stock > 0 ? "available" : "out";

    return `
        <article class="product-card">

            <div class="product-image">

                ${imageMarkup(product)}

                <span class="status ${statusClass}">
                    ${availability(product)}
                </span>

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${escapeHTML(product.category)}
                </span>

                <h3>${escapeHTML(product.name)}</h3>

                <div class="product-price">
                    ${money(product.price)}
                </div>

                <p>
                    <strong>Gender:</strong>
                    ${escapeHTML(genderLabel(product))}
                </p>

                <p>
                    <strong>Sizes:</strong>
                    ${product.sizes.map(escapeHTML).join(", ")}
                </p>

                <p>
                    <strong>Stock:</strong>
                    ${product.stock}
                </p>

                <button
                    class="btn primary-btn"
                    type="button"
                    data-product-id="${product.id}"
                >
                    View Details
                </button>

            </div>

        </article>
    `;
}

/* DISPLAY ALL PRODUCTS */

function renderProducts(list = products) {

    $("productCount").textContent =
        `${list.length} merchandise item(s) found`;

    if (list.length === 0) {

        $("productContainer").innerHTML = `
            <div class="empty-state">
                <div>🔍</div>
                <h2>No Products Found</h2>
                <p>Try changing your search or filters.</p>
            </div>
        `;

        return;
    }

    $("productContainer").innerHTML =
        list.map(productCard).join("");
}

/* FEATURED PRODUCTS */

function renderFeaturedProducts() {

    $("featuredProducts").innerHTML =
        products
            .filter(product => product.stock > 0)
            .slice(0, 3)
            .map(productCard)
            .join("");
}

/* ==========================================
   SEARCH AND FILTER
========================================== */

function filterProducts() {

    const search = $("searchInput")
        .value.trim().toLowerCase();

    const category = $("categoryFilter").value;
    const gender = $("genderFilter").value;
    const size = $("sizeFilter").value;
    const stock = $("availabilityFilter").value;

    const filtered = products.filter(product => {

        const matchSearch =
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search);

        const matchCategory =
            category === "All" ||
            product.category === category;

        const matchGender =
            gender === "All" ||
            product.gender.includes(gender);

        const matchSize =
            size === "All" ||
            product.sizes.includes(size);

        const matchStock =
            stock === "All" ||
            availability(product) === stock;

        return (
            matchSearch &&
            matchCategory &&
            matchGender &&
            matchSize &&
            matchStock
        );

    });

    renderProducts(filtered);
}

[
    "searchInput",
    "categoryFilter",
    "genderFilter",
    "sizeFilter",
    "availabilityFilter"
].forEach(id => {

    $(id).addEventListener("input", filterProducts);
    $(id).addEventListener("change", filterProducts);

});

/* ==========================================
   PRODUCT DETAILS
========================================== */

function openProductDetails(id) {

    const product = products.find(
        item => item.id === id
    );

    if (!product) return;

    const statusClass =
        product.stock > 0 ? "available" : "out";

    $("modalDetails").innerHTML = `

        ${imageMarkup(product, "modal-image")}

        <h2>${escapeHTML(product.name)}</h2>

        <p>
            <strong>Category:</strong>
            ${escapeHTML(product.category)}
        </p>

        <p>
            <strong>Gender:</strong>
            ${escapeHTML(genderLabel(product))}
        </p>

        <div class="product-price">
            ${money(product.price)}
        </div>

        <p>
            <strong>Available sizes:</strong>
            ${product.sizes.map(escapeHTML).join(", ")}
        </p>

        <p>
            <strong>Stock quantity:</strong>
            ${product.stock}
        </p>

        <p>
            <strong>Availability:</strong>
            <span class="status ${statusClass}">
                ${availability(product)}
            </span>
        </p>

        <br>

        <button
            class="btn primary-btn"
            id="requestProductBtn"
            type="button"
        >
            Request This Item
        </button>

    `;

    $("productModal").style.display = "flex";

    $("requestProductBtn").addEventListener("click", function() {

        $("productModal").style.display = "none";

        openOrderForm(product.id);

    });
}

/* PRODUCT BUTTON EVENTS */

document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-product-id]");

    if (button) {

        openProductDetails(
            Number(button.dataset.productId)
        );

    }

});

/* CLOSE MODAL */

$("closeModal").addEventListener("click", function() {
    $("productModal").style.display = "none";
});

$("productModal").addEventListener("click", function(event) {

    if (event.target === $("productModal")) {
        $("productModal").style.display = "none";
    }

});

/* ==========================================
   DASHBOARD STATISTICS
========================================== */

function updateDashboard() {

    $("totalProducts").textContent =
        products.length;

    $("availableProducts").textContent =
        products.filter(p => p.stock > 0).length;

    $("outProducts").textContent =
        products.filter(p => p.stock === 0).length;

    $("myRequests").textContent =
        studentRequests().length;
}

/* ==========================================
   ORDER FORM
========================================== */

function fillSelect(select, placeholder, values) {

    select.innerHTML =
        `<option value="">${placeholder}</option>`;

    values.forEach(value => {

        const option = document.createElement("option");

        option.value = value;
        option.textContent = value;

        select.appendChild(option);

    });
}

/* LOAD PRODUCT OPTIONS */

function loadOrderProducts() {

    const itemSelect = $("itemName");

    itemSelect.innerHTML =
        '<option value="">Select merchandise</option>';

    products.forEach(product => {

        const option = document.createElement("option");

        option.value = String(product.id);
        option.textContent = product.name;

        itemSelect.appendChild(option);

    });

    itemSelect.onchange = updateOrderOptions;

    updateOrderOptions();
}

/* UPDATE GENDER AND SIZE OPTIONS */

function updateOrderOptions() {

    const product = products.find(
        p => p.id === Number($("itemName").value)
    );

    fillSelect(
        $("preferredGender"),
        "Select gender",
        product ? product.gender : []
    );

    fillSelect(
        $("preferredSize"),
        "Select size",
        product ? product.sizes : []
    );
}

/* OPEN ORDER FORM WITH SELECTED ITEM */

function openOrderForm(productId) {

    resetOrderForm();

    showPage("order");

    $("itemName").value = String(productId);

    updateOrderOptions();
}

/* RESET FORM */

function resetOrderForm() {

    $("orderForm").reset();

    $("orderForm").classList.remove("hidden");

    $("orderSuccess").classList.add("hidden");

    $("fullName").value =
        currentStudent ? currentStudent.name : "";

    $("orderStudentId").value =
        currentStudent ? currentStudent.studentId : "";

    $("orderError").textContent = "";

    loadOrderProducts();
}

/* ==========================================
   FORM VALIDATION AND SUBMISSION
========================================== */

$("orderForm").addEventListener("submit", function(event) {

    event.preventDefault();

    $("orderError").textContent = "";

    const fullName = $("fullName").value.trim();

    const studentId = $("orderStudentId").value.trim();

    const contact = $("contact").value.trim();

    const email = $("email").value.trim();

    const requestType = $("requestType").value;

    const product = products.find(
        p => p.id === Number($("itemName").value)
    );

    const gender = $("preferredGender").value;

    const size = $("preferredSize").value;

    const quantity = Number($("quantity").value);

    const message = $("message").value.trim();

    /* CHECK REQUIRED INFORMATION */

    if (fullName.length < 2) {
        return showOrderError("Please enter your full name.");
    }

    if (
        !currentStudent ||
        studentId !== currentStudent.studentId
    ) {
        return showOrderError(
            "Student ID must match the logged-in account."
        );
    }

    if (!/^09\d{9}$/.test(contact)) {
        return showOrderError(
            "Enter a valid 11-digit mobile number beginning with 09."
        );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return showOrderError(
            "Enter a valid email address."
        );
    }

    if (!requestType) {
        return showOrderError(
            "Please select a request type."
        );
    }

    if (!product) {
        return showOrderError(
            "Please select an item."
        );
    }

    if (!product.gender.includes(gender)) {
        return showOrderError(
            "Please select a valid gender option for this item."
        );
    }

    if (!product.sizes.includes(size)) {
        return showOrderError(
            "Please select a valid size for this item."
        );
    }

    if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 20
    ) {
        return showOrderError(
            "Quantity must be from 1 to 20."
        );
    }

    if (
        requestType === "Order Request" &&
        product.stock < quantity
    ) {
        return showOrderError(
            "There is not enough stock. You may submit an inquiry instead."
        );
    }

    /* GENERATE REFERENCE NUMBER */

    const reference =
        "IGP-" + Date.now().toString().slice(-8);

    /* CREATE REQUEST */

    const request = {

        reference: reference,

        fullName: fullName,

        studentId: studentId,

        contact: contact,

        email: email,

        requestType: requestType,

        item: product.name,

        itemId: product.id,

        gender: gender,

        size: size,

        quantity: quantity,

        message: message,

        date: new Date().toLocaleDateString("en-PH"),

        status: "Pending"

    };

    /* SAVE REQUEST */

    const requests = getRequests();

    requests.push(request);

    saveRequests(requests);

    /* SHOW SUCCESS */

    showSuccess(request);

    updateDashboard();

});

/* ERROR MESSAGE */

function showOrderError(message) {

    $("orderError").textContent = message;

}

/* ==========================================
   SUCCESS MESSAGE
========================================== */

function showSuccess(request) {

    $("orderForm").classList.add("hidden");

    $("orderSuccess").classList.remove("hidden");

    $("orderSuccess").innerHTML = `

        <div class="success-box">

            <div class="success-icon">✓</div>

            <h2>Request Saved Successfully!</h2>

            <p>Your request has been saved in this browser.</p>

            <div class="reference-box">

                <small>REFERENCE NUMBER</small>

                <h2>
                    ${escapeHTML(request.reference)}
                </h2>

            </div>

            <p>
                <strong>Item:</strong>
                ${escapeHTML(request.item)}
            </p>

            <p>
                <strong>Gender:</strong>
                ${escapeHTML(request.gender)}
            </p>

            <p>
                <strong>Size:</strong>
                ${escapeHTML(request.size)}
            </p>

            <p>
                <strong>Quantity:</strong>
                ${request.quantity}
            </p>

            <p>
                <strong>Type:</strong>
                ${escapeHTML(request.requestType)}
            </p>

            <p>
                <strong>Status:</strong>
                <span class="status pending">Pending</span>
            </p>

            <p class="muted">
                Prototype notice: this request has not
                been sent to the actual IGP office.
            </p>

            <br>

            <button
                class="btn primary-btn"
                id="viewHistoryBtn"
                type="button"
            >
                View My Requests
            </button>

            <button
                class="btn primary-btn"
                id="anotherRequestBtn"
                type="button"
            >
                Submit Another Request
            </button>

        </div>

    `;

    $("viewHistoryBtn").addEventListener("click", function() {

        resetOrderForm();

        showPage("history");

    });

    $("anotherRequestBtn").addEventListener("click", function() {

        resetOrderForm();

        showPage("order");

    });

}

/* ==========================================
   REQUEST HISTORY
========================================== */

function renderHistory() {

    if (!currentStudent) return;

    const requests = studentRequests();

    $("historyTable").innerHTML = "";

    if (requests.length === 0) {

        $("emptyHistory").classList.remove("hidden");

        return;
    }

    $("emptyHistory").classList.add("hidden");

    $("historyTable").innerHTML =

        requests.slice().reverse().map(request => `

            <tr>

                <td>
                    ${escapeHTML(request.reference)}
                </td>

                <td>
                    ${escapeHTML(request.item)}
                </td>

                <td>
                    ${escapeHTML(request.gender)}
                </td>

                <td>
                    ${escapeHTML(request.size)}
                </td>

                <td>
                    ${request.quantity}
                </td>

                <td>
                    ${escapeHTML(request.requestType)}
                </td>

                <td>
                    ${escapeHTML(request.date)}
                </td>

                <td>
                    <span class="status pending">
                        ${escapeHTML(request.status)}
                    </span>
                </td>

            </tr>

        `).join("");

}

/* ==========================================
   START WEBSITE
========================================== */

restoreSession();
