/*

document.addEventListener("DOMContentLoaded", () => {
    //const loginForm = document.getElementById("loginForm");
    const faqBtn = document.getElementById("faqBtn");
    const learnBtn = document.getElementById("learnBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const banner = document.getElementById("banner");
    const faqSection = document.getElementById("faq");
    const vocabularySection = document.getElementById("vocabulary");

    
    document.getElementById("loginForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;
        
        if (!username) {
            alert("Please enter your name");
            return;
        }
        
        if (password !== "123456") {
            alert("Incorrect password");
            return;
        }
        
        alert("Login successful!");
        banner.style.display = "none";
        faqSection.classList.remove("hidden");
        vocabularySection.classList.remove("hidden");
    });
    
    faqBtn.addEventListener("click", () => {
        faqSection.scrollIntoView({ behavior: "smooth" });
    });
    
    learnBtn.addEventListener("click", () => {
        vocabularySection.scrollIntoView({ behavior: "smooth" });
    });
    
    logoutBtn.addEventListener("click", () => {
        banner.style.display = "block";
        faqSection.classList.add("hidden");
        vocabularySection.classList.add("hidden");
    });
});


*/

const bann = document.getElementById("banner");

logoutBtn.addEventListener("click", () => {
    bann.style.display = "block";
    faq.classList.add("hidden");
    voc.classList.add("hidden");
});


//Vocabulary Section part
const voc = document.getElementById("vocabulary");

document.getElementById("learnBtn").addEventListener("click", () => {
    voc.scrollIntoView({ behavior: "smooth" });
    });

const loadCategory = async() => {
    const response = await fetch("https://openapi.programming-hero.com/api/levels/all");
    const data = await response.json();
    showCategory(data.data)
}

const showCategory = (data) => {
    data.forEach((element) => {
        const categoryContainer = document.getElementById("lessons");


        const div = document.createElement("div");
        div.innerHTML = `
        <button onclick="loadLessons('${element.level_no}')" class ="btn text-xl active:bg-sky-600">Lesson - ${element.level_no} </button>
        `

        categoryContainer.appendChild(div)
    });

}

const loadLessons = async(category) => {



    document.getElementById("status").style.display="none";
   

    show("spiner");
    document.getElementById("words").style.display="block";



    const response = await fetch(`https://openapi.programming-hero.com/api/level/${category}`);
    const data = await response.json();
    if (data.data) {

        lessonLoads(data.data);
        makeHide("spiner");
    }
    
}

const lessonLoads = (lessons) => {
    const loadwords = document.getElementById("words");
    loadwords.innerHTML = "";  

    
    if (lessons.length < 1) {
        document.getElementById("words").style.display = "none";
        document.getElementById("status").style.display = "block";
        return;
    }

    
    loadwords.classList.add("grid", "grid-cols-1", "sm:grid-cols-2", "md:grid-cols-2", "lg:grid-cols-3", "gap-4");

    lessons.forEach((lesson) => {
        const div = document.createElement("div");
        div.classList.add("bg-gray-100", "p-6", "rounded-lg", "text-center", "shadow-lg");

        div.innerHTML = `
            <h2 class="text-xl font-bold">${lesson.word}</h2>
            <p class="text-gray-600">Meaning / Pronunciation</p>
            <p class="text-gray-800">${lesson.meaning} / ${lesson.pronunciation}</p>
            <div class="flex justify-between mt-4">
                <button id="btnInfo" class="btn btn-info">ℹ️</button>
                <button class="btn btn-success">🔊</button>
            </div>
        `;

        loadwords.appendChild(div);
    });

    
    document.getElementById("words").style.display = "grid";
    document.getElementById("status").style.display = "none";
};



loadLessons()
loadCategory()


const faq = document.getElementById("faqSection");

//faqbtn part

document.getElementById("faqBtn").addEventListener("click", () => {
    faq.scrollIntoView({ behavior: "smooth" });
    });




const banner = document.getElementById("banner");


//login part

document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    
    if (!username) {
        alert("The user does not enter a name");
        return;
    }
    if (password!== "123456") {
        alert(`The password is not ${"123456"}`);
        return;
    }
    
    alert("Login successful!");
    banner.style.display = "none";
        //faqSection.classList.remove("hidden");
       // vocabularySection.classList.remove("hidden");
    });

    const makeHide = (id) => {
        document.getElementById(id).style.display ="none";
    }
    const show = (id) => {
        document.getElementById(id).style.display ="block";
    }
