const rows = [
  [
    "AST-01",
    "My first eight asteroid submissions",
    "Waiting",
    "Observatories sometimes record an object for just a few minutes before losing track of it. I looked for groups of those sightings that could be different parts of the same journey around the Sun.",
    "I submitted eight possible connections to the Minor Planet Center. Each is a proposal for the people who maintain the international record to check. An object can already be known and still benefit from observations that extend its history."
  ],
  [
    "AST-02",
    "Putting five asteroid paths to the test",
    "Ready",
    "I tested five proposed paths by leaving out one night at a time and asking the remaining observations to predict it. One path stood out because its prediction missed a whole night’s measurements in almost exactly the same direction.",
    "Five extra photographs from the following night offered a check. Adding preliminary measurements reduced the largest miss from 1.21 to 0.34 arcseconds, a fraction of a thousandth of a degree. I’m keeping those measurements provisional while I check the submission history."
  ],
  [
    "AST-03",
    "W133 and the nine-night puzzle",
    "Published",
    "An asteroid can look like an ordinary point of light in a single photograph. The clue is where it goes next. For W133 I tested whether one orbit could explain 39 recorded positions spread across nine nights.",
    "I sent the proposed identification to the Minor Planet Center for review. W133 is my working label. A successful link can improve the history of a known object, and the official identification still needs to be checked."
  ],
  [
    "AST-04",
    "Following W120 across the sky",
    "Published",
    "When an orbit fits a handful of observations, I can put it to a harder test. I use it to predict where to look in other photographs, then check whether a speck moves in the expected direction against the background stars.",
    "Twenty-one additional images support the proposed path of W120. I submitted the identification for review. The image viewer lets you step through six exposures and see the motion that makes this kind of search possible."
  ],
  [
    "AST-05",
    "Can three nights become four?",
    "Blocked",
    "Three nights of observations can leave several possible paths for an asteroid. A fourth night could narrow the possibilities considerably. I searched older survey records for short trails that might extend three promising tracks.",
    "Nine candidates looked close enough for a full orbit test. None passed, while the same method recovered observations I deliberately removed from the original tracks. These three objects still have only three nights of support."
  ],
  [
    "AST-06",
    "Three possible paths through Subaru images",
    "Waiting",
    "A telescope may see the same object on several nights without anyone joining the observations. I looked through measurements made by Subaru in January 2015 and grouped short stretches of motion that might belong together.",
    "Three proposed links account for 86 measurements. I sent them to the Minor Planet Center, which can compare them with other observations. Whether any of these objects already has an identity is a separate question."
  ],
  [
    "AST-07",
    "Looking for a faint asteroid on another night",
    "Ready",
    "I used sightings from the Subaru telescope to predict where an asteroid might appear in five images taken in Chile. I shifted each image by the predicted motion so light from the asteroid would add up while the stars moved apart.",
    "A faint spot appeared close to the prediction. Two of 65 comparison searches produced equally strong or stronger spots, and I couldn’t reliably recover artificial objects as faint as the one I expected. I’m keeping this night out of the orbit calculation."
  ],
  [
    "LEN-01",
    "The curved streak beside a galaxy cluster",
    "Blocked",
    "One image of a galaxy cluster contains a faint curved streak. It could be light from a distant galaxy bent by gravity, or a more ordinary object whose shape happens to look like an arc.",
    "The streak survives checks across the images, but it bends less than a simple circle around the central galaxy would suggest. A second image of the same source, or a measurement of its distance, would help distinguish the explanations."
  ],
  [
    "LEN-02",
    "A thousand chances to see bent light",
    "Ready",
    "The gravity of a massive group of galaxies can bend light from a more distant galaxy. From Earth we might see a stretched arc or even several images of the same galaxy. I screened 1,000 patches of sky for those patterns.",
    "Some spectacular arcs were already in catalogues. I checked 452 nearby entries around five promising cases for a second image with matching features. None was convincing enough to confirm a new lens."
  ],
  [
    "EXO-02",
    "How many planetary crossings do we miss?",
    "Blocked",
    "A planet with a long orbit may cross its star only once while a telescope is watching. I tested a search for these rare dips by giving it stars with known planets and checking which crossings it could find.",
    "In the first independent test it missed all five targets. Four had too few usable measurements during the crossing. More frequent observations later recovered four known events, but the misses still make it hard to estimate how many planets the search could overlook."
  ],
  [
    "EXO-01",
    "Looking for another planet in a known system",
    "Parked",
    "Once a star is known to have a planet, its brightness record is worth a second look. A smaller companion might leave another series of dips at a different interval. I screened 642 planet-hosting stars for that pattern.",
    "The two most promising signals failed closer checks. Neither gave enough evidence for another planet. The exercise helped identify which apparent dips deserve attention when the search moves to less frequent crossings."
  ],
  [
    "LUN-01",
    "Searching the Moon for cave entrances",
    "Parked",
    "A dark spot on the Moon might be a deep opening, an ordinary crater in shadow or a flaw in the camera. I compared images taken under different lighting and checked whether the method could find a known lunar pit.",
    "It found the known pit. I then reviewed 65 dark features across about 1.28 square kilometres. None warranted a new pit claim. Even a convincing opening would need more evidence to show whether a cave extends beneath it."
  ],
  [
    "MAR-01",
    "Spotting fresh craters on Mars",
    "Parked",
    "A new impact can leave a dark splash of material on the Martian surface. I lined up photographs of the same terrain taken at different times and looked for marks that appeared between visits.",
    "I aligned 36 pairs of images. No change was convincing enough to call a fresh impact. A promising mark would need to stay in the same place in later images, even as the light and shadows changed."
  ],
  [
    "MET-01",
    "A fireball in the French press of 1864",
    "Parked",
    "Several newspapers describing a bright light can look like several independent witnesses. I followed reports through the regional press, looking for repeated wording and for people who described the direction of the light from different places.",
    "Two events matched known meteorite falls. A fireball reported on 24 September 1864 remains unexplained. The surviving directions are too vague to reconstruct a reliable path or say whether anything reached the ground."
  ],
  [
    "MET-02",
    "Searching weather radar for falling meteorites",
    "Parked",
    "After a bright meteor fades, fragments may still be falling through the atmosphere. Weather radar can sometimes pick up those pieces. I started with events where people had already found meteorites on the ground.",
    "The search recovered known falls. No additional event had strong enough support to add to that list. A separately recorded flight path would help narrow down which radar echoes to examine."
  ],
  [
    "SKY-01",
    "Did a star disappear from the sky?",
    "Parked",
    "I compared stars on old photographic plates with modern sky surveys. A nearby star can move far enough over decades to look missing if you search only at its old position.",
    "Allowing for that motion recovered the fast-moving star Ross 248 on two plates. Across 547 detections on 333 plates, no group passed the strict disappearance test. The less certain cases need sharper reference stars to line the images up."
  ],
  [
    "SKY-02",
    "Did V448 Lac grow brighter over a century?",
    "Closed",
    "A long run of historic observations seemed to show the star V448 Lac getting brighter. Old photographic plates differ in sensitivity, so I checked how other stars in the same pictures behaved over the same period.",
    "The apparent long-term rise disappeared when I used those stars as references. That settled this particular question about the century-long trend, while leaving shorter variations in the star’s light as a separate subject."
  ],
  [
    "SKY-03",
    "Can a solar flare move a compass?",
    "Ready",
    "A sudden burst of sunlight at high energies can change electric currents high in the atmosphere. Those currents can briefly shift the direction a compass points. I checked whether widely separated instruments on the sunlit side of Earth moved at the same time.",
    "In a repeat test, four of eleven strong flares coincided with unusually large changes at both stations. The same check a week earlier and a week later gave one match each. A stricter daylight rule weakened the result, so I want to try fresh years of data."
  ],
  [
    "SKY-04",
    "A star that dims every 33 hours",
    "Published",
    "In two sets of images from NASA’s TESS telescope, the light near a star called TIC 39698878 falls by roughly 4% every 1.356 days. One explanation is a pair of stars passing in front of each other. If both eclipses look alike, one orbit could take twice as long.",
    "Separate ground-based observations recover the same rhythm. The strongest explanation so far is two similar stars grazing each other twice per 2.712-day orbit. That depends on assumptions about the orbit and the light in the aperture. A closer unresolved source could still be responsible."
  ],
  [
    "SKY-05",
    "Using pulsars to look for hidden gas",
    "Parked",
    "A pulsar sends out a remarkably regular series of radio pulses. Gas between the pulsar and Earth can change how those pulses reach us. I asked whether the paths to known pulsars passed unusually close to hot stars that might be surrounded by gas.",
    "I checked 97 pulsars, then rotated the sky positions to see how many close alignments would occur by chance. The real sky showed no clear excess. A convincing individual case would need evidence from the pulses themselves."
  ],
  [
    "MET-03",
    "Do meteor showers leave a trace in high clouds?",
    "Parked",
    "Dust left by meteors can give ice crystals a surface to grow on high in the atmosphere. I checked satellite measurements from three northern summers for a change in cloud ice after meteor showers.",
    "The three shower dates showed no consistent increase. The calendar tells us when to look, but it doesn’t tell us how much material actually arrived. A better test would use measured meteor activity and temperatures at cloud height."
  ],
  [
    "INV-05",
    "Do wildlife records keep their quality rating?",
    "Closed",
    "A photograph can earn a high confidence rating when observers agree on the species. That judgement can change later. I wanted to know whether a record copied into another wildlife database could keep an outdated rating.",
    "I followed 600 Asian shore crab records back to the original observations. All 600 still met the research standard. A more demanding test would start with observations known to have lost that rating and follow them through a database update."
  ],
  [
    "INV-04",
    "What can a ferry crew tell us about wildlife?",
    "Waiting",
    "On a ferry survey, the stretches where observers saw nothing matter as much as the sightings. A blank stretch can tell us something about animal numbers only if we know which route the observers were watching.",
    "I found 89 intervals without turtle sightings whose order had changed. Eight whale or dolphin samples also fit a different survey line in both time and place. I’ve asked for clarification before using these records to map animal movements."
  ],
  [
    "BIO-05",
    "Sharks and electric rays in Scottish archives",
    "Waiting",
    "Old Scottish fisheries reports describe animals that are hard to find in modern online maps. Among them are an angelshark recorded in 1885, two Greenland sharks from 1886 and an electric ray caught off Lybster in 1884.",
    "A later account puts the Lybster ray on display in Edinburgh. I’m trying to trace it through the museum register. For a different ray caught near Tarbet Ness, the printed page already settled one detail. It measured 73.5 centimetres, two less than the earlier reading."
  ],
  [
    "INV-03",
    "When did slipper limpets reach Britain?",
    "Parked",
    "A report from Cleethorpes in 1909 looked like an early clue to the arrival of an American shellfish. Following references through older journals turned up an account from the same area more than twenty years earlier, in 1887.",
    "The earlier shells were associated with imported oyster barrels. Empty shells can travel long distances with a shipment. Evidence of living animals reproducing locally would tell us much more about when the species gained a foothold."
  ],
  [
    "BIO-01",
    "A question about a sponge collection",
    "Waiting",
    "A striking record in a marine sponge collection raised a basic question about the giant virus associated with it. Which preserved specimen does the record describe, and had somebody already written about it under another label?",
    "I’ve asked the collection team to check the specimen history. Until the labels and earlier publications agree, I can’t tell whether the record adds anything new to the scientific literature."
  ],
  [
    "BIO-02",
    "Two moths and a chromosome puzzle",
    "Waiting",
    "A chromosome is a package of DNA. While reading the published genetic maps of two moths, I noticed that parts labelled as sex chromosomes looked unusual. I asked the people who maintain the records to take a closer look.",
    "The two cases turned out to be different. The team is checking possible contamination in one moth. In the other, a revision was already under way to describe the disputed sequence as an extra chromosome."
  ],
  [
    "INV-01",
    "How a sample from Rotterdam ended up in Poland",
    "Waiting",
    "To follow species travelling between ports, I compared the labels on individual samples with the places and dates attached to them. In one older release, the port names disagreed for 1,475 of 1,684 sampling events.",
    "The data provider reproduced the count and confirmed that dates and locations had been mixed up. One sample listed in Gdynia came from Rotterdam. A replacement dataset contains 24,688 records, and overlapping national surveys need care to avoid counting the same visit twice."
  ],
  [
    "INV-02",
    "Could a museum drawer change an arrival date?",
    "Ready",
    "A crab collected years ago may have sat in a museum long before anyone recognised it as a new arrival. I searched for American specimens of the Asian shore crab before 1988 and British specimens of the Chinese mitten crab before 1935.",
    "Neither search produced an earlier specimen. The British search also found none in the following twenty years, when the crab was already known there. That gap tells me how much the online catalogue may be missing."
  ],
  [
    "RAD-01",
    "Can weather radar distinguish bats from birds?",
    "Ready",
    "Airports record collisions with wildlife, sometimes identifying the animal involved. I compared radar readings on nights with bat strikes and nights with songbird strikes. Radar sends waves in two orientations, and the difference in the echoes gives clues about shape.",
    "Across 15 airports the difference was larger on bat nights, even after allowing for wind, temperature and season. Insects that attract feeding bats could also affect the echoes. I’d like to test the pattern at a separate group of airports."
  ],
  [
    "RAD-02",
    "Do rocket launches disturb radio signals?",
    "Blocked",
    "Long-distance radio signals can bounce off an electrically charged layer of the upper atmosphere. I compared reports from amateur radio stations around launch times with reports on nearby days without the same launch.",
    "A pattern around Starship flights caught my attention. It didn’t translate into a reliable rule for rockets using different fuels. A fair next test would set the listening paths and comparison dates before another flight."
  ],
  [
    "GEO-01",
    "Can tree rings trace a missing volcano?",
    "Closed",
    "Trees can leave a narrow growth ring after an unusually cold summer. A large eruption can cool distant regions, so I asked whether the pattern of poor growth across forests could point back toward an unidentified volcano.",
    "The patterns I tested didn’t narrow the source down reliably. A tree records conditions where it grew, and many different eruptions or local weather events can leave a similar mark."
  ],
  [
    "BIO-03",
    "Is the striped shieldbug breeding in Sussex?",
    "Parked",
    "An adult insect can fly into a new area or arrive with a shipment of plants. A young insect without fully developed wings is a different clue. I looked through observations of striped shieldbugs for evidence of that early stage.",
    "A record from Danehill shows a young shieldbug and supports local reproduction. To know whether a population has settled there, I’d want to see another generation after winter."
  ],
  [
    "BIO-04",
    "A Belgian riverbank plant and two handwritten labels",
    "Parked",
    "Pressed plants often carry notes made long before the specimens reached a digital catalogue. Two labels on a sheet from a Belgian collection appear to place a plant called Alternanthera sessilis beside the Vesdre in September 1895.",
    "That could move the recorded date back by sixteen years. Both labels belong to one specimen, so they count as a single piece of evidence. Its identification and the meaning of the written date still need checking."
  ],
  [
    "GEO-02",
    "Are small earthquakes harder to hear during the day?",
    "Ready",
    "I replayed the same earthquake recordings against daytime and nighttime background noise. The detector had to find the signals without knowing when they arrived. This let me change the noise while keeping the earthquake itself the same.",
    "On 14 of 15 fresh Washington dates the detector heard more of the faint signals at night. In Utah, just seven of fourteen dates favoured night. The effect varies by network, and this experiment can’t count how many real earthquakes went unreported."
  ],
  [
    "GEO-03",
    "What a well can tell us about hidden rock",
    "Ready",
    "When the weight of the air changes, the water level in a well can move too. I compared pressure readings with water levels and checked the results against drilling logs that describe the rocks underground.",
    "Two wells both classified as confined responded very differently. The logs show different rock layers, but pumping and sensor settings could also affect the readings. The response alone cannot tell us which layer lies beneath a site."
  ],
  [
    "BIO-06",
    "What happens to apples after a false spring?",
    "Ready",
    "Warm weather can bring apple blossom out early, leaving it exposed when frost returns. I paired flowering and picking dates in Germany with local weather records. Across 2,451 combinations of site and year, I found 236 cases of freezing conditions after flowering.",
    "The interval from blossom to picking was often longer in those cases. Much of the difference came from flowers opening earlier. A longer season on the calendar doesn’t necessarily mean frost slowed the fruit’s development."
  ],
  [
    "BIO-07",
    "Can an oak tell us what lies underground?",
    "Parked",
    "Some plants tolerate soils rich in metals that other plants avoid. I compared California records of leather oak with the chemistry of stream sediments, pairing areas rich in nickel and chromium with nearby areas where levels were lower.",
    "Leather oak made up a larger share of plant observations in only three of eleven pairs. Most chemically unusual areas already overlapped known geology. I found no convincing example where the oak revealed a hidden patch of rock."
  ],
  [
    "ART-06",
    "Finding the other half of a portrait pair",
    "Ready",
    "A seated woman in Chicago once hung with a portrait of a man. The two appeared side by side in a 1941 auction catalogue. Could a small black-and-white photograph identify the man’s portrait in a modern collection?",
    "The carved chair, gloves and folds in his coat all matched a painting in Raleigh. The North Carolina museum’s own ownership history confirmed the pair as lots 57 and 58. That gave me a way to test the image search against a relationship the museums already knew."
  ],
  [
    "HIS-01",
    "Letters hidden under somebody else’s name",
    "Waiting",
    "An auction catalogue might list a famous writer only in a description of somebody else’s papers. I searched the text of more than 82,000 entries and found an undated request signed by Théophile Gautier and Gérard de Nerval. They wanted both names on a theatre’s admission register.",
    "A newspaper index credits both men with a review of that very theatre on 13 November 1837. That gives me a place to start looking in the theatre records. I still need to check the published correspondence before saying how unusual the letter is."
  ],
  [
    "ART-07",
    "How long is a child’s sword?",
    "Waiting",
    "A Cleveland museum record gives a French sword’s full length as 27¾ inches. A 1924 catalogue gives exactly the same figure for the blade alone. Where did the handle go?",
    "In the photograph, the blade takes up about 82% of the sword. If the modern figure is right, that would make the blade roughly 23 inches long. The museum’s own measurements could help distinguish a copied number from a change to the object or its identification."
  ],
  [
    "ART-04",
    "Who bought Susanna and the Elders?",
    "Waiting",
    "Beside a painting attributed to Rubens in a 1789 Paris catalogue, someone wrote a price of 801 livres and the name Lenglier. That name also appears on the selling side. The auction records leave open the possibility that the painting stayed with its owner.",
    "A similar wooden panel appeared in 1801 under the heading School of Rubens. The width agrees, but the height differs and the later description leaves out the fountain and vases. I need an ownership record that connects the two."
  ],
  [
    "ART-01",
    "Tracing a Vignon painting through Paris auctions",
    "Waiting",
    "An old catalogue describes a painting of Mary Magdalene and an angel in the desert. A later entry fits the subject and dimensions, but the artist’s first name differs. I’ve been following the names scribbled beside the auction lots to see who might have owned it next.",
    "A book sale in 1830 places a diplomat called Caillard at a promising Paris address. I still cannot show that he was the picture dealer in the records. An inventory of his possessions might tell us whether the painting ever reached that house."
  ],
  [
    "ARC-02",
    "Picking burial mounds out of a landscape",
    "Ready",
    "I hid the centres of known Dutch burial mounds and asked a computer to pick the most promising bumps in each patch of terrain. Looking at just three peaks in each patch recovered 17 of the 20 known targets.",
    "Three picks per tile located 21 of 24 known mounds in the latest Dutch test. Five picks found one more. Plenty of nearby hills passed the same height checks, so the method works best when we already have a reason to search a particular field."
  ],
  [
    "FAM-01",
    "Can a service record place someone at a battle?",
    "Blocked",
    "A military title in a family record got me wondering how far a single document could take me. To place someone at a particular battle, I would need to follow their service through a regiment, a posting and a date.",
    "An archive inventory confirms a rank in 1826. It leaves the earlier years open. I’m looking for a record that names the unit before trying to connect that person to a campaign."
  ],
  [
    "ART-02",
    "Rebuilding the Marin collection",
    "Ready",
    "What would an art collection look like if we could put it back together after an auction? I’ve been turning an old Paris sale catalogue into a searchable collection, keeping its printed numbers and the handwritten clues beside them.",
    "I matched 677 printed entries to indexed records and traced five objects to museums. Some database entries describe parts of a single lot. Counting the original pages independently should tell us how close the reconstruction is to complete."
  ],
  [
    "ART-03",
    "Following Jordaens and Vignon through old catalogues",
    "Blocked",
    "A painting can change hands, change titles and even acquire a different artist’s name. I’m following two ownership histories by comparing auction descriptions, dimensions and the notes left by people in the sale room.",
    "The next relevant material is available for consultation at the library. Neither chain of ownership is complete, and a description of a familiar biblical scene could fit several different paintings."
  ],
  [
    "ART-05",
    "How many blocks made this print of Saturn?",
    "Blocked",
    "A printmaker can build a picture in layers by pressing several inked wooden blocks onto paper. Museum descriptions of the same Saturn composition seemed to disagree about how it was made and who made it.",
    "One catalogue counts three blocks. Another describes four shades of grey. Bare paper can contribute a tone, and impressions can differ. Comparing the actual layers in surviving prints would be more revealing than comparing the numbers alone."
  ],
  [
    "ARC-01",
    "Old settlements in the fields of the Genevois",
    "Parked",
    "Laser surveys can reveal shallow ditches and banks that are difficult to see from the ground. I compared patterns across 488 fields with historical maps and aerial photographs to look for traces of past settlement.",
    "All seven leading patterns followed drainage or valley sides. Even a known Late Roman site was hard to pick out in the terrain. That makes this a poor way to choose new sites without a second source of evidence."
  ],
  [
    "ARC-03",
    "Did a medieval village stand here?",
    "Parked",
    "Older lists of deserted English villages include places whose histories are disputed. I compared those records with modern laser surveys, looking for low banks, hollow paths and other traces that might survive after buildings disappeared.",
    "I tested the approach on eight additional known villages. A promising pattern still needs comparison with ordinary farmland, where recent work can leave similar shapes. A separate search in Irish maritime records also showed how much depends on surviving place descriptions."
  ],
  [
    "ARC-04",
    "Did drought change where people hid coins?",
    "Parked",
    "A buried collection of coins may reflect a time when someone wanted to keep money safe. I compared the dates of 5,254 hoards with reconstructions of past droughts to see whether dry years left a pattern in where people buried them.",
    "A small apparent connection vanished when I required more precise dates or stopped nearby records from counting repeatedly. Even the newest coin only tells us the earliest possible burial date. The owner might have kept it for years."
  ],
  [
    "SEA-08",
    "What did the Roman ships carry?",
    "Waiting",
    "An ancient ship can have two lives in a spreadsheet. One table describes the wreck, while another lists the clay jars found aboard. In Oxford’s shipwreck database, two apparently shifted rows were enough to break the connection. Realigning them in a test linked all 887 jar entries.",
    "A different puzzle turned up off Italy. The wreck called Ventotene 4 in the workbook appears as Ventotene 3 in a survey paper. The dimensions, glass fragments and unusual cylinders line up. I’m checking how the database records cargo before proposing any changes."
  ],
  [
    "SEA-07",
    "When two ships describe the same meeting",
    "Waiting",
    "A captain who mentions another vessel gives us a chance to check two logbooks against each other. In one British log, the written weekdays suggested that 254 dates in the digital copy were eleven days early. Britain changed calendars halfway through the log.",
    "Moving the earlier dates forward brought one reported encounter much closer together on the map. A separate check of Danish toll registers produced 16 possible date corrections. Those still need human review, especially where a new day starts midway down a page."
  ],
  [
    "SEA-06",
    "Voyages that seem to run backwards",
    "Waiting",
    "A ship should leave port before it reaches its destination. I checked the order of dates in Dutch voyage records and found 24 journeys that broke that simple rule. A single mistyped digit can make an otherwise ordinary voyage look impossible.",
    "For two cases I found alternative dates that agree with the Dutch National Archives. The harder part is tracking the vessel itself. Several ships could share a name, and a number assigned to a voyage may change when the same hull sails again."
  ],
  [
    "SEA-05",
    "Can a magnetometer find a shipwreck?",
    "Parked",
    "A large iron hull can leave a small disturbance in the Earth’s magnetic field. Before looking for unknown wrecks, I wanted to see how a known one appeared in readings taken by a survey vessel passing overhead.",
    "The first two surveys missed every charted wreck by over a kilometre. A third passed within twelve metres of a chart position. Its magnetic signal was ordinary, and I couldn’t verify the hull material. That leaves the sensitivity of the search open."
  ],
  [
    "SEA-01",
    "What happened to the København?",
    "Waiting",
    "The Danish training ship København disappeared on a voyage across the South Atlantic. A reported sighting near Tristan da Cunha offers a possible clue. I replayed 4,320 routes using historical winds and currents, varying when the ship might have stopped sailing.",
    "Some routes reached the area if the ship kept sailing for a while. The closest immediate-drift run was still about 790 nautical miles away on the key day. Another ship, Ponape, may explain the sighting. Its original log could matter more than another simulation."
  ],
  [
    "OCE-07",
    "Which year were the fish counted in Mayotte?",
    "Waiting",
    "A fish census can tell us whether a reef community is changing, but only if we know when the survey happened. I found 603 entries where the dates pointed to different years, 2021 and 2023.",
    "Two large biodiversity databases both show 2021 for the same identifiers. They may share the same source, so agreement alone cannot settle it. I’m waiting for the survey team to confirm the field dates."
  ],
  [
    "SEA-04",
    "Where did the Feltria sink?",
    "Waiting",
    "Two Irish wreck inventories put the steamship Feltria 7.6 kilometres apart. That is a substantial search area for anyone trying to spot the outline of a hull on a map of the seabed.",
    "I compared the reported positions with the available terrain surveys. No shape gave a convincing new identification. A magnetic survey that passes close to a steel wreck could provide another way to distinguish it from natural seabed features."
  ],
  [
    "OCE-04",
    "Why are the fish tags reporting such high temperatures?",
    "Waiting",
    "Tags attached to Australian bass send signals to listening stations along a river. Some records labelled as water temperature looked impossibly hot. I grouped readings by tag and by the rule used to turn a signal into degrees Celsius.",
    "In one group from 2016 to 2018, all 14,086 readings exceeded 45 degrees. A mismatch in units or conversion rules could explain the pattern. I’ve asked how the values were recorded before drawing conclusions about the river."
  ],
  [
    "OCE-02",
    "Did a seal dive below the mapped seabed?",
    "Blocked",
    "Six Antarctic seal dives appeared to go deeper than the ocean floor shown on a map. That can happen if the map misses a deep channel or if the animal’s recorded position is a little off.",
    "Moving the position by as much as 4.65 kilometres could explain the discrepancy. A diving seal can travel a long way between reliable location fixes, so I need better positions before using these dives to redraw the seabed."
  ],
  [
    "SEA-02",
    "The Dorchester and the storm of 1857",
    "Waiting",
    "A storm near the time a ship disappeared can make a compelling story. The harder question is whether the ship was actually in the storm’s path. I’m looking for observations made by people at sea at the time.",
    "Two passenger manuscripts in Australia could help put the voyage on a more precise timeline. The library arranged to retrieve them. Until their contents can be checked, the storm remains one possible explanation for the loss."
  ],
  [
    "OCE-03",
    "When were observers actually looking for whales?",
    "Waiting",
    "A survey ship can travel for hours while nobody is watching for whales. To compare sightings with underwater sound, I first need to reconstruct exactly when the crew was searching, where it travelled and what visibility was like.",
    "Eight sample segments joined into two uninterrupted stretches covering almost 81 kilometres. That gives me a way to handle breaks in observation. I’m waiting for the full survey before testing any relationship with sonar."
  ],
  [
    "SEA-03",
    "Searching Lake Michigan for the Chicora",
    "Blocked",
    "A useful place to start a shipwreck search is a map of where survey boats have already looked. For the lost steamer Chicora, I compared possible search areas with two indexes of lakebed surveys.",
    "Neither index showed coverage inside the areas I checked. Some surveys may be missing from the indexes, so a blank result leaves two possibilities. The lakebed may be unsurveyed, or the relevant records may be held elsewhere."
  ],
  [
    "AUD-01",
    "An unusual sound in Monterey Bay",
    "Parked",
    "An underwater microphone recorded a sound that swept down from a higher pitch to a lower one. I wanted to know whether it was part of a repeating pattern that could help identify what made it.",
    "I checked 67 more recordings without finding a convincing repeat. One sound is a thin basis for identifying an animal, a vessel or an instrument fault. A recording from another microphone at the same time would be particularly useful."
  ],
  [
    "OCE-01",
    "Mapping the ocean floor with diving seals",
    "Parked",
    "Some parts of the Southern Ocean have been visited by more seals than survey vessels. A depth recorder on a seal tells us at least how deep the water must have been wherever the animal made its deepest dive.",
    "I compared the dive records with a seabed map to establish a starting point for the Antarctic study. A seal can turn around well above the bottom, so the useful clues are dives that go deeper than the chart allows."
  ],
  [
    "OCE-05",
    "Two underwater mountains that disappeared",
    "Closed",
    "Ocean floats measure pressure as they descend and rise. If several dives stop short at the same spot, the float may have bumped into an unexpected ridge. Two sets of readings looked promising enough to investigate.",
    "Both apparent mountains turned out to be sensor failures. Checking how the instrument behaved on the rest of its journey explained the pattern better than a hidden feature on the seabed."
  ],
  [
    "OCE-06",
    "Can a gap in ship traffic reveal a shoal?",
    "Parked",
    "A shallow patch of water can force deep ships to steer around it. I looked at gaps in shipping tracks to see whether captains might be avoiding obstacles missing from the charts.",
    "The traffic patterns themselves explained the strongest gaps. Ships tend to follow familiar corridors, leaving plenty of perfectly navigable water empty. I found no new shoal that could be confirmed from these tracks."
  ],
  [
    "OCE-08",
    "Can a storm launch a tsunami-like wave?",
    "Ready",
    "A fast-moving change in air pressure can push water across a bay. I compared weather radar with sudden water-level changes at Lewes and Cape May, on opposite sides of Delaware Bay, to see whether the order of events made sense.",
    "In 2022 the storm moved in a direction consistent with Lewes seeing the change first. The 2016 event had several pulses and was harder to interpret. Radar follows precipitation, so pressure records are needed to connect the storm to the moving water."
  ],
  [
    "HIS-02",
    "Did Victor Hugo cancel dinner?",
    "Waiting",
    "A museum describes a note from Hugo to Lamartine as a cancellation. A sale catalogue treats it as an acceptance. I wanted to see how two readers could disagree about dinner.",
    "Hugo expects rehearsals to keep him until half past six. He would be happy to dine if that time still suits Lamartine. What sounds like a yes or a no in an index reads like a question on the page."
  ],
  [
    "HIS-03",
    "A Friday that fell on Saturday",
    "Ready",
    "A letter tucked into a sale description connects Victor Hugo with a novel by Balzac. A longer transcription gives a particularly useful clue. Hugo wrote on Friday, 6 March.",
    "The catalogue says 1841, when 6 March was a Saturday. The novel and a political pamphlet both fit that week remarkably well. A weekday alone can expose a problem without telling us which detail went wrong."
  ],
  [
    "ART-08",
    "Can a photograph outlast a painting’s title?",
    "Ready",
    "When a sitter loses a name, a picture can disappear from a text search. I tried matching old auction illustrations to museum photographs using the way details line up across each picture.",
    "The software recognised two familiar portraits by the folds in their clothes and the shapes of their chairs. In a follow-up test, it also matched a museum portrait of Mrs Blair to a 1906 illustration. A copy could share those details, so I still need the paperwork to follow a change of ownership."
  ],
  [
    "SEA-09",
    "Did a lost ship sail again?",
    "Ready",
    "A ship reported lost can turn up in the next year’s register. I tested how often that happens before treating a familiar name as evidence that the ship survived.",
    "Two tempting matches fell apart. Both wreck reports described schooners. The register described a brig and a barque. A ship’s name can outlive the vessel, and so can a stale entry."
  ],
  [
    "ART-09",
    "Two Masaccios with new names",
    "Waiting",
    "Two neighbouring lots in the Pourtalès sale of 1865 were both attributed to Masaccio. Today one is a Fra Angelico and the other a Botticelli. The museum already documents both changes.",
    "The surprise was in the measurements. The portrait of a young man looks taller than it is wide. Its framed dimensions agree, yet the overall dimensions on the same record would make it wider than it is tall."
  ],
  [
    "HIS-04",
    "Why was Alexandre Dumas annoyed with Apt?",
    "Ready",
    "An auction catalogue describes a five-and-a-half-page letter to the proprietor of a small newspaper in Provence. Apparently a writer had congratulated the people of Apt on keeping Alexandre Dumas’s books out of their library.",
    "According to the catalogue, Dumas reminded the writer that Apt had once thought differently of him. He also took a swipe at the way the paper was put together. The catalogue assigns the letter to 1864. I haven’t found the newspaper column or seen the original letter."
  ],
  [
    "SEA-10",
    "Did sailors see the haze from Iceland?",
    "Ready",
    "In June 1783 a volcanic fissure opened in Iceland. Accounts from across Europe describe a strange haze. I wanted to know whether ships’ logs at sea also looked unusual that summer.",
    "They did. In a month of entries within 3,000 km of Laki, 29 of 75 mention haze, fog or mist. That was the highest share for the same month in 21 years. None of those entries explicitly identifies volcanic ash or sulphur."
  ],
  [
    "ART-10",
    "Can we find a painting inside a painting?",
    "Ready",
    "Samuel Morse put dozens of paintings on a single wall in his Gallery of the Louvre. Could a computer take a picture of the Mona Lisa and point to the tiny copy Morse painted?",
    "The first test located nine of 36 listed works in Morse. When I took the same rule to a second gallery, it found none. After revising the match test, I tested four more galleries and located 30 of 42 listed appearances. Two of the most interesting pictures already have a place in a published guide."
  ],
  [
    "SKY-06",
    "Could a forgotten explosion be on glass?",
    "Ready",
    "A star explodes and leaves a shell of expanding gas. If someone photographed that patch of sky at the right moment, an old glass plate might preserve the flash. I searched four fields where astronomers have identified possible remnants.",
    "The plates recovered two familiar outbursts used to check the method. I found no convincing new explosion in the other four fields. In some years there was no usable photograph. Even where one survives, dust and the glow of a galaxy can hide a star."
  ],
  [
    "ARC-05",
    "When a village disappears from the map",
    "Ready",
    "What would a village look like on a map after its residents left? I compared three deserted English settlements with four inhabited villages, using an Ordnance Survey map from around 1900 and a modern street map.",
    "One settlement showed a church and a group of buildings on the older map. Today the map highlights heritage features. Another village was already deserted centuries before either map. Even in inhabited villages, a single map square could miss the houses."
  ],
  [
    "HIS-05",
    "Can a reply lead us to a missing letter?",
    "Ready",
    "In April 1848 Victor Hugo told the composer Pauline Duchambge that he had given his last six louis to his brother. What had she asked him for? A sale catalogue suggests she needed money. Her request is the letter I want to find.",
    "A library in Douai holds an undated note thanking Hugo. It could belong to this exchange or to a different favour. So far I can describe eight possible incoming letters from the replies they prompted. Some may already sit in a collection under a different name."
  ],
  [
    "ART-11",
    "Whose pictures are on the wall?",
    "Ready",
    "In May 1907 someone photographed two sides of an exhibition in Rotterdam. The same upholstered seat sits in the middle of both views. Look past it and there are dozens of possible clues to where individual works by Odilon Redon once hung.",
    "A contemporary review confirms the exhibition. Finding the exact pictures is harder. A print might have several impressions, and a match to a design would tell us little about which sheet was in the frame. A separate museum test recovered a documented Rembrandt and exposed a convincing-looking numerical mistake."
  ]
];
