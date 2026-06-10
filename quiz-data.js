const QUIZ_DATA = {
  polity: [
    {
      q: "Which Article of the Indian Constitution abolishes untouchability?",
      options: ["Article 14", "Article 17", "Article 21", "Article 25"],
      answer: 1,
      explanation: "Article 17 abolishes untouchability and forbids its practice in any form."
    },
    {
      q: "The concept of 'Judicial Review' in India is borrowed from which country?",
      options: ["UK", "USA", "Canada", "Australia"],
      answer: 1,
      explanation: "Judicial Review was borrowed from the USA, allowing courts to examine constitutionality of laws."
    },
    {
      q: "Which Schedule of the Indian Constitution contains the list of recognized languages?",
      options: ["7th Schedule", "8th Schedule", "9th Schedule", "10th Schedule"],
      answer: 1,
      explanation: "The 8th Schedule lists 22 officially recognized languages of India."
    },
    {
      q: "The President of India is elected by:",
      options: ["Direct election by people", "Elected members of both Houses of Parliament only", "Elected members of Parliament and State Legislative Assemblies", "All members of Parliament"],
      answer: 2,
      explanation: "The President is elected by elected members of Parliament and State Legislative Assemblies through proportional representation."
    },
    {
      q: "Which Article deals with the Right to Constitutional Remedies?",
      options: ["Article 30", "Article 32", "Article 35", "Article 39"],
      answer: 1,
      explanation: "Article 32 provides the right to move the Supreme Court for enforcement of Fundamental Rights. Dr. Ambedkar called it the 'Heart and Soul' of the Constitution."
    },
    {
      q: "The 'Zero Hour' in Indian Parliament starts at:",
      options: ["9:00 AM", "11:00 AM", "12:00 Noon", "2:00 PM"],
      answer: 2,
      explanation: "Zero Hour starts at 12 noon, immediately after Question Hour. It is not mentioned in the Rules of Procedure."
    },
    {
      q: "Which Amendment introduced the Anti-Defection Law in India?",
      options: ["42nd Amendment", "44th Amendment", "52nd Amendment", "61st Amendment"],
      answer: 2,
      explanation: "The 52nd Constitutional Amendment Act, 1985 added the Tenth Schedule (Anti-Defection Law) to the Constitution."
    },
    {
      q: "The Preamble of the Indian Constitution was amended by which Constitutional Amendment?",
      options: ["24th Amendment", "42nd Amendment", "44th Amendment", "46th Amendment"],
      answer: 1,
      explanation: "The 42nd Amendment (1976) added the words 'Socialist', 'Secular', and 'Integrity' to the Preamble."
    },
    {
      q: "Which body is described as the 'Fifth Wheel of the Coach' in Indian polity?",
      options: ["Supreme Court", "Planning Commission", "Finance Commission", "Rajya Sabha"],
      answer: 3,
      explanation: "Rajya Sabha is sometimes called the 'Fifth Wheel of the Coach' as it was considered unnecessary by some, but it serves as the Council of States."
    },
    {
      q: "Article 370 of the Indian Constitution granted special status to which state?",
      options: ["Sikkim", "Nagaland", "Jammu & Kashmir", "Mizoram"],
      answer: 2,
      explanation: "Article 370 granted special autonomous status to Jammu & Kashmir. It was abrogated in August 2019."
    },
    {
      q: "The concept of 'Directive Principles of State Policy' was borrowed from:",
      options: ["USA", "UK", "Ireland", "Australia"],
      answer: 2,
      explanation: "DPSPs were borrowed from the Irish Constitution of 1937."
    },
    {
      q: "Which is NOT a Fundamental Duty under Article 51A?",
      options: ["To vote in elections", "To protect the environment", "To develop scientific temper", "To uphold the Constitution"],
      answer: 0,
      explanation: "Voting is not a Fundamental Duty under Article 51A, though it is considered a civic duty."
    }
  ],
  history: [
    {
      q: "The Harappan civilization is also known as:",
      options: ["Vedic civilization", "Indus Valley civilization", "Dravidian civilization", "Aryan civilization"],
      answer: 1,
      explanation: "The Harappan civilization is also called Indus Valley Civilization, flourishing around 2500 BCE."
    },
    {
      q: "Who founded the Maurya Empire?",
      options: ["Ashoka", "Bindusara", "Chandragupta Maurya", "Bimbasara"],
      answer: 2,
      explanation: "Chandragupta Maurya founded the Maurya Empire around 322 BCE with help of Chanakya (Kautilya)."
    },
    {
      q: "The Battle of Plassey (1757) was fought between:",
      options: ["British and Marathas", "British and Nawab of Bengal", "British and Hyder Ali", "British and Mughals"],
      answer: 1,
      explanation: "The Battle of Plassey was fought between Robert Clive's British forces and Siraj ud-Daulah, Nawab of Bengal."
    },
    {
      q: "The Quit India Movement was launched in:",
      options: ["1940", "1942", "1944", "1945"],
      answer: 1,
      explanation: "Mahatma Gandhi launched the Quit India Movement on August 8, 1942, with the slogan 'Do or Die'."
    },
    {
      q: "Who was the first Indian to join the Indian Civil Service (ICS)?",
      options: ["Surendranath Banerjee", "Satyendranath Tagore", "Rabindranath Tagore", "Gopal Krishna Gokhale"],
      answer: 1,
      explanation: "Satyendranath Tagore (elder brother of Rabindranath Tagore) was the first Indian to join the ICS in 1863."
    },
    {
      q: "The Partition of Bengal (1905) was annulled in:",
      options: ["1906", "1908", "1911", "1913"],
      answer: 2,
      explanation: "The Partition of Bengal was annulled in 1911 during the Delhi Durbar by King George V."
    },
    {
      q: "Which Mughal emperor built the Taj Mahal?",
      options: ["Akbar", "Jahangir", "Shah Jahan", "Aurangzeb"],
      answer: 2,
      explanation: "Shah Jahan built the Taj Mahal in memory of his wife Mumtaz Mahal between 1632 and 1653."
    },
    {
      q: "The First War of Indian Independence was fought in:",
      options: ["1847", "1857", "1867", "1877"],
      answer: 1,
      explanation: "The Revolt of 1857 (First War of Independence) began on May 10, 1857 at Meerut."
    },
    {
      q: "Who founded the Indian National Congress in 1885?",
      options: ["Dadabhai Naoroji", "A.O. Hume", "Bal Gangadhar Tilak", "Gopal Krishna Gokhale"],
      answer: 1,
      explanation: "Allan Octavian Hume, a retired British civil servant, founded the Indian National Congress in 1885."
    },
    {
      q: "The Champaran Satyagraha (1917) was against which system?",
      options: ["Salt tax", "Indigo cultivation system", "Land revenue system", "Textile tariffs"],
      answer: 1,
      explanation: "The Champaran Satyagraha was against the 'tinkathia' system forcing peasants to grow indigo on 3/20th of their land."
    }
  ],
  geography: [
    {
      q: "Which is the longest river in India?",
      options: ["Brahmaputra", "Godavari", "Ganga", "Yamuna"],
      answer: 2,
      explanation: "The Ganga is the longest river in India with a length of about 2525 km."
    },
    {
      q: "The Deccan Plateau is bounded by which mountain ranges?",
      options: ["Himalayas and Vindhyas", "Western Ghats, Eastern Ghats, and Satpura", "Aravalli and Satpura", "Nilgiri and Cardamom Hills"],
      answer: 1,
      explanation: "The Deccan Plateau is bounded by the Western Ghats on the west, Eastern Ghats on the east, and Satpura-Vindhya ranges on the north."
    },
    {
      q: "Which type of soil is most suitable for cotton cultivation?",
      options: ["Alluvial soil", "Red soil", "Black (Regur) soil", "Laterite soil"],
      answer: 2,
      explanation: "Black soil (Regur or black cotton soil) is most suitable for cotton due to its moisture retention capacity."
    },
    {
      q: "The Tropic of Cancer passes through how many Indian states?",
      options: ["6", "7", "8", "9"],
      answer: 2,
      explanation: "The Tropic of Cancer passes through 8 Indian states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram."
    },
    {
      q: "Which ocean current keeps Western Europe warm?",
      options: ["California Current", "Labrador Current", "North Atlantic Drift", "Benguela Current"],
      answer: 2,
      explanation: "The North Atlantic Drift (an extension of the Gulf Stream) keeps Western Europe much warmer than its latitude would suggest."
    },
    {
      q: "Loktak Lake, the largest freshwater lake in Northeast India, is located in:",
      options: ["Assam", "Meghalaya", "Manipur", "Nagaland"],
      answer: 2,
      explanation: "Loktak Lake is located in Manipur and is famous for phumdis (floating biomass islands)."
    },
    {
      q: "Which passes connects India to Tibet through Sikkim?",
      options: ["Shipki La", "Nathu La", "Rohtang Pass", "Zoji La"],
      answer: 1,
      explanation: "Nathu La Pass in Sikkim connects India to Tibet (China). It was reopened for trade in 2006."
    },
    {
      q: "The Eastern Ghats are dissected by which rivers?",
      options: ["Krishna and Cauvery", "Mahanadi, Godavari, Krishna, Cauvery", "Godavari and Krishna only", "Tapti and Narmada"],
      answer: 1,
      explanation: "Rivers like Mahanadi, Godavari, Krishna, and Cauvery cut through the Eastern Ghats, making them discontinuous."
    },
    {
      q: "Which state has the longest coastline in India?",
      options: ["Maharashtra", "Tamil Nadu", "Andhra Pradesh", "Gujarat"],
      answer: 3,
      explanation: "Gujarat has the longest coastline in India at approximately 1600 km."
    },
    {
      q: "The 'Roaring Forties' are:",
      options: ["Ocean currents in Pacific", "Strong westerly winds between 40°-50° South latitude", "Tropical cyclones in Atlantic", "Jet streams in upper atmosphere"],
      answer: 1,
      explanation: "Roaring Forties are strong westerly winds found in the Southern Hemisphere between 40° and 50° south latitude."
    }
  ],
  economy: [
    {
      q: "Which committee recommended the introduction of GST in India?",
      options: ["Chelliah Committee", "Kelkar Committee", "Vijay Kelkar Task Force", "Asim Dasgupta Committee"],
      answer: 3,
      explanation: "The Asim Dasgupta Committee (Empowered Committee of State Finance Ministers) played a key role in designing GST."
    },
    {
      q: "The NITI Aayog replaced which body in 2015?",
      options: ["Finance Commission", "Planning Commission", "National Development Council", "Inter-State Council"],
      answer: 1,
      explanation: "NITI Aayog replaced the Planning Commission on January 1, 2015, with a different mandate focused on cooperative federalism."
    },
    {
      q: "Which is the highest decision-making body for monetary policy in India?",
      options: ["RBI Board", "Monetary Policy Committee (MPC)", "Finance Ministry", "Economic Advisory Council"],
      answer: 1,
      explanation: "The Monetary Policy Committee (MPC), constituted under Section 45ZB of RBI Act, sets the benchmark policy rate (repo rate)."
    },
    {
      q: "The Pradhan Mantri Jan Dhan Yojana is related to:",
      options: ["Housing for all", "Financial inclusion", "Skill development", "Rural employment"],
      answer: 1,
      explanation: "PMJDY (launched Aug 28, 2014) aims at financial inclusion by ensuring access to financial services for all households."
    },
    {
      q: "Base Erosion and Profit Shifting (BEPS) is a concept related to:",
      options: ["Banking sector reforms", "International taxation", "Agricultural subsidies", "Trade deficits"],
      answer: 1,
      explanation: "BEPS refers to tax avoidance strategies that exploit gaps in tax rules to artificially shift profits to low-tax jurisdictions. OECD leads BEPS project."
    },
    {
      q: "Which index measures inflation at the wholesale level in India?",
      options: ["CPI", "WPI", "PPI", "GDP Deflator"],
      answer: 1,
      explanation: "WPI (Wholesale Price Index) measures inflation at the wholesale/producer level. CPI measures retail-level inflation."
    },
    {
      q: "The MUDRA Yojana provides loans up to:",
      options: ["₹50,000", "₹5 lakh", "₹10 lakh", "₹20 lakh"],
      answer: 2,
      explanation: "MUDRA (Micro Units Development & Refinance Agency) provides loans up to ₹10 lakh to micro enterprises under Shishu, Kishore, and Tarun categories."
    },
    {
      q: "Which country is India's largest trading partner (2023-24)?",
      options: ["China", "USA", "UAE", "Saudi Arabia"],
      answer: 1,
      explanation: "The USA is India's largest trading partner overall when accounting for both imports and exports."
    }
  ],
  environment: [
    {
      q: "The Kyoto Protocol is related to:",
      options: ["Ozone layer protection", "Climate change and greenhouse gas reduction", "Biodiversity conservation", "Marine pollution"],
      answer: 1,
      explanation: "The Kyoto Protocol (1997) is an international treaty committing signatories to reduce greenhouse gas emissions."
    },
    {
      q: "Which Article of the Indian Constitution deals with protection of environment?",
      options: ["Article 21", "Article 48A", "Article 51A(g)", "Both 48A and 51A(g)"],
      answer: 3,
      explanation: "Article 48A (DPSP) directs the state to protect the environment. Article 51A(g) makes it a Fundamental Duty of citizens to protect the environment."
    },
    {
      q: "The 'Biological Diversity Act' of India was enacted in:",
      options: ["1999", "2002", "2006", "2010"],
      answer: 1,
      explanation: "The Biological Diversity Act was enacted in 2002 to give effect to the UN Convention on Biological Diversity."
    },
    {
      q: "CAMPA stands for:",
      options: ["Central Afforestation Management and Planning Authority", "Compensatory Afforestation Fund Management and Planning Authority", "Central Authority for Management of Protected Areas", "None of these"],
      answer: 1,
      explanation: "CAMPA - Compensatory Afforestation Fund Management and Planning Authority manages funds for afforestation to compensate for forest land diverted for development."
    },
    {
      q: "Which is the world's first country to give legal rights to rivers?",
      options: ["India", "Bolivia", "New Zealand", "Ecuador"],
      answer: 2,
      explanation: "New Zealand granted legal personhood to the Whanganui River in 2017. India's Uttarakhand HC also gave rights to Ganga/Yamuna but was stayed by Supreme Court."
    },
    {
      q: "The Ramsar Convention is related to:",
      options: ["Endangered species", "Wetland conservation", "Coral reef protection", "Desert ecosystem"],
      answer: 1,
      explanation: "The Ramsar Convention (1971) is an international treaty for conservation and sustainable use of wetlands."
    },
    {
      q: "Which gas is primarily responsible for the depletion of the ozone layer?",
      options: ["Carbon dioxide", "Methane", "Chlorofluorocarbons (CFCs)", "Nitrous oxide"],
      answer: 2,
      explanation: "CFCs (Chlorofluorocarbons) are the primary cause of ozone layer depletion. The Montreal Protocol (1987) phased them out."
    },
    {
      q: "Project Tiger was launched in:",
      options: ["1969", "1973", "1977", "1980"],
      answer: 1,
      explanation: "Project Tiger was launched in 1973 by PM Indira Gandhi. It started with 9 tiger reserves; now there are 54."
    }
  ],
  science: [
    {
      q: "Which mission was India's first Mars mission?",
      options: ["Chandrayaan-1", "Mangalyaan (MOM)", "Aditya-L1", "Astrosat"],
      answer: 1,
      explanation: "Mangalyaan (Mars Orbiter Mission) launched in November 2013 made India the first Asian nation to reach Mars orbit and ISRO the fourth space agency globally."
    },
    {
      q: "What is 'CRISPR-Cas9' technology used for?",
      options: ["Cancer treatment", "Gene editing", "Vaccine development", "Drug delivery"],
      answer: 1,
      explanation: "CRISPR-Cas9 is a gene-editing tool that allows scientists to edit DNA sequences with high precision. The 2020 Nobel Prize in Chemistry was awarded for this."
    },
    {
      q: "The 'Internet of Things' (IoT) refers to:",
      options: ["A new internet protocol", "Network of physical devices connected to the internet", "Cloud computing services", "Artificial intelligence applications"],
      answer: 1,
      explanation: "IoT refers to interconnected physical devices embedded with sensors, software, and connectivity to exchange data over the internet."
    },
    {
      q: "Which is NOT a renewable source of energy?",
      options: ["Solar energy", "Wind energy", "Natural gas", "Tidal energy"],
      answer: 2,
      explanation: "Natural gas is a fossil fuel and non-renewable. Solar, wind, and tidal energies are renewable sources."
    },
    {
      q: "5G technology primarily operates on which spectrum?",
      options: ["Low band only", "Mid band only", "High band (mmWave) only", "Low, Mid, and High band spectrum"],
      answer: 3,
      explanation: "5G uses three spectrum bands: low band (wide coverage), mid band (balance), and high band mmWave (ultra-fast, short range)."
    },
    {
      q: "Which Indian scientist won the Nobel Prize in Physics in 1930?",
      options: ["Homi Bhabha", "C.V. Raman", "Satyendra Nath Bose", "Vikram Sarabhai"],
      answer: 1,
      explanation: "Sir C.V. Raman won the Nobel Prize in Physics in 1930 for discovering the 'Raman Effect' (scattering of light)."
    }
  ],
  currentAffairs: [
    {
      q: "India's G20 Presidency theme was:",
      options: ["One Earth, One Family, One Future", "Vasudhaiva Kutumbakam", "Both A and B (B is the theme, A is the motto)", "Sustainable Development for All"],
      answer: 2,
      explanation: "India's G20 Presidency (2022-23) theme was 'Vasudhaiva Kutumbakam' (One Earth, One Family, One Future) - from the Maha Upanishad."
    },
    {
      q: "The Unified Payments Interface (UPI) is regulated by:",
      options: ["Ministry of Finance", "SEBI", "NPCI (National Payments Corporation of India)", "RBI directly"],
      answer: 2,
      explanation: "UPI is operated by NPCI (National Payments Corporation of India) under the aegis of RBI and IBA."
    },
    {
      q: "The PM-KUSUM scheme is related to:",
      options: ["Solar pumps for farmers", "Urban housing", "Skill development", "Water conservation"],
      answer: 0,
      explanation: "PM-KUSUM (Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan) scheme promotes installation of solar pumps and grid-connected solar power plants for farmers."
    },
    {
      q: "Operation Kaveri (2023) was related to:",
      options: ["Flood relief in Kerala", "Evacuation of Indians from Sudan", "Counter-terrorism in J&K", "COVID vaccination drive"],
      answer: 1,
      explanation: "Operation Kaveri (April-May 2023) was India's evacuation mission to bring back Indian nationals stranded in conflict-hit Sudan."
    },
    {
      q: "The 'One Nation, One Ration Card' scheme aims at:",
      options: ["Uniform food prices across India", "Portability of ration cards across states", "Single ration card for all family members", "Digital ration cards only"],
      answer: 1,
      explanation: "One Nation One Ration Card (ONORC) allows beneficiaries to access their entitled foodgrains from any Fair Price Shop across India."
    }
  ]
};

