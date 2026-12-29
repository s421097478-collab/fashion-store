// فتح وإغلاق قائمة الموبايل
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// فلترة المنتجات بصفحة products.html
const filterButtons = document.querySelectorAll(".filter-btn");
const productItems = document.querySelectorAll(".product-item");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.getAttribute("data-category");

        productItems.forEach((item) => {
            const itemCategory = item.getAttribute("data-category");
            item.style.display =
                category === "all" || category === itemCategory ? "block" : "none";
        });
    });
});

// زر الإضافة للسلة (صفحة product.html)
const addBtn = document.getElementById("addBtn");
const cartMessage = document.getElementById("cartMessage");

if (addBtn && cartMessage) {
    addBtn.addEventListener("click", () => {
        cartMessage.textContent = "Floral Dress added to cart successfully!";
    });
}

// فورم النشرة بصفحة index.html
const newsletterForm = document.getElementById("newsletterForm");
const formMessage = document.getElementById("formMessage");

if (newsletterForm && formMessage) {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        formMessage.textContent = "Thank you for subscribing!";
        newsletterForm.reset();
    });
}

// فورم التواصل بصفحة contact.html
const contactForm = document.getElementById("contactForm");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        formMessage.textContent = "Thank you! Your message has been sent.";
        contactForm.reset();
    });
}
