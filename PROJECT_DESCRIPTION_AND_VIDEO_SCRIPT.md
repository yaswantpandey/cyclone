# CycloneWatch: Project Description & Presentation Video Script

---

## 📑 Part 1: Comprehensive Project Description

### 1. Project Overview & Identity
- **Project Name**: **CycloneWatch** (Anticipatory Storm Safety & Weather Explorer)
- **Tagline**: *From Satellite Telemetry to Citizen Defense: Anticipatory Cyclone & Real River Flood Action Engine.*
- **Mission**: To bridge the dangerous communication gap between high-level meteorological telemetry and grassroots community survival by translating complex physics, satellite radar, CWC river gauging stations, and hydrodynamic surge modeling into an intuitive, actionable, and 100% offline-resilient platform.

---

### 2. The Problem Statement
Tropical cyclones and torrential monsoons across vulnerable coastal belts (such as Odisha, West Bengal, Andhra Pradesh, and Bangladesh) trigger catastrophic compound disasters:
1. **Disjointed Flood Data**: While meteorological agencies track storm eyes, the deadlier threat often lies inland—where swollen river basins (e.g., Baitarani, Budhabalanga, Subarnarekha) breach embankments hours after coastal landfall. Citizens lack visibility into *"Kaha pe kya dikkat hai"* (where the breaches and road cutoffs actually are).
2. **Militaristic, Panic-Inducing Tools**: Traditional disaster portals present terrifying raw JSON numbers and black-box GIS layers that overwhelm families, children, and elderly residents.
3. **The "Wait-for-Damage" Paradigm**: Traditional disaster relief mobilizes only *after* devastation occurs. By the time damage surveyors arrive weeks later, critical infrastructure is already submerged and disease outbreaks begin.
4. **Grid & Telecom Collapse**: When Category-4 winds knock out 4G cell towers and fiber lines, web-based emergency dashboards fail entirely, leaving ground volunteers without coordination protocols.

---

### 3. The CycloneWatch Solution
**CycloneWatch** transforms compound disaster forecasting into an engaging, multi-layered visual command system for families, volunteers, and emergency coordinators.

#### 🔑 Core Technological Innovations:
1. **Real-Time River Flood Telemetry & High Alert Red Zones**:
   - Ingests real Central Water Commission (CWC) river gauging stations (e.g., Baitarani at Akhuapada, Budhabalanga at Balasore, Subarnarekha at Rajghat).
   - Automatically tracks water level deltas against official Danger Levels (DL) and all-time Highest Flood Levels (HFL).
   - Highlights high-alert Red Zones with boundary polygons on OpenStreetMap, detailing exact ground ground-truth: breached embankments, marooned populations, cut-off highway dips, and deployed NDRF/ODRAF rescue boats.
2. **OpenStreetMap (OSM) Live Multi-Basemap Integration**:
   - Zero vendor lock-in cartography with live switcher:
     - **OSM Standard**: Crisp community street, hospital, and shelter cartography.
     - **OSM Humanitarian (HOT)**: High-contrast relief and evacuation logistics map.
     - **OSM Topo (OpenTopoMap)**: Elevation contour lines identifying flood catchments.
   - Combined with Google Earth Engine (GEE) synthetic flood layers and Doppler radar loops.
3. **Interactive 3D WebGL Vortex Physics (Three.js)**:
   - 14,000-particle logarithmic Rankine vortex rendering eye dynamics, turbulent eyewall updrafts, and oceanic wave displacement in real-time.
   - Child-friendly 3D storm anatomy pins explaining meteorological phenomena without panic.
4. **Dual Hydrodynamic & Watershed Runoff Simulators**:
   - 2D animated cross-section simulating wind stress, astronomical spring tides, and shallow bathymetric surge pileup.
   - Watershed hydrographs modeling antecedent soil moisture saturation and flash-runoff overflow points.
5. **Proactive Infrastructure Hardening & Parametric Liquidity**:
   - One-click lifeline hardening (sandbagging sub-stations, elevating backup generators) that recalculates risk scores in real-time.
   - Pre-landfall parametric relief pool that triggers liquidity 24 hours *before* landfall to stage rescue rations and water purification tablets.
