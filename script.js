const questions = [

  // ── PHYSICS EASY ──
  {category:"Physics",difficulty:"Easy",question:"What is the unit of force?",options:["Newton","Joule","Pascal","Watt"],answer:"Newton"},
  {category:"Physics",difficulty:"Easy",question:"Speed is distance divided by?",options:["Time","Force","Energy","Power"],answer:"Time"},
  {category:"Physics",difficulty:"Easy",question:"What is the unit of energy?",options:["Watt","Newton","Joule","Pascal"],answer:"Joule"},
  {category:"Physics",difficulty:"Easy",question:"What is the SI unit of electric current?",options:["Volt","Ampere","Ohm","Watt"],answer:"Ampere"},
  {category:"Physics",difficulty:"Easy",question:"What type of energy does a moving object have?",options:["Potential","Thermal","Kinetic","Chemical"],answer:"Kinetic"},
  {category:"Physics",difficulty:"Easy",question:"What is the boiling point of water at sea level?",options:["90°C","95°C","100°C","110°C"],answer:"100°C"},
  {category:"Physics",difficulty:"Easy",question:"What is the acceleration due to gravity on Earth (approx)?",options:["8.9 m/s²","9.8 m/s²","10.8 m/s²","11 m/s²"],answer:"9.8 m/s²"},
  {category:"Physics",difficulty:"Easy",question:"Sound cannot travel through which medium?",options:["Water","Air","Steel","Vacuum"],answer:"Vacuum"},
  {category:"Physics",difficulty:"Easy",question:"Which color of light has the longest wavelength?",options:["Blue","Green","Yellow","Red"],answer:"Red"},
  {category:"Physics",difficulty:"Easy",question:"What is the unit of electrical resistance?",options:["Ampere","Volt","Ohm","Watt"],answer:"Ohm"},

  // ── PHYSICS MEDIUM ──
  {category:"Physics",difficulty:"Medium",question:"Who discovered gravity?",options:["Einstein","Newton","Tesla","Galileo"],answer:"Newton"},
  {category:"Physics",difficulty:"Medium",question:"What is the speed of light (approx)?",options:["3×10⁸ m/s","3×10⁶ m/s","3×10⁵ m/s","3×10⁴ m/s"],answer:"3×10⁸ m/s"},
  {category:"Physics",difficulty:"Medium",question:"What is the principle behind a transformer?",options:["Electromagnetic induction","Photoelectric effect","Nuclear fission","Refraction"],answer:"Electromagnetic induction"},
  {category:"Physics",difficulty:"Medium",question:"Which law states that energy cannot be created or destroyed?",options:["Newton's First Law","Ohm's Law","Law of Conservation of Energy","Boyle's Law"],answer:"Law of Conservation of Energy"},
  {category:"Physics",difficulty:"Medium",question:"What is the formula for power?",options:["P = IV","P = IR","P = V/I","P = I²R/V"],answer:"P = IV"},
  {category:"Physics",difficulty:"Medium",question:"Which wave type does not require a medium to travel?",options:["Sound","Water","Electromagnetic","Seismic"],answer:"Electromagnetic"},
  {category:"Physics",difficulty:"Medium",question:"What happens to resistance when temperature increases in a conductor?",options:["Decreases","Stays same","Increases","Becomes zero"],answer:"Increases"},
  {category:"Physics",difficulty:"Medium",question:"The phenomenon of light bending when passing between media is called?",options:["Reflection","Diffraction","Refraction","Dispersion"],answer:"Refraction"},
  {category:"Physics",difficulty:"Medium",question:"What is the unit of frequency?",options:["Decibel","Hertz","Newton","Pascal"],answer:"Hertz"},
  {category:"Physics",difficulty:"Medium",question:"Which type of mirror is used in vehicle rear-view mirrors?",options:["Concave","Plane","Convex","Parabolic"],answer:"Convex"},

  // ── PHYSICS HARD ──
  {category:"Physics",difficulty:"Hard",question:"What is the value of Planck's constant?",options:["6.626×10⁻³⁴ Js","6.626×10⁻²⁴ Js","9.8 m/s²","1.6×10⁻¹⁹ C"],answer:"6.626×10⁻³⁴ Js"},
  {category:"Physics",difficulty:"Hard",question:"Which equation represents mass-energy equivalence?",options:["F=ma","E=hf","E=mc²","PV=nRT"],answer:"E=mc²"},
  {category:"Physics",difficulty:"Hard",question:"What is the Heisenberg Uncertainty Principle about?",options:["Speed of light","Position and momentum","Mass and energy","Charge and spin"],answer:"Position and momentum"},
  {category:"Physics",difficulty:"Hard",question:"What is the charge of an electron?",options:["1.6×10⁻¹⁹ C","1.6×10⁻²⁴ C","9.1×10⁻³¹ C","6.6×10⁻³⁴ C"],answer:"1.6×10⁻¹⁹ C"},
  {category:"Physics",difficulty:"Hard",question:"Which phenomenon proves the wave nature of electrons?",options:["Photoelectric effect","Compton scattering","Electron diffraction","Thermionic emission"],answer:"Electron diffraction"},
  {category:"Physics",difficulty:"Hard",question:"What is the escape velocity from Earth?",options:["7.9 km/s","11.2 km/s","15 km/s","3 km/s"],answer:"11.2 km/s"},
  {category:"Physics",difficulty:"Hard",question:"In which model are electrons arranged in shells around the nucleus?",options:["Thomson","Rutherford","Bohr","Quantum"],answer:"Bohr"},
  {category:"Physics",difficulty:"Hard",question:"What is the work function in the photoelectric effect?",options:["Minimum energy to free an electron","Max kinetic energy of a photon","Speed of emitted electrons","Frequency of incident light"],answer:"Minimum energy to free an electron"},
  {category:"Physics",difficulty:"Hard",question:"What is the SI unit of magnetic flux?",options:["Tesla","Gauss","Weber","Henry"],answer:"Weber"},
  {category:"Physics",difficulty:"Hard",question:"According to Hubble's law, galaxies move away at a speed proportional to their?",options:["Mass","Age","Distance","Brightness"],answer:"Distance"},

  // ── CHEMISTRY EASY ──
  {category:"Chemistry",difficulty:"Easy",question:"What is the chemical formula of water?",options:["CO2","H2O","NaCl","O2"],answer:"H2O"},
  {category:"Chemistry",difficulty:"Easy",question:"What gas do plants use in photosynthesis?",options:["Oxygen","Carbon Dioxide","Hydrogen","Nitrogen"],answer:"Carbon Dioxide"},
  {category:"Chemistry",difficulty:"Easy",question:"What is the symbol for Gold?",options:["Go","Gd","Au","Ag"],answer:"Au"},
  {category:"Chemistry",difficulty:"Easy",question:"What is the most abundant gas in Earth's atmosphere?",options:["Oxygen","Carbon Dioxide","Nitrogen","Hydrogen"],answer:"Nitrogen"},
  {category:"Chemistry",difficulty:"Easy",question:"What is the chemical symbol for sodium?",options:["So","Sd","Na","Sa"],answer:"Na"},
  {category:"Chemistry",difficulty:"Easy",question:"What type of bond is formed by sharing electrons?",options:["Ionic","Covalent","Metallic","Hydrogen"],answer:"Covalent"},
  {category:"Chemistry",difficulty:"Easy",question:"Which gas is released when baking soda reacts with vinegar?",options:["Oxygen","Hydrogen","Carbon Dioxide","Nitrogen"],answer:"Carbon Dioxide"},
  {category:"Chemistry",difficulty:"Easy",question:"What is the chemical formula for table salt?",options:["NaOH","KCl","NaCl","CaCl2"],answer:"NaCl"},
  {category:"Chemistry",difficulty:"Easy",question:"Which state of matter has a definite volume but no definite shape?",options:["Solid","Liquid","Gas","Plasma"],answer:"Liquid"},
  {category:"Chemistry",difficulty:"Easy",question:"What colour does litmus paper turn in an acid?",options:["Blue","Green","Red","Yellow"],answer:"Red"},

  // ── CHEMISTRY MEDIUM ──
  {category:"Chemistry",difficulty:"Medium",question:"What is the pH of pure water?",options:["5","6","7","8"],answer:"7"},
  {category:"Chemistry",difficulty:"Medium",question:"Which element has atomic number 1?",options:["Helium","Hydrogen","Lithium","Carbon"],answer:"Hydrogen"},
  {category:"Chemistry",difficulty:"Medium",question:"What is the molar mass of CO2?",options:["28 g/mol","44 g/mol","32 g/mol","40 g/mol"],answer:"44 g/mol"},
  {category:"Chemistry",difficulty:"Medium",question:"Which law states that gases at the same T and P have equal volumes contain equal molecules?",options:["Boyle's Law","Charles's Law","Avogadro's Law","Dalton's Law"],answer:"Avogadro's Law"},
  {category:"Chemistry",difficulty:"Medium",question:"What is an isotope?",options:["Same element, different electrons","Same element, different neutrons","Different element, same mass","Same element, different protons"],answer:"Same element, different neutrons"},
  {category:"Chemistry",difficulty:"Medium",question:"Which acid is found in vinegar?",options:["Hydrochloric acid","Sulphuric acid","Acetic acid","Nitric acid"],answer:"Acetic acid"},
  {category:"Chemistry",difficulty:"Medium",question:"What is oxidation in a chemical reaction?",options:["Gain of electrons","Loss of electrons","Gain of protons","Loss of protons"],answer:"Loss of electrons"},
  {category:"Chemistry",difficulty:"Medium",question:"The periodic table is arranged by increasing?",options:["Atomic mass","Atomic number","Electronegativity","Density"],answer:"Atomic number"},
  {category:"Chemistry",difficulty:"Medium",question:"Which metal is liquid at room temperature?",options:["Gallium","Caesium","Mercury","Bromine"],answer:"Mercury"},
  {category:"Chemistry",difficulty:"Medium",question:"What is the product of an acid reacting with a base?",options:["Acid + water","Salt + water","Gas + water","Base + salt"],answer:"Salt + water"},

  // ── CHEMISTRY HARD ──
  {category:"Chemistry",difficulty:"Hard",question:"What is Avogadro's number?",options:["6.022×10²³","3.14×10²³","9.8×10²³","1.6×10¹⁹"],answer:"6.022×10²³"},
  {category:"Chemistry",difficulty:"Hard",question:"Which quantum number describes the shape of an orbital?",options:["Principal (n)","Azimuthal (l)","Magnetic (m)","Spin (s)"],answer:"Azimuthal (l)"},
  {category:"Chemistry",difficulty:"Hard",question:"What does Le Chatelier's Principle describe?",options:["Rate of reaction","Response of equilibrium to stress","Entropy change","Oxidation state"],answer:"Response of equilibrium to stress"},
  {category:"Chemistry",difficulty:"Hard",question:"What is the hybridisation of carbon in methane (CH4)?",options:["sp","sp2","sp3","sp3d"],answer:"sp3"},
  {category:"Chemistry",difficulty:"Hard",question:"Which law relates pressure and volume of a gas at constant temperature?",options:["Charles's Law","Avogadro's Law","Boyle's Law","Graham's Law"],answer:"Boyle's Law"},
  {category:"Chemistry",difficulty:"Hard",question:"What is the IUPAC name of CH3COOH?",options:["Methanoic acid","Ethanoic acid","Propanoic acid","Butanoic acid"],answer:"Ethanoic acid"},
  {category:"Chemistry",difficulty:"Hard",question:"Which type of isomerism is shown by compounds with the same molecular formula but different connectivity?",options:["Geometric","Optical","Structural","Conformational"],answer:"Structural"},
  {category:"Chemistry",difficulty:"Hard",question:"What is the standard electrode potential of the standard hydrogen electrode?",options:["1.0 V","0.5 V","0 V","-1.0 V"],answer:"0 V"},
  {category:"Chemistry",difficulty:"Hard",question:"In an electrochemical cell, oxidation occurs at the?",options:["Cathode","Anode","Salt bridge","Electrolyte"],answer:"Anode"},
  {category:"Chemistry",difficulty:"Hard",question:"What is the formula for calculating Gibbs free energy?",options:["G = H + TS","G = H - TS","G = H × TS","G = H / TS"],answer:"G = H - TS"},

  // ── BIOLOGY EASY ──
  {category:"Biology",difficulty:"Easy",question:"What part of the cell contains DNA?",options:["Nucleus","Membrane","Cytoplasm","Ribosome"],answer:"Nucleus"},
  {category:"Biology",difficulty:"Easy",question:"How many chambers does the human heart have?",options:["2","3","4","5"],answer:"4"},
  {category:"Biology",difficulty:"Easy",question:"What is the powerhouse of the cell?",options:["Nucleus","Ribosome","Mitochondria","Vacuole"],answer:"Mitochondria"},
  {category:"Biology",difficulty:"Easy",question:"Which organ produces insulin?",options:["Liver","Kidney","Pancreas","Stomach"],answer:"Pancreas"},
  {category:"Biology",difficulty:"Easy",question:"What is the largest organ of the human body?",options:["Liver","Brain","Skin","Lungs"],answer:"Skin"},
  {category:"Biology",difficulty:"Easy",question:"How many bones are in the adult human body?",options:["196","206","216","226"],answer:"206"},
  {category:"Biology",difficulty:"Easy",question:"What gas do humans exhale?",options:["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"],answer:"Carbon Dioxide"},
  {category:"Biology",difficulty:"Easy",question:"Which part of a plant conducts photosynthesis?",options:["Root","Stem","Leaf","Flower"],answer:"Leaf"},
  {category:"Biology",difficulty:"Easy",question:"What is the basic unit of life?",options:["Atom","Tissue","Organ","Cell"],answer:"Cell"},
  {category:"Biology",difficulty:"Easy",question:"Which blood cells fight infection?",options:["Red blood cells","Platelets","White blood cells","Plasma"],answer:"White blood cells"},

  // ── BIOLOGY MEDIUM ──
  {category:"Biology",difficulty:"Medium",question:"What is the process by which plants make food?",options:["Respiration","Photosynthesis","Digestion","Transpiration"],answer:"Photosynthesis"},
  {category:"Biology",difficulty:"Medium",question:"Which blood group is the universal donor?",options:["A","B","AB","O"],answer:"O"},
  {category:"Biology",difficulty:"Medium",question:"What type of reproduction involves only one parent?",options:["Sexual","Asexual","Binary","Meiotic"],answer:"Asexual"},
  {category:"Biology",difficulty:"Medium",question:"What is the role of ribosomes?",options:["Energy production","Protein synthesis","DNA replication","Lipid storage"],answer:"Protein synthesis"},
  {category:"Biology",difficulty:"Medium",question:"Which vitamin is produced by the skin when exposed to sunlight?",options:["Vitamin A","Vitamin B","Vitamin C","Vitamin D"],answer:"Vitamin D"},
  {category:"Biology",difficulty:"Medium",question:"What is osmosis?",options:["Movement of solute","Movement of water through a semipermeable membrane","Active transport of ions","Diffusion of gases"],answer:"Movement of water through a semipermeable membrane"},
  {category:"Biology",difficulty:"Medium",question:"Which part of the brain controls balance and coordination?",options:["Cerebrum","Medulla","Cerebellum","Thalamus"],answer:"Cerebellum"},
  {category:"Biology",difficulty:"Medium",question:"What is the function of the kidney?",options:["Pump blood","Filter waste from blood","Produce hormones","Digest food"],answer:"Filter waste from blood"},
  {category:"Biology",difficulty:"Medium",question:"Which molecule carries oxygen in red blood cells?",options:["Myoglobin","Haemoglobin","Albumin","Fibrinogen"],answer:"Haemoglobin"},
  {category:"Biology",difficulty:"Medium",question:"How many pairs of chromosomes do humans have?",options:["21","22","23","24"],answer:"23"},

  // ── BIOLOGY HARD ──
  {category:"Biology",difficulty:"Hard",question:"What is the full form of DNA?",options:["Deoxyribonucleic Acid","Diribonucleic Acid","Deoxyribose Nucleic Acid","None"],answer:"Deoxyribonucleic Acid"},
  {category:"Biology",difficulty:"Hard",question:"Which enzyme unzips the DNA double helix during replication?",options:["DNA polymerase","RNA polymerase","Helicase","Ligase"],answer:"Helicase"},
  {category:"Biology",difficulty:"Hard",question:"What is the central dogma of molecular biology?",options:["DNA→RNA→Protein","RNA→DNA→Protein","Protein→RNA→DNA","DNA→Protein→RNA"],answer:"DNA→RNA→Protein"},
  {category:"Biology",difficulty:"Hard",question:"What type of cell division produces gametes?",options:["Mitosis","Binary fission","Meiosis","Budding"],answer:"Meiosis"},
  {category:"Biology",difficulty:"Hard",question:"Which neurotransmitter is associated with reward and pleasure?",options:["Serotonin","Acetylcholine","Dopamine","GABA"],answer:"Dopamine"},
  {category:"Biology",difficulty:"Hard",question:"What is the Krebs cycle also known as?",options:["Glycolysis","Citric acid cycle","Calvin cycle","Electron transport"],answer:"Citric acid cycle"},
  {category:"Biology",difficulty:"Hard",question:"Which immunoglobulin is most abundant in blood serum?",options:["IgA","IgM","IgG","IgE"],answer:"IgG"},
  {category:"Biology",difficulty:"Hard",question:"What is the term for programmed cell death?",options:["Necrosis","Apoptosis","Autophagy","Lysis"],answer:"Apoptosis"},
  {category:"Biology",difficulty:"Hard",question:"Which base pairs with Thymine in DNA?",options:["Guanine","Cytosine","Adenine","Uracil"],answer:"Adenine"},
  {category:"Biology",difficulty:"Hard",question:"What is the name of the enzyme that synthesises RNA from a DNA template?",options:["DNA polymerase","Reverse transcriptase","RNA polymerase","Topoisomerase"],answer:"RNA polymerase"},

  // ── HISTORY EASY ──
  {category:"History",difficulty:"Easy",question:"Who was the first President of the USA?",options:["George Washington","Lincoln","Jefferson","Roosevelt"],answer:"George Washington"},
  {category:"History",difficulty:"Easy",question:"In which year did World War II end?",options:["1943","1944","1945","1946"],answer:"1945"},
  {category:"History",difficulty:"Easy",question:"Who built the Taj Mahal?",options:["Akbar","Shah Jahan","Babur","Humayun"],answer:"Shah Jahan"},
  {category:"History",difficulty:"Easy",question:"Which ancient wonder was located in Alexandria?",options:["Colossus of Rhodes","Lighthouse of Alexandria","Hanging Gardens","Statue of Zeus"],answer:"Lighthouse of Alexandria"},
  {category:"History",difficulty:"Easy",question:"Who was known as the 'Maid of Orleans'?",options:["Cleopatra","Marie Curie","Joan of Arc","Queen Victoria"],answer:"Joan of Arc"},
  {category:"History",difficulty:"Easy",question:"In which country did the Industrial Revolution begin?",options:["France","Germany","USA","England"],answer:"England"},
  {category:"History",difficulty:"Easy",question:"Which empire was ruled by Julius Caesar?",options:["Greek","Ottoman","Roman","Persian"],answer:"Roman"},
  {category:"History",difficulty:"Easy",question:"Who invented the telephone?",options:["Edison","Tesla","Bell","Marconi"],answer:"Bell"},
  {category:"History",difficulty:"Easy",question:"The Great Wall of China was primarily built to protect against whom?",options:["Mongols","Persians","Romans","Arabs"],answer:"Mongols"},
  {category:"History",difficulty:"Easy",question:"Which ship sank on its maiden voyage in 1912?",options:["Lusitania","Britannic","Titanic","Olympic"],answer:"Titanic"},

  // ── HISTORY MEDIUM ──
  {category:"History",difficulty:"Medium",question:"Which country was the first to grant women the right to vote?",options:["USA","UK","New Zealand","France"],answer:"New Zealand"},
  {category:"History",difficulty:"Medium",question:"The French Revolution began in which year?",options:["1776","1789","1799","1815"],answer:"1789"},
  {category:"History",difficulty:"Medium",question:"Who was the last Tsar of Russia?",options:["Alexander III","Nicholas I","Nicholas II","Peter the Great"],answer:"Nicholas II"},
  {category:"History",difficulty:"Medium",question:"Which treaty ended World War I?",options:["Treaty of Paris","Treaty of Versailles","Treaty of Vienna","Treaty of Utrecht"],answer:"Treaty of Versailles"},
  {category:"History",difficulty:"Medium",question:"The Berlin Wall fell in which year?",options:["1987","1988","1989","1990"],answer:"1989"},
  {category:"History",difficulty:"Medium",question:"Who led the Indian independence movement nonviolently?",options:["Nehru","Bose","Gandhi","Patel"],answer:"Gandhi"},
  {category:"History",difficulty:"Medium",question:"Which country launched Sputnik, the first artificial satellite?",options:["USA","China","Germany","Soviet Union"],answer:"Soviet Union"},
  {category:"History",difficulty:"Medium",question:"The Renaissance began in which country?",options:["France","England","Italy","Spain"],answer:"Italy"},
  {category:"History",difficulty:"Medium",question:"Who wrote the Communist Manifesto?",options:["Lenin","Engels and Marx","Stalin","Trotsky"],answer:"Engels and Marx"},
  {category:"History",difficulty:"Medium",question:"Which US President abolished slavery?",options:["Washington","Jefferson","Lincoln","Roosevelt"],answer:"Lincoln"},

  // ── HISTORY HARD ──
  {category:"History",difficulty:"Hard",question:"Who was the first Emperor of China?",options:["Kublai Khan","Sun Yat-sen","Qin Shi Huang","Wu Zetian"],answer:"Qin Shi Huang"},
  {category:"History",difficulty:"Hard",question:"The Battle of Thermopylae was fought between which two sides?",options:["Rome and Carthage","Sparta and Persia","Athens and Sparta","Greece and Rome"],answer:"Sparta and Persia"},
  {category:"History",difficulty:"Hard",question:"Which civilisation built Machu Picchu?",options:["Aztec","Maya","Inca","Olmec"],answer:"Inca"},
  {category:"History",difficulty:"Hard",question:"The Magna Carta was signed in which year?",options:["1066","1215","1348","1492"],answer:"1215"},
  {category:"History",difficulty:"Hard",question:"Who commanded the Allied forces on D-Day?",options:["Patton","Churchill","Eisenhower","Montgomery"],answer:"Eisenhower"},
  {category:"History",difficulty:"Hard",question:"The Peloponnesian War was fought between which city-states?",options:["Athens and Sparta","Corinth and Thebes","Sparta and Persia","Athens and Macedon"],answer:"Athens and Sparta"},
  {category:"History",difficulty:"Hard",question:"What was the name of the first permanent English settlement in America?",options:["Plymouth","Boston","Jamestown","Roanoke"],answer:"Jamestown"},
  {category:"History",difficulty:"Hard",question:"Who was the founder of the Mongol Empire?",options:["Timur","Kublai Khan","Genghis Khan","Ögedei Khan"],answer:"Genghis Khan"},
  {category:"History",difficulty:"Hard",question:"Which pharaoh built the Great Pyramid of Giza?",options:["Ramesses II","Tutankhamun","Khufu","Cleopatra"],answer:"Khufu"},
  {category:"History",difficulty:"Hard",question:"The Opium Wars were fought between China and which country?",options:["France","USA","Britain","Russia"],answer:"Britain"},

  // ── GEOGRAPHY EASY ──
  {category:"Geography",difficulty:"Easy",question:"What is the largest ocean?",options:["Indian","Atlantic","Pacific","Arctic"],answer:"Pacific"},
  {category:"Geography",difficulty:"Easy",question:"What is the capital of France?",options:["Berlin","Rome","London","Paris"],answer:"Paris"},
  {category:"Geography",difficulty:"Easy",question:"Which is the longest river in the world?",options:["Amazon","Nile","Yangtze","Mississippi"],answer:"Nile"},
  {category:"Geography",difficulty:"Easy",question:"What is the largest continent?",options:["Africa","North America","Europe","Asia"],answer:"Asia"},
  {category:"Geography",difficulty:"Easy",question:"What is the capital of Australia?",options:["Sydney","Melbourne","Brisbane","Canberra"],answer:"Canberra"},
  {category:"Geography",difficulty:"Easy",question:"Which country has the most natural lakes?",options:["Russia","USA","Brazil","Canada"],answer:"Canada"},
  {category:"Geography",difficulty:"Easy",question:"What is the tallest mountain in the world?",options:["K2","Kangchenjunga","Everest","Lhotse"],answer:"Everest"},
  {category:"Geography",difficulty:"Easy",question:"The Sahara Desert is located in which continent?",options:["Asia","South America","Africa","Australia"],answer:"Africa"},
  {category:"Geography",difficulty:"Easy",question:"Which is the smallest continent?",options:["Europe","Antarctica","Australia","South America"],answer:"Australia"},
  {category:"Geography",difficulty:"Easy",question:"What is the capital of Japan?",options:["Osaka","Kyoto","Hiroshima","Tokyo"],answer:"Tokyo"},

  // ── GEOGRAPHY MEDIUM ──
  {category:"Geography",difficulty:"Medium",question:"What is the smallest country in the world?",options:["Monaco","San Marino","Vatican City","Liechtenstein"],answer:"Vatican City"},
  {category:"Geography",difficulty:"Medium",question:"Which continent is the Sahara Desert in?",options:["Asia","Australia","Africa","South America"],answer:"Africa"},
  {category:"Geography",difficulty:"Medium",question:"Which river flows through Egypt?",options:["Amazon","Congo","Nile","Niger"],answer:"Nile"},
  {category:"Geography",difficulty:"Medium",question:"What is the capital of Brazil?",options:["Rio de Janeiro","São Paulo","Salvador","Brasília"],answer:"Brasília"},
  {category:"Geography",difficulty:"Medium",question:"Which country has the largest population?",options:["USA","India","China","Indonesia"],answer:"India"},
  {category:"Geography",difficulty:"Medium",question:"The Amazon Rainforest is primarily in which country?",options:["Colombia","Peru","Venezuela","Brazil"],answer:"Brazil"},
  {category:"Geography",difficulty:"Medium",question:"Which ocean lies between Africa and Australia?",options:["Pacific","Atlantic","Arctic","Indian"],answer:"Indian"},
  {category:"Geography",difficulty:"Medium",question:"What is the longest mountain range in the world?",options:["Himalayas","Rockies","Alps","Andes"],answer:"Andes"},
  {category:"Geography",difficulty:"Medium",question:"Which country has the most time zones?",options:["Russia","USA","China","Australia"],answer:"Russia"},
  {category:"Geography",difficulty:"Medium",question:"The Strait of Gibraltar connects the Atlantic Ocean to which sea?",options:["Red Sea","Black Sea","Mediterranean Sea","Arabian Sea"],answer:"Mediterranean Sea"},

  // ── GEOGRAPHY HARD ──
  {category:"Geography",difficulty:"Hard",question:"What is the deepest lake in the world?",options:["Caspian Sea","Lake Superior","Lake Baikal","Crater Lake"],answer:"Lake Baikal"},
  {category:"Geography",difficulty:"Hard",question:"Which country has the most land borders?",options:["Russia","China","Brazil","Germany"],answer:"China"},
  {category:"Geography",difficulty:"Hard",question:"What is the name of the tectonic plate under the Pacific Ocean?",options:["Eurasian Plate","Pacific Plate","Indo-Australian Plate","Nazca Plate"],answer:"Pacific Plate"},
  {category:"Geography",difficulty:"Hard",question:"The Mariana Trench is located in which ocean?",options:["Atlantic","Indian","Arctic","Pacific"],answer:"Pacific"},
  {category:"Geography",difficulty:"Hard",question:"Which country is made up of the most islands?",options:["Japan","Indonesia","Philippines","Sweden"],answer:"Sweden"},
  {category:"Geography",difficulty:"Hard",question:"What is the driest desert in the world?",options:["Sahara","Gobi","Atacama","Namib"],answer:"Atacama"},
  {category:"Geography",difficulty:"Hard",question:"Which African country has the most pyramids?",options:["Egypt","Libya","Chad","Sudan"],answer:"Sudan"},
  {category:"Geography",difficulty:"Hard",question:"What is the capital of Kazakhstan?",options:["Almaty","Shymkent","Astana","Karaganda"],answer:"Astana"},
  {category:"Geography",difficulty:"Hard",question:"The Danube River flows into which sea?",options:["Caspian Sea","Mediterranean Sea","Adriatic Sea","Black Sea"],answer:"Black Sea"},
  {category:"Geography",difficulty:"Hard",question:"Which US state is the largest by area?",options:["Texas","California","Montana","Alaska"],answer:"Alaska"},

  // ── GENERAL EASY ──
  {category:"General",difficulty:"Easy",question:"How many continents are there?",options:["5","6","7","8"],answer:"7"},
  {category:"General",difficulty:"Easy",question:"How many days are in a leap year?",options:["364","365","366","367"],answer:"366"},
  {category:"General",difficulty:"Easy",question:"How many colors are in a rainbow?",options:["5","6","7","8"],answer:"7"},
  {category:"General",difficulty:"Easy",question:"What is the currency of Japan?",options:["Yuan","Won","Baht","Yen"],answer:"Yen"},
  {category:"General",difficulty:"Easy",question:"How many sides does a hexagon have?",options:["5","6","7","8"],answer:"6"},
  {category:"General",difficulty:"Easy",question:"What is the opposite of 'transparent'?",options:["Clear","Opaque","Translucent","Shiny"],answer:"Opaque"},
  {category:"General",difficulty:"Easy",question:"How many minutes are in an hour?",options:["30","45","60","90"],answer:"60"},
  {category:"General",difficulty:"Easy",question:"Which planet is known as the Red Planet?",options:["Venus","Jupiter","Saturn","Mars"],answer:"Mars"},
  {category:"General",difficulty:"Easy",question:"What is H2O commonly known as?",options:["Salt","Water","Acid","Oxygen"],answer:"Water"},
  {category:"General",difficulty:"Easy",question:"How many letters are in the English alphabet?",options:["24","25","26","27"],answer:"26"},

  // ── GENERAL MEDIUM ──
  {category:"General",difficulty:"Medium",question:"What is the largest planet in our solar system?",options:["Saturn","Earth","Jupiter","Neptune"],answer:"Jupiter"},
  {category:"General",difficulty:"Medium",question:"Who wrote 'Romeo and Juliet'?",options:["Charles Dickens","Shakespeare","Tolkien","Austen"],answer:"Shakespeare"},
  {category:"General",difficulty:"Medium",question:"Which element is represented by the symbol 'Fe'?",options:["Fluorine","Fermium","Iron","Francium"],answer:"Iron"},
  {category:"General",difficulty:"Medium",question:"How many players are on a standard football (soccer) team?",options:["9","10","11","12"],answer:"11"},
  {category:"General",difficulty:"Medium",question:"Which country invented paper?",options:["India","Egypt","China","Greece"],answer:"China"},
  {category:"General",difficulty:"Medium",question:"What is the speed of sound in air (approx)?",options:["343 m/s","300 m/s","500 m/s","200 m/s"],answer:"343 m/s"},
  {category:"General",difficulty:"Medium",question:"Who painted the Mona Lisa?",options:["Michelangelo","Raphael","Da Vinci","Botticelli"],answer:"Da Vinci"},
  {category:"General",difficulty:"Medium",question:"What is the largest mammal on Earth?",options:["Elephant","Giraffe","Blue Whale","Hippopotamus"],answer:"Blue Whale"},
  {category:"General",difficulty:"Medium",question:"In which year did man first land on the Moon?",options:["1965","1967","1969","1971"],answer:"1969"},
  {category:"General",difficulty:"Medium",question:"What is the chemical symbol for iron?",options:["Ir","In","Fe","Fr"],answer:"Fe"},

  // ── GENERAL HARD ──
  {category:"General",difficulty:"Hard",question:"What is the hardest natural substance on Earth?",options:["Gold","Iron","Diamond","Quartz"],answer:"Diamond"},
  {category:"General",difficulty:"Hard",question:"Which mathematician proposed the incompleteness theorems?",options:["Euler","Gödel","Turing","Cantor"],answer:"Gödel"},
  {category:"General",difficulty:"Hard",question:"What is the Fibonacci sequence?",options:["Each number is the product of the two before it","Each number is the sum of the two before it","Each number doubles the previous","Each number is the square of the previous"],answer:"Each number is the sum of the two before it"},
  {category:"General",difficulty:"Hard",question:"Who developed the theory of general relativity?",options:["Newton","Bohr","Einstein","Heisenberg"],answer:"Einstein"},
  {category:"General",difficulty:"Hard",question:"What is the name of the longest bone in the human body?",options:["Tibia","Fibula","Humerus","Femur"],answer:"Femur"},
  {category:"General",difficulty:"Hard",question:"Which country has the most UNESCO World Heritage Sites?",options:["China","India","France","Italy"],answer:"Italy"},
  {category:"General",difficulty:"Hard",question:"What is the Turing Test designed to evaluate?",options:["Processing speed","Machine intelligence","Memory capacity","Code accuracy"],answer:"Machine intelligence"},
  {category:"General",difficulty:"Hard",question:"The word 'robot' originated from which language?",options:["German","Polish","Czech","Slovak"],answer:"Czech"},
  {category:"General",difficulty:"Hard",question:"Which ocean is the saltiest?",options:["Pacific","Indian","Atlantic","Arctic"],answer:"Atlantic"},
  {category:"General",difficulty:"Hard",question:"What is the term for a group of stars forming a pattern?",options:["Galaxy","Nebula","Constellation","Cluster"],answer:"Constellation"},

  // ── COMPUTER SCIENCE EASY ──
  {category:"Computer Science",difficulty:"Easy",question:"What does CPU stand for?",options:["Central Processing Unit","Computer Personal Unit","Central Program Unit","Control Processing Unit"],answer:"Central Processing Unit"},
  {category:"Computer Science",difficulty:"Easy",question:"What does HTML stand for?",options:["Hyper Text Markup Language","High Transfer Markup Language","Hyper Transfer Mode Language","None"],answer:"Hyper Text Markup Language"},
  {category:"Computer Science",difficulty:"Easy",question:"Which language is used for web styling?",options:["HTML","JavaScript","CSS","Python"],answer:"CSS"},
  {category:"Computer Science",difficulty:"Easy",question:"What does 'www' stand for?",options:["World Wide Web","World Web Works","Wide World Web","Web World Wide"],answer:"World Wide Web"},
  {category:"Computer Science",difficulty:"Easy",question:"Which of these is an input device?",options:["Monitor","Printer","Speaker","Keyboard"],answer:"Keyboard"},
  {category:"Computer Science",difficulty:"Easy",question:"What is a byte made up of?",options:["4 bits","8 bits","16 bits","32 bits"],answer:"8 bits"},
  {category:"Computer Science",difficulty:"Easy",question:"Which symbol is used for 'and' in most programming languages?",options:["||","&&","!!","##"],answer:"&&"},
  {category:"Computer Science",difficulty:"Easy",question:"What does 'OS' stand for?",options:["Open Source","Optical System","Operating System","Output Stream"],answer:"Operating System"},
  {category:"Computer Science",difficulty:"Easy",question:"Which company created the Python programming language?",options:["Microsoft","Google","Python Foundation","Guido van Rossum"],answer:"Guido van Rossum"},
  {category:"Computer Science",difficulty:"Easy",question:"What does 'USB' stand for?",options:["Universal Serial Bus","Universal System Bus","Unified Serial Bus","Universal Storage Block"],answer:"Universal Serial Bus"},

  // ── COMPUTER SCIENCE MEDIUM ──
  {category:"Computer Science",difficulty:"Medium",question:"What does RAM stand for?",options:["Random Access Memory","Read Access Memory","Rapid Access Memory","Run Access Memory"],answer:"Random Access Memory"},
  {category:"Computer Science",difficulty:"Medium",question:"Which of these is a programming language?",options:["HTTP","FTP","Python","HTML"],answer:"Python"},
  {category:"Computer Science",difficulty:"Medium",question:"What does SQL stand for?",options:["Structured Query Language","Simple Query Language","Standard Query Logic","Sequential Query Language"],answer:"Structured Query Language"},
  {category:"Computer Science",difficulty:"Medium",question:"Which data structure follows LIFO order?",options:["Queue","Array","Stack","Linked List"],answer:"Stack"},
  {category:"Computer Science",difficulty:"Medium",question:"What is the base of the binary number system?",options:["2","8","10","16"],answer:"2"},
  {category:"Computer Science",difficulty:"Medium",question:"Which protocol is used to send emails?",options:["FTP","HTTP","SMTP","SSH"],answer:"SMTP"},
  {category:"Computer Science",difficulty:"Medium",question:"What does an IP address identify?",options:["File type","Network device","Browser","Operating system"],answer:"Network device"},
  {category:"Computer Science",difficulty:"Medium",question:"What is the function of a compiler?",options:["Runs code line by line","Converts source code to machine code","Manages memory","Stores files"],answer:"Converts source code to machine code"},
  {category:"Computer Science",difficulty:"Medium",question:"Which of these is not an OOP concept?",options:["Encapsulation","Polymorphism","Compilation","Inheritance"],answer:"Compilation"},
  {category:"Computer Science",difficulty:"Medium",question:"What does 'DNS' stand for?",options:["Domain Name System","Data Network Service","Digital Node Server","Distributed Name Service"],answer:"Domain Name System"},

  // ── COMPUTER SCIENCE HARD ──
  {category:"Computer Science",difficulty:"Hard",question:"What is the time complexity of binary search?",options:["O(n)","O(n²)","O(log n)","O(1)"],answer:"O(log n)"},
  {category:"Computer Science",difficulty:"Hard",question:"Which sorting algorithm has the best average time complexity?",options:["Bubble Sort","Selection Sort","Quick Sort","Insertion Sort"],answer:"Quick Sort"},
  {category:"Computer Science",difficulty:"Hard",question:"What is a deadlock in operating systems?",options:["Memory overflow","Two processes waiting on each other indefinitely","CPU overheating","Corrupted file system"],answer:"Two processes waiting on each other indefinitely"},
  {category:"Computer Science",difficulty:"Hard",question:"What does ACID stand for in databases?",options:["Atomicity Consistency Isolation Durability","Access Control Identity Domain","Array Cache Index Data","Asynchronous Code Input Data"],answer:"Atomicity Consistency Isolation Durability"},
  {category:"Computer Science",difficulty:"Hard",question:"In networking, what does OSI stand for?",options:["Open Systems Interconnection","Online Service Infrastructure","Optical Signal Interface","Open Source Internet"],answer:"Open Systems Interconnection"},
  {category:"Computer Science",difficulty:"Hard",question:"Which data structure is used for breadth-first search?",options:["Stack","Heap","Queue","Tree"],answer:"Queue"},
  {category:"Computer Science",difficulty:"Hard",question:"What is a Turing Machine?",options:["A physical computer","A theoretical model of computation","A sorting algorithm","A type of neural network"],answer:"A theoretical model of computation"},
  {category:"Computer Science",difficulty:"Hard",question:"What is the difference between TCP and UDP?",options:["TCP is faster","UDP guarantees delivery","TCP guarantees delivery, UDP does not","They are identical"],answer:"TCP guarantees delivery, UDP does not"},
  {category:"Computer Science",difficulty:"Hard",question:"What does NP-hard mean in complexity theory?",options:["No solution exists","At least as hard as the hardest NP problems","Solved in linear time","Runs on multiple processors"],answer:"At least as hard as the hardest NP problems"},
  {category:"Computer Science",difficulty:"Hard",question:"Which hashing algorithm produces a 256-bit digest?",options:["MD5","SHA-1","SHA-256","CRC32"],answer:"SHA-256"},

];

