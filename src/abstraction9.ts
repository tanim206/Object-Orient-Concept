// 1. interface--
// 2. abstract class --

// 01. interface exmaple--
// interface MediaPlayer {
//   play(): void;
//   pause(): void;
//   stop(): void;
// }

// class MusicPlayer implements MediaPlayer {
//   play() {
//     console.log("Playing music...");
//   }
//   pause() {
//     console.log(" music pause...");
//   }
//   stop() {
//     console.log(" music stop...");
//   }
// }
// const TanimPalyer = new MusicPlayer()
// TanimPalyer.play()

// 2. abstract class example  --

abstract class MediaPlayer {
  abstract play(): void;
  abstract pause(): void;
  abstract stop(): void;
}
class TanimPalyer extends MediaPlayer {
  play() {
    console.log("playing music...");
  }
  pause() {
    console.log("music pause...");
  }
  stop() {
    console.log(" music stop...");
  }
}

const TanimPalyer1 = new TanimPalyer();
TanimPalyer1.play();
