const rows = [
 [
  "SEA-07",
  "Ships that recorded each other",
  "Ready",
  "Dutch and British logs describe the same encounter in 1814. Separately, 254 HMS Badger dates appear 11 days early in CLIWOC 2.1."
 ],
 [
  "SEA-06",
  "Dutch voyage chronology",
  "Ready",
  "24 voyages have dates out of order. Two alternative dates match the Dutch National Archives."
 ],
 [
  "SEA-05",
  "Searching magnetic survey tracks",
  "Parked",
  "Of 1,870 chart features checked, none came within 1 km of a sampled magnetic track."
 ],
 [
  "INV-05",
  "Asian shore crab record quality",
  "Closed",
  "All 600 linked observations retained Research Grade status."
 ],
 [
  "ART-07",
  "Two Cleveland swords",
  "Ready",
  "The 1924 blade length matches the modern overall length exactly for 1923.1069. Two records also raise a material question."
 ],
 [
  "AST-07",
  "Subaru · two further five-night links",
  "Ready",
  "Both Subaru links predict omitted nights within one arcsecond. Of 289 comparisons, 28 involving 21 possible known objects remain open."
 ],
 [
  "AST-03",
  "W133 · Submitted to the MPC",
  "Waiting",
  "I submitted a proposed link between 39 positions across nine nights. Its official status remains open."
 ],
 [
  "SEA-01",
  "The lost ship København",
  "Waiting",
  "Some sailing scenarios reach Tristan da Cunha. The reported sighting may have been Ponape. Both Åland and Danish archive enquiries were sent."
 ],
 [
  "ART-04",
  "Susanna and the Elders",
  "Ready",
  "The 1789 description includes a landscape. The 801 livres valuation does not establish a sale. Another panel shares the proportions."
 ],
 [
  "AST-04",
  "W120 · Submitted to the MPC",
  "Waiting",
  "21 additional images support the proposed orbit. I submitted the identification for review."
 ],
 [
  "AST-06",
  "Subaru · three submitted to the MPC",
  "Waiting",
  "I submitted three proposed links covering 86 measurements from January 2015."
 ],
 [
  "OCE-07",
  "Mayotte fish census · 2021 or 2023?",
  "Ready",
  "603 fish rows have conflicting years. The same 603 IDs carry 2021 in both OBIS and GBIF."
 ],
 [
  "INV-04",
  "Mediterranean ferry surveys",
  "Ready",
  "89 turtle absence intervals were rearranged. Eight cetacean samples fit another survey line in time and space."
 ],
 [
  "BIO-05",
  "Sharks in Scottish fisheries reports",
  "Ready",
  "An 1885 angelshark account and two 1886 Greenland sharks surfaced in historical reports. A museum register supports a possible 1904 specimen link."
 ],
 [
  "AST-05",
  "Earlier survey nights, 2021–24",
  "Ready",
  "Three short arcs have 43 isolated positions. No reserved-night recovery."
 ],
 [
  "ART-01",
  "Vignon and the Marin sale",
  "Ready",
  "Two 1779 entries under Vignion lack measurements. The 1790 panel matches the subject and size, but the first name differs."
 ],
 [
  "SEA-04",
  "SS Feltria and magnetic surveys",
  "Ready",
  "Two Irish inventories put Feltria 7.6 km apart. The terrain survey found no confirmed new wreck."
 ],
 [
  "ARC-02",
  "Archaeology in terrain maps",
  "Parked",
  "17 of 20 known Dutch mounds appeared among the five highest peaks. Even the strictest height threshold flagged 9 of 20 comparison areas."
 ],
 [
  "ART-06",
  "Reuniting museum paintings",
  "Ready",
  "143 additional Met pairs passed the screening rule. Two Guardi matches tie in size."
 ],
 [
  "INV-03",
  "Medway shell records",
  "Ready",
  "A 1909 Cleethorpes shell report predates nearby GBIF results by 100 years."
 ],
 [
  "AST-02",
  "Five new asteroid links",
  "Ready",
  "Five four-night links recovered a reserved night. All 90 positions were isolated at the last check. These are proposed identifications."
 ],
 [
  "OCE-04",
  "Australian bass tracking",
  "Ready",
  "I found a group of unusual temperature readings and am checking how the tags were calibrated."
 ],
 [
  "OCE-02",
  "Antarctic seal dives",
  "Blocked",
  "Six dives exceed mapped depths. A 4.65 km position shift could explain the discrepancy."
 ],
 [
  "LEN-02",
  "Gravitational lens search",
  "Ready",
  "All 1,000 fields screened. Euclid supplied 892 and the Legacy Surveys covered 108 at lower resolution. No new lens confirmed."
 ],
 [
  "AST-01",
  "First eight asteroid submissions",
  "Waiting",
  "Eight suggested identifications uploaded. No designation decision recorded in this snapshot."
 ],
 [
  "BIO-01",
  "Giant viruses in sponge collections",
  "Waiting",
  "The specimen identity and publication history are still under review."
 ],
 [
  "BIO-02",
  "Moth chromosome records",
  "Waiting",
  "Two unusual chromosome labels prompted a review. One record was already being revised."
 ],
 [
  "INV-01",
  "Marine invasions at ports",
  "Waiting",
  "A data provider confirmed that dates and locations had been mixed up in a superseded release."
 ],
 [
  "SEA-02",
  "Dorchester and the 1857 storm",
  "Waiting",
  "Two passenger log manuscripts may describe the voyage. The cause of the loss remains open."
 ],
 [
  "ART-02",
  "Marin virtual collection",
  "Ready",
  "677 catalogue entries mapped. Five museum objects documented. The provisional total is 775."
 ],
 [
  "ART-03",
  "Jordaens & Vignon provenance",
  "Blocked",
  "INHA provided an on-site consultation link. Both ownership histories remain unproven."
 ],
 [
  "INV-02",
  "Invasive crab specimens",
  "Ready",
  "No early specimens in either GBIF search. British collections had weak coverage even after the first report."
 ],
 [
  "OCE-03",
  "Whale sightings & sonar",
  "Ready",
  "Four more unique sightings support the seven-hour correction."
 ],
 [
  "LEN-01",
  "Galaxy cluster 141",
  "Blocked",
  "The southern streak is real. Its curvature and the absence of a secure counterimage leave lensing uncertain."
 ],
 [
  "EXO-02",
  "Long-period TESS transits",
  "Ready",
  "Revised search recovered 2 of 23 confirmed controls with frequent false alarms."
 ],
 [
  "SEA-03",
  "Chicora on Lake Michigan",
  "Blocked",
  "Two survey indexes returned no coverage for the search boxes. The indexes are incomplete."
 ],
 [
  "RAD-01",
  "Bat strikes & weather radar",
  "Ready",
  "Bat nights retained higher differential reflectivity after surface weather adjustment. The association is provisional."
 ],
 [
  "RAD-02",
  "Rocket launches & radio signals",
  "Blocked",
  "The Starship pattern remains exploratory. Broader fuel-based claims failed replication."
 ],
 [
  "ART-05",
  "Saturn woodcut editions",
  "Blocked",
  "Museums disagree on block count and attribution. Different impressions may explain the discrepancy."
 ],
 [
  "LUN-01",
  "Lunar cave entrances",
  "Parked",
  "Three views recovered a known pit. None of 65 flags in a 1.28 km² search warranted a new pit claim."
 ],
 [
  "ARC-01",
  "Genevois settlements",
  "Parked",
  "Drainage and valley sides explain the leading terrain patterns."
 ],
 [
  "MET-01",
  "The 1864 French fireball",
  "Parked",
  "The 24 September sighting remains unmatched. Bearings are inconclusive."
 ],
 [
  "SKY-01",
  "Disappearing stars",
  "Parked",
  "No plate group passed the strict screen. Wider registration performed like chance controls."
 ],
 [
  "SKY-02",
  "V448 Lac brightening",
  "Closed",
  "The century-long trend did not survive comparison-star checks."
 ],
 [
  "AUD-01",
  "Monterey Bay acoustic anomaly",
  "Parked",
  "67 additional files yielded no repeat of the unusual downsweep."
 ],
 [
  "EXO-01",
  "Short-period TESS planets",
  "Parked",
  "642 hosts screened. Neither leading signal supported another planet."
 ],
 [
  "MAR-01",
  "New Martian craters",
  "Parked",
  "36 repeat pairs registered. No convincing new impact."
 ],
 [
  "OCE-01",
  "Seal bathymetry baseline",
  "Parked",
  "First comparison of SO-ABBA dives with mapped depths."
 ],
 [
  "OCE-05",
  "Argo grounding events",
  "Closed",
  "Two apparent underwater mountains were sensor failures."
 ],
 [
  "OCE-06",
  "Shipping lanes & shoals",
  "Parked",
  "Traffic patterns explain the apparent gaps. No new shoal confirmed."
 ],
 [
  "MET-02",
  "Meteorites on weather radar",
  "Parked",
  "Three known falls recovered. No additional fall confirmed."
 ],
 [
  "GEO-01",
  "Volcanic clues in tree rings",
  "Closed",
  "Growth data did not locate the sources of unidentified eruptions."
 ],
 [
  "BIO-03",
  "Sussex striped shieldbugs",
  "Parked",
  "A Danehill nymph supports local reproduction. A single record cannot establish a lasting population."
 ],
 [
  "BIO-04",
  "Belgian herbarium records",
  "Parked",
  "A possible earlier riverbank voucher needs verification."
 ],
 [
  "ARC-03",
  "Medieval settlement records",
  "Parked",
  "A historical pilot examined doubtful English settlements and Irish maritime records."
 ],
 [
  "GEO-02",
  "Small earthquakes and working hours",
  "Ready",
  "In two US regions, 48% more small earthquakes were recorded at night. Daytime ground noise was higher on 173 of 177 station-days."
 ],
 [
  "SKY-03",
  "Solar flares and magnetic signals",
  "Ready",
  "The daytime station showed a larger magnetic change on 9 of 11 large flare dates. Only 5 of 8 beat both comparison weeks."
 ]
]