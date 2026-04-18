function createPetals() {
    const petalContainer = document.querySelector(".petals");

    for (let i = 0; i < 20; i++) {
        let petal = document.createElement("div");
        petal.classList.add("petal");

        petal.style.left = Math.random() * 100 + "vw";
        petal.style.animationDuration = (5 + Math.random() * 5) + "s";
        petal.style.opacity = Math.random();

        petalContainer.appendChild(petal);
    }
}

createPetals();
function nextQ() {
    let name = document.getElementById("nameInput").value;

    if (!name) {
        alert("Tell me your name 😊");
        return;
    }

    document.getElementById("q1").classList.add("hidden");
    document.getElementById("q2").classList.remove("hidden");

    // AI PERSONALIZED TEXT
    document.getElementById("dynamicText").innerText =
        `Nice to meet you, ${name}. What kind of experiences match your vibe?`;
}

function toggle(el) {
    el.classList.toggle("selected");
}

function finish() {
    let selected = document.querySelectorAll(".tag.selected");

    let arr = [];
    selected.forEach(t => arr.push(t.innerText));

    alert("Great! I’m learning your vibe... Next: place analysis 🚀");

    console.log("User vibe profile:", arr);
}