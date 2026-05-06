import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function FighterForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    weight: '',
    height: '',
    reach: '',
    country: ''
  })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const token = localStorage.getItem('token')
    await fetch('http://localhost:3000/fighters', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        ...form,
        weight: Number(form.weight),
        height: Number(form.height),
        reach: Number(form.reach)
      })
    })
    navigate('/fighters')
  }

  return (
    <div>
      <h1>ახალი მებრძოლი</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px' }}>
        <input name="name" placeholder="სახელი" value={form.name} onChange={handleChange} />
        <input name="weight" placeholder="წონა (kg)" value={form.weight} onChange={handleChange} />
        <input name="height" placeholder="სიმაღლე (cm)" value={form.height} onChange={handleChange} />
        <input name="reach" placeholder="Reach (cm)" value={form.reach} onChange={handleChange} />
        <input name="country" placeholder="ქვეყანა" value={form.country} onChange={handleChange} />
        <button onClick={handleSubmit}>დამატება</button>
      </div>
    </div>
  )
}

export default FighterForm