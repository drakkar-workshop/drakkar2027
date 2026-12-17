import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const program = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/program" }),
  schema: z.object({
    date: z.string(),
    label: z.string(),
    slots: z.array(
      z.object({
        time: z.string(),
        endTime: z.string().optional(),
        title: z.string(),
        kind: z.enum([
          "registration",
          "welcome",
          "talks",
          "qa",
          "discussion",
          "keynote",
          "posters",
          "break",
          "hands-on",
          "closing",
          "other",
        ]),
        people: z.string().optional(),
        description: z.string().optional(),
        session: z.number().optional(),
      })
    ),
  }),
});

const keynotes = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/keynotes" }),
  schema: z.object({
    day: z.number(),
    time: z.string(),
    speaker: z.string(),
    affiliation: z.string(),
    bio: z.string().optional(),
    talkTitle: z.string().optional(),
    abstract: z.string().optional(),
    link: z.string().optional(),
    relatedPapers: z.array(z.object({ label: z.string(), url: z.string() })).optional(),
    photo: z.string().optional(),
    announced: z.boolean().default(false),
  }),
});

const posters = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posters" }),
  schema: z.object({
    number: z.string(),
    day: z.number(),
    session: z.number().optional(),
    order: z.number().optional(),
    remote: z.boolean().default(false),
    title: z.string(),
    presenter: z.string(),
    authors: z.string(),
    affiliation: z.string(),
    pdf: z.string().optional(),
    announced: z.boolean().default(false),
  }),
});

export const collections = { program, keynotes, posters };
