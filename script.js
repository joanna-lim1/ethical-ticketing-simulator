
const landing = document.getElementById("landing");
const queue = document.getElementById("queue");

const joinQueue = document.getElementById("join-queue");
const queueNumber = document.getElementById("queue-number");
const queueProgress = document.getElementById("queue-progress");
const queueMessage = document.getElementById("queue-message");
const continueQueue = document.getElementById("continue-queue");

joinQueue.addEventListener("click", function () {
    landing.classList.add("hidden");
    queue.classList.remove("hidden");

    let peopleAhead = 2487;
    const totalPeople = peopleAhead;

    const timer = setInterval(function () {
        peopleAhead -= Math.floor(Math.random() * 400) + 200;

        if (peopleAhead <= 0) {
            peopleAhead = 0;
            clearInterval(timer);

            queueMessage.textContent = "It's your turn!";
            continueQueue.textContent = "Select Tickets";
            continueQueue.disabled = false;
        }

        queueNumber.textContent = peopleAhead.toLocaleString();

        queueProgress.style.width =
            ((totalPeople - peopleAhead) / totalPeople) * 100 + "%";

    }, 700);
});

const tickets = document.getElementById("tickets");

continueQueue.addEventListener("click", function () {
    queue.classList.add("hidden");
    tickets.classList.remove("hidden");
});

const checkout = document.getElementById("checkout");
const checkoutButton = document.getElementById("checkout-button");
const purchaseButton = document.getElementById("purchase-button");
const dataReceipt = document.getElementById("data-receipt");

checkoutButton.addEventListener("click", function () {
    tickets.classList.add("hidden");
    checkout.classList.remove("hidden");

    window.scrollTo(0, 0);
});

purchaseButton.addEventListener("click", function () {
    dataReceipt.classList.remove("hidden");

    purchaseButton.textContent = "Purchase Complete ✓";
    purchaseButton.disabled = true;

    dataReceipt.scrollIntoView({
        behavior: "smooth"
    });
});

const redesign = document.getElementById("redesign");
const redesignButton = document.getElementById("redesign-button");

const optionalData = document.querySelectorAll(".optional-data");
const privacyStatus = document.getElementById("privacy-status");

const savePreferences = document.getElementById("save-preferences");
const restartButton = document.getElementById("restart-button");

redesignButton.addEventListener("click", function () {
    checkout.classList.add("hidden");
    redesign.classList.remove("hidden");

    window.scrollTo(0, 0);
});

optionalData.forEach(function (option) {
    option.addEventListener("change", function () {

        const enabled = document.querySelectorAll(
            ".optional-data:checked"
        ).length;

        privacyStatus.textContent =
            enabled + " of 3 optional permissions enabled.";

        savePreferences.textContent =
            "Save Privacy Preferences";
    });
});

savePreferences.addEventListener("click", function () {
    savePreferences.textContent = "Preferences Saved ✓";
});

restartButton.addEventListener("click", function () {
    window.location.reload();
});

const progressSteps = document.querySelectorAll(".progress-step");

function updateProgress(currentStep) {
    progressSteps.forEach(function (step, index) {
        step.classList.toggle("active", index === currentStep);
        step.classList.toggle("completed", index < currentStep);
    });
}

joinQueue.addEventListener("click", function () {
    updateProgress(1);
});

continueQueue.addEventListener("click", function () {
    updateProgress(2);
});

checkoutButton.addEventListener("click", function () {
    updateProgress(3);
});

redesignButton.addEventListener("click", function () {
    updateProgress(4);
});