/* ── HELPERS ── */

function getParam(key) {
  return new URLSearchParams(window.location.search).get(key) || "";
}

/* ── HOME PAGE ── */

function startQuiz() {
  const username = document.getElementById("username").value.trim();
  if (!username) { alert("Please enter your name!"); return; }

  const category   = document.getElementById("category").value;
  const difficulty = document.getElementById("difficulty").value;

  window.location.href =
    `quiz.html?username=${encodeURIComponent(username)}&category=${encodeURIComponent(category)}&difficulty=${encodeURIComponent(difficulty)}`;
}

/* ── QUIZ PAGE ── */

let quizQuestions = [];
let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let timer;
let timeLeft = 10;

if (window.location.pathname.includes("quiz.html")) {
  const category   = getParam("category");
  const difficulty = getParam("difficulty");

  quizQuestions = questions
    .filter(q => q.category === category && q.difficulty === difficulty)
    .sort(() => Math.random() - 0.5)
    .slice(0, 10);

  if (quizQuestions.length === 0) {
    document.getElementById("question").innerText = "No questions available for this selection!";
  } else {
    showQuestion();
  }
}

function showQuestion() {
  selectedOption = null;

  const total = quizQuestions.length;
  const q = quizQuestions[currentQuestion];

  document.getElementById("question").innerText = q.question;
  document.getElementById("progress").innerText =
    "Question " + (currentQuestion + 1) + " / " + total;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(option => {
    const div = document.createElement("div");
    div.className = "option";
    div.innerText = option;
    div.onclick = function () {
      document.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
      div.classList.add("selected");
      selectedOption = option;
    };
    optionsDiv.appendChild(div);
  });

  startTimer();
}

