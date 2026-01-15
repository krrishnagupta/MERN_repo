// checking if jQuery is present or not in html
// if(jQuery == undefined){
//     alert("no");
// }else{
//     alert("yes");
// }


// click function
$("h1").click(function(){
    alert("h1 is clicked");
})

$("h1").click(function () {
    $("h1").html("html is change")  // change html content by html()
})

$("iframe").hover(function(){
    $("iframe").attr("src","https://www.w3resource.com/cpp-exercises/basic/index.php");  // change attribute
})

$(".circle").click(function(){
    $(".circle").css("background-color","blue")
})

$("div").click(function(){
    $(this).css("display","none")    // "this" keyword
})

