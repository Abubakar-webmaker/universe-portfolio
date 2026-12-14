/**
 * TypeScript Types for Beyond the Event Horizon Experience
 */

export type DimensionType = "1d" | "2d" | "3d" | "4d";

export interface DimensionState {
  active: DimensionType | null;
  scrollProgress: number;
  cameraPosition: [number, number, number];
  visibility: Record<DimensionType, number>;
}

export interface BlackHoleState {
  rotationAngle: number;
  accretionDiskPower: number;
  lensIntensity: number;
}

export interface SceneState {
  dimension: DimensionState;
  blackHole: BlackHoleState;
  isLoading: boolean;
  hasWebGL: boolean;
}

export interface CareerOrbitState {
  selectedMilestone: string | null;
  highlightedNode: number;
}

export interface KnowledgePlaneState {
  selectedArticle: string | null;
  viewMode: "grid" | "detail";
}

export interface CommunicationBeaconState {
  selectedDestination: string | null;
  contactFormOpen: boolean;
}

export interface IdentityArchiveState {
  rotation: [number, number, number];
  selectedVertex: number | null;
  tesseractProjection: number;
}
