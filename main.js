
function me() {
    document.getElementById("myButton").style.backgroundColor = "red";
    alert("Button Clicked!");
    document.getElementById("eg").innerHTML = "You clicked the button!";
}

function Close(){
    document.getElementById("hello").style.display = "none";
    document.getElementById("close").style.display = "none";
    document.getElementById("show").style.display = "block";
}

function Show(){
    document.getElementById("hello").style.display = "block";
    document.getElementById("close").style.display = "block";
    document.getElementById("show").style.display = "none";
}

