Weather forecast API:
It is a node.js API which gives us the real time weather forecast by using the "National Weather Service API Web Service" as a data source based upon the latitude and longitude of the area.
Installation steps:
i)git clone https://github.com/madhuri-k92/weather-forecast-repo.git
ii)cd weather-forecast-repo
iii)npm install
To run the server: node app.js
Example:
API endpoint: "http://localhost:3000/weather?latitude=39.7456&longitude=-97.0892"
sample output: {
    "latitude": "39.7456",
    "longitude": "-97.0892",
    "shortForecast": "Mostly Cloudy",
    "temperature": "Cold"
}
