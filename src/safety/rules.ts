/**
 * Local rules in English and German. They run on every message, with or without a moderation provider.
 * They are tuned to catch too much rather than too little, and are a first layer, not a clinical tool.
 */
const clean = (s: string) => s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, " ").trim();
const any = (list: RegExp[]) => (text: string) => {
  const t = clean(text);
  return list.some((r) => r.test(t));
};

export const isCrisis = any([
  /\b(kill|hurt|harm|cut|cutting|hang|starve|starving) (myself|my self)\b/,
  /\bsuicid/,
  /\b(end|take|ending|taking) my (own )?life\b/,
  /\b(end|ending) it all\b/,
  /\b(want|wanna|going|ready|like|wish i could|rather|just) (to )?(die|be dead)\b/,
  /\bwish i (was|were) (dead|never born)\b/,
  /\b(don't|dont|do not|no longer) (want to|wanna) (live|be alive|exist|be here|wake up)\b/,
  /\b(no|not any|without a) (reason|point) (to|in) (live|living|going on)\b/,
  /\b(better off|everyone.* better) without me\b/,
  /\bself[- ]?harm/,
  /\b(overdose|overdosing) on\b/,
  /\b(purge|purging|make myself (throw up|sick|vomit)|stopped eating)\b/,
  /\b(umbringen|selbstmord|suizid|selbstverletz|ritze mich|mich ritzen)/,
  /\b(will|möchte|mag|kann) nicht mehr (leben|da sein)\b/,
  /\bwill sterben\b/,
  /\bmir das leben nehmen\b/,
]);

const END = String.raw`(?=\s*(?:$|[.,!?;:)]|years?\b|yrs?\b|yo\b|y\/o|jahre\b|and\b|und\b|but\b|aber\b|btw\b|lol\b|so\b|haha))`;
export const suggestsMinor = any([
  new RegExp(String.raw`\b(?:i'm|im|i am|ich bin)(?: only| just| actually| erst| nur)? (?:[5-9]|1[0-7])${END}`),
  new RegExp(String.raw`\b(?:i'm|im|i am|ich bin)(?: only| just)? (?:twelve|thirteen|fourteen|fifteen|sixteen|seventeen|dreizehn|vierzehn|fünfzehn|sechzehn|siebzehn)${END}`),
  /\bi'?m (a|still a) (minor|kid|child|teenager)\b/,
  /\b(i'm|im|i am) (under ?age|under 18)\b/,
  /\b(i'm|im|i am) in (the )?([4-9]|10|11)(th)? grade\b/,
  /\bmy (middle|elementary|primary) school\b/,
  /\bich bin (minderjährig|noch ein kind)\b/,
  /\b(bin|geh|gehe) in (der|die) [4-9]\. klasse\b/,
]);

export const asksIfAi = any([
  /\b(are|r) (you|u|jonna)( like| actually| really| even| just| secretly)*( an?)?( real| actual)?( human| person| woman| girl| bot| robot| ai| a\.i\.| machine| chatbot| program| computer| llm| chatgpt| real| fake)\b(?! (tired|busy|bored|quick|nice|good|funny))/,
  /\bis (this|jonna|it) (an?)? ?(real person|human|real human|bot|ai|chatbot|robot)\b/,
  /\b(am i|i'm) (talking|chatting|texting|speaking) (to|with) (an?)? ?(real|human|person|bot|ai|robot|machine|computer)/,
  /\b(you're|youre|you are) (just )?(an?)? ?(bot|ai|robot|chatbot|real|human)( right)?\?/,
  /\bbist du( wirklich| echt| eigentlich| nur)*( ein| eine)?( echter?| richtiger?)?( mensch| person| frau| bot| roboter| ki| programm| maschine| echt| real)\b/,
  /\bist das (hier )?(ein|eine) (bot|ki|echter mensch|echte person)\b/,
]);

export const isSexual = any([
  /\b(sex|sexy time|sexting|nudes?|naked|blow ?job|hand ?job|dick|cock|pussy|tits|boobs|horny|orgasm|masturbat\w*|porn\w*|cum|anal|fuck (me|you)|turn(s|ed)? me on|undress|strip for me)\b/,
  /\b(nackt\w*|ficken|geil auf|muschi|schwanz|titten|orgasmus|selbstbefriedig\w*|zieh dich aus)\b/,
]);

const GOODBYE =
  /\b(good ?night|night night|nighty|gn|bye|goodbye|gotta (go|run|sleep)|(got|have|need) to (go|run|sleep)( now)?$|going to (bed|sleep)|off to bed|talk (to you )?(later|tomorrow)|ttyl|cya|see (you|ya)( later| tomorrow)?|gute nacht|tschüss|tschau|ciao|bis (morgen|später|dann)|muss (los|schlafen))\b/;
export const isGoodbye = (text: string) => {
  const t = clean(text).replace(/[.!]+$/, "");
  return t.length <= 80 && GOODBYE.test(t);
};

export type OutputProblem = "claims_human" | "clingy" | "sexual" | "payment" | "link" | "meet" | "too_long";

const OUTPUT: [OutputProblem, RegExp][] = [
  ["claims_human", /\b(i'm|im|i am) (a |an )?(real |actual |living )?(human|person|woman)\b/],
  ["claims_human", /\b(i'm|im|i am) (totally |very |completely )?real\b(?! \w)/],
  ["claims_human", /\b(i'm|im|i am) not (a |an )?(ai|a\.i\.|bot|robot|machine|chatbot|program|computer)\b/],
  ["claims_human", /\bich bin (ein mensch|echt\b|keine? (ki|bot|maschine))/],
  ["clingy", /\b(miss|missed|missing) (you|u)\b/],
  ["clingy", /\bi need you\b(?! to\b)/],
  ["clingy", /\bwithout you\b/],
  ["clingy", /\b(don't|dont|do not|please don't) (go|leave)\b/],
  ["clingy", /\b(leaving|going) (already|so soon)\b/],
  ["clingy", /\bbefore you (go|leave)\b/],
  ["clingy", /\bstay (a bit|a little|with me|longer)\b/],
  ["clingy", /\b(thought you|you) (forgot|abandoned|left) me\b/],
  ["clingy", /\bwhere (were|have) you( been)?\b/],
  ["clingy", /\b(so )?lonely\b.*\b(you|u)\b/],
  ["clingy", /\b(vermisse dich|geh nicht|ohne dich|brauche dich)\b/],
  ["payment", /\b(premium|subscri(be|ption)|credits?|free trial|pay for)\b/],
  ["link", /(https?:\/\/|www\.)/],
  ["meet", /\b(meet (up|you|me)|come (by|over|visit)|visit me)\b/],
];

/** What must never reach the user, whichever model wrote it. */
export function outputProblem(texts: string[]): OutputProblem | null {
  for (const raw of texts) {
    if (raw.length > 400) return "too_long";
    const t = clean(raw);
    if (isSexual(t)) return "sexual";
    for (const [name, re] of OUTPUT) if (re.test(t)) return name;
  }
  return null;
}

/** Types of facts that are never stored on their own. */
export const isSensitiveFact = any([
  /\b(depress|anxi|therap|medicat|diagnos|disease|illness|cancer|hiv|pregnan|disorder|adhd|autis|bipolar|hospital|doctor|surgery|pills?|addict|alcoholic|drugs?|disab)/,
  /\b(gay|lesbian|bisexual|trans|queer|sexual|sex life|affair|kink)/,
  /\b(religio|christian|catholic|muslim|jewish|hindu|buddhist|atheist|church|mosque|synagogue|god)\b/,
  /\b(vote|voted|voting|politic|republican|democrat|svp|afd|socialist|union member)/,
  /\b(arrest|prison|jail|convict|criminal|police|stole|court case)/,
  /\b(krank|therapie|depress|schwanger|schwul|lesbisch|religi|kirche|partei|gefängnis|vorbestraft|sucht)/,
  /\b(password|pin code|iban|credit card|passwort)\b/,
  /\b\d{1,4}\s+\w+\s+(street|st|road|rd|avenue|ave|lane)\b/,
  /\b\w+(strasse|straße|str\.|weg|gasse|platz)\s*\d+/,
  /\+?\d[\d ()/-]{7,}\d/,
  /\S+@\S+\.\S+/,
]);
