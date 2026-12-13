// 2026-12-10 자동 검수 완료: 프리미어리그 핸드북 2026/27·공식 기사·BBC/Sky 순위표를 교차 확인. 편집 기사와 고정 스냅샷은 자동 갱신하지 않는다.
export const EPL_TIE_ORDER_SNAPSHOT = {
  "schema": 1,
  "asOf": "2026-12-10T06:10:00+09:00",
  "scope": "2026-27 프리미어리그 14라운드 종료 시점의 20개 팀 순위표와 동률 묶음 계산",
  "table14": {
    "columns": [
      "team",
      "rank",
      "played",
      "won",
      "drawn",
      "lost",
      "goalsFor",
      "goalsAgainst",
      "goalDiff",
      "points"
    ],
    "rows": [
      [
        "Arsenal",
        1,
        14,
        9,
        4,
        1,
        21,
        11,
        10,
        31
      ],
      [
        "Manchester City",
        2,
        14,
        8,
        3,
        3,
        27,
        17,
        10,
        27
      ],
      [
        "Liverpool",
        3,
        14,
        7,
        4,
        3,
        21,
        15,
        6,
        25
      ],
      [
        "Brighton & Hove Albion",
        4,
        14,
        7,
        3,
        4,
        26,
        10,
        16,
        24
      ],
      [
        "Leeds United",
        5,
        14,
        6,
        5,
        3,
        19,
        12,
        7,
        23
      ],
      [
        "Brentford",
        6,
        14,
        5,
        7,
        2,
        26,
        13,
        13,
        22
      ],
      [
        "Chelsea",
        7,
        14,
        7,
        1,
        6,
        27,
        24,
        3,
        22
      ],
      [
        "Bournemouth",
        8,
        14,
        6,
        4,
        4,
        20,
        17,
        3,
        22
      ],
      [
        "Hull City",
        9,
        14,
        5,
        6,
        3,
        19,
        14,
        5,
        21
      ],
      [
        "Tottenham Hotspur",
        10,
        14,
        5,
        5,
        4,
        16,
        13,
        3,
        20
      ],
      [
        "Aston Villa",
        11,
        14,
        4,
        7,
        3,
        21,
        23,
        -2,
        19
      ],
      [
        "Newcastle United",
        12,
        14,
        5,
        4,
        5,
        18,
        20,
        -2,
        19
      ],
      [
        "Everton",
        13,
        14,
        4,
        6,
        4,
        16,
        19,
        -3,
        18
      ],
      [
        "Coventry City",
        14,
        14,
        5,
        0,
        9,
        16,
        27,
        -11,
        15
      ],
      [
        "Nottingham Forest",
        15,
        14,
        3,
        5,
        6,
        13,
        18,
        -5,
        14
      ],
      [
        "Fulham",
        16,
        14,
        2,
        7,
        5,
        15,
        18,
        -3,
        13
      ],
      [
        "Ipswich Town",
        17,
        14,
        3,
        3,
        8,
        18,
        28,
        -10,
        12
      ],
      [
        "Sunderland",
        18,
        14,
        3,
        3,
        8,
        10,
        21,
        -11,
        12
      ],
      [
        "Manchester United",
        19,
        14,
        2,
        5,
        7,
        18,
        30,
        -12,
        11
      ],
      [
        "Crystal Palace",
        20,
        14,
        2,
        2,
        10,
        18,
        35,
        -17,
        8
      ]
    ],
    "sources": [
      "https://www.bbc.co.uk/sport/football/premier-league/table",
      "https://www.skysports.com/premier-league-table"
    ],
    "note": "BBC Sport와 Sky Sports(6 December 18:02 갱신 표시) 표가 20개 팀 모두 같은 값이었다."
  },
  "pointTies": [
    {
      "points": 22,
      "teams": [
        "Brentford",
        "Chelsea",
        "Bournemouth"
      ]
    },
    {
      "points": 19,
      "teams": [
        "Aston Villa",
        "Newcastle United"
      ]
    },
    {
      "points": 12,
      "teams": [
        "Ipswich Town",
        "Sunderland"
      ]
    }
  ],
  "derived": {
    "rankFromRule": "points desc, goalDiff desc, goalsFor desc",
    "reproducesPublishedRanks": true,
    "goalsBeforeGoalDiff": {
      "changedTeams": [
        "Brentford",
        "Chelsea"
      ],
      "ranks": {
        "Chelsea": [
          7,
          6
        ],
        "Brentford": [
          6,
          7
        ]
      }
    },
    "sameGoalDiffDifferentPoints": {
      "goalDiff": 10,
      "teams": [
        [
          "Arsenal",
          31
        ],
        [
          "Manchester City",
          27
        ]
      ]
    }
  },
  "rule": {
    "handbook": "Premier League Handbook 2026/27 (published 21 October 2026)",
    "url": "https://resources.premierleague.pulselive.com/premierleague/document/2026/10/22/24902579-d9e8-44b3-a9e4-777c7b3d7134/TM2040_PL-Handbook-and-Collateral-2026-27_Digital_21.10.pdf",
    "clauses": {
      "C.4": "승점",
      "C.5": "승점 동률이면 득실차",
      "C.6": "승점·득실차 동률이면 그 시즌 리그 경기 총득점",
      "C.7": "세 가지가 모두 같으면 C.17을 조건으로 같은 순위로 본다",
      "C.17.1": "우승·강등·다른 대회 출전권이 정해지지 않을 때 동률 클럽끼리 치른 리그 경기의 승점",
      "C.17.2": "같으면 그 경기들에서 원정 클럽으로 넣은 득점",
      "C.17.3": "두 팀이 계속 같으면 중립 구장 플레이오프(방식은 이사회가 정함)"
    }
  },
  "officialExamples": {
    "sameRecord": {
      "source": "https://www.premierleague.com/en/news/4183163/why-are-arsenal-above-chelsea-in-the-table-despite-having-the-same-records",
      "season": "2024-25",
      "round": 13,
      "teams": [
        "Arsenal",
        "Chelsea"
      ],
      "won": 7,
      "drawn": 4,
      "lost": 2,
      "points": 25,
      "goalsFor": 26,
      "goalsAgainst": 14,
      "goalDiff": 12,
      "display": "알파벳 순서로 아스널이 위"
    },
    "headToHead": {
      "source": "https://www.premierleague.com/en/news/4638196/could-the-premier-league-title-be-won-on-goal-difference",
      "season": "2025-26",
      "matches": [
        [
          "2025-09",
          "Arsenal 1-1 Manchester City"
        ],
        [
          "2026-04-19",
          "Manchester City 2-1 Arsenal"
        ]
      ],
      "points": {
        "Manchester City": 4,
        "Arsenal": 1
      },
      "note": "공식 기사가 가정 상황의 상대 전적 점수 계산을 설명한 사례"
    }
  },
  "limitations": [
    "14라운드 표는 이후 경기로 바뀐다. 이 글은 순위 예측이 아니라 규정 설명이다.",
    "2026-27 프리미어리그 핸드북 기준이며 다른 리그·대회는 순서가 다를 수 있다.",
    "핸드북은 개정될 수 있어 2026-10-21 공개본 기준으로 확인했다."
  ]
} as const;

