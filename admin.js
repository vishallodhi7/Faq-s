/* ==========================================
   YOURSCARR FAQ CMS
   ADMIN.JS - PART 1
========================================== */

const STORAGE_FAQS = "yourscarr_faqs";
const STORAGE_CATEGORIES = "yourscarr_categories";
const STORAGE_HISTORY = "yourscarr_history";

/* ==========================================
   DEFAULT DATA
========================================== */

const defaultCategories = [
    {
        id: 1,
        name: "Home Page"
    },
    {
        id: 2,
        name: "GPS"
    },
    {
        id: 3,
        name: "Become Host"
    }
];

const defaultFaqs = [
    {
        id: 1,
        question: "How do I book a car?",
        answer: "Select dates, complete KYC and make payment.",
        categoryId: 1,
        status: "Published",
        order: 1,
        views: 320,
        updated: new Date().toLocaleDateString()
    },
    {
        id: 2,
        question: "How does GPS tracking work?",
        answer: "GPS allows real-time vehicle tracking.",
        categoryId: 2,
        status: "Published",
        order: 2,
        views: 180,
        updated: new Date().toLocaleDateString()
    },
    {
        id: 3,
        question: "How can I become a host?",
        answer: "Upload vehicle documents and complete verification.",
        categoryId: 3,
        status: "Draft",
        order: 3,
        views: 90,
        updated: new Date().toLocaleDateString()
    }
];

/* ==========================================
   INITIALIZE STORAGE
========================================== */

function initializeStorage() {

    if (!localStorage.getItem(STORAGE_CATEGORIES)) {
        localStorage.setItem(
            STORAGE_CATEGORIES,
            JSON.stringify(defaultCategories)
        );
    }

    if (!localStorage.getItem(STORAGE_FAQS)) {
        localStorage.setItem(
            STORAGE_FAQS,
            JSON.stringify(defaultFaqs)
        );
    }

    if (!localStorage.getItem(STORAGE_HISTORY)) {
        localStorage.setItem(
            STORAGE_HISTORY,
            JSON.stringify([])
        );
    }
}

/* ==========================================
   STORAGE HELPERS
========================================== */

function getFaqs() {
    return JSON.parse(
        localStorage.getItem(STORAGE_FAQS)
    ) || [];
}

function saveFaqs(data) {
    localStorage.setItem(
        STORAGE_FAQS,
        JSON.stringify(data)
    );
}

function getCategories() {
    return JSON.parse(
        localStorage.getItem(STORAGE_CATEGORIES)
    ) || [];
}

function saveCategories(data) {
    localStorage.setItem(
        STORAGE_CATEGORIES,
        JSON.stringify(data)
    );
}

function getHistory() {
    return JSON.parse(
        localStorage.getItem(STORAGE_HISTORY)
    ) || [];
}

function saveHistory(data) {
    localStorage.setItem(
        STORAGE_HISTORY,
        JSON.stringify(data)
    );
}

/* ==========================================
   HISTORY LOGGER
========================================== */

function addHistory(action) {

    const history = getHistory();

    history.unshift({
        action,
        user: "Vishal",
        date: new Date().toLocaleString()
    });

    saveHistory(history);
}

/* ==========================================
   DOM ELEMENTS
========================================== */

const faqModal = document.getElementById("faqModal");
const categoryModal = document.getElementById("categoryModal");

const addFaqBtn = document.getElementById("addFaqBtn");
const addCategoryBtn = document.getElementById("addCategoryBtn");

/* ==========================================
   MODAL HANDLING
========================================== */

addFaqBtn.addEventListener("click", () => {

    document.getElementById("faqForm").reset();

    document.getElementById("faqId").value = "";

    faqModal.classList.add("show");

});

addCategoryBtn.addEventListener("click", () => {

    document.getElementById("categoryForm").reset();

    document.getElementById("categoryId").value = "";

    categoryModal.classList.add("show");

});

document.querySelectorAll(".closeModal")
.forEach(btn => {

    btn.addEventListener("click", () => {

        faqModal.classList.remove("show");

    });

});

document.querySelectorAll(".closeCategoryModal")
.forEach(btn => {

    btn.addEventListener("click", () => {

        categoryModal.classList.remove("show");

    });

});

window.addEventListener("click", (e) => {

    if (e.target === faqModal) {
        faqModal.classList.remove("show");
    }

    if (e.target === categoryModal) {
        categoryModal.classList.remove("show");
    }

});

/* ==========================================
   DASHBOARD COUNTERS
========================================== */

function updateDashboard() {

    const faqs = getFaqs();

    const categories = getCategories();

    const totalFaqs = faqs.length;

    const activeFaqs = faqs.filter(
        item => item.status === "Published"
    ).length;

    const draftFaqs = faqs.filter(
        item => item.status === "Draft"
    ).length;

    document.getElementById("totalFaqs").textContent =
        totalFaqs;

    document.getElementById("activeFaqs").textContent =
        activeFaqs;

    document.getElementById("draftFaqs").textContent =
        draftFaqs;

    document.getElementById("totalCategories").textContent =
        categories.length;
}

