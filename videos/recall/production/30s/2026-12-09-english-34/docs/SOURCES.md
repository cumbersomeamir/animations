# Sources and claim check — Recall english-34 "Why so hot?" (why a bike pump warms up during compression)

Read on 2026-12-09 through a research sub-agent's fetches. The official Feynman Lectures page was blocked (Cloudflare); its quotes below come
from a full-text mirror and are marked as such — every narrated claim is also supported by a source read directly.

## Topic check → topic kept (why)
No delivered episode (F01–E33) explains why compressing a gas heats it. E14 (fridge heat pump) mentions in one line that "a compressor squeezes
it hotter than the room" as one step of the fridge cycle; this episode is about the mechanism itself (molecules leaving a moving piston
faster, work becoming heat, fast = adiabatic) and its use in diesel ignition — a materially different question and angle.

## Sources read
| # | source | used for |
|---|---|---|
| B | M. Fowler & Q. Xiong, "1D One-Atom Gas", University of Virginia, https://galileoandeinstein.phys.virginia.edu/more_stuff/Applets/OneDGas/oneDGas.html | the atom gains speed bouncing off the moving piston; speed after = speed before + 2 × piston speed; enough to explain why a gas heats when compressed |
| A | Feynman, Leighton, Sands, *The Feynman Lectures on Physics* Vol. I ch. 39 (Caltech) — **read from a mirror** (almerja.com), official page blocked | compressing does work that increases the energy of the atoms; heat leaks through the walls; temperature rises under adiabatic conditions |
| C | NASA Glenn, Beginner's Guide, "Kinetic Theory of Gases" and "First Law of Thermodynamics" (2021), https://www.grc.nasa.gov/www/k-12/airplane/kinth.html, .../thermo1.html | molecules in constant random motion colliding with the walls; temperature = measure of mean kinetic energy; adiabatic = no heat transfer |
| D | OpenStax *University Physics* Vol. 2 (2016) §2.2, §3.4, §3.6, https://openstax.org/books/university-physics-volume-2 | average kinetic energy ∝ absolute temperature; huge numbers of molecules hitting the wall (billions of collisions per second; N₂ rms ≈ 511 m/s at 20 °C); adiabatic compression raises temperature; work done on the gas raises its temperature; fast processes leave no time to exchange heat |
| F | UCSB Physics Lecture Demonstrations, "52.24 Fire syringe", https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/52.24.html | slow: heat flows into the tube wall; quick: insufficient time for heat to flow out (adiabatic); the work adds to internal energy; familiar from a bicycle pump; diesel engines have no spark ignition and rely on adiabatic heating |
| G | University of Sydney School of Physics, "Bicycle Pump" tutorial, https://www.physics.usyd.edu.au/super/physics_tut/activities/Thermal_Physics/Bicycle_Pump.pdf | air in the pump compressed quickly → little time for heat transfer → ≈ adiabatic; the work becomes thermal energy of the air |
| H | Univ. of Maryland / Stony Brook lecture demo I5-21 "Heating Air by Compression", https://lecdem.physics.umd.edu/i/i5/2395-i5-21.html | a few pumps of a tire pump warm the end of the pump noticeably; not due to friction (same motion with no load) |
| I | US DOE EERE, "Just the Basics: Diesel Engine" (2003), https://www1.eere.energy.gov/vehiclesandfuels/pdfs/basics/jtb_diesel_engine.pdf | air heats up when compressed; in diesel engines fuel ignites on its own (no spark plugs) |
| J | US DOE Alternative Fuels Data Center, "How Do Diesel Vehicles Work?", https://afdc.energy.gov/vehicles/how-do-diesel-cars-work | fuel injected into the combustion chamber is ignited by the high temperature of the air compressed by the piston |

## Verbatim quotes
- **B:** "If we start the piston compressing, the atom gains speed when it bounces off the moving piston."; "(speed after collision) = (speed
  before)+2*(piston speed)."; "That alone is enough to explain why a gas heats when we compress it and cools as we allow it to expand."
