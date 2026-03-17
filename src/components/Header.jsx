// komponen header buat nampilin judul dll
export default function Header() {
  return (
    <header className="header">
      <div className="badge">From Beginner to Advanced Questions</div>
      <div className="title-wrapper">
        <svg viewBox="-11.5 -10.23174 23 20.46348" className="react-logo">
          <circle cx="0" cy="0" r="2.05" fill="#61dafb"/>
          <g stroke="#61dafb" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2"/>
            <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
            <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
          </g>
        </svg>
        <h1>The React Flash Cards.</h1>
      </div>
      <p className="subtitle">Test your react knowledge by answering the flashcards below</p>
    </header>
  );
}
