// Timer JS Start

let timer;
let startTime;
let running = false;
let currentTimerElement = null;
let currentButton = null;

function toggleTimer(buttonElement) {
    const timerDisplay = buttonElement.nextElementSibling;

    // Prevent toggling timer from different tab
    const activeTab = document.querySelector('.tab-content .tab-pane.active');
    if (!activeTab.contains(buttonElement)) {
        console.log("Inactive tab. Ignoring click.");
        return;
    }

    if (!running) {
        startTime = Date.now();
        timer = setInterval(() => updateTimer(timerDisplay), 1000);
        buttonElement.textContent = "Stop Timer";
        timerDisplay.style.display = "block";
        running = true;
        currentTimerElement = timerDisplay;
        currentButton = buttonElement;
    } else {
        clearInterval(timer);
        buttonElement.textContent = "Start Timer";
        running = false;
        currentTimerElement = null;
        currentButton = null;
    }
}

function updateTimer(displayElement) {
    const now = Date.now();
    const diff = now - startTime;

    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    displayElement.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Optional: Stop timer when switching tabs
document.querySelectorAll('button[data-bs-toggle="tab"]').forEach(tabBtn => {
    tabBtn.addEventListener('shown.bs.tab', () => {
        if (running && currentButton && !document.querySelector('.tab-pane.active').contains(currentButton)) {
            clearInterval(timer);
            currentButton.textContent = "Start Timer";
            running = false;
            currentTimerElement = null;
            currentButton = null;
            console.log("Timer auto-stopped on tab change.");
        }
    });
});

// Timer JS End
// Dots DropDown JS Start

function toggleDotsDropdown(event) {
    event.stopPropagation();
    const dropdown = document.getElementById("dots-dropdownMenu");
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
}

// Hide dots dropdown if clicking outside
window.addEventListener("click", function () {
    const dotsDropdown = document.getElementById("dots-dropdownMenu");
    if (dotsDropdown) dotsDropdown.style.display = "none";
});

// Dots DropDown JS End
// Profile DropDown JS Start

function toggleProfileDropdown(event) {
    event.stopPropagation();
    const dropdown = document.getElementById("profile-dropdownMenu");
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
}

// Hide profile dropdown if clicking outside
window.addEventListener("click", function () {
    const profileDropdown = document.getElementById("profile-dropdownMenu");
    if (profileDropdown) profileDropdown.style.display = "none";
});

// Profile DropDown JS End
// Mail Popup JS Start

const modal = document.getElementById("mailModal");
const openBtn = document.getElementById("openMailBtn");
const closeBtn = document.querySelector(".close");
const cancelBtn = document.querySelector(".cancel-btn");
const mailForm = document.getElementById("mailForm");

openBtn.onclick = () => {
    modal.style.display = "block";
};

closeBtn.onclick = () => {
    modal.style.display = "none";
};

cancelBtn.onclick = () => {
    modal.style.display = "none";
};

window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};

mailForm.onsubmit = (event) => {
    event.preventDefault();

    // Get form values
    const to = document.getElementById("to").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Just an example alert, replace with your send logic
    alert(`Mail sent to: ${to}\nSubject: ${subject}\nMessage: ${message}`);

    // Clear form and close modal
    mailForm.reset();
    modal.style.display = "none";
};

// Mail Popup JS End
// Refresh Page JS Start

function refreshPage() {
    location.reload(); // This will reload the current page
}

// Refresh Page JS End