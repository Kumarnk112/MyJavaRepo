function myTimer() {    
    let now = new Date();
    document.getElementById("timer").innerHTML =
        now.toLocaleTimeString();
}

function buttonClicked() {
    alert("Button Clicked");
    document.getElementById("nameInput").value = "";
    document.body.style.backgroundColor = "orange";
}

// callback function runs every 1 second
setInterval(myTimer, 1000);