/**
 * ÉLYSÉEN SANCTUARY — DATA REPOSITORY
 * Structured data for treatments, services, menu pricing, team, and memberships.
 */

const SPA_DATA = {
  brand: {
    name: "ÉLYSÉEN",
    fullName: "ÉLYSÉEN SANCTUARY",
    subTitle: "Haute Beauté & Holistic Wellness",
    tagline: "Where Stillness Meets Radiance",
    address: "742 Rue de la Sérénité, 8th Arrondissement, Paris & 450 Madison Avenue, New York",
    phone: "+1 (800) 482-3597",
    email: "concierge@elyseen-sanctuary.com",
    hours: "Monday – Sunday: 8:00 AM – 9:00 PM"
  },

  signatureTreatments: [
    {
      id: "sig-gold-facial",
      title: "24K Cellular Gold Radiance Facial",
      category: "Facial Couture",
      duration: "90 min",
      price: "$380",
      rawPrice: 380,
      image: "assets/images/facial-ritual.jpg",
      badge: "Signature Icon",
      description: "An opulent cellular rebirth ritual blending 24-karat bioactive gold flakes, botanical stem cells, and lymphatic cryo-sculpting for an unparalled luminous lift.",
      benefits: ["Deep Cellular Hydration", "Collagen Stimulation", "Instant Micro-Contouring", "Radiant Satin Glow"]
    },
    {
      id: "sig-basalt-stone",
      title: "Volcanic Basalt & Warm Amber Ritual",
      category: "Therapeutic Body",
      duration: "90 min",
      price: "$340",
      rawPrice: 340,
      image: "assets/images/massage-ritual.jpg",
      badge: "Deep Restoration",
      description: "Heated basalt river stones anointed with warm Moroccan amber and wild neroli essential oils to release neuromuscular tension and restore holistic flow.",
      benefits: ["Chronic Tension Relief", "Lymphatic Circulation", "Nervous System Reset", "Thermal Grounding"]
    },
    {
      id: "sig-silk-cocoon",
      title: "Rose Quartz & Silk Cocoon Body Polish",
      category: "Body Alchemy",
      duration: "75 min",
      price: "$295",
      rawPrice: 295,
      image: "assets/images/hydrotherapy-bath.jpg",
      badge: "Skin Alchemy",
      description: "Delicate crushed pearl and French pink clay exfoliation followed by warm silk protein glaze and thermal immersion in our carved stone hydro-suite.",
      benefits: ["Velvety Skin Softening", "Cellular Detoxification", "Sensory Awakening", "Deep Mineralization"]
    },
    {
      id: "sig-scalp-elixir",
      title: "Japanese Trichology & Scalp Elixir",
      category: "Beauty Atelier",
      duration: "60 min",
      price: "$240",
      rawPrice: 240,
      image: "assets/images/beauty-couture.jpg",
      badge: "Holistic Trichology",
      description: "A restorative head spa ritual combining shiatsu pressure points, warm organic camellia oil steam, ultrasonic scalp exfoliation, and custom botanical blow-dry.",
      benefits: ["Micro-circulation Revival", "Deep Follicle Detox", "Mental Clarity & Serenity", "Lustrous Hair Texture"]
    }
  ],

  team: [
    {
      name: "Dr. Geneviève Laurent",
      title: "Lead Aesthetic Physician & Skincare Director",
      bio: "18 years of clinical dermatology and botanical formulation across Paris and Zurich, pioneering non-invasive cellular lifting protocols.",
      specialty: "Cellular Longevity & Facial Architecture",
      image: "assets/images/master-aesthetician.jpg"
    },
    {
      name: "Kenzo Takahashi",
      title: "Master of Neuromuscular & Somatic Therapies",
      bio: "Trained in Kyoto and Geneva, Kenzo harmonizes eastern meridian acupressure with western deep tissue myofascial release.",
      specialty: "Meridian Release & Thermal Therapy",
      image: "assets/images/massage-ritual.jpg"
    },
    {
      name: "Hélène de Montmirail",
      title: "Holistic Aroma-Alchemist & Sound Healer",
      bio: "Master herbalist specializing in bespoke olfactory profiles, Tibetan brass bowl harmonics, and vagus nerve decompression.",
      specialty: "Vibrational Acoustics & Botanical Blends",
      image: "assets/images/wellness-sanctuary.jpg"
    }
  ],

  spaMenuCategories: {
    massage: [
      {
        name: "Élyséen Signature Aromatique",
        desc: "Custom-blended botanical essences matched to your circadian rhythm and somatic tension map.",
        durations: [
          { time: "60 min", price: "$220" },
          { time: "90 min", price: "$310" },
          { time: "120 min", price: "$395" }
        ]
      },
      {
        name: "Deep Tissue & Fascial Decompression",
        desc: "Precision targeted pressure, active myofascial stretching, and arnica-infused thermal balms.",
        durations: [
          { time: "60 min", price: "$240" },
          { time: "90 min", price: "$335" },
          { time: "120 min", price: "$420" }
        ]
      },
      {
        name: "Prenatal Maternal Nurture Ritual",
        desc: "Gentle side-lying therapeutic relief designed to alleviate lumbar load and reduce fluid retention.",
        durations: [
          { time: "60 min", price: "$210" },
          { time: "90 min", price: "$295" }
        ]
      },
      {
        name: "Couples Synchronized Serenity",
        desc: "Side-by-side bespoke restorative journeys in our candlelit private couple's pavilion.",
        durations: [
          { time: "90 min", price: "$640" },
          { time: "120 min", price: "$790" }
        ]
      }
    ],
    body: [
      {
        name: "Himalayan Pink Salt & Wild Neroli Buff",
        desc: "Mineral-rich bio-active crystal scrub infused with cold-pressed Mediterranean oils.",
        durations: [
          { time: "60 min", price: "$210" },
          { time: "90 min", price: "$290" }
        ]
      },
      {
        name: "Marine Algae & Thermal Clay Detox Cocoon",
        desc: "Warm purifying oceanic wrap stimulated with infrared sauna blanket and lymphatic brushing.",
        durations: [
          { time: "75 min", price: "$275" },
          { time: "105 min", price: "$355" }
        ]
      },
      {
        name: "Hydrolat Herbal Botanical Soaking Ceremony",
        desc: "Private raw-stone ofuro bath filled with steeped damask roses, colloidal oats, and lavender milk.",
        durations: [
          { time: "45 min", price: "$165" },
          { time: "60 min", price: "$210" }
        ]
      }
    ],
    relaxation: [
      {
        name: "Sensory Hydro-Suite Private Immersion",
        desc: "Exclusive 90-minute sanctuary access with Finnish sauna, cold plunge, and private thermal mineral pool.",
        durations: [
          { time: "90 min", price: "$280" },
          { time: "120 min", price: "$360" }
        ]
      },
      {
        name: "Tibetan Singing Bowl Soundwave Therapy",
        desc: "Multi-frequency vibrational acoustics applied on and around energy meridians for theta-state relaxation.",
        durations: [
          { time: "60 min", price: "$195" },
          { time: "90 min", price: "$275" }
        ]
      },
      {
        name: "Circadian Light & Breathwork Meditation Cocoon",
        desc: "Zero-gravity dry floatation paired with binaural soundscapes and guided vagus nerve regulation.",
        durations: [
          { time: "45 min", price: "$150" },
          { time: "75 min", price: "$230" }
        ]
      }
    ]
  },

  memberships: [
    {
      tier: "Sérénité",
      price: "$290",
      period: "per month",
      description: "Designed for discerning individuals seeking a foundational monthly sanctuary cadence.",
      features: [
        "1 Monthly 75-Min Signature Treatment of Choice",
        "15% Privileged Savings on all additional services",
        "Complimentary Herbal Tea & Botanical Elixir Bar",
        "10% Savings on Élyséen Boutique Apothecary",
        "Standard 48-Hour Priority Booking Window"
      ],
      cta: "Select Sérénité",
      popular: false
    },
    {
      tier: "Signature Privé",
      price: "$480",
      period: "per month",
      description: "Our most requested ritual tier, offering elevated wellness, hydrotherapy, and bespoke care.",
      features: [
        "2 Monthly 90-Min Bespoke Treatments or Facials",
        "Unlimited access to Thermal Suites & Reflection Pool",
        "20% Privileged Savings across all treatments",
        "1 Complimentary Seasonal Guest Sanctuary Pass",
        "Private VIP Suite Reservation Priority (24h)",
        "Quarterly Customized Skincare Formulation Gift"
      ],
      cta: "Select Signature Privé",
      popular: true
    },
    {
      tier: "L'Étoile Sanctuary",
      price: "$850",
      period: "per month",
      description: "The pinnacle of private luxury wellness, comprehensive longevity mapping, and unrestricted sanctuary access.",
      features: [
        "4 Monthly 90-Min Treatments or Haute Facials",
        "Private Hydrotherapy Suite Unlimited Access",
        "Dedicated Personal Concierge & Master Therapist",
        "25% Privileged Savings & VIP Event Invitations",
        "Quarterly Private Aesthetic Physician Consultations",
        "Bespoke Luxury Robe & Monogrammed Travel Set"
      ],
      cta: "Inquire for L'Étoile",
      popular: false
    }
  ],

  testimonials: [
    {
      quote: "An hour at Élyséen feels like a complete reset for the soul. The attention to acoustic silence, custom botanicals, and therapist mastery is unmatched anywhere in Europe or New York.",
      author: "Clara Vance-Delacroix",
      role: "Architectural Digest Contributing Editor",
      treatment: "24K Cellular Gold Facial"
    },
    {
      quote: "The sanctuary does not simply provide a service; they create an architecture of profound stillness. My monthly membership has become the most sacred ritual in my calendar.",
      author: "Julian Thorne",
      role: "Private Equity Principal & Member",
      treatment: "Deep Fascial Decompression & Hydro-Suite"
    },
    {
      quote: "From the raw travertine arches to the scent of warm amber and damask rose, every millimeter breathes tranquility and haute sophistication.",
      author: "Sophie Lindqvist",
      role: "Creative Director, Maison V",
      treatment: "Rose Quartz Silk Cocoon"
    }
  ]
};

// Export to window for browser usage
if (typeof window !== "undefined") {
  window.SPA_DATA = SPA_DATA;
}
