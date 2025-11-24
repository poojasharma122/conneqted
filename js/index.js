const options = document.querySelectorAll("input[name='service']");
const boxes = document.querySelectorAll('.option-box');
const img = document.getElementById('houseImage');

// mapping
const images = {
    '73': './assets/image73.png',
    '74': './assets/image74.png',
    '75': './assets/image75.png',
    '76': './assets/image76.png',
    '77': './assets/image77.png',
    '78': './assets/image78.png',
    '79': './assets/image79.png',
    '80': './assets/image80.png',
    '81': './assets/image81.png',
    '82': './assets/image82.png'
};

// Handle change
options.forEach(opt => {
    opt.addEventListener('change', () => {

        // Remove active from all
        boxes.forEach(b => b.classList.remove('active'));

        // Add active to selected
        opt.closest('.option-box').classList.add('active');

        // Update image
        img.src = images[opt.value];
    });
});

// Apply active on page load (for checked radio)
window.addEventListener("DOMContentLoaded", () => {
    const checked = document.querySelector("input[name='service']:checked");
    if (checked) {
        checked.closest('.option-box').classList.add('active');
        img.src = images[checked.value];
    }
});


document.addEventListener("DOMContentLoaded", () => {
    const nextBtn = document.querySelector(".service-selector-next");

    nextBtn.addEventListener("click", () => {
        window.location.href = "house-apartment.html";
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const nextBtn = document.querySelector(".house-next");

    nextBtn.addEventListener("click", () => {
        window.location.href = "build_type.html";
    });
});






