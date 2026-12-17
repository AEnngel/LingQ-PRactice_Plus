/* IELTS Listening — Part 1~4 (실전 4파트 · 총 24문항) */
window.IELTS_LISTENING = {
  intro: "실제 시험과 같은 4파트 구성입니다. 각 파트 오디오를 듣고 답을 고른 뒤 [채점]을 누르세요. 대본·한국어 뜻은 채점 후에 열어 확인하는 것이 실전에 좋습니다.",
  parts: [
    {
      id:"l1", no:1, kind:"일상 대화 · 예약 문의 (Form completion)",
      title:"Westbrook Leisure Centre — membership enquiry",
      audio:"https://raw.githubusercontent.com/AEnngel/LQ-file/main/plus-audio/ielts/audio/l1.mp3", minutes:10, qStart:1,
      tip:"Part 1은 두 사람의 일상 대화입니다. 이름·숫자·시간은 한 번만 말하거나 다시 고쳐 말하므로, 들으면서 바로 적어 두세요. 답은 보통 1~2단어 또는 숫자입니다.",
      form:[
        {label:"Membership type", value:"Full membership"},
        {label:"Surname", q:"L1Q1", hint:"철자까지 확인"},
        {label:"Joining fee", q:"L1Q2", hint:"£"},
        {label:"Cost for twelve months in advance", q:"L1Q3", hint:"£"},
        {label:"Weekday opening time", q:"L1Q4", hint:"예: 6.30"},
        {label:"Members' car park on Mill Road", q:"L1Q5", hint:"___ car park"},
        {label:"Induction: Saturday 14th at", q:"L1Q6", hint:"시간"}
      ],
      script:[
        ["Receptionist","Good morning, Westbrook Leisure Centre. How can I help you?","좋은 아침입니다, 웨스트브룩 레저센터입니다. 무엇을 도와드릴까요?"],
        ["Caller","Hello. I'd like to ask about membership for the new year, please.","안녕하세요. 새해 회원권에 대해 문의하고 싶습니다."],
        ["Receptionist","Of course. Could I take your name first?","물론이죠. 성함부터 여쭤봐도 될까요?"],
        ["Caller","It's Daniel Whitfield. That's W-H-I-T-F-I-E-L-D.","대니얼 휫필드입니다. W-H-I-T-F-I-E-L-D요."],
        ["Receptionist","Thank you, Mr Whitfield. Are you interested in the full membership or just the pool?","감사합니다, 휫필드 씨. 전체 회원권에 관심이 있으신가요, 아니면 수영장만요?"],
        ["Caller","The full one, I think. How much does it cost?","전체로 할까 합니다. 얼마인가요?"],
        ["Receptionist","It's forty-two pounds a month for adults, and there's a joining fee of twenty-five pounds.","성인은 한 달에 42파운드이고, 가입비가 25파운드 있습니다."],
        ["Caller","Is there a discount if I pay for a year?","1년치를 내면 할인이 있나요?"],
        ["Receptionist","Yes. If you pay for twelve months in advance, it's four hundred and fifty pounds.","네. 12개월분을 미리 내시면 450파운드입니다."],
        ["Caller","That's worth it. And what time do you open?","그 정도면 괜찮네요. 몇 시에 문을 여나요?"],
        ["Receptionist","Half past six on weekdays, and eight o'clock at weekends. We close at ten every evening.","평일은 6시 30분, 주말은 8시입니다. 매일 저녁 10시에 닫습니다."],
        ["Caller","Good. Is there parking at the centre?","좋네요. 센터에 주차장이 있나요?"],
        ["Receptionist","There's a small car park, but members usually use the multi-storey car park on Mill Road. We validate your ticket at reception.","작은 주차장이 있지만 회원들은 보통 밀 로드의 다층 주차장을 이용합니다. 접수처에서 주차권을 확인해 드립니다."],
        ["Caller","Do you run swimming lessons for adults?","성인 수영 강습도 하나요?"],
        ["Receptionist","We do. Beginners' classes are on Tuesday evenings at seven, but there's a waiting list at the moment.","네. 초급반은 화요일 저녁 7시인데, 지금은 대기 명단이 있습니다."],
        ["Caller","That's fine. Can I book an induction?","괜찮습니다. 오리엔테이션을 예약할 수 있나요?"],
        ["Receptionist","Yes — the next one is Saturday the fourteenth at ten fifteen. Please bring a photo and proof of address.","네, 다음 일정은 14일 토요일 10시 15분입니다. 사진과 주소 증빙을 가져오세요."],
        ["Caller","Perfect. I'll see you then.","좋습니다. 그때 뵙겠습니다."]
      ],
      keyExpr:[
        ["joining fee","가입비","[강]조이닝 f피-"],
        ["pay for twelve months in advance","12개월분을 미리 내다","[강]페이 f포 [강]트웰v [강]먼쓰 인 어드[강]v반스"],
        ["validate your ticket","주차권을 확인해 주다","[강]v밸리데이트 유어 [강]티킷"],
        ["waiting list","대기 명단","[강]웨이팅 [강]리스트"],
        ["proof of address","주소 증빙","f프루-f 어v 어[강]드레스"],
        ["induction","(시설) 오리엔테이션","인[강]덕션"]
      ],
      questions:[
        {id:"L1Q1", no:1, type:"blank", prompt:"Surname: ______", answer:["whitfield"], explain:"W-H-I-T-F-I-E-L-D로 철자를 불러 줍니다."},
        {id:"L1Q2", no:2, type:"blank", prompt:"Joining fee: £______", answer:["25","twenty five","twenty-five","25 pounds"], explain:"'a joining fee of twenty-five pounds' — 25파운드."},
        {id:"L1Q3", no:3, type:"blank", prompt:"Cost if paid for twelve months in advance: £______", answer:["450","four hundred and fifty","450 pounds"], explain:"'twelve months in advance, it's four hundred and fifty pounds' — 450파운드."},
        {id:"L1Q4", no:4, type:"blank", prompt:"Weekday opening time: ______", answer:["6.30","6:30","630","half past six","6.30 am"], explain:"'Half past six on weekdays' — 평일 6시 30분."},
        {id:"L1Q5", no:5, type:"blank", prompt:"Members' car park: ______ car park on Mill Road", answer:["multi-storey","multi storey","multistorey","multi-story","multi story"], explain:"'the multi-storey car park on Mill Road' — 밀 로드의 다층 주차장."},
        {id:"L1Q6", no:6, type:"blank", prompt:"Induction: Saturday 14th at ______", answer:["10.15","10:15","1015","ten fifteen","10.15 am"], explain:"'Saturday the fourteenth at ten fifteen' — 10시 15분."}
      ]
    },
    {
      id:"l2", no:2, kind:"일상 독백 · 시설 안내 (MCQ + Matching)",
      title:"Greenfield Community Garden — volunteer introduction",
      audio:"https://raw.githubusercontent.com/AEnngel/LQ-file/main/plus-audio/ielts/audio/l2.mp3", minutes:10, qStart:7,
      tip:"Part 2는 한 사람의 독백입니다. 질문에 나온 표현이 그대로 들리지 않고 바꿔 말해 주는 경우가 많으니, 의미로 연결하세요.",
      script:[
        ["Coordinator","Welcome, everyone, to Greenfield Community Garden. I'm Kate, one of the volunteer coordinators.","여러분, 그린필드 공동체 정원에 오신 것을 환영합니다. 저는 자원봉사 코디네이터 중 한 명인 케이트입니다."],
        ["Coordinator","Before we walk round, a little history. This site was a railway yard until the 1980s, and for twenty years it was simply waste ground.","둘러보기 전에 간단한 역사를 말씀드리죠. 이곳은 1980년대까지 철도 야드였고, 그 뒤 20년 동안은 그냥 버려진 땅이었습니다."],
        ["Coordinator","A local school started a small vegetable plot here in 2004, and the garden grew from that.","2004년 지역 학교가 이곳에 작은 채소밭을 만들었고, 정원은 거기서 시작됐습니다."],
        ["Coordinator","We're open every day from dawn until dusk, and entrance is free.","우리는 매일 새벽부터 해질녘까지 문을 열고, 입장은 무료입니다."],
        ["Coordinator","Volunteer sessions run on Wednesdays and Saturdays, from nine until one. Tools and gloves are provided, so you only need sturdy shoes.","자원봉사 모임은 수요일과 토요일 9시부터 1시까지입니다. 도구와 장갑은 제공되니, 튼튼한 신발만 있으면 됩니다."],
        ["Coordinator","Now, the areas. First, the herb garden beside the gate. It's small, but it's where our children's workshops take place on Sunday mornings.","이제 구역을 소개합니다. 먼저 입구 옆 허브 정원입니다. 작지만 일요일 아침 어린이 워크숍이 열리는 곳입니다."],
        ["Coordinator","The polytunnel — the long transparent structure — lets us grow plants that need warmth all year round: tomatoes, chillies, aubergines.","긴 비닐 터널인 폴리터널에서는 일 년 내내 따뜻함이 필요한 식물, 토마토·고추·가지를 기릅니다."],
        ["Coordinator","The orchard behind it was planted by pupils from two local primary schools. Each tree carries a label with the child's name.","뒤편 과수원은 지역 초등학교 두 곳의 학생들이 심었습니다. 나무마다 아이 이름표가 붙어 있습니다."],
        ["Coordinator","The pond is our quiet corner. There are benches where you can sit and read, and we ask visitors not to feed the ducks, because bread makes them ill.","연못은 우리의 조용한 공간입니다. 앉아서 책을 읽을 수 있는 벤치가 있고, 빵이 오리를 병들게 하니 먹이를 주지 말아 달라고 부탁합니다."],
        ["Coordinator","Finally, the compost area at the back, where garden waste is turned into soil for the beds.","마지막으로 뒤쪽 퇴비장에서는 정원 쓰레기가 밭 흙으로 바뀝니다."],
        ["Coordinator","If you'd like to help, sign up at the cabin. We also have a small café, open Tuesday to Sunday — it's closed on Mondays.","도움을 주고 싶으시면 오두막에서 신청하세요. 작은 카페도 있는데 화요일부터 일요일까지 열고, 월요일은 쉽니다."],
        ["Coordinator","Any questions, come and find me. Enjoy your visit.","질문이 있으면 저를 찾아오세요. 즐거운 방문 되세요."]
      ],
      keyExpr:[
        ["waste ground","버려진 땅, 공터","[강]웨이스트 [강]그라운드"],
        ["from dawn until dusk","새벽부터 해질녘까지","f프롬 [강]돈 언[강]틸 [강]더스크"],
        ["sturdy shoes","튼튼한 신발","[강]스터-디 [강]슈-즈"],
        ["polytunnel","비닐 온실(터널형)","[강]폴리터널"],
        ["orchard","과수원","[강]오-처드"],
        ["compost","퇴비","[강]컴포스트"]
      ],
      questions:[
        {id:"L2Q7", no:7, type:"mcq", prompt:"What was the site used for before it became a garden?",
         options:["A school playground","A railway yard","A private garden"], answer:1, explain:"'This site was a railway yard until the 1980s' — 철도 야드였습니다."},
        {id:"L2Q8", no:8, type:"mcq", prompt:"When do volunteer sessions take place?",
         options:["Every morning","On Wednesdays and Saturdays","Only in summer"], answer:1, explain:"'Volunteer sessions run on Wednesdays and Saturdays' — 수요일·토요일."},
        {id:"L2Q9", no:9, type:"match", prompt:"This area is used for plants that need warmth all year round.", options:["A. herb garden","B. polytunnel","C. orchard","D. pond","E. compost area"], answer:"B",
         explain:"'plants that need warmth all year round'는 폴리터널 설명과 일치합니다."},
        {id:"L2Q10", no:10, type:"match", prompt:"Visitors are asked not to feed the birds here.", options:["A. herb garden","B. polytunnel","C. orchard","D. pond","E. compost area"], answer:"D",
         explain:"연못에서 오리에게 먹이를 주지 말라고 합니다."},
        {id:"L2Q11", no:11, type:"match", prompt:"Fruit trees here were planted by local schoolchildren.", options:["A. herb garden","B. polytunnel","C. orchard","D. pond","E. compost area"], answer:"C",
         explain:"과수원은 지역 초등학생들이 심었습니다."},
        {id:"L2Q12", no:12, type:"match", prompt:"Garden waste is turned into soil here.", options:["A. herb garden","B. polytunnel","C. orchard","D. pond","E. compost area"], answer:"E",
         explain:"퇴비장에서 정원 쓰레기가 흙이 됩니다."}
      ]
    },
    {
      id:"l3", no:3, kind:"학술 토론 · 학생·교수 대화 (MCQ)",
      title:"Tutorial: planning a presentation on food waste",
      audio:"https://raw.githubusercontent.com/AEnngel/LQ-file/main/plus-audio/ielts/audio/l3.mp3", minutes:10, qStart:13,
      tip:"Part 3은 2~3명이 토론합니다. 누가 어떤 의견을 냈는지, 교수·튜터가 무엇을 권했는지 구분해서 들으세요.",
      script:[
        ["Tutor","So, Maya, Tom — how is the food waste presentation coming along?","마야, 톰 — 음식물 쓰레기 발표는 어떻게 되어 가나요?"],
        ["Maya","Slowly. We've got the supermarket data, but only two of the three chains would talk to us.","천천히요. 슈퍼마켓 자료는 구했지만 세 체인 중 두 곳만 인터뷰에 응했어요."],
        ["Tom","The third one said their figures were confidential.","세 번째 곳은 수치가 기밀이라고 했습니다."],
        ["Tutor","That's common. Have you looked at the city council's household waste report? It's published every year.","흔한 일이에요. 시의회의 가정 폐기물 보고서는 봤나요? 매년 나옵니다."],
        ["Maya","No, I didn't know about it. That would help with the background.","몰랐어요. 배경 설명에 도움이 되겠네요."],
        ["Tutor","It's on their website under environment. Now, why did you choose food waste?","환경 항목 아래에 있습니다. 그런데 왜 음식물 쓰레기를 골랐나요?"],
        ["Tom","We read an article about how much bread is thrown away, and it surprised us both.","빵이 얼마나 버려지는지에 관한 기사를 읽었는데, 둘 다 놀랐어요."],
        ["Maya","My grandmother's habit of using every scrap got me interested too, but the article was the starting point.","할머니가 남은 재료를 하나도 안 버리는 습관도 흥미를 갖게 했지만, 시작은 그 기사였어요."],
        ["Tutor","Good. What has been the hardest part?","좋아요. 가장 어려웠던 부분은 뭐였나요?"],
        ["Tom","Honestly, deciding what to focus on. Supermarkets, households, restaurants — there's too much.","솔직히 초점을 정하는 것요. 슈퍼마켓, 가정, 식당 — 너무 많아요."],
        ["Maya","And the questionnaire took ages to write. We tested it on four friends and rewrote half the questions.","설문지 작성도 오래 걸렸어요. 친구 네 명에게 해 보고 절반을 다시 썼습니다."],
        ["Tutor","Testing it was wise. How many responses do you have?","해 본 건 현명했어요. 응답은 몇 개나 받았나요?"],
        ["Maya","Sixty-two so far, mostly students.","지금까지 62개요, 대부분 학생이에요."],
        ["Tutor","Fine for a small project. For the supermarket figures, I'd use the council data and say clearly that one chain declined to provide numbers.","작은 프로젝트로는 충분해요. 슈퍼마켓 수치는 시의회 자료를 쓰고, 한 체인이 수치 제공을 거부했다고 분명히 밝히세요."],
        ["Tom","OK. Should we estimate the missing figures?","알겠습니다. 빠진 수치를 추정할까요?"],
        ["Tutor","No — don't estimate. Just describe what you have.","아니요, 추정하지 마세요. 가진 것만 서술하세요."],
        ["Maya","I'll finish the introduction this week, then.","그럼 이번 주에 서론을 끝낼게요."],
        ["Tom","And I'll do the graphs. When is the presentation — Thursday?","저는 그래프를 만들게요. 발표가 목요일인가요?"],
        ["Tutor","It's Friday at two, in the small lecture room. I've put the schedule online.","금요일 2시, 작은 강의실입니다. 일정은 온라인에 올려 두었어요."]
      ],
      keyExpr:[
        ["come along","진행되다, 되어 가다","[강]컴 어[강]롱"],
        ["confidential","기밀의","컨f피[강]덴셜"],
        ["starting point","출발점","[강]스타-팅 [강]포인트"],
        ["take ages","오래 걸리다","[강]테이크 [강]에이지즈"],
        ["decline to provide","제공을 거부하다","디[강]클라인 투 프러[강]v아이드"],
        ["estimate","추정하다","[강]에스티메이트"]
      ],
      questions:[
        {id:"L3Q13", no:13, type:"mcq", prompt:"Why did the students choose to study food waste?",
         options:["A family habit they shared","An article they had read","A lecture they had attended"], answer:1, explain:"'We read an article … the article was the starting point' — 기사가 계기였습니다."},
        {id:"L3Q14", no:14, type:"mcq", prompt:"What did the students find most difficult?",
         options:["Getting permission to interview staff","Deciding how narrow the topic should be","Writing the questionnaire in English"], answer:1, explain:"'deciding what to focus on … there's too much' — 초점을 좁히는 일이 가장 어려웠습니다."},
        {id:"L3Q15", no:15, type:"mcq", prompt:"What did the students do with their questionnaire?",
         options:["They shortened it.","They tried it out on friends.","They translated it."], answer:1, explain:"'We tested it on four friends and rewrote half the questions' — 친구들에게 시험해 봤습니다."},
        {id:"L3Q16", no:16, type:"mcq", prompt:"What does the tutor advise about the missing supermarket figures?",
         options:["Use council data and explain the gap","Estimate them from the other chains","Ask the third chain again"], answer:0, explain:"'use the council data and say clearly that one chain declined to provide numbers' / 'don't estimate' — 시의회 자료를 쓰고 거부 사실을 밝히라고 했습니다."},
        {id:"L3Q17", no:17, type:"mcq", prompt:"What will Tom do next?",
         options:["Write the introduction","Prepare the graphs","Contact the council"], answer:1, explain:"'And I'll do the graphs' — 톰은 그래프를 맡았습니다."},
        {id:"L3Q18", no:18, type:"mcq", prompt:"When is the presentation?",
         options:["Thursday at two","Friday at two","Tuesday at four"], answer:1, explain:"'It's Friday at two' — 금요일 2시입니다."}
      ]
    },
    {
      id:"l4", no:4, kind:"학술 강의 · 노트 완성 (Note completion)",
      title:"Lecture: the urban heat island",
      audio:"https://raw.githubusercontent.com/AEnngel/LQ-file/main/plus-audio/ielts/audio/l4.mp3", minutes:10, qStart:19,
      tip:"Part 4는 한 사람의 강의입니다. 노트의 빈칸은 대부분 명사·형용사·숫자 한 단어이며, 강의가 같은 말을 바꿔 반복합니다.",
      notes:[
        {text:"Dark surfaces such as asphalt absorb heat during the day and release ", q:"L4Q19", post:" slowly after sunset."},
        {text:"On a still night a city centre can be ", q:"L4Q20", post:" degrees warmer than a nearby village."},
        {text:"The people most at risk in a heatwave are the ", q:"L4Q21", post:"."},
        {text:"Trees cool the air through shade and ", q:"L4Q22", post:" from their leaves."},
        {text:"Green roofs hold rainwater, which reduces ", q:"L4Q23", post:" and the risk of flooding."},
        {text:"Reflective roofs can lower surface temperatures by ", q:"L4Q24", post:" degrees or more."}
      ],
      script:[
        ["Lecturer","Good afternoon. Today I want to explain why cities are consistently warmer than the countryside around them — a phenomenon known as the urban heat island.","안녕하세요. 오늘은 도시가 주변 시골보다 늘 더 따뜻한 이유, 이른바 도시 열섬 현상을 설명하겠습니다."],
        ["Lecturer","The effect is easy to measure: on a still, clear night, the centre of a large city can be several degrees warmer than a nearby village.","측정은 쉽습니다. 바람 없이 맑은 밤, 큰 도시 중심가는 인근 마을보다 몇 도 더 따뜻합니다."],
        ["Lecturer","The causes are partly obvious. Dark surfaces — asphalt, concrete, rooftops — absorb heat during the day and release it slowly after sunset.","원인은 일부 분명합니다. 아스팔트·콘크리트·지붕 같은 어두운 표면은 낮 동안 열을 흡수해 해 진 뒤 천천히 내놓습니다."],
        ["Lecturer","Buildings also trap warmth between them, and vehicles and air conditioners add heat directly.","건물들은 사이에 열을 가두고, 차량과 에어컨은 열을 직접 더합니다."],
        ["Lecturer","The result is not trivial. In a heatwave the difference can reach seven degrees, and that is enough to affect health.","결과는 가볍지 않습니다. 폭염에는 차이가 7도까지 벌어지고, 이는 건강에 영향을 줄 만한 수준입니다."],
        ["Lecturer","The people most at risk are the elderly, especially those living alone on upper floors.","가장 위험한 사람은 노인, 특히 위층에 혼자 사는 노인입니다."],
        ["Lecturer","Cities are responding in several ways. One is to increase vegetation: street trees, parks and green roofs.","도시들은 여러 방식으로 대응합니다. 하나는 가로수·공원·녹색 지붕처럼 식생을 늘리는 것입니다."],
        ["Lecturer","Trees cool the air in two ways — they provide shade, and they cool it through evaporation from their leaves.","나무는 두 가지로 공기를 식힙니다. 그늘을 만들고, 잎에서의 증발을 통해 식힙니다."],
        ["Lecturer","Green roofs have an extra benefit: they hold rainwater, which reduces runoff and the risk of flooding.","녹색 지붕은 추가 이점이 있습니다. 빗물을 붙잡아 유출수와 홍수 위험을 줄입니다."],
        ["Lecturer","Another approach is to change the colour of the city. Painting roofs white, or using reflective materials, can lower surface temperatures by twenty degrees or more.","또 다른 방법은 도시의 색을 바꾸는 것입니다. 지붕을 흰색으로 칠하거나 반사 소재를 쓰면 표면 온도를 20도 이상 낮출 수 있습니다."],
        ["Lecturer","Some cities have gone further. In Singapore, planners require new buildings to include sky gardens, and the city measures the effect street by street.","더 나아간 도시도 있습니다. 싱가포르는 새 건물에 하늘 정원을 의무화하고, 거리마다 효과를 측정합니다."],
        ["Lecturer","There are limits, of course. Planting trees takes time and money, and not every street has room.","물론 한계가 있습니다. 나무 심기는 시간과 돈이 들고, 모든 거리에 공간이 있는 것도 아닙니다."],
        ["Lecturer","But the evidence is clear: the cheapest and most effective measures are usually the simplest — shade, water and light-coloured surfaces.","하지만 증거는 분명합니다. 가장 싸고 효과적인 수단은 대개 가장 단순합니다. 그늘, 물, 밝은 색 표면입니다."],
        ["Lecturer","Next week we'll look at how one city, Melbourne, put these ideas into practice.","다음 주에는 멜버른이 이 아이디어를 실제로 어떻게 적용했는지 보겠습니다."]
      ],
      keyExpr:[
        ["urban heat island","도시 열섬","[강]어-번 [강]히-트 [강]아일랜드"],
        ["still night","바람 없는 밤","[강]스틸 [강]나이트"],
        ["trap warmth","열을 가두다","[강]트랩 [강]워-름쓰"],
        ["vegetation","식생, 초목","v베저[강]테이션"],
        ["evaporation","증발","이v배퍼[강]레이션"],
        ["runoff","(빗물) 유출수","[강]런오f"],
        ["reflective","반사하는","리[강]f렉티v"]
      ],
      questions:[
        {id:"L4Q19", no:19, type:"blank", prompt:"Dark surfaces absorb heat and release ______ slowly after sunset.", answer:["heat"], explain:"'absorb heat … and release it slowly' — 열(heat)을 방출합니다."},
        {id:"L4Q20", no:20, type:"blank", prompt:"In a heatwave the difference can reach ______ degrees.", answer:["seven","7"], explain:"'the difference can reach seven degrees' — 7도."},
        {id:"L4Q21", no:21, type:"blank", prompt:"The people most at risk are the ______.", answer:["elderly"], explain:"'The people most at risk are the elderly' — 노인."},
        {id:"L4Q22", no:22, type:"blank", prompt:"Trees cool the air through shade and ______.", answer:["evaporation"], explain:"'they cool it through evaporation from their leaves' — 증발."},
        {id:"L4Q23", no:23, type:"blank", prompt:"Green roofs reduce ______ and the risk of flooding.", answer:["runoff","run-off"], explain:"'they hold rainwater, which reduces runoff' — 유출수."},
        {id:"L4Q24", no:24, type:"blank", prompt:"Reflective roofs can lower surface temperatures by ______ degrees or more.", answer:["twenty","20"], explain:"'lower surface temperatures by twenty degrees or more' — 20도."}
      ]
    }
  ]
};
