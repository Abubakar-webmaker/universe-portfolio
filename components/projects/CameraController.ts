import { Camera } from "three";
import gsap from "gsap";

export interface CameraTarget {
  position: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
  duration?: number;
  ease?: string;
}

export class CameraController {
  private camera: Camera;
  private currentAnimation: gsap.core.Tween | null = null;

  constructor(camera: Camera) {
    this.camera = camera;
  }

  /**
   * Smoothly animate camera to target position
   */
  animateTo(target: CameraTarget): void {
    // Kill any existing animation
    this.currentAnimation?.kill();

    const {
      position,
      lookAt,
      fov = 50,
      duration = 2,
      ease = "power2.inOut",
    } = target;

    const startPos = {
      x: this.camera.position.x,
      y: this.camera.position.y,
      z: this.camera.position.z,
      fov: (this.camera as any).fov || 50,
    };

    this.currentAnimation = gsap.to(startPos, {
      x: position[0],
      y: position[1],
      z: position[2],
      fov: fov,
      duration,
      ease,
      onUpdate: () => {
        this.camera.position.set(startPos.x, startPos.y, startPos.z);
        (this.camera as any).fov = startPos.fov;
        this.camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
        this.camera.updateProjectionMatrix();
      },
    });
  }

  /**
   * Instant camera position (no animation)
   */
  setPosition(target: CameraTarget): void {
    this.currentAnimation?.kill();
    const { position, lookAt, fov = 50 } = target;

    this.camera.position.set(position[0], position[1], position[2]);
    (this.camera as any).fov = fov;
    this.camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    this.camera.updateProjectionMatrix();
  }

  /**
   * Stop current animation
   */
  stop(): void {
    this.currentAnimation?.kill();
    this.currentAnimation = null;
  }

  /**
   * Dispose resources
   */
  dispose(): void {
    this.stop();
  }
}
