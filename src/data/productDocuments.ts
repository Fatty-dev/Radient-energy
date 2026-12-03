// Map product IDs to their document zip file paths
const productDocumentsMap: Record<string, string> = {
  'tesla-gen3-wall-connector': '/Products/Tesla gen 3 Wall Connector.zip',
  'fox-7kw-l-series-ev-charger': '/Products/Fox - FE-EV-L07PMC.zip',
  'zappi-single-phase-7kw-black': '/Products/Myenergi zappi - MYEN-ZAPPI-2H07TB-G.zip',
  'solaredge-one-ev-charger': '/Products/SolarEdge - SE-EVN74SU0-01.zip',
  'myenergi-harvi': '/Products/myenergi harvi energy harvesting sensor.zip',
  'solaredge-home-battery-9-7kwh': '/Products/SolarEdge - SE-BATTERY02-10KWH.zip',
  'solis-s6-three-phase-50kw': '/Products/Solis - SOL-S6-EH3P50K-H.zip',
  'fox-ess-cq16-battery': '/Products/Fox - FE-CQ16.zip',
  'fox-ess-cq16-base': '/Products/Fox - FE-CQ16-BASE.zip',
  'fox-ess-cq16-bms-box': '/Products/Fox - FE-CQ16-BMS-BOX.zip',
};

export function getProductDocumentsFolder(productId: string): string | null {
  return productDocumentsMap[productId] || null;
}

export function hasProductDocuments(productId: string): boolean {
  return productId in productDocumentsMap;
}
