// list kotak kartu-kartu
import FlashCard from './FlashCard';

export default function CardList({ data, activeCardId, onCardClick }) {
  return (
    <div className="card-list">
      {data.map((card, index) => (
        <FlashCard 
          key={card.id} 
          card={card} 
          index={index + 1}
          isActive={card.id === activeCardId}
          onClick={() => onCardClick(card.id)}
        />
      ))}
    </div>
  );
}