6. **100% Offline Grid-Down Architecture & VHF Walkie-Talkie Simulator**:
   - Local-first browser execution with interactive Go-Bag checklists and offline incident action plans (IAP).
   - Integrated VHF/HF walkie-talkie simulator queueing emergency radio dispatches with audible morse/radio feedback.
7. **Google Gemini 3.8 Flash AI Assistant & Role-Based Dispatches**:
   - Warm, reassuring conversational companion for families.
   - Multi-role safety advisories generating targeted checklists and short <160 character radio broadcast snippets for loudspeakers and walkie-talkies.
8. **Ministry of Earth Sciences (MoES) & NCMRWF AI Forecast Bust Detection Engine**:
   - Problem Addressed: Medium-range weather forecasts show large errors ("forecast busts") during rapidly evolving systems (monsoon depressions, heavy rainfall, western disturbances, cyclones, heat waves, active/break monsoon).
   - Solution Implemented: Evaluates current NWP forecast patterns against historical forecast error behaviour to generate region-wise confidence maps (Day 1 to Day 10), forecast bust probability indices (%), error-prone area identification, and explainable meteorological diagnostics (XAI) comparing NCMRWF Unified Model (NCUM), ECMWF-IFS, and NCEP-GFS.

---

### 4. Technical Architecture & Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend Framework** | React 19, TypeScript 5.8, Vite 6 |
| **UI & Animation** | Tailwind CSS v4, Motion (`motion/react`), Google Material Icons |
| **3D Graphics Engine** | Three.js (WebGL logarithmic particle vortex, custom shader wave displacement) |
| **Geospatial Mapping** | Leaflet 1.9, OpenStreetMap Tiles (Standard, HOT, Topo), GEE Sentinel-1 Overlays |
| **Forecast Bust Engine** | NCMRWF NWP Multi-Model Diagnostics (NCUM, ECMWF, GFS), Historical Analogue Engine |
| **Hydrological Modeling**| CWC Gauge Telemetry, Rankine Vortex Hydrodynamics, Antecedent Soil Runoff |
| **Backend & Proxy** | Node.js, Express.js, TypeScript (`tsx`) |
| **Generative AI** | Google GenAI SDK (`@google/genai`) with `gemini-3.8-flash` |
| **Resilience & Offline** | Local-First Browser State, Service Worker PWA Ready, Zero-Telemetry Local Storage |

---

### 5. Target Audience & Real-World Impact
- **Ministry of Earth Sciences (MoES) & NCMRWF Duty Forecasters**: Operational identification of model unreliability and lead-time bust risks before issuing district bulletins.
- **State & National Disaster Management Authorities (NDMA, SDMA, DDMA)**: Understanding forecast confidence margins and probabilistic risk cones.
- **Families & Coastal Communities**: Knowing when to pack and evacuate using encouraging, child-friendly visuals instead of alarmist graphs.
- **Relief NGOs & Parametric Insurers**: Triggering unconditional immediate liquidity before landfall rather than relying on delayed post-facto claims.

---
---

## 🎬 Part 2: Complete Video Presentation Script

> **Target Duration**: 3 minutes 45 seconds – 4 minutes 15 seconds  
> **Audience**: Hackathon Judges, Disaster Relief Agencies, Tech Community, Public Demo  
> **Presenter Tone**: Authoritative yet empathetic, high-energy, confident, tech-fluent.

### 🎥 Production & Recording Checklist
- [ ] Screen Recording Tool: OBS Studio / Loom / QuickTime (1080p 60fps).
- [ ] Browser: Chrome/Brave in Fullscreen (`F11`), zoom 100%.
- [ ] Audio: Clear condenser microphone or headset with pop-filter.
- [ ] Mouse Cursor: Enable smooth mouse halo/click highlight.
- [ ] Audio Options Provided: Choose **Option A (English)** or **Option B (Hindi / Hinglish)** below.

---

### ⏱️ Master Video Timeline

| Scene | Duration | Title | Core Focus |
| :---: | :---: | :--- | :--- |
| **01** | 0:00 - 0:35 | The Critical Problem | Compound cyclone landfall & unaddressed river floods |
| **02** | 0:35 - 1:15 | 3D Storm Lab | Three.js WebGL vortex, eyewall physics & anatomy |
| **03** | 1:15 - 2:05 | OpenStreetMap & Live River Floods | CWC gauges, Red Zones, "Kaha pe kya dikkat hai" |
| **04** | 2:05 - 2:40 | Surge & Runoff Simulation | Coastal wave cross-section & watershed hydrographs |
| **05** | 2:40 - 3:15 | Hardening & Parametric Relief | Pre-landfall liquidity & lifeline asset protection |
| **06** | 3:15 - 3:50 | Offline Grid-Down & Walkie-Talkie | Go-Bag packing & VHF radio simulator |
| **07** | 3:50 - 4:15 | Gemini AI & Visionary Close | Role-based dispatches & Call to Action |

