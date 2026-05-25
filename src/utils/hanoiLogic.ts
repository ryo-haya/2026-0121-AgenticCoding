import type { GameState } from '../types/hanoi';

/**
 * ゲームを初期化する
 * @param diskCount - 円盤の数
 * @returns 初期化されたゲーム状態
 */
export function initializeGame(diskCount: number): GameState {
  const disks: number[] = [];
  for (let i = diskCount - 1; i >= 0; i--) {
    disks.push(i);
  }
  return {
    pegs: [disks, [], []],
    moveCount: 0,
    isGameClear: false,
  };
}

/**
 * 杆の一番上の円盤サイズを取得する
 * @param game - ゲーム状態
 * @param pegIndex - 杆のインデックス（0-2）
 * @returns 一番上の円盤のサイズ。杆が空の場合は-1
 */
export function getTopDiskSize(game: GameState, pegIndex: number): number {
  const peg = game.pegs[pegIndex] ?? [];
  return peg.length > 0 ? peg[peg.length - 1]! : -1;
}

/**
 * 円盤を移動できるかチェックする
 * @param game - ゲーム状態
 * @param fromPegIndex - 移動元の杆
 * @param toPegIndex - 移動先の杆
 * @returns 移動可能ならtrue
 */
export function canMoveDisk(
  game: GameState,
  fromPegIndex: number,
  toPegIndex: number
): boolean {
  const fromSize = getTopDiskSize(game, fromPegIndex);
  if (fromSize === -1) return false; // 元の杆が空

  const toSize = getTopDiskSize(game, toPegIndex);
  if (toSize === -1) return true; // 先の杆が空なら移動可能

  return fromSize < toSize; // 小さい円盤のみ移動可能
}

/**
 * 円盤を移動する
 * @param game - ゲーム状態（変更される）
 * @param fromPegIndex - 移動元の杆
 * @param toPegIndex - 移動先の杆
 * @returns 移動に成功したかどうか
 */
export function moveDisk(
  game: GameState,
  fromPegIndex: number,
  toPegIndex: number
): boolean {
  if (!canMoveDisk(game, fromPegIndex, toPegIndex)) {
    return false;
  }

  const fromPeg = game.pegs[fromPegIndex];
  const disk = fromPeg?.pop();
  
  if (disk !== undefined) {
    const toPeg = game.pegs[toPegIndex];
    if (toPeg) {
      toPeg.push(disk);
      game.moveCount += 1;

      // クリア判定を更新
      game.isGameClear = isGameClear(game);

      return true;
    }
  }

  return false;
}

/**
 * ゲームがクリアしたかチェックする
 * @param game - ゲーム状態
 * @returns クリアしていればtrue
 */
export function isGameClear(game: GameState): boolean {
  // 第1杆と第2杆が空で、第3杆に全ての円盤がある
  return (
    game.pegs[0].length === 0 &&
    game.pegs[1].length === 0 &&
    game.pegs[2].length > 0
  );
}
