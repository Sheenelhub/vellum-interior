export const quizQuestions = [
  {
    id: 1,
    question: "How do you want your home to feel when you first walk in?",
    options: [
      { text: "Perfectly organized, balanced, and grand", weight: "neoclassical", fact: "Symmetry lowers cognitive load, helping the brain relax instantly." },
      { text: "Soft, quiet, and completely uncluttered", weight: "minimalist", fact: "Visual decluttering reduces cortisol (stress hormone) production." },
      { text: "Bold, textured, and rich with culture", weight: "arabic", fact: "Intricate geometric patterns keep the mind stimulated and inspired." },
      { text: "Open, raw, and creatively liberating", weight: "industrial", fact: "High ceilings and raw materials are proven to spark creative thinking." },
      { text: "Breezy, natural, and connected to the outdoors", weight: "tropical", fact: "Biophilic environments reduce thermal stress and lower heart rates." }
    ]
  },
  {
    id: 2,
    question: "What is your preferred relationship with natural light?",
    options: [
      { text: "I want maximum sunlight pouring in all day.", weight: "scandinavian", fact: "High natural light exposure regulates circadian rhythms." },
      { text: "I prefer controlled, dramatic light and shadows.", weight: "arabic", fact: "Filtered light creates a psychological sense of privacy and safety." },
      { text: "I like massive windows that blur the line between inside and out.", weight: "tropical", fact: "Seamless indoor/outdoor flow decreases feelings of confinement." },
      { text: "I like warm, moody lighting that feels like a sunset.", weight: "midcentury", fact: "Warm amber lighting triggers melatonin production for rest." }
    ]
  },
  {
    id: 3,
    question: "When it comes to textures and materials, what are you drawn to?",
    options: [
      { text: "Smooth marble, polished metals, and velvet.", weight: "neoclassical", fact: "High-contrast textures signal luxury to the subconscious." },
      { text: "Cold-rolled steel, exposed brick, and distressed leather.", weight: "industrial", fact: "Tactile, raw materials provide an emotional 'grounding' effect." },
      { text: "Natural linen, matte plaster, and soft bouclé.", weight: "minimalist", fact: "Matte surfaces absorb light, creating visual softness and calm." },
      { text: "Rich mahogany, teak, and vibrant geometric fabrics.", weight: "midcentury", fact: "Warm wood tones inherently increase social comfort levels." }
    ]
  },
  {
    id: 4,
    question: "Choose your ideal weekend morning:",
    options: [
      { text: "Reading quietly in a sun-drenched, neutral room.", weight: "scandinavian", fact: "Acoustic dampening in quiet spaces improves focus by 40%." },
      { text: "Hosting a lively brunch with friends and family.", weight: "arabic", fact: "Circular seating arrangements naturally encourage dopamine release." },
      { text: "Working on a passion project or hobby with music playing.", weight: "industrial", fact: "Open-plan spaces allow sound to travel, boosting kinetic energy." },
      { text: "Enjoying coffee on a shaded patio surrounded by greenery.", weight: "tropical", fact: "Proximity to plant life significantly reduces mental fatigue." }
    ]
  },
  {
    id: 5,
    question: "If your space had a signature scent, what would it be?",
    options: [
      { text: "Crisp white tea and fresh linen.", weight: "minimalist", fact: "Clean scents enhance the perception of spatial volume." },
      { text: "Deep oud, amber, and warm spices.", weight: "arabic", fact: "Complex, heavy scents evoke feelings of permanence and legacy." },
      { text: "Cedarwood, tobacco, and smoked vanilla.", weight: "industrial", fact: "Woody notes naturally trigger focus and alertness." },
      { text: "Fresh bergamot and bright citrus.", weight: "midcentury", fact: "Citrus aromas elevate mood and combat seasonal lethargy." }
    ]
  }
];

export const styleProfiles = {
  "neoclassical": {
    id: "neoclassical",
    title: "Classic Elegance",
    description: "Engineered for success and stability. We use mathematical symmetry and premium materials to signal authority to your subconscious and create a timeless legacy.",
    details: {
      furniture: "Tufted Velvet Sofas & Statuary Marble",
      walls: "Structured Board and Batten panels",
      lighting: "Tiered Crystal Sconces",
      scent: "White Musk & Rose"
    }
  },
  "minimalist": {
    id: "minimalist",
    title: "Quiet Luxury",
    description: "A high-performance sanctuary for mental decompression. By utilizing a monochromatic palette and hidden storage, we eliminate micro-distractions and lower stress.",
    details: {
      furniture: "Bouclé Curved Sofas & Low-Profile Forms",
      walls: "Polished Venetian Plaster",
      lighting: "Architectural Cove/Hidden LED strips",
      scent: "Sandalwood & Fresh Linen"
    }
  },
  "arabic": {
    id: "arabic",
    title: "Modern Heritage",
    description: "Rich with culture and meticulous detail. We blend high-end craftsmanship with intricate geometric layers to create a highly stimulating, yet warmly welcoming environment.",
    details: {
      furniture: "Hand-Carved Walnut & Deep Velvet",
      walls: "Geometric Mashrabiya Screens",
      lighting: "Pierced Brass Pendants",
      scent: "Rich Oud & Warm Amber"
    }
  },
  "industrial": {
    id: "industrial",
    title: "Urban Loft",
    description: "Built for the creative innovator. We celebrate structural honesty by leaving raw textures exposed, grounding your energy and triggering 'outside-the-box' thinking.",
    details: {
      furniture: "Cognac Leather Slings & Steel Framing",
      walls: "Exposed Brick & Concrete Finishes",
      lighting: "Matte Black Linear Pendants",
      scent: "Cedarwood & Smoked Vanilla"
    }
  },
  "tropical": {
    id: "tropical",
    title: "Tropical Contemporary",
    description: "Seamlessly bridging the indoors and outdoors. We utilize climate-responsive architecture and natural local textures to reduce thermal stress and bring nature into your daily routine.",
    details: {
      furniture: "Solid Mvuli Wood & Woven Rattan",
      walls: "Breathable Limewash & Mazeras Stone",
      lighting: "Oversized Woven Pendants",
      scent: "Eucalyptus & Rain"
    }
  },
  "scandinavian": {
    id: "scandinavian",
    title: "Nordic Sanctuary",
    description: "Focused entirely on emotional 'Hygge' (comfort). We maximize natural light and use blonde woods to trigger oxytocin, making the home feel incredibly safe and inviting.",
    details: {
      furniture: "Light Ash Wood & Wishbone Chairs",
      walls: "Matte Bone-White Paint",
      lighting: "Diffused Paper Lanterns",
      scent: "Pine & Sea Salt"
    }
  },
  "midcentury": {
    id: "midcentury",
    title: "Retro Optimism",
    description: "Ideal for the active mind. Functional furniture, warm wood tones, and distinct pops of color create an environment of sustained optimism and high energy.",
    details: {
      furniture: "Tapered-Leg Walnut & Twill Fabrics",
      walls: "Warm Wood Paneling",
      lighting: "Sputnik Starburst Chandeliers",
      scent: "Bergamot & Citrus"
    }
  }
};