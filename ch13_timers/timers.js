function sayMyName(name){
    console.log("Hello " + "Gaelle")
}

let timer =setInterval(sayMyName,1000)


setTimeout(function () {
    clearInterval(timer);
}, 10000)

