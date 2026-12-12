import type { Dictionary } from "@/i18n/dictionaries";

export type LabId = keyof Dictionary["labs"]["items"];
export type LabStatus = keyof Dictionary["labs"]["status"];

export type Lab = {
  id: LabId;
  name: string;
  status: LabStatus;
  /** The model the work starts from. */
  base: { name: string; url: string };
  /** What it ships as, once it's out. */
  formats?: readonly string[];
  /** Its folder in the labs repository: the training pipeline, configs and results. */
  source?: string;
};

/** Where the models' pipelines, configs and results are kept, a folder per model under models/. */
export const LABS_REPO = "https://github.com/Zeptiny/labs";

/** The labs page: models that are out, newest first, then the work under way. Text is in the locales. */
export const LABS: readonly Lab[] = [
  {
    id: "barnaby",
    name: "Barnaby",
    status: "released",
    base: { name: "Gemma 4 12B", url: "https://huggingface.co/google/gemma-4-12B-it" },
    formats: ["LoRA", "GGUF Q4_K_M"],
    source: `${LABS_REPO}/tree/main/models/barnaby`,
  },
  {
    id: "gemmiau",
    name: "Gemmiau",
    status: "released",
    base: { name: "Gemma 4 12B", url: "https://huggingface.co/google/gemma-4-12B-it" },
    formats: ["LoRA", "GGUF Q5_K_M", "Q6_K", "Q8_0", "F16", "BF16", "mmproj"],
    source: `${LABS_REPO}/tree/main/models/gemmiau`,
  },
  {
    id: "qwen-reap",
    name: "Qwen4-35B-A3B REAP",
    status: "research",
    base: { name: "Qwen4-35B-A3B", url: "https://huggingface.co/Qwen/Qwen4-35B-A3B" },
  },
];

/** The labs page, within a language (see localePath). */
export const LABS_PATH = "/labs";
