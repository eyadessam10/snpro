let container = document.getElementById('container')
let slides = document.getElementById('slides')
let plusBtn = document.getElementById('plusBtn')
let minusBtn = document.getElementById('minusBtn')
let count = document.getElementById('count')
let dot1 = document.getElementById('dot1')
let dot2 = document.getElementById('dot2')
let dot3 = document.getElementById('dot3')
let dot4 = document.getElementById('dot4')
let before = document.getElementById('before')
let addToCart = document.getElementById('addToCart')
let cartBody = document.getElementById('cartBody')
let cartHead = document.getElementById('cartHead')
let cartActive = document.getElementById('cartActive')
let cartEmpty = document.getElementById('cartEmpty')
let cartCount = document.getElementById('cartCount')
let cartTotal = document.getElementById('cartTotal')
let navCart = document.getElementById('navCart')
let cartContent = document.getElementById('cartContent')
let lightBox = document.getElementById('lightBox')
let lightBoxDotts = document.getElementById('lightBoxDotts')
let lightBoxPrevBtn = document.getElementById('lightBoxPrevBtn')
let lightBoxNextBtn = document.getElementById('lightBoxNextBtn')
let lightBoxCloseBtn = document.getElementById('lightBoxCloseBtn')
let overlay = document.getElementById('overlay')
let lightImg1 = document.getElementById('lightImg1')
let lightImg2 = document.getElementById('lightImg2')
let lightImg3 = document.getElementById('lightImg3')
let lightImg4 = document.getElementById('lightImg4')
let lightDot1 = document.getElementById('lightDot1')
let lightDot2 = document.getElementById('lightDot2')
let lightDot3 = document.getElementById('lightDot3')
let lightDot4 = document.getElementById('lightDot4')
let dotts = [dot1,dot2,dot3,dot4]
dotts.forEach((i , e) => {
    dot1.onclick = function () {
        slides.innerHTML = `<img src="images/image-product-1.jpg" alt="slide 1"></img>`
        before.style.left = '0'
    }
    dot2.onclick = function () {
        slides.innerHTML = `<img src="images/image-product-2.jpg" alt="slide 2"></img>`
        before.style.left = '119px'
    }
    dot3.onclick = function () {
        slides.innerHTML = `<img src="images/image-product-1.jpg" alt="slide 3"></img>`
        before.style.left = '238px'
    }
    dot4.onclick = function () {
        slides.innerHTML = `<img src="images/image-product-4.jpg" alt="slide 4"></img>`
        before.style.left = '356px'
        before.style.bottom = '-123px'
    }
})
plusBtn.onclick = function () {
    count.innerText  = +count.innerText + +1;
}
minusBtn.onclick = function () {
    count.innerText = +count.innerText - +1;
}
addToCart.onclick = function () {
    cartActive.style.display = 'block'
    cartEmpty.style.display = 'none'
    cartHead.style.bottom = '0'
    cartCount.innerText = 'x ' + count.innerText;
    cartTotal.innerText = '$'+ 125.00 * count.innerText +'.00'
}
navCart.addEventListener('click' , () => {
    if(cartContent.style.display === 'none' || cartContent.style.display === '') {
        cartContent.style.display = 'block'
    }
    else {
        cartContent.style.display = 'none'
    }
})
slides.onclick = function () {
if(window.innerWidth > 480) {
    lightBox.style.display = 'block'
    lightBoxDotts.style.display = 'flex'
    lightBoxPrevBtn.style.display = 'block'
    lightBoxNextBtn.style.display = 'block'
    lightBoxCloseBtn.style.display = 'block'
    overlay.style.display = 'block'
    lightBox.style.zIndex ='2'
    lightBoxDotts.style.zIndex ='2'
    lightBoxCloseBtn.style.zIndex = '2'
    lightBoxNextBtn.style.zIndex = '2'
    lightBoxPrevBtn.style.zIndex = '2'
    document.body.classList.add('stop-scroll')
}
}
lightBoxCloseBtn.onclick = function () {
    lightBox.style.display = 'none'
    lightBoxDotts.style.display = 'none'
    lightBoxPrevBtn.style.display = 'none'
    lightBoxNextBtn.style.display = 'none'
    lightBoxCloseBtn.style.display = 'none'
    overlay.style.display = 'none'
    document.body.classList.remove('stop-scroll')
}
lightDot1.onclick = function () {
    lightBox.innerHTML = `<img src="images/image-product-1.jpg" alt="" id="lightImg1"></img>`
}
lightDot2.onclick = function () {
    lightBox.innerHTML = `<img src="images/image-product-2.jpg" alt="" id="lightImg2"></img>`
}
lightDot3.onclick = function () {
    lightBox.innerHTML = `<img src="images/image-product-3.jpg" alt="" id="lightImg3"></img>`
}
lightDot4.onclick = function () {
    lightBox.innerHTML = `<img src="images/image-product-4.jpg" alt="" id="lightImg4"></img>`
}
const lightImages = document.querySelectorAll("#lightBox img");
const thumbnails = document.querySelectorAll("#lightBoxDotts img");
const closeBtn = document.getElementById("lightBoxCloseBtn");
let index = 0;
function updateSlider() {
    lightImages.forEach(img => img.style.display = "none");
    lightImages[index].style.display = "block";
    thumbnails.forEach(img => img.style.border = "none");
    thumbnails[index].style.border = "2px solid orange";
}
function nextSlide() {
    index = (index + 1) % lightImages.length;
    updateSlider();
}
function prevSlide() {
    index = (index - 1 + lightImages.length) % lightImages.length;
    updateSlider();
}
thumbnails.forEach((thumb, i) => {
    thumb.addEventListener("click", () => {
        index = i;
        updateSlider();
    });
});
lightBoxNextBtn.addEventListener("click", nextSlide);
lightBoxPrevBtn.addEventListener("click", prevSlide);
updateSlider();
//------------------------------------------------------------------
let slidesImages = document.querySelectorAll('#slides img')
let prevSlideBtn = document.getElementById('prevSlideBtn')
let nextSlideBtn = document.getElementById('nextSlideBtn')
let i = 0;
function update () {
    slidesImages.forEach(img => img.style.display = 'none');
    slidesImages[i].style.display = 'block';
}
function prevSlider () {
    i = (i + 1) % slidesImages.length;
    update();
}
function nextSlider () {
    i = (i - 1 + slidesImages.length) % slidesImages.length;
    update();
}
prevSlideBtn.addEventListener("click" , prevSlider);
nextSlideBtn.addEventListener("click" , nextSlider);
update();
let navToggle = document.getElementById('navToggle')
let navToggleClose = document.getElementById('navToggleClose')
let navItems = document.getElementById('navItems')
navToggle.onclick = function ()  {
    navItems.style.display = 'flex'
    navItems.style.flexDirection = 'column'
    navItems.style.alignItems = 'flex-start'
    navToggleClose.style.display = 'block'
    navItems.classList.add('navItems1')
    navToggleClose.classList.add('navToggleClose1')
    overlay.style.display = 'block'
    document.body.classList.add('stop-scroll')
}
navToggleClose.onclick = function () {
    if (window.innerWidth < 480) {
        navItems.style.display = 'none'
    }
    navToggleClose.style.display = 'none'
    overlay.style.display = 'none'
    document.body.classList.remove('stop-scroll')
}