import axios from 'axios'
// this is the main function to send the required weather forecast based on data from "National Weather Service API Web Service" by accepting the area's latitude and longitude.
export async function getWeatherForecast (req, res) {
  try {
    const { latitude, longitude } = req.query

    if (!latitude || !longitude) {
      return res
        .status(400)
        .json('Please provide the latitude and longitude values')
    }
    //To obtain the grid forecast for a point location, use the /points endpoint to retrieve the current grid forecast endpoint by coordinates
    const pointForecast = await axios.get(
      `https://api.weather.gov/points/${latitude},${longitude}`
    )
    // console.log(pointForecast.data)
    if (pointForecast?.data?.properties) {
      // fetching the weather forecast of today
      const forecastData = await axios.get(
        pointForecast?.data?.properties?.forecast
      )
      //   console.log(forecastData.data)
      if (!forecastData?.data?.properties) {
        return res.status(400).json('weather forecast API error')
      }
      const todayForecast = forecastData?.data?.properties?.periods[0];
      const temp = todayForecast?.temperature;
      return res.status(200).json({
        latitude: `${latitude}`,
        longitude: `${longitude}`,
        shortForecast:`${todayForecast?.shortForecast}`,
        temperature: temperatureClassification(temp),

      })
    } else {
      return res.status(400).json(`error:${pointForecast?.data?.detail}`)
    }
  } catch (error) {
    return res.status(500).json(`error:${error.message}`)
  }
}

// function classify the temperature type based on temperature value of the area.
 function temperatureClassification(temp){
    if(temp<50) return "Cold";
    if(temp>80) return "Hot";
    return "moderate";
 }
