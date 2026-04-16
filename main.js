import LoadingScene from "./scenes/LoadingScene.js";
import GameScene from "./scenes/GameScene.js";
import FailScene from "./scenes/FailScene.js";

const config = {
  type: Phaser.AUTO,

  scale: {
    mode: Phaser.Scale.RESIZE,
    width: window.innerWidth,
    height: window.innerHeight
  },

  scene: [LoadingScene, GameScene, FailScene]
};

new Phaser.Game(config);