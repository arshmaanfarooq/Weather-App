var sec = document.getElementById("imgwe")
var city = document.getElementById("city")
var weather = "https://api.openweathermap.org/data/2.5/weather?q="
var api = "&appid=ddb64293646b3c722b623f3011294d0b&units=metric"
var apii = weather+ "karachi"+ api
var time =  new Date().toLocaleString("en-US", { weekday: "long" })

var time2 = new Date().getDate()
var tm = time+" "+time2
var apicalling  = async ()=>{
    try {
    const fetching = await fetch(weather+ city.value + api) 
    const act = await fetching.json()
    console.log(act)
    sec.style.display = "none";
    city.value = ""
    let icon = act.main.temp > 15 ?  "./img/weather.png" : "./img/snow.png"

    document.getElementById("weather").innerHTML =
    `
    <div id="Weather" style="text-align: center; color: white;">
    <h3 style="font-weight: 500; font-size:23px; margin-top: 30PX;">${tm}</h3>
    <h1 style="font-size: 40px; font-weight:normal; font-family: sans-serif;">${act.name + ","+ act.sys.country}</h1>
    <img
    height="220px" style="margin-top: 0px;"
    src=${icon} alt="">
    <h1 style="font-size: 110px; margin-top: 0; padding-top: 0; font-weight: 900; font-family:'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;">${act.main.temp}</h1>
</div>`
}

    catch{
        console.log("ajaaj")
    }
    
}

