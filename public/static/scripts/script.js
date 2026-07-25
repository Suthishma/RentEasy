

// bounce effect for cards
const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', () => {
    reveals.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if(top < screenHeight - 100){
            section.classList.add('active');
        }
    });
});



// chnaging property count
const counter = document.getElementById('counter');

if (counter) {

    let count = 0;
    const target = 500;

    const timer = setInterval(() => {

        count += 5;
        counter.textContent = count;

        if (count >= target) {
            clearInterval(timer);
            counter.textContent = target;
        }

    }, 20);
}




// auto changing hero text

const changingText = document.getElementById('changingText');

if (changingText) {

    const words = [
        "perfect",
        "dream",
        "ideal",
        "next"
    ];

    let index = 0;

    setInterval(() => {
        index = (index + 1) % words.length;
        changingText.textContent = words[index];
    }, 2000);

}



// moving carousel 
document.addEventListener("DOMContentLoaded", function () {

    const carouselElement = document.querySelector('#propertyCarousel');

    if(carouselElement){
        new bootstrap.Carousel(carouselElement, {
            interval: 2000,
            ride: 'carousel',
            pause: false,
            wrap: true
        });
    }
});



// tab switching

document.addEventListener("DOMContentLoaded", function () {

    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach(button => {

        button.addEventListener("click", () => {

            tabButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            tabContents.forEach(content =>
                content.classList.remove("active")
            );

            button.classList.add("active");

            const tabId = button.dataset.tab;

            document
                .getElementById(tabId)
                .classList.add("active");
        });

    });

});


// switching images in the propertydetails page


document.addEventListener("DOMContentLoaded", function() {

    const mainImage = document.getElementById("mainImage");
    const thumbnails = document.querySelectorAll(".gallery-thumb");

    thumbnails.forEach(thumb => {

        thumb.addEventListener("click", function() {

            mainImage.src = this.src;

            thumbnails.forEach(t =>
                t.classList.remove("active")
            );

            this.classList.add("active");
        });

    });

});



// function setRole(role){

//     document.getElementById("role").value = role;

//     const tenantBtn = document.getElementById("tenantBtn");
//     const ownerBtn = document.getElementById("ownerBtn");
//     const adminBtn = document.getElementById("adminBtn");

//     tenantBtn.classList.remove("active");
//     ownerBtn.classList.remove("active");
//     adminBtn.classList.remove("active");

//     if(role === "tenant"){
//         tenantBtn.classList.add("active");
//     }
//     else if(role === "owner"){
//         ownerBtn.classList.add("active");
//     }
//     else if(role === "admin"){
//         adminBtn.classList.add("active");
//     }
// }


function setRole(role){

    document.getElementById("role").value = role;

    const tenantBtn = document.getElementById("tenantBtn");
    const ownerBtn = document.getElementById("ownerBtn");
    const adminBtn = document.getElementById("adminBtn");

    if (tenantBtn) tenantBtn.classList.remove("active");
    if (ownerBtn) ownerBtn.classList.remove("active");
    if (adminBtn) adminBtn.classList.remove("active");

    if(role === "tenant" && tenantBtn){
        tenantBtn.classList.add("active");
    }
    else if(role === "owner" && ownerBtn){
        ownerBtn.classList.add("active");
    }
    else if(role === "admin" && adminBtn){
        adminBtn.classList.add("active");
    }
}