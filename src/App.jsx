import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement, reset } from './redux/CountSlice'
import './App.css' // CSS file ko import karna mat bhoolna

const App = () => {
  const myval = useSelector((state) => state.mycount.count)
  const dispatch = useDispatch()

  return (
    <div className="app-container">
      {/* Decorative Blur Background Glows */}
      <div className="glow glow-top"></div>
      <div className="glow glow-bottom"></div>

      {/* Main Counter Card */}
      <div className="counter-card">
        <h2 className="card-subtitle">State Counter</h2>
        
        {/* Value Display */}
        <div className="counter-display">
          <h1 className="counter-value">{myval}</h1>
        </div>

        {/* Action Controls */}
        <div className="controls-wrapper">
          <div className="button-row">
            <button 
              className="btn btn-secondary" 
              onClick={() => dispatch(decrement())}
            >
              -
            </button>
            <button 
              className="btn btn-primary" 
              onClick={() => dispatch(increment())}
            >
              +
            </button>
          </div>
          
          <button 
            className="btn-reset" 
            onClick={() => dispatch(reset())}
          >
            Reset Matrix
          </button>
        </div>
      </div>

      <p className="footer-text">Powered by Muhammad Hassan Baig</p>
    </div>
  )
}

export default App