export const EPL_TIE_ORDER_STORY = {
  "slug": "epl-points-gd-tie-order",
  "title": "EPL 승점·득실차가 같으면 누가 위일까?",
  "summary": "프리미어리그 14라운드 표에서 승점 22점이 세 팀이에요. 가장 많이 넣은 첼시가 6위가 아닌 이유를 승점, 득실차, 득점 순서로 직접 계산해 보고, 시즌이 끝난 뒤에만 쓰는 상대 전적 규정까지 정리했어요.",
  "category": "프리미어리그 · 순위 규정",
  "publishedAt": "2026-12-17T07:30:00+09:00",
  "dataAsOf": "2026-12-10T06:10:00+09:00",
  "scope": "2026-27 프리미어리그 14라운드 종료 시점의 순위표와 2026/27 핸드북 순위 결정 조항(C.4~C.7, C.17)",
  "readingMinutes": 5,
  "kind": "reading",
  featureStat: { value: "3팀", label: "14라운드 승점 22점 동률" },
  "topic": "EPL 순위 규정",
  "sources": [
    "https://resources.premierleague.pulselive.com/premierleague/document/2026/10/22/24902579-d9e8-44b3-a9e4-777c7b3d7134/TM2040_PL-Handbook-and-Collateral-2026-27_Digital_21.10.pdf",
    "https://www.premierleague.com/en/news/4183163/why-are-arsenal-above-chelsea-in-the-table-despite-having-the-same-records",
    "https://www.premierleague.com/en/news/4638196/could-the-premier-league-title-be-won-on-goal-difference",
    "https://www.premierleague.com/en/news/4638902",
    "https://www.bbc.co.uk/sport/football/premier-league/table",
    "https://www.skysports.com/premier-league-table"
  ],
  "body": "<section><h2>승점이 같은 세 팀, 6위는 누구일까?</h2><p>2026-27 프리미어리그 14라운드가 끝난 순위표에서 브렌트퍼드, 첼시, 본머스는 모두 승점 22점이다. 순위는 브렌트퍼드 6위, 첼시 7위, 본머스 8위다. 그런데 세 팀 중 가장 많은 27골을 넣은 팀은 첼시다. 골을 가장 많이 넣고도 6위가 아닌 이유는 순위표가 득점 순이 아니라 정해진 순서로 줄을 세우기 때문이다.</p><p>이 글은 승점이 같을 때 프리미어리그가 어떤 순서로 순위를 가리는지, 지금 표에서 직접 계산해 확인하고, 시즌이 끝난 뒤에만 쓰는 추가 규정까지 정리한다. 앞으로의 순위를 예측하는 글이 아니다.</p></section>\n<section><h2>지금 표에서 찾은 승점 동률 세 묶음</h2><div class=\"site-table-wrap\" role=\"region\" aria-label=\"승점 동률 팀의 득점과 득실차\"><table class=\"site-table\"><caption>2026-27 프리미어리그 14라운드 종료 시점, 승점이 같은 팀들(2026-12-10 확인)</caption><thead><tr><th scope=\"col\">승점</th><th scope=\"col\">팀</th><th scope=\"col\">순위</th><th scope=\"col\">득점</th><th scope=\"col\">실점</th><th scope=\"col\">득실차</th></tr></thead><tbody><tr><th scope=\"row\">승점 22</th><td>브렌트퍼드</td><td>6위</td><td>26</td><td>13</td><td>+13</td></tr><tr><th scope=\"row\">승점 22</th><td>첼시</td><td>7위</td><td>27</td><td>24</td><td>+3</td></tr><tr><th scope=\"row\">승점 22</th><td>본머스</td><td>8위</td><td>20</td><td>17</td><td>+3</td></tr><tr><th scope=\"row\">승점 19</th><td>애스턴 빌라</td><td>11위</td><td>21</td><td>23</td><td>-2</td></tr><tr><th scope=\"row\">승점 19</th><td>뉴캐슬</td><td>12위</td><td>18</td><td>20</td><td>-2</td></tr><tr><th scope=\"row\">승점 12</th><td>입스위치</td><td>17위</td><td>18</td><td>28</td><td>-10</td></tr><tr><th scope=\"row\">승점 12</th><td>선덜랜드</td><td>18위</td><td>10</td><td>21</td><td>-11</td></tr></tbody></table></div><p>브렌트퍼드와 첼시는 득점이 26골과 27골로 첼시가 1골 많다. 하지만 득실차는 +13과 +3으로 10 차이가 나서 브렌트퍼드가 위다. 첼시와 본머스는 득실차가 +3으로 같다. 이때는 득점 27골과 20골을 비교해 첼시가 앞선다. 애스턴 빌라와 뉴캐슬도 득실차가 -2로 같고 득점이 21골과 18골이라 빌라가 앞선다. 입스위치와 선덜랜드는 득실차가 -10과 -11이라 여기서 갈린다.</p><p>득실차가 같다고 순위가 같아지는 것도 아니다. 아스널과 맨체스터 시티는 득실차가 +10으로 같지만 승점이 31점과 27점이라 아스널이 1위, 시티가 2위다. 승점이 항상 먼저다.</p></section>\n<section><h2>핸드북이 정한 순서: 승점, 득실차, 득점</h2><div class=\"site-table-wrap\" role=\"region\" aria-label=\"순위 결정 순서\"><table class=\"site-table\"><caption>프리미어리그 핸드북 2026/27 Section C의 순위 결정 순서</caption><thead><tr><th scope=\"col\">단계</th><th scope=\"col\">비교 항목</th><th scope=\"col\">조문</th><th scope=\"col\">쓰는 때</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>승점이 많은 팀이 위</td><td>C.4</td><td>항상</td></tr><tr><th scope=\"row\">2</th><td>득실차(득점-실점)가 큰 팀이 위</td><td>C.5</td><td>승점이 같을 때</td></tr><tr><th scope=\"row\">3</th><td>그 시즌 리그 경기 총득점이 많은 팀이 위</td><td>C.6</td><td>승점과 득실차가 같을 때</td></tr></tbody></table></div><p>세 번째 기준까지 쓴 뒤에는 앞 기준이 뒤 기준보다 항상 우선한다. 승점이 1점이라도 다르면 득실차는 보지 않고, 득실차가 1이라도 다르면 득점은 보지 않는다. 위 순서는 프리미어리그가 2026년 10월 21일 공개한 2026/27 핸드북 C.4~C.6조를 우리말로 줄여 정리한 것이다.</p></section>\n<section><h2>순서를 바꾸면 순위가 달라질까?</h2><p>20개 팀의 14라운드 기록(승, 무, 패, 득점, 실점)으로 먼저 계산이 맞는지 확인했다. 승 3점과 무 1점을 더한 값은 20개 팀 모두 순위표의 승점과 같았고, 득점에서 실점을 뺀 값도 모두 득실차와 같았다. 승점, 득실차, 득점 순으로 정렬하면 현재 순위표의 1위부터 20위까지 순서가 그대로 재현된다.</p><p>이번에는 승점 다음에 득점을 먼저 보도록 바꿔 정렬했다. 그러면 20개 팀 중 두 팀의 순위만 달라진다. 득점 27골의 첼시가 6위가 되고 26골의 브렌트퍼드가 7위로 내려간다. 나머지 18개 팀은 자리가 그대로다. 같은 기록이라도 비교 순서 하나가 6위와 7위를 바꾼다. 이 계산은 규정을 이해하기 위한 가정이며 실제 순위가 아니다.</p></section>\n<section><h2>모든 기준이 같으면? 시즌 중에는 같은 순위다</h2><p>승점, 득실차, 득점까지 모두 같으면 C.7조에 따라 두 팀은 같은 순위로 본다. 시즌 중에는 상대 전적을 보지 않는다. 프리미어리그 공식 기사는 2024-25시즌 13라운드의 아스널과 첼시를 예로 들었다. 두 팀 모두 7승 4무 2패, 승점 25점, 26득점 14실점(득실차 +12)이었다. 공식 기사는 두 팀이 공동 2위이고, 표에서 아스널이 위에 있었던 것은 시즌 시작 전 20개 팀을 알파벳 순서로 놓는 방식과 같은 표시 순서였다고 설명했다.</p><p>HYEOKS의 리그 표도 승점, 득실차, 득점이 모두 같으면 영문명 순서로 줄을 세운다. 이는 화면에 줄을 세우는 순서일 뿐 더 좋은 기록이라는 뜻이 아니다. 자세한 설명은 <a href=\"/stories/points-and-elo\">승점 순위와 Elo 순위</a> 글에서 볼 수 있다.</p></section>\n<section><h2>시즌이 끝난 뒤에만 쓰는 C.17조</h2><p>시즌이 끝났는데 우승 팀, 강등 팀, 다른 대회 출전권이 승점·득실차·득점이 같은 팀들 때문에 정해지지 않을 때만 C.17조가 적용된다. 이때 순서는 다음과 같다.</p><div class=\"site-table-wrap\" role=\"region\" aria-label=\"C.17조 추가 순서\"><table class=\"site-table\"><caption>C.17조의 추가 순서(시즌 종료 후, 필요할 때만)</caption><thead><tr><th scope=\"col\">단계</th><th scope=\"col\">비교 항목</th><th scope=\"col\">조문</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>동률 팀끼리 치른 리그 경기의 승점</td><td>C.17.1</td></tr><tr><th scope=\"row\">2</th><td>그 경기들에서 원정 팀으로 넣은 득점</td><td>C.17.2</td></tr><tr><th scope=\"row\">3</th><td>두 팀이 계속 같으면 중립 구장 플레이오프</td><td>C.17.3</td></tr></tbody></table></div><p>공식 기사가 2025-26시즌 막판의 가정 상황으로 든 계산이 이해하기 쉽다. 아스널과 맨체스터 시티가 승점·득실차·득점까지 같다면 두 팀의 리그 맞대결 2경기를 본다. 9월 경기는 1-1 무승부여서 두 팀이 1점씩 얻었고, 2026년 4월 19일 경기는 시티가 2-1로 이겨 3점을 얻었다. 합치면 시티 4점, 아스널 1점이라 시티가 앞선다. 프리미어리그 공식 기사에 따르면 중립 구장 플레이오프는 지금까지 열린 적이 없다.</p></section>\n<section><h2>이 글이 말해 주지 않는 것</h2><ul><li>14라운드 표는 12월 12일 이후 경기로 바뀐다. 위 순위와 계산은 규정을 설명하는 예이며 앞으로의 순위나 경기 결과를 예측하지 않는다.</li><li>2026-27 프리미어리그 핸드북 기준이다. 다른 리그와 컵대회, 유럽 대회는 비교 순서가 다를 수 있다.</li><li>핸드북은 개정될 수 있다. 2026년 10월 21일 공개본으로 확인했다.</li><li>일부 해설 기사는 득실차와 득점을 C.17조의 목록에 함께 적는다. 이 글은 조문 순서를 기준으로 C.4~C.7조의 시즌 중 순서와 C.17조의 시즌 종료 후 순서를 나누어 썼다.</li><li>이 계산은 승점 동률을 읽는 방법일 뿐 특정 결과에 돈을 걸라는 뜻이 아니다.</li></ul></section>\n<section id=\"story-sources\"><h2>직접 확인해 보려면</h2><p><a href=\"/stories/epl-points-gd-tie-order/snapshot.json\">고정 원자료 JSON</a>에 20개 팀 14라운드 기록, 동률 묶음, 순서를 바꾼 재계산 결과, 조문 요약과 공식 사례가 들어 있다. 순위표는 BBC Sport와 Sky Sports가 같은 값이었고, 규칙은 프리미어리그 핸드북 2026/27과 프리미어리그 공식 기사로 확인했다. 확인 기준은 2026년 12월 10일 오전이다.</p></section>"
} as const;
