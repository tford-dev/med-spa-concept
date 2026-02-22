import type { ConcernPage } from "@/lib/types";

export const concerns: ConcernPage[] = [
  {
    slug: "acne-scarring",
    title: "Acne Scarring Treatments",
    summary:
      "Reduce visible acne scar texture and discoloration with a staged, consultation-led treatment plan.",
    heroImage:
      "/images/concerns/acne-scarring.jpg",
    about:
      "Acne scars can affect skin texture, tone, and confidence. At TF Aesthetics & Med Spa, we build personalized plans that prioritize realistic progress and skin barrier health.",
    signs: [
      "Persistent textural unevenness after acne clears",
      "Visible shallow or rolling scar patterns",
      "Residual post-acne discoloration"
    ],
    treatmentApproach: [
      "Comprehensive skin analysis to identify scar type",
      "Series-based collagen support with microneedling or RF microneedling",
      "Tone-correcting support through peels or targeted protocols"
    ],
    recommendedServiceSlugs: ["microneedling", "rf-microneedling", "chemical-peels", "skin-resurfacing"],
    faq: [
      {
        question: "Can acne scars be removed completely?",
        answer:
          "Outcomes vary. Most treatment plans focus on meaningful improvement rather than guaranteed full removal."
      },
      {
        question: "How long does scar treatment take?",
        answer:
          "Most clients need a series over several months, depending on scar depth and skin response."
      }
    ]
  },
  {
    slug: "fine-lines-wrinkles",
    title: "Fine Lines & Wrinkles",
    summary:
      "Smooth expression lines and support long-term skin quality with customized anti-aging care.",
    heroImage:
      "/images/concerns/fine-lines-wrinkles.jpg",
    about:
      "Wrinkles develop from movement, collagen changes, and environmental stressors. Effective treatment usually combines injectables and skin-focused maintenance.",
    signs: [
      "Forehead and frown lines that linger at rest",
      "Crow's feet around the eyes",
      "Texture changes around mouth and cheeks"
    ],
    treatmentApproach: [
      "Movement line softening with wrinkle relaxers",
      "Collagen support through microneedling or resurfacing",
      "Monthly skin maintenance to preserve glow and texture"
    ],
    recommendedServiceSlugs: ["botox", "anti-aging-facials", "microneedling", "skin-resurfacing"],
    faq: [
      {
        question: "Should I start Botox before deep lines form?",
        answer:
          "Preventive treatment can be discussed during consultation when aligned with your goals and facial movement patterns."
      },
      {
        question: "Are natural results possible?",
        answer:
          "Yes. Treatment is customized to preserve expression while softening targeted lines."
      }
    ]
  },
  {
    slug: "volume-loss",
    title: "Facial Volume Loss",
    summary:
      "Restore structure and contour in key facial areas through balanced, conservative injectable planning.",
    heroImage:
      "/images/concerns/volume-loss.jpg",
    about:
      "Volume changes can affect cheeks, lips, jawline, and under-eye areas. A full-face assessment helps prioritize treatments that maintain facial harmony.",
    signs: [
      "Flattened mid-face or cheek support",
      "Loss of lip fullness",
      "Softened jawline definition"
    ],
    treatmentApproach: [
      "Facial balancing consultation with proportion analysis",
      "Strategic dermal filler placement in priority zones",
      "Staged treatment to preserve natural transitions"
    ],
    recommendedServiceSlugs: ["dermal-fillers", "lip-filler", "chin-jawline-contouring", "under-eye-filler"],
    faq: [
      {
        question: "How do I avoid looking overfilled?",
        answer:
          "Conservative placement and staged treatment planning are central to a natural-looking approach."
      },
      {
        question: "Can volume restoration be done gradually?",
        answer:
          "Yes. Many clients prefer phased treatment to refine outcomes over time."
      }
    ]
  },
  {
    slug: "uneven-tone",
    title: "Uneven Tone & Pigmentation",
    summary:
      "Brighten and rebalance skin tone with targeted treatment plans for sun damage and discoloration.",
    heroImage:
      "/images/concerns/uneven-tone.jpg",
    about:
      "Pigmentation concerns may stem from sun exposure, inflammation, or skin sensitivity. We design plans that improve tone gradually while protecting barrier health.",
    signs: [
      "Sun spots and visible patchiness",
      "Post-breakout discoloration",
      "Persistent dullness despite skincare"
    ],
    treatmentApproach: [
      "Pigment-focused consultation and skin analysis",
      "Combination plans with peels, IPL, or facials",
      "Strict SPF and maintenance strategy"
    ],
    recommendedServiceSlugs: ["pigmentation-sun-damage-treatment", "chemical-peels", "ipl-photofacial", "hydrafacial"],
    faq: [
      {
        question: "Can sun spots come back?",
        answer:
          "They can, especially with UV exposure. Ongoing sun protection is essential for maintaining results."
      },
      {
        question: "How soon will tone look brighter?",
        answer:
          "Many clients see gradual improvements over a treatment series rather than one session."
      }
    ]
  },
  {
    slug: "laxity-skin-tightening",
    title: "Skin Laxity & Firmness",
    summary:
      "Improve visible firmness in face or body with non-surgical tightening and collagen-focused care.",
    heroImage:
      "/images/concerns/laxity-skin-tightening.jpg",
    about:
      "Mild to moderate laxity often responds best to combination care over time. Treatment plans are based on area, tissue quality, and desired recovery profile.",
    signs: [
      "Softening jawline contour",
      "Crepey texture in face or body zones",
      "Reduced skin bounce and elasticity"
    ],
    treatmentApproach: [
      "Device-based tightening treatment planning",
      "Collagen support through RF microneedling",
      "Maintenance schedule for long-term support"
    ],
    recommendedServiceSlugs: ["skin-tightening", "rf-microneedling", "skin-resurfacing", "chin-jawline-contouring"],
    faq: [
      {
        question: "Is skin tightening immediate?",
        answer:
          "Some changes may appear early, but collagen remodeling continues gradually over time."
      },
      {
        question: "Can this replace a facelift?",
        answer:
          "Non-surgical options support mild to moderate concerns and are not a replacement for surgery."
      }
    ]
  },
  {
    slug: "unwanted-hair",
    title: "Unwanted Hair Reduction",
    summary:
      "Reduce recurring hair growth with treatment plans tailored by body area, skin type, and goals.",
    heroImage:
      "/images/concerns/unwanted-hair.jpg",
    about:
      "Laser hair removal is a long-term maintenance strategy that can simplify daily routines and support smoother skin.",
    signs: [
      "Frequent shaving or waxing maintenance",
      "Ingrown hair concerns",
      "Irritation from traditional hair removal methods"
    ],
    treatmentApproach: [
      "Area-specific consultation and candidacy check",
      "Series scheduling aligned to growth cycles",
      "Maintenance visits as needed over time"
    ],
    recommendedServiceSlugs: ["laser-hair-removal", "hydrafacial"],
    faq: [
      {
        question: "How many treatments are required?",
        answer:
          "Most clients need multiple sessions, with total count based on body area and response."
      },
      {
        question: "Can all areas be treated?",
        answer:
          "Many areas can be treated safely after consultation and skin/hair assessment."
      }
    ]
  },
  {
    slug: "bridal-prep",
    title: "Bridal & Event Prep",
    summary:
      "Build a polished treatment timeline for weddings, photos, and milestone events.",
    heroImage:
      "/images/concerns/bridal-prep.jpg",
    about:
      "Event-focused aesthetic planning is most successful when started early. We map treatment timing for glow, balance, and predictable recovery.",
    signs: [
      "Upcoming event date with photography priority",
      "Need for low-downtime refinement",
      "Interest in coordinated injectable + skin planning"
    ],
    treatmentApproach: [
      "Timeline-based consultation planning",
      "Phased skin and injectable treatment map",
      "Final-week polish with minimal downtime options"
    ],
    recommendedServiceSlugs: ["hydrafacial", "botox", "lip-filler", "anti-aging-facials"],
    faq: [
      {
        question: "When should I start before my wedding?",
        answer:
          "Many clients begin 4 to 6 months in advance to allow staged planning and refinement."
      },
      {
        question: "Can I start late if my event is soon?",
        answer:
          "Yes. Consultation can prioritize low-downtime options appropriate for your timeline."
      }
    ]
  }
];

export function getConcernBySlug(slug: string): ConcernPage | undefined {
  return concerns.find((concern) => concern.slug === slug);
}
