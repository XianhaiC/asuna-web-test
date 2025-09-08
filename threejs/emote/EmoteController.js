import ExpressionController from "@/threejs/emote/ExpressionController";

export default class EmoteController {
  constructor(vrm, camera) {
    this._expressionController = new ExpressionController(vrm, camera);
  }

  playEmotion(preset) {
    this._expressionController.playEmotion(preset);
  }

  lipSync(preset, value) {
    this._expressionController.lipSync(preset, value);
  }

  update(delta) {
    this._expressionController.update(delta);
  }
}
