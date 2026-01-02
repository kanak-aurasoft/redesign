export interface FlavorProfile {
  direction: string[];
  fruits: string[];
  sweetNotes: string[];
  spiceNotes: string[];
  oakFinishNotes: string[];
  finestFinishes: string[];
  texture: string[];
}

export interface VesselSelection {
  type: 'glass' | 'crystal';
  glassType: string;
}

export interface DesignCustomization {
  labelBackground: string;
  foilColor: string;
  glassTint: string;
  paperTexture: string;
  matte: string;
  wood: string;
  text: string;
  designNotes: string;
  discussionPreference: string;
}
