/* HERO BUTTON */




document.getElementById("startBtn").onclick=()=>{
    document.getElementById("skills")
    .scrollIntoView({behavior:"smooth"});
};




/* DARK MODE */




document.getElementById("darkModeBtn").onclick=()=>{
    document.body.classList.toggle("dark-mode");
};




/* TYPEWRITER */




const text="Learn Real Skills From Students in Bhutan";
let i=0;




function typeWriter(){
    if(i<text.length){
        document.getElementById("typing").innerHTML+=text.charAt(i);
        i++;
        setTimeout(typeWriter,60);
    }
}




window.onload=typeWriter;




/* SCROLL ANIMATION */




const faders=document.querySelectorAll(".fade-in");




window.addEventListener("scroll",()=>{
    faders.forEach(el=>{
        if(el.getBoundingClientRect().top<window.innerHeight-100){
            el.classList.add("show");
        }
    });
});




/* SKILL POPUP */




const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");




function showSkill(title, text){
    popup.style.display = "flex";
    document.getElementById("popupTitle").innerText = title;
    document.getElementById("popupText").innerText = text;


    // ================= GAMIFICATION ADDITION =================
    xp += 10;


    if(xp > 300) xp = 300;


    xpBar.style.width = (xp / 3) + "%";
    xpText.innerText = "XP: " + xp + " | Level: " + level;


    updateLevel();


    // BADGE LOGIC
    if(xp >= 50){
        document.querySelectorAll(".badge-card")[0].classList.add("active");
    }


    if(xp >= 150){
        document.querySelectorAll(".badge-card")[1].classList.add("active");
    }


    if(xp >= 250){
        document.querySelectorAll(".badge-card")[2].classList.add("active");
    }
}


// close button
closePopup.onclick = () => {
    popup.style.display = "none";
};




// click OUTSIDE popup closes it
popup.addEventListener("click", (e) => {
    if(e.target === popup){
        popup.style.display = "none";
    }
});




// ESC key closes it
document.addEventListener("keydown", (e) => {
    if(e.key === "Escape"){
        popup.style.display = "none";
    }
});




/* SEARCH */
const skills = [
"HTML & CSS",
"JavaScript",
"Python",
"Graphic Design",
"Photography",
"Videography",
"Digital Marketing",
"Finance",
"Public Speaking",
"Music Production",
"Chess Strategy",
"Game Development",
"AI Basics",
"App Development",
"Creative Writing",
"Mathematics",
"Networking",
"Content Creation",
"Basketball Coaching",
"Fitness Training",
"Cooking Skills",
"Fashion Design",
"UI/UX Design",
"Entrepreneurship"
];




const input = document.getElementById("searchInput");
const suggestionsBox = document.getElementById("suggestions");
const noResults = document.getElementById("noResults");




input.addEventListener("input", function(){




let value = this.value.toLowerCase();




suggestionsBox.innerHTML = "";




if(value === ""){
    suggestionsBox.style.display = "none";
    noResults.style.display = "none";
    return;
}




let filtered = skills.filter(skill =>
skill.toLowerCase().includes(value)
);




if(filtered.length === 0){
    suggestionsBox.style.display = "none";
    noResults.style.display = "block";
}else{
    noResults.style.display = "none";
    suggestionsBox.style.display = "block";




    filtered.forEach(skill=>{
        let div = document.createElement("div");
        div.classList.add("suggestion");
        div.innerText = skill;




        div.onclick = () => {
            input.value = skill;
            suggestionsBox.style.display = "none";
            filterCards(skill);
        };




        suggestionsBox.appendChild(div);
    });
}




filterCards(value);
});




function filterCards(value){
document.querySelectorAll(".skill-card").forEach(card=>{
    card.style.display = card.innerText.toLowerCase().includes(value)
    ? "block"
    : "none";
});
}




/* PROGRESS TRACKER */




let progress = 0;
// ================= GAMIFICATION SYSTEM =================


let xp = 0;
let level = 1;


const xpBar = document.getElementById("progressFill");
const xpText = document.getElementById("progressText");


// LEVEL SYSTEM
function updateLevel(){
    if(xp >= 0 && xp < 100){
        level = 1;
    }
    else if(xp >= 100 && xp < 200){
        level = 2;
    }
    else {
        level = 3;
    }


    showToast("⭐ Level " + level + " Unlocked!");
}


const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const progressBtn = document.getElementById("progressBtn");




progressBtn.onclick = () => {




    if(progress < 100){
        progress += 20;




        if(progress > 100){
            progress = 100;
        }




        progressFill.style.width = progress + "%";
        progressText.innerText = progress + "% Completed";




        showToast(progress + "% Progress Updated");




        if(progress === 100){
            showToast("🎉 Course Completed!");
        }
    }
};
/* TOAST */




function showToast(msg){
    let toast=document.getElementById("toast");
    toast.innerText=msg;
    toast.classList.add("show");




    setTimeout(()=>{
        toast.classList.remove("show");
    },2500);
}
let currentTutor = "";




// OPEN BOOKING
function bookTutor(name){
    xp += 5;
updateLevel();
showToast("+5 XP for booking session!");
    currentTutor = name;




    const popup = document.getElementById("bookingPopup");
    const tutorText = document.getElementById("selectedTutor");




    popup.style.display = "flex";
    tutorText.innerText = "Booking with " + name;
}




// CLOSE BUTTON
document.getElementById("closeBooking").onclick = () => {
    document.getElementById("bookingPopup").style.display = "none";
};




// CLICK OUTSIDE TO CLOSE
document.getElementById("bookingPopup").addEventListener("click", (e) => {
    if(e.target.id === "bookingPopup"){
        e.target.style.display = "none";
    }
});




// CONFIRM BOOKING
document.getElementById("confirmBooking").onclick = () => {




    let name = document.getElementById("studentName").value;
    let date = document.getElementById("lessonDate").value;




    if(!name || !date){
        showToast("Please fill all fields");
        return;
    }




    showToast(`Booked with ${currentTutor} on ${date}`);




    document.getElementById("bookingPopup").style.display = "none";




    document.getElementById("studentName").value = "";
    document.getElementById("lessonDate").value = "";
};




// OPEN LOGIN
document.getElementById("loginBtn").onclick = () => {
    document.getElementById("loginPopup").style.display = "flex";
};




// CLOSE LOGIN
document.getElementById("closeLogin").onclick = () => {
    document.getElementById("loginPopup").style.display = "none";
};




// CLICK OUTSIDE TO CLOSE
document.getElementById("loginPopup").addEventListener("click", (e) => {
    if(e.target.id === "loginPopup"){
        e.target.style.display = "none";
    }
});




// LOGIN FUNCTION
document.getElementById("loginSubmit").onclick = () => {




    let name = document.getElementById("loginName").value;
    let pass = document.getElementById("loginPass").value;




    if(!name || !pass){
        showToast("Please fill all fields");
        return;
    }




    if(pass.length < 4){
        showToast("Password too short");
        return;
    }




    showToast(`Welcome ${name}!`);




    document.getElementById("loginPopup").style.display = "none";




    document.getElementById("loginName").value = "";
    document.getElementById("loginPass").value = "";
};
const counters = document.querySelectorAll(".counter");


const speed = 50;


function runCounters(){
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute("data-target");
            const count = +counter.innerText;


            const increment = target / speed;


            if(count < target){
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 40);
            } else {
                counter.innerText = target;
            }
        };


        updateCount();
    });
}


// run when page loads (after intro)
window.addEventListener("load", () => {
    setTimeout(runCounters, 2000);
});