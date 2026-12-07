/**
 * BuildSphere — Construction & Infrastructure Development
 * Page-Specific Interactive Modules & Dynamic Catalog Hydration
 */

(function () {
  'use strict';

  /* ========================================================================
     1. Rich Engineering Datasets (Projects, Services, Equipment, Blog)
     ======================================================================== */
  const SERVICES_DATA = {
    'civil-construction': {
      code: 'DISCIPLINE 01 // CIVIL WORKS',
      title: 'Civil Construction & Earthworks',
      subtitle: 'Deep foundation systems, geotechnical stabilization, mass concrete structures, and large-scale urban utility corridors built to seismic Grade-A tolerances.',
      heroImg: 'assets/images/hero-services.webp',
      metrics: [
        { val: '120m', label: 'Max Caisson Depth' },
        { val: '85 MPa', label: 'High-Strength Concrete' },
        { val: '99.4%', label: 'Schedule Reliability' }
      ],
      capabilities: [
        'Deep pile driving, secant pile walls, and diaphragm slurry walls for high-water-table sites',
        'Post-tensioned mat foundations and massive continuous concrete thermal pours',
        'Subsurface drainage, stormwater detention vaults, and seismic base isolation engineering',
        'Laser-guided GPS earthmoving and real-time LiDAR volumetric terrain verification'
      ],
      benefits: [
        'Reduced geotechnical risk through continuous CPT/borehole telemetry',
        'Zero groundwater ingress across underground multi-level substructures',
        '30% lower embodied carbon via SCM and slag-blended structural mixes'
      ],
      related: ['meridian-bridge', 'crestline-dam']
    },
    'structural-engineering': {
      code: 'DISCIPLINE 02 // STRUCTURAL CORE',
      title: 'Structural Engineering & High-Rise Cores',
      subtitle: 'Composite steel-concrete superstructures, long-span seismic trusses, and wind-damped tower cores modeled in LOD-400 BIM digital twins.',
      heroImg: 'assets/images/proj-detail-atrium.webp',
      metrics: [
        { val: 'LOD 400', label: 'BIM Fabrication Accuracy' },
        { val: '92m', label: 'Clear Truss Span' },
        { val: '0.02%', label: 'Laser Alignment Tolerance' }
      ],
      capabilities: [
        'Outrigger and belt-truss lateral force-resisting systems for supertall developments',
        'Long-span diagrid steel facades and tensioned cable-net architectural roofs',
        'Finite element seismic & wind-tunnel dynamic load simulation',
        'Prefabricated modular composite floor cassettes reducing site crane time by 28%'
      ],
      benefits: [
        'Accelerated vertical cycle times of 4 days per high-rise structural floor',
        'Clash-free MEP penetration coordination before steel mill fabrication',
        '100-year structural design service life with corrosion-protected reinforcement'
      ],
      related: ['veridian-tower', 'solaris-terminal']
    },
    'road-development': {
      code: 'DISCIPLINE 03 // HIGHWAY & TRANSIT',
      title: 'Road Development & Expressway Interchanges',
      subtitle: 'Multi-level grade-separated interchanges, smart asphalt corridors, and heavy-haul arterial highways engineered for uninterrupted regional mobility.',
      heroImg: 'assets/images/proj-highway.webp',
      metrics: [
        { val: '1,400 km', label: 'Lane-Kilometers Delivered' },
        { val: '±2mm', label: '3D Paving Grade Precision' },
        { val: '25 Yr', label: 'Rut-Resistant Surface Design' }
      ],
      capabilities: [
        'Polymer-modified Stone Matrix Asphalt (SMA) and continuously reinforced concrete pavements',
        'Complex curved post-tensioned box-girder flyovers and trumpet interchanges',
        'Integrated ITS conduits, weigh-in-motion sensors, and noise-attenuating barrier systems',
        'Staged live-traffic phasing eliminating peak-hour corridor closures'
      ],
      benefits: [
        '40% extended pavement fatigue life under high-axle commercial freight',
        'Automated 3D milling & paving minimizes material waste and closure windows',
        'Integrated bio-retention swales for 100-year storm runoff management'
      ],
      related: ['northgate-interchange', 'meridian-bridge']
    },
    'residential-construction': {
      code: 'DISCIPLINE 04 // URBAN LIVING',
      title: 'Residential Towers & Master Communities',
      subtitle: 'Architectural residential skyscrapers, acoustic-insulated luxury condominiums, and net-zero mixed-use neighborhoods designed for multigenerational living.',
      heroImg: 'assets/images/proj-residential.webp',
      metrics: [
        { val: 'LEED Gold', label: 'Baseline Target Standard' },
        { val: '14,200+', label: 'Residences Completed' },
        { val: 'STC 62', label: 'Acoustic Party-Wall Rating' }
      ],
      capabilities: [
        'Architectural precast and thermally broken curtain-wall residential facades',
        'Turnkey high-craft interior fit-outs, podium sky-gardens, and smart energy metering',
        'District geothermal heating/cooling loops and greywater reclamation systems',
        'Just-in-time urban logistics keeping dense city construction sites silent and clean'
      ],
      benefits: [
        '38% lower operational HVAC energy demand via triple-glazed envelope engineering',
        'Turnkey certainty with single-point accountability from piling to handover',
        'Elevated resident health through low-VOC architectural finishes'
      ],
      related: ['aurum-terraces', 'veridian-tower']
    },
    'commercial-construction': {
      code: 'DISCIPLINE 05 // CORPORATE & INDUSTRIAL',
      title: 'Commercial Headquarters & Industrial Hubs',
      subtitle: 'Grade-A corporate towers, hyperscale data centers, and automated logistics campuses engineered for mission-critical uptime and architectural stature.',
      heroImg: 'assets/images/proj-commercial.webp',
      metrics: [
        { val: '4.2M m²', label: 'Commercial Space Built' },
        { val: 'Tier IV', label: 'Mission-Critical Redundancy' },
        { val: 'Zero', label: 'Lost-Time Incidents Target' }
      ],
      capabilities: [
        'Column-free post-tensioned floor plates optimizing corporate workspace flexibility',
        'Super-flat laser-screeded industrial slabs (FF 80 / FL 60) for robotic AGV fleets',
        'Integrated BIPV solar canopies, microgrid switchgear, and redundant cooling loops',
        'Fast-track early structural steel packages cutting overall schedule by 18%'
      ],
      benefits: [
        'Immediate tenant readiness with pre-commissioned BMS and IoT smart building controls',
        'Maximum structural floor load capacities supporting high-density automation',
        'Predictable CAPEX control through open-book cost engineering'
      ],
      related: ['veridian-tower', 'titan-logistics']
    },
    'infrastructure-development': {
      code: 'DISCIPLINE 06 // MEGA-INFRASTRUCTURE',
      title: 'Public & Heavy Civil Infrastructure',
      subtitle: 'Cable-stayed bridges, underground metro concourses, hydro-engineering spillways, and civic utilities powering national economic corridors.',
      heroImg: 'assets/images/proj-bridge.webp',
      metrics: [
        { val: '$18.4B', label: 'Public Assets Delivered' },
        { val: '100 Yr', label: 'Design Service Horizon' },
        { val: 'ISO 19650', label: 'Digital Twin Handover' }
      ],
      capabilities: [
        'Balanced-cantilever segmental bridge construction and heavy marine cofferdams',
        'TBM metro tunneling, station box excavation, and acoustic rail plinth installation',
        'Roller-compacted concrete (RCC) dams, water treatment plants, and flood-defense levees',
        'Public-Private Partnership (PPP / EPC) lifecycle engineering and asset telemetry'
      ],
      benefits: [
        'Embedded fiber-optic strain sensors enabling predictive structural maintenance',
        'Full environmental compliance and biodiversity corridor preservation',
        'Decades of durability across extreme wind, flood, and seismic zones'
      ],
      related: ['meridian-bridge', 'solaris-terminal']
    }
  };

  const PROJECTS_DATA = {
    'meridian-bridge': {
      title: 'Apex Meridian Cable-Stayed Bridge',
      category: 'bridge',
      categoryLabel: 'Bridge & Transit',
      location: 'Bayfront Estuary Corridor, Metro North',
      status: 'Completed — Q3 2025',
      value: '$640 Million',
      duration: '42 Months',
      client: 'Regional Transportation Authority',
      leadImg: 'assets/images/proj-bridge.webp',
      gallery: [
        { src: 'assets/images/proj-bridge.webp', caption: 'Twin diamond concrete pylons and tensioned stay cables at golden hour' },
        { src: 'assets/images/hero-home2.webp', caption: 'Full 1.8km estuary span illuminated during commissioning load test' },
        { src: 'assets/images/proj-highway.webp', caption: 'Integrated northern approach interchange connecting 8 express lanes' }
      ],
      summary: 'Spanning 1,840 meters across a tidal shipping channel, the Apex Meridian Bridge combines twin 172-meter sculpted concrete diamond pylons with a composite aerodynamic steel-box deck carrying six express lanes and dual light-rail tracks.',
      specs: [
        ['Main Cable-Stayed Span', '680 meters (2,231 ft)'],
        ['Pylon Height Above Datum', '172.5 meters'],
        ['Structural Steel Tonnage', '34,800 Metric Tons'],
        ['Marine Pile Depth', '78 meters into bedrock'],
        ['Wind Resistance Rating', '245 km/h flutter-tested'],
        ['Design Service Life', '120 Years (BS/AASHTO)']
      ],
      technologies: [
        'High-ductility epoxy-coated parallel strand stay cables with active damping',
        'Real-time structural health monitoring via 420 embedded fiber-optic Bragg sensors',
        'Marine-grade silica-fume self-consolidating concrete (C70/85) resistant to chloride ingress',
        'Balanced-cantilever twin derrick erection eliminating shipping channel closures'
      ],
      milestones: [
        { phase: 'Marine Cofferdams & Bedrock Piling', date: 'Completed Mar 2023', pct: 100 },
        { phase: 'Diamond Pylon Slip-Form Concrete', date: 'Completed Jan 2024', pct: 100 },
        { phase: 'Steel Box Deck & Cable Tensioning', date: 'Completed Feb 2025', pct: 100 },
        { phase: 'Load Verification & Smart Lighting Handover', date: 'Completed Sep 2025', pct: 100 }
      ]
    },
    'veridian-tower': {
      title: 'Veridian Sovereign Commercial Tower',
      category: 'commercial',
      categoryLabel: 'Commercial',
      location: 'Financial District, Block 14',
      status: 'Active — 88% Complete',
      value: '$485 Million',
      duration: '36 Months',
      client: 'Veridian Global Holdings',
      leadImg: 'assets/images/proj-commercial.webp',
      gallery: [
        { src: 'assets/images/proj-commercial.webp', caption: 'Completed 45-story dark-steel and low-iron glass curtain-wall elevation' },
        { src: 'assets/images/hero-home1.webp', caption: 'Twin luffing tower cranes during upper penthouse truss topping-out' },
        { src: 'assets/images/proj-detail-atrium.webp', caption: 'Six-story soaring ground civic atrium and exposed structural diagrid' }
      ],
      summary: 'A 45-story LEED Platinum corporate tower engineered with a reinforced high-strength concrete core, peripheral composite steel columns, and a triple-glazed unitized curtain wall that reduces solar heat gain by 44%.',
      specs: [
        ['Gross Floor Area', '118,000 m² (1.27M sq ft)'],
        ['Architectural Height', '214 meters (45 Stories + 5 Basements)'],
        ['Core Concrete Grade', '85 MPa Ultra-High Strength'],
        ['Curtain Wall Units', '6,420 Prefabricated Panels'],
        ['Sustainability Rating', 'LEED Platinum & WELL Gold'],
        ['Vertical Cycle Speed', '4.2 Days per Typical Floor']
      ],
      technologies: [
        '4D BIM clash simulation and crane-hook scheduling across tight urban site footprint',
        'Tuned liquid mass damper integrated beneath the crown mechanical floor',
        'Regenerative twin-deck elevator banks recovering 32% braking energy',
        'Automated perimeter hydraulic climbing protection screens'
      ],
      milestones: [
        { phase: 'Diaphragm Wall & 5-Level Basement', date: 'Completed Jun 2024', pct: 100 },
        { phase: 'Superstructure Core & Composite Frame', date: 'Completed Aug 2025', pct: 100 },
        { phase: 'Unitized Curtain Wall & Atrium Steel', date: 'Completed Oct 2026', pct: 95 },
        { phase: 'MEP Commissioning & Tenant Fit-Out', date: 'Target Q1 2027', pct: 72 }
      ]
    },
    'aurum-terraces': {
      title: 'Aurum Terraces Sky Residences',
      category: 'residential',
      categoryLabel: 'Residential',
      location: 'Riverpark Waterfront Precinct',
      status: 'Completed — Q1 2026',
      value: '$310 Million',
      duration: '30 Months',
      client: 'Aurum Urban Living Group',
      leadImg: 'assets/images/proj-residential.webp',
      gallery: [
        { src: 'assets/images/proj-residential.webp', caption: 'Terraced architectural concrete slabs with timber soffits and sky gardens' },
        { src: 'assets/images/proj-detail-atrium.webp', caption: 'Double-height resident gallery and sculptural structural shear walls' },
        { src: 'assets/images/hero-projects.webp', caption: 'Landscaped public waterfront plaza connecting podium retail' }
      ],
      summary: 'Comprising 380 luxury residences across stepped 28-story sculptural volumes, Aurum Terraces integrates cantilevered planted loggias, post-tensioned transfer decks, and district geothermal climate loops.',
      specs: [
        ['Residential Units', '380 Bespoke Residences'],
        ['Total Built-Up Area', '74,500 m²'],
        ['Cantilever Overhang', 'Up to 6.4 meters post-tensioned'],
        ['Acoustic Floor Isolation', 'IIC 64 Floating Slab System'],
        ['Energy Performance', '41% Below ASHRAE Baseline'],
        ['Green Roof Coverage', '9,200 m² Native Sky Gardens']
      ],
      technologies: [
        'Board-formed warm architectural concrete blended with 35% ground granulated blast-furnace slag',
        'Prefabricated bathroom and MEP riser pods accelerating interior finish quality',
        'Thermally broken structural balcony connectors preventing thermal bridging',
        'Sub-surface rainwater harvesting cisterns irrigating all terraced levels'
      ],
      milestones: [
        { phase: 'Piling & Waterfront Retaining Wall', date: 'Completed Apr 2024', pct: 100 },
        { phase: 'Post-Tensioned Transfer Podium', date: 'Completed Dec 2024', pct: 100 },
        { phase: 'Stepped Towers & Timber Soffits', date: 'Completed Sep 2025', pct: 100 },
        { phase: 'Landscape Sky Gardens & Handover', date: 'Completed Feb 2026', pct: 100 }
      ]
    },
    'northgate-interchange': {
      title: 'Northgate Multi-Level Expressway Interchange',
      category: 'road',
      categoryLabel: 'Road & Highway',
      location: 'Interstate Corridor Junction M4/M9',
      status: 'Completed — Q4 2025',
      value: '$415 Million',
      duration: '34 Months',
      client: 'National Highway Directorate',
      leadImg: 'assets/images/proj-highway.webp',
      gallery: [
        { src: 'assets/images/proj-highway.webp', caption: 'Four-level braided ramp geometry eliminating cross-traffic bottlenecks' },
        { src: 'assets/images/equip-paver.webp', caption: 'Precision 3D-guided Stone Matrix Asphalt wearing course placement' },
        { src: 'assets/images/hero-industries.webp', caption: 'Regional arterial link integration at sunrise' }
      ],
      summary: 'A four-tier braided highway interchange replacing a congested cloverleaf with 14 post-tensioned precast segmental ramp bridges serving 185,000 daily vehicles without interrupting live arterial traffic.',
      specs: [
        ['Total Ramp & Lane Length', '48 Lane-Kilometers'],
        ['Elevated Flyover Bridges', '14 Segmental Concrete Spans'],
        ['Daily Traffic Capacity', '185,000 Vehicles / Day'],
        ['Asphalt Wearing Course', 'Polymer-Modified SMA-14'],
        ['Earthworks Moved', '1.4 Million Cubic Meters'],
        ['Congestion Reduction', '62% Peak Travel Time Saved']
      ],
      technologies: [
        'Precast match-cast segmental box girders launched overhead via launching gantry',
        'Millimeter-GPS automated motor graders and vibratory asphalt compactors',
        'Embedded inductive power & fiber-optic smart-highway telemetry ducts',
        'Recycled crushed concrete aggregate (RCA) stabilized structural sub-base'
      ],
      milestones: [
        { phase: 'Utility Relocation & Detour Bypass', date: 'Completed Aug 2023', pct: 100 },
        { phase: 'Bridge Piers & Abutment Foundations', date: 'Completed Jul 2024', pct: 100 },
        { phase: 'Overhead Segmental Flyover Launching', date: 'Completed Jun 2025', pct: 100 },
        { phase: 'SMA Paving & Intelligent Signage', date: 'Completed Nov 2025', pct: 100 }
      ]
    },
    'titan-logistics': {
      title: 'Titan Clean-Tech Industrial & Logistics Hub',
      category: 'industrial',
      categoryLabel: 'Industrial',
      location: 'Portside Free-Trade Innovation Zone',
      status: 'Active — 92% Complete',
      value: '$265 Million',
      duration: '22 Months',
      client: 'Titan Automated Supply Chain Corp',
      leadImg: 'assets/images/proj-industrial.webp',
      gallery: [
        { src: 'assets/images/proj-industrial.webp', caption: 'Long-span dark steel industrial bays with 14MW rooftop solar canopy' },
        { src: 'assets/images/equip-dozer.webp', caption: 'Heavy engineered site grading across 42-hectare port embankment' },
        { src: 'assets/images/equip-loader.webp', caption: 'Aggregate base staging for super-flat robotic warehouse floor slabs' }
      ],
      summary: 'A 160,000 m² automated manufacturing and logistics campus built over reclaimed port soil with 38-meter clear-span Warren trusses, super-flat laser-screeded floors, and a 14MW microgrid rooftop solar array.',
      specs: [
        ['Facility Footprint', '160,000 m² Under Roof'],
        ['Clear Internal Height', '18.5 meters'],
        ['Floor Flatness Tolerance', 'FF 85 / FL 65 (Robotic AGV)'],
        ['On-Site Solar Generation', '14.2 MWp Rooftop Array'],
        ['Dock Loading Bays', '142 Automated Dock Levelers'],
        ['Ground Improvement', '18,500 Rigid Inclusion Columns']
      ],
      technologies: [
        'Steel-fiber reinforced jointless concrete slabs eliminating saw-cut curl',
        'Rapid erection pre-engineered structural steel lattice trusses',
        'Battery energy storage microgrid with EV heavy-truck megawatt chargers',
        '3D laser scanning QA verifying slab tolerance within 1.5mm'
      ],
      milestones: [
        { phase: 'Rigid Inclusion Ground Stabilization', date: 'Completed Feb 2025', pct: 100 },
        { phase: 'Long-Span Structural Steel Erection', date: 'Completed Oct 2025', pct: 100 },
        { phase: 'Super-Flat Slabs & Cladding Envelope', date: 'Completed Jun 2026', pct: 100 },
        { phase: '14MW Solar Microgrid & Automation Tie-In', date: 'Target Q1 2027', pct: 80 }
      ]
    },
    'solaris-terminal': {
      title: 'Solaris Intermodal Metro & Rail Terminal',
      category: 'infrastructure',
      categoryLabel: 'Public Infrastructure',
      location: 'Central Civic Transport Precinct',
      status: 'Active — 74% Complete',
      value: '$790 Million',
      duration: '48 Months',
      client: 'Metropolitan Transit Commission',
      leadImg: 'assets/images/proj-metro.webp',
      gallery: [
        { src: 'assets/images/proj-metro.webp', caption: 'Vaulted diagrid steel-and-glass terminal hall above rapid rail platforms' },
        { src: 'assets/images/proj-detail-atrium.webp', caption: 'Structural transfer concourse spanning four subterranean rail tracks' },
        { src: 'assets/images/hero-services.webp', caption: 'Deep top-down station box excavation and strut bracing phase' }
      ],
      summary: 'An intermodal rail hub uniting three underground metro lines with regional high-speed rail beneath a single daylight-flooded vaulted steel-grid canopy capable of serving 290,000 commuters daily.',
      specs: [
        ['Station Box Depth', '34 meters Below Street Level'],
        ['Vaulted Roof Span', '84 meters Column-Free'],
        ['Daily Passenger Throughput', '290,000 Commuters'],
        ['Underground Track Levels', '3 Stacked Subterranean Tiers'],
        ['Diaphragm Perimeter Wall', '1.2m Thick Reinforced Concrete'],
        ['Smoke Control Capacity', 'NFPA 130 Life-Safety Compliant']
      ],
      technologies: [
        'Top-down station excavation minimizing urban street disruption above active utilities',
        'Acoustic floating slab rail tracks isolating ground-borne vibration below 35 dBA',
        'Parametric ETFE and triple-glazed skylight louvers optimizing natural ventilation',
        'Digital twin integrated directly with municipal transit asset management'
      ],
      milestones: [
        { phase: 'Diaphragm Walls & Top-Down Concourse', date: 'Completed May 2024', pct: 100 },
        { phase: 'Subterranean Platform Box Mining', date: 'Completed Jul 2025', pct: 100 },
        { phase: 'Vaulted Steel Canopy & Glazing', date: 'In Progress — 82%', pct: 82 },
        { phase: 'Rail Systems, Escalators & Signaling', date: 'In Progress — 45%', pct: 45 }
      ]
    },
    'vanguard-viaduct': {
      title: 'Vanguard High-Speed Rail & Port Viaduct',
      category: 'bridge',
      categoryLabel: 'Bridge & Transit',
      location: 'Pacific Intermodal Rail Corridor',
      status: 'Completed — Q2 2026',
      value: '$540 Million',
      duration: '38 Months',
      client: 'Pacific Freight & Rail Authority',
      leadImg: 'assets/images/hero-industries.webp',
      gallery: [
        { src: 'assets/images/hero-industries.webp', caption: 'Elevated dual-track rail viaduct sweeping across regional expressway interchanges' },
        { src: 'assets/images/proj-highway.webp', caption: 'Grade-separated freight lanes beneath continuous post-tensioned girders' },
        { src: 'assets/images/proj-bridge.webp', caption: 'High-strength acoustic viaduct barriers along urban riverbanks' }
      ],
      summary: 'A 14.6-kilometer elevated twin-track rail viaduct bypassing congested surface freight bottlenecks on 186 cast-in-drilled-hole seismic concrete piers.',
      specs: [
        ['Elevated Corridor Length', '14.6 Kilometers Twin Track'],
        ['Drilled Foundation Piers', '186 Seismic Concrete Columns'],
        ['Clear Span Over Rail', '110 meters Steel-Box Arch'],
        ['Freight Speed Design', '160 km/h Dynamic Load Rated'],
        ['Design Service Life', '120 Years (AREMA Class 1)'],
        ['Freight Throughput', '+240% Regional Cargo Volume']
      ],
      technologies: [
        'Precast U-girder launching gantries working strictly during 6-hour nocturnal rail windows',
        'Direct-fixation continuous welded rail with elastomeric noise isolation mats',
        'GPS 3D structural deck camber laser tracking during concrete pours',
        'High-durability blended slag concrete protecting coastal pier reinforcement'
      ],
      milestones: [
        { phase: 'Deep Seismic Drilled Shafts', date: 'Completed Jun 2024', pct: 100 },
        { phase: 'Precast Pier Caps & U-Girders', date: 'Completed Apr 2025', pct: 100 },
        { phase: 'Welded Rail Track & OCS Power', date: 'Completed Jan 2026', pct: 100 },
        { phase: 'Dynamic Load Testing & Handover', date: 'Completed May 2026', pct: 100 }
      ]
    }
  };

  /* ========================================================================
     2. Home 2 — Hero Spotlight Switcher & Methodology Tabs
     ======================================================================== */
  function initHome2() {
    const visualWrap = document.querySelector('.hero-v2__visual');
    const spotlightImg = document.getElementById('h2-spotlight-img');
    const spotlightTitle = document.getElementById('h2-spotlight-title');
    const spotlightMeta = document.getElementById('h2-spotlight-meta');
    const spotlightLink = document.getElementById('h2-spotlight-link');
    const hudCode = document.getElementById('h2-hud-code');
    const hudVal = document.getElementById('h2-hud-val');
    const specSlots = [
      { v: document.getElementById('h2-s1-val'), l: document.getElementById('h2-s1-lbl') },
      { v: document.getElementById('h2-s2-val'), l: document.getElementById('h2-s2-lbl') },
      { v: document.getElementById('h2-s3-val'), l: document.getElementById('h2-s3-lbl') }
    ];
    const spotTabs = Array.from(document.querySelectorAll('[data-spotlight-btn]'));

    if (spotlightImg && spotTabs.length) {
      const items = {
        bridge: {
          img: 'assets/images/hero-home2.webp',
          title: 'Apex Meridian Cable-Stayed Bridge',
          meta: 'Infrastructure // 680m Main Span • $640M Value',
          href: 'project-details.html?id=meridian-bridge',
          hudCode: 'SECTOR 01 // ESTUARY BRIDGE',
          hudVal: 'EL +172.5M PYLON • C85 MIX',
          specs: [
            { v: '680m', l: 'Main Clear Span' },
            { v: '34,800 MT', l: 'Structural Steel' },
            { v: '100%', l: 'Completed Q3 2025' }
          ]
        },
        commercial: {
          img: 'assets/images/proj-commercial.webp',
          title: 'Veridian Sovereign Commercial Tower',
          meta: 'Commercial // 45 Stories • LEED Platinum',
          href: 'project-details.html?id=veridian-tower',
          hudCode: 'SECTOR 02 // SUPERTALL TOWER',
          hudVal: 'EL +214.0M CORE • LOD 400',
          specs: [
            { v: '214m', l: 'Tower Height' },
            { v: '6,420', l: 'Curtain Modules' },
            { v: '88%', l: 'Active Milestone' }
          ]
        },
        transit: {
          img: 'assets/images/proj-metro.webp',
          title: 'Solaris Intermodal Metro Terminal',
          meta: 'Public Transit // 290k Daily Passengers',
          href: 'project-details.html?id=solaris-terminal',
          hudCode: 'SECTOR 03 // RAIL INTERCHANGE',
          hudVal: '92M VAULT TRUSS • TIER IV',
          specs: [
            { v: '290k/d', l: 'Passenger Flow' },
            { v: '4 Lines', l: 'Subsurface Rail' },
            { v: '100%', l: 'Completed Q4 2025' }
          ]
        }
      };

      const keys = Object.keys(items);
      let activeIdx = 0;
      let cycleTimer = null;

      function switchSpotlight(key, animateFade = true) {
        const item = items[key];
        if (!item) return;
        activeIdx = Math.max(0, keys.indexOf(key));

        spotTabs.forEach((b) => {
          const isMatch = b.dataset.spotlightBtn === key;
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', String(isMatch));
          if (isMatch) {
            void b.offsetWidth;
            b.classList.add('is-active');
          }
        });

        const applyData = () => {
          spotlightImg.src = item.img;
          spotlightImg.alt = item.title;
          if (spotlightTitle) spotlightTitle.textContent = item.title;
          if (spotlightMeta) spotlightMeta.textContent = item.meta;
          if (spotlightLink) spotlightLink.setAttribute('href', item.href);
          if (hudCode) hudCode.textContent = item.hudCode;
          if (hudVal) hudVal.textContent = item.hudVal;
          item.specs.forEach((sp, i) => {
            if (specSlots[i]?.v) specSlots[i].v.textContent = sp.v;
            if (specSlots[i]?.l) specSlots[i].l.textContent = sp.l;
          });
          spotlightImg.style.opacity = '1';
        };

        if (animateFade) {
          spotlightImg.style.opacity = '0.35';
          setTimeout(applyData, 160);
        } else {
          applyData();
        }
      }

      spotTabs.forEach((btn) => {
        btn.addEventListener('click', () => {
          switchSpotlight(btn.dataset.spotlightBtn, true);
          stopCycle();
          startCycle();
        });
      });

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function startCycle() {
        if (prefersReduced || cycleTimer) return;
        cycleTimer = setInterval(() => {
          const nextKey = keys[(activeIdx + 1) % keys.length];
          switchSpotlight(nextKey, true);
        }, 6500);
      }

      function stopCycle() {
        if (cycleTimer) {
          clearInterval(cycleTimer);
          cycleTimer = null;
        }
      }

      if (visualWrap) {
        visualWrap.addEventListener('mouseenter', stopCycle);
        visualWrap.addEventListener('mouseleave', startCycle);
        visualWrap.addEventListener('focusin', stopCycle);
        visualWrap.addEventListener('focusout', startCycle);
      }

      switchSpotlight('bridge', false);
      startCycle();
    }

    // Methodology Tabs
    const methodBtns = document.querySelectorAll('[data-method-tab]');
    const methodPanels = document.querySelectorAll('[data-method-panel]');
    if (methodBtns.length && methodPanels.length) {
      methodBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.methodTab;
          methodBtns.forEach((b) => {
            b.classList.remove('is-active');
            b.setAttribute('aria-selected', 'false');
          });
          methodPanels.forEach((p) => p.classList.remove('is-active'));
          btn.classList.add('is-active');
          btn.setAttribute('aria-selected', 'true');
          const panel = document.querySelector(`[data-method-panel="${target}"]`);
          if (panel) panel.classList.add('is-active');
        });
      });
    }

    // Home 2 Sticky Flagship Story Index
    const chapterNavBtns = Array.from(document.querySelectorAll('[data-h2-chapter-nav]'));
    const chapterCards = Array.from(document.querySelectorAll('[data-h2-chapter]'));
    if (chapterNavBtns.length && chapterCards.length) {
      const chIdxEl = document.getElementById('h2-story-active-code');
      const setActiveChapter = (key) => {
        chapterNavBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.h2ChapterNav === key));
        if (chIdxEl) chIdxEl.textContent = `ACTIVE CHAPTER // 0${chapterCards.findIndex((c) => c.dataset.h2Chapter === key) + 1} OF 0${chapterCards.length}`;
      };

      chapterNavBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = chapterCards.find((c) => c.dataset.h2Chapter === btn.dataset.h2ChapterNav);
          setActiveChapter(btn.dataset.h2ChapterNav);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });

      if ('IntersectionObserver' in window) {
        const chObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) setActiveChapter(entry.target.dataset.h2Chapter);
            });
          },
          { rootMargin: '-30% 0px -45% 0px' }
        );
        chapterCards.forEach((c) => chObs.observe(c));
      }
    }

    // Home 2 Interactive Heavy Fleet & Kinematics Dock
    const fleetDock = document.getElementById('h2-fleet-dock');
    if (fleetDock) {
      const fleetData = {
        crane: {
          img: 'assets/images/equip-crane.webp',
          code: 'UNIT CLASS 01 // VERTICAL CORE HOISTING',
          title: 'Luffing-Jib Self-Climbing Tower Cranes',
          desc: 'Regenerative electric hoist cranes engineered for supertall slip-form cores, delivering 4.2-day floor cycles with anti-collision radar.',
          href: 'service-details.html?service=structural-engineering',
          s1: ['64 Tons', 'Max Peak Hoist'],
          s2: ['85m', 'Jib Reach Envelope'],
          s3: ['46 Units', 'Active Tier-4 Fleet']
        },
        excavator: {
          img: 'assets/images/equip-excavator.webp',
          code: 'UNIT CLASS 02 // GEOTECHNICAL EARTHWORKS',
          title: 'GPS 3D-Guided Deep Foundation Excavators',
          desc: 'Telemetry-linked hydraulic excavators performing secant diaphragm walls, deep cofferdam benching, and automated bedrock grading.',
          href: 'service-details.html?service=civil-construction',
          s1: ['85 Tons', 'Operating Weight'],
          s2: ['±15 mm', '3D Leica Grade'],
          s3: ['112 Units', 'Deployed Globally']
        },
        paver: {
          img: 'assets/images/equip-paver.webp',
          code: 'UNIT CLASS 03 // ARTERIAL MOBILITY',
          title: 'Laser-Screeded Polymer Asphalt Pavers',
          desc: 'Continuous high-density screed pavers laying SMA multi-lane highway corridors and airport taxiways under live phased traffic control.',
          href: 'service-details.html?service=road-development',
          s1: ['±2 mm', '3D Paving Tolerance'],
          s2: ['1,200 t/h', 'Screed Laydown'],
          s3: ['64 Units', 'Highway Divisions']
        },
        concrete: {
          img: 'assets/images/equip-concrete.webp',
          code: 'UNIT CLASS 04 // CONTINUOUS MASS POURS',
          title: '63m Articulated Boom Pumps & Batching Fleet',
          desc: 'High-pressure rotary batchers and long-reach booms delivering low-carbon 85 MPa slag concrete into supertall cores and spillways.',
          href: 'service-details.html?service=commercial-construction',
          s1: ['180 m³/hr', 'Continuous Output'],
          s2: ['85 MPa', 'Silica-Fume Rating'],
          s3: ['94 Units', 'Pump & Mixer Fleet']
        },
        dozer: {
          img: 'assets/images/equip-dozer.webp',
          code: 'UNIT CLASS 05 // BULK CORRIDOR SHAPING',
          title: 'Tier-4 Heavy Bulk Earthmoving Dozers',
          desc: 'Autonomous-ready blade grading tractors built for rail embankment compaction, solar park terracing, and flood levee stabilization.',
          href: 'service-details.html?service=infrastructure-development',
          s1: ['450 kW', 'Low-Emission Torque'],
          s2: ['LiDAR', 'Cut-Fill Telemetry'],
          s3: ['104 Units', 'Ready Mobilization']
        }
      };

      const btns = Array.from(fleetDock.querySelectorAll('[data-h2-fleet-btn]'));
      const thumbs = Array.from(fleetDock.querySelectorAll('[data-h2-fleet-thumb]'));
      const imgEl = fleetDock.querySelector('#h2-fleet-img');
      const codeEl = fleetDock.querySelector('#h2-fleet-code');
      const titleEl = fleetDock.querySelector('#h2-fleet-title');
      const descEl = fleetDock.querySelector('#h2-fleet-desc');
      const linkEl = fleetDock.querySelector('#h2-fleet-link');
      const sEls = [
        [fleetDock.querySelector('#h2-f1-v'), fleetDock.querySelector('#h2-f1-l')],
        [fleetDock.querySelector('#h2-f2-v'), fleetDock.querySelector('#h2-f2-l')],
        [fleetDock.querySelector('#h2-f3-v'), fleetDock.querySelector('#h2-f3-l')]
      ];
      const fleetKeys = Object.keys(fleetData);
      let currentFleetIdx = 0;

      const selectFleet = (key, fade = true) => {
        const d = fleetData[key];
        if (!d) return;
        currentFleetIdx = Math.max(0, fleetKeys.indexOf(key));
        btns.forEach((b) => {
          const hit = b.dataset.h2FleetBtn === key;
          b.classList.toggle('is-active', hit);
          b.setAttribute('aria-pressed', String(hit));
        });
        thumbs.forEach((t) => t.classList.toggle('is-active', t.dataset.h2FleetThumb === key));

        const swap = () => {
          if (imgEl) { imgEl.src = d.img; imgEl.alt = d.title; imgEl.style.opacity = '1'; }
          if (codeEl) codeEl.textContent = d.code;
          if (titleEl) titleEl.textContent = d.title;
          if (descEl) descEl.textContent = d.desc;
          if (linkEl) linkEl.href = d.href;
          [d.s1, d.s2, d.s3].forEach((pair, idx) => {
            if (sEls[idx]?.[0]) sEls[idx][0].textContent = pair[0];
            if (sEls[idx]?.[1]) sEls[idx][1].textContent = pair[1];
          });
        };

        if (fade && imgEl) {
          imgEl.style.opacity = '0.35';
          setTimeout(swap, 140);
        } else {
          swap();
        }
      };

      btns.forEach((b) => b.addEventListener('click', () => selectFleet(b.dataset.h2FleetBtn, true)));
      thumbs.forEach((t) => t.addEventListener('click', () => selectFleet(t.dataset.h2FleetThumb, true)));

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let fleetTimer = prefersReduced ? null : setInterval(() => {
        selectFleet(fleetKeys[(currentFleetIdx + 1) % fleetKeys.length], true);
      }, 6800);

      fleetDock.addEventListener('mouseenter', () => { if (fleetTimer) { clearInterval(fleetTimer); fleetTimer = null; } });
      fleetDock.addEventListener('mouseleave', () => {
        if (!prefersReduced && !fleetTimer) {
          fleetTimer = setInterval(() => { selectFleet(fleetKeys[(currentFleetIdx + 1) % fleetKeys.length], true); }, 6800);
        }
      });

      selectFleet('crane', false);
    }
  }

  /* ========================================================================
     3. Projects Portfolio Filter & Search
     ======================================================================== */
  function initProjectsFilter() {
    const grid = document.getElementById('projects-grid');
    const filterBtns = document.querySelectorAll('[data-project-filter]');
    const countEl = document.getElementById('projects-count');
    const searchInput = document.getElementById('projects-search');
    if (!grid || !filterBtns.length) return;

    const cards = Array.from(grid.querySelectorAll('[data-category]'));
    let activeCat = new URLSearchParams(window.location.search).get('category') || 'all';
    let query = '';

    function applyFilter() {
      let visible = 0;
      cards.forEach((card) => {
        const cat = card.dataset.category;
        const text = card.textContent.toLowerCase();
        const catMatch = activeCat === 'all' || cat === activeCat;
        const qMatch = !query || text.includes(query);
        const show = catMatch && qMatch;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });

      filterBtns.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.projectFilter === activeCat);
      });

      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${cards.length} Developments`;
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.projectFilter;
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        query = e.target.value.trim().toLowerCase();
        applyFilter();
      });
    }

    applyFilter();
  }

  /* ========================================================================
     4. Dynamic Service Details & Project Details Hydration
     ======================================================================== */
  function initServiceDetails() {
    const container = document.getElementById('service-detail-root');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const key = params.get('service') || 'structural-engineering';
    const data = SERVICES_DATA[key] || SERVICES_DATA['structural-engineering'];

    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setEl('sd-code', data.code);
    setEl('sd-title', data.title);
    setEl('sd-breadcrumb', data.title);
    setEl('sd-subtitle', data.subtitle);

    const img = document.getElementById('sd-hero-img');
    if (img) {
      img.src = data.heroImg;
      img.alt = data.title;
    }

    const metricsWrap = document.getElementById('sd-metrics');
    if (metricsWrap) {
      metricsWrap.innerHTML = data.metrics.map((m) => `
        <div class="stat-box">
          <div class="stat-box__num">${m.val}</div>
          <div class="stat-box__label">${m.label}</div>
        </div>
      `).join('');
    }

    const capList = document.getElementById('sd-capabilities');
    if (capList) {
      capList.innerHTML = data.capabilities.map((c) => `
        <li><span class="spec-list__icon">&#10003;</span><span>${c}</span></li>
      `).join('');
    }

    const benList = document.getElementById('sd-benefits');
    if (benList) {
      benList.innerHTML = data.benefits.map((b) => `
        <li><span class="spec-list__icon">&#9670;</span><span>${b}</span></li>
      `).join('');
    }

    document.querySelectorAll('[data-service-link]').forEach((lnk) => {
      lnk.classList.toggle('is-active', lnk.dataset.serviceLink === key);
    });
  }

  function initProjectDetails() {
    const container = document.getElementById('project-detail-root');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'meridian-bridge';
    const proj = PROJECTS_DATA[id] || PROJECTS_DATA['meridian-bridge'];

    const setText = (idName, txt) => {
      const el = document.getElementById(idName);
      if (el) el.textContent = txt;
    };

    setText('pd-title', proj.title);
    setText('pd-breadcrumb', proj.title);
    setText('pd-category', proj.categoryLabel);
    setText('pd-location', proj.location);
    setText('pd-status', proj.status);
    setText('pd-value', proj.value);
    setText('pd-duration', proj.duration);
    setText('pd-client', proj.client);
    setText('pd-summary', proj.summary);

    const leadImg = document.getElementById('pd-lead-img');
    if (leadImg) {
      leadImg.src = proj.leadImg;
      leadImg.alt = proj.title;
    }

    const specsBody = document.getElementById('pd-specs-body');
    if (specsBody) {
      specsBody.innerHTML = proj.specs.map(([k, v]) => `
        <tr><th>${k}</th><td>${v}</td></tr>
      `).join('');
    }

    const techList = document.getElementById('pd-tech-list');
    if (techList) {
      techList.innerHTML = proj.technologies.map((t) => `
        <li><span class="spec-list__icon">&#9632;</span><span>${t}</span></li>
      `).join('');
    }

    const milestonesWrap = document.getElementById('pd-milestones');
    if (milestonesWrap) {
      milestonesWrap.innerHTML = proj.milestones.map((m) => `
        <div class="progress-row">
          <div class="progress-row__head">
            <span>${m.phase} <small style="color:var(--text-muted);font-weight:400;">(${m.date})</small></span>
            <span style="color:var(--brand-amber);">${m.pct}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-bar__fill" style="width:${m.pct}%"></div>
          </div>
        </div>
      `).join('');
    }

    const galleryWrap = document.getElementById('pd-gallery');
    if (galleryWrap) {
      galleryWrap.innerHTML = proj.gallery.map((g, idx) => `
        <button type="button" class="gallery-item" data-lightbox-src="${g.src}" data-lightbox-caption="${g.caption}" aria-label="View project image ${idx + 1}">
          <img src="${g.src}" alt="${g.caption}" loading="lazy">
        </button>
      `).join('');
    }

    document.querySelectorAll('[data-project-switch]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.projectSwitch === id);
    });
  }

  /* ========================================================================
     5. Lightbox Gallery & Equipment Spec Modal
     ======================================================================== */
  function initLightboxAndModals() {
    const modal = document.getElementById('global-modal');
    if (!modal) return;
    const modalTitle = modal.querySelector('#modal-title');
    const modalBody = modal.querySelector('#modal-body');
    const closeBtn = modal.querySelector('#modal-close');

    function openModal(title, html) {
      if (modalTitle) modalTitle.textContent = title;
      if (modalBody) modalBody.innerHTML = html;
      modal.classList.add('is-open');
      document.body.classList.add('modal-open');
    }

    function closeModal() {
      modal.classList.remove('is-open');
      document.body.classList.remove('modal-open');
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });

    // Delegate lightbox clicks
    document.addEventListener('click', (e) => {
      const lbItem = e.target.closest('[data-lightbox-src]');
      if (lbItem) {
        const src = lbItem.dataset.lightboxSrc;
        const caption = lbItem.dataset.lightboxCaption || 'Architectural Site View';
        openModal('Project Photographic Plate', `
          <figure style="display:flex;flex-direction:column;gap:1rem;">
            <img src="${src}" alt="${caption}" style="width:100%;max-height:68vh;object-fit:contain;background:#171B1F;">
            <figcaption style="color:var(--text-muted);font-size:0.95rem;">${caption}</figcaption>
          </figure>
        `);
        return;
      }

      const specBtn = e.target.closest('[data-equip-spec]');
      if (specBtn) {
        const name = specBtn.dataset.equipName;
        const model = specBtn.dataset.equipModel;
        const power = specBtn.dataset.equipPower;
        const capacity = specBtn.dataset.equipCapacity;
        const reach = specBtn.dataset.equipReach;
        const telematics = specBtn.dataset.equipTelematics;
        const img = specBtn.dataset.equipImg;

        openModal(`${name} — Technical Specification`, `
          <div class="grid grid-2" style="align-items:center;">
            <img src="${img}" alt="${name}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border:1px solid var(--border-subtle);">
            <div>
              <span class="tag tag--amber" style="margin-bottom:0.75rem;">${model}</span>
              <table class="data-table" style="min-width:0;margin-top:0.5rem;">
                <tr><th>Rated Output</th><td>${power}</td></tr>
                <tr><th>Operating Capacity</th><td>${capacity}</td></tr>
                <tr><th>Working Reach</th><td>${reach}</td></tr>
                <tr><th>Telematics Suite</th><td>${telematics}</td></tr>
              </table>
              <a href="request-quote.html" class="btn btn--primary btn--sm" style="margin-top:1.25rem;">Request Fleet Allocation</a>
            </div>
          </div>
        `);
      }
    });
  }

  /* ========================================================================
     6. Equipment & Blog Filters
     ======================================================================== */
  function initEquipmentFilter() {
    const grid = document.getElementById('equipment-grid');
    const btns = document.querySelectorAll('[data-equip-filter]');
    if (!grid || !btns.length) return;

    const cards = Array.from(grid.querySelectorAll('[data-equip-cat]'));
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.equipFilter;
        btns.forEach((b) => b.classList.toggle('is-active', b === btn));
        cards.forEach((c) => {
          c.style.display = cat === 'all' || c.dataset.equipCat === cat ? '' : 'none';
        });
      });
    });
  }

  function initBlogFilter() {
    const grid = document.getElementById('blog-grid');
    const btns = document.querySelectorAll('[data-blog-filter]');
    const search = document.getElementById('blog-search');
    const countEl = document.getElementById('blog-count');

    if (grid && btns.length) {
      const cards = Array.from(grid.querySelectorAll('[data-blog-cat]'));
      let activeCat = 'all';
      let q = '';

      function update() {
        let shown = 0;
        cards.forEach((c) => {
          const catOk = activeCat === 'all' || c.dataset.blogCat === activeCat;
          const textOk = !q || c.textContent.toLowerCase().includes(q);
          const visible = catOk && textOk;
          c.style.display = visible ? '' : 'none';
          if (visible) {
            shown += 1;
            c.classList.remove('is-filtered-in');
            void c.offsetWidth;
            c.classList.add('is-filtered-in');
          }
        });
        if (countEl) {
          countEl.textContent = `Showing ${shown} of ${cards.length} Dispatches`;
        }
      }

      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.blogFilter;
          btns.forEach((b) => {
            const hit = b === btn;
            b.classList.toggle('is-active', hit);
            b.setAttribute('aria-pressed', String(hit));
          });
          update();
        });
      });

      if (search) {
        search.addEventListener('input', (e) => {
          q = e.target.value.trim().toLowerCase();
          update();
        });
      }
    }

    // Whitepaper Vault interactive abstract selector
    const wpVault = document.getElementById('whitepaper-vault');
    if (!wpVault) return;

    const wpCards = Array.from(wpVault.querySelectorAll('[data-wp-idx]'));
    const wpCode = wpVault.querySelector('#wp-dossier-code');
    const wpText = wpVault.querySelector('#wp-dossier-text');
    const wpLink = wpVault.querySelector('#wp-dossier-link');

    const monographs = [
      {
        slug: 'whitepaper-seismic-outrigger',
        code: 'MONOGRAPH 01 // DOI-BS-2026-01 // SEISMIC DYNAMICS',
        text: 'Wind-tunnel validated comparison proving tuned liquid sloshing dampers integrated cleanly into outrigger core storeys reduce peak acceleration drift by 28.4%.'
      },
      {
        slug: 'whitepaper-marine-caisson',
        code: 'MONOGRAPH 02 // DOI-BS-2026-02 // MARINE DURABILITY',
        text: 'Full-scale 35% slag + crystalline silica capillary admixture models extending brackish estuary caisson steel depassivation thresholds beyond 120 years.'
      },
      {
        slug: 'whitepaper-gnss-paving',
        code: 'MONOGRAPH 03 // DOI-BS-2026-03 // AUTOMATED GEOMETRY',
        text: 'Continuous infrared mat thermography and total-station 3D paving screed logs achieving 0.62 m/km International Roughness Index over 48 lane-kilometers.'
      }
    ];

    let wpActive = 0;

    const selectWp = (idx) => {
      const i = Number(idx);
      const item = monographs[i];
      if (!item) return;
      wpActive = i;
      wpCards.forEach((c) => {
        const hit = Number(c.dataset.wpIdx) === i;
        c.classList.toggle('is-active', hit);
        c.setAttribute('aria-pressed', String(hit));
      });
      if (wpCode) wpCode.textContent = item.code;
      if (wpText) wpText.textContent = item.text;
      if (wpLink && item.slug) wpLink.href = `blog-details.html?slug=${item.slug}`;
    };

    wpCards.forEach((c) => c.addEventListener('click', () => selectWp(c.dataset.wpIdx)));

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = prefersReduced ? null : setInterval(() => {
      selectWp((wpActive + 1) % monographs.length);
    }, 6000);

    wpVault.addEventListener('mouseenter', () => {
      if (timer) { clearInterval(timer); timer = null; }
    });
    wpVault.addEventListener('mouseleave', () => {
      if (!prefersReduced && !timer) {
        timer = setInterval(() => selectWp((wpActive + 1) % monographs.length), 6000);
      }
    });

    selectWp(0);
  }

  function initBlogDetails() {
    const bar = document.getElementById('reading-progress');
    const article = document.getElementById('article-content');
    if (bar && article) {
      window.addEventListener('scroll', () => {
        const rect = article.getBoundingClientRect();
        const total = article.offsetHeight - window.innerHeight * 0.4;
        const scrolled = Math.max(0, -rect.top + 120);
        const pct = Math.min(100, Math.max(0, (scrolled / Math.max(1, total)) * 100));
        bar.style.width = `${pct}%`;
      }, { passive: true });
    }

    const copyBtn = document.getElementById('copy-article-link');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href).catch(() => {});
        }
        window.BuildSphereToast('Link Copied', 'Article URL copied to your clipboard.', 'success');
      });
    }

    const proseEl = document.getElementById('bd-prose');
    if (!proseEl) return;

    const posts = {
      'lod400-bim-strain-sensors': {
        cat: 'ENGINEERING INNOVATIONS',
        title: 'How LOD-400 BIM & Embedded Strain Sensors Cut Tower Overruns by 31%',
        authorShort: 'Elena Novak, RIBA (Director of BIM)',
        date: 'November 14, 2026',
        readTime: '7 Minutes',
        img: 'assets/images/blog-bim.webp',
        imgAlt: '3D Structural BIM model coordinating steel reinforcement and utility shafts',
        capLeft: 'FIG 1.1 // ISO 19650 COMMON DATA ENVIRONMENT',
        capRight: 'VERIDIAN TOWER DIGITAL TWIN',
        lead: 'Mega-projects rarely overrun schedules because concrete refuses to cure; they stall because field crews encounter unanticipated collisions between post-tensioning tendons, outrigger gussets, and mechanical risers forty stories in the air.',
        h2a: '1. Moving Beyond Schematic 3D Models to Fabrication Truth',
        p1: 'Traditional architectural CAD stops at Level of Development 300 (design intent). At BuildSphere, our engineering governance mandates LOD-400 modeling prior to structural steel mill orders. Every weld bevel, bolt tolerance, coupler sleeve, and curtain-wall anchor track is resolved in a federated ISO 19650 environment.',
        quote: '“Resolving 1,420 clash intersections digitally saved over 9,000 field rework hours on the Veridian Sovereign Tower alone—compressing our core-to-facade cycle to 4.2 days per level.”',
        h2b: '2. Real-Time Concrete Maturity & Optical Strain Telemetry',
        p2: 'High-rise cores utilizing 85 MPa silica-fume mixes require precision thermal curing gradients. By embedding wireless thermocouple and fiber-optic Bragg grating nodes directly inside rebar cages, structural directors verify early-age compressive strength continuously rather than waiting for 28-day lab cylinder breaks.',
        bullets: [
          ['31% Reduction in Schedule Contingency Buffers:', 'Predictable floor cycle velocity across 45 stories.'],
          ['0.4% Steel Scrap Waste:', 'Direct CNC nesting straight from BIM shop fabrication sheets.'],
          ['Continuous Post-Handover Twin:', 'Facility engineers inherit live structural load history from day one.']
        ],
        h2c: '3. Implications for Civic Bridges & Transit Infrastructure',
        p3: 'The exact same digital twin telemetry powers BuildSphere’s balanced-cantilever bridge launches. During the Apex Meridian Cable-Stayed Bridge installation, 420 optical strain sensors recorded live camber deflections during asymmetric cable passes within 4 millimeters.',
        stats: [
          ['31%', 'Fewer Schedule Delays', 'Veridian Tower benchmark'],
          ['420', 'Optical Strain Sensors', 'Live bridge camber feed'],
          ['0.4%', 'Steel Trim Waste', 'Direct BIM-to-CNC flow']
        ],
        authorImg: 'assets/images/team-chief.webp',
        authorName: 'Elena Novak, RIBA, LEED AP',
        authorRole: 'Director of Design & Digital Twins at BuildSphere Global EPC',
        ctaEyebrow: 'IMPLEMENT DIGITAL TWINS',
        ctaTitle: 'Bring LOD-400 BIM Precision to Your Next Asset',
        ctaDesc: 'Connect with our engineering directors for feasibility reviews and tender proposals.',
        related: ['slag-blended-concrete', 'balanced-cantilever-launching']
      },
      'slag-blended-concrete': {
        cat: 'LOW-CARBON MATERIALS',
        title: 'Slag-Blended 85 MPa Concrete in Marine Caisson Foundations',
        authorShort: 'Dr. Nadia Alverez, PhD (Materials Lab)',
        date: 'October 18, 2026',
        readTime: '6 Minutes',
        img: 'assets/images/blog-rebar.webp',
        imgAlt: 'Structural rebar mat placement in fresh low-carbon concrete',
        capLeft: 'FIG 2.1 // ESTUARY CAISSON MAT POUR',
        capRight: 'ASTM C989 35% SLAG BLEND',
        lead: 'Coastal bridge foundations endure simultaneous high axial thrust, sulfate seawater attack, and thermal mass cracking during deep pile-cap curing—challenges demanding an engineered cementitious matrix rather than standard Portland mixes.',
        h2a: '1. Replacing Portland Clinker With GGBS Pozzolans',
        p1: 'Across BuildSphere’s Bayfront and Estuary pier packages, our batch plants substitute up to 35% ordinary Portland cement with Ground Granulated Blast-Furnace Slag (GGBS) paired with densified silica fume. This lowers peak hydration exotherm by 22°C while refining capillary pore connectivity.',
        quote: '“Field rapid-chloride permeability tests measured below 450 Coulombs at 90 days—extending reinforcing steel depassivation beyond our 120-year marine mandate.”',
        h2b: '2. High-Early Formwork Stripping Without Thermal Cracking',
        p2: 'Using embedded maturity thermocouples linked to central concrete pump manifolds, teams monitor internal-to-surface temperature differentials live so post-tensioned tremie pours achieve 85 MPa characteristic strength smoothly.',
        bullets: [
          ['34% Embodied CO₂ Reduction:', 'Verified Type-III EPD carbon savings per cubic meter poured.'],
          ['450 Coulombs Permeability:', 'Dense pore matrix halting brackish tidal chloride ingress.'],
          ['85 MPa 28-Day Rating:', 'Consistent cylinder test margin across 18 marine piers.']
        ],
        h2c: '3. Cold-Joint Prevention in Deep Tremie Placement',
        p3: 'Twin-circuit 180 m³/hr boom pumps feed self-consolidating slag concrete continuously down submerged tremie pipes, preventing segregation and laitance zones at bedrock contact elevations.',
        stats: [
          ['-34%', 'Embodied CO₂ Cut', 'ASTM C989 Slag Formula'],
          ['85 MPa', 'Compressive Rating', 'Field core validated'],
          ['120 Yrs', 'Marine Durability', 'Estuary pier specification']
        ],
        authorImg: 'assets/images/team-coo.webp',
        authorName: 'Dr. Nadia Alverez, PhD, PE',
        authorRole: 'Director of Geotechnics & Materials Research at BuildSphere Global EPC',
        ctaEyebrow: 'SUSTAINABLE STRUCTURAL MIXES',
        ctaTitle: 'Specify Low-Carbon 85 MPa Concrete for Your Foundations',
        ctaDesc: 'Consult our mix-design laboratory for regional aggregate trials and carbon EPDs.',
        related: ['balanced-cantilever-launching', 'whitepaper-marine-caisson']
      },
      'balanced-cantilever-launching': {
        cat: 'BRIDGE ENGINEERING',
        title: 'Balanced-Cantilever Launching Without Disrupting Shipping Lanes',
        authorShort: 'Marcus Vance, PE, SE (Chief Executive)',
        date: 'September 29, 2026',
        readTime: '8 Minutes',
        img: 'assets/images/blog-modular.webp',
        imgAlt: 'Prefabricated bridge steel box girder erection over active river shipping channel',
        capLeft: 'FIG 2.2 // BALANCED CANTILEVER SPAN',
        capRight: '55M MARITIME AIR DRAFT',
        lead: 'Constructing major metropolitan bridges above active container corridors leaves zero tolerance for falsework shoring towers inside navigation channels or multi-day port closures.',
        h2a: '1. Match-Cast Segment Geometry Under Controlled Yard Curing',
        p1: 'Every 420-ton composite box segment is match-cast indoors in BuildSphere’s automated prefabrication yard directly against its adjacent twin. Epoxy shear keys and multi-strand post-tensioning ducts align within 0.5 millimeters prior to barge transfer.',
        quote: '“Zero shipping lane interruptions across 14 months of cantilever erection proved how precision precasting outperforms cast-in-place marine falsework.”',
        h2b: '2. Asymmetric Load Balancing & Stay-Cable Stressing Telemetry',
        p2: 'Twin overhead launching gantries step forward symmetrically from main river pylons while load cells verify real-time pylon bending moments after each segmental weld and tendon lock-off pass.',
        bullets: [
          ['420-Ton Segment Launches:', 'Full nocturnal installation cycles completed in 4-hour shifts.'],
          ['Zero Maritime Shutdowns:', 'Maintained uninterrupted 55-meter vertical shipping clearance.'],
          ['±4 mm Key Stitch Accuracy:', 'Optical survey closure across a 680-meter channel span.']
        ],
        h2c: '3. Seismic Uplift Bearings & Expansion Joint Tuning',
        p3: 'Once closure pours lock the main span together, hydraulic spherical bearings transfer lateral earthquake inertia cleanly down into drilled 3-meter rock-socketed caissons.',
        stats: [
          ['420 MT', 'Box Segment Capacity', 'Match-cast prefabrication'],
          ['±4 mm', 'Mid-Span Alignment', 'Optical laser suture'],
          ['Zero', 'Shipping Delays', '55m clear navigational draft']
        ],
        authorImg: 'assets/images/team-ceo.webp',
        authorName: 'Marcus Vance, PE, SE',
        authorRole: 'Chief Executive & Principal Bridge Engineer at BuildSphere Global EPC',
        ctaEyebrow: 'LONG-SPAN INFRASTRUCTURE',
        ctaTitle: 'Plan Accelerated Viaduct & River Crossing Construction',
        ctaDesc: 'Discuss match-cast launching gantries and marine tender methodologies with our bridge directors.',
        related: ['lod400-bim-strain-sensors', 'polymer-sma-paving']
      },
      'solaris-metro-topping-out': {
        cat: 'PROJECT UPDATES',
        title: 'Solaris Metro Terminal Vaulted Canopy Achieves Topping-Out',
        authorShort: 'Elena Novak, RIBA (Director of BIM)',
        date: 'September 12, 2026',
        readTime: '5 Minutes',
        img: 'assets/images/proj-metro.webp',
        imgAlt: 'Solaris Intermodal Metro Terminal vaulted steel canopy',
        capLeft: 'FIG 2.3 // SOLARIS TRANSIT CONCOURSE',
        capRight: '84M DIAGRID CLEAR SPAN',
        lead: 'Completing an 84-meter column-free arched steel canopy directly atop three operating underground metro lines requires surgical crane choreography and night-window structural bolting.',
        h2a: '1. Column-Free Steel Diagrid Over Active Concourses',
        p1: 'To preserve open passenger sightlines and acoustic attenuation across commuter platforms, BuildSphere engineered a curved tapered steel box-diagrid spanning 84 meters between perimeter transfer piers anchored alongside existing diaphragm walls.',
        quote: '“By pre-assembling diagrid nodes into 42-ton super-modules offsite, night crane crews closed the crown keystone three weeks ahead of transit authority milestones.”',
        h2b: '2. Vibration Isolation From Deep TBM Tunnels Below',
        p2: 'Elastomeric base bearings decouple steel arch thrust from subterranean train rumble, keeping upper station retail galleries below NC-35 acoustic curves.',
        bullets: [
          ['84-Meter Clear Vault:', 'Eliminated intermediate commuter platform columns.'],
          ['100% Uptime Transit Operation:', 'Zero daytime service interruptions on 3 active rail bores.'],
          ['Acoustic ETFE Skylights:', 'Cut artificial daytime concourse lighting loads by 64%.']
        ],
        h2c: '3. Countdown to Full Systems Commissioning',
        p3: 'Attention now shifts to platform screen doors, dual-feed substation switchovers, and emergency tunnel ventilation testing ahead of Q1 commuter inauguration.',
        stats: [
          ['84 m', 'Column-Free Vault', 'Curved diagrid steel'],
          ['100%', 'Live Transit Uptime', 'Zero bore shutdowns'],
          ['-64%', 'Daylight Lighting Load', 'Acoustic ETFE envelope']
        ],
        authorImg: 'assets/images/team-chief.webp',
        authorName: 'Elena Novak, RIBA, LEED AP',
        authorRole: 'Director of Design & Digital Twins at BuildSphere Global EPC',
        ctaEyebrow: 'INTERMODAL & RAIL INFRASTRUCTURE',
        ctaTitle: 'Deliver Complex Over-Track Hubs Without Stopping Trains',
        ctaDesc: 'Review BuildSphere’s top-down transit box and modular terminal staging capabilities.',
        related: ['radar-crane-telemetry', 'lod400-bim-strain-sensors']
      },
      'radar-crane-telemetry': {
        cat: 'SAFETY & POLICY',
        title: 'Reaching 14 Million Safe Work-Hours With Radar Crane Telemetry',
        authorShort: 'Marcus Vance, PE, SE (Chief Executive)',
        date: 'August 24, 2026',
        readTime: '4 Minutes',
        img: 'assets/images/equip-crane.webp',
        imgAlt: 'High-rise tower crane boom monitoring with radar collision interlocks',
        capLeft: 'FIG 2.4 // TIER-4 HOIST TELEMETRY',
        capRight: '14M LTI-FREE WORK HOURS',
        lead: 'Dense metropolitan builds frequently pack up to six overlapping luffing-jib cranes over constrained footprints surrounded by public plazas and live utility lines.',
        h2a: '1. Hardware-Enforced Slew Interlocks & Geofence Boundaries',
        p1: 'Every self-climbing BuildSphere luffing crane carries tri-redundant lidar and millimeter-wave radar arrays tracking neighboring jibs, hoist cable angles, and dynamic street exclusionary corridors at 50 Hz.',
        quote: '“When two booms approach within configured envelope tolerances, electronic drive limits smoothly feather slew torque before human reaction lag even begins.”',
        h2b: '2. Real-Time Wind-Gust Mapping Across Tall Cores',
        p2: 'Anemometers mounted at both mast-crown level and 40th-floor vortex corners stream automated gust velocity profiles directly to the site superintendent console.',
        bullets: [
          ['14.0 Million Safe Man-Hours:', 'Sustained Zero Lost-Time Injury record across multi-tower cores.'],
          ['0.2-Second Brake Response:', 'Automated anti-collision slew and trolley feathering.'],
          ['100% Pre-Shift Digital Audit:', 'Wire-rope load pin telemetry archived to ISO 45001 logs.']
        ],
        h2c: '3. Cultivating Zero-Incident Site Autonomy',
        p3: 'Technology amplifies but never replaces crew rigor: daily toolbox safety briefings review overnight radar heatmap warnings to eliminate blind-pick bottlenecks before dawn concrete lifts.',
        stats: [
          ['14.0M', 'Safe Work-Hours', 'ISO 45001 logged record'],
          ['0.2s', 'Interlock Latency', 'Active crane anti-collision'],
          ['Zero', 'LTI Incidents', 'Across active high-rises']
        ],
        authorImg: 'assets/images/team-ceo.webp',
        authorName: 'Marcus Vance, PE, SE',
        authorRole: 'Chief Executive & Field Operations Director at BuildSphere Global EPC',
        ctaEyebrow: 'FLEET SAFETY GOVERNANCE',
        ctaTitle: 'Mobilize Telemetry-Monitored Tower Cranes on Your Site',
        ctaDesc: 'Inspect BuildSphere’s owned luffing crane specifications and ISO 45001 safety charters.',
        related: ['solaris-metro-topping-out', 'rooftop-microgrids']
      },
      'polymer-sma-paving': {
        cat: 'ENGINEERING INNOVATIONS',
        title: 'Polymer-Modified SMA Paving for High-Axle Freight Corridors',
        authorShort: 'Dr. Nadia Alverez, PhD (Materials Lab)',
        date: 'August 05, 2026',
        readTime: '6 Minutes',
        img: 'assets/images/proj-highway.webp',
        imgAlt: 'Automated highway paving corridor and multi-level expressway interchange',
        capLeft: 'FIG 2.5 // 3D GNSS PAVER TELEMETRY',
        capRight: '±2 MM CORRIDOR FLATNESS',
        lead: 'Heavy port-connector expressways endure unrelenting tandem freight axle loads that rut conventional dense-graded asphalt wearing courses within five summers.',
        h2a: '1. Stone-Matrix Aggregate Skeleton & SBS Elastomer Binder',
        p1: 'Our road engineering group specifies gap-graded cubical basalt aggregate locked stone-on-stone within an SBS polymer-modified bitumen matrix stabilized with cellulose fibers—maximizing rutting shear resistance under 44-ton container trucks.',
        quote: '“Paired with continuous infrared thermal screed bars, SBS stone-matrix asphalt delivered a 0.62 m/km International Roughness Index over 48 lane-kilometers.”',
        h2b: '2. Total-Station Stringless Paving At 1,100 Tons/Hr',
        p2: 'Eliminating physical stringlines beside live traffic lanes cuts setup delays in half while dual robotic total stations lock screed crossfall within ±2 millimeters continuously.',
        bullets: [
          ['25-Year Structural Horizon:', '3x longer fatigue interval over un-modified binders.'],
          ['-4.5 dB Tire Noise Reduction:', 'Open-textured macro-void drainage improves wet-weather grip.'],
          ['±2 mm Stringless Accuracy:', '3D terrain mesh synchronized directly to paver hydraulics.']
        ],
        h2c: '3. Closed-Loop Reclaimed Asphalt (RAP) Sustainability',
        p3: 'Milled base layers from deteriorated arterial lanes are reprocessed through hot-mix rejuvenators into underlying binder courses, reducing virgin quarry haulage by 38%.',
        stats: [
          ['25 Yrs', 'Fatigue Horizon', 'SBS Polymer SMA Mix'],
          ['±2 mm', '3D Screed Tolerance', 'Stringless RTK guidance'],
          ['0.62', 'IRI Smoothness (m/km)', '48 lane-km verified']
        ],
        authorImg: 'assets/images/team-coo.webp',
        authorName: 'Dr. Nadia Alverez, PhD, PE',
        authorRole: 'Materials & Pavement Technology Lead at BuildSphere Global EPC',
        ctaEyebrow: 'ARTERIAL ROAD INFRASTRUCTURE',
        ctaTitle: 'Build High-Axle Freight Corridors With ±2mm Tolerance',
        ctaDesc: 'Explore BuildSphere’s owned asphalt paving train and civil quarry capabilities.',
        related: ['whitepaper-gnss-paving', 'balanced-cantilever-launching']
      },
      'rooftop-microgrids': {
        cat: 'PROJECT UPDATES',
        title: 'Commissioning 14MW Rooftop Microgrids Across Logistics Hubs',
        authorShort: 'Elena Novak, RIBA (Clean Infrastructure)',
        date: 'July 19, 2026',
        readTime: '5 Minutes',
        img: 'assets/images/proj-industrial.webp',
        imgAlt: 'Clean-tech automated logistics campus with rooftop solar array',
        capLeft: 'FIG 2.6 // TITAN INDUSTRIAL CAMPUS',
        capRight: '14.2 MWP + BESS INTEGRATION',
        lead: 'Hyperscale warehouses and cleanroom logistics centers can no longer treat power generation as a post-handover tenant add-on; primary steel roof geometry must accommodate multi-megawatt PV & battery buses natively.',
        h2a: '1. Pre-Engineered Long-Span Purlin Solar Geometry',
        p1: 'By incorporating solar racking ballast loads, DC conduit trays, and wind-uplift clips straight into BuildSphere’s primary Tekla structural steel models, rooftop 14.2 MWp arrays bolt onto finished deck seams with zero roof membrane penetrations.',
        quote: '“Synchronizing clean-tech battery rooms with Tier-IV substations enabled uninterrupted fleet fast-charging and zero utility grid curtailment.”',
        h2b: '2. Seamless Islanding & Heavy-Fleet DC Charging',
        p2: 'Microgrid controllers transfer industrial automation lines onto utility-scale Lithium-Iron-Phosphate banks in under 8 milliseconds during regional transmission brownouts.',
        bullets: [
          ['14.2 MWp Bifacial PV Capacity:', 'Powers daytime robotic sorting & cold-chain compressors.'],
          ['< 8 ms Microgrid Islanding:', 'Uninterrupted Tier-IV substation redundancy.'],
          ['-18,400 tCO₂e Annual Offset:', 'Verified Net-Zero scope-2 operational certification.']
        ],
        h2c: '3. Scalable Blueprint for Next-Generation Industrial Parks',
        p3: 'Every new industrial cleanroom facility broke ground by BuildSphere now ships pre-wired for bi-directional megawatt truck docks.',
        stats: [
          ['14.2 MWp', 'Solar Capacity', 'Standing-seam zero leak'],
          ['Tier IV', 'Substation Uptime', 'Dual-feed BESS islanding'],
          ['-18,400t', 'Annual Carbon Saved', 'Operational Net-Zero']
        ],
        authorImg: 'assets/images/team-chief.webp',
        authorName: 'Elena Novak, RIBA, LEED AP',
        authorRole: 'Clean Infrastructure Integration Lead at BuildSphere Global EPC',
        ctaEyebrow: 'CLEAN INDUSTRIAL INFRASTRUCTURE',
        ctaTitle: 'Integrate Turnkey Microgrids Into Your Next Campus',
        ctaDesc: 'Request combined steel-shell + Tier-IV solar microgrid EPC estimating benchmarks.',
        related: ['slag-blended-concrete', 'lod400-bim-strain-sensors']
      },
      'whitepaper-seismic-outrigger': {
        cat: 'WHITEPAPER // MONOGRAPH 01',
        title: 'Seismic Outrigger Damping & Tuned Liquid Sloshing Benchmarks',
        authorShort: 'Marcus Vance, PE, SE (Structural Research)',
        date: 'October 2026',
        readTime: '11 Minutes',
        img: 'assets/images/proj-commercial.webp',
        imgAlt: 'Supertall commercial skyscraper structural facade under seismic modeling',
        capLeft: 'DOI-BS-2026-01 // STRUCTURAL DYNAMICS',
        capRight: '62-STORY SUPERTALL BENCHMARK',
        lead: 'This peer-reviewed computational monograph evaluates dual structural lateral systems across 62-story towers in high-seismic Zones 4 boundaries.',
        h2a: '1. Steel Belt Outrigger Trusses vs. Roof Sloshing Tanks',
        p1: 'Wind-tunnel aeroelastic testing demonstrates how pairing mega-column outrigger trusses at mechanical levels 24 and 46 with roof tuned liquid sloshing dampers cuts peak occupant acceleration perceivability by 28.4%.',
        quote: '“Coupling viscoelastic outrigger dampers directly between central 85 MPa slip cores and perimeter composite columns shaved 1,850 tons from total foundation overturning demand.”',
        h2b: '2. Fiber-Optic Modal Verification Post-Topping Out',
        p2: 'Ambient vibration tests verify first- and second-mode natural sway periods align within 2.5% of nonlinear finite-element predictions.',
        bullets: [
          ['-28.4% Peak Lateral Acceleration:', 'Exceeds strict ISO 10137 occupant comfort bands.'],
          ['1,850 Tons Piling Load Reduced:', 'Direct savings in rock-socket caisson depth.'],
          ['62-Story Instrumented Reference:', 'Full wind-tunnel & modal datasets included.']
        ],
        h2c: '3. Design Guidance for Mixed-Use Podium Towers',
        p3: 'Recommendations detail damper fluid baffling layouts doubling cleanly as secondary roof fire-suppression reserves.',
        stats: [
          ['-28.4%', 'Peak Drift Reduction', 'Wind-tunnel validated'],
          ['62 Floors', 'Structural Benchmark', 'High seismic Zone 4'],
          ['1,850 MT', 'Foundation Relief', 'Outrigger coupling']
        ],
        authorImg: 'assets/images/team-ceo.webp',
        authorName: 'Marcus Vance, PE, SE',
        authorRole: 'Chief Executive & Principal Structural Engineer at BuildSphere',
        ctaEyebrow: 'MONOGRAPH 01 // FULL DATASET',
        ctaTitle: 'Apply Damped Outrigger Engineering to Tall Projects',
        ctaDesc: 'Schedule a wind-tunnel and lateral framing consultation with BuildSphere structural leads.',
        related: ['lod400-bim-strain-sensors', 'whitepaper-marine-caisson']
      },
      'whitepaper-marine-caisson': {
        cat: 'WHITEPAPER // MONOGRAPH 02',
        title: 'Marine Caisson Durability & 120-Year Chloride Barrier Modeling',
        authorShort: 'Dr. Nadia Alverez, PhD (Materials Research)',
        date: 'September 2026',
        readTime: '9 Minutes',
        img: 'assets/images/blog-rebar.webp',
        imgAlt: 'Marine reinforced concrete foundation slab curing test',
        capLeft: 'DOI-BS-2026-02 // MATERIALS SCIENCE',
        capRight: '120-YEAR SERVICE MANDATE',
        lead: 'Public estuarine crossings and offshore energy intake conduits face severe splash-zone chloride penetration requiring Fick’s second-law service life calibration.',
        h2a: '1. Tertiary Blend Tortuosity & Silica Pore Refinement',
        p1: 'Combining Portland cement with 35% slag and 7% amorphous silica fume drops apparent chloride diffusion coefficients an order of magnitude below standard OPC bridge mixes.',
        quote: '“Accelerated immersion profiles over 365 days confirm reinforcing steel remains well below initiation chloride concentrations through year 120.”',
        h2b: '2. Epoxy-Coated vs. Stainless Duplex Splash Bars',
        p2: 'Life-cycle cost modeling shows targeted duplex stainless stirrups strictly within tidal splash elevations achieve century resilience at a fraction of full-pier stainless tonnage.',
        bullets: [
          ['120-Year Design Threshold:', 'Meets AASHTO & Eurocode XS3 marine exposure tiers.'],
          ['85 MPa Silica Matrix:', 'Dense pore blocking against tidal sulfate salts.'],
          ['-34% Embodied Carbon Mix:', 'Outperforms pure OPC both environmentally and chemically.']
        ],
        h2c: '3. Field Quality Control & Rapid Migration Testing',
        p3: 'Batching telemetry enforces strict water-cementitious ratio caps (<= 0.34) at the mobile barge concrete mixer prior to boom transfer.',
        stats: [
          ['120 Yrs', 'Calculated Service Life', 'Fickian diffusion model'],
          ['85 MPa', 'Matrix Strength', 'XS3 Marine exposure'],
          ['< 450 C', 'Charge Passed', 'ASTM C1202 rating']
        ],
        authorImg: 'assets/images/team-coo.webp',
        authorName: 'Dr. Nadia Alverez, PhD, PE',
        authorRole: 'Director of Geotechnics & Materials Research at BuildSphere Global EPC',
        ctaEyebrow: 'MONOGRAPH 02 // MARINE LAB',
        ctaTitle: 'Engineer Century-Scale Maritime & Hydro Assets',
        ctaDesc: 'Collaborate with our coastal materials directors for tidal durability guarantees.',
        related: ['slag-blended-concrete', 'whitepaper-gnss-paving']
      },
      'whitepaper-gnss-paving': {
        cat: 'WHITEPAPER // MONOGRAPH 03',
        title: '3D GNSS Paving Uniformity Across 48 Lane-Kilometers of SMA',
        authorShort: 'Dr. Nadia Alverez, PhD (Pavement Systems)',
        date: 'August 2026',
        readTime: '10 Minutes',
        img: 'assets/images/equip-paver.webp',
        imgAlt: 'Automated wide-screed highway paver laying smooth expressway asphalt',
        capLeft: 'DOI-BS-2026-03 // ROAD AUTOMATION',
        capRight: '0.62 M/KM IRI TELEMETRY',
        lead: 'Quantifying real-world ride smoothness, thermal segregation variance, and nuclear gauge compaction uniformity when paving expressway interchanges using robotic total stations.',
        h2a: '1. Thermal Infrared Mat Bars Eliminating Cold Streaks',
        p1: 'Every wide-screed asphalt paver integrates a transom infrared camera scanning 4,000 points across each freshly laid lane width to catch haul-truck temperature drops before steel drum rollers finish compaction.',
        quote: '“Real-time 3D hydraulic leveling locked longitudinal smoothness at 0.62 m/km IRI across 48 continuous lane-kilometers—earning maximum DOT riding quality incentives.”',
        h2b: '2. Millimeter Robotic Total Station vs. Standalone GPS',
        p2: 'Fusing dual optical robotic total stations every 200 meters with mast-mounted slope sensors removes vertical satellite altitude drift during highway bridge approaches.',
        bullets: [
          ['0.62 m/km Mean IRI Score:', 'Surpasses tier-one expressway riding specifications.'],
          ['±2 mm Elevation Repeatability:', 'Zero manual wire stringlines needed along live corridors.'],
          ['99.1% Target Density Uniformity:', 'Roller telemetry maps every compaction pass automatically.']
        ],
        h2c: '3. Full Digital As-Built Pavement Twin',
        p3: 'Highway agencies inherit geo-tagged asphalt thickness, density, and binder temperatures meter-by-meter for long-term maintenance planning.',
        stats: [
          ['0.62', 'IRI Smoothness (m/km)', '48 lane-km audit'],
          ['±2 mm', '3D Vertical Lock', 'Robotic total station'],
          ['99.1%', 'Compaction Uniformity', 'Infrared + roller sync']
        ],
        authorImg: 'assets/images/team-coo.webp',
        authorName: 'Dr. Nadia Alverez, PhD, PE',
        authorRole: 'Materials & Pavement Technology Lead at BuildSphere Global EPC',
        ctaEyebrow: 'MONOGRAPH 03 // MOBILITY LAB',
        ctaTitle: 'Commission Automated Expressways & Airport Runways',
        ctaDesc: 'Review BuildSphere’s stringless paving fleet telemetry and aggregate quality standards.',
        related: ['polymer-sma-paving', 'balanced-cantilever-launching']
      }
    };

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const post = (slug && posts[slug]) ? posts[slug] : posts['lod400-bim-strain-sensors'];

    document.title = `${post.title} — BuildSphere Technical Journal`;

    const bannerImg = document.getElementById('bd-banner-img');
    const catEl = document.getElementById('bd-cat');
    const titleEl = document.getElementById('bd-title');
    const metaEl = document.getElementById('bd-meta');
    const plateImg = document.getElementById('bd-plate-img');
    const capLeft = document.getElementById('bd-cap-left');
    const capRight = document.getElementById('bd-cap-right');
    const statsEl = document.getElementById('bd-stats');
    const authorImg = document.getElementById('bd-author-img');
    const authorName = document.getElementById('bd-author-name');
    const authorRole = document.getElementById('bd-author-role');
    const relatedEl = document.getElementById('bd-related-grid');
    const ctaEyebrow = document.getElementById('bd-cta-eyebrow');
    const ctaTitle = document.getElementById('bd-cta-title');
    const ctaDesc = document.getElementById('bd-cta-desc');

    if (bannerImg) { bannerImg.src = post.img; bannerImg.alt = post.imgAlt; }
    if (catEl) catEl.textContent = post.cat;
    if (titleEl) titleEl.textContent = post.title;
    if (metaEl) {
      metaEl.innerHTML = `<span><strong>Author:</strong> ${post.authorShort}</span><span><strong>Published:</strong> ${post.date}</span><span><strong>Reading Time:</strong> ${post.readTime}</span>`;
    }
    if (plateImg) { plateImg.src = post.img; plateImg.alt = post.imgAlt; }
    if (capLeft) capLeft.textContent = post.capLeft;
    if (capRight) capRight.textContent = post.capRight;

    const bulletHtml = post.bullets.map(([head, body]) => (
      `<li><span class="spec-list__icon">&#10003;</span><span><strong>${head}</strong> ${body}</span></li>`
    )).join('');

    proseEl.innerHTML = `
      <p class="lead-text" style="color:var(--text-primary);">${post.lead}</p>
      <h2>${post.h2a}</h2>
      <p>${post.p1}</p>
      <blockquote>${post.quote}</blockquote>
      <h2>${post.h2b}</h2>
      <p>${post.p2}</p>
      <h3>Key Measured Field Benchmarks</h3>
      <ul class="spec-list" style="margin-block:1.25rem 2rem;">${bulletHtml}</ul>
      <h2>${post.h2c}</h2>
      <p>${post.p3}</p>
    `;

    if (statsEl) {
      statsEl.innerHTML = post.stats.map(([num, lbl, sub]) => (
        `<div class="stat-box"><div class="stat-box__num">${num}</div><div class="stat-box__label">${lbl}</div><div class="stat-box__sub">${sub}</div></div>`
      )).join('');
    }

    if (authorImg) { authorImg.src = post.authorImg; authorImg.alt = `${post.authorName} portrait`; }
    if (authorName) authorName.textContent = post.authorName;
    if (authorRole) authorRole.textContent = post.authorRole;

    if (relatedEl && Array.isArray(post.related)) {
      relatedEl.innerHTML = post.related.map((relSlug) => {
        const rel = posts[relSlug];
        if (!rel) return '';
        return `
          <article class="card">
            <div class="card__media"><img src="${rel.img}" alt="${rel.imgAlt}" loading="lazy"></div>
            <div class="card__body">
              <span class="tech-code">${rel.cat}</span>
              <h3 class="heading-sm">${rel.title}</h3>
              <a href="blog-details.html?slug=${relSlug}" class="text-link">Read Article &rarr;</a>
            </div>
          </article>`;
      }).join('');
    }

    if (ctaEyebrow) ctaEyebrow.textContent = post.ctaEyebrow;
    if (ctaTitle) ctaTitle.textContent = post.ctaTitle;
    if (ctaDesc) ctaDesc.textContent = post.ctaDesc;
  }

  /* ========================================================================
     7. Contact Us Office Switcher & Consultation Form
     ======================================================================== */
  function initContactPage() {
    const pins = document.querySelectorAll('[data-office-pin]');
    const dirFocusBtns = document.querySelectorAll('[data-focus-office]');
    const officeTitle = document.getElementById('map-office-title');
    const officeAddr = document.getElementById('map-office-address');
    const officePhone = document.getElementById('map-office-phone');
    const officeCoords = document.getElementById('map-office-coords');
    const gmapFrame = document.getElementById('office-gmap-frame');
    const mapExtLink = document.getElementById('map-ext-link');

    const offices = {
      hq: {
        title: 'North America Global HQ — Chicago',
        addr: '450 West Wacker Drive, Suite 3800, Chicago, IL 60606',
        phone: '+1 (312) 555-0194',
        coords: '41.8868° N, 87.6382° W',
        gmapQuery: '450+West+Wacker+Drive,+Chicago,+IL+60606'
      },
      emea: {
        title: 'EMEA Civil Engineering Hub — London',
        addr: '22 Bishopsgate, Level 34, London EC2N 4BQ, UK',
        phone: '+44 20 7946 0821',
        coords: '51.5145° N, 0.0831° W',
        gmapQuery: '22+Bishopsgate,+London+EC2N+4BQ,+UK'
      },
      mena: {
        title: 'Middle East Mega-Projects — Dubai',
        addr: 'DIFC Gate Village Building 08, Level 4, Dubai, UAE',
        phone: '+971 4 555 0148',
        coords: '25.2116° N, 55.2818° E',
        gmapQuery: 'DIFC+Gate+Village,+Dubai,+UAE'
      },
      apac: {
        title: 'Asia-Pacific Transit Desk — Singapore',
        addr: '10 Marina Boulevard, Marina Bay Financial Centre T2, Singapore',
        phone: '+65 6555 0172',
        coords: '1.2797° N, 103.8543° E',
        gmapQuery: '10+Marina+Boulevard,+Singapore+018983'
      }
    };

    const setOffice = (key) => {
      const data = offices[key];
      if (!data) return;
      pins.forEach((p) => {
        const hit = p.dataset.officePin === key;
        p.classList.toggle('is-active', hit);
        p.setAttribute('aria-pressed', String(hit));
      });
      if (officeTitle) officeTitle.textContent = data.title;
      if (officeAddr) officeAddr.textContent = data.addr;
      if (officePhone) officePhone.textContent = data.phone;
      if (officeCoords) officeCoords.textContent = data.coords;
      if (gmapFrame) {
        gmapFrame.src = `https://maps.google.com/maps?q=${data.gmapQuery}&z=14&output=embed`;
        gmapFrame.title = `Google Map location for ${data.title}`;
      }
      if (mapExtLink) {
        mapExtLink.href = `https://maps.google.com/?q=${data.gmapQuery}`;
      }
    };

    if (pins.length) {
      pins.forEach((pin) => {
        pin.addEventListener('click', () => setOffice(pin.dataset.officePin));
      });
    }

    if (dirFocusBtns.length) {
      dirFocusBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          setOffice(btn.dataset.focusOffice);
          const mapCard = document.querySelector('.office-gmap-card');
          if (mapCard) mapCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
    }

    // Procurement & RFPs 3-Stage Onboarding Pipeline
    const rfpShell = document.getElementById('rfp-pipeline');
    if (rfpShell) {
      const rfpCards = Array.from(rfpShell.querySelectorAll('[data-rfp-step]'));
      const rfpCode = rfpShell.querySelector('#rfp-console-code');
      const rfpText = rfpShell.querySelector('#rfp-console-text');

      const steps = [
        {
          code: 'STAGE 01 // SAFETY & EMR VERIFICATION CHECKLIST',
          text: 'Required Dossier: 3-year OSHA 300A / TRIR safety summaries (< 0.80 benchmark), ISO 45001 certification, and crane/excavation safety charter.'
        },
        {
          code: 'STAGE 02 // BONDING & LAB QA CREDENTIAL AUDIT',
          text: 'Required Dossier: Audited surety bonding capacity letter, ISO 17025 material lab partnerships, and structural steel/concrete throughput logs.'
        },
        {
          code: 'STAGE 03 // SEALED BID PORTAL ACTIVATION',
          text: 'Activation Protocol: Verified partners receive encrypted Common Data Environment (CDE) invitation keys and 48-hour sealed RFP submission windows.'
        }
      ];

      let activeStep = 0;

      const selectRfpStep = (idx) => {
        const i = Number(idx);
        const item = steps[i];
        if (!item) return;
        activeStep = i;
        rfpCards.forEach((c) => {
          const hit = Number(c.dataset.rfpStep) === i;
          c.classList.toggle('is-active', hit);
          c.setAttribute('aria-pressed', String(hit));
        });
        if (rfpCode) rfpCode.textContent = item.code;
        if (rfpText) rfpText.textContent = item.text;
      };

      rfpCards.forEach((c) => c.addEventListener('click', () => selectRfpStep(c.dataset.rfpStep)));

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let timer = prefersReduced ? null : setInterval(() => {
        selectRfpStep((activeStep + 1) % steps.length);
      }, 6000);

      rfpShell.addEventListener('mouseenter', () => {
        if (timer) { clearInterval(timer); timer = null; }
      });
      rfpShell.addEventListener('mouseleave', () => {
        if (!prefersReduced && !timer) {
          timer = setInterval(() => selectRfpStep((activeStep + 1) % steps.length), 6000);
        }
      });

      selectRfpStep(0);
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      bindValidatedForm(contactForm, (fields) => {
        const alertBox = document.getElementById('contact-alert');
        if (alertBox) {
          alertBox.className = 'form-alert form-alert--success is-visible';
          alertBox.innerHTML = `<strong>Enquiry Dispatched:</strong> Thank you, ${escapeHtml(fields.name)}. Our regional civil engineering desk has assigned Reference #BS-${Math.floor(100000 + Math.random() * 899999)} and will respond within 1 business day.`;
        }
        window.BuildSphereToast('Consultation Scheduled', 'Your enquiry has been routed to our engineering team.', 'success');
        contactForm.reset();
      });
    }
  }

  /* ========================================================================
     8. Pricing Billing / Scope Model Toggle
     ======================================================================== */
  function initPricingPage() {
    const modeBtns = document.querySelectorAll('[data-pricing-mode]');
    const priceEls = document.querySelectorAll('[data-price-turnkey][data-price-advisory]');
    if (modeBtns.length && priceEls.length) {
      modeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const mode = btn.dataset.pricingMode;
          modeBtns.forEach((b) => {
            const hit = b === btn;
            b.classList.toggle('is-active', hit);
            b.setAttribute('aria-pressed', String(hit));
          });
          priceEls.forEach((el) => {
            const val = mode === 'advisory' ? el.dataset.priceAdvisory : el.dataset.priceTurnkey;
            const unit = mode === 'advisory' ? el.dataset.unitAdvisory : el.dataset.unitTurnkey;
            const numEl = el.querySelector('.price-val');
            const unitEl = el.querySelector('.pricing-card__unit');
            const meterFill = el.querySelector('.pricing-card__meter-fill');
            const meterPct = el.querySelector('.pricing-card__meter-pct');
            if (numEl) {
              numEl.textContent = val;
              numEl.classList.remove('is-updating');
              void numEl.offsetWidth;
              numEl.classList.add('is-updating');
            }
            if (unitEl && unit) unitEl.textContent = unit;
            if (meterFill && el.dataset.meterTurnkey && el.dataset.meterAdvisory) {
              const targetPct = mode === 'advisory' ? el.dataset.meterAdvisory : el.dataset.meterTurnkey;
              meterFill.style.width = targetPct;
              if (meterPct) meterPct.textContent = targetPct;
            }
          });
        });
      });
    }

    // CAPEX Budget Variables Interactive Sensitivity Matrix
    const budgetShell = document.getElementById('budget-driver-matrix');
    if (!budgetShell) return;

    const segs = Array.from(budgetShell.querySelectorAll('[data-budget-seg]'));
    const cards = Array.from(budgetShell.querySelectorAll('[data-budget-factor]'));
    const briefCode = budgetShell.querySelector('#budget-brief-code');
    const briefText = budgetShell.querySelector('#budget-brief-text');
    const briefSaving = budgetShell.querySelector('#budget-brief-saving');
    const briefLbl = budgetShell.querySelector('#budget-brief-lbl');

    const drivers = [
      {
        code: 'MITIGATION PROTOCOL 01 // GEOTECHNICAL RISK CONTROL',
        text: 'Early multi-depth CPT borehole logging and jet-grouting perimeter shoring eliminate unexpected rock-socket delays and substructure cost overruns.',
        saving: 'Up to 18%',
        lbl: 'Substructure Contingency Reduced'
      },
      {
        code: 'MITIGATION PROTOCOL 02 // STRUCTURAL TONNAGE OPTIMIZATION',
        text: 'BIM LOD-400 composite frame analysis and 85 MPa high-strength slip-form concrete shrink column cross-sections and reduce structural steel weight.',
        saving: '-11.5% Steel',
        lbl: 'Grade-60 Framing Weight Saved'
      },
      {
        code: 'MITIGATION PROTOCOL 03 // MEP & CLEAN ENERGY VALUE ENGINEERING',
        text: 'Pre-fabricated modular mechanical risers, heat-recovery chillers, and clean microgrid staging compress LEED Platinum balance-of-plant CAPEX.',
        saving: '-24% OpEx',
        lbl: '25-Year Lifecycle Energy ROI'
      },
      {
        code: 'MITIGATION PROTOCOL 04 // FLEET LOGISTICS & PHASING CONTROL',
        text: 'Directly deploying owned self-climbing luffing cranes and just-in-time nocturnal transit mixers cuts rental escalation and tight-site idle hours.',
        saving: 'Zero Rental',
        lbl: 'Internal Tier-4 Fleet Overhead'
      }
    ];

    let activeIdx = 0;

    const selectDriver = (idx) => {
      const i = Number(idx);
      const item = drivers[i];
      if (!item) return;
      activeIdx = i;

      segs.forEach((s) => {
        const hit = Number(s.dataset.budgetSeg) === i;
        s.classList.toggle('is-active', hit);
        s.setAttribute('aria-pressed', String(hit));
      });
      cards.forEach((c) => {
        const hit = Number(c.dataset.budgetFactor) === i;
        c.classList.toggle('is-active', hit);
        c.setAttribute('aria-pressed', String(hit));
      });

      if (briefCode) briefCode.textContent = item.code;
      if (briefText) briefText.textContent = item.text;
      if (briefSaving) briefSaving.textContent = item.saving;
      if (briefLbl) briefLbl.textContent = item.lbl;
    };

    segs.forEach((s) => s.addEventListener('click', () => selectDriver(s.dataset.budgetSeg)));
    cards.forEach((c) => c.addEventListener('click', () => selectDriver(c.dataset.budgetFactor)));

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = prefersReduced ? null : setInterval(() => {
      selectDriver((activeIdx + 1) % drivers.length);
    }, 6200);

    budgetShell.addEventListener('mouseenter', () => {
      if (timer) { clearInterval(timer); timer = null; }
    });
    budgetShell.addEventListener('mouseleave', () => {
      if (!prefersReduced && !timer) {
        timer = setInterval(() => selectDriver((activeIdx + 1) % drivers.length), 6200);
      }
    });

    selectDriver(0);
  }

  /* ========================================================================
     9. Request a Quote — Multi-Section Form, File Dropzone & Live Summary
     ======================================================================== */
  function initQuotePage() {
    const form = document.getElementById('quote-form');
    if (!form) return;

    // Pre-fill from Material Estimator query params if present
    const qParams = new URLSearchParams(window.location.search);
    const pArea = qParams.get('area');
    const pCat = qParams.get('cat');
    const pUnit = qParams.get('unit');
    if (pArea && form.querySelector('#q-area')) form.querySelector('#q-area').value = pArea;
    if (pUnit && form.querySelector('#q-unit')) form.querySelector('#q-unit').value = pUnit;
    if (pCat && form.querySelector('#q-category')) form.querySelector('#q-category').value = pCat;

    const attachedFiles = [];
    const dropzone = document.getElementById('quote-dropzone');
    const fileInput = document.getElementById('quote-file-input');
    const fileList = document.getElementById('quote-file-list');

    function formatSize(bytes) {
      if (bytes < 1024) return `${bytes} B`;
      if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
      return `${(bytes / 1048576).toFixed(2)} MB`;
    }

    function renderFiles() {
      if (!fileList) return;
      fileList.innerHTML = attachedFiles.map((f, idx) => `
        <div class="file-item">
          <div>
            <strong>${escapeHtml(f.name)}</strong>
            <span style="color:var(--text-muted);margin-inline-start:0.6rem;">(${formatSize(f.size)})</span>
          </div>
          <button type="button" data-remove-file="${idx}" aria-label="Remove file" style="color:var(--status-error);font-weight:700;">&times; Remove</button>
        </div>
      `).join('');
      updateSummary();
    }

    function handleFiles(files) {
      Array.from(files).forEach((f) => {
        if (attachedFiles.length < 6) {
          attachedFiles.push({ name: f.name, size: f.size });
        }
      });
      renderFiles();
    }

    if (dropzone && fileInput) {
      dropzone.addEventListener('click', () => fileInput.click());
      dropzone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          fileInput.click();
        }
      });
      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) handleFiles(e.target.files);
      });
      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
        if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
      });
    }

    if (fileList) {
      fileList.addEventListener('click', (e) => {
        const rm = e.target.closest('[data-remove-file]');
        if (!rm) return;
        attachedFiles.splice(parseInt(rm.dataset.removeFile, 10), 1);
        renderFiles();
      });
    }

    function updateSummary() {
      const cat = form.querySelector('#q-category')?.value || 'Not selected';
      const loc = form.querySelector('#q-location')?.value || 'Pending';
      const area = form.querySelector('#q-area')?.value;
      const unit = form.querySelector('#q-unit')?.value || 'sq ft';
      const budget = form.querySelector('#q-budget')?.value || 'Not selected';
      const timeline = form.querySelector('#q-timeline')?.value || 'Not selected';

      const setSum = (id, v) => {
        const el = document.getElementById(id);
        if (el) el.textContent = v;
      };
      setSum('sum-category', cat);
      setSum('sum-location', loc);
      setSum('sum-area', area ? `${Number(area).toLocaleString()} ${unit}` : 'Pending');
      setSum('sum-budget', budget);
      setSum('sum-timeline', timeline);
      setSum('sum-files', `${attachedFiles.length} attached`);
    }

    form.querySelectorAll('input, select, textarea').forEach((inp) => {
      inp.addEventListener('input', updateSummary);
      inp.addEventListener('change', updateSummary);
    });
    updateSummary();

    bindValidatedForm(form, (fields) => {
      const refCode = `BSQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 8999)}`;
      const alertEl = document.getElementById('quote-success');
      if (alertEl) {
        alertEl.className = 'form-alert form-alert--success is-visible';
        alertEl.innerHTML = `<div><strong>Quotation Request Received (${refCode})</strong><p style="margin-top:0.35rem;">Thank you, ${escapeHtml(fields.name)}. Our Pre-Construction Estimating Director will review your ${escapeHtml(fields.category || 'project')} parameters and issue a preliminary feasibility brief within 48 hours.</p></div>`;
        alertEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      window.BuildSphereToast('Quote Request Submitted', `Reference ${refCode} assigned.`, 'success');
      form.reset();
      attachedFiles.length = 0;
      renderFiles();
    });
  }

  /* ========================================================================
     10. Auth Pages (Login & Sign Up Validation, Password Toggle & Strength)
     ======================================================================== */
  function initAuthPages() {
    // Password Visibility Toggles
    document.querySelectorAll('[data-toggle-pass]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.togglePass;
        const input = document.getElementById(targetId);
        if (!input) return;
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.textContent = show ? 'Hide' : 'Show';
      });
    });

    // Login Page
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      const savedUser = localStorage.getItem('buildsphere_remember_user');
      const userField = document.getElementById('login-identity');
      const rememberBox = document.getElementById('login-remember');
      if (savedUser && userField) {
        userField.value = savedUser;
        if (rememberBox) rememberBox.checked = true;
      }

      bindValidatedForm(loginForm, (fields) => {
        if (rememberBox && rememberBox.checked) {
          localStorage.setItem('buildsphere_remember_user', fields.identity);
        } else {
          localStorage.removeItem('buildsphere_remember_user');
        }
        const alertEl = document.getElementById('login-alert');
        if (alertEl) {
          alertEl.className = 'form-alert form-alert--success is-visible';
          alertEl.innerHTML = `<strong>Credentials Verified:</strong> Welcome back, ${escapeHtml(fields.identity)}. Your BuildSphere Client Engineering session token is active. <a href="index.html" style="text-decoration:underline;font-weight:700;margin-inline-start:6px;">Return to Home</a>`;
        }
        window.BuildSphereToast('Authenticated', 'Portal credentials verified.', 'success');
      });

      // Forgot Password Inline Modal/Panel
      const forgotBtn = document.getElementById('forgot-pass-trigger');
      const forgotPanel = document.getElementById('forgot-pass-panel');
      const forgotForm = document.getElementById('forgot-pass-form');
      if (forgotBtn && forgotPanel) {
        forgotBtn.addEventListener('click', (e) => {
          e.preventDefault();
          const hidden = forgotPanel.style.display === 'none' || !forgotPanel.style.display;
          forgotPanel.style.display = hidden ? 'block' : 'none';
        });
      }
      if (forgotForm) {
        bindValidatedForm(forgotForm, (fields) => {
          window.BuildSphereToast('Reset Sent', `Recovery instructions dispatched to ${fields.resetEmail}.`, 'success');
          forgotPanel.style.display = 'none';
          forgotForm.reset();
        });
      }
    }

    // Sign Up Page
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
      const passInput = document.getElementById('su-password');
      const confirmInput = document.getElementById('su-confirm');
      const bars = document.querySelectorAll('.strength-bar');
      const strengthLabel = document.getElementById('strength-label');

      if (passInput && bars.length) {
        passInput.addEventListener('input', () => {
          const v = passInput.value;
          let score = 0;
          if (v.length >= 8) score++;
          if (/[A-Z]/.test(v)) score++;
          if (/[0-9]/.test(v)) score++;
          if (/[^A-Za-z0-9]/.test(v)) score++;

          const colors = ['var(--status-error)', 'var(--brand-amber)', '#447291', 'var(--status-success)'];
          const labels = ['Weak', 'Fair', 'Strong', 'Enterprise Strong'];
          bars.forEach((b, i) => {
            b.style.backgroundColor = i < score ? colors[Math.max(0, score - 1)] : 'var(--border-subtle)';
          });
          if (strengthLabel) {
            strengthLabel.textContent = v.length ? `Password Strength: ${labels[Math.max(0, score - 1)]}` : 'Minimum 8 characters with uppercase & number';
          }
        });
      }

      bindValidatedForm(signupForm, (fields) => {
        if (passInput && confirmInput && passInput.value !== confirmInput.value) {
          const group = confirmInput.closest('.form-group');
          if (group) {
            group.classList.add('has-error');
            const err = group.querySelector('.form-error');
            if (err) err.textContent = 'Passwords do not match.';
          }
          confirmInput.classList.add('is-invalid');
          return;
        }
        const alertEl = document.getElementById('signup-alert');
        if (alertEl) {
          alertEl.className = 'form-alert form-alert--success is-visible';
          alertEl.innerHTML = `<strong>Partner Account Registered:</strong> Thank you, ${escapeHtml(fields.fullName)}. Your BuildSphere tender & dossier profile has been created. <a href="login.html" style="text-decoration:underline;font-weight:700;margin-inline-start:6px;">Proceed to Login</a>`;
        }
        window.BuildSphereToast('Registration Complete', 'Your BuildSphere profile is ready.', 'success');
        signupForm.reset();
        bars.forEach((b) => (b.style.backgroundColor = 'var(--border-subtle)'));
      });
    }
  }

  /* ========================================================================
     11. Status Pages (Coming Soon Countdown, Maintenance, 404 Route Filter)
     ======================================================================== */
  function initStatusPages() {
    // Coming Soon Countdown
    const cdDays = document.getElementById('cd-days');
    const cdHours = document.getElementById('cd-hours');
    const cdMins = document.getElementById('cd-mins');
    const cdSecs = document.getElementById('cd-secs');

    if (cdDays && cdHours && cdMins && cdSecs) {
      const targetTime = Date.now() + (38 * 24 * 60 * 60 + 14 * 3600 + 27 * 60) * 1000;
      const tick = () => {
        const diff = Math.max(0, targetTime - Date.now());
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);
        cdDays.textContent = String(d).padStart(2, '0');
        cdHours.textContent = String(h).padStart(2, '0');
        cdMins.textContent = String(m).padStart(2, '0');
        cdSecs.textContent = String(s).padStart(2, '0');
      };
      tick();
      setInterval(tick, 1000);
    }

    const notifyForm = document.getElementById('coming-soon-form');
    if (notifyForm) {
      bindValidatedForm(notifyForm, (fields) => {
        window.BuildSphereToast('Alert Confirmed', `${fields.email} will be notified upon BuildSphere Nexus launch.`, 'success');
        notifyForm.reset();
      });
    }

    // 404 Quick Page Search
    const routeSearch = document.getElementById('route-search');
    const routeLinks = document.querySelectorAll('[data-route-item]');
    if (routeSearch && routeLinks.length) {
      routeSearch.addEventListener('input', (e) => {
        const q = e.target.value.trim().toLowerCase();
        routeLinks.forEach((item) => {
          item.style.display = !q || item.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
      });
    }
  }

  /* ========================================================================
     12. Reusable Form Validation Helper
     ======================================================================== */
  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  function bindValidatedForm(form, onSuccess) {
    form.setAttribute('novalidate', 'true');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const values = {};

      form.querySelectorAll('.form-group').forEach((g) => g.classList.remove('has-error'));
      form.querySelectorAll('.form-control').forEach((c) => c.classList.remove('is-invalid', 'is-valid'));

      const controls = form.querySelectorAll('input, select, textarea');
      controls.forEach((ctrl) => {
        const name = ctrl.name || ctrl.id;
        const group = ctrl.closest('.form-group');

        if (ctrl.type === 'checkbox') {
          values[name] = ctrl.checked;
          if (ctrl.hasAttribute('required') && !ctrl.checked) {
            valid = false;
            if (group) group.classList.add('has-error');
          }
          return;
        }

        const val = ctrl.value.trim();
        values[name] = val;

        if (ctrl.hasAttribute('required') && !val) {
          valid = false;
          ctrl.classList.add('is-invalid');
          if (group) group.classList.add('has-error');
          return;
        }

        if (ctrl.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          valid = false;
          ctrl.classList.add('is-invalid');
          if (group) group.classList.add('has-error');
          return;
        }

        if (ctrl.type === 'tel' && val && val.replace(/\D/g, '').length < 7) {
          valid = false;
          ctrl.classList.add('is-invalid');
          if (group) group.classList.add('has-error');
          return;
        }

        if (ctrl.minLength > 0 && val && val.length < ctrl.minLength) {
          valid = false;
          ctrl.classList.add('is-invalid');
          if (group) group.classList.add('has-error');
          return;
        }

        if (val) ctrl.classList.add('is-valid');
      });

      if (!valid) {
        window.BuildSphereToast('Validation Required', 'Please review the highlighted fields before submitting.', 'error');
        const firstInvalid = form.querySelector('.is-invalid, .has-error input');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      onSuccess(values);
    });
  }

  /* ========================================================================
     13. Interactive Construction Tools:
         Blueprint X-Ray Explorer, Split Comparison Slider, Concrete/Steel Calculator
     ======================================================================== */
  function initBlueprintXray() {
    const shell = document.getElementById('blueprint-xray');
    if (!shell) return;

    const stage = shell.querySelector('#xray-stage');
    const toggleBtn = shell.querySelector('#xray-mode-toggle');
    const btns = shell.querySelectorAll('[data-xray-layer]');
    const layers = shell.querySelectorAll('[data-xray-group]');
    const titleEl = shell.querySelector('#xray-info-title');
    const codeEl = shell.querySelector('#xray-info-code');
    const descEl = shell.querySelector('#xray-info-desc');
    const specA = shell.querySelector('#xray-spec-a');
    const specB = shell.querySelector('#xray-spec-b');

    const layerData = {
      substructure: {
        code: 'LAYER 01 // SUBSTRUCTURE & PILING',
        title: 'Deep Bedrock Caissons & Diaphragm Slurry Walls',
        desc: 'Epoxy-coated Grade-60 rebar cages embedded inside 78m drilled caissons and post-tensioned mat foundations designed for zero groundwater seepage.',
        specA: '85 MPa Silica Concrete',
        specB: '78m Max Bedrock Socket'
      },
      steel: {
        code: 'LAYER 02 // COMPOSITE STEEL CORE',
        title: 'AISC Wide-Flange I-Beams & Seismic Outriggers',
        desc: 'High-ductility lateral belt trusses and perimeter moment frames modeled to LOD-400 BIM fabrication accuracy with bolted shear gussets.',
        specA: '420 MPa Yield Steel',
        specB: '0.02% Laser Plumb Tolerance'
      },
      masonry: {
        code: 'LAYER 03 // CONCRETE SLABS & BRICK ENVELOPE',
        title: 'Thermal Cavity Brickwork & Post-Tensioned Decks',
        desc: 'Running-bond architectural masonry infill paired with slag-blended acoustic floor slabs reducing operational HVAC loads by 38%.',
        specA: '-34% Embodied CO₂ Mix',
        specB: 'STC 62 Acoustic Isolation'
      },
      crane: {
        code: 'LAYER 04 // CRANE RIGGING & HOISTING',
        title: 'Luffing-Jib Tower Cranes & Concrete Boom Pumps',
        desc: 'Regenerative electric tower cranes equipped with anti-collision radar and 63m articulated concrete boom lines for vertical core pours.',
        specA: '64 Ton Peak Hoist',
        specB: '180 m³/hr Concrete Feed'
      }
    };

    function activateLayer(key) {
      const info = layerData[key];
      if (!info) return;
      btns.forEach((b) => b.classList.toggle('is-active', b.dataset.xrayLayer === key));
      layers.forEach((l) => l.classList.toggle('is-active', l.dataset.xrayGroup === key));
      if (codeEl) codeEl.textContent = info.code;
      if (titleEl) titleEl.textContent = info.title;
      if (descEl) descEl.textContent = info.desc;
      if (specA) specA.textContent = info.specA;
      if (specB) specB.textContent = info.specB;
    }

    btns.forEach((b) => b.addEventListener('click', () => activateLayer(b.dataset.xrayLayer)));
    layers.forEach((l) => l.addEventListener('click', () => activateLayer(l.dataset.xrayGroup)));

    if (toggleBtn && stage) {
      toggleBtn.addEventListener('click', () => {
        const active = stage.classList.toggle('is-blueprint');
        toggleBtn.setAttribute('aria-pressed', String(active));
        toggleBtn.textContent = active ? 'Standard Elevation View' : 'Blueprint X-Ray View';
      });
    }
  }

  function initCompareSlider() {
    document.querySelectorAll('[data-compare-slider]').forEach((wrap) => {
      const blueprintLayer = wrap.querySelector('.compare-layer--blueprint');
      const divider = wrap.querySelector('.compare-divider');
      if (!blueprintLayer || !divider) return;

      let pct = 50;
      let dragging = false;

      function applyPct(next) {
        pct = Math.min(94, Math.max(6, next));
        const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
        divider.style.left = `${pct}%`;
        blueprintLayer.style.clipPath = isRtl
          ? `inset(0 0 0 ${100 - pct}%)`
          : `inset(0 ${100 - pct}% 0 0)`;
        wrap.setAttribute('aria-valuenow', String(Math.round(pct)));
        const pctBadge = document.getElementById('h2-compare-pct');
        if (pctBadge) pctBadge.textContent = `BLUEPRINT ${Math.round(pct)}% // AS-BUILT ${100 - Math.round(pct)}%`;
      }

      function updateFromClientX(clientX) {
        const rect = wrap.getBoundingClientRect();
        const rel = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
        applyPct(rel);
      }

      wrap.addEventListener('pointerdown', (e) => {
        dragging = true;
        wrap.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      });

      wrap.addEventListener('pointermove', (e) => {
        if (dragging) updateFromClientX(e.clientX);
      });

      wrap.addEventListener('pointerup', () => { dragging = false; });
      wrap.addEventListener('pointercancel', () => { dragging = false; });

      wrap.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') applyPct(pct - 4);
        if (e.key === 'ArrowRight') applyPct(pct + 4);
      });

      window.addEventListener('buildsphere:dirchange', () => applyPct(pct));
      applyPct(50);
    });
  }

  function initMaterialCalculator() {
    const calc = document.getElementById('material-calculator');
    if (!calc) return;

    const areaInput = calc.querySelector('#calc-area');
    const areaDisplay = calc.querySelector('#calc-area-val');
    const gradeSelect = calc.querySelector('#calc-grade');
    const classSelect = calc.querySelector('#calc-class');

    const outConcrete = calc.querySelector('#out-concrete');
    const outTrucks = calc.querySelector('#out-trucks');
    const outSteel = calc.querySelector('#out-steel');
    const outBricks = calc.querySelector('#out-bricks');
    const outCarbon = calc.querySelector('#out-carbon');
    const quoteBridge = calc.querySelector('#calc-quote-link');

    function recompute() {
      const area = Number(areaInput?.value || 25000);
      const gradeFactor = parseFloat(gradeSelect?.value || '1.0');
      const [steelPerSqm, brickPerSqm, concreteDepth, catLabel] = (classSelect?.value || '0.09|42|0.42|Commercial High-Rise').split('|');

      const concreteM3 = Math.round(area * parseFloat(concreteDepth) * gradeFactor);
      const mixerTrucks = Math.ceil(concreteM3 / 9);
      const rebarTons = Math.round(area * parseFloat(steelPerSqm));
      const brickUnits = Math.round(area * parseFloat(brickPerSqm));
      const co2Saved = Math.round(concreteM3 * (gradeFactor > 1.05 ? 0.14 : 0.09));

      if (areaDisplay) areaDisplay.textContent = `${area.toLocaleString()} m²`;
      if (outConcrete) outConcrete.textContent = `${concreteM3.toLocaleString()} m³`;
      if (outTrucks) outTrucks.textContent = `${mixerTrucks.toLocaleString()} Mixer Loads`;
      if (outSteel) outSteel.textContent = `${rebarTons.toLocaleString()} MT`;
      if (outBricks) outBricks.textContent = `${brickUnits.toLocaleString()} Units`;
      if (outCarbon) outCarbon.textContent = `-${co2Saved.toLocaleString()} tCO₂e Saved`;

      if (quoteBridge) {
        const params = new URLSearchParams({
          area: String(area),
          unit: 'sq m',
          cat: catLabel
        });
        quoteBridge.href = `request-quote.html?${params.toString()}`;
      }
    }

    [areaInput, gradeSelect, classSelect].forEach((el) => {
      if (el) {
        el.addEventListener('input', recompute);
        el.addEventListener('change', recompute);
      }
    });
    recompute();
  }

  /* ========================================================================
     14. Privacy, Terms & Architectural Sitemap Modules
     ======================================================================== */
  function initLegalPages() {
    // 1. Live LocalStorage Preference Inspector on Privacy Policy
    const inspector = document.getElementById('privacy-inspector');
    if (inspector) {
      const themeEl = document.getElementById('pref-theme-status');
      const dirEl = document.getElementById('pref-dir-status');
      const resetBtn = document.getElementById('reset-prefs-btn');

      function refreshInspector() {
        const storedTheme = localStorage.getItem('buildsphere_theme');
        const storedDir = localStorage.getItem('buildsphere_dir');
        const activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const activeDir = document.documentElement.getAttribute('dir') || 'ltr';

        if (themeEl) {
          themeEl.textContent = storedTheme
            ? `${storedTheme.toUpperCase()} (Stored)`
            : `${activeTheme.toUpperCase()} (Default)`;
        }
        if (dirEl) {
          dirEl.textContent = storedDir
            ? `${storedDir.toUpperCase()} (Stored)`
            : `${activeDir.toUpperCase()} (Default)`;
        }
      }

      if ('MutationObserver' in window) {
        const attrObs = new MutationObserver(refreshInspector);
        attrObs.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['data-theme', 'dir']
        });
      } else {
        document.addEventListener('click', (e) => {
          if (e.target.closest('[data-theme-toggle]') || e.target.closest('[data-dir-toggle]')) {
            setTimeout(refreshInspector, 25);
          }
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (document.documentElement.getAttribute('data-theme') === 'dark') {
            document.querySelector('[data-theme-toggle]')?.click();
          }
          if (document.documentElement.getAttribute('dir') === 'rtl') {
            document.querySelector('[data-dir-toggle]')?.click();
          }
          localStorage.removeItem('buildsphere_theme');
          localStorage.removeItem('buildsphere_dir');
          refreshInspector();
          window.BuildSphereToast('Storage Cleared', 'Browser theme and layout preferences were reset to defaults.', 'success');
        });
      }

      refreshInspector();
    }

    // 2. Data Rights Request Form on Privacy Policy
    const privacyForm = document.getElementById('privacy-request-form');
    if (privacyForm) {
      bindValidatedForm(privacyForm, (fields) => {
        const alertEl = document.getElementById('privacy-form-alert');
        const refId = `BS-DPO-${Math.floor(10000 + Math.random() * 89999)}`;
        if (alertEl) {
          alertEl.className = 'form-alert form-alert--success is-visible';
          alertEl.innerHTML = `<strong>Request Logged (${refId}):</strong> Thank you, ${escapeHtml(fields.requesterName)}. Your ${escapeHtml(fields.requestType)} enquiry has been assigned to the BuildSphere Data Compliance Desk.`;
        }
        window.BuildSphereToast('Governance Request Logged', `Compliance ticket ${refId} queued for review.`, 'success');
        privacyForm.reset();
      });
    }

    // 3. Sticky Legal Table of Contents Active Highlighting
    const tocLinks = Array.from(document.querySelectorAll('.legal-toc__list a[href^="#"]'));
    if (tocLinks.length) {
      const clauses = tocLinks
        .map((lnk) => document.querySelector(lnk.getAttribute('href')))
        .filter(Boolean);

      tocLinks.forEach((lnk) => {
        lnk.addEventListener('click', () => {
          tocLinks.forEach((a) => a.classList.remove('is-active'));
          lnk.classList.add('is-active');
        });
      });

      if ('IntersectionObserver' in window && clauses.length) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const id = `#${entry.target.id}`;
                tocLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
              }
            });
          },
          { rootMargin: '-22% 0px -65% 0px' }
        );
        clauses.forEach((c) => obs.observe(c));
      }
    }
  }

  function initSitemapPage() {
    const grid = document.getElementById('sitemap-grid');
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.sitemap-card'));
    const filterBtns = document.querySelectorAll('[data-sitemap-filter]');
    const searchInput = document.getElementById('sitemap-search');
    const countLabel = document.getElementById('sitemap-count');
    const emptyState = document.getElementById('sitemap-empty');

    let activeCat = 'all';
    let query = '';

    function applySitemapFilter() {
      let visibleCards = 0;
      let visibleLinks = 0;

      cards.forEach((card) => {
        const cat = card.dataset.sitemapCat || '';
        const matchesCat = activeCat === 'all' || cat === activeCat;
        const links = Array.from(card.querySelectorAll('.sitemap-links a'));
        let matchedCardLinks = 0;

        links.forEach((lnk) => {
          const hit = !query || lnk.textContent.toLowerCase().includes(query) || (card.dataset.tags || '').toLowerCase().includes(query);
          lnk.style.display = hit ? '' : 'none';
          if (hit) matchedCardLinks++;
        });

        const showCard = matchesCat && matchedCardLinks > 0;
        card.style.display = showCard ? '' : 'none';
        if (showCard) {
          visibleCards++;
          visibleLinks += matchedCardLinks;
        }
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${visibleCards} Groups • ${visibleLinks} Destinations`;
      }
      if (emptyState) {
        emptyState.style.display = visibleCards === 0 ? 'block' : 'none';
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.sitemapFilter || 'all';
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        applySitemapFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        query = e.target.value.trim().toLowerCase();
        applySitemapFilter();
      });
    }

    applySitemapFilter();
  }

  function initHeroCommandModule() {
    const mod = document.getElementById('hero-command-module');
    if (!mod) return;

    const tabs = Array.from(mod.querySelectorAll('[data-hc-tab]'));
    const stageTitle = mod.querySelector('#hc-stage-title');
    const stageTag = mod.querySelector('#hc-stage-tag');
    const footStatus = mod.querySelector('#hc-foot-status');
    const metrics = [
      {
        val: mod.querySelector('#hc-m1-val'),
        lbl: mod.querySelector('#hc-m1-lbl'),
        fill: mod.querySelector('#hc-m1-fill')
      },
      {
        val: mod.querySelector('#hc-m2-val'),
        lbl: mod.querySelector('#hc-m2-lbl'),
        fill: mod.querySelector('#hc-m2-fill')
      },
      {
        val: mod.querySelector('#hc-m3-val'),
        lbl: mod.querySelector('#hc-m3-lbl'),
        fill: mod.querySelector('#hc-m3-fill')
      }
    ];

    const profiles = {
      structural: {
        title: 'SUPERTALL CORE // SEISMIC DIAGRID RIG',
        tag: 'LOD-400 BIM ACTIVE',
        foot: 'CORE SLIP-FORMING • WIND-TUNNEL DAMPED',
        items: [
          { v: '$18.4B+', l: 'Delivered EPC Value', pct: '92%' },
          { v: '99.4%', l: 'On-Schedule Delivery', pct: '99%' },
          { v: '0.08', l: 'Zero-Harm TRIR Score', pct: '96%' }
        ]
      },
      civil: {
        title: 'CABLE-STAYED SPANS // SUBSURFACE PILING',
        tag: '85 MPa MIX TELEMETRY',
        foot: 'GEOTECH CPT SENSOR ARRAY ONLINE',
        items: [
          { v: '1,400 km', l: 'Highway & Transit', pct: '88%' },
          { v: '120m', l: 'Max Caisson Depth', pct: '84%' },
          { v: '-34%', l: 'Slag Carbon Cut', pct: '78%' }
        ]
      },
      fleet: {
        title: '420+ HEAVY CRANES // LASER EXCAVATION',
        tag: 'TIER-4 TELEMATICS',
        foot: 'OWNED PLANT & BATCHING FLEET READY',
        items: [
          { v: '420+', l: 'Owned Heavy Units', pct: '94%' },
          { v: '±2 mm', l: '3D Paving Tolerance', pct: '98%' },
          { v: '24/7', l: 'Site Lab NDT QA', pct: '90%' }
        ]
      }
    };

    const keys = Object.keys(profiles);
    let currentIdx = 0;
    let cycleTimer = null;

    function applyProfile(key) {
      const data = profiles[key];
      if (!data) return;
      currentIdx = Math.max(0, keys.indexOf(key));

      tabs.forEach((btn) => {
        const active = btn.dataset.hcTab === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      if (stageTitle) stageTitle.textContent = data.title;
      if (stageTag) stageTag.textContent = data.tag;
      if (footStatus) footStatus.textContent = data.foot;

      data.items.forEach((item, idx) => {
        const slot = metrics[idx];
        if (!slot) return;
        if (slot.val) slot.val.textContent = item.v;
        if (slot.lbl) slot.lbl.textContent = item.l;
        if (slot.fill) slot.fill.style.width = item.pct;
      });
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyProfile(btn.dataset.hcTab);
      });
    });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function startCycle() {
      if (prefersReduced || cycleTimer) return;
      cycleTimer = setInterval(() => {
        const nextKey = keys[(currentIdx + 1) % keys.length];
        applyProfile(nextKey);
      }, 5200);
    }

    function stopCycle() {
      if (cycleTimer) {
        clearInterval(cycleTimer);
        cycleTimer = null;
      }
    }

    mod.addEventListener('mouseenter', stopCycle);
    mod.addEventListener('focusin', stopCycle);
    mod.addEventListener('mouseleave', startCycle);
    mod.addEventListener('focusout', startCycle);

    applyProfile('structural');
    startCycle();
  }

  function initProjectsAtlas() {
    const atlas = document.getElementById('proj-atlas');
    if (!atlas) return;

    const btns = Array.from(atlas.querySelectorAll('[data-atlas-sector]'));
    const tagEl = atlas.querySelector('#atlas-stage-tag');
    const titleEl = atlas.querySelector('#atlas-stage-title');
    const descEl = atlas.querySelector('#atlas-stage-desc');
    const barEl = atlas.querySelector('#atlas-stage-bar');
    const barLblEl = atlas.querySelector('#atlas-stage-bar-lbl');
    const m1v = atlas.querySelector('#atlas-m1-v');
    const m1l = atlas.querySelector('#atlas-m1-l');
    const m2v = atlas.querySelector('#atlas-m2-v');
    const m2l = atlas.querySelector('#atlas-m2-l');
    const m3v = atlas.querySelector('#atlas-m3-v');
    const m3l = atlas.querySelector('#atlas-m3-l');

    const sectors = {
      civil: {
        tag: 'CORRIDOR 01 // MARINE & BRIDGE WORKS',
        title: 'Estuary Spans & Deep Bedrock Piling Telemetry',
        desc: '1,840m balanced-cantilever steel-box decks supported on 78m chloride-resistant silica-fume caissons with 420 active fiber-optic strain nodes.',
        pct: '98%',
        pctText: '98% Telemetry Sync • 38 Spans Active',
        m1: ['1,840m', 'Peak Bridge Envelope'],
        m2: ['78m', 'Rock Socket Depth'],
        m3: ['100%', 'Zero Maritime Closure']
      },
      commercial: {
        tag: 'CORRIDOR 02 // SUPERTALL & CIVIC TOWERS',
        title: 'Jump-Formed Cores & Unitized Curtain Fabrication',
        desc: '45-story LEED Platinum high-rise cores climbing on 4.2-day floor cycles using 85 MPa self-consolidating concrete and tuned wind mass dampers.',
        pct: '92%',
        pctText: '92% Critical-Path Compliance • Block 14',
        m1: ['4.2 Days', 'Per Floor Cycle'],
        m2: ['6,420', 'Curtain Wall Modules'],
        m3: ['85 MPa', 'Core Compressive Strength']
      },
      transit: {
        tag: 'CORRIDOR 03 // RAIL & EXPRESS CORRIDORS',
        title: 'Overhead Gantry Launching & 3D Polymer Paving',
        desc: '14.6km twin-track freight viaducts and four-level braided expressway interchanges erected with ±2mm automated 3D paving tolerances.',
        pct: '95%',
        pctText: '95% Live Corridor Safety • M4/M9 Link',
        m1: ['14.6 km', 'Elevated Rail Viaduct'],
        m2: ['±2 mm', '3D Screed Tolerance'],
        m3: ['-62%', 'Freight Commute Delay']
      },
      clean: {
        tag: 'CORRIDOR 04 // CLEAN-TECH & HYDRO WORKS',
        title: 'BIPV Microgrid Campuses & Hydro Turbine Spillways',
        desc: '160,000 m² super-flat robotic warehouse slabs (FF 85) crowned by 14.2 MWp rooftop solar arrays and low-clinker roller-compacted dams.',
        pct: '94%',
        pctText: '94% Decarbonized Mix Target •Cascade & Port',
        m1: ['14.2 MWp', 'On-Site Solar Array'],
        m2: ['FF 85', 'Laser-Screed Floor Slab'],
        m3: ['-34%', 'Embodied CO₂ Reduction']
      }
    };

    const keys = Object.keys(sectors);
    let activeIdx = 0;

    const applySector = (key) => {
      const s = sectors[key];
      if (!s) return;
      activeIdx = Math.max(0, keys.indexOf(key));
      btns.forEach((b) => {
        const hit = b.dataset.atlasSector === key;
        b.classList.toggle('is-active', hit);
        b.setAttribute('aria-pressed', String(hit));
      });
      if (tagEl) tagEl.textContent = s.tag;
      if (titleEl) titleEl.textContent = s.title;
      if (descEl) descEl.textContent = s.desc;
      if (barEl) barEl.style.width = s.pct;
      if (barLblEl) barLblEl.textContent = s.pctText;
      if (m1v) m1v.textContent = s.m1[0];
      if (m1l) m1l.textContent = s.m1[1];
      if (m2v) m2v.textContent = s.m2[0];
      if (m2l) m2l.textContent = s.m2[1];
      if (m3v) m3v.textContent = s.m3[0];
      if (m3l) m3l.textContent = s.m3[1];
    };

    btns.forEach((b) => b.addEventListener('click', () => applySector(b.dataset.atlasSector)));

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = prefersReduced ? null : setInterval(() => {
      applySector(keys[(activeIdx + 1) % keys.length]);
    }, 6400);

    atlas.addEventListener('mouseenter', () => { if (timer) { clearInterval(timer); timer = null; } });
    atlas.addEventListener('mouseleave', () => {
      if (!prefersReduced && !timer) {
        timer = setInterval(() => applySector(keys[(activeIdx + 1) % keys.length]), 6400);
      }
    });

    applySector('civil');
  }

  function initIndustriesConvergence() {
    const shell = document.getElementById('ind-synergy-matrix');
    if (!shell) return;

    const nodes = Array.from(shell.querySelectorAll('[data-orbit-node]'));
    const beams = Array.from(shell.querySelectorAll('[data-orbit-beam]'));
    const pins = Array.from(shell.querySelectorAll('[data-orbit-pin]'));
    const hubVal = shell.querySelector('#orbit-hub-val');
    const hubSub = shell.querySelector('#orbit-hub-sub');
    const liveCode = shell.querySelector('#orbit-live-code');
    const liveTitle = shell.querySelector('#orbit-live-title');
    const liveDesc = shell.querySelector('#orbit-live-desc');
    const m1v = shell.querySelector('#orbit-live-m1v');
    const m1l = shell.querySelector('#orbit-live-m1l');
    const m2v = shell.querySelector('#orbit-live-m2v');
    const m2l = shell.querySelector('#orbit-live-m2l');

    const orbitData = {
      residential: {
        hubVal: '4.2d',
        hubSub: 'Slip-Form Floor Cycle',
        code: 'CONVERGENCE NODE 01 // RESIDENTIAL TOWERS',
        title: 'Mixed-Use High-Rise Over Active Transit Concourses',
        desc: 'Jump-formed shear cores and acoustic neoprene transfer pads engineered directly above pressurized suburban rail tunnels without vibration coupling.',
        m1: ['STC 64', 'Acoustic Slab Isolation'],
        m2: ['LEED Plat', 'District Thermal Loop']
      },
      commercial: {
        hubVal: '85 MPa',
        hubSub: 'Core Column Compression',
        code: 'CONVERGENCE NODE 02 // COMMERCIAL ATRIA',
        title: 'Long-Span Diagrid Stiffness With Automated Facades',
        desc: 'High-strength composite columns, tensioned glass roofs, and BIM-linked smart chilled beams synchronized before curtain wall crane lifts.',
        m1: ['92 m', 'Column-Free Span'],
        m2: ['-41%', 'Operational Envelope Gain']
      },
      hyperscale: {
        hubVal: 'FF 85',
        hubSub: 'Robotic Screed Tolerance',
        code: 'CONVERGENCE NODE 03 // HYPERSCALE & CLEAN TECH',
        title: 'Zero-Harmonic Cleanroom Slabs & Dual-Feed Microgrids',
        desc: 'Laser-levelled steel-fiber concrete decks, Tier-IV liquid cooling trenches, and 14 MW rooftop PV arrays commissioned to continuous N+2 redundancy.',
        m1: ['14.2 MW', 'Clean Microgrid Bus'],
        m2: ['Tier IV', 'Uptime Fault Isolation']
      },
      mobility: {
        hubVal: '±2 mm',
        hubSub: '3D Millimeter Paving',
        code: 'CONVERGENCE NODE 04 // BRIDGES & CORRIDORS',
        title: 'Nocturnal Segmental Bridge Launches Over Live Highways',
        desc: 'Match-cast post-tensioned box girders glided on motorized launching gantries overnight while keeping 100% arterial daytime throughput intact.',
        m1: ['120 Yrs', 'AASHTO Seismic Life'],
        m2: ['Zero', 'Daytime Lane Closures']
      },
      civic: {
        hubVal: '100%',
        hubSub: 'Sovereign Audit Clearance',
        code: 'CONVERGENCE NODE 05 // DEFENSE & CIVIC ASSETS',
        title: 'Blast-Hardened Civic Complexes & Secure Data Vaults',
        desc: 'EMP-shielded reinforced perimeter shells, seismic base isolators, and air-gapped facility telemetry built to federal and hospital continuity codes.',
        m1: ['FM App', 'Hardened Fire Suppression'],
        m2: ['ISO 19650', 'Federated As-Built Twin']
      },
      hydro: {
        hubVal: '34 m',
        hubSub: 'Diaphragm Wall Depth',
        code: 'CONVERGENCE NODE 06 // METRO & HYDRO UTILITIES',
        title: 'Deep TBM Portal Shafts & Spillway Concrete Hydration Control',
        desc: 'Post-cooled low-clinker mass pours, secant pile cofferdams, and automated piezometer arrays holding sub-millimeter embankment drift.',
        m1: ['1.8B L/d', 'Peak Treatment Capacity'],
        m2: ['Envision', 'Platinum Flood Resiliency']
      }
    };

    const keys = Object.keys(orbitData);
    let activeOrbitIdx = 0;

    const selectOrbitNode = (key) => {
      const item = orbitData[key];
      if (!item) return;
      activeOrbitIdx = Math.max(0, keys.indexOf(key));

      nodes.forEach((n) => {
        const isHit = n.dataset.orbitNode === key;
        n.classList.toggle('is-active', isHit);
        n.setAttribute('aria-pressed', String(isHit));
      });

      beams.forEach((b) => {
        b.classList.toggle('is-active', b.dataset.orbitBeam === key);
      });
      pins.forEach((p) => {
        p.classList.toggle('is-active', p.dataset.orbitPin === key);
      });

      if (hubVal) hubVal.textContent = item.hubVal;
      if (hubSub) hubSub.textContent = item.hubSub;
      if (liveCode) liveCode.textContent = item.code;
      if (liveTitle) liveTitle.textContent = item.title;
      if (liveDesc) liveDesc.textContent = item.desc;
      if (m1v) m1v.textContent = item.m1[0];
      if (m1l) m1l.textContent = item.m1[1];
      if (m2v) m2v.textContent = item.m2[0];
      if (m2l) m2l.textContent = item.m2[1];
    };

    nodes.forEach((btn) => {
      btn.addEventListener('click', () => selectOrbitNode(btn.dataset.orbitNode));
    });

    // Horizontal 4-panel flex-expand panorama strips
    const fins = Array.from(shell.querySelectorAll('[data-ind-fin]'));
    const activateFin = (targetFin) => {
      fins.forEach((fin) => {
        const hit = fin === targetFin;
        fin.classList.toggle('is-active', hit);
        fin.setAttribute('aria-expanded', String(hit));
      });
    };

    fins.forEach((fin) => {
      fin.addEventListener('click', () => activateFin(fin));
    });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = prefersReduced ? null : setInterval(() => {
      selectOrbitNode(keys[(activeOrbitIdx + 1) % keys.length]);
    }, 5800);

    shell.addEventListener('mouseenter', () => {
      if (timer) { clearInterval(timer); timer = null; }
    });
    shell.addEventListener('mouseleave', () => {
      if (!prefersReduced && !timer) {
        timer = setInterval(() => selectOrbitNode(keys[(activeOrbitIdx + 1) % keys.length]), 5800);
      }
    });

    selectOrbitNode('residential');
    if (fins.length) activateFin(fins[0]);
  }

  /* ========================================================================
     15. Initialize Page Modules
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initHome2();
    initProjectsFilter();
    initProjectsAtlas();
    initIndustriesConvergence();
    initServiceDetails();
    initProjectDetails();
    initLightboxAndModals();
    initEquipmentFilter();
    initBlogFilter();
    initBlogDetails();
    initContactPage();
    initPricingPage();
    initQuotePage();
    initAuthPages();
    initStatusPages();
    initBlueprintXray();
    initCompareSlider();
    initMaterialCalculator();
    initLegalPages();
    initSitemapPage();
    initHeroCommandModule();
  });
})();
