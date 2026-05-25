import React from 'react';

interface DiskProps {
  /** 円盤のサイズ（0-4） */
  size: number;
  /** 円盤ID */
  id: number;
  /** ドラッグ開始時のコールバック */
  onDragStart: () => void;
  /** この円盤が最上位かどうか */
  isTopDisk: boolean;
  /** クラス名 */
  className?: string;
}

/**
 * Diskコンポーネント：個別の円盤を表示
 */
export const Disk: React.FC<DiskProps> = ({
  size,
  id,
  onDragStart,
  isTopDisk,
  className = '',
}) => {
  // サイズに応じた幅（単位：rem）
  const baseWidth = 1.5; // 最小の円盤
  const width = baseWidth + size * 0.8;

  // サイズに応じた色パレット（子ども向けカラフル）
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
  const bgColor = colors[size];

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    if (!isTopDisk) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('diskId', id.toString());
    onDragStart();
  };

  return (
    <div
      draggable={isTopDisk}
      onDragStart={handleDragStart}
      className={`disk ${className}`}
      style={{
        width: `${width}rem`,
        height: '2rem',
        backgroundColor: bgColor,
        borderRadius: '0.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: isTopDisk ? 'grab' : 'not-allowed',
        userSelect: 'none',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        fontSize: '0.875rem',
        fontWeight: 'bold',
        color: '#fff',
        textShadow: '0 1px 2px rgba(0,0,0,0.3)',
        transition: 'transform 0.1s ease',
        opacity: isTopDisk ? 1 : 0.7,
      }}
      onDragEnd={(e) => {
        e.currentTarget.style.opacity = '1';
      }}
      onDrag={(e) => {
        if (e.currentTarget && isTopDisk) {
          e.currentTarget.style.opacity = '0.6';
        }
      }}
    >
      {size + 1}
    </div>
  );
};
