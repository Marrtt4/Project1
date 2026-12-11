
let currentStep = 0;

const pages = document.querySelectorAll(".form-page");
const steps = document.querySelectorAll(".step");

const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");
const generateBtn = document.getElementById("generateBtn");

function showStep() {
    for (let i = 0; i < pages.length; i++) {
        pages[i].hidden = i !== currentStep;

        steps[i].classList.remove("active", "completed");

        if (i < currentStep) {
            steps[i].classList.add("completed");
            steps[i].querySelector("span").textContent = "✓";
        } else {
            steps[i].querySelector("span").textContent = i + 1;
        }

        if (i === currentStep) {
            steps[i].classList.add("active");
        }
    }

    backBtn.disabled = currentStep === 0;

    nextBtn.hidden = currentStep === pages.length - 1;
    generateBtn.hidden = currentStep !== pages.length - 1;
}

// next button
nextBtn.addEventListener("click", function () {
    if (currentStep === 0) {
        const business = document.getElementById("business");

        if (business.value.trim() === "") {
            business.focus();
            return;
        }
    }

    currentStep++;
    showStep();
});

backBtn.addEventListener("click", function () {
    currentStep--;
    showStep();
});

document.getElementById("brandForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const status = document.getElementById("status");

    const answers = {
        businessName: document.getElementById("businessName").value,
        business: document.getElementById("business").value,
        audience: document.getElementById("audience").value,
        colors: document.getElementById("colors").value,
        colorNotes: document.getElementById("colorNotes").value,
        personality: [],
        marketing: document.getElementById("marketing").value,
        platforms: document.getElementById("platforms").value,
        notes: document.getElementById("notes").value
    };

    const selected = document.querySelectorAll(
        'input[name="personality"]:checked'
    );

    for (let item of selected) {
        answers.personality.push(item.value);
    }

    status.textContent = "Generating your brand. Please wait...";
    generateBtn.disabled = true;
    backBtn.disabled = true;

    steps[4].classList.remove("active");
    steps[4].classList.add("completed");
    steps[4].querySelector("span").textContent = "✓";

    try {
        // send to server
        const response = await fetch("/api/generate-brand", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(answers)
        });

        const brand = await response.json();

        if (!response.ok) {
            throw new Error(brand.error);
        }

        localStorage.setItem("generatedBrand", JSON.stringify(brand));

        window.location.href = "results.html";

    } catch (error) {
        status.textContent = "Something went wrong. Please try again.";
        console.log(error);
        generateBtn.disabled = false;
        showStep();
    }
});

showStep();
