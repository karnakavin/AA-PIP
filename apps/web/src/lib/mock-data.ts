export type PropertyGrade = "A+" | "A" | "B+" | "B" | "C";
export type PropertyType =
  | "Office"
  | "Retail"
  | "Industrial"
  | "Warehouse"
  | "Managed Office"
  | "Mixed Use";
export type AvailabilityStatus =
  | "Available"
  | "Partially Available"
  | "Leased"
  | "Under Offer"
  | "Sold";

export interface Property {
  id: string;
  buildingName: string;
  propertyName: string;
  developer: string;
  address: string;
  city: string;
  state: string;
  country: string;
  microMarket: string;
  propertyType: PropertyType;
  buildingGrade: PropertyGrade;
  latitude: number;
  longitude: number;
  totalAreaSqft: number;
  availableAreaSqft: number;
  floors: number;
  parkingSlots: number;
  rentPsf: number;
  salePsf: number;
  occupancyPct: number;
  amenities: string[];
  status: AvailabilityStatus;
  nearbyMetro?: string;
  nearbyAirport?: string;
  updatedAt: string;
  imageHue: number;
}

export interface ActivityLog {
  id: string;
  action: string;
  resourceType: string;
  resourceId: string;
  actorEmail: string;
  ip: string;
  device: string;
  browser: string;
  timestamp: string;
  riskScore: number;
  detail: string;
}

export interface ImportBatch {
  id: string;
  fileName: string;
  format: string;
  sizeLabel: string;
  status: "Validating" | "Preview" | "Pending Approval" | "Completed" | "Failed" | "Rolled Back";
  rowsTotal: number;
  rowsValid: number;
  rowsError: number;
  duplicates: number;
  uploadedBy: string;
  uploadedAt: string;
}

export const CURRENT_USER = {
  id: "usr_aa_001",
  name: "Kavitha Rao",
  email: "kavitha.rao@addressadvisors.com",
  role: "Database Manager",
  employeeId: "AA-1042",
  workspace: "Address Advisors — HQ",
  building: "UB City, Bengaluru",
};