---

### 🎬 Scene-by-Scene Script Breakdown

---

#### 📍 Scene 1: The Hook & The Unseen Disaster (0:00 – 0:35)

- **Visual Direction**:
  1. Start with the screen showing the **Geospatial Map** tab.
  2. The cyclone track and red alert river beacons are visible.
  3. Camera gently zooms into the Bay of Bengal coastline with the satellite radar layer toggled on.
- **On-Screen Lower Third**:
  > **CycloneWatch** | Anticipatory Impact & Compound Flood Action Engine
- **Voiceover Options**:

  - 🎙️ **Option A: English**
    > *"Every year, coastal cyclones cause billions of dollars in damage. But here is the startling truth that traditional weather apps miss: coastal wind is only half the battle. Days after landfall, swollen inland river basins breach their embankments, trapping hundreds of thousands of people in silent, marooned pockets.  
    > When disaster strikes, communities don't need terrifying data tables. They need clear, anticipatory intelligence.  
    > Welcome to **CycloneWatch**—the world’s first open-source, interactive storm safety and compound flood forecasting platform designed to save lives before disaster strikes."*

  - 🎙️ **Option B: Hindi / Hinglish**
    > *"Har saal cyclone aate hain aur tabaahi machate hain. Lekin ek aisi sacchai hai jo normal weather apps hume nahi batate: cyclone ka tufaan sirf samundar ke kinare tak seemit nahi hota! Landfall ke baad asali tabaahi tab aati hai jab nadiyan apne kinare todkar gaon ke gaon duba deti hain.  
    > Us waqt logo ko complicated numbers nahi, balki yeh jaanna hota hai ki: **Kaha pe flood aaya hai, kaha pe kya dikkat hai, aur kaunse raste safe hain?**  
    > Isi problem ko solve karne ke liye humne banaya hai **CycloneWatch**—ek aisa smart, interactive storm and real river flood action system jo disaster aane se pehle logo ki jaan bachata hai."*

---

#### 📍 Scene 2: 3D Storm Lab – WebGL Vortex Physics (0:35 – 1:15)

- **Visual Direction**:
  1. Click the **"3D Lab"** tab in the navigation bar.
  2. The Three.js 3D vortex loads smoothly with 14,000 glowing particles and displaced ocean waves.
  3. Rotate the 3D model using mouse drag.
  4. Click the camera preset buttons: **"Isometric 3D"**, then **"Satellite Top-Down"**, and finally **"Shoreline View"**.
  5. Click on one of the 3D anatomy pins (e.g., **"Violent Eyewall"** or **"The Calm Eye"**) to show the popup explanation.
  6. Slide the wind speed slider up to Category 4 to show the particle speed accelerating.
- **On-Screen Lower Third**:
  > **3D WebGL Storm Lab** | 14,000-Particle Rankine Vortex & Dynamic Wave Physics
- **Voiceover Options**:

  - 🎙️ **Option A: English**
    > *"We begin in our **3D Storm Lab**, powered by Three.js and WebGL. Instead of flat 2D maps, users can explore a real-time, 14,000-particle Rankine vortex simulating cyclonic thermodynamics right in the browser.  
    > Notice the distinct physical zones: the calm central eye, the ferocious orange eyewall where maximum sustained winds peak, and the turbulent outer rainbands.  
    > With dynamic orbit controls, users can inspect the storm from a high-altitude satellite vantage point, switch to an isometric view, or stand on the sandy shoreline watching storm waves roll in. By clicking on interactive anatomical pins, families and students learn the science of severe weather without fear."*

  - 🎙️ **Option B: Hindi / Hinglish**
    > *"Sabse pehle aate hain hamare **3D Storm Lab** par, jo Three.js WebGL par chalta hai. Yaha 14,000 se zyada interactive particles ek real Rankine vortex cyclone create karte hain.  
    > Aap dekh sakte hain storm ka calm center yaani 'Eye', ferocious orange 'Eyewall', aur bahar ki rainbands.  
    > Ham is 3D model ko kisi bhi angle se rotate kar sakte hain—satellite perspective se seedha eye ke andar dekh sakte hain, ya shoreline view me jaakar dekh sakte hain ki samundar ki lehrein tateey ilaqon ko kaise hit karti hain. Yeh scientific physics ko har umar ke insaan ke liye aasan bana deta hai."*

