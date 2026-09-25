/**
 * Words and patterns that make copy read as machine-written. The linter fails
 * a post on BANNED and flags SUSPECT. Keep both lists lowercase; matching is
 * case-insensitive on word boundaries.
 *
 * Why these: each one is either a filler intensifier, a stock metaphor
 * ("landscape", "journey", "tapestry"), or a transition LLMs overuse. None of
 * them carry information a reader needs, so cutting them costs nothing.
 */
export const BANNED = [
  // stock metaphors and hype
  "delve", "delves", "delving", "tapestry", "realm", "landscape", "landscapes",
  "seamless", "seamlessly", "leverage", "leverages", "leveraging", "leveraged",
  "robust", "cutting-edge", "state-of-the-art", "game-changer", "game changer",
  "game-changing", "revolutionize", "revolutionise", "revolutionary", "unlock",
  "unlocks", "unlocking", "unleash", "elevate", "elevates", "elevating",
  "empower", "empowers", "empowering", "harness", "harnessing", "embark",
  "foster", "fostering", "bolster", "underscore", "underscores", "pivotal",
  "paramount", "holistic", "synergy", "synergies", "paradigm", "ever-evolving",
  "ever-changing", "fast-paced", "meticulous", "meticulously", "intricate",
  "bustling", "vibrant", "supercharge", "supercharged", "myriad", "plethora",
  "utilize", "utilise", "utilizes", "utilises", "utilizing", "utilising",
  "facilitate", "facilitates", "endeavor", "endeavour", "commence",
  "transformative", "groundbreaking", "next-level", "top-notch", "world-class",
  "best-in-class", "unparalleled", "nestled", "beacon", "testament",
  "treasure trove", "labyrinth", "symphony", "crucial", "embrace", "embracing",
  "resonate", "resonates", "captivate", "captivating", "thrive", "thriving",
  "streamline", "streamlines", "streamlined", "crafted", "crafting", "boasts",
  "rest assured", "needless to say", "without further ado",
  // stock openers and transitions
  "in today's", "digital age", "digital era", "look no further",
  "it's important to note", "it is important to note", "it's worth noting",
  "it is worth noting", "moreover", "furthermore", "in conclusion", "to sum up",
  "in summary", "at the end of the day", "when it comes to", "dive in",
  "dive into", "deep dive", "let's explore", "let's dive", "buckle up",
  "whether you're", "stands as", "serves as a", "in this article",
  "in this post", "in this guide", "this blog post", "plays a key role",
  "plays a crucial role", "plays a vital role", "vital role", "the power of",
  "comprehensive guide", "ultimate guide", "the world of", "navigate the",
  "navigating the", "key takeaway", "key takeaways",
];

export const SUSPECT = [
  "journey", "additionally", "notably", "ultimately", "essentially", "truly",
  "incredibly", "simply", "basically", "actually", "really", "very", "not just",
  "not only", "here's the thing", "the truth is", "the reality is",
  "simply put", "in essence", "of course", "impressive", "powerful",
  "innovative", "exciting", "optimal", "enhance", "enhances", "various",
  "numerous", "a wide range of", "a variety of", "overall", "comprehensive",
  "effortless", "effortlessly", "vital", "keen",
];

/** American spellings to flag in body copy. The site writes British English, which reads natively in both Malaysia and India. */
export const US_SPELLINGS = [
  "optimize", "optimizes", "optimized", "optimizing", "optimization",
  "color", "colors", "behavior", "behaviors", "organize", "organized",
  "organization", "analyze", "analyzed", "analyzing", "favorite", "prioritize",
  "prioritized", "customize", "customized", "customization", "recognize",
  "minimize", "maximize", "catalog", "center", "centers",
];
