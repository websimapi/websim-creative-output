class FartSynthesizer {
  constructor() {
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  async createFartSound() {
    const duration = 0.2 + Math.random() * 0.3;
    const frequency = 100 + Math.random() * 50;
    
    const oscillator = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    const filter = this.audioContext.createBiquadFilter();
    
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      frequency * 0.5,
      this.audioContext.currentTime + duration
    );

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, this.audioContext.currentTime);
    filter.Q.setValueAtTime(10, this.audioContext.currentTime);

    gain.gain.setValueAtTime(0, this.audioContext.currentTime);
    gain.gain.linearRampToValueAtTime(0.3, this.audioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(this.audioContext.destination);

    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + duration);
  }
}

class FartButton {
  constructor() {
    this.button = document.getElementById('fartButton');
    this.cushion = this.button.querySelector('.cushion');
    this.cloudContainer = document.querySelector('.cloud-container');
    this.synthesizer = new FartSynthesizer();
    this.isPlaying = false;

    this.button.addEventListener('click', () => this.activate());
  }

  activate() {
    if (this.isPlaying) return;
    this.isPlaying = true;

    // Visual effects
    this.cushion.classList.add('squish');
    this.cloudContainer.classList.add('active');

    // Sound effect
    this.synthesizer.createFartSound();

    // Reset animations
    setTimeout(() => {
      this.cushion.classList.remove('squish');
      this.cloudContainer.classList.remove('active');
      this.isPlaying = false;
    }, 500);
  }
}

// Initialize when the page loads
document.addEventListener('DOMContentLoaded', () => {
  new FartButton();
  console.log('Creative engine initialized!');
});