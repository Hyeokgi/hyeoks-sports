// 2026-12-09 자동 검수 완료: 공식 일정 발표와 BBC·Sky 순위표·경기 보고서를 교차 확인. 편집 기사와 고정 스냅샷은 자동 갱신하지 않는다.
export const HULL_SPURS_SNAPSHOT = {
  "schema": 1,
  "asOf": "2026-12-09T06:30:00+09:00",
  "scope": "2026-27 프리미어리그 14라운드 종료 시점의 헐 시티·토트넘 기록과 두 팀의 최근 5경기",
  "fixture": {
    "match": "Hull City v Tottenham Hotspur",
    "venue": "MKM Stadium",
    "kickoffUk": "2026-12-14T20:00:00+00:00",
    "kickoffKst": "2026-12-15T05:00:00+09:00",
    "source": "https://www.premierleague.com/en/news/4743152/fixture-amendments-for-premier-league-matches-in-december"
  },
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
      ]
    ],
    "sources": [
      "https://www.skysports.com/premier-league-table",
      "https://www.bbc.co.uk/sport/football/premier-league/table"
    ]
  },
  "last5": {
    "columns": [
      "date",
      "opponent",
      "venue",
      "goalsFor",
      "goalsAgainst"
    ],
    "hull": [
      [
        "2026-11-07",
        "Arsenal",
        "A",
        0,
        1
      ],
      [
        "2026-11-22",
        "Brighton",
        "H",
        2,
        0
      ],
      [
        "2026-11-29",
        "Crystal Palace",
        "A",
        3,
        2
      ],
      [
        "2026-12-02",
        "Nottingham Forest",
        "H",
        1,
        1
      ],
      [
        "2026-12-05",
        "Bournemouth",
        "A",
        2,
        0
      ]
    ],
    "spurs": [
      [
        "2026-11-07",
        "Leeds United",
        "A",
        0,
        1
      ],
      [
        "2026-11-21",
        "Ipswich Town",
        "H",
        2,
        0
      ],
      [
        "2026-11-29",
        "Sunderland",
        "A",
        2,
        0
      ],
      [
        "2026-12-03",
        "Fulham",
        "H",
        1,
        1
      ],
      [
        "2026-12-06",
        "Arsenal",
        "H",
        1,
        1
      ]
    ],
    "sources": [
      "https://www.bbc.co.uk/sport/football/teams/hull-city/scores-fixtures/2026-12?filter=results",
      "https://www.bbc.co.uk/sport/football/teams/tottenham-hotspur/scores-fixtures/2026-12?filter=results",
      "https://www.skysports.com/football/bournemouth-vs-hull-city/report/559575",
      "https://www.arsenal.com/news/report-tottenham-hotspur-1-1-arsenal-aYTyA5v2zsb0"
    ]
  },
  "derived": {
    "last5": {
      "hull": {
        "w": 3,
        "d": 1,
        "l": 1,
        "points": 10,
        "gf": 8,
        "ga": 4,
        "scoredIn": 4,
        "cleanSheets": 2,
        "awayPoints": 6,
        "homePoints": 4
      },
      "spurs": {
        "w": 2,
        "d": 2,
        "l": 1,
        "points": 8,
        "gf": 6,
        "ga": 3,
        "scoredIn": 4,
        "cleanSheets": 2,
        "awayPoints": 3,
        "homePoints": 5
      }
    },
    "first9Points": {
      "hull": 11,
      "spurs": 12
    },
    "after1107Points": {
      "hull": 10,
      "spurs": 8
    },
    "perGame": {
      "hullSeason": 1.5,
      "spursSeason": 1.43,
      "hullLast5": 2,
      "spursLast5": 1.6
    },
    "drawShare": {
      "hull": 0.42857142857142855,
      "spurs": 0.35714285714285715,
      "pair": 0.39285714285714285,
      "league": 0.3
    },
    "leagueTotals": {
      "matches": 140,
      "draws": 42,
      "wins": 98,
      "losses": 98,
      "basis": "20개 팀 승무패 합계 후 경기 중복 제거"
    }
  },
  "limitations": [
    "14경기와 최근 5경기는 작은 표본이며 다음 경기 확률이나 결과 예측이 아니다.",
    "두 팀의 상대와 홈·원정 순서가 다르다.",
    "출전 명단·징계·부상은 반영하지 않았다.",
    "기준 시점 이후 다른 팀 경기로 순위는 바뀔 수 있으나 헐과 토트넘의 승점은 서로의 경기 전까지 같다."
  ]
} as const;

