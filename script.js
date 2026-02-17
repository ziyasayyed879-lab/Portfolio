
/* ================= CHANGE ONLY IMAGE PATHS HERE ================= */

const projectImages = {
    eduease: [
        "Edu 1.jpg.jpeg", 
        "Edu 2.jpg.jpeg", 
        "Edu 3.jpg.jpeg", 
        "Edu 4.jpg.jpeg", 
        "Edu 5.jpg.jpeg"
    ],

    lilac: [
        "Lilac 1.1.jpeg", 
        "Lilac 1.jpg.jpeg", 
        "Lilac 2.jpg.jpeg", 
        "Lilac 3.jpg.jpeg"
    ]
};


/* ===== WAIT UNTIL PAGE LOADS ===== */
window.addEventListener("load", function(){

    // Auto load thumbnails
    document.getElementById("eduease-thumb").src = projectImages.eduease[0];
    document.getElementById("lilac-thumb").src = projectImages.lilac[0];

});


/* ================= GALLERY SYSTEM ================= */

let currentProject = "";
let currentIndex = 0;


/* OPEN GALLERY */
function openGallery(project){
    currentProject = project;
    currentIndex = 0;

    document.getElementById("gallery").style.display = "flex";
    document.body.style.overflow = "hidden"; // stop background scroll

    showImage();
}


/* CLOSE GALLERY (X BUTTON) */
function closeGallery(){
    document.getElementById("gallery").style.display = "none";
    document.body.style.overflow = "auto";
}


/* BACK BUTTON (GO TO PROJECT SECTION) */
function goBackToProjects(){
    closeGallery();

    // Scroll to projects section
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
}


/* SHOW IMAGE */
function showImage(){
    const img = document.getElementById("gallery-img");
    img.src = projectImages[currentProject][currentIndex];
}


/* NEXT IMAGE */
function nextImage(){
    currentIndex++;
    if(currentIndex >= projectImages[currentProject].length){
        currentIndex = 0;
    }
    showImage();
}


/* PREVIOUS IMAGE */
function prevImage(){
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = projectImages[currentProject].length - 1;
    }
    showImage();
}


/* KEYBOARD SUPPORT (Very Professional Feature) */
document.addEventListener("keydown", function(e){

    const galleryVisible =
        document.getElementById("gallery").style.display === "flex";

    if(!galleryVisible) return;

    if(e.key === "ArrowRight") nextImage();
    if(e.key === "ArrowLeft") prevImage();
    if(e.key === "Escape") closeGallery();

});

