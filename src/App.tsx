import { GameBoard } from './components/GameBoard';
import './styles/hanoi.css';

export function App() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>🗼 ハノイの塔</h1>
        <p>円盤を右の杆に全て移動させよう！</p>
      </header>
      <GameBoard diskCount={3} />
    </main>
  );
}
