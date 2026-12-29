const STORAGE_PROJECTS_KEY = "jasir_bq_projects_v2";
const STORAGE_SETTINGS_KEY = "jasir_bq_settings_v2";

const DEFAULT_SETTINGS = {
  rates: {
    block100: { label: "100mm Block Walling (per m²)", value: 1350 },
    block150: { label: "150mm Block Walling (per m²)", value: 1650 },
    block200: { label: "200mm Block Walling (per m²)", value: 2100 },
    plaster: { label: "12mm Cement/Sand Plaster (per m²)", value: 450 },
    paint: { label: "Interior/Exterior Painting (per m²)", value: 380 },
    floorTiles: { label: "Ceramic/Porcelain Tiles (per m²)", value: 2200 },
    floorScreed: { label: "Cement/Sand Screed (per m²)", value: 650 },
    floorTerrazzo: { label: "Terrazzo Floor Finish (per m²)", value: 2600 },
    skirting: { label: "Floor Skirting (per m)", value: 350 },
    ceilingGypsum: { label: "Gypsum Ceiling (per m²)", value: 1850 },
    ceilingPvc: { label: "PVC T&G Ceiling (per m²)", value: 1550 },
    ceilingTimber: { label: "Timber T&G Ceiling (per m²)", value: 2100 },
    roofing: { label: "Roofing incl. Trusses & Sheets (per m²)", value: 2450 },
    doorItem: { label: "Standard Door incl. Frame & Ironmongery (per No.)", value: 18500 },
    windowItem: { label: "Standard Window incl. Glass & Grilles (per m²)", value: 8500 },
  },
  constants: {
    blocksPerM2: { label: "Blocks per m² (200/150/100mm)", value: 12.5 },
    cementPerM2Wall200: { label: "Cement bags per m² (200mm wall)", value: 0.35 },
    cementPerM2Wall150: { label: "Cement bags per m² (150mm wall)", value: 0.28 },
    cementPerM2Wall100: { label: "Cement bags per m² (100mm wall)", value: 0.20 },
    sandPerM2Wall: { label: "Sand (m³) per m² of block wall", value: 0.04 },
    cementPerM2Plaster: { label: "Cement bags per m² (12mm plaster)", value: 0.18 },
    sandPerM2Plaster: { label: "Sand (m³) per m² (12mm plaster)", value: 0.015 },
    undercoatPerM2: { label: "Undercoat paint (litres) per m²", value: 0