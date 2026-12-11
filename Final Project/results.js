
const brand = JSON.parse(localStorage.getItem("generatedBrand"));

if (!brand) {
    window.location.href = "studio.html";
} else {
    displayBrand();
}

function displayBrand() {
    const fields = [
        "brandName",
        "tagline",
        "description",
        "mission",
        "brandStory",
        "targetAudience",
        "personality",
        "brandVoice",
        "headingFont",
        "bodyFont",
        "fontReasoning",
        "logoIdea",
        "visualDirection",
        "socialMediaStrategy",
        "campaignName",
        "campaignConcept",
        "campaignSlogan",
        "productImagery",
        "packagingIdea"
    ];

    for (let field of fields) {
        document.getElementById(field).textContent = brand[field] || "";
    }

    if (brand.heroImage) {
        const image = document.getElementById("heroImage");
        image.src = brand.heroImage;
        image.hidden = false;
    }

    // colors
    const palette = document.getElementById("colorPalette");

    for (let color of brand.colorPalette || []) {
        const item = document.createElement("div");
        item.className = "color-item";

        const swatch = document.createElement("div");
        swatch.className = "swatch";
        swatch.style.backgroundColor = color.hex;

        const name = document.createElement("h3");
        name.textContent = color.name;

        const hex = document.createElement("p");
        hex.textContent = color.hex;

        const purpose = document.createElement("p");
        purpose.textContent = color.purpose;

        item.append(swatch, name, hex, purpose);
        palette.appendChild(item);
    }

    showList("captionIdeas");
    showList("contentIdeas");
    showList("marketingIdeas");
    showList("imagePrompts");
}

function showList(id) {
    const list = document.getElementById(id);

    for (let idea of brand[id] || []) {
        const item = document.createElement("li");
        item.textContent = idea;
        list.appendChild(item);
    }
}

document.getElementById("downloadBtn").addEventListener("click", function () {
    window.print();
});
