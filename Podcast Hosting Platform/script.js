//Welcome Message   
function welcome(){
    alert("Welcome to The Podcast Hub")
}

// Podcast Clips

vidArr = ["podcastclip1.mp4", "clip2.mp4","clip3.mp4","clip4.mp4"];
i = 0;
function prev(){
    if(i <= 0 )
        i = vidArr.length;
    i--;
    return setVideo();
}
function next(){
    if(i >= vidArr.length-1 )
        i = -1;
    i++;
    return setVideo();
}
function setVideo(){
    var video1 = document.getElementById('podcastVideo'); 
    return video1.setAttribute('src', 'podcasts/' + vidArr[i]);
}

//Video Rollover
function vidZoomIn(video){
    video.style.width = "860px";
    video.style.height = "490px";
}

function vidZoomOut(video){
    video.style.width = "830px";
    video.style.height = "465px";
}

// Image Rollover
function zoomIn(img) {
    img.style.width = "400px"; 
    img.style.height = "280px"; 
}

function zoomOut(img) {
    img.style.width = "350px"; 
    img.style.height = "260px"; 
}

// Login Form 


function openForm() {
    window.open('login.html', '_self'); // Opens the registration form in the same tab
}
function displaypass(){
    with(document.forms.regForm)
    {
        if(username.value.length > 0 && email.value.length > 0)
            password.disabled=false;
    }
}

function validateForm() {
    const email = document.getElementById('email').value;
    const emailPattern = /^[a-z0-9]+@[a-z]+\.[a-z]{2,3}$/; 
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false; 
    }
    return true; 
}

function validatePhone() {
    const phone = document.getElementById('phone').value;
    const phonePattern = /^[0-9]{10}$/; // 10-digit phone number regex

    if (!phonePattern.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return false;
    }
    return true;
}


function colorChange(element){
    element.style.color = "red";
}

function colorBack(element){
    element.style.color = "antiquewhite";
}

function changeText() {
    div = document.getElementById('allpod');
    div.style.backgroundColor = "wheat";
}

function textBack() {
    div = document.getElementById('allpod');
    div.style.backgroundColor = "white";
}

function frameZoom(img){
    img.style.width = "410px";
    img.style.height = "250px";
}
function frameOut(img){
    img.style.width = "390px";
    img.style.height = "230px";
}

// Banners of Artist

Banners = new Array('images/celeb1.jpg', 'images/celeb2.jpg', 'images/celeb3.jpg', 'images/celeb4.jpg', 'images/celeb5.jpg'); 
CurrentBanner = 0; //index variable
function DisplayBanners()
{
    if (document.images)
    {
        CurrentBanner++;
        if (CurrentBanner == Banners.length)
        {
        CurrentBanner = 0;
        }
        document.getElementById('RotateBanner').src = Banners[CurrentBanner];
        setTimeout(DisplayBanners,2000); // set timer
    }
}

