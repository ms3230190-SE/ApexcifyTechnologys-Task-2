//  Courses Section 
const courseGallery = document.getElementById("courseGallery");
const courseCards = Array.from(courseGallery.children);
const cardsPerView = 4;
let startIndex = 0;

// Function to display courses in slider
function displayCourses() {
    courseCards.forEach((card, index) => {
        card.style.display = (index >= startIndex && index < startIndex + cardsPerView) ? "block" : "none";
    });
}

// Initial display
displayCourses();

// Next button
document.getElementById("nextCourse").addEventListener("click", () => {
    startIndex += cardsPerView;
    if (startIndex >= courseCards.length) startIndex = 0; // cycle
    displayCourses();
});

// Previous button
document.getElementById("prevCourse").addEventListener("click", () => {
    startIndex -= cardsPerView;
    if (startIndex < 0) startIndex = courseCards.length - cardsPerView; // cycle
    displayCourses();
});

// Filter by price
const priceFilterInput = document.getElementById("priceFilter");
priceFilterInput.addEventListener("input", () => {
    const amount = parseFloat(priceFilterInput.value);
    courseCards.forEach(card => {
        const price = parseFloat(card.getAttribute("data-price"));
        card.style.display = (isNaN(amount) || price <= amount) ? "block" : "none";
    });
});

// ===== Course Modal =====
const courseModal = document.getElementById("courseModal");
const modalCourseTitle = document.getElementById("modalCourseTitle");
const modalCoursePrice = document.getElementById("modalCoursePrice");
const closeModal = document.querySelector(".closeModal");

// Open modal on course click
courseCards.forEach(card => {
    card.addEventListener("click", () => {
        const title = card.querySelector("h4").innerText;
        const price = card.querySelector("p").innerText;

        modalCourseTitle.innerText = title;
        modalCoursePrice.innerText = price;

        courseModal.style.display = "flex";
    });
});

// Close modal on X
closeModal.addEventListener("click", () => {
    courseModal.style.display = "none";
});

// Close modal if click outside content
window.addEventListener("click", (e) => {
    if (e.target === courseModal) {
        courseModal.style.display = "none";
    }
});

// ===== Enroll Button =====
const enrollButton = document.getElementById("enrollButton");
enrollButton.addEventListener("click", () => {
    alert("Enrollment successful!");
    courseModal.style.display = "none"; // close modal
});

// ===== Solutions Section =====
const solutionCards = Array.from(document.querySelectorAll(".solution-card"));
let solutionStartIndex = 0;
const solutionsPerView = 4;

// Function to display solutions in slider
function displaySolutions() {
    solutionCards.forEach((card, index) => {
        card.style.display = (index >= solutionStartIndex && index < solutionStartIndex + solutionsPerView) ? "block" : "none";
    });
}

// Initial display
displaySolutions();

// Next button for solutions
document.getElementById("nextSolution").addEventListener("click", () => {
    solutionStartIndex += solutionsPerView;
    if (solutionStartIndex >= solutionCards.length) solutionStartIndex = 0;
    displaySolutions();
});

// Previous button for solutions
document.getElementById("prevSolution").addEventListener("click", () => {
    solutionStartIndex -= solutionsPerView;
    if (solutionStartIndex < 0) solutionStartIndex = solutionCards.length - solutionsPerView;
    displaySolutions();
});

// Optional: Click solution card to show alert/info
solutionCards.forEach(card => {
    card.addEventListener("click", () => {
        alert(`${card.querySelector("h4").innerText}\n\n${card.querySelector("p").innerText}`);
    });
});
