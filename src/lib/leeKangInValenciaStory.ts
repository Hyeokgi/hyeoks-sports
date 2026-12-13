// 2026-12-14 자동 검수 완료: 풋몹 경기 전·후 누적, 코리안리거(API-Football), 푸티메트릭스와 연합뉴스·스포츠경향·머니투데이를 교차 확인. 편집 기사와 고정 스냅샷은 자동 갱신하지 않는다.
export const LEE_KANG_IN_VALENCIA_SNAPSHOT = {
  "schema": 1,
  "asOf": "2026-12-14T07:00:00+09:00",
  "scope": "2026-12-13 라리가 아틀레티코 마드리드 2-2 발렌시아에서의 이강인 90분 기록과 직전 라리가 16경기(982분) 90분당 평균 비교",
  "match": {
    "date": "2026-12-13",
    "kickoffKST": "22:00",
    "competition": "LaLiga 2026-27",
    "home": "Atletico Madrid",
    "away": "Valencia",
    "score": "2-2",
    "goals": [
      {
        "min": 18,
        "team": "Atletico Madrid",
        "type": "own goal",
        "player": "José Copete"
      },
      {
        "min": 29,
        "team": "Valencia",
        "player": "Umar Sadiq"
      },
      {
        "min": 34,
        "team": "Atletico Madrid",
        "player": "Alejandro Grimaldo"
      },
      {
        "min": 44,
        "team": "Valencia",
        "player": "Arnaut Danjuma"
      }
    ],
    "redCard": {
      "min": 87,
      "team": "Valencia",
      "player": "Hugo Duro",
      "note": "후반 42분"
    },
    "leeKangIn": {
      "role": "4-4-2 투톱",
      "minutes": 90,
      "goals": 0,
      "assists": 0
    }
  },
  "baselinePre": {
    "source": "FotMob 선수 페이지 경기 전 누적(2026-12-13 이전 캐시)·푸티메트릭스 교차",
    "matches": 16,
    "starts": 13,
    "minutes": 982,
    "totals": {
      "shots": 32,
      "shotsOnTarget": 9,
      "xG": 1.85,
      "xA": 2.22,
      "chancesCreated": 20,
      "bigChancesCreated": 5,
      "successfulPasses": 409,
      "longBalls": 22,
      "crosses": 10,
      "dribblesWon": 19,
      "dribbleAttempts": 33,
      "duelsWon": 58,
      "duelAttempts": 125,
      "touches": 691,
      "foulsWon": 18,
      "tackles": 16
    },
    "rating": {
      "fotmob": 7.19,
      "apiFootball": 7.12
    }
  },
  "baselinePost": {
    "source": "FotMob 선수 페이지 경기 후 누적(2026-12-14 확인)",
    "matches": 17,
    "starts": 14,
    "minutes": 1072,
    "totals": {
      "shots": 35,
      "shotsOnTarget": 9,
      "xG": 1.91,
      "xA": 2.48,
      "chancesCreated": 22,
      "bigChancesCreated": 6,
      "successfulPasses": 450,
      "longBalls": 26,
      "crosses": 12,
      "dribblesWon": 22,
      "dribbleAttempts": 37,
      "duelsWon": 65,
      "duelAttempts": 136,
      "touches": 764,
      "foulsWon": 21,
      "tackles": 17
    },
    "rating": 7.21
  },
  "matchStats": {
    "fotmob": {
      "minutes": 90,
      "shots": 3,
      "shotsOnTarget": 0,
      "xG": 0.06,
      "xA": 0.26,
      "chancesCreated": 2,
      "bigChancesCreated": 1,
      "successfulPasses": 41,
      "passAttempts": 49,
      "longBalls": 4,
      "crosses": 2,
      "dribblesWon": 3,
      "dribbleAttempts": 4,
      "duelsWon": 7,
      "duelAttempts": 11,
      "touches": 73,
      "foulsWon": 3,
      "tackles": 1,
      "rating": 7.6
    },
    "apiFootball": {
      "shots": 2,
      "shotsOnTarget": 0,
      "keyPasses": 2,
      "passAttempts": 49,
      "passesCompleted": 41,
      "dribblesWon": 3,
      "dribbleAttempts": 4,
      "duelsWon": 7,
      "duelAttempts": 11,
      "foulsDrawn": 3,
      "foulsCommitted": 1,
      "tackles": 1,
      "interceptions": 0,
      "rating": 6.64
    },
    "sofascoreRating": 7.5
  },
  "ratings": {
    "fotmob": {
      "match": 7.6,
      "seasonBefore": 7.19
    },
    "apiFootball": {
      "match": 6.64,
      "seasonBefore": 7.12
    },
    "sofascore": {
      "match": 7.5,
      "seasonBefore": null
    }
  },
  "recentLeagueFotmobRatings": [
    {
      "date": "2026-11-09",
      "opp": "Barcelona",
      "rating": 6.6
    },
    {
      "date": "2026-11-23",
      "opp": "Getafe",
      "rating": 6.9
    },
    {
      "date": "2026-11-29",
      "opp": "Elche",
      "rating": 7.6
    },
    {
      "date": "2026-12-03",
      "opp": "Barcelona",
      "rating": 6.3
    },
    {
      "date": "2026-12-07",
      "opp": "Real Betis",
      "rating": 7.3
    },
    {
      "date": "2026-12-13",
      "opp": "Valencia",
      "rating": 7.6
    }
  ],
  "derived": {
    "n90Baseline": 10.911,
    "per90": {
      "shots": 2.93,
      "shotsOnTarget": 0.82,
      "xG": 0.17,
      "xA": 0.2,
      "chancesCreated": 1.83,
      "successfulPasses": 37.5,
      "touches": 63.3,
      "dribblesWon": 1.74,
      "duelsWon": 5.32,
      "foulsWon": 1.65,
      "tackles": 1.47,
      "xGplusXA": 0.37
    },
    "dribbleSuccessPctBaseline": 57.6,
    "duelSuccessPctBaseline": 46.4,
    "passAccuracyPctMatch": 83.7,
    "rule": "경기 값이 직전 16경기 90분당 값의 ±15% 이내면 비슷, 초과면 높음, 미만이면 낮음",
    "readings": [
      {
        "metric": "슈팅(막힌 슛 포함)",
        "match": 3,
        "baselinePer90": 2.93,
        "reading": "비슷"
      },
      {
        "metric": "유효슈팅",
        "match": 0,
        "baselinePer90": 0.82,
        "reading": "낮음"
      },
      {
        "metric": "기대 득점(xG)",
        "match": 0.06,
        "baselinePer90": 0.17,
        "reading": "낮음"
      },
      {
        "metric": "기회 창출",
        "match": 2,
        "baselinePer90": 1.83,
        "reading": "비슷"
      },
      {
        "metric": "기대 도움(xA)",
        "match": 0.26,
        "baselinePer90": 0.2,
        "reading": "높음"
      },
      {
        "metric": "성공한 패스",
        "match": 41,
        "baselinePer90": 37.5,
        "reading": "비슷"
      },
      {
        "metric": "터치",
        "match": 73,
        "baselinePer90": 63.3,
        "reading": "높음"
      },
      {
        "metric": "성공한 드리블",
        "match": 3,
        "baselinePer90": 1.74,
        "reading": "높음"
      },
      {
        "metric": "볼 경합 성공",
        "match": 7,
        "baselinePer90": 5.32,
        "reading": "높음"
      },
      {
        "metric": "획득한 파울",
        "match": 3,
        "baselinePer90": 1.65,
        "reading": "높음"
      },
      {
        "metric": "태클",
        "match": 1,
        "baselinePer90": 1.47,
        "reading": "낮음"
      }
    ],
    "xGplusXAMatch": 0.32,
    "xGplusXAReading": "비슷"
  },
  "sources": [
    "https://www.fotmob.com/players/940976/lee-kang",
    "https://koreanleaguer.com/news/lee-kang-in-1570483",
    "https://koreanleaguer.com/players/lee-kang-in",
    "https://www.footymetrics.com/players/2009/kang-in-lee",
    "https://www.yna.co.kr/view/AKR20261214000200007",
    "https://sports.khan.co.kr/article/202612132356003?pt=nv",
    "https://www.mt.co.kr/sports/2026/12/14/2026121323574165953",
    "https://www.starnewskorea.com/sports/2026/12/13/2026121319563610648"
  ],
  "limitations": [
    "한 경기 표본이며 평소 값은 교체 출전을 포함한 16경기 평균이다.",
    "투톱 출전과 시즌 포지션 혼합으로 역할 차이가 있다.",
    "상대 15위·후반 42분 상대 퇴장·팀 공격 자원 결장의 영향은 알 수 없다.",
    "슈팅은 제공처별 집계가 다르다(풋몹 3, API-Football 2).",
    "소파스코어 평점 7.5는 보도로만 확인했다.",
    "12월 13일 경기까지의 기록이며 예측이 아니다."
  ]
} as const;

