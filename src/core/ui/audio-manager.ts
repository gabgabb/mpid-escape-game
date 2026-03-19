class AudioManager {
    ctx: AudioContext | null = null;

    masterGain: GainNode | null = null;
    musicGain: GainNode | null = null;
    sfxGain: GainNode | null = null;

    currentMusic: AudioBufferSourceNode | null = null;

    async attachToContext(ctx: AudioContext) {
        if (this.ctx === ctx) return;

        this.ctx = ctx;

        this.masterGain = ctx.createGain();
        this.musicGain = ctx.createGain();
        this.sfxGain = ctx.createGain();

        this.masterGain.gain.value = 1;
        this.musicGain.gain.value = 0.6;
        this.sfxGain.gain.value = 0.8;

        this.musicGain.connect(this.masterGain);
        this.sfxGain.connect(this.masterGain);
        this.masterGain.connect(ctx.destination);
    }

    async playMusic(url: string, loop = true) {
        if (!this.ctx || !this.musicGain) return;

        this.stopMusic();

        const res = await fetch(url);
        const buffer = await this.ctx.decodeAudioData(await res.arrayBuffer());

        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = loop;

        source.connect(this.musicGain);
        source.start(0);

        this.currentMusic = source;
    }

    stopMusic() {
        if (this.currentMusic) {
            this.currentMusic.stop();
            this.currentMusic.disconnect();
            this.currentMusic = null;
        }
    }

    fadeMusic(target: number, duration = 1000) {
        if (!this.musicGain || !this.ctx) return;

        const now = this.ctx.currentTime;
        this.musicGain.gain.cancelScheduledValues(now);
        this.musicGain.gain.linearRampToValueAtTime(
            target,
            now + duration / 1000,
        );
    }

    async playSfx(url: string) {
        if (!this.ctx || !this.sfxGain) {
            console.warn("AudioContext not ready");
            return;
        }

        const res = await fetch(url);
        const buffer = await this.ctx.decodeAudioData(await res.arrayBuffer());

        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = false;

        source.connect(this.sfxGain);
        source.start(0);

        source.onended = () => {
            source.disconnect();
        };
    }

    setMasterVolume(v: number) {
        if (!this.masterGain) return;
        this.masterGain.gain.value = v;
    }

    muteAll(muted: boolean) {
        if (!this.masterGain) return;
        this.masterGain.gain.value = muted ? 0 : 1;
    }
}

export const audioManager = new AudioManager();