const EDITORIALS_INFO = [
  {
    date: "2026-06-07",
    title: "India's Climate Finance Gap: Bridging the Trillion-Dollar Divide",
    summary: "India faces a massive climate finance gap as it transitions to renewable energy. The editorial discusses how developed nations' $100 billion annual climate finance pledge remains unfulfilled, and what this means for India's green transition targets.",
    keywords: ["Climate Finance", "COP30", "Green Transition", "Paris Agreement", "NCQG"],
    syllabus: "Environment, International Relations, Economy",
    vocab: [
      { word: "NCQG", meaning: "New Collective Quantified Goal - the post-2025 climate finance target under UNFCCC" },
      { word: "Loss and Damage", meaning: "Compensation to developing nations for climate-related losses beyond adaptation" },
      { word: "Carbon Credits", meaning: "Tradeable certificates representing reduction of one metric ton of CO2" }
    ]
  },
  {
    date: "2026-06-06",
    title: "Electoral Reforms: The Road Not Taken",
    summary: "Examines why electoral reforms remain a perennial demand with little progress. Discusses simultaneous elections debate, state funding of elections, and the role of the Election Commission in ensuring free and fair polls.",
    keywords: ["Electoral Reform", "One Nation One Election", "ECI", "NOTA", "Electoral Bonds"],
    syllabus: "Indian Polity, Governance",
    vocab: [
      { word: "Model Code of Conduct", meaning: "Set of guidelines issued by ECI to regulate political parties during elections" },
      { word: "Delimitation", meaning: "Process of fixing the number and boundaries of constituencies" },
      { word: "Anti-defection law", meaning: "10th Schedule provision that disqualifies legislators who defect from their party" }
    ]
  },
  {
    date: "2026-06-05",
    title: "Rethinking Agricultural Subsidies: From Input to Income Support",
    summary: "Critically analyzes India's agricultural subsidy regime focusing on fertilizer, power, and water subsidies. Argues for a shift towards direct income support to farmers as practiced in PM-KISAN.",
    keywords: ["Agricultural Subsidies", "PM-KISAN", "DBT", "Fertilizer Subsidy", "MSP"],
    syllabus: "Indian Economy, Agriculture, Government Schemes",
    vocab: [
      { word: "DBT", meaning: "Direct Benefit Transfer - transferring subsidies directly to beneficiary bank accounts" },
      { word: "NBS scheme", meaning: "Nutrient Based Subsidy - fixed subsidy per kg of nutrient for fertilizers" },
      { word: "WTO Green Box", meaning: "Agricultural subsidies permitted by WTO as they cause minimal trade distortion" }
    ]
  }
];
