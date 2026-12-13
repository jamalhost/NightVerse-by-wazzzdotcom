import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

export const OrbitDashGame: React.FC<GameComponentProps> = ({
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

  const switchQueueRef = useRef(false);
  const [startWave, setStartWave] = useState(1);
  const [hud, setHud] = useState({ score: 0, wave: 1, lives: 3 });

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const W = 400;
    const H = 400;
    const CX = W / 2;
    const CY = H / 2;
    const INNER_R = 82;
    const OUTER_R = 138;

    class OrbitScene extends Phaser.Scene {
      private playerDot!: Phaser.GameObjects.Arc;
      private playerGlow!: Phaser.GameObjects.Arc;
      private angle = -Math.PI / 2;
      private onOuter = true;
      private curRadius = OUTER_R;
      private score = 0;
      private lives = 3;
      private wave = startWave;
      private elapsed = 0;
      private invuln = 1.2; // Safe initial grace window
      private ended = false;
      private hazards: Array<{ angle: number; outer: boolean; obj: Phaser.GameObjects.Arc }> = [];
      private rings: Array<{ angle: number; outer: boolean; obj: Phaser.GameObjects.Arc }> = [];
      private spawnTimer = 0.8;

      constructor() {
        super('OrbitDashScene');
      }

      create() {
        this.cameras.main.setBackgroundColor('#091020');

        // Central moon & orbit rings
        this.add.circle(CX, CY, 34, 0x1e2e4a).setStrokeStyle(2, 0x6eb4ff, 0.5);
        this.add.circle(CX, CY, INNER_R).setStrokeStyle(2, 0x6eb4ff, 0.22);
        this.add.circle(CX, CY, OUTER_R).setStrokeStyle(2, 0xa78bfa, 0.28);

        this.playerGlow = this.add.circle(CX, CY - OUTER_R, 15, 0x6eb4ff, 0.24);
        this.playerDot = this.add.circle(CX, CY - OUTER_R, 8, 0xf5f7fb);

        setHud({ score: 0, wave: this.wave, lives: 3 });
        callbacksRef.current.onScoreChange(0);

        // Initial collectible ring ahead
        this.spawnObject('ring', 0.25);

        this.input.on('pointerdown', () => {
          switchQueueRef.current = true;
        });

        this.input.keyboard?.on('keydown-SPACE', () => {
          switchQueueRef.current = true;
        });
        this.input.keyboard?.on('keydown-UP', () => {
          switchQueueRef.current = true;
        });
        this.input.keyboard?.on('keydown-DOWN', () => {
          switchQueueRef.current = true;
        });
      }

      private spawnObject(kind: 'hazard' | 'ring', angleOffset = 2.6) {
        const outer = Math.random() < 0.52;
        const r = outer ? OUTER_R : INNER_R;
        const a = this.angle + angleOffset;
        const x = CX + Math.cos(a) * r;
        const y = CY + Math.sin(a) * r;
        if (kind === 'hazard') {
          const obj = this.add.circle(x, y, 10, 0xfb7185).setStrokeStyle(2, 0xfecdd3, 0.8);
          this.hazards.push({ angle: a, outer, obj });
        } else {
          const obj = this.add.circle(x, y, 7, 0x4ade80).setStrokeStyle(2, 0xf5f7fb, 0.7);
          this.rings.push({ angle: a, outer, obj });
        }
      }

      update(_time: number, rawDelta: number) {
        if (pausedRef.current || this.ended) return;
        const dt = Math.min(rawDelta / 1000, 0.05);

        if (switchQueueRef.current) {
          switchQueueRef.current = false;
          this.onOuter = !this.onOuter;
          audioEngine.play('tap', this.onOuter ? 1.15 : 0.92);
          audioEngine.vibrate(10);
        }

        this.elapsed += dt;
        if (this.invuln > 0) this.invuln = Math.max(0, this.invuln - dt);

        const nextWave = startWave + Math.floor(this.elapsed / 12);
        if (nextWave > this.wave) {
          this.wave = nextWave;
          this.score += 30;
          callbacksRef.current.onScoreChange(this.score);
          audioEngine.play('score', 1.1);
        }

        const angularSpeed = 1.65 + (this.wave - 1) * 0.22;
        this.angle += angularSpeed * dt;

        const targetR = this.onOuter ? OUTER_R : INNER_R;
        this.curRadius = Phaser.Math.Linear(this.curRadius, targetR, Math.min(1, dt * 16));

        const px = CX + Math.cos(this.angle) * this.curRadius;
        const py = CY + Math.sin(this.angle) * this.curRadius;
        this.playerDot.setPosition(px, py);
        this.playerGlow.setPosition(px, py);
        this.playerDot.setAlpha(this.invuln > 0 ? (Math.floor(this.elapsed * 14) % 2 === 0 ? 0.35 : 1) : 1);

        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
          this.spawnTimer = Math.max(0.42, 1.05 - (this.wave - 1) * 0.08);
          if (Math.random() < 0.62) this.spawnObject('hazard', 2.4 + Math.random() * 0.8);
          else this.spawnObject('ring', 2.1 + Math.random() * 0.7);
        }

        // Check rings
        for (let i = this.rings.length - 1; i >= 0; i--) {
          const item = this.rings[i];
          const dist = Phaser.Math.Distance.Between(px, py, item.obj.x, item.obj.y);
          if (dist < 22) {
            item.obj.destroy();
            this.rings.splice(i, 1);
            this.score += 20;
            callbacksRef.current.onScoreChange(this.score);
            audioEngine.play('chime', 1.2);
          } else if (this.angle - item.angle > Math.PI * 1.65) {
            item.obj.destroy();
            this.rings.splice(i, 1);
          }
        }

        // Check hazards
        for (let i = this.hazards.length - 1; i >= 0; i--) {
          const haz = this.hazards[i];
          const dist = Phaser.Math.Distance.Between(px, py, haz.obj.x, haz.obj.y);
          if (dist < 19 && this.invuln <= 0) {
            haz.obj.destroy();
            this.hazards.splice(i, 1);
            this.lives -= 1;
            this.invuln = 1.25;
            audioEngine.play('lose');
            audioEngine.vibrate([35, 30, 35]);

            if (this.lives <= 0) {
              this.ended = true;
              setHud({ score: this.score, wave: this.wave, lives: 0 });
              callbacksRef.current.onGameOver({ score: this.score, won: this.score >= 100 });
              return;
            }
          } else if (this.angle - haz.angle > Math.PI * 1.65) {
            haz.obj.destroy();
            this.hazards.splice(i, 1);
            this.score += 5;
            callbacksRef.current.onScoreChange(this.score);
          }
        }

        setHud({ score: this.score, wave: this.wave, lives: this.lives });
      }
    }

    const game = new Phaser.Game({
      type: Phaser.CANVAS,
      parent: el,
      width: W,
      height: H,
      backgroundColor: '#091020',
      scene: OrbitScene,
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
    });

    return () => {
      game.destroy(true);
    };
  }, [startWave]);

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3.5">
      <div className="w-full flex items-center justify-between gap-2 text-xs font-mono-num text-[#8996A8] px-1">
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => {
                audioEngine.play('tap');
                setStartWave(w);
              }}
              className={`min-h-[30px] px-2 rounded-lg text-[11px] font-semibold transition-colors ${
                startWave === w
                  ? 'bg-[#6EB4FF] text-[#080D18]'
                  : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              W{w}
            </button>
          ))}
        </div>
        <span className="text-[#4ADE80]">
          {language === 'id' ? 'Gelombang' : 'Wave'} {hud.wave}
        </span>
        <span>
          {language === 'id' ? 'Nyawa' : 'Lives'}: {hud.lives}
        </span>
      </div>

      <div
        ref={mountRef}
        data-testid="orbit-dash-canvas"
        className="w-full aspect-square rounded-2xl overflow-hidden border border-white/10 touch-none bg-[#091020]"
      />

      <button
        type="button"
        onPointerDown={() => {
          switchQueueRef.current = true;
        }}
        className="w-full max-w-xs min-h-[50px] rounded-xl bg-[#172338] hover:bg-[#1E2E4A] border border-white/10 text-sm font-bold text-[#F5F7FB] active:bg-[#6EB4FF] active:text-[#080D18]"
      >
        {language === 'id' ? 'Pindah Orbit (Spasi / Ketuk)' : 'Switch Orbit (Space / Tap)'}
      </button>
    </div>
  );
};

export default OrbitDashGame;
