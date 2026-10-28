let stars = document.getElementById("stars");
let moon = document.getElementById("moon");
let mountains3 = document.getElementById("mountains3");
let mountains4 = document.getElementById("mountains4");
let river = document.getElementById("river");
let boat = document.getElementById("boat");
let nouvil = document.querySelector(".nouvil");

window.addEventListener("scroll", function () {
  let value = window.scrollY;

  stars.style.left = value * 0.25 + "px";
  moon.style.top = value * 3 + "px";
  mountains3.style.top = value * 0.5 + "px";
  mountains4.style.top = value * 0.2 + "px";
  river.style.top = value * 0.15 + "px";
  boat.style.top = value * 0.15 + "px";
  boat.style.left = value * 0.75 + "px";
  nouvil.style.fontSize = value + "px";
  if(scrollY>=98){
     nouvil.style.fontSize = 98 + "px";
          nouvil.style.position = "fixed";
if(scrollY>=427){
  nouvil.style.display = "none";
}else{
    nouvil.style.display = "block";

}


  }
  if(scrollY>=108){
  document.querySelector('.main').style.background='linear-gradient(rgb(0, 150, 244), #32193cf7)'

}else{
    document.querySelector('.main').style.background='linear-gradient(rgb(36, 1, 42),white)'


}
});
