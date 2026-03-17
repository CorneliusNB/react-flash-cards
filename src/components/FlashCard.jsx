// komponen buat satu kartu aja
export default function FlashCard({ card, index, isActive, onClick }) {
  const { question, answer, difficulty } = card;

  // atur warna label berdasarkan tingkat kesulitan
  const difficultyClass = difficulty.toLowerCase();

  return (
    <div 
      className={`flash-card ${isActive ? 'active' : ''}`} 
      onClick={onClick}
    >
      <div className="card-inner">
        {!isActive ? (
          <div className="card-front">
            <span className="question-label">Question {index}</span>
            <h2 className="question-text">{question}</h2>
            <div className={`difficulty-badge badge-${difficultyClass}`}>
              {difficulty}
            </div>
          </div>
        ) : (
          <div className="card-back">
            <div className="answer-header">
              <span className="answer-label">Answer :</span>
              <div className={`difficulty-badge badge-${difficultyClass}`}>
                {difficulty}
              </div>
            </div>
            <p className="answer-text">{answer}</p>
          </div>
        )}
      </div>
    </div>
  );
}
