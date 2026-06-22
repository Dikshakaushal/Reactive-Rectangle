// var rect = document.querySelector("#center")
// rect.addEventListener("mousemove",function(){
//     var rectangleloacation = rect.getbounding(clientrect())
//     var insiderectvalue = details.clientX - rectangleloacation.left;

//     if(insiderectvalue < rectangleloacation.width/2){
//         console.log("left");
//     }else{
//         console.log("right")
//     }
// });

const rect = document.querySelector("#center");

rect.addEventListener("mousemove", function (e) {

    let rectLocation = rect.getBoundingClientRect();

    // Mouse position inside rectangle
    let x = e.clientX - rectLocation.left;

    // Midpoint of rectangle
    let halfWidth = rectLocation.width / 2;

    if (x < halfWidth) {
        // Left side -> Red
        let intensity = Math.floor(
            (1 - x / halfWidth) * 255
        );

        rect.style.backgroundColor = `rgb(${intensity}, 0, 0)`;
    } else {
        // Right side -> Blue
        let intensity = Math.floor(
            ((x - halfWidth) / halfWidth) * 255
        );

        rect.style.backgroundColor = `rgb(0, 0, ${intensity})`;
    }
});

// Reset color when mouse leaves
rect.addEventListener("mouseleave", function () {
    rect.style.backgroundColor = "white";
});