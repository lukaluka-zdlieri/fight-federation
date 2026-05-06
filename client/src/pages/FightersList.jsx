import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function FightersList() {
  const [fighters, setFighters] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    fetch('http://localhost:3000/fighters')
      .then(r => r.json())
      .then(data => setFighters(data))
  }, [])

  return (
    <div>
      <h1>მებრძოლები</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {fighters.map(fighter => (
          <div
            key={fighter.id}
            onClick={() => navigate(`/fighters/${fighter.id}`)}
            style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', cursor: 'pointer' }}
          >
            <h3>{fighter.name}</h3>
            <p>🌍 {fighter.country}</p>
            <p>⚖️ {fighter.weight} kg</p>
            <p>📏 {fighter.height} cm</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FightersList