---

#### 📍 Scene 3: OpenStreetMap & Live River Floods / Red Alert Zones (1:15 – 2:05)

- **Visual Direction**:
  1. Click back to the **"Track Map"** (Geospatial Map) tab.
  2. Open the **Basemap Dropdown** and switch between **OSM Standard**, **OSM Humanitarian (HOT)**, and **OSM Topo**.
  3. Point out the bottom-left OpenStreetMap attribution badge.
  4. Click on the pulsing red river beacon at **Baitarani River (Akhuapada Station)**. The popup opens showing current level (18.98m vs Danger Level 17.83m) and breach details.
  5. Click on the shaded red polygon for **Bhadrak-Baitarani Red Zone**. Show the details: 48 cut-off villages, 142,000 marooned citizens, collapsed embankment, and deployed NDRF teams.
  6. Switch to the **"Rainfall"** (River Runoff) tab to show the dedicated CWC telemetry cards and "Kya Dikkat Hai" field log.
- **On-Screen Lower Third**:
  > **Real CWC Telemetry & OpenStreetMap** | Live River Gauge Breaches & Red Zone High Alerts
- **Voiceover Options**:

  - 🎙️ **Option A: English**
    > *"Now let's examine our core operational map. We’ve integrated **OpenStreetMap**, giving emergency responders zero-vendor-lock-in community cartography. With one click, we can toggle between Standard OSM, Humanitarian HOT relief layers, and Topographical contour lines.  
    > But here is where CycloneWatch delivers real breakthrough value: **Real River Flood & High-Alert Red Zones**.  
    > Look at these pulsing red beacons. We ingest live Central Water Commission gauging stations. Here at the Baitarani River at Akhuapada, water levels have surged past the 17.83-meter danger mark to 18.98 meters—triggering an immediate Red Zone classification.  
    > When we click on the red zone polygon, CycloneWatch answers the most crucial question on the ground: **'Kaha pe kya dikkat hai?'**  
    > It reveals exactly where embankments have collapsed, which 48 villages are cut off, and where NDRF rescue boats are currently staging. No guesswork, just actionable ground-truth."*

  - 🎙️ **Option B: Hindi / Hinglish**
    > *"Ab dekhte hain hamara sabse bada feature: **OpenStreetMap and Real River Flood Red Zones**.  
    > Humne Leaflet ke upar OpenStreetMap ko integrate kiya hai, jisme Standard OSM, Humanitarian HOT, aur Topo maps available hain.  
    > Sabse important baat—hamaare paas **real-time CWC (Central Water Commission) ka river flood data** hai. Dekhiye yeh pulsing red markers! Jaise hi Baitarani river Akhuapada me apne danger level 17.83 meters ko cross karke 18.98 meters par pahunchti hai, system turant us pure area ko **HIGH ALERT RED ZONE** ghoshit kar deta hai.  
    > Jaise hi aap red zone par click karte hain, ye clear batata hai ki **'Kaha pe kya dikkat hai'**—Akhuapada me right embankment toot chuki hai, 48 gaon paani se ghir chuke hain, NH-16 connecting road band hai, aur rescue ke liye NDRF boats bheji ja chuki hain. Yahi real ground-truth hai jo logo ki jaan bacha sakti hai."*

---

#### 📍 Scene 4: Storm Surge & Watershed Runoff Modeling (2:05 – 2:40)

- **Visual Direction**:
  1. Click on the **"Surge Wave"** (Surge Model) tab.
  2. Point out the animated 2D coastal cross-section.
  3. Drag the **Astronomical Tide** slider from Neap to Spring tide, showing the total water level rise.
  4. Toggle the **Sand Dune Barrier** to show how nature-based defenses suppress inundation depth.
  5. Briefly glance at the **Watershed Runoff** gauges showing 94% soil saturation.
