export const events = [
  {
    id: 1,
    name: "Robo Wars",
    category: "Competition",
    date: "Day 1 - March 15, 2027",
    time: "10:00 AM - 2:00 PM",
    venue: "Main Arena",
    teamSize: "2-4 members",
    prize: "₹50,000",
    description: "Build and battle your robots in an epic arena showdown. Robots must weigh under 15kg and can use any propulsion system.",
    rules: [
      "Robot weight limit: 15kg",
      "No flame-based weapons",
      "Remote control required",
      "3 rounds per match, 3 minutes each"
    ],
    contact: "robowars@robofiesta.com"
  },
  {
    id: 2,
    name: "Line Follower Challenge",
    category: "Competition",
    date: "Day 1 - March 15, 2027",
    time: "2:00 PM - 5:00 PM",
    venue: "Track Zone A",
    teamSize: "1-3 members",
    prize: "₹25,000",
    description: "Design a robot that can follow a complex line track with curves, intersections, and obstacles in the fastest time.",
    rules: [
      "Robot must be autonomous",
      "Maximum dimensions: 25cm x 25cm",
      "Three attempts allowed",
      "Best time counts"
    ],
    contact: "linefollower@robofiesta.com"
  },
  {
    id: 3,
    name: "Drone Racing",
    category: "Competition",
    date: "Day 2 - March 16, 2027",
    time: "10:00 AM - 1:00 PM",
    venue: "Outdoor Field",
    teamSize: "1-2 members",
    prize: "₹40,000",
    description: "Race your FPV drone through an obstacle course. Speed, precision, and control will determine the winner.",
    rules: [
      "FPV goggles mandatory",
      "Drone weight limit: 500g",
      "Pre-flight inspection required",
      "Crashes result in time penalty"
    ],
    contact: "drone@robofiesta.com"
  },
  {
    id: 4,
    name: "Hackathon: Build Your Web",
    category: "Competition",
    date: "Day 2 - March 16, 2027",
    time: "11:00 AM - 3:00 PM",
    venue: "Innovation Lab",
    teamSize: "1-4 members",
    prize: "₹30,000",
    description: "Build an innovative web application in 4 hours. Choose from exciting problem statements and showcase your coding skills.",
    rules: [
      "Commits every 30 minutes required",
      "Public repository mandatory",
      "Live deployment required",
      "Original code only"
    ],
    contact: "hackathon@robofiesta.com"
  },
  {
    id: 5,
    name: "Robo Soccer",
    category: "Competition",
    date: "Day 2 - March 16, 2027",
    time: "2:00 PM - 6:00 PM",
    venue: "Sports Complex",
    teamSize: "3-5 members",
    prize: "₹35,000",
    description: "Program your robots to play soccer! Autonomous robots compete in teams to score goals.",
    rules: [
      "2 robots per team on field",
      "Fully autonomous operation",
      "10 minute matches",
      "Standard FIFA rules adapted"
    ],
    contact: "robosoccer@robofiesta.com"
  },
  {
    id: 6,
    name: "AI Workshop",
    category: "Workshop",
    date: "Day 1 - March 15, 2027",
    time: "11:00 AM - 1:00 PM",
    venue: "Seminar Hall A",
    teamSize: "Individual",
    prize: "Certificate",
    description: "Learn the fundamentals of AI and machine learning. Hands-on session with real-world applications.",
    rules: [
      "Bring your own laptop",
      "Python basics required",
      "Limited seats: 50",
      "Pre-registration required"
    ],
    contact: "workshops@robofiesta.com"
  },
  {
    id: 7,
    name: "IoT Bootcamp",
    category: "Workshop",
    date: "Day 1 - March 15, 2027",
    time: "3:00 PM - 5:00 PM",
    venue: "Seminar Hall B",
    teamSize: "Individual",
    prize: "Certificate + Kit",
    description: "Build your own IoT project from scratch. Arduino, sensors, and cloud connectivity covered.",
    rules: [
      "No prior experience needed",
      "Materials provided",
      "Limited seats: 40",
      "Take home your project"
    ],
    contact: "workshops@robofiesta.com"
  },
  {
    id: 8,
    name: "Tech Talk: Future of Robotics",
    category: "Talk",
    date: "Day 2 - March 16, 2027",
    time: "9:00 AM - 10:00 AM",
    venue: "Main Auditorium",
    teamSize: "Open to all",
    prize: "N/A",
    description: "Industry experts discuss the future of robotics, automation, and what skills you need to succeed.",
    rules: [
      "Open entry",
      "Q&A session included",
      "Networking opportunity"
    ],
    contact: "talks@robofiesta.com"
  }
];

export const schedule = {
  "Day 1 - March 15, 2027": [
    { time: "9:00 AM", event: "Registration & Check-in", venue: "Main Gate" },
    { time: "9:30 AM", event: "Opening Ceremony", venue: "Main Auditorium" },
    { time: "10:00 AM", event: "Robo Wars", venue: "Main Arena" },
    { time: "11:00 AM", event: "AI Workshop", venue: "Seminar Hall A" },
    { time: "2:00 PM", event: "Line Follower Challenge", venue: "Track Zone A" },
    { time: "3:00 PM", event: "IoT Bootcamp", venue: "Seminar Hall B" },
    { time: "6:00 PM", event: "Day 1 Closing & Results", venue: "Main Auditorium" }
  ],
  "Day 2 - March 16, 2027": [
    { time: "9:00 AM", event: "Tech Talk: Future of Robotics", venue: "Main Auditorium" },
    { time: "10:00 AM", event: "Drone Racing", venue: "Outdoor Field" },
    { time: "11:00 AM", event: "Hackathon: Build Your Web", venue: "Innovation Lab" },
    { time: "2:00 PM", event: "Robo Soccer", venue: "Sports Complex" },
    { time: "5:00 PM", event: "Finals & Prize Distribution", venue: "Main Auditorium" },
    { time: "6:30 PM", event: "Closing Ceremony", venue: "Main Auditorium" }
  ]
};

export const sponsors = [
  { name: "TechCorp", tier: "Title Sponsor", logo: "🏢" },
  { name: "RoboTech Industries", tier: "Gold Sponsor", logo: "🤖" },
  { name: "InnovateLabs", tier: "Gold Sponsor", logo: "💡" },
  { name: "FutureTech", tier: "Silver Sponsor", logo: "🚀" },
  { name: "CodeAcademy", tier: "Silver Sponsor", logo: "💻" },
  { name: "DroneZone", tier: "Bronze Sponsor", logo: "🎮" }
];

export const faqs = [
  {
    question: "Who can participate in RoboFiesta?",
    answer: "RoboFiesta is open to all college students. Some events may have specific eligibility criteria mentioned in their rules."
  },
  {
    question: "Is there a registration fee?",
    answer: "Registration fees vary by event. Check individual event details for pricing. Early bird discounts available!"
  },
  {
    question: "Can I participate in multiple events?",
    answer: "Yes! You can register for multiple events as long as their timings don't overlap."
  },
  {
    question: "What should I bring?",
    answer: "Bring your college ID, registration confirmation, laptop (for workshops/hackathon), and your robots/drones for competitions."
  },
  {
    question: "Is accommodation provided?",
    answer: "Limited accommodation is available on a first-come-first-serve basis. Contact us for details."
  },
  {
    question: "How do I get to the venue?",
    answer: "The venue is located at [PLACEHOLDER: Add venue address]. We'll share detailed directions closer to the event."
  }
];
