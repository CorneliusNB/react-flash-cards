// file utama app.jsx
import { useState } from 'react';
import Header from './components/Header';
import CardList from './components/CardList';
import { data } from './data';
import './index.css';

function App() {
  const [activeCardId, setActiveCardId] = useState(null);

  const handleCardClick = (id) => {
    // kalau kartu yg diklik udah kebuka, tutup aja. kalau belum, buka
    setActiveCardId(prevId => prevId === id ? null : id);
  };

  return (
    <div className="app-container">
      <Header />
      <CardList 
        data={data} 
        activeCardId={activeCardId} 
        onCardClick={handleCardClick} 
      />
    </div>
  );
}

export default App;
