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
   * Smoothly animate camera to target position with cinematic easing
   * Provides professional smooth camera movements
   */
  animateTo(target: CameraTarget): void {
    // Kill any existing animation for instant responsiveness
    this.currentAnimation?.kill();

    const {
      position,
      lookAt,
      fov = 50,
      duration = 2,
      ease = "power1.inOut",
    } = target;

    this.targetPosition.set(...position);
    this.targetLookAt.set(...lookAt);

    const startPos = {
      x: this.camera.position.x,
      y: this.camera.position.y,
      z: this.camera.position.z,
      fov: (this.camera as any).fov || 50,
      lookX: this.camera.getWorldDirection(new Vector3()).x,
      lookY: this.camera.getWorldDirection(new Vector3()).y,
      lookZ: this.camera.getWorldDirection(new Vector3()).z,
    };

    this.currentAnimation = gsap.to(startPos, {
      x: position[0],
      y: position[1],
      z: position[2],
      fov: fov,
      duration,
      ease,
      onUpdate: () => {
        // Update camera position smoothly
        this.camera.position.set(startPos.x, startPos.y, startPos.z);
        
        // Update FOV for smooth zoom
        (this.camera as any).fov = startPos.fov;
        (this.camera as any).updateProjectionMatrix();
        
        // Look at target smoothly
        this.camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
      },
      onComplete: () => {
        // Ensure final position is exact
        this.camera.position.set(position[0], position[1], position[2]);
        (this.camera as any).fov = fov;
        this.camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
        (this.camera as any).updateProjectionMatrix();
      },
    });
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