export const PROPERTIES: Property[] = [
  {
    id: "PIP-BLR-0001847",
    buildingName: "Prestige Tech Park",
    propertyName: "Tower C — Wing 2",
    developer: "Prestige Group",
    address: "Marathahalli–Sarjapur Outer Ring Rd",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    microMarket: "ORR / Kadubeesanahalli",
    propertyType: "Office",
    buildingGrade: "A+",
    latitude: 12.9352,
    longitude: 77.6945,
    totalAreaSqft: 485000,
    availableAreaSqft: 42000,
    floors: 12,
    parkingSlots: 860,
    rentPsf: 95,
    salePsf: 14500,
    occupancyPct: 91,
    amenities: ["Cafeteria", "Gym", "EV Charging", "Helipad Access"],
    status: "Partially Available",
    nearbyMetro: "Kadubeesanahalli (1.2 km)",
    nearbyAirport: "BLR (38 km)",
    updatedAt: "2026-08-03T14:22:00Z",
    imageHue: 160,
  },
  {
    id: "PIP-BLR-0002103",
    buildingName: "Manyata Embassy Business Park",
    propertyName: "Block L3",
    developer: "Embassy Group",
    address: "Nagawara Outer Ring Road",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    microMarket: "Manyata / Hebbal",
    propertyType: "Office",
    buildingGrade: "A+",
    latitude: 13.0485,
    longitude: 77.6208,
    totalAreaSqft: 320000,
    availableAreaSqft: 0,
    floors: 10,
    parkingSlots: 540,
    rentPsf: 88,
    salePsf: 13200,
    occupancyPct: 100,
    amenities: ["Food Court", "Creche", "Shuttle"],
    status: "Leased",
    nearbyMetro: "Hebbal (3.4 km)",
    nearbyAirport: "BLR (28 km)",
    updatedAt: "2026-08-02T09:10:00Z",
    imageHue: 210,
  },
  {
    id: "PIP-BLR-0003310",
    buildingName: "Bagmane World Technology Center",
    propertyName: "SEZ Tower 5",
    developer: "Bagmane Developers",
    address: "K.R. Puram, Whitefield",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    microMarket: "Whitefield",
    propertyType: "Office",
    buildingGrade: "A",
    latitude: 12.985,
    longitude: 77.735,
    totalAreaSqft: 210000,
    availableAreaSqft: 78000,
    floors: 9,
    parkingSlots: 410,
    rentPsf: 72,
    salePsf: 11800,
    occupancyPct: 63,
    amenities: ["Cafeteria", "ATM", "Security"],
    status: "Available",
    nearbyMetro: "ITPL (2.1 km)",
    nearbyAirport: "BLR (42 km)",
    updatedAt: "2026-08-04T07:45:00Z",
    imageHue: 40,
  },
  {
    id: "PIP-BLR-0004022",
    buildingName: "WeWork Galaxy",
    propertyName: "Managed Floors 4–6",
    developer: "RMZ Corp",
    address: "Residency Road",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    microMarket: "CBD",
    propertyType: "Managed Office",
    buildingGrade: "A",
    latitude: 12.9716,
    longitude: 77.5946,
    totalAreaSqft: 45000,
    availableAreaSqft: 12000,
    floors: 3,
    parkingSlots: 80,
    rentPsf: 145,
    salePsf: 0,
    occupancyPct: 73,
    amenities: ["Meeting Rooms", "Reception", "Pantry"],
    status: "Available",
    nearbyMetro: "MG Road (0.8 km)",
    nearbyAirport: "BLR (35 km)",
    updatedAt: "2026-08-01T16:00:00Z",
    imageHue: 280,
  },
  {
    id: "PIP-HYD-0000881",
    buildingName: "Raheja Mindspace",
    propertyName: "Building 12",
    developer: "K Raheja Corp",
    address: "HITEC City",
    city: "Hyderabad",
    state: "Telangana",
    country: "India",
    microMarket: "HITEC City",
    propertyType: "Office",
    buildingGrade: "A+",
    latitude: 17.4435,
    longitude: 78.3772,
    totalAreaSqft: 390000,
    availableAreaSqft: 55000,
    floors: 11,
    parkingSlots: 700,
    rentPsf: 68,
    salePsf: 9800,
    occupancyPct: 86,
    amenities: ["Campus", "Food Court", "Gym"],
    status: "Partially Available",
    nearbyMetro: "Hitec City (1.0 km)",
    nearbyAirport: "HYD (35 km)",
    updatedAt: "2026-07-30T11:20:00Z",
    imageHue: 190,
  },
  {
    id: "PIP-MUM-0001555",
    buildingName: "Bandra Kurla Complex — One BKC",
    propertyName: "North Tower",
    developer: "Wadhwa Group",
    address: "G Block, BKC",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    microMarket: "BKC",
    propertyType: "Office",
    buildingGrade: "A+",
    latitude: 19.0668,
    longitude: 72.8697,
    totalAreaSqft: 275000,
    availableAreaSqft: 18000,
    floors: 18,
    parkingSlots: 320,
    rentPsf: 280,
    salePsf: 45000,
    occupancyPct: 93,
    amenities: ["Concierge", "Sky Lounge", "EV"],
    status: "Under Offer",
    nearbyMetro: "BKC (0.5 km)",
    nearbyAirport: "BOM (8 km)",
    updatedAt: "2026-08-03T19:05:00Z",
    imageHue: 20,
  },
  {
    id: "PIP-BLR-0005108",
    buildingName: "Global Village Tech Park",
    propertyName: "Pavilion IV",
    developer: "Tata Realty",
    address: "Mysore Road",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    microMarket: "Mysore Road",
    propertyType: "Office",
    buildingGrade: "A",
    latitude: 12.9175,
    longitude: 77.4872,
    totalAreaSqft: 180000,
    availableAreaSqft: 95000,
    floors: 7,
    parkingSlots: 350,
    rentPsf: 55,
    salePsf: 8500,
    occupancyPct: 47,
    amenities: ["Campus", "Shuttle", "Cafeteria"],
    status: "Available",
    nearbyMetro: "Kengeri (4.2 km)",
    nearbyAirport: "BLR (45 km)",
    updatedAt: "2026-08-04T05:30:00Z",
    imageHue: 120,
  },
  {
    id: "PIP-CHN-0000440",
    buildingName: "DLF IT Park Chennai",
    propertyName: "Block 1B",
    developer: "DLF",
    address: "Manapakkam",
    city: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    microMarket: "Porur / Manapakkam",
    propertyType: "Office",
    buildingGrade: "A",
    latitude: 13.018,
    longitude: 80.175,
    totalAreaSqft: 240000,
    availableAreaSqft: 30000,
    floors: 8,
    parkingSlots: 480,
    rentPsf: 62,
    salePsf: 9200,
    occupancyPct: 87,
    amenities: ["Food Court", "Gym", "ATM"],
    status: "Partially Available",
    nearbyMetro: "Alandur (6 km)",
    nearbyAirport: "MAA (12 km)",
    updatedAt: "2026-07-28T13:40:00Z",
    imageHue: 300,
  },
];

