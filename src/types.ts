/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProjectFormat = 
  | 'renovierungs_doku' 
  | 'koch_tutorial' 
  | 'alltags_rekonstruktion' 
  | 'kurzfilm' 
  | 'social_reel' 
  | 'creative_portrait';

export interface ProjectInputs {
  format: ProjectFormat;
  location: string;
  emotionalCore: string;
  chaosType: string;
  equipment: string;
  lensType: string;
  lightingType: 'daylight' | 'kunstlicht' | 'mischlicht';
  multiCamera: boolean;
  assistantCamera: string;
}

export interface StoryboardShot {
  id: string;
  panelNum: number;
  framing: 'Centred Wide' | 'Planimetric Medium' | 'Ultra-Close Detail' | 'Birds-Eye Knolling' | '90-Degree Whip-Pan';
  brennweite: string;
  bewegung: string;
  blocking: string;
  objektfokus: string;
  offtext: string;
  dauer: number;
  emotion: string;
}

export interface StandardFormatPreset {
  label: string;
  defaultLocation: string;
  defaultChaos: string;
  defaultCore: string;
  suggestedColors: string[];
  colorHexs: string[];
  suggestedProps: string[];
  startingShots: StoryboardShot[];
  exampleDirtyText: string;
  exampleDryText: string;
}
