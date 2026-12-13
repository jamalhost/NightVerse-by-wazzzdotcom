import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

export const StarDodgeGame: React.FC<GameComponentProps> = ({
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

  const steerRef = useRef<-1 | 0 | 1>(0);
  const [hud, setHud] = useState({ shields: 3, wave: 1, score: 0 });

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const W = 420;
    const H = 500;

    class StarDodgeScene extends Phaser.Scene {
      private ship!: Phaser.GameObjects.Triangle;
      private meteors: Array<{ obj: Phaser.GameObjects.Arc; vy: number; vx: number; r: number }> = [];
      private shards: Array<{ obj: Phaser.GameObjects.Polygon; vy: number }> = [];
      private stars: Array<{ dot: Phaser.GameObjects.Arc; speed: number }> = [];
      private laserWarn?: { rect: Phaser.GameObjects.Rectangle; x: number; timer: number; active: boolean };
      private targetX = W / 2;
      private score = 0;
      private shields = 3;
      private wave = 1;
      private elapsed = 0;
      private spawnTimer = 1.1; // Safe grace window on start
      private shardTimer = 1.8;
      private laserCooldown = 7;
      private invulnTimer = 0;
      private ended = false;
      private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
      private keyA?: Phaser.Input.Keyboard.Key;
      private keyD?: Phaser.Input.Keyboard.Key;

      constructor() {
        super('StarDodgeScene');
      }

      create() {
        this.cameras.main.setBackgroundColor('#091020');

        for (let i = 0; i < 36; i++) {
          const dot = this.add.circle(
            Math.random() * W,
            Math.random() * H,
            Math.random() > 0.7 ? 1.8 : 1,
            0xf5f7fb,
            0.35
          );
          this.stars.push({ dot, speed: 35 + Math.random() * 65 });
        }

        this.ship = this.add.triangle(W / 2, H - 52, 0, -16, 14, 14, -14, 14, 0x6eb4ff);
        this.ship.setStrokeStyle(2, 0xf5f7fb, 0.9);

        this.cursors = this.input.keyboard?.createCursorKeys();
        this.keyA = this.input.keyboard?.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keyD = this.input.keyboard?.addKey(Phaser.Input.Keyboard.KeyCodes.D);

        this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
          if (p.isDown || p.wasTouch) {
            this.targetX = Phaser.Math.Clamp(p.x, 22, W - 22);
          }
        });
        this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
          this.targetX = Phaser.Math.Clamp(p.x, 22, W - 22);
        });
      }

      private spawnMeteor() {
        const radius = 11 + Math.random() * 12;
        const x = 22 + Math.random() * (W - 44);
        const speedBase = 155 + this.wave * 32 + Math.random() * 55;
        const drift = this.wave >= 2 ? (Math.random() - 0.5) * (35 + this.wave * 10) : 0;
        const obj = this.add.circle(x, -radius - 6, radius, 0xf43f5e, 0.85);
        obj.setStrokeStyle(2, 0xfda4af, 0.75);
        this.meteors.push({ obj, vy: speedBase, vx: drift, r: radius });
      }

      private spawnShard() {
        const x = 28 + Math.random() * (W - 56);
        const obj = this.add.polygon(x, -16, [0, -10, 8, 0, 0, 10, -8, 0], 0x4ade80);
        obj.setStrokeStyle(1.5, 0xf5f7fb, 0.8);
        this.shards.push({ obj, vy: 145 + this.wave * 15 });
      }

      update(_time: number, rawDelta: number) {
        if (pausedRef.current || this.ended) return;
        const dt = Math.min(rawDelta / 1000, 0.05);

        this.elapsed += dt;
        const nextWave = Math.min(8, 1 + Math.floor(this.elapsed / 15));
        if (nextWave !== this.wave) {
          this.wave = nextWave;
          this.score += 30;
          audioEngine.play('chime');
          setHud({ shields: this.shields, wave: this.wave, score: this.score });
          callbacksRef.current.onScoreChange(this.score);
        }

        // Background starfield
        for (const s of this.stars) {
          s.dot.y += s.speed * (1 + this.wave * 0.12) * dt;
          if (s.dot.y > H + 4) {
            s.dot.y = -4;
            s.dot.x = Math.random() * W;
          }
        }

        // Player control
        let dir = steerRef.current;
        if (this.cursors?.left.isDown || this.keyA?.isDown) dir = -1;
        else if (this.cursors?.right.isDown || this.keyD?.isDown) dir = 1;

        if (dir !== 0) {
          this.targetX = Phaser.Math.Clamp(this.ship.x + dir * 320 * dt, 22, W - 22);
        }
        this.ship.x = Phaser.Math.Linear(this.ship.x, this.targetX, 0.35);

        if (this.invulnTimer > 0) {
          this.invulnTimer -= dt;
          this.ship.setAlpha(Math.sin(this.elapsed * 26) > 0 ? 0.35 : 1);
        } else {
          this.ship.setAlpha(1);
        }

        // Spawning
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
          this.spawnMeteor();
          this.spawnTimer = Math.max(0.24, 0.72 - this.wave * 0.065);
        }

        this.shardTimer -= dt;
        if (this.shardTimer <= 0) {
          this.spawnShard();
          this.shardTimer = 2.6;
        }

        // Telegraphed vertical laser hazard from wave 3+
        if (this.wave >= 3 && !this.laserWarn) {
          this.laserCooldown -= dt;
          if (this.laserCooldown <= 0) {
            const lx = 36 + Math.random() * (W - 72);
            const rect = this.add.rectangle(lx, H / 2, 26, H, 0xa78bfa, 0.18);
            rect.setStrokeStyle(1, 0xa78bfa, 0.55);
            this.laserWarn = { rect, x: lx, timer: 1.0, active: false };
            audioEngine.play('hint');
          }
        }

        if (this.laserWarn) {
          this.laserWarn.timer -= dt;
          if (!this.laserWarn.active && this.laserWarn.timer <= 0) {
            this.laserWarn.active = true;
            this.laserWarn.timer = 0.45;
            this.laserWarn.rect.setFillStyle(0xa78bfa, 0.72);
            audioEngine.play('bounce', 0.8);
          } else if (this.laserWarn.active) {
            if (this.invulnTimer <= 0 && Math.abs(this.ship.x - this.laserWarn.x) < 20) {
              this.takeHit();
            }
            if (this.laserWarn.timer <= 0) {
              this.laserWarn.rect.destroy();
              this.laserWarn = undefined;
              this.laserCooldown = Math.max(3.5, 6.5 - this.wave * 0.4);
            }
          }
        }

        // Update meteors
        for (let i = this.meteors.length - 1; i >= 0; i--) {
          const m = this.meteors[i];
          m.obj.y += m.vy * dt;
          m.obj.x = Phaser.Math.Clamp(m.obj.x + m.vx * dt, m.r, W - m.r);

          if (
            this.invulnTimer <= 0 &&
            Phaser.Math.Distance.Between(m.obj.x, m.obj.y, this.ship.x, this.ship.y) < m.r + 12
          ) {
            m.obj.destroy();
            this.meteors.splice(i, 1);
            this.takeHit();
            continue;
          }

          if (m.obj.y > H + m.r + 10) {
            m.obj.destroy();
            this.meteors.splice(i, 1);
            this.score += 5;
            setHud({ shields: this.shields, wave: this.wave, score: this.score });
            callbacksRef.current.onScoreChange(this.score);
          }
        }

        // Update shards
        for (let i = this.shards.length - 1; i >= 0; i--) {
          const s = this.shards[i];
          s.obj.y += s.vy * dt;
          if (Phaser.Math.Distance.Between(s.obj.x, s.obj.y, this.ship.x, this.ship.y) < 22) {
            s.obj.destroy();
            this.shards.splice(i, 1);
            this.score += 25;
            audioEngine.play('score', 1.15);
            audioEngine.vibrate(12);
            setHud({ shields: this.shields, wave: this.wave, score: this.score });
            callbacksRef.current.onScoreChange(this.score);
            continue;
          }
          if (s.obj.y > H + 20) {
            s.obj.destroy();
            this.shards.splice(i, 1);
          }
        }
      }

      private takeHit() {
        this.shields -= 1;
        this.invulnTimer = 1.25;
        audioEngine.play('lose');
        audioEngine.vibrate(30);
        setHud({ shields: this.shields, wave: this.wave, score: this.score });

        if (this.shields <= 0) {
          this.ended = true;
          callbacksRef.current.onGameOver({
            score: this.score,
            won: this.score >= 120,
          });
        }
      }
    }

    const game = new Phaser.Game({
      type: Phaser.CANVAS,
      parent: el,
      width: W,
      height: H,
      backgroundColor: '#091020',
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: StarDodgeScene,
    });

    return () => {
      game.destroy(true);
    };
  }, []);

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3.5">
      <div className="w-full flex items-center justify-between text-xs text-[#8996A8] px-1 font-mono-num">
        <span>
          {language === 'id' ? 'Level' : 'Wave'} {hud.wave}
        </span>
        <span className="text-[#6EB4FF]">{hud.score} pts</span>
        <span className="text-[#4ADE80]">
          {language === 'id' ? 'Perisai' : 'Shields'}: {hud.shields}
        </span>
      </div>

      <div
        ref={mountRef}
        data-testid="star-dodge-canvas-host"
        className="w-full aspect-[42/50] max-h-[62vh] rounded-2xl overflow-hidden border border-white/10 touch-none bg-[#091020]"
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

export default StarDodgeGame;