export const ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: "aud_98211",
    action: "VIEW",
    resourceType: "Property",
    resourceId: "PIP-BLR-0001847",
    actorEmail: "kavitha.rao@addressadvisors.com",
    ip: "103.21.244.12",
    device: "MacBook Pro · Trusted",
    browser: "Chrome 138",
    timestamp: "2026-08-04T20:41:00Z",
    riskScore: 5,
    detail: "Opened property profile · Commercial tab",
  },
  {
    id: "aud_98210",
    action: "SEARCH",
    resourceType: "Property",
    resourceId: "nl:office whitefield below 100",
    actorEmail: "kavitha.rao@addressadvisors.com",
    ip: "103.21.244.12",
    device: "MacBook Pro · Trusted",
    browser: "Chrome 138",
    timestamp: "2026-08-04T20:38:00Z",
    riskScore: 8,
    detail: 'NL search: "Office in Whitefield below ₹100"',
  },
  {
    id: "aud_98205",
    action: "PROPOSAL_GENERATE",
    resourceType: "Proposal",
    resourceId: "PRP-2026-0812",
    actorEmail: "arjun.mehta@addressadvisors.com",
    ip: "49.37.112.9",
    device: "Windows 11 · Trusted",
    browser: "Edge 138",
    timestamp: "2026-08-04T18:12:00Z",
    riskScore: 22,
    detail: "Generated PDF + PPTX for Infosys shortlist (6 properties)",
  },
  {
    id: "aud_98190",
    action: "UPLOAD",
    resourceType: "Import",
    resourceId: "IMP-7781",
    actorEmail: "kavitha.rao@addressadvisors.com",
    ip: "103.21.244.12",
    device: "MacBook Pro · Trusted",
    browser: "Chrome 138",
    timestamp: "2026-08-04T15:02:00Z",
    riskScore: 35,
    detail: "Uploaded bangalore_inventory_q3.xlsx (18.4 GB) · streaming",
  },
  {
    id: "aud_98155",
    action: "SCREEN_CAPTURE_ATTEMPT",
    resourceType: "Property",
    resourceId: "PIP-MUM-0001555",
    actorEmail: "guest.analyst@external.com",
    ip: "27.59.88.201",
    device: "Unknown · Untrusted",
    browser: "Firefox 141",
    timestamp: "2026-08-04T11:27:00Z",
    riskScore: 92,
    detail: "display-media API invoked on confidential commercial terms — blocked & session flagged",
  },
  {
    id: "aud_98140",
    action: "EXPORT",
    resourceType: "Report",
    resourceId: "RPT-OCC-082",
    actorEmail: "priya.nair@addressadvisors.com",
    ip: "122.15.44.70",
    device: "MacBook Air · Trusted",
    browser: "Chrome 138",
    timestamp: "2026-08-04T09:55:00Z",
    riskScore: 40,
    detail: "Exported occupancy report · Excel · approved",
  },
];

export const IMPORT_BATCHES: ImportBatch[] = [
  {
    id: "IMP-7781",
    fileName: "bangalore_inventory_q3.xlsx",
    format: "XLSX",
    sizeLabel: "18.4 GB",
    status: "Pending Approval",
    rowsTotal: 2_845_220,
    rowsValid: 2_841_102,
    rowsError: 3_118,
    duplicates: 1_204,
    uploadedBy: "Kavitha Rao",
    uploadedAt: "2026-08-04T15:02:00Z",
  },
  {
    id: "IMP-7760",
    fileName: "hyderabad_lease_roll.csv",
    format: "CSV",
    sizeLabel: "2.1 GB",
    status: "Completed",
    rowsTotal: 412_880,
    rowsValid: 412_880,
    rowsError: 0,
    duplicates: 88,
    uploadedBy: "Arjun Mehta",
    uploadedAt: "2026-08-02T10:18:00Z",
  },
  {
    id: "IMP-7742",
    fileName: "mumbai_bkc_sales.json",
    format: "JSON",
    sizeLabel: "640 MB",
    status: "Completed",
    rowsTotal: 54_200,
    rowsValid: 54_112,
    rowsError: 88,
    duplicates: 12,
    uploadedBy: "Priya Nair",
    uploadedAt: "2026-07-29T16:40:00Z",
  },
];

export const DASHBOARD_KPIS = [
  {
    id: "props",
    label: "Properties",
    value: "1.28M",
    delta: "+12.4k this month",
    module: "properties" as const,
    icon: "Building2",
  },
  {
    id: "avail",
    label: "Available Area",
    value: "42.6M sf",
    delta: "+3.1% WoW",
    module: "leasing" as const,
    icon: "LayoutGrid",
  },
  {
    id: "occ",
    label: "Avg Occupancy",
    value: "87.2%",
    delta: "+1.4 pts",
    module: "analytics" as const,
    icon: "PieChart",
  },
  {
    id: "rev",
    label: "Quoted Rent Roll",
    value: "₹186 Cr",
    delta: "Monthly asking",
    module: "sales" as const,
    icon: "IndianRupee",
  },
  {
    id: "prop",
    label: "Proposals (30d)",
    value: "348",
    delta: "92 sent · 41 won",
    module: "proposal" as const,
    icon: "FileSpreadsheet",
  },
  {
    id: "imp",
    label: "Imports Queued",
    value: "3",
    delta: "1 awaiting approval",
    module: "uploads" as const,
    icon: "UploadCloud",
  },
];
