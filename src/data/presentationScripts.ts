export interface ScriptScene {
  id: number;
  timeRange: string;
  title: string;
  tabKey?: string;
  visualCue: string;
  lowerThird: string;
  audioEnglish: string;
  audioHinglish: string;
}

export const SCRIPT_SCENES: ScriptScene[] = [
  {
    id: 1,
    timeRange: "0:00 - 0:35",
    title: "The Hook & The Unseen Flood Disaster",
    tabKey: "geospatial",
    visualCue:
      "Open Geospatial Map tab. Zoom into the Bay of Bengal coastline with pulsing red river flood beacons visible.",
    lowerThird: "CycloneWatch | Anticipatory Impact & Compound Flood Action Engine",
    audioEnglish:
      "Every year, coastal cyclones cause severe disruption. Coastal wind is only half the battle: days after landfall, swollen inland river basins can breach their embankments, isolating vulnerable communities. When disaster strikes, families don't need confusing tables—they need clear, practical safety guidance. Welcome to CycloneWatch, an interactive storm safety and compound flood preparedness prototype designed to help families and responders prepare before landfall.",
    audioHinglish:
      "Har saal cyclone aate hain aur tabaahi machate hain. Lekin cyclone ka tufaan sirf samundar ke kinare tak seemit nahi hota! Landfall ke baad badi dikkat tab aati hai jab nadiyan apne kinare todkar gaon duba deti hain. Us waqt logo ko complicated numbers nahi, balki yeh jaanna hota hai ki: Kya hum safe hain, kya pack karein, aur kaha jayein? Isi problem ko solve karne ke liye humne banaya hai CycloneWatch.",
  },
  {
    id: 2,
    timeRange: "0:35 - 1:15",
    title: "3D Storm Lab: WebGL Vortex Physics",
    tabKey: "3d-vortex",
    visualCue:
      "Click 3D Lab tab. Orbit around the WebGL vortex. Click 'Satellite Top-Down' and 'Shoreline' camera presets. Slide wind speed.",
    lowerThird: "3D WebGL Storm Lab | Interactive Rankine Vortex & Dynamic Wave Physics",
    audioEnglish:
      "In our 3D Storm Lab, powered by Three.js and WebGL, users explore a real-time Rankine vortex simulating cyclonic structure right in the browser: the calm central eye, the intense eyewall where sustained winds peak, and outer rainbands. Users can inspect the storm from satellite, isometric, or shoreline perspectives—or switch to an accessible text-only summary—to understand severe weather clearly.",
    audioHinglish:
      "Sabse pehle aate hain hamare 3D Storm Lab par, jo Three.js WebGL par chalta hai. Aap storm ka calm center yaani 'Eye', tez 'Eyewall', aur bahar ki rainbands dekh sakte hain. Ham is 3D model ko kisi bhi angle se rotate kar sakte hain ya text-only view me samajh sakte hain. Yeh scientific physics ko har umar ke insaan ke liye aasan bana deta hai.",
  },
  {
    id: 3,
    timeRange: "1:15 - 2:05",
    title: "OpenStreetMap & River Flood Red Zones (Demo Telemetry)",
    tabKey: "geospatial",
    visualCue:
      "Return to Track Map. Switch basemap between OSM Standard, HOT Humanitarian, and Topo. Inspect a river flood marker and Red Zone polygon.",
    lowerThird: "OpenStreetMap Cartography | Compound River Flood & Red Zone Scenario Layer",
    audioEnglish:
      "Our operational map integrates OpenStreetMap so communities can toggle between Standard OSM, Humanitarian HOT relief tiles, and Topographical contours with zero vendor lock-in. On top of OSM, our demo river flood scenario highlights breaching gauges like Baitarani at Akhuapada and Budhabalanga, clearly showing flooded areas, ground hazards, and staging points.",
    audioHinglish:
      "Ab dekhte hain OpenStreetMap aur River Flood Red Zones. Humne Leaflet ke upar OpenStreetMap integrate kiya hai, jisme Standard OSM, Humanitarian HOT, aur Topo maps available hain. Iske upar humara demo river flood scenario dikhata hai ki kin nadiyon me khatra hai, kaha pe kya dikkat hai, aur shelters kaha hain.",
  },
  {
    id: 4,
    timeRange: "2:05 - 2:40",
    title: "Storm Surge & Watershed Runoff Modeling",
    tabKey: "surge",
    visualCue:
      "Click Sea & Waves tab. Adjust shelf depth and lunar tidal phase to observe water level and inland reach changes.",
    lowerThird: "Hydrodynamic Surge Engine | Coastal Bathymetry & Tidal Phase Mechanics",
    audioEnglish:
      "Our Storm Surge model demystifies how ocean water piles up onto shallow coastlines. Using an interactive cross-section, users see how full-moon spring tides and shallow coastal shelves combine to amplify coastal flooding, paired with watershed saturation indicators in the Rain & Rivers tab.",
    audioHinglish:
      "Agla tab hai Sea & Waves. Yaha animated cross-section me dekh sakte hain ki samundari lehrein aur full moon high tide milkar coastal water level ko kaise badhate hain, aur Rain & Rivers tab me soil saturation aur basin runoff ka asar dikhta hai.",
  },
  {
    id: 5,
    timeRange: "2:40 - 3:15",
    title: "Infrastructure Hardening & Parametric Relief Model",
    tabKey: "infrastructure",
    visualCue:
      "Click City Helpers tab. Toggle protection on a hospital or substation, then view the Help Fund parametric trigger simulation.",
    lowerThird: "Anticipatory Action | Asset Hardening & Pre-Landfall Parametric Simulation",
    audioEnglish:
      "CycloneWatch models anticipatory preparedness. In City Helpers, coordinators simulate deploying flood barriers and elevating hospital generators to reduce lifeline risk. In Help Fund, our demo parametric trigger illustrates how pre-agreed thresholds can unlock emergency supplies before landfall.",
    audioHinglish:
      "CycloneWatch anticipatory action par focus karta hai. City Helpers panel me hospitals aur power substations ko protect karne ka simulation hai, aur Help Fund panel me demo parametric model dikhata hai ki pre-landfall emergency funding kaise kaam karti hai.",
  },
  {
    id: 6,
    timeRange: "3:15 - 3:50",
    title: "Offline Go-Bag Checklist & Emergency Radio Drill",
    tabKey: "offline-coordination",
    visualCue:
      "Click Emergency Kit tab. Toggle Offline Mode, check off Go-Bag items, calculate family water rations, and queue a VHF radio message.",
    lowerThird: "Offline-First Resilience | Family Go-Bag, Ration Calculator & Radio Outbox",
    audioEnglish:
      "When storms knock out mobile towers, local-first preparedness matters. CycloneWatch stores checklists, water ration calculations, pocket emergency contact cards, and queued VHF radio drills locally in the browser—working smoothly even when connectivity drops.",
    audioHinglish:
      "Jab tez hawayein mobile towers band kar deti hain, tab offline-first tools kaam aate hain. CycloneWatch me Go-Bag checklist, family water ration calculator, pocket contact card, aur VHF radio outbox local storage me save rehte hain.",
  },
  {
    id: 7,
    timeRange: "3:50 - 4:15",
    title: "Gemini AI Safety Guides & Forecaster Mode",
    tabKey: "advisories",
    visualCue:
      "Click Safety Guides tab to show AI advisories with official IMD/NDMA disclaimers and India 112 helpline, then toggle Forecaster Mode.",
    lowerThird: "CycloneWatch | Three.js · Leaflet · OpenStreetMap · Google Gemini AI",
    audioEnglish:
      "Finally, our server-side Gemini AI integration generates role-specific safety guides and powers a calm, accessible Q&A assistant—always reminding citizens to follow official IMD and NDMA guidance and call 112 in an emergency. Professional users can also enable Forecaster Mode for NCMRWF medium-range forecast bust diagnostics. Thank you!",
    audioHinglish:
      "Aakhir me, hamara server-side Gemini AI engine family-friendly safety guides aur storm Q&A assistant deta hai—hamesha official IMD/NDMA updates aur 112 emergency helpline ke saath. Meteorologists ke liye optional Forecaster Mode me NCMRWF forecast bust diagnostics bhi available hain. Thank you!",
  },
];
