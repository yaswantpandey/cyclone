export type OsmStyleKey = "osm-standard" | "osm-hot" | "osm-topo";

export interface OsmConfig {
  name: string;
  shortName: string;
  url: string;
  maxZoom: number;
  subdomains?: string;
  attribution: string;
  badge: string;
  description: string;
}

export const OSM_STYLES: Record<OsmStyleKey, OsmConfig> = {
  "osm-standard": {
    name: "OpenStreetMap Standard",
    shortName: "OSM Standard",
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    maxZoom: 19,
    subdomains: "abc",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    badge: "Official",
    description: "Standard crowd-sourced OpenStreetMap basemap tiles",
  },
  "osm-hot": {
    name: "OpenStreetMap Humanitarian (HOT)",
    shortName: "OSM Disaster",
    url: "https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png",
    maxZoom: 19,
    subdomains: "abc",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.hotosm.org/" target="_blank" rel="noopener noreferrer">Humanitarian OpenStreetMap Team</a>',
    badge: "Emergency",
    description: "High-contrast roads, shelters & emergency relief styling",
  },
  "osm-topo": {
    name: "OpenTopoMap (Topographic Contours)",
    shortName: "OSM Topo",
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    maxZoom: 17,
    subdomains: "abc",
    attribution:
      'Map data: &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors, SRTM | Map style: &copy; <a href="https://opentopomap.org" target="_blank" rel="noopener noreferrer">OpenTopoMap</a>',
    badge: "Elevation",
    description: "Terrain contours, ridges & coastal elevation shading",
  },
};
