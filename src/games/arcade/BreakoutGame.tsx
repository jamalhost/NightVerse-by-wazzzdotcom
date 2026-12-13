import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

export const BreakoutGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(isPaused);
  pausedRef.current = isPaused;

  const callbacksRef = useRef({ onScoreChange, onGameOver });
  callbacksRef.current = { onScoreChange, onGameOver };

  const [hud, setHud] = useState({ lives: 3, wave: 1, score: 0 });
  const steerRef = useRef<-1 | 0 | 1>(0);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const W = 480;
    const H = 400;

    class BreakoutScene extends Phaser.Scene {
      private paddle!: Phaser.GameObjects.Rectangle;
      private ball!: Phaser.GameObjects.Arc;
      private bricks: Array<{ rect: Phaser.GameObjects.Rectangle; hp: number }> = [];
      private vx = 185;
      private vy = -220;
      private score = 0;
      private lives = 3;
      private wave = 1;
      private ended = false;
      private targetX = W / 2;
      private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;

      constructor() {
        super('BreakoutScene');
      }

      create() {
        this.cameras.main.setBackgroundColor('#0B1323');
        this.paddle = this.add.rectangle(W / 2, H - 28, 92, 12, 0xf5f7fb);
        this.ball = this.add.circle(W / 2, H - 46, 7, 0x6eb4ff);

        this.spawnBricks();

        this.cursors = this.input.keyboard?.createCursorKeys();
        this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
          if (p.isDown || p.wasTouch) {
            this.targetX = Phaser.Math.Clamp(p.x, 48, W - 48);
          }
        });
        this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
          this.targetX = Phaser.Math.Clamp(p.x, 48, W - 48);
        });
      }

      private spawnBricks() {
        this.bricks.forEach((b) => b.rect.destroy());
        this.bricks = [];
        const colors = [0x6eb4ff, 0xa78bfa, 0x4ade80, 0x60a5fa];
        const cols = 7;
        const rows = 4;
        const bw = 56;
        const bh = 18;
        const gap = 8;
        const startX = (W - (cols * bw + (cols - 1) * gap)) / 2 + bw / 2;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const rect = this.add.rectangle(
              startX + c * (bw + gap),
              48 + r * (bh + gap),
              bw,
              bh,
              colors[r % colors.length]
            );
            this.bricks.push({ rect, hp: 1 });
          }
        }
      }

      private resetBall() {
        this.ball.setPosition(this.paddle.x, H - 46);
        this.vx = (Math.random() > 0.5 ? 1 : -1) * (175 + this.wave * 15);
        this.vy = -(220 + this.wave * 15);
      }

      update(_time: number, rawDelta: number) {
        if (pausedRef.current || this.ended) return;
        const dt = Math.min(rawDelta / 1000, 0.05);

        let dir = steerRef.current;
        if (this.cursors?.left.isDown) dir = -1;
        else if (this.cursors?.right.isDown) dir = 1;

        if (dir !== 0) {
          this.targetX = Phaser.Math.Clamp(this.paddle.x + dir * 340 * dt, 48, W - 48);
        }

        this.paddle.x = Phaser.Math.Linear(this.paddle.x, this.targetX, 0.4);

        this.ball.x += this.vx * dt;
        this.ball.y += this.vy * dt;

        // Walls
        if (this.ball.x <= 8) {
          this.ball.x = 8;
          this.vx = Math.abs(this.vx);
          audioEngine.play('tap', 1.1);
        } else if (this.ball.x >= W - 8) {
          this.ball.x = W - 8;
          this.vx = -Math.abs(this.vx);
          audioEngine.play('tap', 1.1);
        }
        if (this.ball.y <= 8) {
          this.ball.y = 8;
          this.vy = Math.abs(this.vy);
          audioEngine.play('tap', 0.95);
        }

        // Paddle collision
        if (
          this.vy > 0 &&
          this.ball.y >= this.paddle.y - 13 &&
          this.ball.y <= this.paddle.y + 8 &&
          Math.abs(this.ball.x - this.paddle.x) <= 52
        ) {
          const offset = (this.ball.x - this.paddle.x) / 46;
          const speed = Math.hypot(this.vx, this.vy);
          const ang = offset * 0.95;
          this.vx = Math.sin(ang) * speed;
          this.vy = -Math.cos(ang) * speed;
          this.ball.y = this.paddle.y - 14;
          audioEngine.play('bounce');
          audioEngine.vibrate(10);
        }

        // Bricks collision
        for (let i = this.bricks.length - 1; i >= 0; i--) {
          const b = this.bricks[i];
          if (
            Math.abs(this.ball.x - b.rect.x) <= 34 &&
            Math.abs(this.ball.y - b.rect.y) <= 15
          ) {
            this.vy = -this.vy;
            b.rect.destroy();
            this.bricks.splice(i, 1);
            this.score += 15;
            setHud({ lives: this.lives, wave: this.wave, score: this.score });
            callbacksRef.current.onScoreChange(this.score);
            audioEngine.play('score', 1.05);
            audioEngine.vibrate(12);
            break;
          }
        }

        if (this.bricks.length === 0) {
          this.wave += 1;
          this.score += 100;
          setHud({ lives: this.lives, wave: this.wave, score: this.score });
          callbacksRef.current.onScoreChange(this.score);
          audioEngine.play('chime');
          this.spawnBricks();
          this.resetBall();
        }

        if (this.ball.y > H + 12) {
          this.lives -= 1;
          setHud({ lives: this.lives, wave: this.wave, score: this.score });
          if (this.lives <= 0) {
            this.ended = true;
            callbacksRef.current.onGameOver({
              score: this.score,
              won: this.score >= 150,
            });
          } else {
            audioEngine.play('lose');
            this.resetBall();
          }
        }
      }
    }

    const game = new Phaser.Game({
      type: Phaser.CANVAS,
      parent: el,
      width: W,
      height: H,
      backgroundColor: '#0B1323',
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: BreakoutScene,
    });

    return () => {
      game.destroy(true);
    };
  }, []);

  return (
    <div className="w-full max-w-lg flex flex-col items-center gap-4">
      <div className="w-full flex items-center justify-between text-xs text-[#8996A8] px-1 font-mono-num">
        <span>
          {language === 'id' ? 'Gelombang' : 'Wave'} {hud.wave}
        </span>
        <span className="text-[#6EB4FF]">{hud.score} pts</span>
        <span>
          {language === 'id' ? 'Nyawa' : 'Lives'}: {hud.lives}
        </span>
      </div>

      <div
        ref={mountRef}
        data-testid="breakout-canvas-host"
        className="w-full aspect-[6/5] rounded-2xl overflow-hidden border border-white/10 touch-none bg-[#0B1323]"
      />

      <div className="flex items-center gap-3 w-full max-w-xs">
        <button
          type="button"
          onPointerDown={() => (steerRef.current = -1)}
          onPointerUp={() => (steerRef.current = 0)}
          onPointerLeave={() => (steerRef.current = 0)}
          className="flex-1 min-h-[48px] rounded-xl bg-[#172338] border border-white/10 text-sm font-medium text-[#F5F7FB] active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          {language === 'id' ? 'Kiri' : 'Left'}
        </button>
        <button
          type="button"
          onPointerDown={() => (steerRef.current = 1)}
          onPointerUp={() => (steerRef.current = 0)}
          onPointerLeave={() => (steerRef.current = 0)}
          className="flex-1 min-h-[48px] rounded-xl bg-[#172338] border border-white/10 text-sm font-medium text-[#F5F7FB] active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          {language === 'id' ? 'Kanan' : 'Right'}
        </button>
      </div>
    </div>
  );
};

export default BreakoutGame;
