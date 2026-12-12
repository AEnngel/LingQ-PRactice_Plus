/* IELTS Writing — Task 1 (3 prompts) · Task 2 (3 prompts), Band 7.0 모범 답안 */
window.IELTS_WRITING = {
  intro: "Task 1은 20분·150단어 이상, Task 2는 40분·250단어 이상입니다. 타이머를 켜고 실제처럼 써 본 뒤, 모범 답안과 채점 기준으로 스스로 점검해 보세요. 답안은 [복사]해서 채팅에 붙여넣으면 첨삭을 받을 수 있습니다.",
  task1: {
    label:"Task 1 · 도표·그래프·프로세스 묘사",
    minutes:20, minWords:150,
    prompts:[
      {
        id:"t1p1",
        title:"Bar chart — households with internet access",
        instruction:"The table below shows the percentage of households with internet access in four countries in 2010 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        visual:{type:"table", head:["Country","2010 (%)","2025 (%)"], rows:[["Norway","90","98"],["South Korea","78","99"],["Brazil","27","84"],["Kenya","8","53"]]},
        dataNote:"단위: 가구 비율(%). 2010년과 2025년 비교.",
        model:`The table compares the proportion of households with internet access in four countries in 2010 and 2025.

Overall, access increased in every country over the fifteen-year period, and the gap between the highest and lowest figures narrowed considerably. Norway and South Korea began with the highest levels and ended close to saturation, whereas Kenya recorded the steepest proportional growth.

In 2010, Norway had the highest level of access, at 90% of households, followed by South Korea at 78%. By 2025, these figures had risen to 98% and 99% respectively, so the difference between the two had almost disappeared. Brazil started from a much lower base of 27%, but more than tripled to 84%, overtaking Kenya by a wide margin. The most dramatic change occurred in Kenya, where access stood at only 8% in 2010 before climbing to 53% fifteen years later. Even so, Kenya remained the least connected of the four countries, with nearly half of its households still offline.

In short, while the two wealthiest nations have achieved almost universal access, Brazil and Kenya still have a substantial minority of households without a connection.`,
        keys:[
          ["access rose in every country","모든 나라에서 접근성이 올랐다"],
          ["close to saturation","포화 상태에 가깝게"],
          ["the steepest proportional growth","가장 가파른 비율 성장"],
          ["from a much lower base","훨씬 낮은 출발점에서"],
          ["almost disappeared","거의 사라졌다"],
          ["narrowed considerably","상당히 좁혀졌다"],
          ["In short","요컨대 (Overall 재진술)"]
        ],
        structure:["도입: 무엇을 비교하는 표인지 1문장","Overall: 전체 추세 2문장(증가·격차 축소)","본문: 높은 순서/낮은 순서로 수치+비교","마무리: 핵심 대비 1문장"]
      },
      {
        id:"t1p2",
        title:"Line graph — monthly spending on streaming services",
        instruction:"The table shows average monthly household spending on streaming services in Australia and Japan from 2018 to 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        visual:{type:"table", head:["Year","Australia (USD)","Japan (USD)"], rows:[["2018","15","9"],["2020","26","14"],["2022","38","22"],["2024","44","29"],["2025","47","31"]]},
        dataNote:"단위: 가구당 월 평균 지출(미국 달러).",
        model:`The table shows how much households in Australia and Japan spent each month on streaming services between 2018 and 2025.

Overall, spending rose steadily in both countries throughout the period, and Australia consistently spent more than Japan. The gap between them widened from six dollars to sixteen dollars.

In 2018, Australian households spent an average of 15 dollars a month, compared with 9 dollars in Japan. Both figures then increased year by year, although the pattern of growth differed. Australian spending climbed particularly quickly between 2018 and 2022, from 15 to 38 dollars, before slowing to a rise of just three dollars between 2024 and 2025. Japanese spending grew more gradually but without interruption, doubling from 9 to 22 dollars by 2022 and reaching 31 dollars by the end of the period. As a result, the difference between the two countries, which had been only six dollars in 2018, stood at sixteen dollars in 2025.

It is worth noting that both markets appear to be approaching a plateau, since the annual increases in the final two years were much smaller than earlier in the period.`,
        keys:[
          ["rose steadily","꾸준히 올랐다"],
          ["consistently spent more","일관되게 더 썼다"],
          ["widened from … to …","~에서 ~로 벌어졌다"],
          ["grew more gradually but without interruption","더 완만하지만 끊김 없이 성장했다"],
          ["approaching a plateau","정체 구간에 가까워지고 있다"],
          ["It is worth noting that","주목할 만하다"]
        ],
        structure:["도입 1문장","Overall: 두 나라 공통 추세+격차 1~2문장","본문: 시작값 → 중간 변화 → 최종값+격차","마무리: 최근 2년 둔화"]
      },
      {
        id:"t1p3",
        title:"Process diagram — bottled spring water",
        instruction:"The diagram shows the process by which bottled spring water is produced and delivered to shops. Summarise the information by selecting and reporting the main features. Write at least 150 words.",
        visual:{type:"steps", steps:["Spring water extracted from a protected source","Filtered through sand and activated carbon","Sterilised with ultraviolet light","Minerals adjusted to a fixed level","Bottles rinsed, filled and capped","Labels applied and batch code printed","Bottles packed onto pallets","Pallets loaded onto lorries and delivered to retailers"]},
        dataNote:"8단계 공정. 대부분 수동태와 순서 표현을 씁니다.",
        model:`The diagram illustrates the eight main stages by which spring water is bottled and delivered to retailers.

The process begins at a protected spring, from which water is extracted and pumped to a treatment plant. The water is first filtered through sand and activated carbon, which removes particles and any unwanted taste. It is then sterilised with ultraviolet light in order to eliminate bacteria. After that, the mineral content is adjusted to a fixed level so that every bottle tastes the same.

Once the water has been treated, it passes to the bottling line. Empty bottles are rinsed, filled and capped automatically, and each one is given a label and a printed batch code that allows the product to be traced. The filled bottles are then packed onto pallets, which are loaded onto lorries and transported to shops and supermarkets.

Overall, the process is highly mechanised: after the initial collection, the water is handled without human contact until the bottles are packed, and every stage is designed to protect both purity and consistency of taste.`,
        keys:[
          ["is extracted and pumped","추출되어 펌핑된다"],
          ["is first filtered through","먼저 ~을 통해 여과된다"],
          ["It is then sterilised","그다음 살균된다"],
          ["Once the water has been treated","물이 처리된 후에는"],
          ["is adjusted to a fixed level","일정 수준으로 맞춰진다"],
          ["allows the product to be traced","제품 추적을 가능하게 한다"],
          ["highly mechanised","고도로 기계화된"]
        ],
        structure:["도입: 몇 단계 공정인지","본문 1: 채취→여과→살균→미네랄 조정","본문 2: 병 세척→충전→라벨→팔레트→배송","마무리: 기계화·위생이라는 전체 특징"]
      }
    ],
    rubric:[
      ["Task Achievement","도입에서 무엇을 요약하는지 분명히 밝혔다."],
      ["Task Achievement","Overall(전체 경향)을 도입 다음에 1~2문장으로 제시했다."],
      ["Task Achievement","핵심 수치·단계를 골라 비교하며, 모든 항목을 나열하지는 않았다."],
      ["Task Achievement","150단어 이상이며, 개인 의견이나 원인 추측을 넣지 않았다."],
      ["Coherence & Cohesion","문단이 도입–본문–마무리로 나뉘고, 연결어가 기계적이지 않다."],
      ["Coherence & Cohesion","Overall / whereas / respectively / By 2025 같은 표현을 정확히 썼다."],
      ["Lexical Resource","increase·rise·climb·double·triple 등 변화 동사를 반복 없이 바꿔 썼다."],
      ["Lexical Resource","수치 표현(percentage, proportion, average, respectively)을 정확히 썼다."],
      ["Grammatical Range","시제를 통일했다(과거 데이터=과거, 공정=현재수동)."],
      ["Grammatical Range","복문(while, whereas, before, once)을 2개 이상 사용했다."],
      ["Grammatical Range","관사·전치사·복수형 오류가 거의 없다."],
      ["길이·시간","20분 안에 150단어 이상을 채웠다."]
    ]
  },
  task2: {
    label:"Task 2 · 에세이 (의견·토론·문제해결)",
    minutes:40, minWords:250,
    prompts:[
      {
        id:"t2p1",
        title:"Opinion — universities and employment",
        instruction:"Some people believe that universities should only offer courses that lead directly to employment. To what extent do you agree or disagree? Write at least 250 words.",
        model:`It is sometimes argued that universities should restrict themselves to courses that lead directly to employment. While I agree that graduates need marketable skills, I believe that limiting higher education in this way would harm both students and the economy.

The strongest argument for vocational focus is financial. Tuition is expensive, and students reasonably expect a degree to improve their job prospects. In countries where graduate unemployment is high, it is understandable that politicians want universities to prioritise engineering, medicine and computer science over subjects with less obvious commercial value. Employers, too, complain that graduates lack practical skills, which suggests that closer links between universities and industry would be beneficial.

However, restricting universities to immediately useful subjects misunderstands how innovation works. Many of the industries that now dominate the economy — artificial intelligence, biotechnology, renewable energy — grew out of research that had no obvious commercial purpose when it began. A society that funds only what is currently profitable risks losing the discoveries that will matter in twenty years. Furthermore, degrees in history, philosophy or literature develop critical thinking and communication, abilities that employers consistently rank highly and that a narrow technical training does not necessarily provide.

A more sensible approach is to combine both goals: universities should embed internships, data literacy and communication training in every course, while keeping space for curiosity-driven research. In this way, graduates leave with employable skills without the institution abandoning its wider purpose.

In conclusion, although employability must be taken seriously, universities should not be reduced to training centres. Their value lies precisely in preparing people for jobs that do not yet exist.`,
        keys:[
          ["It is sometimes argued that","~라는 주장이 있다"],
          ["marketable skills","시장에서 통하는 기술"],
          ["vocational focus","직업 중심 접근"],
          ["misunderstands how innovation works","혁신의 작동 방식을 오해한다"],
          ["no obvious commercial purpose","뚜렷한 상업적 목적이 없는"],
          ["critical thinking","비판적 사고"],
          ["curiosity-driven research","호기심 주도 연구"],
          ["should not be reduced to","~로 축소되어서는 안 된다"]
        ],
        structure:["도입: 논제 바꿔 쓰기 + 입장","본문1: 반대 입장의 가장 강한 근거 인정","본문2: However + 내 입장 2가지 근거(혁신·전이가능 기술)","본문3: 절충안(대안)","결론: 입장 재진술"]
      },
      {
        id:"t2p2",
        title:"Discussion — when to start a foreign language",
        instruction:"Some people think children should start learning a foreign language at primary school, while others believe it is better to begin at secondary school. Discuss both views and give your own opinion. Write at least 250 words.",
        model:`The age at which children should begin studying a foreign language is a matter of continuing debate. Some favour an early start in primary school, while others argue that secondary school is more appropriate. In my view, an early start is preferable, provided that lessons are enjoyable rather than exam-focused.

Those who support starting at secondary school point to efficiency. Younger children learn slowly in terms of vocabulary and grammar, and many forget what they are taught if lessons are infrequent. Resources may be better spent on older students, who can understand grammatical rules, study independently and appreciate why the language matters for their future careers. In addition, primary teachers are often not specialists, so the quality of early instruction can be poor.

Supporters of an early start, however, emphasise pronunciation. Children who begin before puberty are far more likely to acquire a native-like accent, because their ears are still sensitive to sounds that adults find difficult to distinguish. Early exposure also builds confidence: a child who has sung songs and played games in English for six years is unlikely to be frightened of speaking it at fifteen. Motivation tends to be higher, too, when the language is presented as play rather than as a subject to be examined.

On balance, I believe the benefits of an early start outweigh the drawbacks, but only if the approach is right. Thirty minutes a day of songs, stories and simple conversation is far more valuable than two hours of grammar drills, and continuity between primary and secondary school is essential.

In conclusion, although secondary school can teach a language more systematically, primary school offers a unique window for pronunciation and confidence that is difficult to recover later.`,
        keys:[
          ["a matter of continuing debate","계속되는 논쟁거리"],
          ["point to efficiency","효율성을 근거로 든다"],
          ["acquire a native-like accent","원어민 같은 억양을 습득하다"],
          ["sensitive to sounds","소리에 민감한"],
          ["builds confidence","자신감을 키운다"],
          ["On balance","모든 점을 고려하면"],
          ["outweigh the drawbacks","단점보다 크다"],
          ["continuity between","~사이의 연계성"]
        ],
        structure:["도입: 논쟁 소개+내 입장(조건부)","본문1: secondary school 찬성 근거","본문2: primary school 찬성 근거","본문3: 절충·조건(수업 방식)","결론: 입장 재진술"]
      },
      {
        id:"t2p3",
        title:"Problem–solution — traffic congestion",
        instruction:"In many cities, traffic congestion is becoming a serious problem. What are the causes of this problem and what measures could be taken to solve it? Write at least 250 words.",
        model:`Traffic congestion has become a defining problem of the modern city, costing commuters hours each week and contributing to air pollution. This essay will examine why congestion has worsened and what cities can realistically do about it.

The first cause is the sheer growth in car ownership. As incomes rise, a car becomes affordable for households that previously relied on public transport, and in many cities the road network has not expanded at the same rate. A second cause is urban sprawl: when housing is built far from employment centres, journeys become longer and more dependent on private vehicles. Poorly designed public transport compounds the problem, since people will not abandon their cars if buses are slow and infrequent.

Several measures can be effective, but they work best in combination. Investment in reliable, frequent public transport is essential, particularly fast rail or bus lanes that make commuting by bus quicker than driving. Congestion charging has reduced traffic in central London and Stockholm, although it requires alternatives to be in place first, otherwise it simply penalises poorer drivers. Urban planning can also help: mixed-use development, where homes, offices and shops are close together, shortens journeys and makes walking and cycling realistic. Finally, flexible working hours and remote work reduce the peak, spreading demand across the day.

In conclusion, congestion is caused mainly by rising car ownership, sprawling cities and inadequate public transport. The most effective response is not a single measure but a package: better buses and trains, road pricing where alternatives exist, and planning that reduces the need to travel at all.`,
        keys:[
          ["a defining problem","대표적인 문제"],
          ["sheer growth in car ownership","자동차 보유의 급격한 증가"],
          ["urban sprawl","도시의 무분별한 확장"],
          ["compounds the problem","문제를 악화시킨다"],
          ["work best in combination","함께 쓸 때 가장 효과적이다"],
          ["congestion charging","혼잡 통행료"],
          ["mixed-use development","복합 용도 개발"],
          ["reduce the peak","혼잡 시간대 수요를 줄이다"]
        ],
        structure:["도입: 문제 심각성+이 글의 구성 예고","본문1: 원인 3가지(차량 증가·스프롤·대중교통 부족)","본문2: 해결책 4가지+조건(조합)","결론: 원인·해결 요약+통합 패키지"]
      }
    ],
    rubric:[
      ["Task Response","질문 유형(의견/토론/문제해결)에 맞는 구조로 답했다."],
      ["Task Response","입장이 처음부터 끝까지 일관되고, 결론에서 분명히 밝혔다."],
      ["Task Response","근거를 2개 이상 제시하고, 각각 이유·예시로 확장했다."],
      ["Task Response","반대 입장도 공정하게 다루고 반박했다."],
      ["Task Response","250단어 이상이며, 질문의 모든 부분에 답했다."],
      ["Coherence & Cohesion","문단마다 하나의 중심 생각만 담았다."],
      ["Coherence & Cohesion","However / Furthermore / On balance 같은 연결어를 자연스럽게 썼다."],
      ["Lexical Resource","주제 어휘(employability, congestion, exposure 등)를 정확히 썼다."],
      ["Lexical Resource","같은 단어 반복을 동의어로 바꿨다(children → young learners)."],
      ["Grammatical Range","관계절·조건절·분사구문 등 복문을 다양하게 썼다."],
      ["Grammatical Range","문법 실수가 의미 전달을 방해하지 않는다."],
      ["길이·시간","40분 안에 250단어 이상을 채웠다."]
    ]
  },
  bandGuide:[
    ["Band 7.0 Writing 기준","• Task Response: 모든 부분에 답하고 입장이 분명\n• Coherence: 논리적 흐름, 연결어 자연스러움\n• Lexical: 덜 흔한 어휘를 유연하게, 간혹 부정확\n• Grammar: 복문을 다양하게, 오류는 의미를 방해하지 않음"],
    ["7.0 vs 6.5 차이","6.5는 주제 관련 어휘가 부족하거나 문단 구성이 느슨함. 7.0은 '왜 그런가'를 두 문장 이상으로 설명하고, 반대 입장을 반박까지 한다."],
    ["시험장 팁","Task 2를 먼저 쓰고(40분) Task 1(20분)으로 돌아오면 점수 비중이 큰 Task 2에 집중할 수 있다. 도입 1문장, 결론 1문장은 시간을 아끼고 본문에 쓰자."]
  ]
};
