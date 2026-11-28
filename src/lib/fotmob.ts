// FotMob __NEXT_DATA__ 스크래핑 (crawl_and_update.py의 pageProps 이중 방어 파싱 이식)
// 팀명은 저장 전에 정식 키로 바꾼다(teamAlias.ts). FotMob 원문은 "Atlético Madrid"처럼 악센트가 붙어
// 과거 백필 표기("Atletico Madrid")와 다른 팀으로 저장되기 때문이다.
import { isEligibleResultDate, parseResultDate, parseResultScore, resultUtcCutoff } from "./resultEligibility";
import { canonicalTeamName } from "./teamAlias";
export const LEAGUE_IDS: Record<string, string> = {
  "K리그1": "9080",
  "K리그2": "9116",
  "J1리그": "223",
  "MLS": "130",
  // 2026-08-22 46회차(EPL 7 + 세리에A 7)로 처음 등장해 편입. FotMob 표준 리그ID.
  "EPL": "47",
  "세리에A": "55",
  // 2026-08-22 선제 편입 - 아직 토토 회차엔 안 나왔지만 1~41회차 과거 데이터에 각각 20팀/18팀이
  // 등장한 적이 있어 언제든 편성될 수 있고, 이 두 리그를 다루던 유일한 경로(엔진 레포
  // predict_engine.py)를 은퇴시키려면 앱이 먼저 커버해야 한다.
  "라리가": "87",
  "분데스리가": "54",
};

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
  "Accept-Language": "ko-KR,ko;q=0.9,en-US;q=0.8",
  Referer: "https://www.fotmob.com/",
};

export interface FotmobFinishedMatch {
  id: number | null; // 경기별 상세데이터(코너킥 등) 조회용 - 못 찾으면 null
  date: string; // yyyy-mm-dd
  home: string;
  away: string;
  hg: number;
  ag: number;
}

// Workers의 fetch는 기본 타임아웃이 없다. refreshHistory는 이 함수를 리그 8개 + 경기별
// 코너킥까지 수십 번 호출하는데, 하나라도 응답이 안 오면 크론 전체가 무한정 매달린다
// (2026-08-24 admin/sync가 반환되지 않은 사례). 한 건을 포기하고 나머지를 진행하는 편이 낫다.
const FETCH_TIMEOUT_MS = 15000;

async function fetchNextData(url: string): Promise<any | null> {
  let res: Response;
  try {
    res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  } catch (e) {
    console.error(`fotmob fetch 실패(스킵): ${url} - ${(e as Error).message}`);
    return null;
  }
  if (!res.ok) return null;
  const text = await res.text();
  // 2026-11-25부터 FotMob이 <script id="__NEXT_DATA__" type="application/json" crossorigin="anonymous">
  // 처럼 속성을 덧붙여, 태그 문자열을 정확히 찾던 기존 방식이 늘 -1을 돌려줬다.
  // 그날부터 이 크론(경기 결과·예정 수집)과 시트 Export가 동시에 빈 결과를 받았다. 속성은 정규식으로 흡수한다.
  const startTag = /<script id="__NEXT_DATA__"[^>]*>/.exec(text);
  if (!startTag) return null;
  const start = startTag.index + startTag[0].length;
  const end = text.indexOf("</script>", start);
  if (end === -1) return null;
  const jsonStr = text.slice(start, end).trim();
  return JSON.parse(jsonStr);
}

// 2026-07-28에 발견된 구조 변경: fixtures/table이 fallback 캐시가 아니라 pageProps
// 최상위에 직접 내려오는 경우가 있어, 최상위에 실데이터가 있으면 그걸 우선 사용한다.
function extractPageProps(fullJson: any): any | null {
  const pageProps = fullJson?.props?.pageProps;
  if (!pageProps) return null;

  const topFixtures = pageProps.fixtures;
  const topAllMatches = Array.isArray(topFixtures?.allMatches) ? topFixtures.allMatches : [];
  if (topAllMatches.length > 0 || pageProps.table) {
    return pageProps;
  }

  const fallback = pageProps.fallback ?? {};
  for (const value of Object.values<any>(fallback)) {
    if (value && typeof value === "object") {
      const content = value.content;
      if (
        content &&
        typeof content === "object" &&
        ("fixtures" in content || "table" in content || "matches" in content)
      ) {
        return value;
      }
      if ("fixtures" in value || "table" in value || "matches" in value) {
        return value;
      }
    }
  }
  if ("data" in pageProps) return pageProps.data;
  return pageProps;
}

