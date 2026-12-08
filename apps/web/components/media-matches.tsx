"use client";
import { domainOrder } from "@/lib/api";
import { nameOf } from "@/lib/locale";
import type { Locale } from "@/lib/locale";
import { mediaMatchCopy, mediaSketches } from "@/lib/media-matches";

export function MediaMatches({scores,locale}:{scores:Record<string,number>;locale:Locale}) {
  const index=locale==="en"?0:locale==="ru"?1:2;
  const matches=mediaSketches.map(sketch=>{
    const distances=domainOrder.map(code=>({code,distance:Math.abs(scores[code]-sketch.profile[code])}));
    const average=distances.reduce((total,row)=>total+row.distance,0)/distances.length;
    distances.sort((left,right)=>left.distance-right.distance);
    return {sketch,average,overlaps:distances.slice(0,2).map(row=>nameOf(locale,row.code))};
  }).sort((left,right)=>left.average-right.average).slice(0,4);
  return <section className="panel report-block media-matches">
    <div className="section-head"><h2>{mediaMatchCopy.title[index]}</h2></div>
    <p>{mediaMatchCopy.intro[index]}</p>
    <div className="media-match-grid">{matches.map(({sketch,overlaps})=><article className="media-match-card" key={sketch.id}>
      <p className="kicker">{sketch.medium[index]}</p>
      <h3>{sketch.name[index]}</h3>
      <p className="muted">{sketch.work[index]}</p>
      <p className="match-reason"><b>{mediaMatchCopy.why[index]}:</b> {overlaps.join(" · ")}</p>
    </article>)}</div>
    <p className="muted media-match-note">{mediaMatchCopy.note[index]}</p>
  </section>;
}