/* ==========================================
   CATEGORY RENDERING
========================================== */

function renderCategories() {

    const categories = getCategories();

    const categoryGrid =
        document.getElementById("categoryGrid");

    const categorySelect =
        document.getElementById("faqCategory");

    const categoryFilter =
        document.getElementById("categoryFilter");

    categoryGrid.innerHTML = "";

    categorySelect.innerHTML = "";

    categoryFilter.innerHTML =
        `<option value="">All Categories</option>`;

    categories.forEach(category => {

        /* category cards */

        categoryGrid.innerHTML += `
        <div class="category-card">

            <h4>${category.name}</h4>

            <div class="category-actions">

                <button
                    class="action-btn edit-btn"
                    onclick="editCategory(${category.id})"
                >
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button
                    class="action-btn delete-btn"
                    onclick="deleteCategory(${category.id})"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        </div>
        `;

        /* add FAQ dropdown */

        categorySelect.innerHTML += `
            <option value="${category.id}">
                ${category.name}
            </option>
        `;

        /* filter dropdown */

        categoryFilter.innerHTML += `
            <option value="${category.id}">
                ${category.name}
            </option>
        `;

    });

}

/* ==========================================
   CATEGORY CRUD
========================================== */

document
.getElementById("categoryForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const categories = getCategories();

    const id =
        document.getElementById("categoryId").value;

    const name =
        document.getElementById("categoryName").value;

    if(id){

        const index =
            categories.findIndex(
                c => c.id == id
            );

        categories[index].name = name;

        addHistory(
            `Updated category "${name}"`
        );

    }else{

        categories.push({
            id: Date.now(),
            name
        });

        addHistory(
            `Created category "${name}"`
        );
    }

    saveCategories(categories);

    renderCategories();

    updateDashboard();

    categoryModal.classList.remove("show");

});

/* ==========================================
   EDIT CATEGORY
========================================== */

function editCategory(id){

    const categories = getCategories();

    const category =
        categories.find(
            c => c.id == id
        );

    document.getElementById("categoryId").value =
        category.id;

    document.getElementById("categoryName").value =
        category.name;

    categoryModal.classList.add("show");

}

/* ==========================================
   DELETE CATEGORY
========================================== */

function deleteCategory(id){

    if(
        !confirm(
            "Delete this category?"
        )
    ){
        return;
    }

    let categories = getCategories();

    const category =
        categories.find(
            c => c.id == id
        );

    categories =
        categories.filter(
            c => c.id != id
        );

    saveCategories(categories);

    addHistory(
        `Deleted category "${category.name}"`
    );

    renderCategories();

    updateDashboard();
}

/* ==========================================
   INITIAL LOAD
========================================== */

initializeStorage();

renderCategories();

updateDashboard();
/* ==========================================
   FAQ TABLE RENDERING
========================================== */

function getCategoryName(categoryId){

    const categories = getCategories();

    const category = categories.find(
        c => Number(c.id) === Number(categoryId)
    );

    return category ? category.name : "Unknown";

}

/* ==========================================
   RENDER FAQ TABLE
========================================== */

function renderFaqTable(){

    const tbody =
        document.getElementById("faqTableBody");

    const searchText =
        document.getElementById("faqSearch")
        ?.value
        ?.toLowerCase() || "";

    const categoryFilter =
        document.getElementById("categoryFilter")
        ?.value || "";

    const statusFilter =
        document.getElementById("statusFilter")
        ?.value || "";

    let faqs = getFaqs();

    /* Search */

    if(searchText){

        faqs = faqs.filter(faq =>

            faq.question
            .toLowerCase()
            .includes(searchText)

            ||

            faq.answer
            .toLowerCase()
            .includes(searchText)

        );

    }

    /* Category Filter */

    if(categoryFilter){

        faqs = faqs.filter(
            faq =>
            String(faq.categoryId) ===
            String(categoryFilter)
        );

    }

    /* Status Filter */

    if(statusFilter){

        faqs = faqs.filter(
            faq =>
            faq.status === statusFilter
        );

    }

    /* Sort by Display Order */

    faqs.sort(
        (a,b)=>
        Number(a.order) -
        Number(b.order)
    );

    tbody.innerHTML = "";

    if(faqs.length === 0){

        tbody.innerHTML = `
        <tr>
            <td colspan="6"
                style="
                text-align:center;
                padding:40px;">
                No FAQs Found
            </td>
        </tr>
        `;

        return;
    }

    faqs.forEach(faq => {

        tbody.innerHTML += `

        <tr>

            <td>${faq.id}</td>

            <td>
                ${faq.question}
            </td>

            <td>
                ${getCategoryName(
                    faq.categoryId
                )}
            </td>

            <td>

                <span class="
                    status
                    ${faq.status.toLowerCase()}
                ">
                    ${faq.status}
                </span>

            </td>

            <td>
                ${faq.updated}
            </td>

            <td>

                <button
                    class="action-btn edit-btn"
                    onclick="editFaq(${faq.id})"
                >
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button
                    class="action-btn delete-btn"
                    onclick="deleteFaq(${faq.id})"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>

            </td>

        </tr>

        `;

    });

}

