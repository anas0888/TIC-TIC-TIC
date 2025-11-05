let startbtn = document.getElementById('start')
let stopbtn = document.getElementById('stop')
let resetbtn = document.getElementById('reset')

let hour = 0;
let min = 0;
let sec = 0;
let count = 0;

startbtn.addEventListener('click',function(){
    timer = true;
    stopwatch()
});
stopbtn.addEventListener('click',function(){
    timer = false;
    stopwatch()
});
resetbtn.addEventListener('click',function(){
    timer = false;
    hour = 0;
    min = 0;
    sec = 0;
    count = 0;
    stopwatch()
    document.getElementById('hour').innerHTML = "00"
    document.getElementById('sec').innerHTML = "00"
    document.getElementById('min').innerHTML = "00"
    document.getElementById('count').innerHTML = "00"
});

function stopwatch(){
    if (timer){
        count++
    
    if(count == 100){
        sec++
        count = 0;
    }
    if(sec == 60){
        min++;
        sec = 0;
    }
    if(min == 60){
        hour++;
        min = 0;
        sec = 0;
    }
    let hourstring= hour;
    let minstring = min;
    let secstring = sec;
    let countstring = count;


if(hourstring < 10){
    hourstring = "0" + hourstring;
}
if(minstring < 10){
    minstring = "0" + minstring;
}
if(secstring < 10){
    secstring = "0" + secstring
}
if (count < 10) {
            countstring = "0" + countstring;
        }
 document.getElementById('hour').innerHTML = hourstring;
 document.getElementById('min').innerHTML = minstring;
 document.getElementById('sec').innerHTML = secstring;
 document.getElementById('count').innerHTML = countstring
setTimeout(stopwatch,10)



}}