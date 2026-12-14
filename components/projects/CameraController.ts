import { Camera, Vector3 } from "three";
import gsap from "gsap";

export interface CameraTarget {
  position: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
  duration?: number;
  ease?: string;
}

/**
 * Professional camera controller for smooth cinematic transitions
 * Handles position, rotation, and field of view animations
 */
export class CameraController {
  private camera: Camera;
  private currentAnimation: gsap.core.Tween | null = null;
  private targetPosition = new Vector3();
  private targetLookAt = new Vector3();

  constructor(camera: Camera) {
    this.camera = camera;
  }

  /**
   * Smoothly animate camera - exactly like about page
   */
  animateTo(target: CameraTarget | null | undefined): void {
    if (!target || !target.position || !target.lookAt) {
      return;
    }

    const { position, lookAt, fov = 50 } = target;

    // Simply update position and lookAt - no complex animation
    this.camera.position.x += (position[0] - this.camera.position.x) * 0.1;
    this.camera.position.y += (position[1] - this.camera.position.y) * 0.1;
    this.camera.position.z += (position[2] - this.camera.position.z) * 0.1;

    if (fov !== (this.camera as any).fov) {
      (this.camera as any).fov = fov;
      (this.camera as any).updateProjectionMatrix();
    }

    this.camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  }

  /**
   * Direct camera positioning without animation
   * Used for instant transitions
   */
  setPosition(target: CameraTarget): void {
    this.currentAnimation?.kill();
    const { position, lookAt, fov = 50 } = target;

    this.camera.position.set(position[0], position[1], position[2]);
    (this.camera as any).fov = fov;
    this.camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    (this.camera as any).updateProjectionMatrix();
  }

  /**
   * Get current camera target for reference
   */
  getCurrentTarget(): CameraTarget {
    return {
      position: [
        this.camera.position.x,
        this.camera.position.y,
        this.camera.position.z,
      ] as [number, number, number],
      lookAt: [
        this.targetLookAt.x,
        this.targetLookAt.y,
        this.targetLookAt.z,
      ] as [number, number, number],
      fov: (this.camera as any).fov || 50,
    };
  }

  /**
   * Check if camera is currently animating
   */
  isAnimating(): boolean {
    return this.currentAnimation !== null;
  }

  /**
   * Stop current animation
   */
  stop(): void {
    this.currentAnimation?.kill();
    this.currentAnimation = null;
  }

  /**
   * Dispose resources and cleanup
   */
  dispose(): void {
    this.stop();
  }
}
