$("#vegetable").click(function (){
    $('#msg').text("The tomato is now ketchup!!");
    jump();
});

function jump(){
    let x=Math.random()*80 + "%";
    let y=Math.random()*80 +"%";
    $("#vegetable").css({left: x, top: y, position: "absolute"})
    taunt();
}


function taunt(){
    let lines=[
        "The chicken is stronger!!",
        "That's all you got?",
        "No ketchup for you!",
        "Almost there!!"

    ];
    let r= Math.floor(Math.random() *lines.length);
    $("#msg").text(lines[r]);
    setTimeout(jump, 1000);
}

jump();