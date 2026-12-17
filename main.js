window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {
        loader.classList.add("hidden");
    }

});
    const planet =
document.querySelector(".planet");

window.addEventListener(
"mousemove",
(e)=>{

let x =
(e.clientX/window.innerWidth-.5)*30;

let y =
(e.clientY/window.innerHeight-.5)*30;

planet.style.transform=
`translate(${x}px,${y}px)`;

});

document
.querySelectorAll("video")
.forEach(video=>{

video.addEventListener(
"click",
()=>{

const modal=
document.getElementById(
"videoModal"
);

const modalVideo=
document.getElementById(
"modalVideo"
);

modal.style.display="flex";

modalVideo.src=
video.currentSrc;

});

});

document
.getElementById("closeVideo")
.onclick=()=>{

document
.getElementById("videoModal")
.style.display="none";

};


document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(e) {

        const target = this.getAttribute('href');

        if(target === '#') return;

        e.preventDefault();

        const section = document.querySelector(target);

        if(section){

            section.scrollIntoView({
                behavior:'smooth'
            });

        }

    });

});

<script>

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

},{threshold:0.2});

document.querySelectorAll(".about-content, .about-image")
.forEach(el=>observer.observe(el));

</script>


// =========================
// SOFTWARE DESCRIPTION DATA
// =========================

const softwareData = {

    photoshop: {
        title: "Adobe Photoshop",

        category:
        "GRAPHIC DESIGN · DIGITAL ASSETS · PHOTO MANIPULATION",

        description:
        "Experienced in creating visually appealing digital and promotional materials for social media advertisements and posts. Skilled in designing tarpaulins, menus, flyers, billboards, customized client graphics, and photo manipulations."
    },

    illustrator: {
        title: "Adobe Illustrator",

        category:
        "VECTOR GRAPHICS · PRINT PRODUCTION · SUBLIMATION",

        description:
        "Skilled in creating and preparing vector-based designs for printing and production, including signage layouts, sublimation designs, and other customized graphic materials. Able to produce clean, scalable artwork suitable for different printing applications."
    },

    premiere: {
        title: "Adobe Premiere Pro",

        category:
        "VIDEO EDITING · CLIP TRIMMING · TRANSITIONS",

        description:
        "Hands-on experience in video editing, including trimming and arranging clips, adding transitions, and organizing footage to create smooth and engaging video content."
    },

    aftereffects: {
        title: "Adobe After Effects",

        category:
        "MOTION GRAPHICS · ANIMATION · VISUAL EFFECTS",

        description:
        "Hands-on experience creating animations, motion graphics, and visual effects to bring creative ideas to life and make video content more engaging."
    },

    canva: {
        title: "Canva",

        category:
        "DIGITAL DESIGN · SOCIAL MEDIA · LAYOUT DESIGN",

        description:
        "Experienced in creating eye-catching digital materials, including social media posts, promotional graphics, presentations, and other visual content using Canva's design tools and templates."
    },

    autocad: {
        title: "AutoCAD",

        category:
        "TECHNICAL DRAFTING · FLOOR PLANS · 2D DRAFTING",

        description:
        "With NC II training in Technical Drafting, I have hands-on experience using AutoCAD to create floor plans, technical drawings, and detailed layouts based on drafting standards and specifications."
    }

};


// =========================
// CHANGE SOFTWARE DISPLAY
// =========================

function showSoftware(software, selectedButton) {

    const data = softwareData[software];

    if (!data) return;

    // Update description
    document.getElementById("softwareTitle").textContent =
        data.title;

    document.getElementById("softwareCategory").textContent =
        data.category;

    document.getElementById("softwareText").textContent =
        data.description;

    // Remove active class from all buttons
    document.querySelectorAll(".step").forEach(button => {
        button.classList.remove("active");
    });

    // Highlight selected software
    selectedButton.classList.add("active");

    // Restart animation
    const panel = document.getElementById("softwareDescription");

    panel.style.animation = "none";

    void panel.offsetWidth;

    panel.style.animation = "descriptionFade .4s ease";

}
