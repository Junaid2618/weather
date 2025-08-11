// https://api.weatherapi.com/v1/current.json?key=c194101f024f4e3fb8191028250908 &q=indore&aqi=yes


let form = document.querySelector("form")
let input = document.querySelector("input")
let button = document.querySelector("button")
let h1 = document.querySelector("h1")
let h2 = document.querySelector("h2")
let p = document.querySelector("p")
let img = document.querySelector("img")
let hidde = document.querySelector(".container")
let visible = document.querySelector(".clock")






const fetchweather = async (e) => {
e.preventDefault() 

try{
    
const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=c194101f024f4e3fb8191028250908 &q=${input.value}&aqi=yes`)
const data = await response.json()
console.log(data)

h1.innerText = data.current.temp_c + "°C"
p.innerText = data.current.condition.text
h2.innerText = data.location.name
hidde.className = "clock" 
img.setAttribute('src' , data.current.condition.icon)




}catch (error){
    window.alert("Please Enter Valid City!!")
}

form.reset()
}

form.addEventListener("submit", fetchweather)




// const news = () => {
// hidde.className = "clock" 
// }

// button.addEventListener("click" ,news)