function extractMatchDateValue(match: any): unknown {
  const status = match?.status;
  if (status?.utcTime) return status.utcTime;
  for (const field of ["date", "time", "timeStr"]) {
    const val = match?.[field];
    if (typeof val === "string") return val;
  }
  return null;
}

function extractMatchDate(match: any): string | null {
  return parseResultDate(extractMatchDateValue(match))?.day ?? null;
}

function extractFixtureList(data: any): any[] {
  const cNode = data?.content ?? data;
  const searchNodes = cNode && typeof cNode === "object" ? [cNode, data] : [data];
  for (const node of searchNodes) {
    if (!node || typeof node !== "object") continue;
    const fix = node.fixtures;
    if (fix && typeof fix === "object" && !Array.isArray(fix)) {
      const am = fix.allMatches ?? fix.fixtures ?? [];
      if (Array.isArray(am) && am.length > 0) return am;
    } else if (Array.isArray(fix) && fix.length > 0) {
      return fix;
    }
    const mat = node.matches;
    if (mat && typeof mat === "object" && !Array.isArray(mat)) {
      const am = mat.allMatches ?? mat.matches ?? [];
      if (Array.isArray(am) && am.length > 0) return am;
    } else if (Array.isArray(mat) && mat.length > 0) {
      return mat;
    }
  }
  return [];
}

export async function fetchFinishedMatches(leagueId: string, now = Date.now()): Promise<FotmobFinishedMatch[]> {
  resultUtcCutoff(now);
  const url = `https://www.fotmob.com/ko/leagues/${leagueId}/overview/`;
  const fullJson = await fetchNextData(url);
  if (!fullJson) return [];
  const data = extractPageProps(fullJson);
  if (!data) return [];

  const fixtures = extractFixtureList(data);
  const results: FotmobFinishedMatch[] = [];
  for (const match of fixtures) {
    if (!match || typeof match !== "object") continue;
    const home = match.home?.name;
    const away = match.away?.name;
    if (!home || !away) continue;

    const status = match.status ?? {};
    if (status.finished !== true) continue;
    if (!isEligibleResultDate(extractMatchDateValue(match), now)) continue;
    const scoreStr: string = typeof status.scoreStr === "string" ? status.scoreStr : "";
    const parts = scoreStr.split("-");
    if (parts.length !== 2) continue;
    const hg = parseResultScore(parts[0]);
    const ag = parseResultScore(parts[1]);
    if (hg == null || ag == null) continue;

    const date = extractMatchDate(match);
    if (!date) continue;

    const id = typeof match.id === "number" ? match.id : Number(match.id) || null;
    results.push({ id, date, home: canonicalTeamName(home), away: canonicalTeamName(away), hg, ag });
  }
  return results;
}

// 미종료(예정) 경기 목록 - 라운드 감지 크론에서 사용
export interface FotmobUpcomingMatch {
  date: string;
  home: string;
  away: string;
  utcKickoff: string | null;
}

export async function fetchUpcomingMatches(leagueId: string): Promise<FotmobUpcomingMatch[]> {
  const url = `https://www.fotmob.com/ko/leagues/${leagueId}/overview/`;
  const fullJson = await fetchNextData(url);
  if (!fullJson) return [];
  const data = extractPageProps(fullJson);
  if (!data) return [];

  const fixtures = extractFixtureList(data);
  const results: FotmobUpcomingMatch[] = [];
  for (const match of fixtures) {
    if (!match || typeof match !== "object") continue;
    const home = match.home?.name;
    const away = match.away?.name;
    if (!home || !away) continue;

    const status = match.status ?? {};
    if (status.finished) continue;

    const date = extractMatchDate(match);
    if (!date) continue;

    results.push({ date, home: canonicalTeamName(home), away: canonicalTeamName(away), utcKickoff: status.utcTime ?? null });
  }
  return results.sort((a, b) => a.date.localeCompare(b.date));
}

// 팀 시즌 누적 xG(공격/실점) - K리그2는 FotMob이 아예 xG를 안 채워서 빈 Map이 반환된다
// (실측 확인됨: stats.teams 헤더 목록에 "Expected goals"/"xG conceded" 항목 자체가 없음).
export interface TeamXG {
  xgFor: number;
  xgAgainst: number;
  matchesPlayed: number;
}

interface FotmobStatListEntry {
  ParticipantName?: string;
  TeamId?: number;
  StatValue?: number;
  MatchesPlayed?: number;
}

async function fetchStatList(url: string): Promise<FotmobStatListEntry[]> {
  let res: Response;
  try {
    res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  } catch (e) {
    console.error(`fotmob stat fetch 실패(스킵): ${url} - ${(e as Error).message}`);
    return [];
  }
  if (!res.ok) return [];
  const data: any = await res.json();
  return data?.TopLists?.[0]?.StatList ?? [];
}

