export const TYPE_AXES = [
  { dimension: "E", lower: "I", upper: "E", tieFacets: ["E2", "E3", "E4", "E5"] },
  { dimension: "O", lower: "S", upper: "N", tieFacets: ["O1", "O4", "O5"] },
  { dimension: "A", lower: "T", upper: "F", tieFacets: ["A3", "A4", "A6"] },
  { dimension: "C", lower: "P", upper: "J", tieFacets: ["C2", "C5", "C6"] },
] as const;

export type PersonalityLetter = "I"|"E"|"S"|"N"|"T"|"F"|"P"|"J";
export type TypeAxisResult = {
  dimension: "E"|"O"|"A"|"C";
  score: number;
  letter: PersonalityLetter;
  otherLetter: PersonalityLetter;
  distanceFromCenter: number;
};

export function estimatePersonalityType(
  domains: Record<string, number>,
  facets: Record<string, number>,
): { code: string; axes: TypeAxisResult[] } {
  const axes=TYPE_AXES.map(axis=>{
    const score=domains[axis.dimension] ?? 50;
    const distanceFromCenter=Math.abs(score-50);
    const facetMean=axis.tieFacets.reduce((sum,code)=>sum+(facets[code] ?? 50),0)/axis.tieFacets.length;
    const leansUpper=score>50 || (score===50 && facetMean>50);
    return {
      dimension:axis.dimension,
      score,
      letter:(leansUpper?axis.upper:axis.lower) as PersonalityLetter,
      otherLetter:(leansUpper?axis.lower:axis.upper) as PersonalityLetter,
      distanceFromCenter,
    };
  });
  return {code:axes.map(axis=>axis.letter).join(""),axes};
}
