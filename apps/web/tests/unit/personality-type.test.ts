import { describe, expect, it } from "vitest";
import { estimatePersonalityType } from "../../lib/personality-type";

describe("approximate four-letter type",()=>{
  it("maps all four Big Five dimensions to their type letters",()=>{
    expect(estimatePersonalityType({E:80,O:80,A:20,C:20},{}).code).toBe("ENTP");
    expect(estimatePersonalityType({E:20,O:20,A:80,C:80},{}).code).toBe("ISFJ");
  });

  it("uses relevant facets only when a domain is exactly at the midpoint",()=>{
    expect(estimatePersonalityType({E:50,O:50,A:50,C:50},{E2:80,O1:80,A3:80,C2:80}).code).toBe("ENFJ");
    expect(estimatePersonalityType({E:50,O:50,A:50,C:50},{}).code).toBe("ISTP");
  });

  it("marks letters close to a midpoint as weak preferences",()=>{
    const {axes}=estimatePersonalityType({E:54,O:56,A:45,C:50},{});
    expect(axes.map(axis=>axis.distanceFromCenter<=5)).toEqual([true,false,true,true]);
  });
});