export async function fetchTeamXG(leagueId: string): Promise<Map<string, TeamXG>> {
  const url = `https://www.fotmob.com/ko/leagues/${leagueId}/overview/`;
  const fullJson = await fetchNextData(url);
  if (!fullJson) return new Map();
  const data = extractPageProps(fullJson);
  const teamStats: any[] = data?.stats?.teams ?? [];

  const xgForUrl = teamStats.find((g) => g?.header === "Expected goals")?.fetchAllUrl;
  const xgAgainstUrl = teamStats.find((g) => g?.header === "xG conceded")?.fetchAllUrl;
  if (!xgForUrl || !xgAgainstUrl) return new Map();

  const [forList, againstList] = await Promise.all([fetchStatList(xgForUrl), fetchStatList(xgAgainstUrl)]);

  const result = new Map<string, TeamXG>();
  for (const e of forList) {
    if (!e.ParticipantName || e.StatValue == null) continue;
    result.set(e.ParticipantName, { xgFor: e.StatValue, xgAgainst: 0, matchesPlayed: e.MatchesPlayed ?? 0 });
  }
  for (const e of againstList) {
    if (!e.ParticipantName || e.StatValue == null) continue;
    const existing = result.get(e.ParticipantName);
    if (existing) existing.xgAgainst = e.StatValue;
  }
  return result;
}

// 경기별 코너킥 - K리그2 한정 실증 검증된 피처(2026-08-04 백테스트: train/test 4개 분할 전부에서
// 정확도+Brier 개선). 다른 리그는 검증 결과 무효/역효과라 이 함수를 호출하지 않는다.
export async function fetchMatchCorners(matchId: number): Promise<{ home: number; away: number } | null> {
  const fullJson = await fetchNextData(`https://www.fotmob.com/match/${matchId}`);
  if (!fullJson) return null;
  try {
    const top = fullJson.props.pageProps.content.stats.Periods.All.stats[0].stats;
    for (const s of top) {
      if (s.key === "corners" && Array.isArray(s.stats) && s.stats.length === 2) {
        return { home: Number(s.stats[0]), away: Number(s.stats[1]) };
      }
    }
  } catch {
    // 통계 데이터가 없는 경기(구조 변경 등) - 조용히 스킵
  }
  return null;
}

// 경기 페이지(fixtures.ts)용: 리그 일정 전체를 FotMob 경기 번호·킥오프·상태와 함께 읽는다.
// fetchUpcomingMatches는 경기 번호를 주지 않고, fetchFinishedMatches는 끝난 경기만 준다.
// 경기 페이지는 같은 경기를 예정→종료까지 한 번호로 추적해야 해서 둘을 합친 모양이 필요하다.
export interface FotmobFixture {
  id: number | null;
  date: string; // yyyy-mm-dd (UTC 기준, FotMob 원문)
  utcKickoff: string | null;
  home: string;
  away: string;
  finished: boolean;
  cancelled: boolean;
  hg: number | null;
  ag: number | null;
}

export async function fetchLeagueFixtures(leagueId: string, now = Date.now()): Promise<FotmobFixture[]> {
  resultUtcCutoff(now);
  const url = `https://www.fotmob.com/ko/leagues/${leagueId}/overview/`;
  const fullJson = await fetchNextData(url);
  if (!fullJson) return [];
  const data = extractPageProps(fullJson);
  if (!data) return [];

  const out: FotmobFixture[] = [];
  for (const match of extractFixtureList(data)) {
    if (!match || typeof match !== "object") continue;
    const home = match.home?.name;
    const away = match.away?.name;
    if (!home || !away) continue;
    const date = extractMatchDate(match);
    if (!date) continue;
    const status = match.status ?? {};
    let hg: number | null = null;
    let ag: number | null = null;
    if (status.finished) {
      if (!isEligibleResultDate(extractMatchDateValue(match), now)) continue;
      const parts = String(status.scoreStr ?? "").split("-");
      if (parts.length === 2) {
        const h = parseResultScore(parts[0]);
        const a = parseResultScore(parts[1]);
        if (h != null && a != null) {
          hg = h;
          ag = a;
        }
      }
    }
    if (status.finished && (hg == null || ag == null)) continue;
    const id = typeof match.id === "number" ? match.id : Number(match.id) || null;
    out.push({
      id,
      date,
      utcKickoff: status.utcTime ?? null,
      home: canonicalTeamName(home),
      away: canonicalTeamName(away),
      finished: !!status.finished,
      cancelled: !!status.cancelled,
      hg,
      ag,
    });
  }
  return out;
}