export const HULL_SPURS_STORY = {
  "slug": "hull-spurs-one-point-gap",
  "title": "같은 날 0-1로 진 헐과 토트넘, 그 뒤 4경기는 10점 대 8점",
  "summary": "14라운드 기준 승점 21의 헐과 20의 토트넘은 11월 7일 같은 날 나란히 0-1로 졌습니다. 그 뒤 4경기에서 승점이 갈린 과정과 12월 15일 새벽 맞대결 전에 확인할 숫자를 정리했습니다.",
  "category": "프리미어리그 · 경기 전 읽기",
  "publishedAt": "2026-12-14T07:30:00+09:00",
  "dataAsOf": "2026-12-09T06:30:00+09:00",
  "scope": "2026-27 프리미어리그 14라운드 종료 시점의 헐 시티·토트넘 기록과 두 팀의 최근 5경기",
  "readingMinutes": 4,
  "kind": "reading",
  featureStat: { value: "10:8", label: "헐 · 토트넘 4경기 승점" },
  "topic": "EPL 경기 전 데이터",
  "sources": [
  "https://www.premierleague.com/en/news/4743152/fixture-amendments-for-premier-league-matches-in-december",
  "https://www.skysports.com/premier-league-table",
  "https://www.bbc.co.uk/sport/football/premier-league/table",
  "https://www.bbc.co.uk/sport/football/teams/hull-city/scores-fixtures/2026-12?filter=results",
  "https://www.bbc.co.uk/sport/football/teams/tottenham-hotspur/scores-fixtures/2026-12?filter=results",
  "https://www.skysports.com/football/bournemouth-vs-hull-city/report/559575",
  "https://www.arsenal.com/news/report-tottenham-hotspur-1-1-arsenal-aYTyA5v2zsb0"
],
  "body": "<section><h2>같은 날 0-1로 졌는데, 그 뒤 4경기는 왜 달랐을까?</h2><p>2026년 11월 7일, 헐 시티는 아스널 원정에서, 토트넘은 리즈 원정에서 똑같이 0-1로 졌다. 그 뒤 두 팀이 치른 4경기에서 헐은 3승 1무로 승점 10점을, 토트넘은 2승 2무로 승점 8점을 얻었다. 14라운드가 끝난 지금 헐은 승점 21로 9위, 토트넘은 20으로 10위다.</p><p>두 팀은 영국 시간 12월 14일 월요일 20시(한국시간 12월 15일 화요일 새벽 5시) 헐의 MKM 스타디움에서 만난다. 이 글은 결과를 점치지 않는다. 승점 1점 차이가 시즌 어느 구간에서 만들어졌는지를 두 팀의 공개 기록으로 다시 나눠 본다.</p></section>\n<section><h2>시즌 14경기: 승 수는 같고 패배 하나가 무승부로 바뀌었다</h2><div class=\"site-table-wrap\" role=\"region\" aria-label=\"헐과 토트넘 14경기 기록\"><table class=\"site-table\"><caption>2026-27 프리미어리그 14라운드 종료 시점(2026-12-09 확인)</caption><thead><tr><th scope=\"col\">팀</th><th scope=\"col\">승-무-패</th><th scope=\"col\">득점</th><th scope=\"col\">실점</th><th scope=\"col\">득실차</th><th scope=\"col\">승점</th><th scope=\"col\">경기당 승점</th></tr></thead><tbody><tr><th scope=\"row\">헐 시티</th><td>5-6-3</td><td>19</td><td>14</td><td>+5</td><td>21</td><td>1.50</td></tr><tr><th scope=\"row\">토트넘</th><td>5-5-4</td><td>16</td><td>13</td><td>+3</td><td>20</td><td>1.43</td></tr></tbody></table></div><p>두 팀 모두 5승이다. 승점 1점 차이는 헐이 무승부 6번, 토트넘이 5번을 기록한 데서 나온다. 패배는 헐 3번, 토트넘 4번이다. 경기당 득점은 헐 1.36골, 토트넘 1.14골이고 경기당 실점은 헐 1.00골, 토트넘 0.93골이다. 득점은 헐이 조금 많고 실점은 토트넘이 조금 적은 아주 가까운 두 줄이다.</p></section>\n<section><h2>최근 5경기: 같은 달력, 다른 경기 환경</h2><div class=\"site-table-wrap\" role=\"region\" aria-label=\"헐 최근 5경기\"><table class=\"site-table\"><caption>헐 시티 리그 최근 5경기(득점-실점은 헐 기준)</caption><thead><tr><th scope=\"col\">날짜</th><th scope=\"col\">상대</th><th scope=\"col\">득점-실점</th><th scope=\"col\">결과</th></tr></thead><tbody><tr><th scope=\"row\">11-07</th><td>원정 · Arsenal</td><td>0-1</td><td>패</td></tr><tr><th scope=\"row\">11-22</th><td>홈 · Brighton</td><td>2-0</td><td>승</td></tr><tr><th scope=\"row\">11-29</th><td>원정 · Crystal Palace</td><td>3-2</td><td>승</td></tr><tr><th scope=\"row\">12-02</th><td>홈 · Nottingham Forest</td><td>1-1</td><td>무</td></tr><tr><th scope=\"row\">12-05</th><td>원정 · Bournemouth</td><td>2-0</td><td>승</td></tr></tbody></table></div><div class=\"site-table-wrap\" role=\"region\" aria-label=\"토트넘 최근 5경기\"><table class=\"site-table\"><caption>토트넘 리그 최근 5경기(득점-실점은 토트넘 기준)</caption><thead><tr><th scope=\"col\">날짜</th><th scope=\"col\">상대</th><th scope=\"col\">득점-실점</th><th scope=\"col\">결과</th></tr></thead><tbody><tr><th scope=\"row\">11-07</th><td>원정 · Leeds United</td><td>0-1</td><td>패</td></tr><tr><th scope=\"row\">11-21</th><td>홈 · Ipswich Town</td><td>2-0</td><td>승</td></tr><tr><th scope=\"row\">11-29</th><td>원정 · Sunderland</td><td>2-0</td><td>승</td></tr><tr><th scope=\"row\">12-03</th><td>홈 · Fulham</td><td>1-1</td><td>무</td></tr><tr><th scope=\"row\">12-06</th><td>홈 · Arsenal</td><td>1-1</td><td>무</td></tr></tbody></table></div><p>헐은 3승 1무 1패로 승점 10점, 8득점 4실점이다. 토트넘은 2승 2무 1패로 승점 8점, 6득점 3실점이다. 경기당 승점은 헐 2.00, 토트넘 1.60이다. 환경은 달랐다. 헐은 5경기 중 3경기를 원정에서 치러 6점을 땄고 홈 2경기에서 4점을 땄다. 토트넘은 홈 3경기에서 5점, 원정 2경기에서 3점을 땄다.</p></section>\n<section><h2>11월 7일 전에는 토트넘이 1점 앞서 있었다</h2><div class=\"site-table-wrap\" role=\"region\" aria-label=\"11월 7일 전후 승점\"><table class=\"site-table\"><caption>시즌 14경기를 11월 7일 경기 이전 9경기와 이후 5경기로 나눈 승점</caption><thead><tr><th scope=\"col\">팀</th><th scope=\"col\">이전 9경기 승점</th><th scope=\"col\">이후 5경기 승점</th><th scope=\"col\">시즌 승점</th></tr></thead><tbody><tr><th scope=\"row\">헐 시티</th><td>11 (경기당 1.22)</td><td>10 (경기당 2.00)</td><td>21</td></tr><tr><th scope=\"row\">토트넘</th><td>12 (경기당 1.33)</td><td>8 (경기당 1.60)</td><td>20</td></tr></tbody></table></div><p>각 팀의 14경기에서 위 표의 최근 5경기 승점을 빼면 이전 9경기 승점이 나온다. 이 9경기에서는 토트넘이 12점으로 헐보다 1점 많았다. 최근 5경기에서는 헐이 2점 더 땄고, 그 결과 순위표의 1점 차이가 뒤집혔다. 같은 날 0-1로 진 11월 7일 경기를 빼고 그 뒤 4경기만 보면 10점 대 8점이다. 이 구분은 두 팀이 각자 치른 경기 순서에 따른 것이고, 상대 팀과 경기 일정은 팀마다 다르다.</p></section>\n<section><h2>무승부가 유난히 많은 두 팀</h2><p>두 팀의 28경기 중 무승부는 11경기로 39.3%다. 같은 시점 20개 팀 전체는 140경기 중 42경기가 무승부로 30.0%였다. 20개 팀 승무패 합계에서 무승부 합계 84를 두 팀이 같은 경기를 센 중복으로 보고 2로 나눠 계산했다. 최근 5경기에서 헐은 무승부 1번, 토트넘은 2번이었고 토트넘의 두 무승부는 모두 홈에서 나온 1-1이었다.</p><p>이 비율은 지금까지의 기록일 뿐 다음 경기의 무승부 확률이 아니다. 14경기와 5경기는 확률을 말하기에는 작은 표본이다.</p></section>\n<section><h2>월요일 밤 경기를 볼 때 확인할 세 가지</h2><ul><li>득점이 이어지는지: 두 팀 모두 최근 5경기 중 4경기에서 골을 넣었다.</li><li>무실점이 나오는지: 두 팀 모두 최근 5경기 중 2경기를 무실점으로 마쳤다.</li><li>원정 흐름이 이어지는지: 헐은 최근 원정 3경기에서 2승 1패, 토트넘은 원정 2경기에서 1승 1패였다. 이번 시즌 전체 홈·원정 기록은 이 글에서 계산하지 않았다.</li></ul><p>이 세 가지는 관전 기준일 뿐 경기 결과를 예측하거나 어느 쪽에 걸라는 뜻이 아니다.</p></section>\n<section><h2>이 숫자가 말해 주지 않는 것</h2><ul><li>14경기와 5경기는 작은 표본이다. 5경기 승점 10점과 8점의 차이는 한두 골에도 달라질 수 있다.</li><li>두 팀이 만난 상대와 홈·원정 순서가 다르다. 최근 5경기의 공통 상대는 아스널 한 팀뿐이고, 헐은 11월 7일 원정에서 0-1로 졌으며 토트넘은 12월 6일 홈에서 1-1로 비겼다.</li><li>출전 명단, 징계, 부상, 일정 부담, 경기 내용은 반영하지 않았다.</li><li>기준 시점은 2026년 12월 9일 오전이다. 12월 12~13일에 열리는 다른 팀 경기 때문에 순위는 바뀔 수 있다. 헐과 토트넘의 승점은 서로 만나는 경기 전까지 그대로다.</li></ul></section>\n<section id=\"story-sources\"><h2>직접 확인해 보려면</h2><p><a href=\"/stories/hull-spurs-one-point-gap/snapshot.json\">고정 원자료 JSON</a>에 14라운드 종료 시점의 두 팀 기록, 최근 5경기 결과, 11월 7일 전후 승점 계산, 20개 팀 무승부 합계가 들어 있다. 순위표는 BBC Sport와 Sky Sports 표가 같은 값이었고, 경기 결과는 BBC Sport 팀별 일정과 Sky Sports·Arsenal 공식 경기 보고서로 확인했다. 경기 시각은 프리미어리그 공식 12월 일정 발표에서 확인했다. 확인 기준일은 2026년 12월 9일이다.</p></section>"
} as const;
