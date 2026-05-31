import './App.css' // Optional: keeps the default Vite styling
import React, { useState } from 'react';

function App() {
  // State management
  const [count, setCount] = useState(0);
  const[name,setName] = useState('user');

  // Event handlers
  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => {
    if (count > 0) setCount(count - 1);
  };
function changeText(e){
      setName(e.target.value)
    }
  

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Current State: {count}</h2>
        
        <div style={styles.buttonGroup}>
          <button onClick={handleIncrement} style={{...styles.button, backgroundColor: '#4CAF50'}}>
            Increase
          </button>
          
          <button onClick={handleDecrement} style={{...styles.button, backgroundColor: '#f44336'}}>
            Decrease
          </button>
          
          <button onClick={() => setCount(0)} style={{...styles.button, backgroundColor: '#2196F3'}}>
            Reset
          </button>
        </div>
      </div>

      <div style={{ marginLeft: '40px' }}> {/* Small style adjustment so it doesn't overlap */}
        <input placeholder='Enter your name' onChange={changeText} style={{ color: 'black', padding: '5px' }} />
        <h1>Hello, {name}</h1>
      </div>
    </div>
    
  );
}

// Inline Styles for simplicity
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh', // Takes up full screen height
    width: '100vw',  // Takes up full screen width
    backgroundColor: '#282c34',
    color: 'white',
    margin: 0,
  },
  card: {
    textAlign: 'center',
    padding: '40px',
    borderRadius: '12px',
    backgroundColor: '#333',
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '20px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px', // Adds space between buttons
  },
  button: {
    padding: '10px 20px',
    fontSize: '1rem',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'opacity 0.2s',
  }
};

export default App;





