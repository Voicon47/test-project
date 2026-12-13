// ee6f48832a49e454a89050f535d5146b

// lấy kinh, vĩ của thành phố ra xong check

const API_KEY = "ee6f48832a49e454a89050f535d5146b";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const geoBtn = document.getElementById("geo-btn");
const weatherResult = document.getElementById("weather-result");

function renderWeather(data) {
  let html = `
    <div>
      <h2>${data.name}</h2>
      <p>Nhiệt độ: ${data.main.temp}°C</p>
      <p>Thời tiết: ${data.weather[0].description}</p>
      <p>Độ ẩm: ${data.main.humidity}%</p>
    </div>
  `;
  weatherResult.innerHTML = html;
}

//  q=${city}: tên thành phố cần tra cứu.

// appid=${API_KEY}: gửi kèm API key để xác thực.

// units=metric: đổi đơn vị sang hệ mét (°C, m/s).

// lang=vi: yêu cầu mô tả thời tiết trả về bằng tiếng Việt.
async function getWeatherAll(city) {
  const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=vi`;
  const res_1 = await fetch(url); //5s
  const data = await res_1.json(); //2s

  navigator.geolocation.getCurrentPosition(async (position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const url = `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=vi`;
    const res_2 = await fetch(url); //3
    const data = await res_2.json(); //1
  });
}

// coords là tọa độ
// latitude vĩ, longtitude kinh
// function getWeatherByLocation() {
//   navigator.geolocation.getCurrentPosition(async (position) => {
//     // Gọi API định vị của
//     // trình duyệt để xin vị trí hiện tại của người dùng, hiện thoogn báo lên hỏi
//     const lat = position.coords.latitude;
//     const lon = position.coords.longitude;

//     const url = `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=vi`;
//     const res = await fetch(url);
//     const data = await res.json();
//     console.log(data);
//     renderWeather(data);
//   });
// }
// 'clicl' làm khi bấms
searchBtn.addEventListener("click", () => {
  getWeatherByCity(cityInput.value);
});

geoBtn.addEventListener("click", () => {
  getWeatherByLocation();
});
