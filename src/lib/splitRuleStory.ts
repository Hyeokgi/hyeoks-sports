// 2026-12-08 자동 검수 완료: 공식 대회요강·최종순위·33R 보도 교차 확인. 편집 기사와 고정 스냅샷은 자동 갱신하지 않는다.
export const SPLIT_RULE_SNAPSHOT = {
  "schema": 1,
  "asOf": "2026-12-08T06:30:00+09:00",
  "scope": "2026 K리그1 33라운드 종료 시점의 인천·제주와 38라운드 최종 순위",
  "rule": {
    "source": "https://www.kleague.com/about/competition.do",
    "articles": [
      "제7조 2항",
      "제30조 1항",
      "제30조 2항 1~3호"
    ],
    "tiebreak": [
      "승점",
      "다득점",
      "득실차",
      "다승",
      "승자승",
      "벌점",
      "추첨"
    ],
    "note": "그룹A는 우승~6위, 그룹B는 7~12위로 결정하며 그룹B 팀의 승점이 그룹A 팀보다 높아도 최종 순위는 7~12위 안에서 정한다(제30조 2항 3호)."
  },
  "round33": {
    "columns": [
      "team",
      "points",
      "goalsFor",
      "group"
    ],
    "rows": [
      [
        "인천",
        46,
        43,
        "A"
      ],
      [
        "제주",
        46,
        39,
        "B"
      ]
    ],
    "sources": [
      "https://www.chosun.com/sports/football/2026/10/26/GQ2TENZTGM3GENDFGBRDOZRTGE",
      "https://www.hankooki.com/news/articleView.html?idxno=346687"
    ],
    "note": "다득점은 스포츠한국·조선일보·인천인 등 다수 보도가 43-39로 적었고 뉴시스는 45-40으로 적었다. 어느 값이어도 인천이 앞선다."
  },
  "final": {
    "columns": [
      "rank",
      "group",
      "team",
      "points",
      "wins",
      "draws",
      "losses",
      "goalsFor",
      "goalsAgainst",
      "goalDiff"
    ],
    "rows": [
      [
        1,
        "A",
        "서울",
        74,
        22,
        8,
        8,
        68,
        34,
        34
      ],
      [
        2,
        "A",
        "대전",
        59,
        16,
        11,
        11,
        62,
        47,
        15
      ],
      [
        3,
        "A",
        "울산",
        57,
        17,
        6,
        15,
        59,
        56,
        3
      ],
      [
        4,
        "A",
        "강원",
        55,
        13,
        16,
        9,
        50,
        39,
        11
      ],
      [
        5,
        "A",
        "전북",
        55,
        14,
        13,
        11,
        49,
        39,
        10
      ],
      [
        6,
        "A",
        "인천",
        52,
        14,
        10,
        14,
        48,
        44,
        4
      ],
      [
        7,
        "B",
        "제주",
        54,
        14,
        12,
        12,
        45,
        40,
        5
      ],
      [
        8,
        "B",
        "안양",
        53,
        13,
        14,
        11,
        45,
        51,
        -6
      ],
      [
        9,
        "B",
        "포항",
        45,
        11,
        12,
        15,
        37,
        51,
        -14
      ],
      [
        10,
        "B",
        "김천",
        44,
        8,
        20,
        10,
        41,
        45,
        -4
      ],
      [
        11,
        "B",
        "부천",
        33,
        7,
        12,
        19,
        38,
        60,
        -22
      ],
      [
        12,
        "B",
        "광주",
        29,
        5,
        14,
        19,
        40,
        76,
        -36
      ]
    ],
    "sources": [
      "https://www.yna.co.kr/view/AKR20261205041151007",
      "https://sports.daum.net/record/kl"
    ]
  },
  "derived": {
    "minPointsGroupA": 52,
    "groupBAboveMinA": [
      "제주54",
      "안양53"
    ],
    "singleTableRankChanges": [
      "인천 6→8",
      "제주 7→6",
      "안양 8→7"
    ],
    "jejuMaxIfWonAll5": 61,
    "gain5": {
      "제주": 8,
      "인천": 6
    }
  }
} as const;

