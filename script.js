//const navbar = document.getElementById("navbar");
//navbar.style.display = "none";

//Vocabulary Section part

const voc = document.getElementById("vocabulary");
voc.style.display = "none";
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
                <button id="btnInfo" class="btn btn-info" onclick="wordsDetail('${lesson.id}')" >ℹ️</button>
                <button class="btn btn-success">🔊</button>
            </div>
        `;

        loadwords.appendChild(div);
    });

    
    document.getElementById("words").style.display = "grid";
    document.getElementById("status").style.display = "none";
};

const wordsDetail = (id) => {
    console.log(id);
    const url =`https://openapi.programming-hero.com/api/word/${id}`;
    fetch(url)
    .then(res=>res.json())
    .then (data=> displayWordsDetail(data.data));
};

const displayWordsDetail = (detail) =>{
    console.log(detail);
    document.getElementById("detailWords").showModal();
    const detailsContainer = document.getElementById("details-container");

    detailsContainer.innerHTML = 
    `
    <div class="card card-dash bg-base-100 ">
  <div class="card-body">
    <h1 class="card-title text-3xl font-bold ">${detail.word}</h1><br>
    <h2 class="font-bold">Meaning</h2>
    <p>${detail.meaning}</p>
    <h2 class="font-bold">Example</h2>
    <p>${detail.sentence}</p>
    <h2 class="font-bold">সমার্থক শব্দ গুলো</h2>
    <p>${detail.synonyms}</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary">Complete Learning</button>
    </div>
  </div>
</div>

    `;


};

loadLessons()
loadCategory()


const faq = document.getElementById("faqSection");
faq.style.display = "none";


//faqbtn part

document.getElementById("faqBtn").addEventListener("click", () => {
    faq.scrollIntoView({ behavior: "smooth" });
    });



    const makeHide = (id) => {
        document.getElementById(id).style.display ="none";
    }
    const show = (id) => {
        document.getElementById(id).style.display ="block";
    }

    //login part

        function validateLogin(event) {
            event.preventDefault(); 
            var username = document.getElementById("username").value;
            var password = document.getElementById("password").value;

            if (username === "") {
                alert("The user does not enter a name.");
                return;
            }
            if (password !== "123456") {
                alert(`Incorrect password.The password is ${"123456"}`);
                return;
            }
            alert("Login successful!");
            const banner = document.getElementById("banner");
            banner.style.display = "none";
            //navbar.style.display = "block";
            voc.style.display = "block";
            faq.style.display = "block";
        }

    const bann = document.getElementById("banner");
       logoutBtn.addEventListener("click", () => {
        bann.style.display = "block";
       faq.classList.add("hidden");
       voc.classList.add("hidden");
       });

