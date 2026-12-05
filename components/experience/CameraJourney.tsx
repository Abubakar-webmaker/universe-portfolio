
"use client";

import { useLayoutEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function getEarthDirection(latitude: number, longitude: number) {
  const lat = THREE.MathUtils.degToRad(latitude);
  const lon = THREE.MathUtils.degToRad(longitude);

  return new THREE.Vector3(
    -Math.cos(lat) * Math.sin(lon),
    Math.sin(lat),
    Math.cos(lat) * Math.cos(lon),
  ).normalize();
}

export default function CameraJourney() {
  const { camera } = useThree();

  useLayoutEffect(() => {
    const story = document.querySelector<HTMLElement>("#universe-story");

    if (!story) return;

    const lookTarget = new THREE.Vector3(0, 0, 0);

    camera.position.set(0, 0, 7);
    camera.lookAt(lookTarget);

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: story,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          camera.lookAt(lookTarget);
        },
      });

      const travelTo = (
        latitude: number,
        longitude: number,
        cameraDistance: number,
      ) => {
        const direction = getEarthDirection(latitude, longitude);

        const cameraPosition = direction
          .clone()
          .multiplyScalar(cameraDistance);

        const surfaceTarget = direction
          .clone()
          .multiplyScalar(1.15);

        timeline.to(
          camera.position,
          {
            x: cameraPosition.x,
            y: cameraPosition.y,
            z: cameraPosition.z,
            duration: 1,
            ease: "none",
          },
          ">",
        );

        timeline.to(
          lookTarget,
          {
            x: surfaceTarget.x,
            y: surfaceTarget.y,
            z: surfaceTarget.z,
            duration: 1,
            ease: "none",
          },
          "<",
        );
      };

      // Asia — Pakistan / South Asia
      travelTo(30, 70, 3.8);

      // Europe
      travelTo(48, 12, 3.8);

      // North America
      travelTo(38, -97, 3.8);

      ScrollTrigger.refresh();
    }, story);

    return () => {
      context.revert();
    };
  }, [camera]);

  return null;
}
