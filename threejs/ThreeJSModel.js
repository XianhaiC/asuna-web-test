import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { VRMLoaderPlugin, VRMUtils } from "@pixiv/three-vrm";
import VRMLookAtSmootherLoaderPlugin from "@/threejs/plugins/VRMLookAtSmootherLoaderPlugin";
import EmoteController from "@/threejs/emote/EmoteController";
import LipSync from "@/threejs/lipsync/LipSync";

export default class ThreeJSModel {
  constructor(lookAtTargetParent) {
    this._lookAtTargetParent = lookAtTargetParent;
    this._lipSync = new LipSync(new AudioContext());
  }

  async loadVRM(url) {
    const loader = new GLTFLoader();
    loader.register(
      (parser) =>
        new VRMLoaderPlugin(parser, {
          lookAtPlugin: new VRMLookAtSmootherLoaderPlugin(parser),
        })
    );

    const gltf = await loader.loadAsync(url);

    const vrm = (this.vrm = gltf.userData.vrm);
    vrm.scene.name = "VRMRoot";

    VRMUtils.rotateVRM0(vrm);
    this.mixer = new THREE.AnimationMixer(vrm.scene);

    this.emoteController = new EmoteController(vrm, this._lookAtTargetParent);
  }

  unloadVRM() {
    if (this.vrm) {
      VRMUtils.deepDispose(this.vrm.scene);
      this.vrm = null;
    }
  }

  async loadAnimation(vrmAnimation) {
    const { vrm, mixer } = this;
    if (vrm == null || mixer == null) {
      throw new Error("You have to load VRM first");
    }

    const clip = vrmAnimation.createAnimationClip(vrm);
    const action = mixer.clipAction(clip);
    action.play();
  }

  async speak(audio, onEnded = () => {}) {
    this._lipSync.stopAudio();

    await new Promise((resolve) => {
      this._lipSync?.playFromURL(audio.src, () => {
        onEnded();
        resolve(true);
      });
    });
  }

  async stop() {
    this._lipSync.stopAudio();
  }

  update(delta) {
    if (this._lipSync) {
      const { volume } = this._lipSync.update();
      this.emoteController?.lipSync("aa", volume);
    }

    this.emoteController?.update(delta);
    this.mixer?.update(delta);
    this.vrm?.update(delta);
  }
}
