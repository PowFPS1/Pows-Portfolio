import { existsSync } from "node:fs";
import { join } from "node:path";

const work = [
  {
    name: "combat",
    title: "Melee combat",
    vimeo: "1078820191",
    length: "0:17",
    description: "I built custom hitboxes and accounted for lag when checking whether a hit landed.",
  },
  {
    name: "parkour",
    title: "Parkour",
    vimeo: "1078818471",
    length: "0:33",
    description: "Slide under obstacles and catch ledges mid-jump. Raycasts check what’s within reach.",
  },
  {
    name: "basketball",
    title: "Basketball",
    vimeo: "1078819888",
    length: "0:24",
    description: "I scripted the arc of each shot and synced the ball’s flight for everyone on the court.",
  },
];

export function getClips() {
  return work.map(clip => {
    const base = `/work/${clip.name}`;
    const local = existsSync(join(process.cwd(), "public", base + ".mp4"));
    return { ...clip, image: base + ".jpg", video: local ? base + ".mp4" : null };
  });
}

export type Clip = ReturnType<typeof getClips>[number];
