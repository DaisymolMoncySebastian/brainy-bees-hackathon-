// Voice Recognition

function startVoice(){

const recognition = new webkitSpeechRecognition();

recognition.onstart = function(){
document.getElementById("status").innerText="Listening...";
}

recognition.onresult = function(event){

let command = event.results[0][0].transcript.toLowerCase();

if(command.includes("help")){
sendAlert();
}

}

recognition.start();

}

// Emergency Alert

function sendAlert(){

document.getElementById("status").innerText="Emergency Alert Triggered!";

playSiren();

getLocation();

}

// Siren Sound

function playSiren(){

let audio = new Audio("https://www.soundjay.com/misc/sounds/siren.wav");
audio.play();

}

// Location

function getLocation(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(function(position){

let lat = position.coords.latitude;
let lon = position.coords.longitude;

alert("Location: "+lat+","+lon);

});

}

}

// Shake Detection

let lastX=null;
let lastY=null;
let lastZ=null;

window.addEventListener("devicemotion",function(event){

let x=event.accelerationIncludingGravity.x;
let y=event.accelerationIncludingGravity.y;
let z=event.accelerationIncludingGravity.z;

if(lastX!==null){

let diff=Math.abs(x+y+z-lastX-lastY-lastZ);

if(diff>25){
sendAlert();
}

}

lastX=x;
lastY=y;
lastZ=z;

});