function nextQuestion() {
  clearInterval(timer);
  checkAnswer();
  currentQuestion++;

  if (currentQuestion < quizQuestions.length) {
    showQuestion();
  } else {
    finishQuiz();
  }
}

function checkAnswer() {
  if (selectedOption === quizQuestions[currentQuestion].answer) {
    score++;
  }
}

function startTimer() {
  clearInterval(timer);
  timeLeft = 10;
  document.getElementById("timer").innerText = timeLeft;

  timer = setInterval(function () {
    timeLeft--;
    document.getElementById("timer").innerText = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function finishQuiz() {
  clearInterval(timer);

  const username   = getParam("username");
  const category   = getParam("category");
  const difficulty = getParam("difficulty");
  const total      = quizQuestions.length;

  /* Save to leaderboard */
  const entry = { username, category, difficulty, score, total, date: new Date().toLocaleDateString() };
  const board = JSON.parse(localStorage.getItem("leaderboard") || "[]");
  board.push(entry);
  board.sort((a, b) => b.score - a.score);
  localStorage.setItem("leaderboard", JSON.stringify(board));

  /* Show result on quiz page */
  document.querySelector(".quiz-header").style.display = "none";
  document.querySelector(".card").innerHTML = `
    <div class="result-box">
      <h2>Quiz Complete! 🎉</h2>
      <p class="result-name">Well done, <strong>${username}</strong>!</p>
      <div class="result-score">${score} / ${total}</div>
      <p class="result-sub">${category} · ${difficulty}</p>
      <a href="index.html" class="btn-link">Play Again</a>
      <a href="leaderboard.html" class="btn-link secondary">View Leaderboard</a>
    </div>`;
}

/* ── LEADERBOARD PAGE ── */

if (window.location.pathname.includes("leaderboard.html")) {
  const board = JSON.parse(localStorage.getItem("leaderboard") || "[]");
  const ul    = document.getElementById("leaderboard");

  // Filter out corrupt/old entries with missing fields
  const cleanBoard = board.filter(e =>
    e.username && e.username !== "undefined" &&
    e.category && e.category !== "undefined" &&
    e.difficulty && e.difficulty !== "undefined" &&
    e.score !== undefined && e.total !== undefined
  );
  localStorage.setItem("leaderboard", JSON.stringify(cleanBoard));

  if (cleanBoard.length === 0) {
    ul.innerHTML = "<li class='empty'>No scores yet. Play a quiz!</li>";
  } else {
    cleanBoard.forEach((entry, i) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span class="rank">#${i + 1}</span>
        <span class="lb-name">${entry.username}</span>
        <span class="lb-meta">${entry.category} · ${entry.difficulty}</span>
        <span class="lb-score">${entry.score}/${entry.total}</span>`;
      ul.appendChild(li);
    });
  }
}