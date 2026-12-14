

let currentLanguage = "hi";

const languageBtn = document.getElementById("languageBtn");

languageBtn.addEventListener("click", function () {

    currentLanguage = currentLanguage === "hi" ? "en" : "hi";

    document.querySelectorAll("[data-en]").forEach(function (element) {

        element.innerText = element.getAttribute(
            "data-" + currentLanguage
        );

    });

    languageBtn.innerText =
        currentLanguage === "hi" ? "English" : "हिंदी";

});




const voterForm = document.getElementById("voterForm");

const epicInput = document.getElementById("epic");

const stateInput = document.getElementById("state");

const searchMessage = document.getElementById("searchMessage");


voterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const epic = epicInput.value.trim().toUpperCase();

    const state = stateInput.value;

    

    if (state === "") {

        searchMessage.innerHTML =
        `<div class="alert alert-danger">
        कृपया अपना राज्य चुनें।
        </div>`;

        return;
    }

    

    if (epic !== "" && !/^[A-Z0-9]{10}$/.test(epic)) {

        searchMessage.innerHTML =
        `<div class="alert alert-danger">
        कृपया सही 10 अक्षर का EPIC Number दर्ज करें।
        </div>`;

        return;
    }

    searchMessage.innerHTML =
    `<div class="alert alert-success">
    जानकारी सही है। अब आप निर्वाचन आयोग के आधिकारिक पोर्टल पर जाकर अपना वोटर स्टेटस जाँच सकते हैं।
    </div>`;

    

    setTimeout(function () {

        window.open(
            "https://electoralsearch.eci.gov.in/",
            "_blank",
            "noopener"
        );

    }, 1200);

});




console.log(
    "Voter Help & Awareness Portal 2027 Loaded Successfully!"
);




console.log(
    "Designed & Developed by Vivek Yadav | Software Engineer"
);