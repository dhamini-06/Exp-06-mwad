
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