/* ==========================================
   FAQ FORM SUBMIT
========================================== */

document
.getElementById("faqForm")
.addEventListener(
"submit",
function(e){

    e.preventDefault();

    let faqs = getFaqs();

    const id =
        document.getElementById("faqId").value;

    const question =
        document.getElementById("question").value;

    const answer =
        document.getElementById("answer").value;

    const categoryId =
        document.getElementById("faqCategory").value;

    const status =
        document.getElementById("faqStatus").value;

    const order =
        document.getElementById("displayOrder").value;

    /* UPDATE FAQ */

    if(id){

        const index =
            faqs.findIndex(
                faq =>
                Number(faq.id) === Number(id)
            );

        faqs[index] = {

            ...faqs[index],

            question,
            answer,
            categoryId:
            Number(categoryId),

            status,
            order,

            updated:
            new Date()
            .toLocaleDateString()

        };

        addHistory(
            `Updated FAQ "${question}"`
        );

    }

    /* CREATE FAQ */

    else{

        const newFaq = {

            id: Date.now(),

            question,

            answer,

            categoryId:
            Number(categoryId),

            status,

            order,

            views:0,

            updated:
            new Date()
            .toLocaleDateString()

        };

        faqs.push(newFaq);

        addHistory(
            `Created FAQ "${question}"`
        );

    }

    saveFaqs(faqs);

    renderFaqTable();

    updateDashboard();

    faqModal.classList.remove("show");

    this.reset();

});

/* ==========================================
   EDIT FAQ
========================================== */

function editFaq(id){

    const faqs = getFaqs();

    const faq =
        faqs.find(
            f =>
            Number(f.id) === Number(id)
        );

    if(!faq){
        return;
    }

    document.getElementById("faqId").value =
        faq.id;

    document.getElementById("question").value =
        faq.question;

    document.getElementById("answer").value =
        faq.answer;

    document.getElementById("faqCategory").value =
        faq.categoryId;

    document.getElementById("faqStatus").value =
        faq.status;

    document.getElementById("displayOrder").value =
        faq.order;

    faqModal.classList.add("show");

}

/* ==========================================
   DELETE FAQ
========================================== */

function deleteFaq(id){

    const confirmation =
        confirm(
            "Are you sure you want to delete this FAQ?"
        );

    if(!confirmation){
        return;
    }

    let faqs = getFaqs();

    const faq =
        faqs.find(
            f =>
            Number(f.id) === Number(id)
        );

    faqs = faqs.filter(
        f =>
        Number(f.id) !== Number(id)
    );

    saveFaqs(faqs);

    addHistory(
        `Deleted FAQ "${faq.question}"`
    );

    renderFaqTable();

    updateDashboard();

}

/* ==========================================
   SEARCH FAQ
========================================== */

const faqSearchInput =
document.getElementById("faqSearch");

if(faqSearchInput){

    faqSearchInput.addEventListener(
    "keyup",
    function(){

        renderFaqTable();

    });

}

/* ==========================================
   CATEGORY FILTER
========================================== */

const categoryFilterSelect =
document.getElementById(
"categoryFilter"
);

if(categoryFilterSelect){

    categoryFilterSelect
    .addEventListener(
    "change",
    function(){

        renderFaqTable();

    });

}

/* ==========================================
   STATUS FILTER
========================================== */

const statusFilterSelect =
document.getElementById(
"statusFilter"
);

if(statusFilterSelect){

    statusFilterSelect
    .addEventListener(
    "change",
    function(){

        renderFaqTable();

    });

}

/* ==========================================
   GLOBAL SEARCH
========================================== */

const globalSearch =
document.getElementById(
"globalSearch"
);

if(globalSearch){

    globalSearch.addEventListener(
    "keyup",
    function(){

        document.getElementById(
        "faqSearch"
        ).value = this.value;

        renderFaqTable();

    });

}

/* ==========================================
   STORAGE SYNC
========================================== */

window.addEventListener(
"storage",
function(){

    renderFaqTable();

    updateDashboard();

});

renderFaqTable();
/* ==========================================
   ANALYTICS SECTION
========================================== */

let faqChart = null;

