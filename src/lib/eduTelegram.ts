// 공개 RSS에서 네이버 교양만 읽는다. 회차 알림 및 관리자 API와 분리한다.
import type { Env } from "../types";
import { STORIES, storyIsPublished } from "./stories";
const WEB = "https://hyeoks.com";
const RSS = "https://rss.blog.naver.com/beauty017.xml";
const KEY = "edu-telegram:v1:state";
type State = { chat: string; since: number; sent: string[] };
export type Notice = { id: string; title: string; url: string; at: number };
function tag(xml: string, name: string): string {
  const raw = new RegExp(`<${name}>([\\s\\S]*?)</${name}>`, "i").exec(xml)?.[1]?.trim() ?? "";
  return (/^<!\[CDATA\[([\s\S]*)\]\]>$/.exec(raw)?.[1] ?? raw.replace(/&amp;/g, "&")).trim();
}
export function parseEduRss(xml: string): Notice[] {
  const rows = new Map<string, Notice>();
  for (const [,item] of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)) {
    if (tag(item,"category") !== "축구 상식·데이터") continue;
    const id = /^https:\/\/blog\.naver\.com\/beauty017\/(\d{10,16})(?:[?#].*)?$/.exec(tag(item,"link"))?.[1];
    const title = tag(item,"title").replace(/\s+/g," ").slice(0,240);
    const at = Date.parse(tag(item,"pubDate"));
    if (id && title && Number.isFinite(at)) rows.set(id,{id,title,at,url:`https://blog.naver.com/beauty017/${id}`});
  }
  return [...rows.values()].sort((a,b)=>a.at-b.at);
}
export function webStoryNotices(now: number, since: number): Notice[] {
  return STORIES.flatMap(story=>{
    const at = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(story.publishedAt) ? story.publishedAt+"T00:00:00+09:00" : story.publishedAt);
    return /^[a-z0-9-]+$/.test(story.slug) && at>since && storyIsPublished(story,now) ? [{id:"web:"+story.slug,title:story.title,url:WEB+"/stories/"+story.slug,at}] : [];
  });
}
export async function pollEduTelegram(env: Pick<Env, "KV" | "EDU_TELEGRAM_BOT_TOKEN" | "EDU_TELEGRAM_CHAT_ID">, now = Date.now(), request = fetch): Promise<void> {
  const token = env.EDU_TELEGRAM_BOT_TOKEN?.trim() ?? "";
  const chat = env.EDU_TELEGRAM_CHAT_ID?.trim() ?? "";
  if (!/^\d{5,}:[A-Za-z0-9_-]{20,}$/.test(token) || !/^[1-9]\d{4,15}$/.test(chat)) return;
  let phase = "kv-read";
  const send = async (text: string) => {
    phase = "telegram-request";
    // compat date 2025-07-01에서는 redirect:error가 요청 전에 예외를 낸다. manual도 리디렉션을 따르지 않는다.
    const res = await request(`https://api.telegram.org/bot${token}/sendMessage`, { method:"POST", redirect:"manual", signal:AbortSignal.timeout(5000), headers:{"content-type":"application/json"}, body:JSON.stringify({chat_id:chat,text,link_preview_options:{is_disabled:true}}) });
    if (!res.ok) { console.warn("eduTelegram: Telegram HTTP status", res.status); return false; }
    phase = "telegram-response";
    const accepted = (await res.json<{ok?: boolean}>()).ok === true;
    if (!accepted) console.warn("eduTelegram: Telegram response not accepted");
    return accepted;
  };
  try {
    const state = await env.KV.get<State>(KEY,"json");
    if (!state || state.chat !== chat) {
      if (await send("HYEOKS 교양 글 알림이 연결됐습니다. 새 네이버 교양 글이 공개되면 여기에 알려드릴게요.")) {
        console.log("eduTelegram: Telegram accepted connection test");
        phase = "kv-write";
        await env.KV.put(KEY,JSON.stringify({chat,since:now,sent:[]}));
        console.log("eduTelegram: test sent");
      } else console.warn("eduTelegram: test not delivered");
      return;
    }
    const naver = async (): Promise<Notice[]> => {
      try { const feed = await request(RSS,{redirect:"follow",signal:AbortSignal.timeout(5000)}); return feed.ok ? parseEduRss(await feed.text()) : []; }
      catch { return []; }
    };
    const todo = [...webStoryNotices(now,state.since), ...await naver()].filter(p=>p.at>state.since && p.at<=now && p.at>=now-7*86400_000 && !state.sent.includes(p.id)).sort((a,b)=>a.at-b.at);
    let post: Notice | undefined;
    for (const candidate of todo) {
      if (candidate.id.startsWith("web:")) {
        try {
          const opt = { redirect:"manual", signal:AbortSignal.timeout(5000) } as const;
          const [article,sitemap] = await Promise.all([request(candidate.url,opt),request(WEB+"/sitemap.xml",opt)]);
          if (!article.ok || /noindex/i.test(article.headers.get("x-robots-tag") ?? "") || !sitemap.ok || !(await article.text()).includes('rel="canonical" href="'+candidate.url+'"') || !(await sitemap.text()).includes("<loc>"+candidate.url+"</loc>")) continue;
        } catch { continue; }
      }
      post=candidate; break;
    }
    if (!post) return;
    const kst = new Date(post.at+9*3600_000).toISOString().slice(0,16).replace("T"," ");
    if (await send(`HYEOKS ${post.id.startsWith("web:") ? "웹 스토리" : "네이버 교양"} 발행\n${post.title}\n${kst} KST\n${post.url}`)) {
      phase = "kv-write";
      await env.KV.put(KEY,JSON.stringify({...state,sent:[...state.sent,post.id].slice(-100)}));
      console.log("eduTelegram: new post sent");
    }
  } catch {
    // 예외 문자열에 토큰이 포함될 수 있으므로 출력하지 않는다.
    console.warn("eduTelegram: step failed", phase);
  }
}
