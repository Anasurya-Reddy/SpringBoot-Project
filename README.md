# 🌤️ WeatherUpdate

A modern weather web application built using **Spring Boot**, **HTML**, **CSS**, and **JavaScript**. The application provides real-time weather information, 3-day forecasts, location-based weather updates, inspirational quotes, and random jokes to enhance user experience.

---

## 📌 Features

### 🌎 Live Weather

* Search weather by city name
* Current location weather using Geolocation API
* Real-time weather data from WeatherAPI
* Weather icons and condition display
* Temperature, humidity, and wind speed
* Last updated weather timestamp

### 📅 3-Day Forecast

* Search forecast by city
* Forecast for current location
* Daily weather condition
* Maximum and minimum temperature
* Humidity information
* Chance of rain
* Wind speed details

### ✨ Quote / Joke of the Day

* Random inspirational quotes
* Random jokes
* Surprise button to generate new content

### 🔍 Smart Search

* City autocomplete suggestions
* Enter key support for quick search
* Responsive search experience

### 🎨 Modern User Interface

* Responsive design
* Glassmorphism cards
* Dynamic weather themes
* Mobile-friendly layout
* Smooth animations and transitions

---

## 🛠️ Technologies Used

### Backend

* Java 21
* Spring Boot
* Maven
* RestTemplate

### Frontend

* HTML5
* CSS3
* JavaScript (ES6)

### APIs

* WeatherAPI
* Quotable API
* JokeAPI

---

## 📂 Project Structure

```text
src
│
├── main
│   ├── java
│   │   └── com.example.demo
│   │       ├── controller
│   │       │   ├── WeatherController.java
│   │       │   ├── QuoteController.java
│   │       │   └── JokeController.java
│   │       │
│   │       ├── service
│   │       │   ├── WeatherService.java
│   │       │   ├── QuoteService.java
│   │       │   └── JokeService.java
│   │       │
│   │       └── DemoApplication.java
│   │
│   └── resources
│       ├── static
│       │   ├── index.html
│       │   ├── forecast.html
│       │   ├── css
│       │   │   └── site.css
│       │   └── js
│       │       ├── site.js
│       │       └── forecast.js
│       │
│       └── application.properties
│
└── pom.xml
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Open Project

Open the project in:

* VS Code
* IntelliJ IDEA
* Spring Tool Suite

### 3. Configure WeatherAPI Key

Add your WeatherAPI key in:

`src/main/resources/application.properties`

```properties
weather.api.key=YOUR_API_KEY
```

### 4. Run Application

```bash
mvn spring-boot:run
```

### 5. Open Browser

```text
http://localhost:8080
```

---

## 📡 API Endpoints

### Current Weather

```http
GET /api/weather?city=Hyderabad
```

### Location Weather

```http
GET /api/weather/location?lat=17.385&lon=78.4867
```

### Forecast

```http
GET /api/forecast?city=Hyderabad
```

### City Suggestions

```http
GET /api/suggestions?query=hyd
```

### Random Quote

```http
GET /api/quote
```

### Random Joke

```http
GET /api/joke
```

---

## 🚀 Future Enhancements

* Hourly weather forecast
* Air Quality Index (AQI)
* UV Index
* Sunrise and Sunset information
* Weather alerts and warnings
* Multi-language support
* Dark/Light mode toggle

---

## 👨‍💻 Author

Developed as a Spring Boot Weather Application project to demonstrate:

* REST API Integration
* Spring Boot Development
* Frontend Development
* Java Programming
* Geolocation Services
* Responsive Web Design

---

## 📜 License

This project is developed for educational and learning purposes.
