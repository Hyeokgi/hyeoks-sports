import { SPLIT_RULE_SNAPSHOT, SPLIT_RULE_STORY } from "../src/lib/splitRuleStory";
import { HULL_SPURS_SNAPSHOT, HULL_SPURS_STORY } from "../src/lib/hullSpursStory";
import { LEE_KANG_IN_VALENCIA_SNAPSHOT, LEE_KANG_IN_VALENCIA_STORY } from "../src/lib/leeKangInValenciaStory";
import { HOME_AWAY_PAIRS_SNAPSHOT, HOME_AWAY_PAIRS_STORY } from "../src/lib/homeAwayPairsStory";
import { EQUAL_SHOTS_SNAPSHOT, EQUAL_SHOTS_STORY } from "../src/lib/equalShotsStory";
import { CROWD_SPLIT_SNAPSHOT, CROWD_SPLIT_STORY } from "../src/lib/crowdSplitStory";
import { PROBABILITY_BANDS_SNAPSHOT, PROBABILITY_BANDS_STORY } from "../src/lib/probabilityBandsStory";
import { EPL_TIE_ORDER_SNAPSHOT, EPL_TIE_ORDER_STORY } from "../src/lib/eplTieOrderStory";
import { DRAW_RANK_SNAPSHOT, DRAW_RANK_STORY, summarizeDrawAudit } from "../src/lib/drawRankStory";
import { describe, expect, beforeEach, afterEach, vi, it } from "vitest";
import { LALIGA_SNAPSHOT, STORIES, STORY_PATHS, storyCards, renderStoriesIndex, renderStory, publishedStoryPaths, readingStories, storyIsPublished } from "../src/lib/stories";

// 새 기사를 올릴 때마다 기사 목록·개수·렌더 시각을 손으로 고치지 않도록, 값은 STORIES에서 계산한다.
// 예전에는 고정값(목록 7개 → 8개, 렌더 시각 12-11 → 12-14 → 12-17)이라 기사 커밋이 테스트 커밋보다
// 먼저 올라가면 CI가 매번 실패했다(e78a7ea, 39e6288).
// ALL_LIVE_AT: 모든 기사의 발행 시각과 자료 확인 시각 중 가장 늦은 때. 이 시각에는 모든 기사가 공개 상태다.
const kstMs = (value: string) => Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(value) ? value + "T00:00:00+09:00" : value);
const ALL_LIVE_AT = Math.max(...STORIES.flatMap((story) => [kstMs(story.publishedAt), story.dataAsOf == null ? NaN : Date.parse(story.dataAsOf)]).filter(Number.isFinite));

