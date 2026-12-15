import { execFileSync } from "node:child_process";
import { existsSync, renameSync, rmSync, statSync } from "node:fs";
import { resolve } from "node:path";

const [name, input, option] = process.argv.slice(2);
const clips = ["combat", "parkour", "basketball"];
if (!clips.includes(name) || !input || (option && option !== "--replace")) {
  console.error('Usage: npm run clip -- combat "path/to/recording.mp4" [--replace]');
  process.exit(1);
}

const source = resolve(input);
const destination = resolve("public", "work", name + ".mp4");
const temp = resolve("public", "work", name + "." + process.pid + ".tmp.mp4");
if (source === destination || !statSync(source).isFile()) throw new Error("Choose an original recording.");
if (existsSync(destination) && !option) throw new Error("An optimized clip already exists. Use --replace to update it.");

function inspect(file) {
  return JSON.parse(execFileSync("ffprobe", [
    "-v", "error", "-select_streams", "v:0", "-show_entries",
    "stream=codec_name,width,height:format=duration", "-of", "json", file,
  ], { encoding: "utf8" }));
}

const original = inspect(source);
if (!original.streams.length || !(Number(original.format.duration) > 0)) {
  throw new Error("Expected a video recording with a duration.");
}

try {
  execFileSync("ffmpeg", [
    "-nostdin", "-hide_banner", "-loglevel", "warning", "-n", "-i", source,
    "-map", "0:v:0", "-map", "0:a:0?", "-map_metadata", "-1", "-map_chapters", "-1",
    "-vf", "scale=w='min(iw,1920)':h='min(ih,1080)':force_original_aspect_ratio=decrease:force_divisible_by=2,setsar=1",
    "-fpsmax", "60", "-c:v", "libx264", "-preset", "medium", "-crf", "21",
    "-maxrate", "6M", "-bufsize", "12M", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", temp,
  ], { stdio: "inherit" });
  const encoded = inspect(temp);
  const video = encoded.streams[0];
  const duration = Number(encoded.format.duration);
  if (video?.codec_name !== "h264" || !duration || Math.abs(duration - Number(original.format.duration)) > 1) {
    throw new Error("The exported clip did not pass the codec and duration checks.");
  }
  renameSync(temp, destination);
  console.log(name, video.width + "×" + video.height, Math.round(duration) + "s", (statSync(destination).size / 1048576).toFixed(1) + " MiB");
} finally {
  rmSync(temp, { force: true });
}
