import React, { useState, useEffect } from 'react';
import { Peg } from './Peg';
import {
  initializeGame,
  moveDisk,
  isGameClear,
} from '../utils/hanoiLogic';
import type { GameState } from '../types/hanoi';

interface GameBoardProps {
  diskCount?: number;
  className?: string;
}

/**
 * GameBoardコンポーネント：ゲーム全体を管理
 */
export const GameBoard: React.FC<GameBoardProps> = ({
  diskCount = 3,
  className = '',
}) => {
  const [game, setGame] = useState<GameState>(() =>
    initializeGame(diskCount)
  );
  const [fromPegIndex, setFromPegIndex] = useState<number | null>(null);
  const [draggedDiskId, setDraggedDiskId] = useState<number | null>(null);

  // ゲームをリセット
  const handleReset = () => {
    setGame(initializeGame(diskCount));
    setFromPegIndex(null);
    setDraggedDiskId(null);
  };

  // 円盤をドラッグ開始
  const handleDiskDragStart = (pegIndex: number, diskId: number) => {
    setFromPegIndex(pegIndex);
    setDraggedDiskId(diskId);
  };

  // 円盤をドロップ
  const handleDiskDrop = (toPegIndex: number) => {
    if (fromPegIndex === null || fromPegIndex === toPegIndex) {
      setFromPegIndex(null);
      setDraggedDiskId(null);
      return;
    }

    // ドラッグされた円盤が移動元の最上位かチェック
    const topDiskId = game.pegs[fromPegIndex]?.[game.pegs[fromPegIndex].length - 1];
    if (draggedDiskId !== topDiskId) {
      setFromPegIndex(null);
      setDraggedDiskId(null);
      return;
    }

    // ゲーム状態のコピーを作成
    const newGame = {
      ...game,
      pegs: [
        [...game.pegs[0]],
        [...game.pegs[1]],
        [...game.pegs[2]],
      ] as [number[], number[], number[]],
    };

    // 円盤を移動
    const success = moveDisk(newGame, fromPegIndex, toPegIndex);
    if (success) {
      setGame(newGame);
    }

    setFromPegIndex(null);
    setDraggedDiskId(null);
  };

  return (
    <div
      className={`game-board ${className}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2rem',
        padding: '2rem',
        backgroundColor: '#fff9e6',
        borderRadius: '8px',
        maxWidth: '600px',
        margin: '0 auto',
      }}
    >
      {/* ゲームクリア表示 */}
      {game.isGameClear && (
        <div
          style={{
            backgroundColor: '#FFD700',
            padding: '1rem',
            borderRadius: '8px',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#FF6B6B',
            textAlign: 'center',
            animation: 'pulse 1s infinite',
          }}
        >
          🎉 クリアしました！ 🎉
          <br />
          移動回数：{game.moveCount}回
        </div>
      )}

      {/* 移動回数表示 */}
      <div
        style={{
          fontSize: '1.25rem',
          fontWeight: 'bold',
          color: '#333',
        }}
      >
        移動回数：<span style={{ color: '#FF6B6B' }}>{game.moveCount}</span>
        回
      </div>

      {/* ゲームボード */}
      <div
        style={{
          display: 'flex',
          gap: '2rem',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        {game.pegs.map((diskIds, pegIndex) => (
          <Peg
            key={pegIndex}
            pegIndex={pegIndex}
            diskIds={diskIds}
            onDiskDragStart={handleDiskDragStart}
            onDiskDrop={handleDiskDrop}
          />
        ))}
      </div>

      {/* ルール説明 */}
      <div
        style={{
          backgroundColor: '#E8F4F8',
          padding: '1rem',
          borderRadius: '8px',
          fontSize: '0.875rem',
          lineHeight: '1.6',
          maxWidth: '500px',
        }}
      >
        <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>
          📚 ルール：
        </div>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>大きい円盤の上に小さい円盤は置けません</li>
          <li>1回に1枚だけ円盤を移動できます</li>
          <li>3本の杆すべての円盤を右の杆に移動させましょう</li>
        </ul>
      </div>

      {/* リセットボタン */}
      <button
        onClick={handleReset}
        style={{
          padding: '0.75rem 1.5rem',
          fontSize: '1rem',
          fontWeight: 'bold',
          backgroundColor: '#4ECDC4',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          transition: 'background-color 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#45B7D1';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#4ECDC4';
        }}
      >
        🔄 もう一度
      </button>

      {/* アニメーション定義 */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
};