export const LEE_KANG_IN_VALENCIA_STORY = {
  "slug": "lee-kang-in-valencia-rating-gap",
  "title": "골도 도움도 없던 이강인, 평점은 왜 6.64에서 7.6까지 갈렸을까?",
  "summary": "아틀레티코 마드리드와 발렌시아의 2-2 경기에서 이강인은 90분을 뛰고도 0골 0도움이었어요. 같은 경기 평점은 6.64부터 7.6까지 갈렸어요. 평소 90분당 기록과 직접 비교해 보니 드리블·경합은 높고 유효슈팅과 기대 득점은 낮았어요.",
  "category": "코리안리거 · 경기 리뷰",
  "publishedAt": "2026-12-20T07:30:00+09:00",
  "dataAsOf": "2026-12-14T07:00:00+09:00",
  "scope": "2026-12-13 라리가 아틀레티코 마드리드 2-2 발렌시아에서의 이강인 90분 기록과 직전 라리가 16경기(982분) 90분당 평균 비교",
  "readingMinutes": 5,
  "kind": "reading",
  "topic": "이강인 발렌시아전 기록",
  "sources": [
    "https://www.fotmob.com/players/940976/lee-kang",
    "https://koreanleaguer.com/news/lee-kang-in-1570483",
    "https://www.footymetrics.com/players/2009/kang-in-lee",
    "https://www.yna.co.kr/view/AKR20261214000200007",
    "https://sports.khan.co.kr/article/202612132356003?pt=nv",
    "https://www.mt.co.kr/sports/2026/12/14/2026121323574165953",
    "https://www.starnewskorea.com/sports/2026/12/13/2026121319563610648"
  ],
  "body": "<section><h2>골도 도움도 없었는데 평점은 7.6</h2><p>2026년 12월 13일(한국 시간) 밤 10시, 마드리드의 리야드 에어 메트로폴리타노에서 아틀레티코 마드리드와 발렌시아가 2-2로 비겼다. 이강인은 조너선 데이비드와 투톱으로 선발 출전해 90분을 모두 뛰었다. 전반 10분에는 코너킥 뒤 박스 바깥에서 때린 왼발 슛이 왼쪽 골포스트를 맞았다. 18분에는 왼발 낮은 크로스가 조니 카르도주의 슈팅으로 이어졌고, 공이 발렌시아 수비수 호세 코페테의 몸을 맞고 들어갔다. 공식 기록은 코페테의 자책골이라 이강인의 도움은 없다. 이날 기록은 0골 0도움이다.</p><p>그런데 같은 경기에 매긴 평점은 제공처마다 달랐다. 풋몹(FotMob)은 7.6점, 소파스코어(Sofascore)는 7.5점을 줬고, API-Football 자료를 쓰는 코리안리거는 6.64점을 줬다. 이 글은 공격 포인트가 없는 경기에서 이강인이 평소보다 좋았는지, 그리고 평점이 왜 갈렸는지를 숫자로 확인한다. 평가나 전망이 아니라 한 경기 기록을 읽는 글이다.</p></section>\n<section><h2>평점 세 개를 평소 평균과 비교하면</h2><div class=\"site-table-wrap\" role=\"region\" aria-label=\"제공처별 평점과 시즌 평균\"><table class=\"site-table\"><caption>발렌시아전 평점과 직전 리그 16경기 평균(982분)</caption><thead><tr><th scope=\"col\">제공처</th><th scope=\"col\">발렌시아전</th><th scope=\"col\">직전 16경기 평균</th><th scope=\"col\">차이</th></tr></thead><tbody><tr><th scope=\"row\">풋몹</th><td>7.6</td><td>7.19</td><td>+0.41</td></tr><tr><th scope=\"row\">코리안리거(API-Football)</th><td>6.64</td><td>7.12</td><td>-0.48</td></tr><tr><th scope=\"row\">소파스코어</th><td>7.5</td><td>확인하지 못함</td><td>-</td></tr></tbody></table></div><p>같은 경기가 한 곳에서는 자기 평균보다 0.41점 높았고 다른 곳에서는 0.48점 낮았다. 각 제공처의 평점 산식은 공개되어 있지 않아 이유를 단정할 수 없다. 이 차이가 말해 주는 사실은 평점 하나만으로 평소보다 좋았는지 나빴는지를 가를 수 없다는 점이다. 그래서 아래에서는 평점 대신 세부 기록을 직접 비교했다.</p><p>풋몹 기준으로 이번 리그 최근 6경기 평점은 6.6, 6.9, 7.6, 6.3, 7.3, 7.6점이다. 이번 7.6점은 엘체전(11월 29일, 70분, 1골)과 같은 최고치다.</p></section>\n<section><h2>90분 풀타임 기록을 평소 90분당 기록과 비교</h2><div class=\"site-table-wrap\" role=\"region\" aria-label=\"발렌시아전 기록과 직전 16경기 90분당 기록\"><table class=\"site-table\"><caption>풋몹 기준, 발렌시아전 90분과 직전 리그 16경기(982분)의 90분당 평균</caption><thead><tr><th scope=\"col\">지표</th><th scope=\"col\">발렌시아전(90분)</th><th scope=\"col\">직전 16경기 90분당</th><th scope=\"col\">비교</th></tr></thead><tbody><tr><th scope=\"row\">슈팅(막힌 슛 포함)</th><td>3</td><td>2.93</td><td>비슷</td></tr><tr><th scope=\"row\">유효슈팅</th><td>0</td><td>0.82</td><td>낮음</td></tr><tr><th scope=\"row\">기대 득점(xG)</th><td>0.06</td><td>0.17</td><td>낮음</td></tr><tr><th scope=\"row\">기회 창출</th><td>2</td><td>1.83</td><td>비슷</td></tr><tr><th scope=\"row\">기대 도움(xA)</th><td>0.26</td><td>0.2</td><td>높음</td></tr><tr><th scope=\"row\">성공한 패스</th><td>41</td><td>37.5</td><td>비슷</td></tr><tr><th scope=\"row\">터치</th><td>73</td><td>63.3</td><td>높음</td></tr><tr><th scope=\"row\">성공한 드리블</th><td>3</td><td>1.74</td><td>높음</td></tr><tr><th scope=\"row\">볼 경합 성공</th><td>7</td><td>5.32</td><td>높음</td></tr><tr><th scope=\"row\">획득한 파울</th><td>3</td><td>1.65</td><td>높음</td></tr><tr><th scope=\"row\">태클</th><td>1</td><td>1.47</td><td>낮음</td></tr></tbody></table></div><p>비교는 평균의 15% 이내면 비슷, 그보다 크면 높음이나 낮음으로 적었다. 직전 16경기 합계 값은 풋몹의 경기 전 시즌 누적이고, 982분을 90으로 나눈 10.91을 기준으로 90분당 값으로 바꿨다. 풋몹의 경기 후 누적(1,072분)에서 직전 누적을 뺀 값이 위 경기 기록과 모두 같았다. 기대 득점 0.06과 기대 도움 0.26은 소수 둘째 자리 반올림 차이일 수 있다.</p></section>\n<section><h2>어디가 평소보다 좋았고 어디가 낮았나</h2><p>드리블 성공은 3번(4번 시도)으로 평소 90분당 1.74번의 1.7배였고, 성공률은 75%로 시즌 57.6%보다 높았다. 볼 경합 성공은 7번(11번 시도, 64%)으로 평소 5.32번, 46.4%보다 많았고, 파울을 얻은 횟수도 3번으로 평소 1.65번의 약 1.8배였다. 공을 몰고 상대와 부딪히는 기록이 평소보다 두드러졌다.</p><p>반대로 골문 쪽 기록은 낮았다. 슈팅은 3번으로 평소(2.93번)와 비슷했지만 유효슈팅이 0번이었다. 직전 16경기에서는 슈팅 32번 중 9번이 유효슈팅이었다. 기대 득점도 0.06으로 평소 90분당 0.17보다 낮았다. 골포스트를 맞힌 슛은 득점으로 이어지지 않아 유효슈팅에 잡히지 않았다. 기회 창출 2번(평소 1.83번)과 패스 성공률 84%(41/49, 평소 84.3%)는 평소와 비슷했다. 기대 득점과 기대 도움을 더한 값은 0.32로 평소 90분당 0.37과 비슷한 범위였다.</p><p>정리하면 이날 이강인은 골을 만드는 마무리 쪽에서는 평소보다 낮았지만, 공을 운반하고 경합하는 쪽에서는 평소보다 높았다. 풋몹 평점이 높고 코리안리거 평점이 낮은 이유도 어느 지표에 비중을 두는지에 따라 달라졌을 가능성이 있다. 다만 이는 가능성이며 확인된 사실이 아니다.</p></section>\n<section><h2>이 글이 말해 주지 않는 것</h2><ul><li>한 경기 표본이다. 평소 비교값도 교체 출전을 포함한 16경기 평균이라 선발 풀타임 경기와 완전히 같은 조건이 아니다.</li><li>이날 이강인은 투톱으로 뛰었고, 풋몹의 시즌 포지션은 스트라이커와 미드필더 자리가 섞여 있다. 역할이 다른 경기와의 비교는 오차가 크다.</li><li>발렌시아는 리그 15위였고 후반 42분에 우고 두로가 퇴장당했다. 아틀레티코는 알렉스 바에나가 허벅지 부상으로 빠지는 등 공격 자원이 줄어 있었다. 이런 조건이 기록에 얼마나 영향을 줬는지는 알 수 없다.</li><li>슈팅 횟수는 집계 기준이 다르다. 풋몹 기준 3번(막힌 슛 포함), API-Football 기준 2번이다. 두 곳 모두 유효슈팅은 0번이다. 일부 기사는 풋몹 슈팅을 2번으로 적었다.</li><li>소파스코어 7.5점은 머니투데이·스타뉴스 보도로만 확인했고 소파스코어 원문은 열지 못했다.</li><li>이 글은 12월 13일 경기까지 기록이다. 이후 경기가 쌓이면 평균은 달라진다. 선수의 가치나 향후 활약을 예측하지 않는다.</li></ul></section>\n<section id=\"story-sources\"><h2>직접 확인해 보려면</h2><p><a href=\"/stories/lee-kang-in-valencia-rating-gap/snapshot.json\">고정 원자료 JSON</a>에 직전 16경기 누적, 발렌시아전 기록, 90분당 환산, 비교 기준과 평점이 들어 있다. 기록은 풋몹 선수 페이지의 경기 전·후 누적과 코리안리거(API-Football) 경기 기록, 공개 통계 사이트 푸티메트릭스의 시즌 누적을 대조했고, 경기 흐름은 연합뉴스·스포츠경향·머니투데이로 확인했다. 확인 기준은 2026년 12월 14일 오전이다.</p></section>"
} as const;
