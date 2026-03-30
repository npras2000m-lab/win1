
var countDownDate = new Date("feb 16, 2026 13:47:25").getTime();


var x = setInterval(function() {

 var counter = document.querySelector("#countdown") ;
  var now = new Date().getTime();
  var distance = countDownDate - now;
  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);


  counter.innerHTML = days + "يوم " + hours + "ساعة "
  + minutes + "دقيقة " + seconds + "ثانية ";

 
  if (distance < 0) {
    clearInterval(x);
    counter.getElementById("demo").innerHTML = "لقد وصلت متأخرأ";
  }
}, 1000);










