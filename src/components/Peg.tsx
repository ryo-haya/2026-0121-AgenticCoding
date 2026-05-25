import React from 'react';
import { Disk } from './Disk';

interface PegProps {
  /** 杆上の円盤ID配列 */
  diskIds: number[];
  /** 杆のインデックス（0-2） */
  pegIndex: number;
  /** ドラッグ開始時のコールバック */
  onDiskDragStart: (pegIndex: number, diskId: number) => void;
  /** ドラッグ終了時のコールバック */
  onDiskDrop: (toPegIndex: number) => void;
  /** クラス名 */
  className?: string;
}

/**
 * Pegコンポーネント：1本の杆とその上の円盤を表示
 */
export const Peg: React.FC<PegProps> = ({
  diskIds,
  pegIndex,
  onDiskDragStart,
  onDiskDrop,
  className = '',
}) => {
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    onDiskDrop(pegIndex);
  };

  return (
    <div
      className={`peg ${className}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: '150px',
        height: '300px',
        backgroundColor: '#f0f0f0',
        border: '2px solid #333',
        borderRadius: '4px',
        padding: '1rem',
        position: 'relative',
        gap: '0.5rem',
      }}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* 杆の棒を表示 */}
      <div
        style={{
          position: 'absolute',
          bottom: '10px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '4px',
          height: '240px',
          backgroundColor: '#8B4513',
          zIndex: 0,
        }}
      />

      {/* 円盤を積み重ねて表示 */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column-reverse',
          gap: '0.25rem',
          justifyContent: 'flex-start',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
          minHeight: '100%',
        }}
      >
        {diskIds.map((diskId) => (
          <Disk
            key={diskId}
            id={diskId}
            size={diskId}
            onDragStart={() =>
              onDiskDragStart(pegIndex, diskId)
            }
            isTopDisk={diskId === diskIds[diskIds.length - 1]}
          />
        ))}
      </div>
    </div>
  );
};
