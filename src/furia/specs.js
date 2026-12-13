// Vehicle type tables: body proportions (metres, car faces local +Z, origin on the ground at the
// centre of the footprint), handling numbers, and the paint colours.
// All designs are original: no real makes, badges or logos.

const SEDAN = {
  style: 'sedan', L: 4.8, W: 1.85, H: 1.45, wb: 2.85, fo: 0.93, wr: 0.335, tw: 0.235, yb: 0.17,
  noseH: 0.8, cowlZ: 1.0, cowlH: 0.95, beltRear: 0.985, wsTopZ: 0.27, peakZ: -0.2, roofEndZ: -1.0, rwBaseZ: -1.74, tailH: 0.955,
  crownHood: 0.075, crownDeck: 0.045, crownRoof: 0.05, tumble: 0.37, barrel: 0.035, tipF: 0.72, tipR: 0.76, noseR: 0.45, tailR: 0.4,
  noseRoll: 0.62, noseDrop: 0.7, noseBulge: 0.1, tailBulge: 0.05,
  bPillarZ: -0.03, sideGlassRear: -1.34, doors: 4, rim: 'alloy', spokes: 10, mass: 1550,
};

export const SPECS = {
  sedan: SEDAN,
  taxi: { ...SEDAN, style: 'taxi', rim: 'steelcap', fixedColor: 12 },
  cruiser: { ...SEDAN, style: 'cruiser', H: 1.46, rim: 'steel', fixedColor: 13, police: true, mass: 1750 },
  hatch: {
    style: 'hatch', L: 4.25, W: 1.8, H: 1.47, wb: 2.62, fo: 0.87, wr: 0.325, tw: 0.225, yb: 0.165,
    noseH: 0.79, cowlZ: 0.86, cowlH: 0.95, beltRear: 1.03, wsTopZ: 0.14, peakZ: -0.3, roofEndZ: -1.5, rwBaseZ: -1.99, tailH: 1.0,
    crownHood: 0.07, crownDeck: 0.02, crownRoof: 0.05, tumble: 0.36, barrel: 0.035, tipF: 0.72, tipR: 0.78, noseR: 0.44, tailR: 0.34,
    noseRoll: 0.58, noseDrop: 0.72, noseBulge: 0.09, tailBulge: 0.04,
    bPillarZ: -0.12, sideGlassRear: -1.52, doors: 4, rim: 'alloy', spokes: 5, mass: 1320,
  },
  suv: {
    style: 'suv', L: 4.78, W: 1.93, H: 1.72, wb: 2.8, fo: 0.9, wr: 0.385, tw: 0.26, yb: 0.235,
    noseH: 0.93, cowlZ: 0.98, cowlH: 1.115, beltRear: 1.17, wsTopZ: 0.3, peakZ: -0.4, roofEndZ: -1.86, rwBaseZ: -2.26, tailH: 1.14,
    crownHood: 0.065, crownDeck: 0.02, crownRoof: 0.05, tumble: 0.3, barrel: 0.03, tipF: 0.7, tipR: 0.8, noseR: 0.46, tailR: 0.3,
    noseRoll: 0.46, noseDrop: 0.8, noseBulge: 0.075, tailBulge: 0.035,
    bPillarZ: -0.05, sideGlassRear: -1.8, doors: 4, rim: 'alloy', spokes: 6, cladding: true, rails: true, mass: 1950,
  },
  pickup: {
    style: 'pickup', L: 5.45, W: 1.96, H: 1.83, wb: 3.45, fo: 0.95, wr: 0.4, tw: 0.27, yb: 0.27,
    noseH: 1.03, cowlZ: 1.22, cowlH: 1.2, beltRear: 1.23, wsTopZ: 0.6, peakZ: 0.05, roofEndZ: -0.56, rwBaseZ: -0.74, tailH: 1.22,
    crownHood: 0.06, crownDeck: 0.0, crownRoof: 0.045, tumble: 0.26, barrel: 0.02, tipF: 0.74, tipR: 0.86, noseR: 0.4, tailR: 0.16,
    noseRoll: 0.4, noseDrop: 0.85, noseBulge: 0.06,
    bPillarZ: 0.28, sideGlassRear: -0.52, doorRearZ: -0.66, doors: 4, rim: 'alloy', spokes: 6, cladding: true, bed: true, mass: 2300,
  },
};