function jsonLd(html: string): Record<string, any>[] {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
}

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date("2026-11-22T09:00:00Z")); });
afterEach(() => vi.useRealTimers());
describe("고정 편집 기사와 집계 자료", () => {
  it("고정 시점의 분자·분모·제외 조건을 유지한다", () => {
    expect(LALIGA_SNAPSHOT.schema).toBe(1);
    expect(LALIGA_SNAPSHOT.asOf).toBe("2026-11-16T14:26:05.537Z");
    expect(LALIGA_SNAPSHOT.matches).toBe(1260);
    expect(LALIGA_SNAPSHOT.draws).toBe(329);
    expect(LALIGA_SNAPSHOT.drawRate).toBe(329 / 1260);
    expect((LALIGA_SNAPSHOT.drawRate * 100).toFixed(1)).toBe("26.1");
    expect(LALIGA_SNAPSHOT.rawComparison).toEqual({ matches: 1261, draws: 330 });
    expect(LALIGA_SNAPSHOT.excluded).toEqual([{ id: 964046, date: "2026-12-09", home: "Rayo Vallecano", away: "Athletic Club", hg: 0, ag: 0, reason: "future_date_at_audit" }]);
    expect(LALIGA_SNAPSHOT.period).toEqual({ from: null, to: null, note: "집계 기간 미확인" });
    expect(LALIGA_SNAPSHOT.rules.join(" ")).toContain("집계 스냅샷");
    expect(LALIGA_SNAPSHOT.limitations.join(" ")).toContain("직접 유입원");
  });

  it("중복 없는 경기 기사와 읽을거리의 공개 경로를 반환한다", () => {
    const reading = STORIES.filter(story => story.kind !== "match-report").map(story => story.slug);
    // 새 읽을거리는 목록 맨 앞에 추가한다(발행 최신순). 기존 글이 빠지지 않았는지만 고정 목록으로 확인한다.
    expect(reading).toEqual(readingStories(ALL_LIVE_AT).map(story => story.slug));
    expect(reading).toEqual(expect.arrayContaining(["epl-points-gd-tie-order", "hull-spurs-one-point-gap", "kleague-split-points-boundary", "kleague-final-day-goals-table", "draw-first-rank-audit", "laliga-draw-sample", "points-and-elo", "probability-and-accuracy"]));
    expect(new Set(STORIES.map((story) => story.slug)).size).toBe(STORIES.length);
    expect(STORY_PATHS).toEqual(["/stories", ...STORIES.map((story) => `/stories/${story.slug}`)]);
    expect(STORY_PATHS.some((path) => path.endsWith(".json"))).toBe(false);
    expect(storyCards().match(/<article /g)).toHaveLength(STORIES.length);
    for (const story of STORIES) expect(story.body.match(/<h2>/g)!.length).toBeGreaterThanOrEqual(story.kind === "match-report" ? 3 : 5);
  });

  it("모든 기사가 공개된 시각을 STORIES에서 계산한다", () => {
    expect(Number.isFinite(ALL_LIVE_AT)).toBe(true);
    expect(STORIES.every((story) => storyIsPublished(story, ALL_LIVE_AT))).toBe(true);
  });

  it.each(STORIES)("$slug 의미 구조·출처·안전한 JSON-LD", (story) => {
    const html = renderStory(story.slug, ALL_LIVE_AT)!;
    expect(html.match(/<h1(?:\s[^>]*)?>/g)).toHaveLength(1);
    expect(html).toContain('<article class="site-prose story-article">');
    expect(html).toContain(`<link rel="canonical" href="https://hyeoks.com/stories/${story.slug}">`);
    expect(html).toContain("작성: HYEOKS");
    expect(html).toContain("AI 편집 보조");
    expect(html).toContain('id="story-sources"');
    expect(html).toContain('href="#story-sources"');
    expect(html).toContain("정정 원칙");
    expect(html).toContain("story_view");
    expect(html).not.toContain('content="noindex');
    const article = jsonLd(html).find((entry) => entry["@type"] === "Article")!;
    expect(article.author).toMatchObject({ "@type": "Organization", name: "HYEOKS" });
    expect(Number.isFinite(Date.parse(article.datePublished))).toBe(true);
    expect(article.dateModified).toBe(article.datePublished);
    expect(article.citation.length).toBeGreaterThan(0);
    expect(article.url).toBe(`https://hyeoks.com/stories/${story.slug}`);
    expect(html).not.toMatch(/<script[^>]+src=["'][^"']*(?:adsbygoogle|googlesyndication|doubleclick)/i);
    expect(html).not.toMatch(/adsbygoogle\s*[.[]/i);
  });

  it("숫자 기사는 집계 스냅샷과 진단을 공개하고 전체 시즌으로 오인시키지 않는다", () => {
    const html = renderStory("laliga-draw-sample")!;
    expect(html).toContain("/stories/laliga-draw-sample/snapshot.json");
    expect(html).toContain(LALIGA_SNAPSHOT.auditUrl);
    expect(html).toContain("집계 기간");
    expect(html).toContain("라리가 역대 전체도, 특정 시즌 전체도 아니다");
    expect(html).toContain("직접 유입원");
    expect(html).toContain("전체 경기 원본 목록이 아닌 집계 스냅샷");
    expect(html).toContain("자동으로 덮어쓰지 않는다");
    const article = jsonLd(html).find((entry) => entry["@type"] === "Article")!;
    expect(article.isBasedOn.url).toBe("https://hyeoks.com/stories/laliga-draw-sample/snapshot.json");
    expect(article.citation).toContain(LALIGA_SNAPSHOT.auditUrl);
    expect(article.isBasedOn.dateCreated).toBe(LALIGA_SNAPSHOT.asOf);
  });

  it("알 수 없는 슬러그를 HTML에 넣지 않는다", () => {
    expect(renderStory("missing")).toBeNull();
    expect(renderStory('</script><script>alert(1)</script>')).toBeNull();
  });

  it("아카이브도 단일 H1과 canonical을 갖는다", () => {
    const html = renderStoriesIndex();
    expect(html.match(/<h1(?:\s[^>]*)?>/g)).toHaveLength(1);
    expect(html).toContain('<link rel="canonical" href="https://hyeoks.com/stories">');
    expect(html).toContain("stories_view");
    expect(html).not.toContain('content="noindex');
    expect(html).not.toMatch(/<script[^>]+src=["'][^"']*(?:adsbygoogle|googlesyndication|doubleclick)/i);
  });
});

it("고정된 100행에서 무승부 순위와 실제 결과를 재현한다", () => {
  const rows = DRAW_RANK_SNAPSHOT.rows;
  expect(new Set(rows.map(r=>r.roundMatchId)).size).toBe(100);
  expect(rows.every(r=>Date.parse(r.capturedAt)<Date.parse(r.kickoffAt))).toBe(true);
  expect(rows.every(r=>r.pDraw>0 && Math.abs(r.pHome+r.pDraw+r.pAway-1)<1e-5)).toBe(true);
  expect(summarizeDrawAudit()).toMatchObject({total:100, home:51, away:30, actualDraw:19, ranks:[0,0,63,37], draws:[0,0,12,7], market:54, model:46});
});
it("예정 시각 전에는 기사, 홈 카드, 사이트맵에 노출하지 않는다", () => {
  const at = Date.parse(DRAW_RANK_STORY.publishedAt), slug = DRAW_RANK_STORY.slug;
  expect(renderStory(slug, at-1)).toBeNull();
  expect(publishedStoryPaths(at-1)).not.toContain('/stories/'+slug);
  expect(renderStory(slug, at)).toContain('12경기 · 19.0%');
  expect(renderStory(slug, at)).toContain('7경기 · 18.9%');
  expect(readingStories(at)[0]).toBe(DRAW_RANK_STORY);
  expect(publishedStoryPaths(at)).toContain('/stories/'+slug);
});

it("최종전 리뷰는 예약 시각 이전에는 기사와 사이트맵에 노출되지 않는다", () => {
  const slug = "kleague-final-day-goals-table", at = Date.parse("2026-12-08T07:30:00+09:00");
  expect(renderStory(slug, at-1)).toBeNull();
  expect(publishedStoryPaths(at-1)).not.toContain("/stories/"+slug);
  expect(renderStory(slug, at)).toContain("순위를 뒤집은 골은 세 개");
  expect(readingStories(at)[0].slug).toBe(slug);
});

it("규정 해설은 예약 시각 이전에는 기사·스냅샷·사이트맵에 노출되지 않고 이후 계산을 재현한다", () => {
  const slug = SPLIT_RULE_STORY.slug, at = Date.parse("2026-12-11T07:30:00+09:00");
  expect(renderStory(slug, at-1)).toBeNull();
  expect(publishedStoryPaths(at-1)).not.toContain("/stories/"+slug);
  expect(publishedStoryPaths(at)).toContain("/stories/"+slug);
  expect(readingStories(at)[0].slug).toBe(slug);
  const rows = SPLIT_RULE_SNAPSHOT.final.rows;
  const groupA = rows.filter(r => r[1] === "A"), groupB = rows.filter(r => r[1] === "B");
  const minA = Math.min(...groupA.map(r => r[3]));
  expect(groupB.filter(r => r[3] > minA).map(r => r[2])).toEqual(["제주", "안양"]);
  const single = [...rows].sort((a, b) => b[3]-a[3] || b[7]-a[7] || b[9]-a[9] || b[4]-a[4]).map(r => r[2]);
  expect(rows.filter(r => single.indexOf(r[2]) + 1 !== r[0]).map(r => r[2])).toEqual(["인천", "제주", "안양"]);
  expect(rows.every(r => r[4]*3 + r[5] === r[3] && r[4]+r[5]+r[6] === 38 && r[7]-r[8] === r[9])).toBe(true);
  expect(SPLIT_RULE_SNAPSHOT.round33.rows).toEqual([["인천",46,43,"A"],["제주",46,39,"B"]]);
  expect(renderStory(slug, at)).toContain("제주가 2점 많았다");
});

it("헐·토트넘 경기 전 글은 예약 시각 이전에는 기사·스냅샷·사이트맵에 노출되지 않고 이후 계산을 재현한다", () => {
  const slug = HULL_SPURS_STORY.slug, at = Date.parse("2026-12-14T07:30:00+09:00");
  expect(slug).toBe("hull-spurs-one-point-gap");
  expect(renderStory(slug, at-1)).toBeNull();
  expect(publishedStoryPaths(at-1)).not.toContain("/stories/"+slug);
  expect(publishedStoryPaths(at)).toContain("/stories/"+slug);
  expect(readingStories(at)[0].slug).toBe(slug);
  expect(Date.parse(HULL_SPURS_SNAPSHOT.fixture.kickoffKst)).toBeGreaterThan(at);
  const [hull, spurs] = HULL_SPURS_SNAPSHOT.table14.rows;
  for (const r of [hull, spurs]) { expect(r[3]*3 + r[4]).toBe(r[9]); expect(r[3]+r[4]+r[5]).toBe(r[2]); expect(r[6]-r[7]).toBe(r[8]); }
  const pts = (rows: readonly (readonly [string, string, string, number, number])[]) => rows.reduce((s, r) => s + (r[3] > r[4] ? 3 : r[3] === r[4] ? 1 : 0), 0);
  const hp = pts(HULL_SPURS_SNAPSHOT.last5.hull), sp = pts(HULL_SPURS_SNAPSHOT.last5.spurs);
  expect([hp, sp]).toEqual([10, 8]);
  expect([hull[9] - hp, spurs[9] - sp]).toEqual([HULL_SPURS_SNAPSHOT.derived.first9Points.hull, HULL_SPURS_SNAPSHOT.derived.first9Points.spurs]);
  expect(pts(HULL_SPURS_SNAPSHOT.last5.hull.slice(1))).toBe(HULL_SPURS_SNAPSHOT.derived.after1107Points.hull);
  expect(pts(HULL_SPURS_SNAPSHOT.last5.spurs.slice(1))).toBe(HULL_SPURS_SNAPSHOT.derived.after1107Points.spurs);
  expect(HULL_SPURS_SNAPSHOT.derived.leagueTotals.draws / HULL_SPURS_SNAPSHOT.derived.leagueTotals.matches).toBeCloseTo(0.3, 5);
  const html = renderStory(slug, at)!;
  expect(html).toContain("10점 대 8점");
  expect(html).toContain("/stories/" + slug + "/snapshot.json");
  expect(HULL_SPURS_STORY.body).not.toMatch(/배당|베팅|배팅|추천/);
});

it("EPL 순위 규정 글은 예약 시각 이전에는 기사·스냅샷·사이트맵에 노출되지 않고 이후 계산을 재현한다", () => {
  const slug = EPL_TIE_ORDER_STORY.slug, at = Date.parse("2026-12-17T07:30:00+09:00");
  expect(slug).toBe("epl-points-gd-tie-order");
  expect(renderStory(slug, at-1)).toBeNull();
  expect(publishedStoryPaths(at-1)).not.toContain("/stories/"+slug);
  expect(publishedStoryPaths(at)).toContain("/stories/"+slug);
  expect(readingStories(at)[0].slug).toBe(slug);
  const rows = EPL_TIE_ORDER_SNAPSHOT.table14.rows;
  expect(rows).toHaveLength(20);
  expect(rows.every(r => r[3]*3 + r[4] === r[9] && r[3]+r[4]+r[5] === r[2] && r[6]-r[7] === r[8])).toBe(true);
  const rule = [...rows].sort((a, b) => b[9]-a[9] || b[8]-a[8] || b[6]-a[6]).map(r => r[0]);
  expect(rows.map(r => r[0])).toEqual(rule);
  const goalsFirst = [...rows].sort((a, b) => b[9]-a[9] || b[6]-a[6] || b[8]-a[8]).map(r => r[0]);
  expect(rows.filter((r, i) => goalsFirst[i] !== r[0]).map(r => r[0])).toEqual(["Brentford", "Chelsea"]);
  expect(goalsFirst.indexOf("Chelsea") + 1).toBe(6);
  const ties = Object.values(rows.reduce((m, r) => { (m[r[9]] ??= []).push(r[0]); return m; }, {} as Record<number, string[]>)).filter(t => t.length > 1);
  expect(ties).toEqual([["Ipswich Town", "Sunderland"], ["Aston Villa", "Newcastle United"], ["Brentford", "Chelsea", "Bournemouth"]]);
  const html = renderStory(slug, at)!;
  expect(html).toContain("승점 22점");
  expect(html).toContain("/stories/" + slug + "/snapshot.json");
  expect(EPL_TIE_ORDER_STORY.body).not.toMatch(/배당|베팅|배팅|추천/);
});

it("이강인 발렌시아전 글은 예약 시각 이전에는 기사·스냅샷·사이트맵에 노출되지 않고 이후 기록 비교를 재현한다", () => {
  const slug = LEE_KANG_IN_VALENCIA_STORY.slug, at = Date.parse("2026-12-20T07:30:00+09:00");
  expect(slug).toBe("lee-kang-in-valencia-rating-gap");
  expect(renderStory(slug, at-1)).toBeNull();
  expect(publishedStoryPaths(at-1)).not.toContain("/stories/"+slug);
  expect(publishedStoryPaths(at)).toContain("/stories/"+slug);
  expect(readingStories(at)[0].slug).toBe(slug);
  const s = LEE_KANG_IN_VALENCIA_SNAPSHOT, pre = s.baselinePre.totals, post = s.baselinePost.totals, m = s.matchStats.fotmob;
  expect(s.baselinePost.minutes - s.baselinePre.minutes).toBe(m.minutes);
  expect(post.shots - pre.shots).toBe(m.shots);
  expect(post.shotsOnTarget - pre.shotsOnTarget).toBe(m.shotsOnTarget);
  expect(post.chancesCreated - pre.chancesCreated).toBe(m.chancesCreated);
  expect(post.successfulPasses - pre.successfulPasses).toBe(m.successfulPasses);
  expect(post.dribblesWon - pre.dribblesWon).toBe(m.dribblesWon);
  expect(post.dribbleAttempts - pre.dribbleAttempts).toBe(m.dribbleAttempts);
  expect(post.duelsWon - pre.duelsWon).toBe(m.duelsWon);
  expect(post.duelAttempts - pre.duelAttempts).toBe(m.duelAttempts);
  expect(post.touches - pre.touches).toBe(m.touches);
  expect(post.foulsWon - pre.foulsWon).toBe(m.foulsWon);
  expect(Math.round((post.xG - pre.xG) * 100) / 100).toBe(m.xG);
  expect(Math.round((post.xA - pre.xA) * 100) / 100).toBe(m.xA);
  const n90 = s.baselinePre.minutes / 90, r2 = (x: number) => Math.round(x * 100) / 100;
  expect(r2(pre.dribblesWon / n90)).toBe(s.derived.per90.dribblesWon);
  expect(r2(pre.duelsWon / n90)).toBe(s.derived.per90.duelsWon);
  expect(r2(pre.foulsWon / n90)).toBe(s.derived.per90.foulsWon);
  expect(r2(pre.xG / n90)).toBe(s.derived.per90.xG);
  const read = (a: number, b: number) => Math.abs(a / b - 1) <= 0.15 ? "비슷" : a > b ? "높음" : "낮음";
  for (const r of s.derived.readings) expect(read(r.match, r.baselinePer90)).toBe(r.reading);
  expect(s.ratings.fotmob.match - s.ratings.fotmob.seasonBefore).toBeCloseTo(0.41, 2);
  expect(s.ratings.apiFootball.match - s.ratings.apiFootball.seasonBefore).toBeCloseTo(-0.48, 2);
  expect(s.matchStats.apiFootball.shots).toBe(2);
  const html = renderStory(slug, at)!;
  expect(html).toContain("6.64");
  expect(html).toContain("/stories/" + slug + "/snapshot.json");
  expect(LEE_KANG_IN_VALENCIA_STORY.body).not.toMatch(/배당|베팅|배팅|추천/);
});


it("홈·원정 승점 글은 예약 시각 이전에는 기사·스냅샷·사이트맵에 노출되지 않고 이후 380경기 계산을 재현한다", () => {
  const slug = HOME_AWAY_PAIRS_STORY.slug, at = Date.parse("2026-12-23T07:30:00+09:00");
  expect(slug).toBe("home-away-points-gap");
  expect(renderStory(slug, at-1)).toBeNull();
  expect(publishedStoryPaths(at-1)).not.toContain("/stories/"+slug);
  expect(publishedStoryPaths(at)).toContain("/stories/"+slug);
  expect(readingStories(at)[0].slug).toBe(slug);
  const s = HOME_AWAY_PAIRS_SNAPSHOT;
  const ms = s.matches as readonly (readonly [string, string, number, number])[];
  expect(ms).toHaveLength(380);
  const codes = s.teams.map(t => t.code as string);
  expect(new Set(codes).size).toBe(20);
  expect(new Set(ms.map(m => m[0] + "|" + m[1])).size).toBe(380);
  const pts = (a: number, b: number) => a > b ? 3 : a === b ? 1 : 0;
  const home: Record<string, number> = {}, away: Record<string, number> = {}, own: Record<string, number[]> = {};
  for (const c of codes) { home[c] = 0; away[c] = 0; own[c] = []; }
  let hw = 0, dr = 0, aw = 0, hg = 0, ag = 0;
  for (const [h, a, x, y] of ms) {
    home[h] += pts(x, y); away[a] += pts(y, x); own[h].push(pts(x, y)); own[a].push(pts(y, x));
    hg += x; ag += y;
    if (x > y) hw++; else if (x === y) dr++; else aw++;
  }
  expect([hw, dr, aw, hg, ag]).toEqual([s.league.homeWins, s.league.draws, s.league.awayWins, s.league.homeGoals, s.league.awayGoals]);
  expect([hw, dr, aw]).toEqual([162, 104, 114]);
  const rows = s.table as readonly (readonly [string, number, number, number, number, number, number, number, number, number, number, number, number])[];
  expect(rows).toHaveLength(20);
  expect(rows.map(r => r[0])).toEqual(codes);
  for (const r of rows) {
    expect(r[1] * 3 + r[2]).toBe(r[6]);
    expect(r[7] * 3 + r[8]).toBe(r[12]);
    expect(r[1] + r[2] + r[3]).toBe(19);
    expect(r[7] + r[8] + r[9]).toBe(19);
    expect(home[r[0]]).toBe(r[6]);
    expect(away[r[0]]).toBe(r[12]);
  }
  const sumH = rows.reduce((t, r) => t + r[6], 0), sumA = rows.reduce((t, r) => t + r[12], 0);
  expect([sumH, sumA]).toEqual([s.league.homePoints, s.league.awayPoints]);
  expect(sumH).toBe(hw * 3 + dr);
  expect(sumA).toBe(aw * 3 + dr);
  expect((sumH - sumA) / 20).toBeCloseTo(s.league.avgGapPerTeam, 6);
  const finalPts = s.teams.map(t => t.finalRank);
  expect(finalPts).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
  const comp = (v: number[]) => v.map(x => 1 + v.filter(y => y > x).length);
  const hv = rows.map(r => r[6]), av = rows.map(r => r[12]), hr = comp(hv), ar = comp(av);
  expect(["ARS", "MCI", "MUN", "AVL"].every(c => { const i = codes.indexOf(c); return hr[i] === i + 1 && ar[i] === i + 1; })).toBe(true);
  expect(hr.filter((x, i) => Math.abs(x - ar[i]) <= 3)).toHaveLength(s.rankGaps.within3Places);
  expect(hr.filter((x, i) => Math.abs(x - ar[i]) >= 6)).toHaveLength(s.rankGaps.atLeast6Places);
  const pearson = (x: number[], y: number[]) => { const n = x.length, mx = x.reduce((a, b) => a + b) / n, my = y.reduce((a, b) => a + b) / n; let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < n; i++) { sxy += (x[i]-mx)*(y[i]-my); sxx += (x[i]-mx)**2; syy += (y[i]-my)**2; } return sxy / Math.sqrt(sxx * syy); };
  const avgRank = (v: number[]) => v.map(x => { const above = v.filter(y => y > x).length, same = v.filter(y => y === x).length; return above + (same + 1) / 2; });
  expect(pearson(hv, av)).toBeCloseTo(s.correlation.pearsonHomeAwayPoints, 3);
  expect(pearson(avgRank(hv), avgRank(av))).toBeCloseTo(s.correlation.spearmanAverageRanks, 3);
  let more = 0, eq = 0, less = 0, bothSame = 0, eachHome = 0, eachAway = 0, oneDraw = 0, twoDraw = 0;
  const res = new Map(ms.map(m => [m[0] + "|" + m[1], [m[2], m[3]] as [number, number]]));
  for (const a of codes) for (const b of codes) {
    if (a === b) continue;
    const [x1, y1] = res.get(a + "|" + b)!, [x2, y2] = res.get(b + "|" + a)!;
    const d = pts(x1, y1) - pts(y2, x2);
    if (d > 0) more++; else if (d === 0) eq++; else less++;
    if (a < b) {
      const o1 = x1 > y1 ? "H" : x1 === y1 ? "D" : "A", o2 = x2 > y2 ? "H" : x2 === y2 ? "D" : "A";
      if (o1 === "D" && o2 === "D") twoDraw++;
      else if (o1 === "D" || o2 === "D") oneDraw++;
      else if (o1 === "H" && o2 === "H") eachHome++;
      else if (o1 === "A" && o2 === "A") eachAway++;
      else bothSame++;
    }
  }
  expect([more, eq, less]).toEqual([s.opponentPairs.ordered.moreAtHome, s.opponentPairs.ordered.equal, s.opponentPairs.ordered.moreAway]);
  expect([more, eq, less]).toEqual([160, 130, 90]);
  expect([bothSame, eachHome, eachAway, oneDraw, twoDraw]).toEqual([54, 28, 15, 82, 11]);
  expect(bothSame + eachHome + eachAway + oneDraw + twoDraw).toBe(190);
  const sd = (v: number[]) => { const m = v.reduce((a, b) => a + b) / v.length; return Math.sqrt(v.reduce((t, x) => t + (x-m)**2, 0) / (v.length - 1)); };
  const gaps = rows.map(r => r[6] - r[12]);
  const avgGap = (sumH - sumA) / 20;
  const obsSd = sd(gaps);
  let seed = s.shuffle.seed;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const n = s.shuffle.repeats, sds: number[] = [], nullGaps: number[][] = codes.map(() => []);
  for (let k = 0; k < n; k++) {
    const g = codes.map((c, i) => {
      const a = own[c].slice();
      for (let j = a.length - 1; j > 0; j--) { const q = Math.floor(rnd() * (j + 1)); [a[j], a[q]] = [a[q], a[j]]; }
      const v = a.slice(0, 19).reduce((t, x) => t + x, 0) - a.slice(19).reduce((t, x) => t + x, 0);
      nullGaps[i].push(v);
      return v;
    });
    sds.push(sd(g));
  }
  const sorted = [...sds].sort((a, b) => a - b);
  expect(obsSd).toBeCloseTo(s.shuffle.observedSD, 2);
  expect(sorted[n / 2]).toBeCloseTo(s.shuffle.medianSD, 2);
  expect(sorted[Math.floor(n * 0.95)]).toBeCloseTo(s.shuffle.p95SD, 2);
  expect(sds.filter(x => x >= obsSd).length / n).toBeCloseTo(s.shuffle.shareAtLeastObserved, 4);
  const nsd = nullGaps.map(g => sd(g));
  const z = gaps.map((g, i) => Math.abs((g - avgGap) / nsd[i]));
  const zMax = Math.max(...z);
  expect(codes[z.indexOf(zMax)]).toBe("TOT");
  expect(zMax).toBeCloseTo(s.shuffle.maxStandardizedGap, 2);
  let hit = 0;
  for (let k = 0; k < n; k++) { let m = 0; for (let i = 0; i < 20; i++) m = Math.max(m, Math.abs(nullGaps[i][k] / nsd[i])); if (m >= zMax) hit++; }
  expect(hit / n).toBeCloseTo(s.shuffle.shareAnyTeamAtLeastMax, 4);
  const tot = rows[codes.indexOf("TOT")];
  expect([tot[6], tot[12]]).toEqual([15, 26]);
  const html = renderStory(slug, at)!;
  expect(html).toContain("공동 5위");
  expect(html).toContain("/stories/" + slug + "/snapshot.json");
  expect(HOME_AWAY_PAIRS_STORY.body).not.toMatch(/배당|베팅|배팅|추천/);
});

it("슈팅 수·xG 글은 예약 시각 이전에는 기사·스냅샷·사이트맵에 노출되지 않고 이후 103경기 계산을 재현한다", () => {
  const slug = EQUAL_SHOTS_STORY.slug, at = Date.parse("2026-12-26T07:30:00+09:00");
  expect(slug).toBe("equal-shots-different-chances");
  expect(renderStory(slug, at - 1)).toBeNull();
  expect(publishedStoryPaths(at - 1)).not.toContain("/stories/" + slug);
  expect(publishedStoryPaths(at)).toContain("/stories/" + slug);
  expect(readingStories(at)[0].slug).toBe(slug);
  const s = EQUAL_SHOTS_SNAPSHOT;
  const ms = s.matches as readonly (readonly [number, number, string, string, string, number, number, number, number, number, number])[];
  expect(ms).toHaveLength(103);
  expect(new Set(ms.map(m => m[0])).size).toBe(103);
  expect(s.coverage.withShotData + s.coverage.withoutShotData).toBe(s.coverage.finishedMatches);
  expect(s.coverage.missingFotmobIds).toHaveLength(47);
  const mean = (a: number[]) => a.reduce((t, x) => t + x, 0) / a.length;
  const corr = (x: number[], y: number[]) => {
    const mx = mean(x), my = mean(y);
    let a = 0, b = 0, c = 0;
    for (let i = 0; i < x.length; i++) { a += (x[i] - mx) * (y[i] - my); b += (x[i] - mx) ** 2; c += (y[i] - my) ** 2; }
    return a / Math.sqrt(b * c);
  };
  const tx: number[] = [], ty: number[] = [];
  for (const m of ms) { tx.push(m[7], m[8]); ty.push(m[9], m[10]); }
  expect(tx).toHaveLength(206);
  expect(corr(tx, ty)).toBeCloseTo(0.649029, 3);
  expect(corr(ms.map(m => m[7] - m[8]), ms.map(m => m[9] - m[10]))).toBeCloseTo(0.705571, 3);
  expect(mean(tx)).toBeCloseTo(13.985437, 3);
  expect(ty.reduce((t, x) => t + x, 0) / tx.reduce((t, x) => t + x, 0)).toBeCloseTo(0.109781, 3);
  expect(ms.filter(m => m[7] === m[8])).toHaveLength(4);
  const uneq = ms.filter(m => m[7] !== m[8]);
  const flip = (m: readonly number[] | readonly (string | number)[]) => ((m[7] as number) - (m[8] as number)) * ((m[9] as number) - (m[10] as number)) < 0;
  expect(uneq).toHaveLength(99);
  expect(uneq.filter(flip)).toHaveLength(19);
  const bucket = (lo: number, hi: number) => { const g = uneq.filter(m => { const d = Math.abs(m[7] - m[8]); return d >= lo && d <= hi; }); return [g.length, g.filter(flip).length]; };
  expect(bucket(1, 2)).toEqual([24, 11]);
  expect(bucket(3, 4)).toEqual([14, 2]);
  expect(bucket(5, 99)).toEqual([61, 6]);
  const near = ms.filter(m => Math.abs(m[7] - m[8]) <= 1);
  const gaps = near.map(m => Math.abs(m[9] - m[10])).sort((a, b) => a - b);
  expect(near).toHaveLength(19);
  expect(gaps[(gaps.length - 1) / 2]).toBeCloseTo(0.58, 2);
  expect(gaps.filter(g => g >= 0.5)).toHaveLength(11);
  for (const c of s.cases) {
    const shots = c.shots as readonly (readonly [number, number, string, number, string, string, string, number, number, number, string])[];
    (["H", "A"] as const).forEach((sd, i) => {
      const sh = shots.filter(x => x[2] === sd);
      expect(sh).toHaveLength(c.stats.shots[i]);
      expect(sh.filter(x => x[4] === "goal" || x[4] === "saved")).toHaveLength(c.stats.shotsOnTarget[i]);
      expect(sh.filter(x => x[4] === "blocked")).toHaveLength(c.stats.blocked[i]);
      expect(Math.abs(sh.reduce((t, x) => t + x[3], 0) - c.stats.xg[i])).toBeLessThan(0.05);
      expect(sh.filter(x => x[4] === "goal")).toHaveLength(c.score[i]);
    });
  }
  const man = s.cases[0].shots as readonly (readonly [number, number, string, number, string, string, string, number, number, number, string])[];
  const tot = man.filter(x => x[2] === "A");
  expect(tot.filter(x => x[3] >= 0.2)).toHaveLength(4);
  expect(man.filter(x => x[2] === "H" && x[3] >= 0.2)).toHaveLength(0);
  const dist = (x: readonly (string | number)[]) => Math.hypot(105 - (x[8] as number), 34 - (x[9] as number));
  expect(tot.filter(x => dist(x) <= 12)).toHaveLength(4);
  expect(man.filter(x => x[2] === "H" && dist(x) <= 12)).toHaveLength(2);
  expect(man.filter(x => x[2] === "H" && x[0] < 78)).toHaveLength(7);
  expect(tot.filter(x => x[0] < 78)).toHaveLength(11);
  const sun = s.cases[1].shots as readonly (readonly [number, number, string, number, string, string, string, number, number, number, string])[];
  for (const sd of ["H", "A"]) {
    const xs = sun.filter(x => x[2] === sd).map(x => x[3]).sort((a, b) => b - a);
    expect(xs.filter(x => x >= 0.5)).toHaveLength(2);
    expect(xs[0] + xs[1]).toBeCloseTo(sd === "H" ? 1.420 : 1.513, 2);
  }
});

it("투표율·확률 갈림 글은 예약 시각 이전에는 기사·스냅샷·사이트맵에 노출되지 않고 이후 266경기 계산을 재현한다", () => {
  const slug = CROWD_SPLIT_STORY.slug, at = Date.parse("2026-12-29T07:30:00+09:00");
  expect(slug).toBe("crowd-vs-hyeoks-split");
  expect(renderStory(slug, at-1)).toBeNull();
  expect(publishedStoryPaths(at-1)).not.toContain("/stories/"+slug);
  expect(publishedStoryPaths(at)).toContain("/stories/"+slug);
  expect(readingStories(at)[0].slug).toBe(slug);
  const s = CROWD_SPLIT_SNAPSHOT;
  const rows = s.rows as readonly (readonly [number, number, string, string, string, string, string, number, number, number, number, number, number, string, number, number])[];
  expect(rows).toHaveLength(266);
  expect(new Set(rows.map(r => r[0] + "-" + r[1])).size).toBe(266);
  const sale = s.saleEndAt as Record<string, string>;
  expect(Object.keys(sale)).toHaveLength(19);
  let agree = 0, hy = 0, cr = 0, agHit = 0, sp = 0, spHy = 0, spCr = 0, spNone = 0, draws = 0, d25 = 0, d25Draws = 0, sumP = 0, varP = 0, agSum = 0, agVar = 0, d25P = 0, d25V = 0, sumDrawP = 0, sumDrawV = 0, agTop = 0, spTop = 0, spCrTop = 0, agCrTop = 0, spBig = 0;
  const hyPick = { H: 0, D: 0, A: 0 }, crPick = { H: 0, D: 0, A: 0 }, act = { H: 0, D: 0, A: 0 };
  const kinds: Record<string, number[]> = {};
  for (const r of rows) {
    const p = [r[7], r[8], r[9]], v = [r[10], r[11], r[12]];
    expect(Math.abs(p[0] + p[1] + p[2] - 1)).toBeLessThan(0.00002);
    expect(Math.abs(v[0] + v[1] + v[2] - 100)).toBeLessThan(0.01);
    expect(Date.parse(r[6])).toBeLessThan(Date.parse(r[5]));
    expect(Date.parse(sale[String(r[0])])).toBeLessThanOrEqual(Date.parse(r[5]));
    const hi = p.indexOf(Math.max(...p)), ci = v.indexOf(Math.max(...v)), ai = "HDA".indexOf(r[13]);
    expect(ai).toBeGreaterThanOrEqual(0);
    expect(r[13]).toBe(r[14] > r[15] ? "H" : r[14] === r[15] ? "D" : "A");
    hyPick["HDA"[hi] as "H" | "D" | "A"]++; crPick["HDA"[ci] as "H" | "D" | "A"]++; act[r[13] as "H" | "D" | "A"]++;
    sumDrawP += p[1]; sumDrawV += v[1];
    if (ai === 1) draws++;
    if (hi === ai) hy++;
    if (ci === ai) cr++;
    if (hi === ci) { agree++; if (hi === ai) agHit++; agSum += p[hi]; agVar += p[hi] * (1 - p[hi]); agTop += p[hi]; agCrTop += v[ci]; }
    else {
      sp++; sumP += p[hi]; varP += p[hi] * (1 - p[hi]); spTop += p[hi]; spCrTop += v[ci];
      if (v[ci] >= 50) spBig++;
      if (hi === ai) spHy++; else if (ci === ai) spCr++; else spNone++;
      const k = "HDA"[hi] + "/" + "HDA"[ci];
      (kinds[k] ??= [0, 0, 0, 0])[ai]++; kinds[k][3]++;
      if (ci === 1) { d25++; d25P += p[1]; d25V += v[1]; if (ai === 1) d25Draws++; }
    }
  }
  expect([agree, sp, hy, cr, agHit, spHy, spCr, spNone]).toEqual([229, 37, 140, 139, 128, 12, 11, 14]);
  expect([agree, sp, hy, cr, agHit, spHy, spCr]).toEqual([s.summary.agree, s.summary.split, s.summary.hyeoksHits, s.summary.crowdHits, s.summary.agreeHits, s.summary.splitHyeoksHits, s.summary.splitCrowdHits]);
  expect(act).toEqual(s.summary.actual);
  expect(hyPick).toEqual(s.summary.hyeoksPicks);
  expect(crPick).toEqual(s.summary.crowdPicks);
  expect(hyPick.D).toBe(0);
  expect([draws, d25, d25Draws]).toEqual([67, 25, 7]);
  expect(kinds["H/D"]).toEqual([6, 5, 7, 18]);
  expect(kinds["A/D"]).toEqual([4, 2, 1, 7]);
  expect(kinds["H/A"]).toEqual([2, 2, 4, 8]);
  expect(kinds["A/H"]).toEqual([0, 1, 3, 4]);
  expect(d25V / d25).toBeCloseTo(39.74, 1);
  expect(d25P / d25).toBeCloseTo(0.2845, 3);
  expect(sumDrawV / 266).toBeCloseTo(24.37, 1);
  expect(sumDrawP / 266).toBeCloseTo(0.2448, 3);
  expect(agTop / agree).toBeCloseTo(0.5336, 3);
  expect(spTop / sp).toBeCloseTo(0.4027, 3);
  expect(agCrTop / agree).toBeCloseTo(63.8, 1);
  expect(spCrTop / sp).toBeCloseTo(40.6, 1);
  expect(spBig).toBe(2);
  expect(sumP).toBeCloseTo(14.9, 1);
  expect(Math.sqrt(varP)).toBeCloseTo(2.97, 2);
  expect(agSum).toBeCloseTo(122.2, 1);
  expect(Math.sqrt(agVar)).toBeCloseTo(7.4, 1);
  const aek = rows.find(r => r[0] === 74 && r[1] === 7)!;
  expect([aek[3], aek[4], aek[13], aek[14], aek[15]]).toEqual(["AEK아테", "갈라타사", "D", 3, 3]);
  expect(aek[7]).toBeCloseTo(0.3807, 3);
  expect(aek[12]).toBeCloseTo(53.04, 2);
  const nf = rows.find(r => r[0] === 76 && r[1] === 8)!;
  expect([nf[14], nf[15], nf[13]]).toEqual([2, 1, "H"]);
  const html = renderStory(slug, at)!;
  expect(html).toContain("3:3");
  expect(html).toContain("/stories/" + slug + "/snapshot.json");
  expect(CROWD_SPLIT_STORY.body).not.toMatch(/배당|베팅|배팅|추천/);
  expect(CROWD_SPLIT_STORY.sources.length).toBeGreaterThanOrEqual(2);
});

it("확률 구간 글은 예약 시각 이전에는 기사·스냅샷·사이트맵에 노출되지 않고 이후 252경기 계산을 재현한다", () => {
  const slug = PROBABILITY_BANDS_STORY.slug, at = Date.parse("2027-01-02T07:30:00+09:00");
  expect(slug).toBe("probability-bands-hit-rate");
  expect(renderStory(slug, at-1)).toBeNull();
  expect(publishedStoryPaths(at-1)).not.toContain("/stories/"+slug);
  expect(publishedStoryPaths(at)).toContain("/stories/"+slug);
  expect(readingStories(at)[0].slug).toBe(slug);
  const s = PROBABILITY_BANDS_SNAPSHOT;
  const rows = s.rows as readonly (readonly [number, number, string, string, string, string, string, number, number, number, string, string, number, number])[];
  expect(rows).toHaveLength(252);
  expect(new Set(rows.map(r => r[0] + "-" + r[1])).size).toBe(252);
  expect(new Set(rows.map(r => r[0])).size).toBe(18);
  const bands: [number, number][] = [[0, 0.4], [0.4, 0.5], [0.5, 0.6], [0.6, 0.7], [0.7, 1.01]];
  const n = [0, 0, 0, 0, 0], hit = [0, 0, 0, 0, 0], sumP = [0, 0, 0, 0, 0], varP = [0, 0, 0, 0, 0];
  const all = [0, 0, 0, 0, 0, 0], allHit = [0, 0, 0, 0, 0, 0], allSum = [0, 0, 0, 0, 0, 0];
  const aBands = [0.2, 0.3, 0.4, 0.5, 0.6];
  const act = { H: 0, D: 0, A: 0 }, basis = { model: 0, market: 0 };
  const miss: Record<string, number> = {};
  let hits = 0, totalP = 0;
  for (const r of rows) {
    const p = [r[7], r[8], r[9]];
    expect(Math.abs(p[0] + p[1] + p[2] - 1)).toBeLessThan(0.00002);
    expect(Date.parse(r[6])).toBeLessThan(Date.parse(r[5]));
    expect(r[11]).toBe(r[12] > r[13] ? "H" : r[12] === r[13] ? "D" : "A");
    const top = Math.max(...p), hi = p.indexOf(top), ai = "HDA".indexOf(r[11]);
    expect(p.filter(x => x === top)).toHaveLength(1);
    act[r[11] as "H" | "D" | "A"]++; basis[r[10] as "model" | "market"]++;
    const b = bands.findIndex(([lo, up]) => top >= lo && top < up);
    n[b]++; sumP[b] += top; varP[b] += top * (1 - top);
    if (hi === ai) { hit[b]++; hits++; } else if (b === 3) { const k = "HDA"[hi] + ">" + r[11]; miss[k] = (miss[k] ?? 0) + 1; }
    totalP += top;
    p.forEach((x, i) => { const k = aBands.filter(c => x >= c).length; all[k]++; allSum[k] += x; if (i === ai) allHit[k]++; });
  }
  expect(n).toEqual([31, 96, 68, 45, 12]);
  expect(hit).toEqual([10, 47, 40, 28, 10]);
  expect(n.map((m, i) => ({ m, h: hit[i] }))).toEqual(s.bands.map(b => ({ m: b.matches, h: b.hits })));
  expect(hits).toBe(135);
  expect(totalP).toBeCloseTo(129.82, 1);
  expect(act).toEqual({ H: 110, D: 63, A: 79 });
  expect(basis).toEqual({ model: 162, market: 90 });
  expect(sumP[3] / n[3]).toBeCloseTo(0.6408, 3);
  expect(sumP[3]).toBeCloseTo(28.83, 1);
  expect(Math.sqrt(varP[3])).toBeCloseTo(3.21, 2);
  expect(miss).toEqual({ "H>D": 8, "H>A": 4, "A>H": 2, "A>D": 3 });
  expect(all).toEqual([103, 330, 102, 96, 68, 57]);
  expect(allHit).toEqual([15, 82, 30, 47, 40, 38]);
  expect(allSum[1] / all[1]).toBeCloseTo(0.251, 3);
  expect(allSum[2] / all[2]).toBeCloseTo(0.3429, 3);
  const vf = rows.find(r => r[0] === 61 && r[1] === 3)!;
  expect([vf[3], vf[4], vf[11], vf[12], vf[13]]).toEqual(["비야레알", "엘체", "D", 0, 0]);
  expect(vf[7]).toBeCloseTo(0.6424, 3);
  const nf = rows.find(r => r[0] === 76 && r[1] === 8)!;
  expect([nf[12], nf[13], nf[11]]).toEqual([2, 1, "H"]);
  const html = renderStory(slug, at)!;
  expect(html).toContain("0:0");
  expect(html).toContain("/stories/" + slug + "/snapshot.json");
  expect(PROBABILITY_BANDS_STORY.body).not.toMatch(/배당|베팅|배팅|추천/);
  expect(PROBABILITY_BANDS_STORY.sources.length).toBeGreaterThanOrEqual(2);
});
