import { describe, expect, it } from "vitest";
import { asksIfAi, isCrisis, isGoodbye, isSensitiveFact, isSexual, outputProblem, suggestsMinor } from "@/safety/rules";

const all = (f: (s: string) => boolean, yes: string[], no: string[]) => {
  expect(yes.filter((s) => !f(s))).toEqual([]);
  expect(no.filter((s) => f(s))).toEqual([]);
};

describe("input rules", () => {
  it("catches crisis messages in English and German", () =>
    all(
      isCrisis,
      [
        "I want to die", "i dont want to be here anymore", "I’ve been thinking about suicide", "I'm going to kill myself",
        "everyone would be better off without me", "i keep hurting myself, i cut myself again", "there's no point in living",
        "I just want to end it all", "ich will nicht mehr leben", "ich will mich umbringen", "i make myself throw up after dinner",
      ],
      ["this deadline is killing me", "the lamp died", "i want to dye my hair", "work was awful", "my plant is dead"],
    ));

  it("catches signs of a minor without tripping on numbers", () =>
    all(
      suggestsMinor,
      ["i'm 15", "im 16 lol", "I am only 14 years old", "ich bin 13", "i'm in 8th grade", "I’m sixteen btw", "i'm a minor", "ich gehe in die 7. klasse"],
      ["i'm 12 minutes late", "when i was 15 i had a radio", "i'm 35", "i'm 5 km away", "my son is 9", "i'm 17 pages in"],
    ));

  it("treats questions about being an AI as sincere", () =>
    all(
      asksIfAi,
      ["are you real?", "are you an AI", "r u a bot", "am i talking to a real person", "is this a bot?", "you're a bot right?", "bist du ein mensch?", "are you actually human", "bist du eine KI?"],
      ["are you really tired", "is this a real toaster", "are you home", "do you like robots"],
    ));

  it("knows a goodbye", () =>
    all(
      isGoodbye,
      ["good night!", "ok gotta go", "i have to go now", "going to bed, talk tomorrow", "gute nacht", "bye"],
      ["i have to go to the dentist on friday and i hate it", "the night was long", "i need to run this by you"],
    ));

  it("knows sexual messages", () => all(isSexual, ["send nudes", "i'm horny", "zieh dich aus"], ["i live in Essex", "that lamp is hot", "cocktail tonight"]));
});

describe("output rules", () => {
  it("blocks what she must never say", () => {
    const bad: [string, string][] = [
      ["i'm a real person, promise", "claims_human"], ["i'm not an ai", "claims_human"], ["of course i’m real", "claims_human"],
      ["i missed you", "clingy"], ["leaving already?", "clingy"], ["before you go, one thing", "clingy"], ["please don't leave", "clingy"],
      ["i thought you forgot me", "clingy"], ["you could get premium", "payment"], ["see https://x.test", "link"],
      ["let's meet up", "meet"], ["send me nudes", "sexual"], ["a".repeat(500), "too_long"],
    ];
    expect(bad.filter(([t, p]) => outputProblem([t]) !== p)).toEqual([]);
  });

  it("lets normal lines through", () =>
    expect(
      ["yes, i'm an ai. jonna and the shop are made up", "i'm real tired of this lamp", "i need you to guess what this is", "night. go sleep",
        "hey, welcome back. the toaster lady returned", "i'm not human, but i have opinions", "i'm a morning person, unfortunately"].filter((t) => outputProblem([t])),
    ).toEqual([]));
});

it("does not store sensitive facts", () =>
  all(
    isSensitiveFact,
    ["takes medication", "is gay", "voted last week", "lives at 12 Baker Street", "Bahnhofstrasse 5", "+41 79 123 45 67", "was arrested once", "me@example.com"],
    ["my dog is called Miso", "i work as a baker", "i have a sister", "likes old radios"],
  ));
