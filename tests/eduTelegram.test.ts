import { describe, expect, it, vi } from "vitest";
import { parseEduRss, pollEduTelegram, webStoryNotices } from "../src/lib/eduTelegram";

const edu = "축구 상식·데이터";
const item = (id: string, category = edu, when = "Tue, 08 Dec 2026 08:02:00 +0900", owner = "beauty017") => `<item><title><![CDATA[순위표 & 이야기]]></title><category><![CDATA[${category}]]></category><link><![CDATA[https://blog.naver.com/${owner}/${id}?fromRss=true]]></link><pubDate>${when}</pubDate></item>`;
const now = Date.parse("2026-12-08T08:10:00+09:00");

describe("네이버 교양 알림", () => {
  it("교양과 해당 블로그의 공개 글만 포함하고, 중복을 제거한다", () => {
    const id = "224505714334";
    expect(parseEduRss(item(id)+item(id)+item("224505714335","회차별 분석")+item("224505714336",edu,"bad-date")+item("224505714337",edu,undefined,"wrong-owner"))).toEqual([{id,title:"순위표 & 이야기",at:Date.parse("2026-12-08T08:02:00+09:00"),url:`https://blog.naver.com/beauty017/${id}`}]);
  });
  it("개인 수신처가 없거나 그룹 ID이면 발송하거나 조회하지 않는다", async () => {
    const request = vi.fn();
    const KV = {} as KVNamespace;
    await pollEduTelegram({KV,EDU_TELEGRAM_BOT_TOKEN:"12345678:FAKE-abcdefghijklmnopqrstuvw",EDU_TELEGRAM_CHAT_ID:"-10012345"},now,request);
    expect(request).not.toHaveBeenCalled();
  });
  it("연결 이전 글은 보내지 않고 연결 메시지 및 이후 새 글은 한 번씩 보낸다", async () => {
    let kvState: string | null = null;
    const KV = {get:async()=>kvState?JSON.parse(kvState):null,put:async(_key:string,value:string)=>{kvState=value;}} as unknown as KVNamespace;
    const texts: string[]=[];
    const request = vi.fn(async (input: string | Request | URL, init?: RequestInit) => {
      // 이전 Worker 호환성에서는 error 모드가 실제 네트워크 전에 예외를 낸다.
      if (init?.redirect === "error") throw new TypeError("redirect mode unsupported");
      if (String(input).startsWith("https://api.telegram.org/")) {texts.push(JSON.parse(String(init?.body)).text);return Response.json({ok:true});}
      return new Response(item("224505714334")+item("224505714335",edu,"Tue, 08 Dec 2026 08:12:00 +0900")+item("224505714336","결과와 복기","Tue, 08 Dec 2026 08:13:00 +0900"));
    }) as unknown as typeof fetch;
    const env={KV,EDU_TELEGRAM_BOT_TOKEN:"12345678:FAKE-abcdefghijklmnopqrstuvw",EDU_TELEGRAM_CHAT_ID:"12345678"};
    for (const mins of [0,10,20]) await pollEduTelegram(env,now+mins*60e3,request);
    expect(texts).toHaveLength(2);
    expect(texts[0]).toContain("연결됐습니다");
    expect(texts[1]).toContain("224505714335");
    expect(texts[1]).not.toContain("224505714334");
  });
});

it("웹 스토리는 예약 시각 및 실제 운영 페이지와 사이트맵 확인 후 한 번만 알린다", async () => {
  const at=Date.parse("2026-12-08T07:30:00+09:00"), slug="kleague-final-day-goals-table", url="https://hyeoks.com/stories/"+slug;
  expect(webStoryNotices(at-1,at-60000)).toEqual([]);
  expect(webStoryNotices(at,at-60000)[0]).toMatchObject({id:"web:"+slug,url});
  let state={chat:"12345678",since:at-60000,sent:[] as string[]};
  let visible=false; const texts:string[]=[];
  const KV={get:async()=>state,put:async(_key:string,s:string)=>{state=JSON.parse(s);}} as unknown as KVNamespace;
  const request=vi.fn(async(input:string|URL|Request,init?:RequestInit)=>{
    if(init?.redirect === "error") throw new TypeError("redirect mode unsupported");
    if(String(input).includes("api.telegram.org")){texts.push(JSON.parse(String(init?.body)).text); return Response.json({ok:true});}
    if(String(input)===url) return new Response('<link rel="canonical" href="'+url+'">',{status:visible?200:404});
    if(String(input).includes("sitemap.xml")) return new Response('<loc>'+url+'</loc>');
    return new Response('',{status:503});
  }) as unknown as typeof fetch;
  const env={KV,EDU_TELEGRAM_BOT_TOKEN:"12345678:FAKE-abcdefghijklmnopqrstuvw",EDU_TELEGRAM_CHAT_ID:"12345678"};
  await pollEduTelegram(env,at,request); expect(texts).toHaveLength(0);
  visible=true; await pollEduTelegram(env,at,request); await pollEduTelegram(env,at,request);
  expect(texts).toHaveLength(1); expect(texts[0]).toContain("웹 스토리 발행"); expect(texts[0]).toContain(url);
});

it("리디렉션은 따라가지 않으며 실패 상태만 남기고 성공으로 저장하지 않는다", async () => {
  const put=vi.fn(), KV={get:async()=>null,put} as unknown as KVNamespace;
  const warn=vi.spyOn(console,"warn").mockImplementation(()=>{});
  const request=vi.fn(async(_input:string|Request|URL,init?:RequestInit)=>{
    expect(init?.redirect).toBe("manual");
    return new Response(null,{status:302,headers:{Location:"https://example.test/"}});
  }) as unknown as typeof fetch;
  try {
    await pollEduTelegram({KV,EDU_TELEGRAM_BOT_TOKEN:"12345678:FAKE-abcdefghijklmnopqrstuvw",EDU_TELEGRAM_CHAT_ID:"12345678"},now,request);
    expect(request).toHaveBeenCalledTimes(1); expect(put).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledWith("eduTelegram: Telegram HTTP status",302);
  } finally {warn.mockRestore();}
});