- **On-Screen Lower Third**:
  > **Hydrodynamic Surge Engine** | Bathymetric Water Column & Soil Saturation Mechanics
- **Voiceover Options**:

  - 🎙️ **Option A: English**
    > *"Next, our **Hydrodynamic Surge Engine** demystifies how ocean water piles up onto the coast. Through an animated cross-section, users see how astronomical tides, shallow coastal shelves, and atmospheric pressure interact.  
    > Watch what happens when we switch from a normal tide to a Spring Tide—the water column surges 5.5 meters over the seawall. When we simulate restoring natural barrier dunes, the inland penetration drops significantly.  
    > Paired with our Antecedent Soil Moisture gauge at 94% saturation, responders know that rain will not absorb into the ground—it will immediately turn into roaring flash runoff."*

  - 🎙️ **Option B: Hindi / Hinglish**
    > *"Agla tab hai **Surge Model**. Yaha par hum animated cross-section me dekh sakte hain ki samundari lehrein coast ko kaise flood karti hain.  
    > Agar hum astronomical tide ko Spring Tide par le jayein, to water level 5.5 meters tak badh jata hai. Lekin agar natural sand dunes maujood hon, to flood ka asar kaafi kam ho jata hai.  
    > Iske saath soil moisture meter 94% saturation dikhata hai—iska matlab zameen bilkul geele halat me hai aur girne wala har boond paani seedha flash flood banega."*

---

#### 📍 Scene 5: Critical Infrastructure Hardening & Parametric Relief (2:40 – 3:15)

- **Visual Direction**:
  1. Click on the **"Lifelines"** (Infrastructure) tab.
  2. Show the community risk score at 78/100.
  3. Click **"Deploy Protection"** on the District Hospital (moving auxiliary generators to upper floors) and on the Substation (sandbagging).
  4. Watch the community vulnerability score drop in real-time.
  5. Click on the **"Help Fund"** (Parametric Insurance) tab.
  6. Show the **"PRE-LANDFALL TRIGGER ACTIVATED"** green badge and the payout allocation breakdown (drinking water, baby rations, rescue boats).
- **On-Screen Lower Third**:
  > **Anticipatory Action** | Proactive Asset Hardening & Pre-Landfall Parametric Liquidity
- **Voiceover Options**:

  - 🎙️ **Option A: English**
    > *"Instead of just waiting for devastation, CycloneWatch enables **Anticipatory Hardening**.  
    > In our Lifelines panel, we monitor community hospitals, power grids, and water treatment plants. With one click, response coordinators can simulate deploying flood barriers and moving emergency generators to upper stories—instantly dropping our vulnerability index.  
    > And in our **Help Fund** panel, we introduce modern Parametric Disaster Financing. Instead of waiting months for post-disaster insurance claims, parametric contracts trigger guaranteed liquidity 24 hours *before* landfall the moment wind or surge thresholds are breached—instantly releasing funds for clean water, baby rations, and rescue boats."*

  - 🎙️ **Option B: Hindi / Hinglish**
    > *"Aamtaur par insurance aur relief tab aate hain jab sab kuch barbaad ho chuka hota hai. Lekin CycloneWatch kaam karta hai **Anticipatory Action** par.  
    > Hamare **Lifelines** panel me hospitals, power substations aur bridges listed hain. Ek click me coordinators sandbags aur backup generators deploy karke vulnerability score ko kam kar sakte hain.  
    > Aur hamare **Help Fund** panel me Parametric Emergency Relief mechanism hai—jaise hi cyclone ka threshold trigger hota hai, landfall se 24 ghante pehle hi instant funds release ho jaate hain taaki peene ka paani, baby food aur rescue boats pehle se khareedi ja sakein!"*

---

#### 📍 Scene 6: Offline Resilience & VHF Walkie-Talkie Simulator (3:15 – 3:50)

- **Visual Direction**:
  1. Click on the **"Emergency Kit"** (Go-Bag & VHF Radio) tab.
  2. Toggle the **"Offline Mode"** button in the header (badge switches to red `OFFLINE KIT`).
  3. Check off items in the interactive Go-Bag checklist (Family essentials, medicines, pet food).
  4. In the **Simulated VHF Walkie-Talkie Outbox**, select Channel 16, type a priority radio message: *"EMERGENCY: Need 2 rescue rafts at Akhuapada breach point"*, and click **"Queue Radio Dispatch"**.
  5. Play the audible radio dispatch beep and show the offline queued message counter badge.
