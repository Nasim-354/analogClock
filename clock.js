const secondHand = document.getElementById('second-hand');
const minutedHand = document.getElementById('minute-hand');
const hourHand = document.getElementById('hour-hand');

function clockTik (){
    const date = new Date();
    const second = date.getSeconds()/60;
    const minute = (second + date.getMinutes())/60;
    const hour = (minute + date.getHours())/12;

    rotateClockHand(secondHand,second);
    rotateClockHand(minutedHand,minute);
    rotateClockHand(hourHand,hour);
}

function rotateClockHand(element,rotation){
    element.style.setProperty('--rotate', rotation * 360);
}
 setInterval(clockTik,1000);

