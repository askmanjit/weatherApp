
const loadingSpinner = document.getElementById('loading-spinner');
const content = document.querySelector(".container");

const city_input = document.getElementById("input_city")
const s_btn = document.querySelector(".s_btn")
const city_para = document.querySelector(".city")
const temp_para = document.querySelector("#temp")
const feels_para = document.querySelector(".feels")
const lastUpdate_para = document.querySelector(".last-update")
const icon = document.getElementById("icon")
const f_report = document.querySelector(".f-report")



// ****************SPINNER********************


function showSpinner() {
  loadingSpinner.style.display = 'flex';
  content.style.filter = 'blur(2px)';
  content.style.pointerEvents = 'none';
}

function hideSpinner() {
  loadingSpinner.style.display = 'none';
  content.style.filter = 'none';
  content.style.pointerEvents = 'auto';
  console.log("hideworking")
}


showSpinner(); // Show spinner before starting the operation

setTimeout(() => {

  console.log('Data loaded!');
  hideSpinner();
}, 1);



// ******************* API CALL *********************







s_btn.addEventListener("click", () => {

  const apiKey = '9ab587ef320f4014b0182252253009';
  const city = city_input.value || "patna";
  const apiUrl = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}`

  if (!city || '') {
    console.error("city not defined")
  }

  fetch(apiUrl, { "method": "GET" })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return response.json()
    }).then((data) => {


      const { location, current, forecast, } = data;
      const { name } = location;
      // console.log(forecast)

      const { temp_c, feelslike_c, last_updated, } = current
      const { icon } = current.condition

      const hourlyForecastArray = forecast.forecastday[0].hour
      const { time } = hourlyForecastArray[0]

      const date = new Date()
      const currentHour = date.getHours()

      console.log(currentHour)

      const upcoming_hours = hourlyForecastArray.filter((houres) => Number(houres.time.slice(11, 13)) > currentHour)

      console.log(upcoming_hours)

       upcoming_hours.map((f_time)=>{
        console.log((f_time.time.slice(11,13)))
        //  console.log(f_time.time.slice(12))
        //  console.log(f_time.temp_c)
        //  console.log(f_time.condition.icon)

          create_card(f_time.time.slice(11),f_time.condition.icon,f_time.temp_c)
        })
        


      setValue(name, temp_c, feelslike_c, last_updated, icon)

      // console.log(time)

      //console.log(name,temp_c,icon)
      // console.log(data.location)
      //  console.log(data.current)
      // console.log(data)
      //  setValue(data.location.name,data.current.temp_c,data.current.feelslike_c,data.current.last_updated,data.current.condition.icon)
      //  console.log(name)
    })
    .catch(error => console.error("Fetch operation failed:", error))


})


// ************* setting/updating value values ****************

function setValue(location, temp, feels, lastUpdate, iconUrl) {

  city_para.innerHTML = location
  temp_para.innerHTML = temp
  feels_para.innerHTML = `Feels  Like ${feels} 'C`
  lastUpdate_para.innerHTML = lastUpdate
  icon.setAttribute("src", iconUrl)



}


function create_card(c_time, iconUrl, temp) {

  const f_time = document.createElement("p");
  const f_icon = document.createElement("img")
  const f_temp = document.createElement("p")
  const f_card = document.createElement("div")
  const f_content = document.createElement("div")


  f_time.setAttribute("class", "f-time")
  f_icon.setAttribute("class", "f-icon")
  f_temp.setAttribute("class", "f-temp")
  f_card.setAttribute("class", "f-card")
  f_content.setAttribute("class", "f-content")

  f_time.innerHTML = c_time;
  f_icon.setAttribute("src", `${iconUrl}`)
  f_temp.innerHTML = `${temp}`


  f_content.append(f_icon, f_temp)
  f_card.append(f_time, f_content)
  f_report.append(f_card)

}



// **************************Auto Sliding*********************