export const SPLIT_RULE_STORY = {
  slug: "kleague-split-points-boundary",
  title: "제주는 승점 54로 7위, 인천은 52로 6위인 이유",
  summary: "33라운드까지 승점 46으로 같았던 인천과 제주는 파이널 5경기 뒤 제주가 2점 앞섰지만 순위는 인천이 위였습니다. 그룹 경계 규정을 숫자로 다시 계산했습니다.",
  category: "K리그1 · 제도 읽기",
  publishedAt: "2026-12-11T07:30:00+09:00",
  dataAsOf: "2026-12-08T06:30:00+09:00",
  scope: "2026 K리그1 33라운드 종료 시점 인천·제주와 38라운드 12개 팀 최종 성적",
  readingMinutes: 4,
  kind: "reading",
  featureStat: { value: "4골", label: "인천 · 제주 33라운드 다득점 차이" },
  topic: "K리그 파이널 규정",
  sources: [
  "https://www.kleague.com/about/competition.do",
  "https://www.yna.co.kr/view/AKR20261205041151007",
  "https://sports.daum.net/record/kl",
  "https://www.chosun.com/sports/football/2026/10/26/GQ2TENZTGM3GENDFGBRDOZRTGE",
  "https://www.hankooki.com/news/articleView.html?idxno=346687",
  "https://www.kyeongin.com/article/1776057"
],
  body: "<section><h2>승점이 같았는데, 왜 한 팀만 파이널A였을까?</h2><p>2026년 10월 24일 정규 라운드 마지막 33라운드가 끝났을 때 인천과 제주는 모두 승점 46이었다. 둘을 가른 것은 다득점이었다. K리그1 대회요강 제30조 1항은 정규 라운드 순위를 승점, 다득점, 득실차, 다승, 승자승 순으로 정한다.</p><div class=\"site-table-wrap\" role=\"region\" aria-label=\"33라운드 종료 시점 인천과 제주\"><table class=\"site-table\"><caption>33라운드 종료 시점(2026-10-24)</caption><thead><tr><th scope=\"col\">팀</th><th scope=\"col\">승점</th><th scope=\"col\">다득점</th><th scope=\"col\">배정</th></tr></thead><tbody><tr><th scope=\"row\">인천</th><td>46</td><td>43</td><td>파이널A 6위</td></tr><tr><th scope=\"row\">제주</th><td>46</td><td>39</td><td>파이널B 7위</td></tr></tbody></table></div><p>다득점 4골 차이로 두 팀은 서로 다른 그룹에서 5경기를 더 치렀다.</p></section>\n<section><h2>5경기 뒤에는 제주가 2점 많았다</h2><div class=\"site-table-wrap\" role=\"region\" aria-label=\"파이널 5경기 승점 변화\"><table class=\"site-table\"><caption>같은 46점에서 시작한 두 팀</caption><thead><tr><th scope=\"col\">팀</th><th scope=\"col\">33R</th><th scope=\"col\">5경기 승점</th><th scope=\"col\">38R</th><th scope=\"col\">최종 순위</th></tr></thead><tbody><tr><th scope=\"row\">제주</th><td>46</td><td>+8</td><td>54</td><td>7위</td></tr><tr><th scope=\"row\">인천</th><td>46</td><td>+6</td><td>52</td><td>6위</td></tr></tbody></table></div><p>5경기 승점은 최종 승점에서 33라운드 승점 46을 뺀 값이다. 인천은 파이널A 5경기에서 2승 3패로 6점을 더했다. 제주는 8점을 더해 54점으로 끝났다. 승점은 제주가 2점 많았지만 순위는 인천이 한 계단 위였다.</p></section>\n<section><h2>규정 한 줄: 순위는 그룹 안에서만 움직인다</h2><p>대회요강 제7조 2항은 33라운드 성적으로 1~6위를 그룹A, 7~12위를 그룹B로 나누고 각 그룹이 5라운드를 치른다고 정한다. 제30조 2항 3호는 그룹B 팀의 승점이 그룹A 팀보다 높더라도 최종 순위는 7~12위 안에서 결정된다고 적는다.</p><p>이 규정을 숫자에 대입하면 제주의 최고 순위는 7위, 인천의 최저 순위는 6위다. 제주가 남은 5경기를 모두 이겼다면 46점에서 61점이 되어 실제 2위 대전(59점)보다 높았겠지만, 그래도 7위였다는 계산이다. 이는 규정을 적용한 계산이며 실제 있었던 일이 아니다.</p></section>\n<section><h2>하나의 표로 줄 세우면 세 팀이 달라진다</h2><p>38라운드 최종 승점을 그룹 구분 없이 승점, 다득점, 득실차, 다승 순으로 다시 세워 보았다. 파이널A 최저 승점은 인천의 52점이고, 파이널B에서 이보다 높은 팀은 제주(54점)와 안양(53점) 두 팀이다.</p><div class=\"site-table-wrap\" role=\"region\" aria-label=\"그룹 구분 유무에 따른 순위 비교\"><table class=\"site-table\"><caption>실제 순위와 하나의 표로 계산한 순위</caption><thead><tr><th scope=\"col\">팀</th><th scope=\"col\">승점</th><th scope=\"col\">실제</th><th scope=\"col\">하나의 표</th></tr></thead><tbody><tr><th scope=\"row\">제주</th><td>54</td><td>7위</td><td>6위</td></tr><tr><th scope=\"row\">안양</th><td>53</td><td>8위</td><td>7위</td></tr><tr><th scope=\"row\">인천</th><td>52</td><td>6위</td><td>8위</td></tr></tbody></table></div><p>나머지 9개 팀의 순위는 두 방식에서 같다. 이 비교는 규정이 어느 쪽이 옳다는 평가가 아니라, 그룹 경계가 12개 순위표 중 세 자리를 정한다는 계산이다.</p></section>\n<section><h2>이 계산이 말해 주는 것과 말해 주지 않는 것</h2><ul><li>2026시즌 한 시즌, 한 쌍의 팀만 본 사례다. 다른 시즌에도 같은 일이 일어난다는 뜻이 아니다.</li><li>두 그룹의 상대와 경기 환경이 달랐으므로 승점 8점과 6점을 팀 전력의 우열로 읽을 수 없다.</li><li>33라운드 다득점은 다수 보도가 43골 대 39골로 적었고 뉴시스만 45골 대 40골로 적었다. 어느 값이어도 인천이 앞선다.</li><li>33라운드의 다득점 4골 차이가 파이널 5경기의 승점과 직접 연결된다고 말할 근거는 없다.</li><li>하나의 표 계산은 가정이다. 실제 대회는 그룹을 나눈 상태로 진행되었다.</li></ul></section>\n<section id=\"story-sources\"><h2>직접 계산해 보려면</h2><p><a href=\"/stories/kleague-split-points-boundary/snapshot.json\">고정 원자료 JSON</a>에 33라운드 종료 시점의 인천·제주 승점과 다득점, 38라운드 12개 팀 최종 성적, 하나의 표로 다시 센 순위가 들어 있다. 12개 팀 최종 성적은 연합뉴스 최종순위와 Daum 스포츠 순위표에서 같은 값을 확인했고, 33라운드 인천·제주 기록은 스포츠한국·조선일보 보도, 규정은 K리그 공식 대회요강에서 확인했다. 확인 기준일은 2026년 12월 8일이다.</p></section>"
} as const;
