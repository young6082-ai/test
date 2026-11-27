/* =========================================================
   공사 후기 더미 데이터 — 나중에 이 파일만 교체하면 됩니다.

   photos[].src 에 실제 사진 경로(예: "images/reviews/r01-1.jpg")를 넣으면
   사진이 표시되고, 비워 두면 자리표시 이미지가 나옵니다.
   caption 에 "Before" 가 들어가면 공사 전 사진으로 취급합니다.
   ========================================================= */
window.REVIEW_TYPES = ["아파트", "주택", "상가", "욕실", "주방"];

window.REVIEWS = [
  {
    id: "r01", type: "아파트", title: "마포 32평 아파트, 화이트 & 우드 전체 리모델링",
    region: "서울 마포구", area: 32, weeks: 6, completed: "2026-11-14",
    tags: ["전체 리모델링", "확장", "우드톤"], rating: 5, customer: "김OO 고객님",
    summary: "20년 된 구축 아파트를 밝은 화이트 톤에 우드 포인트로 바꿨습니다.",
    review: "처음 상담부터 마감까지 담당 실장님이 매주 사진으로 진행 상황을 보내주셔서 안심이 됐어요.\n특히 거실 확장 후 빛이 훨씬 많이 들어와서 집이 넓어진 느낌입니다.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "거실" }, { src: "", caption: "주방" }, { src: "", caption: "안방" }],
  },
  {
    id: "r02", type: "욕실", title: "분당 정자동 욕실 2개, 호텔식 리뉴얼",
    region: "경기 성남시", area: 2, weeks: 1, completed: "2026-11-07",
    tags: ["욕실", "줄눈", "매립 수전"], rating: 5, customer: "이OO 고객님",
    summary: "타일 덧방 없이 전체 철거 후 방수부터 새로 시공했습니다.",
    review: "욕실 두 개를 일주일 만에 끝내주셨어요. 방수 테스트하는 과정도 보여주셔서 믿음이 갔습니다.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "공용 욕실" }, { src: "", caption: "부부 욕실" }],
  },
  {
    id: "r03", type: "상가", title: "성수동 22평 카페, 노출 콘크리트 인테리어",
    region: "서울 성동구", area: 22, weeks: 4, completed: "2026-10-30",
    tags: ["카페", "노출 콘크리트", "조명 설계"], rating: 4, customer: "박OO 사장님",
    summary: "오픈 일정에 맞춰 4주 안에 설비·전기·인테리어를 마쳤습니다.",
    review: "오픈 날짜가 정해져 있어서 걱정이 많았는데 일정을 정확히 맞춰주셨습니다. 조명 배치가 특히 마음에 들어요.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "홀" }, { src: "", caption: "바 카운터" }],
  },
  {
    id: "r04", type: "주택", title: "양평 단독주택, 외벽 단열과 지붕 교체",
    region: "경기 양평군", area: 41, weeks: 5, completed: "2026-10-18",
    tags: ["외벽", "단열", "지붕"], rating: 5, customer: "최OO 고객님",
    summary: "겨울 난방비가 걱정이던 주택에 외단열과 지붕 방수를 새로 했습니다.",
    review: "공사 후 첫 겨울을 앞두고 있는데 벌써 실내 온도가 확실히 다르네요.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "정면" }, { src: "", caption: "지붕" }],
  },
  {
    id: "r05", type: "주방", title: "송파 아파트 ㄱ자 주방을 대면형 아일랜드로",
    region: "서울 송파구", area: 6, weeks: 2, completed: "2026-10-10",
    tags: ["아일랜드", "주방 가구", "인덕션"], rating: 5, customer: "정OO 고객님",
    summary: "벽을 보던 주방을 거실을 바라보는 대면형으로 바꿨습니다.",
    review: "아이들 보면서 요리할 수 있어서 너무 좋아요. 수납도 두 배는 늘어난 것 같습니다.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "아일랜드" }, { src: "", caption: "수납장" }],
  },
  {
    id: "r06", type: "아파트", title: "목동 34평, 아이 방 3개 맞춤 설계",
    region: "서울 양천구", area: 34, weeks: 6, completed: "2026-09-26",
    tags: ["전체 리모델링", "붙박이장", "아이방"], rating: 5, customer: "강OO 고객님",
    summary: "세 아이의 방을 각자 취향에 맞게 나누고 수납을 최대로 넣었습니다.",
    review: "아이들이 자기 방을 직접 골랐다고 엄청 좋아해요. 설계 단계에서 여러 안을 보여주셔서 결정이 쉬웠습니다.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "거실" }, { src: "", caption: "아이방" }, { src: "", caption: "드레스룸" }],
  },
  {
    id: "r07", type: "상가", title: "강남 역삼 40평 사무실, 오픈형 업무 공간",
    region: "서울 강남구", area: 40, weeks: 3, completed: "2026-09-19",
    tags: ["사무실", "회의실", "흡음"], rating: 4, customer: "윤OO 대표님",
    summary: "회의실 2개와 폰부스를 포함한 오픈형 사무실로 구성했습니다.",
    review: "주말 야간 공사로 진행해 주셔서 기존 업무에 지장이 없었습니다.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "업무 공간" }, { src: "", caption: "회의실" }],
  },
  {
    id: "r08", type: "욕실", title: "은평 빌라 욕실, 좁은 공간 넓게 쓰기",
    region: "서울 은평구", area: 1.5, weeks: 1, completed: "2026-09-12",
    tags: ["욕실", "슬라이딩 도어", "수납"], rating: 5, customer: "조OO 고객님",
    summary: "1.5평 욕실에 샤워부스와 매립 수납장을 넣었습니다.",
    review: "좁은 욕실이라 기대를 안 했는데 오히려 예전보다 넓어 보여요.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "샤워부스" }],
  },
  {
    id: "r09", type: "아파트", title: "일산 25평 신혼집, 내추럴 무드 부분 시공",
    region: "경기 고양시", area: 25, weeks: 3, completed: "2026-08-29",
    tags: ["부분 리모델링", "도배", "바닥"], rating: 5, customer: "한OO 고객님",
    summary: "예산에 맞춰 도배·바닥·조명 위주로 분위기를 바꿨습니다.",
    review: "예산이 넉넉하지 않았는데 꼭 필요한 곳 위주로 제안해 주셔서 만족스러워요.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "거실" }, { src: "", caption: "침실" }],
  },
  {
    id: "r10", type: "주택", title: "수원 2층 주택, 다락방을 서재로",
    region: "경기 수원시", area: 12, weeks: 3, completed: "2026-08-15",
    tags: ["다락", "서재", "천창"], rating: 4, customer: "임OO 고객님",
    summary: "쓰지 않던 다락에 단열과 천창을 넣어 서재로 만들었습니다.",
    review: "버려두던 공간이 집에서 제일 좋아하는 곳이 됐습니다.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "서재" }],
  },
  {
    id: "r11", type: "주방", title: "하남 미사 주방, 상부장 없는 미니멀 주방",
    region: "경기 하남시", area: 5, weeks: 2, completed: "2026-08-01",
    tags: ["미니멀", "키큰장", "세라믹 상판"], rating: 5, customer: "오OO 고객님",
    summary: "상부장을 없애고 키큰장으로 수납을 옮겨 탁 트인 주방을 만들었습니다.",
    review: "주방이 이렇게 깔끔할 수 있다니! 손님 올 때마다 칭찬받아요.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "주방 전경" }, { src: "", caption: "키큰장" }],
  },
  {
    id: "r12", type: "상가", title: "부천 미용실 15평, 동선 중심 리뉴얼",
    region: "경기 부천시", area: 15, weeks: 2, completed: "2026-07-18",
    tags: ["미용실", "샴푸실", "조명"], rating: 5, customer: "서OO 원장님",
    summary: "시술 동선을 다시 짜고 샴푸실을 독립 공간으로 분리했습니다.",
    review: "손님들이 공간이 편해졌다고 많이 말씀하세요. 휴무일 맞춰 공사해 주신 점도 감사합니다.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "시술 공간" }, { src: "", caption: "샴푸실" }],
  },
  {
    id: "r13", type: "아파트", title: "판교 45평, 갤러리 같은 거실",
    region: "경기 성남시", area: 45, weeks: 7, completed: "2026-07-04",
    tags: ["전체 리모델링", "간접조명", "아트월"], rating: 5, customer: "신OO 고객님",
    summary: "작품을 걸 수 있도록 레일 조명과 아트월을 설계했습니다.",
    review: "디자인 제안이 정말 좋았어요. 집에 오는 사람마다 전시장 같다고 합니다.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "거실" }, { src: "", caption: "복도" }, { src: "", caption: "서재" }],
  },
  {
    id: "r14", type: "욕실", title: "광교 아파트 욕실, 욕조를 샤워 공간으로",
    region: "경기 수원시", area: 2, weeks: 1, completed: "2026-06-20",
    tags: ["욕조 철거", "샤워부스", "젠다이"], rating: 4, customer: "권OO 고객님",
    summary: "잘 쓰지 않던 욕조를 철거하고 넓은 샤워 공간을 만들었습니다.",
    review: "청소가 훨씬 쉬워졌어요. 젠다이 위 수납도 유용합니다.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "샤워 공간" }],
  },
  {
    id: "r15", type: "주택", title: "제주 세컨하우스, 바다가 보이는 거실",
    region: "제주 애월읍", area: 28, weeks: 6, completed: "2026-06-06",
    tags: ["세컨하우스", "통창", "원목"], rating: 5, customer: "황OO 고객님",
    summary: "바다 쪽 벽을 통창으로 바꾸고 원목 마감으로 따뜻하게 꾸몄습니다.",
    review: "원격으로 진행했는데도 매주 영상 통화로 현장을 보여주셔서 불안하지 않았어요.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "거실" }, { src: "", caption: "테라스" }],
  },
  {
    id: "r16", type: "아파트", title: "용인 수지 24평, 오래된 집 새집처럼",
    region: "경기 용인시", area: 24, weeks: 5, completed: "2026-05-23",
    tags: ["전체 리모델링", "샷시", "중문"], rating: 5, customer: "문OO 고객님",
    summary: "샷시·중문·바닥까지 전체를 교체해 단열과 소음 문제를 해결했습니다.",
    review: "외풍이 심했던 집인데 샷시 교체 후 정말 조용하고 따뜻해졌습니다.",
    photos: [{ src: "", caption: "Before" }, { src: "", caption: "거실" }, { src: "", caption: "현관 중문" }],
  },
];
