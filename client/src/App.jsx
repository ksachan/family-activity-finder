import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    city: '',
    kidsAges: '',
    availability: '',
    maxDistance: 10,
    preferences: ''
  })
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSliderChange = (e) => {
    setFormData(prev => ({
      ...prev,
      maxDistance: parseInt(e.target.value)
    }))
  }

  const handleClear = () => {
    setFormData({
      city: '',
      kidsAges: '',
      availability: '',
      maxDistance: 10,
      preferences: ''
    })
    setRecommendations([])
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setRecommendations([])

    try {
      const response = await fetch('http://localhost:3001/api/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        throw new Error('Failed to get recommendations')
      }

      const data = await response.json()
      setRecommendations(data.recommendations)
    } catch (err) {
      setError('Something went wrong. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header>
        <div className="header-left">
          <div className="logo">🎯</div>
          <div>
            <h1>Family Activity Finder</h1>
            <p>Discover perfect activities for your family</p>
          </div>
        </div>
        {recommendations.length > 0 && (
          <button className="new-search-btn" onClick={handleClear}>
            New Search
          </button>
        )}
      </header>

      <main>
        <div className="form-panel">
          <div className="panel-header">
            <h2>Find Activities</h2>
            <p>Tell us about your family's preferences</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="city">📍 City</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="San Francisco"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="kidsAges">👶 Kid Ages</label>
              <input
                type="text"
                id="kidsAges"
                name="kidsAges"
                value={formData.kidsAges}
                onChange={handleChange}
                placeholder="7"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="availability">📅 Date & Time Availability</label>
              <input
                type="text"
                id="availability"
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                placeholder="sunday (tomorrow)"
                required
              />
            </div>

            <div className="form-group slider-group">
              <label>
                🚗 Maximum Distance: <span className="distance-value">{formData.maxDistance} miles</span>
              </label>
              <input
                type="range"
                min="1"
                max="50"
                value={formData.maxDistance}
                onChange={handleSliderChange}
                className="slider"
              />
              <div className="slider-labels">
                <span>1 mile</span>
                <span>25 miles</span>
                <span>50 miles</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="preferences">✨ Optional Preferences</label>
              <textarea
                id="preferences"
                name="preferences"
                value={formData.preferences}
                onChange={handleChange}
                placeholder="e.g., indoor activities, educational, budget-friendly"
                rows="3"
              />
            </div>

            <div className="button-group">
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? '🔍 Searching...' : '🔍 Search Activities'}
              </button>
              <button type="button" className="clear-btn" onClick={handleClear}>
                Clear
              </button>
            </div>
          </form>
        </div>

        <div className="results-panel">
          {!loading && recommendations.length === 0 && !error && (
            <div className="empty-state">
              <p>Fill out the form and click "Search Activities" to get personalized recommendations</p>
            </div>
          )}

          {error && <div className="error">{error}</div>}

          {loading && (
            <div className="loading">
              <p>Finding perfect activities for your family...</p>
            </div>
          )}

          {recommendations.length > 0 && (
            <>
              <div className="results-header">
                <div>
                  <h2>Top 5 Recommendations</h2>
                  <p>Perfect matches for your family</p>
                </div>
                <span className="sort-label">SORTED BY RELEVANCE</span>
              </div>

              {recommendations.map((rec, index) => (
                <div key={index} className="recommendation">
                  <div className="rec-number">#{index + 1}</div>
                  <div className="rec-content">
                    <div className="rec-header">
                      <span className="rec-emoji">{rec.emoji}</span>
                      <h3>{rec.title}</h3>
                    </div>
                    <p>{rec.description}</p>
                    <div className="rec-meta">
                      <span className="location">📍 {rec.location}</span>
                      <span className="distance">🚗 {rec.distance}</span>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