- **A (mirror):** "As we squeeze it down, we do work on the gas and we thereby increase the energy U."; "As each atom collides with the piston, it
  either gains or loses energy, depending upon whether the piston is moving one way or the other when the atom strikes it."; "There are what we
  call "heat leaks" through the walls".
- **C:** "The molecules are in constant, random motion and frequently collide with each other and with the walls of any container."; "The
  temperature of a gas is a measure of the mean kinetic energy of the gas."; "Scientists refer to a process which does not involve heat transfer
  as an adiabatic process."
- **D:** "The average kinetic energy of a molecule is directly proportional to its absolute temperature"; "In an ordinary gas, so many molecules
  move so fast that they collide billions of times every second."; "an adiabatic compression leads to an increase of temperature."; "When an
  ideal gas is compressed adiabatically (Q = 0), work is done on it and its temperature increases".
- **F:** "If, however, you press down on the piston very quickly, there is insufficient time for heat to flow out of the gas as you compress it;
  the process is said to be adiabatic."; "The work you do in compressing the gas, or most of it, adds to the internal energy of the gas, thus
  raising its temperature."; "This heating is also familiar to anyone who has used a bicycle pump to inflate bicycle tires"; "Such engines do
  not have a spark ignition, but instead rely on the heating caused by adiabatic compression to ignite the fuel-air mixture."
- **G:** "The air in the sealed off pump is compressed quickly, hence work is done on the air. There is little time for heat transfer to occur,
  so Q ~ 0".
- **H:** "A few pumps of the tire pump into a mostly filled basketball warms the end of the pump noticeably."; "You can show that this is not
  due to friction by moving the pump handle back and forth in the same style with no load."
- **I:** "Air heats up when it's compressed."; "Gasoline engines start the explosions with sparks from spark plugs, whereas in diesel engines,
  fuel ignites on its own."
- **J:** "the diesel fuel is injected into the combustion chamber of the engine and ignited by the high temperatures achieved when the gas is
  compressed by the engine piston."

## Claim map (narration → source)
| line | claim | source |
|---|---|---|
| l01 | "Why so hot?" | question (F, H: the pump warms) |
| l02 | pump a bike tire fast, and the barrel warms up | H ("warms the end of the pump noticeably"), F, G |
| l03 | inside, air is countless tiny molecules, bouncing off the walls | C (constant random motion, collide with the walls), D (billions of collisions per second) |
| l04 | push the piston down, and each molecule that hits it bounces back faster | B (gains speed off the moving piston; +2 × piston speed), A (mirror) |
| l05 | faster molecules mean hotter air; your push turns into heat | C, D (temperature ∝ mean kinetic energy), F, G (the work becomes internal/thermal energy), A (mirror) |
| l06 | pump fast, and the heat can't escape in time | F (quickly → insufficient time for heat to flow out), G, D, C (adiabatic) |
| l07 | diesel engines squeeze air until it's hot enough to light fuel, with no spark plug | J, I, F |
| l08 | CTA "Download Recall to turn your study material into lessons." | app listing, as E13–E33 |

## Facts vs assumptions (illustrative choices, not claims)
- 72 molecules stand in for ~10²² in a real barrel; their speeds are slowed enormously (air molecules move ~500 m/s) and the piston is shown
  fast relative to them so a single bounce visibly adds speed; real gains per bounce are tiny but happen trillions of times.
- The simulation keeps energy in wall bounces, adds speed only at the moving piston, and evens speeds out as a stand-in for molecule–molecule
  collisions; the warm tint follows the simulated temperature. Real pumps also push hot air out through the hose and add some friction heat
  (H shows the warming is not due to friction); neither is narrated.
- The diesel shot reuses the pump barrel (camera rolled 180° so the base becomes the cylinder head) with an injector; real diesel compression
  ratios (~14–25:1) are much higher than shown. The café pump and tyre are illustrative.
