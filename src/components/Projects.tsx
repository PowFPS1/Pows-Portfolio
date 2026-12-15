"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import type { Clip } from "@/data/work";

export default function Projects({ clips }: { clips: Clip[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const active = clips[index];

  function select(next: number, play = false) {
    setIndex((next + clips.length) % clips.length);
    setFailed(false);
    setPlaying(play);
    if (play && stage.current && stage.current.getBoundingClientRect().top < 0) {
      stage.current.scrollIntoView({ block: "center" });
    }
  }

  function preview(next: number) {
    if (!playing && next !== index) select(next);
  }

  return (
    <section id="portfolio" aria-labelledby="work-title">
      <div className="work-heading">
        <h1 id="work-title">Featured <em>work</em></h1>
        <div className="browse">
          <button aria-label="Previous clip" onClick={() => select(index - 1)}><ArrowLeft /></button>
          <button aria-label="Next clip" onClick={() => select(index + 1)}><ArrowRight /></button>
        </div>
      </div>
      <div className="showcase">
        <div ref={stage} className="stage" onKeyDown={event => {
          if (event.key === "Escape") setPlaying(false);
        }}>
          {!playing ? (
            <button className="poster" aria-label={`Play ${active.title}`} onClick={() => select(index, true)}>
              {clips.map((clip, position) => (
                <Image key={clip.name} src={clip.image} data-clip={clip.name} data-active={position === index}
                  fill alt="" unoptimized loading="eager" fetchPriority={position === 0 ? "high" : "low"} />
              ))}
              <span className="watch">
                <span className="play"><Play size={19} fill="currentColor" /></span>
                <span aria-live="polite">{active.title}</span>
                <span className="duration">{active.length}</span>
              </span>
            </button>
          ) : (
            <>
              {active.video && !failed ? (
                <video key={active.name} src={active.video} aria-label={active.title} poster={active.image}
                  autoPlay playsInline controls onError={() => setFailed(true)} />
              ) : (
                <iframe key={active.name} title={active.title}
                  src={`https://player.vimeo.com/video/${active.vimeo}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`}
                  allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
              )}
              <div className="player-actions">
                {(!active.video || failed) && (
                  <a href={`https://vimeo.com/${active.vimeo}`} target="_blank" rel="noopener noreferrer">
                    Open on Vimeo <ArrowUpRight size={15} />
                  </a>
                )}
                <button onClick={() => setPlaying(false)}><X size={16} /> Close video</button>
              </div>
            </>
          )}
        </div>
        <div className="clips" aria-label="Gameplay clips">
          {clips.map((clip, position) => (
            <button key={clip.name} aria-current={position === index ? "true" : undefined}
              onPointerEnter={event => {
                if (event.pointerType === "mouse") preview(position);
              }}
              onFocus={() => preview(position)}
              onClick={() => select(position, true)}>
              <span className="track">
                <span>{clip.title}</span>
                <span className="duration">{clip.length}</span>
              </span>
              <span className="caption">{clip.description}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
