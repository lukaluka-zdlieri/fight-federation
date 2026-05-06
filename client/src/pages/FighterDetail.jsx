import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function FighterDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [fighter, setFighter] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:3000/fighters/${id}`)
      .then(r => r.json())
      .then(data => setFighter(data))
  }, [id])

  if (!fighter) return <p>იტვირთება...</p>

  return (
    <div>
      <button onClick={() => navigate('/fighters')}>← უკან</button>
      <h1>{fighter.name}</h1>
      <p>🌍 {fighter.country}</p>
      <p>⚖️ {fighter.weight} kg</p>
      <p>📏 {fighter.height} cm</p>
      <p>👐 Reach: {fighter.reach} cm</p>

      <h2>ბრძოლების ისტორია</h2>
      {fighter.fights.length === 0 && fighter.fightAs.length === 0 ? (
        <p>ბრძოლები არ არის</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #ccc' }}>
              <th style={{ textAlign: 'left', padding: '8px' }}>მეტოქე</th>
              <th style={{ textAlign: 'left', padding: '8px' }}>შედეგი</th>
              <th style={{ textAlign: 'left', padding: '8px' }}>მეთოდი</th>
              <th style={{ textAlign: 'left', padding: '8px' }}>რაუნდი</th>
            </tr>
          </thead>
          <tbody>
            {fighter.fights.map(fight => (
              <tr key={fight.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '8px' }}>{fight.opponent.name}</td>
                <td style={{ padding: '8px' }}>
                  {fight.winnerId === Number(id) ? '✅ გამარჯვება' : '❌ წაგება'}
                </td>
                <td style={{ padding: '8px' }}>{fight.method}</td>
                <td style={{ padding: '8px' }}>{fight.round}</td>
              </tr>
            ))}
            {fighter.fightAs.map(fight => (
              <tr key={fight.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '8px' }}>{fight.fighter.name}</td>
                <td style={{ padding: '8px' }}>
                  {fight.winnerId === Number(id) ? '✅ გამარჯვება' : '❌ წაგება'}
                </td>
                <td style={{ padding: '8px' }}>{fight.method}</td>
                <td style={{ padding: '8px' }}>{fight.round}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default FighterDetail