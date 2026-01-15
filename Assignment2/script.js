let start = new Date().getTime();

function getRandomColor() {
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function click(){
    var left;
    var top;
    var wh;
    left = Math.random()*1000;
    top  = Math.random()*200;
    wh = ((Math.random()*200)+50);
    document.getElementById("box").style.left = left + "px";
    document.getElementById("box").style.top = top + "px";
    document.getElementById("box").style.width = wh + "px";
    document.getElementById("box").style.height = wh + "px";
    document.getElementById("box").style.display = "block";
    document.getElementById("box").style.backgroundColor = getRandomColor();
    start = new Date().getTime();
}

click();

document.getElementById("box").onclick = function(){
    document.getElementById("box").style.display = "none";
    let end = new Date().getTime();
    let time = (end - start)/1000;
    document.getElementById("result").innerHTML = "The time taken in Second is: " + time;
    document.getElementById("result").style.color = getRandomColor(); 
    click();
}