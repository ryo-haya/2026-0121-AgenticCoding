import { describe, it, expect } from 'vitest';
import {
  initializeGame,
  canMoveDisk,
  moveDisk,
  isGameClear,
  getTopDiskSize,
} from './hanoiLogic';
import type { GameState } from '../types/hanoi';

describe('hanoiLogic', () => {
  describe('initializeGame', () => {
    it('3個の円盤で初期化できる', () => {
      const game = initializeGame(3);
      expect(game.pegs[0]).toHaveLength(3);
      expect(game.pegs[1]).toHaveLength(0);
      expect(game.pegs[2]).toHaveLength(0);
      expect(game.moveCount).toBe(0);
      expect(game.isGameClear).toBe(false);
    });

    it('最初の杆に円盤が大きい順に積まれている', () => {
      const game = initializeGame(3);
      // 0が最小、2が最大
      expect(game.pegs[0][0]).toBe(2); // 一番下（大）
      expect(game.pegs[0][1]).toBe(1);
      expect(game.pegs[0][2]).toBe(0); // 一番上（小）
    });

    it('5個の円盤で初期化できる', () => {
      const game = initializeGame(5);
      expect(game.pegs[0]).toHaveLength(5);
    });
  });

  describe('getTopDiskSize', () => {
    it('杆の一番上の円盤サイズを取得できる', () => {
      const game = initializeGame(3);
      expect(getTopDiskSize(game, 0)).toBe(0); // 最小
      expect(getTopDiskSize(game, 1)).toBe(-1); // 空
      expect(getTopDiskSize(game, 2)).toBe(-1); // 空
    });
  });

  describe('canMoveDisk', () => {
    it('空の杆に円盤を移動できる', () => {
      const game = initializeGame(3);
      expect(canMoveDisk(game, 0, 1)).toBe(true);
    });

    it('より小さい円盤の上に円盤を移動できる', () => {
      const game = initializeGame(3);
      game.pegs[0] = [2, 0]; // サイズ2と0
      game.pegs[1] = [1]; // サイズ1
      expect(canMoveDisk(game, 0, 1)).toBe(true); // 0は1より小さい
    });

    it('より大きい円盤の上には移動できない', () => {
      const game = initializeGame(3);
      game.pegs[0] = [2, 1]; // サイズ2と1
      game.pegs[1] = [0]; // サイズ0
      expect(canMoveDisk(game, 0, 1)).toBe(false); // 1は0より大きい
    });

    it('空の杆からは移動できない', () => {
      const game = initializeGame(3);
      expect(canMoveDisk(game, 1, 0)).toBe(false);
    });
  });

  describe('moveDisk', () => {
    it('円盤を別の杆に移動できる', () => {
      const game = initializeGame(3);
      const result = moveDisk(game, 0, 1);
      expect(result).toBe(true);
      expect(game.pegs[0]).toHaveLength(2);
      expect(game.pegs[1]).toHaveLength(1);
      expect(game.pegs[1][0]).toBe(0);
      expect(game.moveCount).toBe(1);
    });

    it('不正な移動はできない', () => {
      const game = initializeGame(3);
      moveDisk(game, 0, 1); // 最小を移動
      const result = moveDisk(game, 0, 1); // 次は移動できない
      expect(result).toBe(false);
      expect(game.moveCount).toBe(1); // 移動回数は増えない
    });
  });

  describe('isGameClear', () => {
    it('全円盤が第3杆に移動していないとクリアではない', () => {
      const game = initializeGame(3);
      expect(isGameClear(game)).toBe(false);
    });

    it('全円盤が第3杆に移動したらクリア', () => {
      const game: GameState = {
        pegs: [[], [], [2, 1, 0]],
        moveCount: 7,
        isGameClear: false,
      };
      expect(isGameClear(game)).toBe(true);
    });

    it('3個の円盤の最小移動数は7回', () => {
      // これは情報的なテストで、アルゴリズムの参照
      // 2^n - 1 = 2^3 - 1 = 7
      expect(Math.pow(2, 3) - 1).toBe(7);
    });
  });
});
