# Ex06 BMI Calculator
## Date: 08-12-2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
app.jsx

```

import React, { useState } from 'react'
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation
} from 'react-router-dom'

import './App.css'

// HOME PAGE

function Home() {
  return (
    <div className="home-container">

      <nav className="navbar">
        <h2>FitTrack<span>.</span></h2>
        <span className="nav-tag">HEALTH & WELLNESS</span>
      </nav>

      <div className="hero">

        <div className="hero-content">

          <span className="tag">YOUR HEALTH MATTERS</span>

          <h1>
            Know Your Body.
            <br />
            <span>Improve Your Health.</span>
          </h1>

          <p>
            Calculate your Body Mass Index and understand
            your health status with our simple BMI calculator.
          </p>

          <Link to="/bmi" className="start-btn">
            Calculate Your BMI →
          </Link>

          <div className="hero-stats">
            <div>
              <h3>01</h3>
              <p>Enter Details</p>
            </div>

            <div>
              <h3>02</h3>
              <p>Calculate BMI</p>
            </div>

            <div>
              <h3>03</h3>
              <p>View Results</p>
            </div>
          </div>

        </div>

        <div className="hero-visual">

          <div className="circle circle-one"></div>
          <div className="circle circle-two"></div>

          <div className="health-card">
            <div className="health-icon">♥</div>
            <h2>Stay Healthy</h2>
            <p>Your journey to better health starts here.</p>

            <div className="health-line"></div>

            <div className="health-bottom">
              <span>FITNESS</span>
              <span>WELLNESS</span>
            </div>
          </div>

        </div>

      </div>

      <footer>
        © 2026 FitTrack. Your health journey begins today.
      </footer>

    </div>
  )
}

// BMI CALCULATOR PAGE

function Calculator() {

  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const calculateBMI = () => {

    if (weight === '' || height === '') {
      setError('Please enter both height and weight.')
      return
    }

    if (
      !Number.isFinite(Number(weight)) ||
      !Number.isFinite(Number(height)) ||
      Number(weight) <= 0 ||
      Number(height) <= 0
    ) {
      setError('Please enter valid numbers.')
      return
    }

    const h = Number(height) / 100
    const result = Number(weight) / (h * h)

    let category = ''

    if (result < 18.5) {
      category = 'Underweight'
    } else if (result < 25) {
      category = 'Normal weight'
    } else if (result < 30) {
      category = 'Overweight'
    } else {
      category = 'Obesity'
    }

    navigate('/result', {
      state: {
        bmi: result.toFixed(2),
        category: category,
        weight: weight,
        height: height
      }
    })

  }

  return (
    <div className="calculator-page">

      <nav className="navbar">
        <Link to="/" className="brand">
          FitTrack<span>.</span>
        </Link>

        <Link to="/" className="back-link">
          ← Home
        </Link>
      </nav>

      <div className="calculator-wrapper">

        <div className="calculator-info">

          <span className="tag">HEALTH CHECK</span>

          <h1>
            Let's Check
            <br />
            Your <span>BMI.</span>
          </h1>

          <p>
            Enter your body measurements to calculate
            your Body Mass Index and discover your
            BMI category.
          </p>

          <div className="info-box">
            <span>♥</span>
            <div>
              <h4>Know Your Health</h4>
              <p>Small steps make a big difference.</p>
            </div>
          </div>

        </div>

        <div className="calculator-card">

          <div className="card-header">
            <h2>BMI Calculator</h2>
            <p>Enter your measurements below</p>
          </div>

          <div className="input-group">

            <label>YOUR WEIGHT</label>

            <div className="input-box">
              <span>⚖</span>

              <input
                type="number"
                step="any"
                min="0"
                placeholder="Enter weight"
                value={weight}
                onChange={(e) => {
                  setWeight(e.target.value)
                  setError('')
                }}
              />

              <small>KG</small>
            </div>

          </div>

          <div className="input-group">

            <label>YOUR HEIGHT</label>

            <div className="input-box">
              <span>↕</span>

              <input
                type="number"
                step="any"
                min="0"
                placeholder="Enter height"
                value={height}
                onChange={(e) => {
                  setHeight(e.target.value)
                  setError('')
                }}
              />

              <small>CM</small>
            </div>

          </div>

          {error && <p className="error">{error}</p>}

          <button
            className="calculate-btn"
            onClick={calculateBMI}
          >
            Calculate BMI →
          </button>

          <p className="card-note">
            Your information is used only for this calculation.
          </p>

        </div>

      </div>
    </div>
  )
}

// RESULT PAGE

function Result() {

  const navigate = useNavigate()
  const location = useLocation()
  const result = location.state

  const getColor = (category) => {

    if (category === 'Normal weight') return '#20a779'
    if (category === 'Underweight') return '#e4a52c'
    if (category === 'Overweight') return '#e58a36'

    return '#e35d65'
  }

  return (
    <div className="result-page">

      <nav className="navbar">

        <Link to="/" className="brand">
          FitTrack<span>.</span>
        </Link>

        <Link to="/" className="back-link">
          ← Home
        </Link>

      </nav>

      <div className="result-container">

        <div className="result-heading">

          <span className="tag">YOUR HEALTH REPORT</span>

          <h1>
            Your BMI <span>Result</span>
          </h1>

          <p>
            Here is your Body Mass Index calculation.
          </p>

        </div>

        {result ? (

          <div className="result-card">

            <div className="result-icon">♥</div>

            <p className="result-label">
              YOUR BMI SCORE
            </p>

            <h2 className="bmi-number">
              {result.bmi}
            </h2>

            <div
              className="category-badge"
              style={{
                color: getColor(result.category),
                background: `${getColor(result.category)}18`
              }}
            >
              {result.category}
            </div>

            <div className="result-details">

              <div>
                <span>Weight</span>
                <h3>{result.weight} kg</h3>
              </div>

              <div>
                <span>Height</span>
                <h3>{result.height} cm</h3>
              </div>

            </div>

            <div className="bmi-scale">
              <div className="scale-segment under"></div>
              <div className="scale-segment normal"></div>
              <div className="scale-segment over"></div>
              <div className="scale-segment obese"></div>
            </div>

            <div className="scale-labels">
              <span>Underweight</span>
              <span>Normal</span>
              <span>Overweight</span>
              <span>Obesity</span>
            </div>

            <p className="result-message">
              {result.category === 'Normal weight'
                ? 'Your BMI falls within the standard healthy adult range. Keep maintaining healthy habits!'
                : 'Your BMI is outside the standard healthy adult range. Consider discussing your health goals with a healthcare professional.'}
            </p>

            <button
              className="calculate-btn"
              onClick={() => navigate('/bmi')}
            >
              Calculate Again →
            </button>

          </div>

        ) : (

          <div className="result-card">
            <h2>No Result Found</h2>
            <p>Please calculate your BMI first.</p>

            <button
              className="calculate-btn"
              onClick={() => navigate('/bmi')}
            >
              Go to Calculator →
            </button>
          </div>

        )}

      </div>
    </div>
  )
}

// MAIN APP

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bmi" element={<Calculator />} />
      <Route path="/result" element={<Result />} />
    </Routes>
  )
}

export default App

```

