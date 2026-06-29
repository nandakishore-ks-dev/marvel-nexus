// =============================================
//  MARVEL NEXUS — HEROES DATA
// =============================================

const HEROES = {
  ironman: {
    name: "IRON MAN",
    alias: "Tony Stark",
    eyebrow: "GENIUS · BILLIONAIRE · PLAYBOY · PHILANTHROPIST",
    bio: "A genius engineer and billionaire industrialist, Tony Stark built a powered suit of armor to save his own life — and went on to become one of the most formidable heroes in human history. His intellect rivals any force in the universe.",
    quote: '"I am Iron Man."',
    icon: "fas fa-bolt",
    color: "#e8b800",
    avatarClass: "ironman-avatar",
    powers: ["Arc Reactor Tech", "Repulsor Beams", "Iron Man Armor", "Genius IQ", "Time Travel"],
    stats: { POWER: 90, INTELLIGENCE: 99, SPEED: 80, DURABILITY: 85, COMBAT: 78 },
    signature: "Built the first Iron Man suit in a cave. With scraps.",
    totalPower: 86
  },
  thor: {
    name: "THOR",
    alias: "Son of Odin",
    eyebrow: "GOD OF THUNDER · ASGARDIAN KING",
    bio: "The Asgardian God of Thunder, wielder of Mjolnir and Stormbreaker. Son of Odin. Thor is one of the most powerful beings in the Nine Realms, capable of leveling entire cities with a single bolt of lightning.",
    quote: '"I have nothing to prove to you."',
    icon: "fas fa-cloud-bolt",
    color: "#4fc3f7",
    avatarClass: "thor-avatar",
    powers: ["God of Thunder", "Mjolnir", "Stormbreaker", "Godly Strength", "Lightning Control"],
    stats: { POWER: 97, INTELLIGENCE: 65, SPEED: 88, DURABILITY: 95, COMBAT: 90 },
    signature: "The only being to withstand the force of a dying star.",
    totalPower: 87
  },
  spiderman: {
    name: "SPIDER-MAN",
    alias: "Peter Parker",
    eyebrow: "FRIENDLY NEIGHBORHOOD HERO · AVENGER",
    bio: "A brilliant young scientist bitten by a radioactive spider, Peter Parker gained superhuman abilities. His extraordinary mind, combined with spider-like powers and a sense of responsibility that never wavers, makes him a true hero.",
    quote: '"With great power comes great responsibility."',
    icon: "fas fa-spider",
    color: "#e53935",
    avatarClass: "spiderman-avatar",
    powers: ["Spider-Sense", "Wall-Crawling", "Web-Slinging", "Superhuman Agility", "Peter Tingle"],
    stats: { POWER: 75, INTELLIGENCE: 92, SPEED: 95, DURABILITY: 70, COMBAT: 85 },
    signature: "Stopped a speeding train with nothing but web and will.",
    totalPower: 83
  },
  blackpanther: {
    name: "BLACK PANTHER",
    alias: "T'Challa",
    eyebrow: "KING OF WAKANDA · WARRIOR KING",
    bio: "T'Challa, King of Wakanda, is the Black Panther — granted his powers by the Heart-Shaped Herb and the Panther Goddess. A warrior, philosopher, and king, he defends his nation and the world with unmatched ferocity.",
    quote: '"Wakanda forever."',
    icon: "fas fa-paw",
    color: "#9c27b0",
    avatarClass: "blackpanther-avatar",
    powers: ["Vibranium Suit", "Enhanced Senses", "Panther Goddess Blessing", "Genius Tactician", "Vibranium Claws"],
    stats: { POWER: 85, INTELLIGENCE: 90, SPEED: 88, DURABILITY: 88, COMBAT: 95 },
    signature: "Absorbed a bomb blast in Vibranium and used it to fight back.",
    totalPower: 89
  },
  captainamerica: {
    name: "CAPTAIN AMERICA",
    alias: "Steve Rogers",
    eyebrow: "SUPER SOLDIER · AVENGERS FOUNDER",
    bio: "Steve Rogers, a frail man from Brooklyn, volunteered for a super-soldier experiment and became a symbol of courage, justice, and unwavering will. He is, simply, the finest man any of his teammates have ever known.",
    quote: '"I can do this all day."',
    icon: "fas fa-shield-halved",
    color: "#1565c0",
    avatarClass: "captainamerica-avatar",
    powers: ["Vibranium Shield", "Super Soldier Serum", "Peak Human Physique", "Master Combatant", "Indomitable Will"],
    stats: { POWER: 80, INTELLIGENCE: 78, SPEED: 75, DURABILITY: 82, COMBAT: 98 },
    signature: "Lifted Mjolnir and fought Thanos alone in the dark.",
    totalPower: 83
  },
  doctorstrange: {
    name: "DR. STRANGE",
    alias: "Stephen Strange",
    eyebrow: "SORCERER SUPREME · MASTER OF MYSTIC ARTS",
    bio: "Once the world's greatest surgeon, Stephen Strange became the Sorcerer Supreme after a catastrophic accident led him to Kamar-Taj. He now guards the fabric of reality itself against threats from other dimensions.",
    quote: '"Dormammu, I\'ve come to bargain."',
    icon: "fas fa-eye",
    color: "#ff6f00",
    avatarClass: "doctorstrange-avatar",
    powers: ["Time Stone", "Sling Ring Portals", "Astral Projection", "Dimensional Magic", "Reality Manipulation"],
    stats: { POWER: 95, INTELLIGENCE: 97, SPEED: 70, DURABILITY: 75, COMBAT: 88 },
    signature: "Ran 14 million simulations to find the one way to win.",
    totalPower: 85
  }
};