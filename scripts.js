const mainSearchbtn = document.querySelector('.sbtn')
const Searchsec = document.querySelector('.Search-sec')
const Searchsubmitbtn = document.querySelector('.search-sub')
const Inputsearch = document.querySelector('.search')
const SearchsecClosebtn = document.querySelector('.close-sub')



mainSearchbtn.addEventListener('click' , function() {

    Searchsec.classList.add('active')
    Inputsearch.focus()


})

SearchsecClosebtn.addEventListener('click' , function() {

    Searchsec.classList.remove('active')
    Inputsearch.value=""


})


// ------------------------> for hamburger---------------------

const Openbar = document.querySelector('.bar-open')
const Closebar = document.querySelector('.bar-close')
const Header = document.querySelector('.header')


Openbar.addEventListener('click' , function() {

    Header.classList.add('visible')

})

Closebar.addEventListener('click' , function() {

    Header.classList.remove('visible')

})

// HERO SECTION CODE --------------------------------------------

// Select elements
const sliderItems = document.querySelectorAll('.slider .item');
const radioButtons = document.querySelectorAll('.Radion-btn .radio');
const forwardBtn = document.querySelector('.Move-btn .forward');
const backwardBtn = document.querySelector('.Move-btn .backward');
let currentIndex = 0;
let interval;

// Function to update the active slider item and radio button
function updateSlider(index) {
    // Remove 'slider1' class from all items and radio buttons
    sliderItems.forEach((item, idx) => {
        item.classList.remove('slider1');
        radioButtons[idx].classList.remove('slider1');
    });
    
    // Add 'slider1' class to the current item and radio button
    sliderItems[index].classList.add('slider1');
    radioButtons[index].classList.add('slider1');
}

// Function to move to the next slide
function nextSlide() {
    currentIndex = (currentIndex + 1) % sliderItems.length;
    updateSlider(currentIndex);
}

// Function to move to the previous slide
function prevSlide() {
    currentIndex = (currentIndex - 1 + sliderItems.length) % sliderItems.length;
    updateSlider(currentIndex);
}

// Automatic slider with interval
function startAutoSlide() {
    interval = setInterval(nextSlide, 5000); // Slide every 3 seconds
}

// Stop auto-slide on manual navigation
function stopAutoSlide() {
    clearInterval(interval);
}

// Event listeners for forward and backward buttons
forwardBtn.addEventListener('click', () => {
    stopAutoSlide();
    nextSlide();
    startAutoSlide();
});

backwardBtn.addEventListener('click', () => {
    stopAutoSlide();
    prevSlide();
    startAutoSlide();
});

// Event listeners for radio buttons
radioButtons.forEach((radio, index) => {
    radio.addEventListener('click', () => {
        stopAutoSlide();
        currentIndex = index;
        updateSlider(currentIndex);
        startAutoSlide();
    });
});

// Initialize the slider
updateSlider(currentIndex);
startAutoSlide();
