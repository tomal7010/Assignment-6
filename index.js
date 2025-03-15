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


//Vocabulary Section part

//const vocLessons = document.getElementById("lessons");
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
        <button onclick="loadLessons('${element.level_no}')" class ="btn text-xl">Lesson - ${element.level_no} </button>
        `
        categoryContainer.appendChild(div)
    });

}

const loadLessons = async(category) => {
    const response = await fetch(`https://openapi.programming-hero.com/api/level/${category}`);
    const data = await response.json();
    lessonLoads(data.data)
}

const lessonLoads = (lessons) => {
    lessons.forEach((lesson) =>{
        console.log(lesson);
       const loadwords= document.getElementById("words");

       const div = document.createElement("div");
       
       div.innerHTML = `
       
       <div class=" flex justify-center   ">
  <div class="bg-gray-200 p-6 rounded-lg  text-center w-96">
    <h2 class="card-title justify-center ">${lesson.word}</h2>
    <p>Meaning /Pronounciation</p>
    <p>${lesson.meaning} / ${lesson.pronunciation}</p>
    <div class=" flex justify-between mt-4 ">
      <button class="btn ">ℹ️</button>
      <button class="btn ">🔊</button>
    </div>
  </div>
</div>


       `;
       loadwords.appendChild(div)

    }
)}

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