app.css

```

@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Poppins', sans-serif;
  background: #f5f8f6;
  color: #202b28;
}

button,
input {
  font-family: inherit;
}

a {
  text-decoration: none;
  color: inherit;
}

/* NAVBAR */

.navbar {
  height: 85px;
  padding: 0 8%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.navbar h2,
.brand {
  font-size: 27px;
  font-weight: 800;
  color: #173e32;
}

.navbar h2 span,
.brand span {
  color: #31ad80;
}

.nav-tag {
  font-size: 11px;
  letter-spacing: 2px;
  color: #8a9c94;
}

/* COMMON TAG */

.tag {
  display: inline-block;
  background: #e1f4eb;
  color: #26986e;
  padding: 8px 16px;
  border-radius: 30px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

/* HOME PAGE */

.home-container {
  min-height: 100vh;
  overflow: hidden;
  background: linear-gradient(135deg, #f5f9f6, #e9f5ef);
}

.hero {
  max-width: 1250px;
  min-height: 650px;
  margin: auto;
  padding: 70px 8%;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 50px;
}

.hero-content h1 {
  font-size: clamp(38px, 5vw, 62px);
  line-height: 1.2;
  margin: 25px 0;
  color: #173e32;
}

.hero-content h1 span {
  color: #32a779;
}

.hero-content > p {
  max-width: 470px;
  line-height: 1.9;
  color: #788b82;
  font-size: 15px;
  margin-bottom: 32px;
}

.start-btn {
  display: inline-block;
  padding: 16px 30px;
  background: #219b70;
  color: white;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  transition: 0.3s;
}

.start-btn:hover {
  background: #157b56;
  transform: translateY(-3px);
}

.hero-stats {
  display: flex;
  gap: 45px;
  margin-top: 65px;
}

.hero-stats h3 {
  font-size: 24px;
  color: #269b70;
}

.hero-stats p {
  font-size: 11px;
  color: #84938c;
  margin-top: 5px;
}

/* HERO VISUAL */

.hero-visual {
  position: relative;
  height: 430px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.circle {
  position: absolute;
  border-radius: 50%;
}

.circle-one {
  width: 380px;
  height: 380px;
  background: #d4eee0;
}

.circle-two {
  width: 300px;
  height: 300px;
  background: #b8e3ce;
}

.health-card {
  width: 260px;
  min-height: 300px;
  padding: 30px;
  position: relative;
  z-index: 2;
  border-radius: 25px;
  background: white;
  box-shadow: 0 20px 60px #326c5030;
}

.health-icon {
  width: 55px;
  height: 55px;
  background: #e3f7ed;
  color: #259e72;
  border-radius: 15px;
  display: grid;
  place-items: center;
  font-size: 30px;
}

.health-card h2 {
  margin-top: 25px;
  color: #173e32;
  font-size: 22px;
}

.health-card p {
  margin-top: 10px;
  font-size: 12px;
  line-height: 1.8;
  color: #87958e;
}

.health-line {
  height: 7px;
  border-radius: 10px;
  background: linear-gradient(to right, #239d70 70%, #e5eee9 70%);
  margin-top: 30px;
}

.health-bottom {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  font-size: 9px;
  color: #82968a;
  font-weight: 700;
}

/* FOOTER */

footer {
  text-align: center;
  padding: 20px;
  color: #9aa9a1;
  font-size: 11px;
}

/* CALCULATOR PAGE */

.calculator-page,
.result-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #eff8f2, #f8faf9);
}

.back-link {
  color: #299a70;
  font-size: 13px;
  font-weight: 600;
}

.calculator-wrapper {
  max-width: 1050px;
  min-height: 650px;
  margin: auto;
  padding: 50px 30px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 70px;
  align-items: center;
}

.calculator-info h1 {
  font-size: 53px;
  line-height: 1.2;
  color: #183e32;
  margin: 25px 0;
}

.calculator-info h1 span {
  color: #2ca779;
}

.calculator-info > p {
  color: #829189;
  font-size: 14px;
  line-height: 1.9;
  max-width: 390px;
}

/* CALCULATOR CARD */

.calculator-card {
  padding: 40px;
  background: white;
  border-radius: 22px;
  box-shadow: 0 20px 60px #315e4614;
}

.card-header {
  margin-bottom: 35px;
}

.card-header h2 {
  font-size: 24px;
  color: #193f32;
}

.card-header p {
  font-size: 12px;
  color: #98a69e;
  margin-top: 7px;
}

.input-group {
  margin-bottom: 25px;
}

.input-group label {
  display: block;
  font-size: 10px;
  font-weight: 700;
  color: #71867a;
  letter-spacing: 1px;
  margin-bottom: 10px;
}

.input-box {
  display: flex;
  align-items: center;
  height: 58px;
  border: 1px solid #e3ece6;
  border-radius: 10px;
  padding: 0 15px;
  transition: 0.3s;
}

.input-box:focus-within {
  border-color: #2ca779;
  box-shadow: 0 0 0 3px #2ca77915;
}

.input-box > span {
  color: #2ca779;
  font-size: 20px;
  margin-right: 12px;
}

.input-box input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  color: #263d32;
}

.input-box input::placeholder {
  color: #b3beb7;
}

.input-box small {
  color: #2ca779;
  font-size: 10px;
  font-weight: 700;
}

.calculate-btn {
  width: 100%;
  height: 55px;
  border: none;
  border-radius: 10px;
  background: #259d70;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
  margin-top: 15px;
}

.calculate-btn:hover {
  background: #177b56;
  transform: translateY(-2px);
}

.card-note {
  text-align: center;
  color: #a1ada5;
  font-size: 10px;
  margin-top: 20px;
}

.error {
  color: #e34d58;
  font-size: 12px;
  margin-bottom: 10px;
}

/* RESULT PAGE */

.result-container {
  max-width: 650px;
  margin: auto;
  padding: 35px 20px 60px;
}

.result-heading {
  text-align: center;
  margin-bottom: 30px;
}

.result-heading h1 {
  font-size: 37px;
  color: #183e32;
  margin-top: 18px;
}

.result-heading h1 span {
  color: #2ca779;
}

.result-heading p {
  color: #899a91;
  font-size: 13px;
  margin-top: 10px;
}

/* RESULT CARD */

.result-card {
  padding: 40px;
  background: white;
  border-radius: 22px;
  text-align: center;
  box-shadow: 0 20px 60px #315e4615;
}

.result-icon {
  width: 65px;
  height: 65px;
  margin: auto;
  border-radius: 20px;
  background: #e3f6ec;
  color: #279d71;
  display: grid;
  place-items: center;
  font-size: 32px;
}

.result-label {
  font-size: 11px;
  letter-spacing: 2px;
  color: #94a49a;
  margin-top: 25px;
}

.bmi-number {
  font-size: 65px;
  color: #193e32;
  margin: 5px 0;
}

.category-badge {
  display: inline-block;
  padding: 9px 22px;
  border-radius: 30px;
  font-size: 13px;
  font-weight: 700;
}

.result-details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin: 35px 0;
}

.result-details div {
  background: #f4f8f5;
  padding: 20px;
  border-radius: 12px;
}

.result-details span {
  color: #91a096;
  font-size: 11px;
}

.result-details h3 {
  color: #244b3a;
  margin-top: 8px;
  font-size: 19px;
}

/* BMI SCALE */

.bmi-scale {
  display: flex;
  height: 10px;
  gap: 5px;
  border-radius: 20px;
  overflow: hidden;
  margin-top: 25px;
}

.scale-segment {
  flex: 1;
}

.under {
  background: #e6b64e;
}

.normal {
  background: #20a779;
}

.over {
  background: #ed963e;
}

.obese {
  background: #e35d65;
}

.scale-labels {
  display: flex;
  justify-content: space-between;
  gap: 4px;
  margin-top: 10px;
}

.scale-labels span {
  font-size: 9px;
  color: #8b9991;
}

.result-message {
  font-size: 12px;
  color: #819187;
  line-height: 1.8;
  margin: 30px 0 10px;
}

/* RESPONSIVE DESIGN */

@media (max-width: 800px) {

  .hero {
    grid-template-columns: 1fr;
    padding: 50px 8%;
  }

  .hero-visual {
    height: 380px;
  }

  .calculator-wrapper {
    grid-template-columns: 1fr;
    gap: 40px;
    padding: 35px 7%;
  }

  .calculator-info h1 {
    font-size: 42px;
  }

}

@media (max-width: 500px) {

  .navbar {
    height: 70px;
    padding: 0 6%;
  }

  .nav-tag {
    font-size: 8px;
  }

  .hero-content h1 {
    font-size: 38px;
  }

  .hero-stats {
    gap: 20px;
  }

  .hero-visual {
    transform: scale(0.9);
  }

  .calculator-card {
    padding: 25px 20px;
  }

  .calculator-info h1 {
    font-size: 38px;
  }

  .result-card {
    padding: 25px 18px;
  }

  .result-heading h1 {
    font-size: 30px;
  }

  .bmi-number {
    font-size: 55px;
  }

  .scale-labels span {
    font-size: 8px;
  }

}

```


## OUTPUT

![alt text](1.png)

![alt text](2.png)

![alt text](3.png)

## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
