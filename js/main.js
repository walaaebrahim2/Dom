//   dom
// var w=window.innerWidth;
// var h=window.innerHeight;

// document.querySelector("#demo").innerHTML="your width is  "+ w +" your height is  "+ h;

// document.querySelector("#demo").style.width = window.innerWidth  -300 + " px";


// var w=screen.Width;
// var h=screen.Height;

// var w=screen.availWidth;
// var h= screen.availHeight;
//  document.querySelector("#demo").innerHTML="your width is  "+ w +" your height is  "+ h;



// ======================
// scrolly

window.addEventListener("scroll",function(){
    var scrollValue =window.scrollY;
    var navbar=this.document.querySelector(".navbar");
    if ( scrollValue>300){
        navbar.setAttribute("class","navbar navbar-expand-lg navbar-dark bg-primary");
    }else {
         navbar.setAttribute("class","navbar navbar-expand-lg navbar-light bg-danger");
    }
});

 var mouse = setInterval(myTimer,1000);
 function myTimer (){
    var d = new Date();
    document.querySelector("#demo").innerHTML = d;
 }