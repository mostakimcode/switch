// button 1
const themebtn = document.querySelector('#themebtn button');
const body = document.querySelector('body');

themebtn.addEventListener('click', function(){
    body.classList.toggle('dark-mode');
})

// button 2
const fanbtn = document.querySelector('#fanbtn');
const fan = document.querySelector('.fan');

fanbtn.addEventListener('click', function(){
    fan.classList.toggle('spinning');
})

// button 5
let clickcount = 0;
const countbtn = document.querySelector('#countbtn button');
const clickspan = document.querySelector('#clickcount');

countbtn.addEventListener('click', function(){
    clickcount++;
    clickspan.textContent = clickcount;
})

// button 6
const resetbtn = document.querySelector('#resetbtn button');
resetbtn.addEventListener('click', function(){
    clickcount = 0;
    clickspan.textContent = clickcount;
})

// button 4
const likebtn =document.querySelector('#likebtn button');
const heart = document.querySelector('#heart');
const likespan = document.querySelector('#likecount');

let likecount = 0;
let isliked = false;

likebtn.addEventListener('click', function(){
    if( isliked == false){
        likecount++;
        heart.classList.remove('fa-regular');
        heart.classList.add('fa-solid');
        likespan.textContent = likecount;
        isliked = true;
    } else if(isliked == true) {
        likecount--;
        heart.classList.remove('fa-solid');
        heart.classList.add('fa-regular');
        likespan.textContent = likecount;
        isliked = false;
    }
})
// button 3

const trafficbtn = document.querySelector('#trafficbtn button');
const redlight = document.querySelector('#redlight');
const yellowlight = document.querySelector('#yellowlight');
const greenlight = document.querySelector('#greenlight');

let isrunning = false;

trafficbtn.addEventListener('click', function() {
    if( isrunning == true){
        return;
    }
    isrunning = true;
    redlight.classList.add('on');
    setTimeout(function(){
        redlight.classList.remove('on');
        yellowlight.classList.add('on');

        setTimeout(function(){
            yellowlight.classList.remove('on');
            greenlight.classList.add('on');

            setTimeout(function(){
                greenlight.classList.remove('on');
                redlight.classList.add('on');
                setTimeout(function(){
                    redlight.classList.remove('on');
                    isrunning = false;
                },1000);
            },1000);
        },1000);
    },1000);
});


const submitbtn = document.querySelector('#submitbtn');
const nameinput = document.querySelector('#nameinput');

submitbtn.addEventListener('click', function(){
    if( nameinput.value === ""){
        alert("you didn't type your name");
    } else {
        alert(`Hey ${nameinput.value}! How is your day?`)
    }
})
