/** ゲーム状態の型定義 */

/** 円盤を表す型 */
export interface Disk {
  id: number;
  size: number; // 1-3 (小-大)
  color: string;
}

/** 杆の状態（円盤IDの配列） */
export type PegState = number[];

/** ゲーム全体の状態 */
export interface GameState {
  pegs: [PegState, PegState, PegState]; // 3本の杆
  moveCount: number;
  isGameClear: boolean;
}

/** ゲームの設定 */
export interface GameConfig {
  diskCount: number; // 円盤数（3-5）
}
