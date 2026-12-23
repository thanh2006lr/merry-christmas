/* =========================================================
 * HỘP NHẠC GIÁNG SINH 3 BÀI (WEB AUDIO API)
 * Liên khúc: Jingle Bells -> We Wish You a Merry Christmas -> Silent Night
 * ========================================================= */
(function () {
    const N = {
        C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
        C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
        C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
        R: 0
    };

    // [nốt giai điệu, số phách, nốt đệm trầm (tùy chọn)]
    const MEDLEY = [
        // --- 1. JINGLE BELLS ---
        [N.E5, 1, N.C3], [N.E5, 1, 0], [N.E5, 2, N.G3],
        [N.E5, 1, N.C3], [N.E5, 1, 0], [N.E5, 2, N.G3],
        [N.E5, 1, N.C3], [N.G5, 1, 0], [N.C5, 1.5, N.E3], [N.D5, 0.5, 0], [N.E5, 4, N.C3],
        [N.F5, 1, N.F3], [N.F5, 1, 0], [N.F5, 1.5, N.A3], [N.F5, 0.5, 0],
        [N.F5, 1, N.C3], [N.E5, 1, 0], [N.E5, 1, N.G3], [N.E5, 0.5, 0], [N.E5, 0.5, 0],
        [N.E5, 1, N.G3], [N.D5, 1, 0], [N.D5, 1, N.D3], [N.E5, 1, 0], [N.D5, 2, N.G3], [N.G5, 2, N.G3],
        [N.E5, 1, N.C3], [N.E5, 1, 0], [N.E5, 2, N.G3],
        [N.E5, 1, N.C3], [N.E5, 1, 0], [N.E5, 2, N.G3],
        [N.E5, 1, N.C3], [N.G5, 1, 0], [N.C5, 1.5, N.E3], [N.D5, 0.5, 0], [N.E5, 4, N.C3],
        [N.F5, 1, N.F3], [N.F5, 1, 0], [N.F5, 1.5, N.A3], [N.F5, 0.5, 0],
        [N.F5, 1, N.C3], [N.E5, 1, 0], [N.E5, 1, N.G3], [N.E5, 0.5, 0], [N.E5, 0.5, 0],
        [N.G5, 1, N.G3], [N.G5, 1, 0], [N.F5, 1, N.G3], [N.D5, 1, 0], [N.C5, 4, N.C3],
        [N.R, 1.5, 0],

        // --- 2. WE WISH YOU A MERRY CHRISTMAS ---
        [N.G4, 1, 0],
        [N.C5, 1, N.C3], [N.C5, 0.5, 0], [N.D5, 0.5, 0], [N.C5, 0.5, 0], [N.B4, 0.5, 0],
        [N.A4, 1, N.F3], [N.A4, 1, 0], [N.A4, 1, N.F3],
        [N.D5, 1, N.D3], [N.D5, 0.5, 0], [N.E5, 0.5, 0], [N.D5, 0.5, 0], [N.C5, 0.5, 0],
        [N.B4, 1, N.G3], [N.G4, 1, 0], [N.G4, 1, N.G3],
        [N.E5, 1, N.E3], [N.E5, 0.5, 0], [N.F5, 0.5, 0], [N.E5, 0.5, 0], [N.D5, 0.5, 0],
        [N.C5, 1, N.A3], [N.A4, 1, 0], [N.G4, 0.5, N.F3], [N.G4, 0.5, 0],
        [N.A4, 1, N.F3], [N.D5, 1, N.G3], [N.B4, 1, N.G3], [N.C5, 3, N.C3],
        [N.R, 1.5, 0],

        // --- 3. SILENT NIGHT (ĐÊM THÁNH VÔ CÙNG) ---
        [N.G4, 1.5, N.C3], [N.A4, 0.5, 0], [N.G4, 1, N.E3], [N.E4, 3, N.C3],
        [N.G4, 1.5, N.C3], [N.A4, 0.5, 0], [N.G4, 1, N.E3], [N.E4, 3, N.C3],
        [N.D5, 2, N.G3], [N.D5, 1, 0], [N.B4, 3, N.G3],
        [N.C5, 2, N.C3], [N.C5, 1, 0], [N.G4, 3, N.C3],
        [N.A4, 2, N.F3], [N.A4, 1, 0], [N.C5, 1.5, N.F3], [N.B4, 0.5, 0], [N.A4, 1, 0],
        [N.G4, 1.5, N.C3], [N.A4, 0.5, 0], [N.G4, 1, N.E3], [N.E4, 3, N.C3],
        [N.D5, 2, N.G3], [N.D5, 1, 0], [N.F5, 1.5, N.G3], [N.D5, 0.5, 0], [N.B4, 1, 0],
        [N.C5, 3, N.C3], [N.E5, 3, N.C3],
        [N.C5, 1.5, N.C3], [N.G4, 0.5, 0], [N.E4, 1, 0],
        [N.G4, 1.5, N.G3], [N.F4, 0.5, 0], [N.D4, 1, 0], [N.C4, 4, N.C3],
        [N.R, 2, 0]
    ];

    class ChristmasMusicBox {
        constructor() {
            this.ctx = null;
            this.isPlaying = false;
            this.timer = null;
            this.noteIndex = 0;
            this.beatMs = 290;
        }

        isMutedByUser() {
            try {
                return localStorage.getItem('xmas_music_muted') === '1';
            } catch (e) {
                return false;
            }
        }

        saveMuteState(muted) {
            try {
                localStorage.setItem('xmas_music_muted', muted ? '1' : '0');
            } catch (e) { }
        }

        init() {
            if (!this.ctx) {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                this.ctx = new AudioCtx();
            }
            if (this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
        }

        playBell(freq, dur, vol = 0.095) {
            if (!this.ctx || !this.isPlaying || !freq) return;
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const harm = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            const harmGain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            harm.type = 'triangle';
            harm.frequency.setValueAtTime(freq * 2, now);

            gain.gain.setValueAtTime(0.0008, now);
            gain.gain.exponentialRampToValueAtTime(vol, now + 0.025);
            gain.gain.exponentialRampToValueAtTime(0.0006, now + Math.max(0.35, dur * 1.65));
            harmGain.gain.setValueAtTime(0.024, now);

            osc.connect(gain);
            harm.connect(harmGain);
            harmGain.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(now);
            harm.start(now);
            const stopTime = now + Math.max(0.4, dur * 1.7);
            osc.stop(stopTime);
            harm.stop(stopTime);
        }

        playBass(freq, dur) {
            if (!this.ctx || !this.isPlaying || !freq) return;
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);

            gain.gain.setValueAtTime(0.0008, now);
            gain.gain.exponentialRampToValueAtTime(0.055, now + 0.06);
            gain.gain.exponentialRampToValueAtTime(0.0006, now + Math.max(0.6, dur * 2.2));

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + Math.max(0.65, dur * 2.25));
        }

        next() {
            if (!this.isPlaying) return;
            const [freq, beats, bass] = MEDLEY[this.noteIndex];
            const ms = beats * this.beatMs;
            if (freq > 0) this.playBell(freq, ms / 1000);
            if (bass > 0) this.playBass(bass, ms / 1000);

            this.noteIndex = (this.noteIndex + 1) % MEDLEY.length;
            this.timer = setTimeout(() => this.next(), ms);
        }

        start() {
            this.init();
            if (this.isPlaying) return true;
            this.isPlaying = true;
            this.saveMuteState(false);
            clearTimeout(this.timer);
            this.next();
            return true;
        }

        stop() {
            this.isPlaying = false;
            this.saveMuteState(true);
            clearTimeout(this.timer);
            return false;
        }

        toggle() {
            return this.isPlaying ? this.stop() : this.start();
        }
    }

    window.ChristmasMusicBox = ChristmasMusicBox;
})();
