// Sound Manager Class
class SoundManager {
    constructor() {
        this.sounds = {};
        this.currentMusic = null;
        this.musicVolume = 0.5;
        this.sfxVolume = 0.7;
        this.isMuted = false;
        this.audioContext = null;
        
        // Initialize audio context
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio API not supported:', e);
        }
    }
    
    // Load a sound file
    loadSound(name, path) {
        return new Promise((resolve, reject) => {
            const audio = new Audio();
            audio.src = path;
            audio.addEventListener('canplaythrough', () => {
                this.sounds[name] = audio;
                console.log(`✅ Loaded sound: ${name}`);
                resolve(audio);
            });
            audio.addEventListener('error', (e) => {
                console.warn(`⚠️ Failed to load sound: ${name}`, e);
                reject(e);
            });
            audio.load();
        });
    }
    
    // Play background music (loops)
    playMusic(name, fadeIn = true) {
        if (!this.sounds[name]) {
            console.warn(`Sound not found: ${name}`);
            return;
        }
        
        // Stop current music
        this.stopMusic();
        
        const audio = this.sounds[name];
        audio.loop = true;
        audio.volume = this.isMuted ? 0 : (fadeIn ? 0 : this.musicVolume);
        
        // Play the music
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                this.currentMusic = audio;
                
                // Fade in effect
                if (fadeIn && !this.isMuted) {
                    this.fadeAudio(audio, 0, this.musicVolume, 1000);
                }
            }).catch(error => {
                console.warn('Failed to play music:', error);
            });
        }
    }
    
    // Stop current background music
    stopMusic(fadeOut = true) {
        if (this.currentMusic) {
            if (fadeOut && !this.isMuted) {
                this.fadeAudio(this.currentMusic, this.musicVolume, 0, 500, () => {
                    this.currentMusic.pause();
                    this.currentMusic.currentTime = 0;
                });
            } else {
                this.currentMusic.pause();
                this.currentMusic.currentTime = 0;
            }
            this.currentMusic = null;
        }
    }
    
    // Play a sound effect (one-shot)
    playSound(name, volume = null) {
        if (!this.sounds[name]) {
            console.warn(`Sound not found: ${name}`);
            return;
        }
        
        const audio = this.sounds[name];
        audio.currentTime = 0; // Reset to start
        audio.loop = false;
        audio.volume = this.isMuted ? 0 : (volume || this.sfxVolume);
        
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.warn('Failed to play sound effect:', error);
            });
        }
    }
    
    // Fade audio volume
    fadeAudio(audio, startVolume, endVolume, duration, callback = null) {
        const volumeChange = endVolume - startVolume;
        const steps = 30;
        const stepDuration = duration / steps;
        let currentStep = 0;
        
        const fadeInterval = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;
            audio.volume = startVolume + (volumeChange * progress);
            
            if (currentStep >= steps) {
                clearInterval(fadeInterval);
                audio.volume = endVolume;
                if (callback) callback();
            }
        }, stepDuration);
    }
    
    // Set music volume
    setMusicVolume(volume) {
        this.musicVolume = Math.max(0, Math.min(1, volume));
        if (this.currentMusic && !this.isMuted) {
            this.currentMusic.volume = this.musicVolume;
        }
    }
    
    // Set SFX volume
    setSFXVolume(volume) {
        this.sfxVolume = Math.max(0, Math.min(1, volume));
    }
    
    // Mute/unmute all sounds
    setMuted(muted) {
        this.isMuted = muted;
        
        // Update current music
        if (this.currentMusic) {
            this.currentMusic.volume = muted ? 0 : this.musicVolume;
        }
        
        console.log(muted ? '🔇 Sounds muted' : '🔊 Sounds unmuted');
    }
    
    // Toggle mute
    toggleMute() {
        this.setMuted(!this.isMuted);
        return this.isMuted;
    }
    
    // Resume audio context (needed for some browsers)
    resumeAudioContext() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }
    
    // Load all game sounds
    async loadAllSounds() {
        console.log('🎵 Loading sounds...');
        
        try {
            await this.loadSound('main-music', 'assets/sounds/Main-sound.mp3');
            await this.loadSound('battle-music', 'assets/sounds/battle-music.mp3');
            
            console.log('✅ All sounds loaded successfully!');
            return true;
        } catch (error) {
            console.warn('⚠️ Some sounds failed to load:', error);
            return false;
        }
    }
}

// Create global sound manager instance
const soundManager = new SoundManager();