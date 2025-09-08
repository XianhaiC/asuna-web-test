import * as THREE from "three";

export default class AutoLookAt {
  constructor(vrm, camera) {
    this._lookAtTarget = new THREE.Object3D();
    camera.add(this._lookAtTarget);

    if (vrm.lookAt) vrm.lookAt.target = this._lookAtTarget;
  }
}
