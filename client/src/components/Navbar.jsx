import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const role = localStorage.getItem('role')
  const token = localStorage.getItem('token')

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    navigate('/login')
  }

  return (
    <nav style={{
      background: '#1a1a1a',
      padding: '16px 24px',
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'center',
      gap: '24px'
    }}>
      <span style={{ color: 'white', fontWeight: 'bold', fontSize: '20px' }}>
        🥊 Fight Federation
      </span>
      <Link to="/fighters" style={{ color: '#ccc', textDecoration: 'none' }}>
        მებრძოლები
      </Link>
      {role === 'admin' && (
        <Link to="/fighters/new" style={{ color: '#ccc', textDecoration: 'none' }}>
          + დამატება
        </Link>
      )}
      <div style={{ marginLeft: 'auto' }}>
        {token ? (
          <button onClick={handleLogout} style={{ color: '#ccc', background: 'none', border: 'none', cursor: 'pointer' }}>
            Logout
          </button>
        ) : (
          <Link to="/login" style={{ color: '#ccc', textDecoration: 'none' }}>
            Login
          </Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar