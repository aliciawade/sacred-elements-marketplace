/**
 * Sacred Elements Marketplace — single outbound-link config.
 *
 * Every buy button reads from this file. The UI shows a buy button only when
 * stripePaymentLink is a non-empty URL AND status is "available".
 *
 * How to go live for a product:
 * 1. Create a Stripe Payment Link for that product in the Stripe Dashboard.
 * 2. Paste the full https://buy.stripe.com/... URL into stripePaymentLink.
 * 3. Change status from "coming-soon" to "available".
 * 4. Commit and push. Do not put Stripe secret keys in this repository.
 *
 * Waitlist / Notify me links stay as waitlist.html until a form service is chosen.
 */
window.SACRED_ELEMENTS_STORE = {
  learnHub: "https://learn.witch-ology.com",
  whopStore: "https://whop.com/the-witch-ology-and-alchemy-institution",
  waitlistPage: "waitlist.html",
  products: {
    "hearthlight-ritual-candle": {
      name: "The Hearthlight Ritual Candle",
      price: "$24",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "four-elements-altar-starter": {
      name: "The Four Elements Altar Starter",
      price: "$59",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "candle-practice-starter-set": {
      name: "Candle Practice Starter Set",
      price: "$79",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "alchemists-starter-kit": {
      name: "The Alchemist's Starter Kit",
      price: "$49",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "coven-collection": {
      name: "The Coven Collection ritual tools set",
      price: "$35",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "grounded-practice-gift-set": {
      name: "The Grounded Practice Gift Set",
      price: "$89",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "awakened-parenting-family-connection-kit": {
      name: "Awakened Parenting™ Family Connection Practice Kit",
      price: "$69",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "cg2l-weekly-check-in-for-two": {
      name: "CG2L Weekly Check-In for Two",
      price: "$79 per kit; one kit serves both partners",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "evergreen-soul-path-navigation-kit": {
      name: "EverGreen Soul-Path Navigation Kit",
      price: "$69",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "loyal-jonez-intention-candle-craft-kit": {
      name: "Crafting with Loyal Jonez Intention Candle Craft Kit",
      price: "$49",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "enlightened-academy-foundations-study-kit": {
      name: "The Enlightened Academy Foundations Study Kit",
      price: "$59",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "guild-box": {
      name: "The Guild Box",
      price: "$39/month or $390/year",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "keepers-box-plus": {
      name: "The Keeper's Box+",
      price: "$59/month or $590/year",
      status: "coming-soon",
      stripePaymentLink: null
    }
  }
};
