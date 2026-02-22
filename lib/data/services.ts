import type { Service } from "@/lib/types";

export const services: Service[] = [
  {
    slug: "botox",
    name: "Botox / Wrinkle Relaxers",
    shortName: "Botox",
    category: "Injectables",
    teaser: "Smooth expression lines while preserving natural movement.",
    description:
      "Botox softens dynamic wrinkles in the forehead, frown lines, and crow's feet with precision dosing tailored to your facial anatomy.",
    heroImage:
      "/images/services/botox.jpg",
    concernFocus: ["Fine lines", "Forehead creases", "Frown lines"],
    benefits: [
      "Softens expression lines without an overdone look",
      "Quick in-office treatment with minimal interruption",
      "Can support a proactive anti-aging maintenance plan"
    ],
    idealFor: [
      "Adults noticing movement-related lines",
      "Clients wanting subtle refresh without downtime",
      "Preventive anti-aging patients"
    ],
    whatToExpect: [
      "Consultation-first facial mapping",
      "Small targeted injections over 10 to 20 minutes",
      "Post-care guidance to support consistent results"
    ],
    downtime: "Most clients resume routine activities the same day.",
    resultsTimeline:
      "Initial changes can begin in 3 to 5 days, with full effect often visible by 10 to 14 days.",
    faq: [
      {
        question: "How long does Botox last?",
        answer:
          "Many clients enjoy results for around 3 to 4 months, though metabolism, dosage, and treatment history can influence duration."
      },
      {
        question: "Will I look frozen?",
        answer:
          "Our approach prioritizes balanced, natural-looking movement with customized dosing."
      },
      {
        question: "Is consultation required first?",
        answer:
          "Yes. Every injectable treatment starts with a consultation to confirm candidacy and goals."
      }
    ],
    relatedServices: ["dermal-fillers", "lip-filler", "microneedling"]
  },
  {
    slug: "dermal-fillers",
    name: "Dermal Fillers (Lips, Cheeks, Jawline)",
    shortName: "Dermal Fillers",
    category: "Injectables",
    teaser: "Restore volume and shape with refined, proportion-focused filler plans.",
    description:
      "Dermal fillers add structure and softness in key facial zones including lips, cheeks, and jawline, guided by full-face assessment.",
    heroImage:
      "/images/services/dermal-fillers.jpg",
    concernFocus: ["Volume loss", "Facial balance", "Profile definition"],
    benefits: [
      "Enhances facial harmony with tailored placement",
      "Supports contour, lift, and hydration depending on product choice",
      "Built around your preferred level of refinement"
    ],
    idealFor: [
      "Clients seeking non-surgical facial balancing",
      "Patients with age-related volume changes",
      "Anyone wanting strategic enhancement"
    ],
    whatToExpect: [
      "Detailed consultation and treatment mapping",
      "Layered filler placement for shape and support",
      "Follow-up recommendations for maintenance"
    ],
    downtime:
      "Mild swelling or tenderness can occur for several days depending on treatment area.",
    resultsTimeline:
      "Many clients see immediate contour change with settling over 1 to 2 weeks.",
    faq: [
      {
        question: "Which filler areas are most popular?",
        answer:
          "Lips, cheeks, and jawline are common starting points, but full-face planning usually creates the most balanced result."
      },
      {
        question: "How long do fillers last?",
        answer:
          "Depending on product and area, longevity can range from around 6 to 18 months."
      },
      {
        question: "Can I combine fillers with Botox?",
        answer:
          "Often yes. Combination plans are discussed during consultation based on your goals."
      }
    ],
    relatedServices: ["botox", "chin-jawline-contouring", "under-eye-filler"]
  },
  {
    slug: "lip-filler",
    name: "Lip Filler",
    shortName: "Lip Filler",
    category: "Injectables",
    teaser: "Add shape, hydration, and symmetry with soft, elegant lip enhancement.",
    description:
      "Lip filler can define borders, improve symmetry, and enhance lip fullness while keeping proportion with your natural features.",
    heroImage:
      "/images/services/lip-filler.jpg",
    concernFocus: ["Lip volume", "Lip asymmetry", "Dry-looking lips"],
    benefits: [
      "Custom shape refinement rather than one-size volume",
      "Improves lip hydration appearance",
      "Can be built gradually over multiple visits"
    ],
    idealFor: [
      "First-time injectable clients wanting a subtle enhancement",
      "Clients restoring age-related lip volume",
      "Patients preparing for events or photos"
    ],
    whatToExpect: [
      "Lip design discussion before treatment",
      "Numbing protocol for comfort",
      "Detailed aftercare for swelling management"
    ],
    downtime:
      "Temporary swelling and tenderness are common and usually settle over a few days.",
    resultsTimeline:
      "Initial volume is visible immediately; final settled shape is typically clearer by 1 to 2 weeks.",
    faq: [
      {
        question: "How much filler do I need for first-time lips?",
        answer:
          "Many clients begin with a conservative amount to maintain a natural look and can build later if desired."
      },
      {
        question: "Will lip filler look obvious?",
        answer:
          "Our goal is tailored enhancement that complements your features, not a generic look."
      },
      {
        question: "How often are touch-ups needed?",
        answer:
          "Maintenance timing varies, but many clients consider touch-ups around every 6 to 12 months."
      }
    ],
    relatedServices: ["dermal-fillers", "chin-jawline-contouring", "anti-aging-facials"]
  },
  {
    slug: "chin-jawline-contouring",
    name: "Chin / Jawline Contouring",
    shortName: "Chin & Jawline",
    category: "Injectables",
    teaser: "Enhance profile balance and lower-face definition without surgery.",
    description:
      "Strategic filler placement in the chin and jawline can improve profile proportions and create a cleaner lower-face contour.",
    heroImage:
      "/images/services/chin-jawline-contouring.jpg",
    concernFocus: ["Soft jawline", "Profile balance", "Chin projection"],
    benefits: [
      "Supports stronger lower-face structure",
      "Improves side-profile harmony",
      "Can complement skin tightening plans"
    ],
    idealFor: [
      "Clients seeking sharper lower-face contour",
      "Patients with mild chin projection concerns",
      "Individuals wanting non-surgical profile refinement"
    ],
    whatToExpect: [
      "Facial proportion assessment and imaging review",
      "Layered treatment to preserve natural transitions",
      "Maintenance roadmap based on filler type"
    ],
    downtime:
      "Some swelling and tenderness can occur for several days in treated areas.",
    resultsTimeline:
      "Definition is visible right away with ongoing refinement as swelling resolves.",
    faq: [
      {
        question: "How much filler is typically needed?",
        answer:
          "Amounts vary by anatomy and goals. Your consultation includes a phased recommendation when appropriate."
      },
      {
        question: "Can jawline contouring look natural?",
        answer:
          "Yes. Precise placement and conservative planning help create polished, proportional enhancement."
      },
      {
        question: "Can this be combined with Botox?",
        answer:
          "Combination treatment may be appropriate depending on muscle activity and overall goals."
      }
    ],
    relatedServices: ["dermal-fillers", "skin-tightening", "botox"]
  },
  {
    slug: "under-eye-filler",
    name: "Under-Eye Filler",
    shortName: "Under-Eye Filler",
    category: "Injectables",
    teaser: "Address hollow tear trough appearance with cautious, anatomy-first planning.",
    description:
      "Under-eye filler can improve shadowing from volume loss in select candidates. Careful consultation is essential due to the delicate treatment area.",
    heroImage:
      "/images/services/under-eye-filler.jpg",
    concernFocus: ["Tear trough hollowness", "Under-eye shadowing"],
    benefits: [
      "Can soften hollow under-eye appearance in proper candidates",
      "Supports a more rested look",
      "Personalized, conservative treatment approach"
    ],
    idealFor: [
      "Clients with true tear trough volume loss",
      "Patients cleared through clinical assessment",
      "Those open to staged treatment planning"
    ],
    whatToExpect: [
      "Detailed candidacy screening and risk discussion",
      "Conservative placement strategy",
      "Structured follow-up to assess settling"
    ],
    downtime:
      "Mild swelling or bruising may occur and is closely monitored with aftercare guidance.",
    resultsTimeline:
      "Early improvement may be visible quickly, with more accurate evaluation after swelling settles.",
    faq: [
      {
        question: "Is everyone a candidate for under-eye filler?",
        answer:
          "No. Eligibility is determined during consultation, and alternative treatments may be recommended."
      },
      {
        question: "Is there downtime?",
        answer:
          "Most clients return to daily activities quickly, though temporary swelling can occur."
      },
      {
        question: "Are results guaranteed?",
        answer:
          "No treatment outcome can be guaranteed. Results vary and require personalized assessment."
      }
    ],
    relatedServices: ["dermal-fillers", "microneedling", "anti-aging-facials"]
  },
  {
    slug: "hydrafacial",
    name: "Hydrafacial",
    shortName: "Hydrafacial",
    category: "Skin & Facials",
    teaser: "Deep cleansing, hydration, and glow in one treatment session.",
    description:
      "Hydrafacial combines gentle exfoliation, extraction, and hydration infusion to improve texture, clarity, and radiance.",
    heroImage:
      "/images/services/hydrafacial.jpg",
    concernFocus: ["Dull skin", "Congestion", "Uneven texture"],
    benefits: [
      "Immediate post-treatment glow",
      "Supports smoother texture and hydration",
      "Appropriate for many skin types"
    ],
    idealFor: [
      "Clients needing a no-downtime refresh",
      "Event prep and monthly skin maintenance",
      "Patients combining facial care with injectables"
    ],
    whatToExpect: [
      "Skin analysis and customized booster selection",
      "Stepwise cleanse, extract, and hydrate protocol",
      "Product recommendations for maintenance"
    ],
    downtime: "Most clients experience little to no downtime.",
    resultsTimeline:
      "Radiance is often noticeable right away, with best results from recurring sessions.",
    faq: [
      {
        question: "How often should I get Hydrafacial?",
        answer:
          "Many maintenance clients schedule every 4 to 6 weeks based on skin goals."
      },
      {
        question: "Can I wear makeup after treatment?",
        answer:
          "Most clients can, though many prefer to let skin breathe for the rest of the day."
      },
      {
        question: "Is Hydrafacial good for sensitive skin?",
        answer:
          "Protocols are adjusted during consultation to suit skin sensitivity and barrier health."
      }
    ],
    relatedServices: ["chemical-peels", "anti-aging-facials", "microneedling"]
  },
  {
    slug: "chemical-peels",
    name: "Chemical Peels",
    shortName: "Chemical Peels",
    category: "Skin & Facials",
    teaser: "Improve tone, texture, and clarity with customized peel strength.",
    description:
      "Chemical peels use controlled exfoliation to target discoloration, rough texture, and visible signs of aging.",
    heroImage:
      "/images/services/chemical-peels.jpg",
    concernFocus: ["Uneven tone", "Texture", "Pigmentation"],
    benefits: [
      "Brightens dull or uneven skin",
      "Supports clearer, smoother skin over time",
      "Can be integrated into acne and anti-aging plans"
    ],
    idealFor: [
      "Clients with sun damage or uneven tone",
      "Patients managing post-acne discoloration",
      "Those seeking resurfacing with guided downtime"
    ],
    whatToExpect: [
      "Skin prep and peel depth selection",
      "Treatment with post-care instructions",
      "Follow-up recommendations for sun protection"
    ],
    downtime:
      "Downtime depends on peel intensity and can range from minimal flaking to several recovery days.",
    resultsTimeline:
      "Many clients notice brighter texture as skin renews over 1 to 2 weeks.",
    faq: [
      {
        question: "How much peeling should I expect?",
        answer:
          "Recovery varies by peel type and skin condition. Your provider will outline expected downtime before treatment."
      },
      {
        question: "Can peels help acne marks?",
        answer:
          "Yes, selected peel protocols may improve appearance of post-inflammatory pigmentation and texture concerns."
      },
      {
        question: "Is sunscreen required after peels?",
        answer:
          "Yes, strict sun protection is essential after peel treatments."
      }
    ],
    relatedServices: ["hydrafacial", "microneedling", "pigmentation-sun-damage-treatment"]
  },
  {
    slug: "microneedling",
    name: "Microneedling",
    shortName: "Microneedling",
    category: "Skin & Facials",
    teaser: "Stimulate collagen for texture refinement and smoother skin quality.",
    description:
      "Microneedling uses controlled micro-injuries to support collagen renewal for acne scars, fine lines, and texture irregularities.",
    heroImage:
      "/images/services/microneedling.jpg",
    concernFocus: ["Acne scars", "Texture", "Fine lines"],
    benefits: [
      "Encourages collagen remodeling",
      "Improves skin texture and tone uniformity",
      "Can be combined into long-term skin plans"
    ],
    idealFor: [
      "Clients with acne scarring or textural concerns",
      "Patients seeking non-laser collagen support",
      "Individuals committed to treatment series"
    ],
    whatToExpect: [
      "Numbing and skin prep before treatment",
      "Controlled device passes by targeted depth",
      "Calming aftercare and timeline guidance"
    ],
    downtime:
      "Redness is common for 24 to 72 hours, with temporary dryness during recovery.",
    resultsTimeline:
      "Many clients notice progressive improvement over several weeks and best outcomes after a series.",
    faq: [
      {
        question: "How many sessions do I need?",
        answer:
          "Series recommendations vary, but many plans include 3 to 6 treatments spaced over several months."
      },
      {
        question: "Can microneedling treat acne scars?",
        answer:
          "It can improve the look of certain scar types, especially when part of a customized treatment plan."
      },
      {
        question: "Is there downtime?",
        answer:
          "Most clients have short-term redness and sensitivity that gradually settles."
      }
    ],
    relatedServices: ["rf-microneedling", "chemical-peels", "acne-treatment-facials"]
  },
  {
    slug: "rf-microneedling",
    name: "RF Microneedling",
    shortName: "RF Microneedling",
    category: "Skin & Facials",
    teaser: "Combine collagen stimulation with radiofrequency energy for firmer skin.",
    description:
      "RF microneedling pairs microchannels with thermal energy to support tighter, smoother skin and refined texture.",
    heroImage:
      "/images/services/rf-microneedling.jpg",
    concernFocus: ["Skin laxity", "Acne scars", "Pore appearance"],
    benefits: [
      "Addresses both texture and firmness concerns",
      "Supports collagen and elastin renewal",
      "Customizable energy and depth settings"
    ],
    idealFor: [
      "Clients with mild to moderate laxity",
      "Patients with acne scar texture concerns",
      "Those interested in non-surgical rejuvenation"
    ],
    whatToExpect: [
      "Consultation and treatment mapping",
      "Topical comfort prep followed by RF passes",
      "Targeted aftercare for barrier support"
    ],
    downtime:
      "Temporary redness and swelling can occur for several days depending on intensity.",
    resultsTimeline:
      "Collagen-related improvements continue over several weeks after each session.",
    faq: [
      {
        question: "How is RF microneedling different from regular microneedling?",
        answer:
          "RF microneedling adds controlled heat energy to support additional tightening benefits."
      },
      {
        question: "How many treatments are recommended?",
        answer:
          "Many clients pursue a series of 3 or more sessions based on skin condition and goals."
      },
      {
        question: "Is RF microneedling safe for all skin tones?",
        answer:
          "Your provider will review candidacy and settings based on skin type and medical history."
      }
    ],
    relatedServices: ["microneedling", "skin-tightening", "skin-resurfacing"]
  },
  {
    slug: "acne-treatment-facials",
    name: "Acne Treatment Facials",
    shortName: "Acne Facials",
    category: "Skin & Facials",
    teaser: "Clinical facial protocols designed for acne-prone skin and congestion.",
    description:
      "Acne treatment facials focus on clarifying congested skin, calming inflammation, and supporting barrier-friendly acne care routines.",
    heroImage:
      "/images/services/acne-treatment-facials.jpg",
    concernFocus: ["Breakouts", "Congestion", "Post-acne discoloration"],
    benefits: [
      "Supports clearer skin with recurring care",
      "Customized protocols for active and post-acne concerns",
      "Pairs with professional homecare guidance"
    ],
    idealFor: [
      "Teens and adults with acne-prone skin",
      "Clients needing a maintenance plan",
      "Patients preparing for acne scar treatments"
    ],
    whatToExpect: [
      "Skin consultation and trigger review",
      "Deep cleansing, extractions, and calming steps",
      "Routine planning for continued progress"
    ],
    downtime: "Usually minimal, though treated areas may appear temporarily pink.",
    resultsTimeline:
      "Visible clarity often improves over a treatment series with consistent home care.",
    faq: [
      {
        question: "Can facials replace acne medication?",
        answer:
          "Facials support skin health but do not replace medical treatment plans when those are indicated."
      },
      {
        question: "How often should acne facials be scheduled?",
        answer:
          "Frequency depends on acne severity and goals; many clients start every 2 to 4 weeks."
      },
      {
        question: "Do acne facials help acne marks?",
        answer:
          "They can support clearer skin and prep for advanced treatments targeting residual marks."
      }
    ],
    relatedServices: ["chemical-peels", "microneedling", "hydrafacial"]
  },
  {
    slug: "anti-aging-facials",
    name: "Anti-Aging Facials",
    shortName: "Anti-Aging Facials",
    category: "Skin & Facials",
    teaser: "Targeted facial protocols for smoother, brighter, more resilient skin.",
    description:
      "Anti-aging facials pair professional exfoliation, hydration, and firming techniques to support skin vitality and glow.",
    heroImage:
      "/images/services/anti-aging-facials.jpg",
    concernFocus: ["Fine lines", "Dullness", "Loss of firmness"],
    benefits: [
      "Improves skin hydration and luminosity",
      "Supports ongoing anti-aging treatment plans",
      "Relaxing but clinically guided experience"
    ],
    idealFor: [
      "Clients seeking non-invasive skin rejuvenation",
      "Patients in preventive anti-aging programs",
      "Anyone wanting regular skin maintenance"
    ],
    whatToExpect: [
      "Targeted skin assessment and treatment selection",
      "Professional-grade facial techniques",
      "Aftercare and maintenance planning"
    ],
    downtime: "Typically minimal to none.",
    resultsTimeline:
      "Many clients notice immediate radiance, with best long-term benefits from regular visits.",
    faq: [
      {
        question: "How often should anti-aging facials be done?",
        answer:
          "Monthly care is common for maintenance-minded clients."
      },
      {
        question: "Can anti-aging facials replace injectables?",
        answer:
          "They complement injectables and device treatments but serve a different role in overall skin strategy."
      },
      {
        question: "Are these facials suitable for men?",
        answer:
          "Yes. Every protocol is customized to skin goals regardless of gender."
      }
    ],
    relatedServices: ["hydrafacial", "botox", "rf-microneedling"]
  },
  {
    slug: "laser-hair-removal",
    name: "Laser Hair Removal",
    shortName: "Laser Hair Removal",
    category: "Laser & Advanced",
    teaser: "Long-term hair reduction plans tailored by skin type and body area.",
    description:
      "Laser hair removal targets follicles with controlled light energy to reduce unwanted hair growth over a treatment series.",
    heroImage:
      "/images/services/laser-hair-removal.jpg",
    concernFocus: ["Unwanted hair", "Shaving irritation", "Ingrowns"],
    benefits: [
      "Reduces recurring shaving and waxing demands",
      "Supports smoother skin texture",
      "Custom plans for different body areas"
    ],
    idealFor: [
      "Clients seeking long-term hair reduction",
      "Individuals with recurrent ingrowns",
      "Busy clients wanting lower maintenance grooming"
    ],
    whatToExpect: [
      "Consultation and patch-testing as indicated",
      "Scheduled treatment series based on growth cycles",
      "Sun-care and post-treatment instructions"
    ],
    downtime: "Most clients return to normal activities quickly after sessions.",
    resultsTimeline:
      "Progress builds gradually over multiple treatments as hair growth cycles are targeted.",
    faq: [
      {
        question: "How many sessions are needed?",
        answer:
          "Most treatment plans include multiple sessions, often spaced several weeks apart."
      },
      {
        question: "Can all skin tones be treated?",
        answer:
          "Eligibility and settings are evaluated during consultation for safety and effectiveness."
      },
      {
        question: "Is laser hair removal permanent?",
        answer:
          "Many clients achieve long-term reduction, though maintenance may be needed over time."
      }
    ],
    relatedServices: ["ipl-photofacial", "skin-resurfacing", "hydrafacial"]
  },
  {
    slug: "ipl-photofacial",
    name: "IPL / Photofacial",
    shortName: "IPL Photofacial",
    category: "Laser & Advanced",
    teaser: "Address visible redness and sun-related discoloration with light-based treatment.",
    description:
      "IPL photofacial uses broad-spectrum light to target uneven pigment and vascular redness for a clearer, brighter complexion.",
    heroImage:
      "/images/services/ipl-photofacial.jpg",
    concernFocus: ["Sun spots", "Redness", "Uneven tone"],
    benefits: [
      "Improves visible pigment irregularities",
      "Supports brighter overall skin tone",
      "Complements anti-aging and resurfacing programs"
    ],
    idealFor: [
      "Clients with sun damage concerns",
      "Patients with mild redness and discoloration",
      "Individuals committed to sun protection"
    ],
    whatToExpect: [
      "Skin review and treatment suitability check",
      "Light pulses delivered to target concerns",
      "Aftercare emphasizing SPF and barrier support"
    ],
    downtime:
      "Temporary redness can occur; pigmented spots may darken briefly before fading.",
    resultsTimeline:
      "Tone improvement is often progressive across a series of sessions.",
    faq: [
      {
        question: "Can IPL remove all pigmentation?",
        answer:
          "Response varies by pigment type and depth. Consultation helps determine expected improvement."
      },
      {
        question: "Is IPL painful?",
        answer:
          "Most clients describe quick snapping sensations that are manageable with comfort measures."
      },
      {
        question: "How many treatments are usually recommended?",
        answer:
          "Many plans include 3 to 5 sessions, adjusted to skin goals and response."
      }
    ],
    relatedServices: ["pigmentation-sun-damage-treatment", "chemical-peels", "skin-resurfacing"]
  },
  {
    slug: "skin-resurfacing",
    name: "Skin Resurfacing",
    shortName: "Skin Resurfacing",
    category: "Laser & Advanced",
    teaser: "Refine skin texture, tone, and visible aging with advanced resurfacing plans.",
    description:
      "Skin resurfacing treatments target texture irregularities and visible aging signs using controlled energy-based technology.",
    heroImage:
      "/images/services/skin-resurfacing.jpg",
    concernFocus: ["Texture concerns", "Fine lines", "Tone irregularity"],
    benefits: [
      "Supports smoother surface texture",
      "Can improve appearance of fine lines and mild scarring",
      "Tailored intensity based on recovery preference"
    ],
    idealFor: [
      "Clients with textural unevenness",
      "Patients wanting advanced rejuvenation",
      "Individuals able to follow aftercare protocols"
    ],
    whatToExpect: [
      "Skin analysis and treatment depth planning",
      "Procedure with cooling and comfort support",
      "Recovery roadmap with skincare adjustments"
    ],
    downtime:
      "Downtime varies by treatment intensity and can include redness, flaking, or temporary sensitivity.",
    resultsTimeline:
      "Skin quality typically improves progressively as renewal occurs in the weeks after treatment.",
    faq: [
      {
        question: "How is resurfacing different from a peel?",
        answer:
          "Resurfacing devices use energy-based technology and can address deeper or broader concerns depending on settings."
      },
      {
        question: "Is one session enough?",
        answer:
          "Some clients benefit from one treatment, while others see best outcomes with a planned series."
      },
      {
        question: "Can resurfacing be combined with other treatments?",
        answer:
          "Yes, combination plans are common and personalized during consultation."
      }
    ],
    relatedServices: ["rf-microneedling", "chemical-peels", "ipl-photofacial"]
  },
  {
    slug: "pigmentation-sun-damage-treatment",
    name: "Pigmentation / Sun Damage Treatment",
    shortName: "Pigmentation Treatment",
    category: "Laser & Advanced",
    teaser: "Target uneven tone and sun-related discoloration with personalized protocols.",
    description:
      "Customized pigmentation treatments combine peels, light-based therapies, and homecare strategy to improve visible discoloration.",
    heroImage:
      "/images/services/pigmentation-sun-damage-treatment.jpg",
    concernFocus: ["Sun spots", "Hyperpigmentation", "Uneven tone"],
    benefits: [
      "Improves complexion clarity",
      "Addresses multiple causes of visible discoloration",
      "Includes maintenance guidance to support results"
    ],
    idealFor: [
      "Clients with stubborn dark spots",
      "Patients with uneven overall skin tone",
      "Individuals committed to strict sun care"
    ],
    whatToExpect: [
      "Root-cause assessment of pigment patterns",
      "Customized in-office treatment mix",
      "Long-term maintenance plan"
    ],
    downtime:
      "Recovery depends on selected protocol and may involve temporary darkening or flaking.",
    resultsTimeline:
      "Most clients see gradual brightening over several sessions with consistent maintenance.",
    faq: [
      {
        question: "Can all pigmentation be treated the same way?",
        answer:
          "No. Different pigment types respond differently and require customized treatment planning."
      },
      {
        question: "Will sun exposure affect my results?",
        answer:
          "Yes. Ongoing sun protection is critical for preserving results and limiting recurrence."
      },
      {
        question: "How soon will I see changes?",
        answer:
          "Some improvement can appear early, but significant changes are usually gradual and treatment-dependent."
      }
    ],
    relatedServices: ["ipl-photofacial", "chemical-peels", "hydrafacial"]
  },
  {
    slug: "body-contouring",
    name: "Body Contouring",
    shortName: "Body Contouring",
    category: "Body & Wellness",
    teaser: "Non-surgical body shaping support for contour confidence goals.",
    description:
      "Body contouring treatments are designed to support visible shaping in targeted zones through non-surgical technology.",
    heroImage:
      "/images/services/body-contouring.jpg",
    concernFocus: ["Stubborn areas", "Body shape confidence", "Tone support"],
    benefits: [
      "Targets specific body areas",
      "Non-surgical option with consultation-led planning",
      "Can complement wellness-focused routines"
    ],
    idealFor: [
      "Clients near stable lifestyle habits",
      "Patients seeking non-invasive contour options",
      "Individuals looking for confidence-focused treatment"
    ],
    whatToExpect: [
      "Body goals consultation and candidacy screening",
      "Series recommendation based on target areas",
      "Progress check-ins and maintenance guidance"
    ],
    downtime: "Downtime is typically limited depending on selected technology.",
    resultsTimeline:
      "Visible contour changes are gradual and vary based on body area and treatment plan.",
    faq: [
      {
        question: "Is body contouring a weight-loss treatment?",
        answer:
          "No. These treatments are intended for contour support and are not a substitute for weight-loss care."
      },
      {
        question: "How many sessions are usually needed?",
        answer:
          "Treatment count depends on goals, area, and response. Your plan is personalized during consultation."
      },
      {
        question: "Are results immediate?",
        answer:
          "Most clients notice gradual change across a treatment series and maintenance period."
      }
    ],
    relatedServices: ["skin-tightening", "weight-wellness-consultations", "iv-therapy"]
  },
  {
    slug: "skin-tightening",
    name: "Skin Tightening",
    shortName: "Skin Tightening",
    category: "Body & Wellness",
    teaser: "Improve visible firmness in face or body with non-surgical tightening care.",
    description:
      "Skin tightening treatments use energy-based technologies to support collagen renewal and improve visible laxity.",
    heroImage:
      "/images/services/skin-tightening.jpg",
    concernFocus: ["Mild laxity", "Crepey texture", "Firmness"],
    benefits: [
      "Supports collagen-focused tightening",
      "Non-surgical option for mild to moderate laxity",
      "Customizable by treatment zone"
    ],
    idealFor: [
      "Clients noticing early skin laxity",
      "Patients seeking gradual firming support",
      "People wanting treatment without surgery"
    ],
    whatToExpect: [
      "Skin and laxity assessment",
      "Device-based treatment session",
      "Maintenance guidance for long-term support"
    ],
    downtime: "Most protocols involve little to moderate downtime.",
    resultsTimeline:
      "Firmness improvements build over time as collagen response develops.",
    faq: [
      {
        question: "Can skin tightening replace surgery?",
        answer:
          "These treatments can improve mild to moderate laxity but are not a surgical replacement."
      },
      {
        question: "When will I see results?",
        answer:
          "Some clients notice early tightening, with continued improvement over several months."
      },
      {
        question: "Can it be paired with injectables?",
        answer:
          "Often yes. Combination planning is discussed during consultation."
      }
    ],
    relatedServices: ["rf-microneedling", "body-contouring", "chin-jawline-contouring"]
  },
  {
    slug: "weight-wellness-consultations",
    name: "Weight Wellness Consultations",
    shortName: "Weight Wellness",
    category: "Body & Wellness",
    teaser: "Personalized wellness planning with an aesthetics-forward support model.",
    description:
      "Weight wellness consultations focus on personalized, goal-based planning that supports confidence, lifestyle alignment, and long-term maintenance.",
    heroImage:
      "/images/services/weight-wellness-consultations.jpg",
    concernFocus: ["Wellness support", "Lifestyle alignment", "Maintenance planning"],
    benefits: [
      "Structured consultation and accountability",
      "Integrated approach with aesthetics and skin goals",
      "Flexible roadmap tailored to your priorities"
    ],
    idealFor: [
      "Clients seeking guided wellness structure",
      "Patients pairing body goals with treatment plans",
      "Individuals wanting sustainable routines"
    ],
    whatToExpect: [
      "Goal review and baseline discussion",
      "Personalized support roadmap",
      "Regular follow-up and plan refinement"
    ],
    downtime: "No physical downtime; this is a consultation and planning service.",
    resultsTimeline:
      "Progress is highly individual and depends on consistency, plan fit, and follow-up engagement.",
    faq: [
      {
        question: "Do you guarantee weight-loss outcomes?",
        answer:
          "No. Outcomes vary by individual, and every plan is personalized through consultation."
      },
      {
        question: "Is this program medical treatment?",
        answer:
          "Consultations are educational and planning-focused. Specific recommendations are discussed based on candidacy."
      },
      {
        question: "Can this be combined with body contouring?",
        answer:
          "Yes, many clients combine wellness support with body-focused treatment planning."
      }
    ],
    relatedServices: ["body-contouring", "iv-therapy", "skin-tightening"]
  },
  {
    slug: "iv-therapy",
    name: "IV Therapy",
    shortName: "IV Therapy",
    category: "Body & Wellness",
    teaser: "Hydration and wellness-focused infusion support with consultation-first screening.",
    description:
      "IV therapy offerings are designed for hydration and wellness support. Suitability is determined during consultation and safety screening.",
    heroImage:
      "/images/services/iv-therapy.jpg",
    concernFocus: ["Hydration support", "Wellness reset", "Event recovery"],
    benefits: [
      "Convenient hydration-focused wellness option",
      "Menu-based protocols customized to goals",
      "Can complement maintenance-focused care plans"
    ],
    idealFor: [
      "Clients seeking hydration support",
      "Busy professionals with demanding schedules",
      "Patients interested in wellness adjuncts"
    ],
    whatToExpect: [
      "Health intake and candidacy screening",
      "Comfortable infusion session",
      "Aftercare and follow-up guidance"
    ],
    downtime: "Downtime is typically minimal for most clients.",
    resultsTimeline:
      "Client experience is individual and may vary based on treatment type and baseline hydration.",
    faq: [
      {
        question: "Is IV therapy right for everyone?",
        answer:
          "No. A consultation and health screening are required to determine candidacy."
      },
      {
        question: "Can IV therapy treat medical conditions?",
        answer:
          "No medical claims are made. Services are wellness-focused and educational."
      },
      {
        question: "How often can I book IV sessions?",
        answer:
          "Frequency recommendations are personalized after evaluation."
      }
    ],
    relatedServices: ["weight-wellness-consultations", "skin-tightening", "hydrafacial"]
  },
  {
    slug: "prp-hair-restoration",
    name: "PRP / Hair Restoration",
    shortName: "PRP Hair Restoration",
    category: "Body & Wellness",
    teaser: "Consultation-led hair restoration support with candidacy-based recommendations.",
    description:
      "PRP hair restoration services are offered through individualized evaluation for eligible clients seeking non-surgical hair support options.",
    heroImage:
      "/images/services/prp-hair-restoration.jpg",
    concernFocus: ["Thinning hair", "Density support", "Hairline changes"],
    benefits: [
      "Non-surgical restoration pathway",
      "Personalized candidacy and treatment planning",
      "Can be integrated into long-term maintenance programs"
    ],
    idealFor: [
      "Clients noticing early thinning",
      "Patients seeking non-surgical options",
      "Individuals committed to a treatment series"
    ],
    whatToExpect: [
      "Consultation and medical history review",
      "Series-based treatment planning",
      "Progress photography and follow-up"
    ],
    downtime:
      "Temporary scalp sensitivity may occur; recovery expectations are discussed before treatment.",
    resultsTimeline:
      "Hair response is gradual and individual. Most plans are evaluated over several months.",
    faq: [
      {
        question: "Is PRP guaranteed to regrow hair?",
        answer:
          "No treatment can guarantee results. Candidacy and response vary by individual."
      },
      {
        question: "How many sessions are typical?",
        answer:
          "Many protocols involve an initial series followed by maintenance, depending on goals."
      },
      {
        question: "Is consultation required first?",
        answer:
          "Yes. A consultation is required to review suitability and expectations."
      }
    ],
    relatedServices: ["weight-wellness-consultations", "skin-tightening", "iv-therapy"]
  }
];

export const serviceCategories = [
  "Injectables",
  "Skin & Facials",
  "Laser & Advanced",
  "Body & Wellness"
] as const;

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServicesByCategory(category: Service["category"]): Service[] {
  return services.filter((service) => service.category === category);
}