function updateAnalytics() {

    const faqs = getFaqs();

    if (!faqs.length) {
        document.getElementById("mostViewedFaq").textContent = "-";
        document.getElementById("leastViewedFaq").textContent = "-";
        document.getElementById("totalViews").textContent = "0";
        document.getElementById("searchCount").textContent = "0";
        return;
    }

    const sortedViews = [...faqs].sort(
        (a, b) => (b.views || 0) - (a.views || 0)
    );

    const mostViewed = sortedViews[0];
    const leastViewed = sortedViews[sortedViews.length - 1];

    document.getElementById("mostViewedFaq").textContent =
        mostViewed.question;

    document.getElementById("leastViewedFaq").textContent =
        leastViewed.question;

    const totalViews = faqs.reduce(
        (sum, faq) => sum + (faq.views || 0),
        0
    );

    document.getElementById("totalViews").textContent =
        totalViews.toLocaleString();

    document.getElementById("searchCount").textContent =
        localStorage.getItem("faq_search_count") || 0;

    renderChart();
}

/* ==========================================
   CHART
========================================== */

function renderChart() {

    const categories = getCategories();
    const faqs = getFaqs();

    const labels = [];
    const data = [];

    categories.forEach(category => {

        labels.push(category.name);

        const count = faqs.filter(
            faq =>
            Number(faq.categoryId) ===
            Number(category.id)
        ).length;

        data.push(count);

    });

    const canvas =
        document.getElementById("faqChart");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (faqChart) {
        faqChart.destroy();
    }

    faqChart = new Chart(ctx, {

        type: "doughnut",

        data: {

            labels: labels,

            datasets: [{
                data: data
            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {
                    size: 1,
                    position: "bottom"
                }

            }

        }

    });

}

/* ==========================================
   VERSION HISTORY
========================================== */

function renderHistory() {

    const historyList =
        document.getElementById("historyList");

    if (!historyList) return;

    const history = getHistory();

    historyList.innerHTML = "";

    if (!history.length) {

        historyList.innerHTML = `
        <div class="history-item">
            No activity found.
        </div>
        `;

        return;
    }

    history.slice(0, 25).forEach(item => {

        historyList.innerHTML += `

        <div class="history-item">

            <strong>${item.user}</strong>

            <p style="margin-top:6px;">
                ${item.action}
            </p>

            <small
                style="
                color:#6b7280;
                display:block;
                margin-top:8px;">
                ${item.date}
            </small>

        </div>

        `;

    });

}

/* ==========================================
   TOAST NOTIFICATION
========================================== */

function showToast(message) {

    let toast =
        document.getElementById("toast");

    if (!toast) {

        toast =
        document.createElement("div");

        toast.id = "toast";

        toast.style.position = "fixed";
        toast.style.right = "25px";
        toast.style.top = "25px";
        toast.style.background = "#111827";
        toast.style.color = "#fff";
        toast.style.padding = "14px 20px";
        toast.style.borderRadius = "12px";
        toast.style.zIndex = "9999";
        toast.style.fontSize = "14px";
        toast.style.boxShadow =
        "0 10px 25px rgba(0,0,0,.2)";

        document.body.appendChild(toast);

    }

    toast.textContent = message;

    toast.style.display = "block";

    setTimeout(() => {

        toast.style.display = "none";

    }, 2500);

}

/* ==========================================
   AUTO DASHBOARD REFRESH
========================================== */

function refreshEverything() {

    renderCategories();

    renderFaqTable();

    updateDashboard();

    updateAnalytics();

    renderHistory();

}

/* ==========================================
   SEARCH TRACKING
========================================== */

const faqSearchField =
document.getElementById("faqSearch");

if (faqSearchField) {

    faqSearchField.addEventListener(
        "keyup",
        function () {

            let count =
            Number(
                localStorage.getItem(
                    "faq_search_count"
                ) || 0
            );

            count++;

            localStorage.setItem(
                "faq_search_count",
                count
            );

            updateAnalytics();

        }
    );

}

/* ==========================================
   PATCH SAVE FUNCTIONS
========================================== */

const originalSaveFaqs = saveFaqs;

saveFaqs = function(data){

    originalSaveFaqs(data);

    refreshEverything();

    showToast(
        "FAQ data updated successfully"
    );

};

const originalSaveCategories =
saveCategories;

saveCategories = function(data){

    originalSaveCategories(data);

    refreshEverything();

    showToast(
        "Category updated successfully"
    );

};

const originalSaveHistory =
saveHistory;

saveHistory = function(data){

    originalSaveHistory(data);

    renderHistory();

};

/* ==========================================
   WINDOW STORAGE SYNC
========================================== */

window.addEventListener(
"storage",
function(){

    refreshEverything();

});

/* ==========================================
   INITIALIZATION
========================================== */

document.addEventListener(
"DOMContentLoaded",
function(){

    initializeStorage();

    refreshEverything();

});
