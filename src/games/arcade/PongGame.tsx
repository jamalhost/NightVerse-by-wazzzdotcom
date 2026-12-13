import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

export const PongGame: React.FC<GameComponentProps> = ({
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

  const [scores, setScores] = useState({ player: 0, ai: 0 });
  const moveDirRef = useRef<-1 | 0 | 1>(0);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const W = 540;
    const H = 360;

    class PongScene extends Phaser.Scene {
      private playerPaddle!: Phaser.GameObjects.Rectangle;
      private aiPaddle!: Phaser.GameObjects.Rectangle;
      private ball!: Phaser.GameObjects.Arc;
      private vx = 230;
      private vy = 150;
      private pScore = 0;
      private aScore = 0;
      private ended = false;
      private targetY = H / 2;
      private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;

      constructor() {
        super('PongScene');
      }

      create() {
        this.cameras.main.setBackgroundColor('#0D1526');

        // Center dashed line
        for (let y = 14; y < H; y += 24) {
          this.add.rectangle(W / 2, y, 3, 12, 0x8996a8, 0.25);
        }

        this.playerPaddle = this.add.rectangle(26, H / 2, 12, 74, 0x6eb4ff);
        this.aiPaddle = this.add.rectangle(W - 26, H / 2, 12, 74, 0xa78bfa);
        this.ball = this.add.circle(W / 2, H / 2, 8, 0xf5f7fb);

        this.cursors = this.input.keyboard?.createCursorKeys();
        this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
          if (p.isDown || p.wasTouch) {
            this.targetY = Phaser.Math.Clamp(p.y, 42, H - 42);
          }
        });
        this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
          this.targetY = Phaser.Math.Clamp(p.y, 42, H - 42);
        });
      }

      private resetBall(serveRight: boolean) {
        this.ball.setPosition(W / 2, H / 2);
        const angle = Phaser.Math.FloatBetween(-0.55, 0.55);
        const speed = 250;
        this.vx = Math.cos(angle) * speed * (serveRight ? 1 : -1);
        this.vy = Math.sin(angle) * speed;
      }

      update(_time: number, rawDelta: number) {
        if (pausedRef.current || this.ended) return;
        const dt = Math.min(rawDelta / 1000, 0.05);

        // Keyboard or touch buttons
        let dir = moveDirRef.current;
        if (this.cursors?.up.isDown) dir = -1;
        else if (this.cursors?.down.isDown) dir = 1;

        if (dir !== 0) {
          this.targetY = Phaser.Math.Clamp(this.playerPaddle.y + dir * 320 * dt, 42, H - 42);
        }

        this.playerPaddle.y = Phaser.Math.Linear(this.playerPaddle.y, this.targetY, 0.35);

        // Adaptive AI
        const aiSpeed = 215;
        if (this.ball.y > this.aiPaddle.y + 8) this.aiPaddle.y += aiSpeed * dt;
        else if (this.ball.y < this.aiPaddle.y - 8) this.aiPaddle.y -= aiSpeed * dt;
        this.aiPaddle.y = Phaser.Math.Clamp(this.aiPaddle.y, 42, H - 42);

        // Move ball
        this.ball.x += this.vx * dt;
        this.ball.y += this.vy * dt;

        if (this.ball.y <= 8) {
          this.ball.y = 8;
          this.vy = Math.abs(this.vy);
          audioEngine.play('tap', 1.1);
        } else if (this.ball.y >= H - 8) {
          this.ball.y = H - 8;
          this.vy = -Math.abs(this.vy);
          audioEngine.play('tap', 0.9);
        }

        // Paddle collisions
        if (
          this.vx < 0 &&
          this.ball.x <= this.playerPaddle.x + 14 &&
          this.ball.x >= this.playerPaddle.x - 10 &&
          Math.abs(this.ball.y - this.playerPaddle.y) <= 44
        ) {
          const offset = (this.ball.y - this.playerPaddle.y) / 37;
          const speed = Math.min(430, Math.hypot(this.vx, this.vy) * 1.05);
          const ang = offset * 0.85;
          this.vx = Math.cos(ang) * speed;
          this.vy = Math.sin(ang) * speed;
          this.ball.x = this.playerPaddle.x + 15;
          audioEngine.play('bounce', 1.05);
          audioEngine.vibrate(10);
        }

        if (
          this.vx > 0 &&
          this.ball.x >= this.aiPaddle.x - 14 &&
          this.ball.x <= this.aiPaddle.x + 10 &&
          Math.abs(this.ball.y - this.aiPaddle.y) <= 44
        ) {
          const offset = (this.ball.y - this.aiPaddle.y) / 37;
          const speed = Math.min(430, Math.hypot(this.vx, this.vy) * 1.05);
          const ang = offset * 0.85;
          this.vx = -Math.cos(ang) * speed;
          this.vy = Math.sin(ang) * speed;
          this.ball.x = this.aiPaddle.x - 15;
          audioEngine.play('bounce', 0.9);
        }

        // Scoring
        if (this.ball.x < -10) {
          this.aScore += 1;
          setScores({ player: this.pScore, ai: this.aScore });
          audioEngine.play('lose');
          if (this.aScore >= 7) {
            this.ended = true;
            callbacksRef.current.onGameOver({ score: this.pScore * 20, won: false });
          } else {
            this.resetBall(true);
          }
        } else if (this.ball.x > W + 10) {
          this.pScore += 1;
          setScores({ player: this.pScore, ai: this.aScore });
          callbacksRef.current.onScoreChange(this.pScore * 25);
          audioEngine.play('score');
          if (this.pScore >= 7) {
            this.ended = true;
            callbacksRef.current.onGameOver({
              score: this.pScore * 25 + (7 - this.aScore) * 10,
              won: true,
            });
          } else {
            this.resetBall(false);
          }
        }
      }
    }

    const game = new Phaser.Game({
      type: Phaser.CANVAS,
      parent: el,
      width: W,
      height: H,
      backgroundColor: '#0D1526',
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: PongScene,
    });

    return () => {
      game.destroy(true);
    };
  }, []);

  return (
    <div className="w-full max-w-xl flex flex-col items-center gap-4">
      <div className="w-full flex items-center justify-between text-xs text-[#8996A8] px-1 font-mono-num">
        <span className="text-[#6EB4FF]">
          {language === 'id' ? 'Kamu' : 'You'}: {scores.player}
        </span>
        <span>{language === 'id' ? 'Target 7 poin' : 'First to 7'}</span>
        <span className="text-[#A78BFA]">AI: {scores.ai}</span>
      </div>

      <div
        ref={mountRef}
        data-testid="pong-canvas-host"
        className="w-full aspect-[3/2] rounded-2xl overflow-hidden border border-white/10 touch-none bg-[#0D1526]"
      />

      <div className="flex items-center gap-3 w-full max-w-xs">
        <button
          type="button"
          onPointerDown={() => (moveDirRef.current = -1)}
          onPointerUp={() => (moveDirRef.current = 0)}
          onPointerLeave={() => (moveDirRef.current = 0)}
          className="flex-1 min-h-[48px] rounded-xl bg-[#172338] border border-white/10 text-sm font-medium text-[#F5F7FB] active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          {language === 'id' ? 'Naik' : 'Up'}
        </button>
        <button
          type="button"
          onPointerDown={() => (moveDirRef.current = 1)}
          onPointerUp={() => (moveDirRef.current = 0)}
          onPointerLeave={() => (moveDirRef.current = 0)}
          className="flex-1 min-h-[48px] rounded-xl bg-[#172338] border border-white/10 text-sm font-medium text-[#F5F7FB] active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          {language === 'id' ? 'Turun' : 'Down'}
        </button>
      </div>
    </div>
  );
};

export default PongGame;
