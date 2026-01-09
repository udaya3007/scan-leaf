
export interface PlantIntelligence {
  name: string;
  scientificName: string;
  confidence: number;
  farmerIntel: {
    benefits: string;
    cultivation: string; // How it is grown
    defects: string; // Pests, diseases, soil depletion
    agriculturalValue: string;
  };
  doctorIntel: {
    benefits: string;
    useCases: string; // Clinical/Medicinal applications
    defects: string; // Side effects/Toxicity
    contraindications: string;
  };
  commonPeopleIntel: {
    benefits: string;
    howToGrow: string; // Home gardening version
    useCases: string; // Daily life hacks/uses
    defects: string; // Pet safety/Allergies
  };
  securityIntel: {
    threatAssessment: string; // Benefits/Risks to security
    operationalUse: string; // Strategic use cases (cover, indicators)
    defects: string; // Weaknesses of the plant/Invasiveness
    identificationMarkers: string;
  };
}

export type Persona = 'Farmer' | 'Doctor' | 'Common' | 'Security';
