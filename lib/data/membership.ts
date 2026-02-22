import type { MembershipPlan } from "@/lib/types";

export const membershipPlans: MembershipPlan[] = [
  {
    name: "Glow Essential",
    price: "$199/mo",
    tagline: "Simple monthly consistency",
    bestFor: "Clients building a steady maintenance routine",
    perks: [
      "1 monthly facial credit",
      "10% member pricing on add-ons",
      "Priority booking windows",
      "Quarterly skin progress check-in"
    ]
  },
  {
    name: "Glow Plus",
    price: "$349/mo",
    tagline: "Balanced correction + maintenance",
    bestFor: "Clients combining skin health and injectables",
    perks: [
      "Monthly treatment credit with upgrade flexibility",
      "15% member pricing on eligible services",
      "Priority rescheduling support",
      "Semi-annual consultation refresh"
    ]
  },
  {
    name: "Luxe Glow",
    price: "$499/mo",
    tagline: "Premium long-term aesthetic planning",
    bestFor: "High-touch clients focused on year-round results",
    perks: [
      "Enhanced monthly treatment credit",
      "20% member pricing on select add-ons",
      "Dedicated plan reviews and annual skin strategy consult",
      "VIP booking and member-only seasonal offers"
    ]
  }
];

export const membershipFaq = [
  {
    question: "Are membership prices fixed?",
    answer:
      "Displayed pricing is sample package pricing and may be adjusted based on promotions, service mix, and consultation recommendations."
  },
  {
    question: "Can I pause my membership?",
    answer:
      "Pause options can be reviewed with our team based on plan terms and account history."
  },
  {
    question: "Can I use credits for injectables?",
    answer:
      "Credit usage varies by plan and service category. Your consultation includes a full membership breakdown."
  },
  {
    question: "Is a consultation required before enrolling?",
    answer:
      "Yes. We recommend consultation first to align your membership tier with your treatment goals."
  }
];