- **On-Screen Lower Third**:
  > **100% Offline Resilience** | Local-First Go-Bag & Simulated VHF Walkie-Talkie Outbox
- **Voiceover Options**:

  - 🎙️ **Option A: English**
    > *"What happens when 150 km/h winds knock down cellular towers and cut the internet? Most web apps become completely useless.  
    > CycloneWatch is built **Local-First**. By toggling into **Offline Mode**, the entire platform operates purely inside local browser storage without a single internet byte.  
    > Families can use interactive Go-Bag packing checklists with progress trackers. Volunteers can draft priority emergency radio messages and queue them in our simulated VHF/HF Walkie-Talkie outbox, complete with frequency management and audio transmission feedback. True disaster resilience means working when everything else fails."*

  - 🎙️ **Option B: Hindi / Hinglish**
    > *"Sochiye jab 150 km/h ki tez hawayein mobile towers aur internet fiber ko tod deti hain, tab online apps band ho jaate hain.  
    > Lekin CycloneWatch ko banaya gaya hai **100% Local-First** architecture par. Jaise hi internet chala jata hai ya hum Offline Mode toggle karte hain, ye platform bina kisi rukawat ke chalta hai.  
    > Yaha interactive Go-Bag checklists hain jisme dawaaiyan, torch aur dry rations pack karne ki jaankari hai. Iske sath ek **VHF Walkie-Talkie Radio Simulator** hai, jisme coordinators Channel 16 ya Channel 9 par priority message queue kar sakte hain. Jab connectivity zero ho, tab bhi ye system chalta hai."*

---

#### 📍 Scene 7: Gemini AI Guidance & Closing Call to Action (3:50 – 4:15)

- **Visual Direction**:
  1. Click on the **"Safety Guides"** tab or click the floating **"Ask Safety Guide"** bot button.
  2. Show the Google Gemini 3.8 Flash role-based emergency advisories (Civil Defense, Families, Power Grid).
  3. Type a quick question: *"What should I do if floodwater enters my house?"* and show the warm, encouraging response.
  4. Zoom out to the full dashboard overview with the 3D vortex or Geospatial Map.
  5. End with the project logo and tagline.
- **On-Screen Lower Third**:
  > **CycloneWatch** | Powered by Three.js · Leaflet · OpenStreetMap · Google Gemini 3.8 Flash
- **Voiceover Options**:

  - 🎙️ **Option A: English**
    > *"Finally, powering our advisory intelligence is **Google Gemini 3.8 Flash**. It generates role-specific action guides for civil defense teams, power crews, and families, alongside an empathetic, panic-free conversational companion ready to comfort and guide citizens 24/7.  
    > CycloneWatch bridges science, real hydrological telemetry, and human compassion. Because in a severe storm, the right information at the right time isn't just data—it is survival.  
    > Thank you! Explore the live platform today and build a safer tomorrow."*

  - 🎙️ **Option B: Hindi / Hinglish**
    > *"Aur aakhir me, hamare paas hai **Google Gemini 3.8 Flash** AI engine, jo alag-alag roles ke liye specialized safety guides aur short radio broadcasts banata hai. Saath hi ek friendly chat assistant jo emergency me har sawal ka shaant aur sahi jawab deta hai.  
    > CycloneWatch science, real river flood telemetry aur insaniyat ko ek jagah lata hai. Kyunki tufaan me sahi samay par mili sahi jaankari sirf data nahi hoti—woh zindagi hoti hai!  
    > Thank you! Abhi live platform explore karein aur disaster-resilient banein."*

---
---

## 💡 Pro Tips for a Winning Video Recording

1. **Window Size**: Record at 1920x1080 resolution. Keep your browser window maximized without extra browser tabs or bookmarks visible.
2. **Smooth Cursor Movement**: Avoid rapid, jerky mouse movements. Hover steadily over key elements (pulsing beacons, 3D particles, sliders) for at least 1-2 seconds so viewers can register the UI.
3. **Audio Clarity**: Record in a quiet room. Speak with warmth, rhythm, and confidence.
4. **Interactive Teleprompter**: You can open the built-in **"Pitch & Video Script"** modal directly in the CycloneWatch top navigation bar to read along or reference timestamps while recording!
