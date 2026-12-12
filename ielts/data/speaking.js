/* IELTS Speaking — Part 1 · Part 2 · Part 3 (Band 7.0 모범 답변) */
window.IELTS_SPEAKING = {
  intro: "질문 MP3를 듣고 실제로 말해 보세요. Part 1은 3~4문장, Part 2는 1분 준비 후 2분, Part 3은 이유+예시로 4~5문장이 Band 7.0의 기본형입니다. 마이크로 녹음해 다시 들으며 모범 답변과 비교해 보세요.",
  parts: [
    {
      id:"s1", no:1, label:"Part 1 · 일상 인터뷰", timer:40,
      tip:"Part 1은 4~5분간 일상 질문 3개 토픽(약 12문항)이 이어집니다. 한 문장으로 끝내지 말고 '답 + 이유/예시'로 2~4문장.",
      topics:[
        {name:"Work & Study", questions:[
          {id:"S1Q1", audio:"audio/s1-1.mp3", q:"Do you work or are you a student?",
           model:"I'm a teacher — I teach Korean to international students, mostly adults who have moved here for work or study. It's a job I chose deliberately, because I enjoy explaining things and watching someone suddenly understand a grammar point. The classes are small, which makes it possible to give everyone attention.",
           ko:"저는 선생님입니다. 외국인 학생들에게 한국어를 가르치는데, 주로 일이나 공부 때문에 이곳에 온 성인들입니다. 일부러 선택한 직업인데, 설명하는 일과 누군가 갑자기 문법을 이해하는 순간을 보는 게 좋기 때문입니다. 반이 작아서 모두에게 관심을 줄 수 있습니다.",
           pron:"아임 어 티처 — 아이 티치 코리언 투 인터내셔널 스튜던츠",
           keys:[["I'm a teacher","저는 교사입니다"],["chose deliberately","일부러 선택했다"],["watching someone suddenly understand","누군가 갑자기 이해하는 것을 지켜보는 것"]]},
          {id:"S1Q2", audio:"audio/s1-2.mp3", q:"What do you enjoy most about your work?",
           model:"I enjoy the moment when something clicks. Adult learners often arrive convinced that Korean is impossible, and after a few weeks they're ordering food or joking with colleagues. I also like the variety, because no two classes are the same. The only downside is the paperwork at the end of term.",
           ko:"뭔가 딱 이해되는 순간이 좋습니다. 성인 학습자들은 한국어가 불가능하다고 확신한 채 오는 경우가 많은데, 몇 주 지나면 음식을 주문하거나 동료와 농담을 합니다. 반마다 다르다는 점도 좋아합니다. 유일한 단점은 학기 말 서류 작업입니다.",
           pron:"아이 인조이 더 모먼트 웬 썸띵 클릭스",
           keys:[["when something clicks","뭔가 딱 이해되는 순간"],["arrive convinced that","~라고 확신한 채 오다"],["the only downside is","유일한 단점은"]]},
          {id:"S1Q3", audio:"audio/s1-3.mp3", q:"Would you like to change anything about your job?",
           model:"I'd probably reduce the number of evening classes. Teaching until nine o'clock is exhausting, and I'm not at my best then. If I could, I'd teach in the mornings and spend the afternoons preparing materials. On the whole, though, I wouldn't change the job itself.",
           ko:"저녁 수업 수를 줄이고 싶습니다. 9시까지 가르치면 지치고, 그 시간엔 컨디션이 좋지 않습니다. 가능하면 아침에 가르치고 오후에는 자료를 준비하고 싶습니다. 그래도 전반적으로 직업 자체를 바꾸고 싶지는 않습니다.",
           pron:"아이드 프라버블리 리듀스 더 넘버 오브 이브닝 클래스스",
           keys:[["reduce the number of","~의 수를 줄이다"],["I'm not at my best then","그때는 컨디션이 좋지 않다"],["On the whole","전반적으로"]]},
          {id:"S1Q4", audio:"audio/s1-4.mp3", q:"How do you usually spend your evenings?",
           model:"Most evenings I cook something simple and study a language — at the moment Portuguese, though I'm still a beginner. After that I read for half an hour, which is the only time of day when nobody needs anything from me. I try to be in bed before midnight, because I'm useless if I don't sleep well.",
           ko:"대부분의 저녁에는 간단히 요리하고 언어를 공부합니다. 지금은 포르투갈어인데 아직 초급입니다. 그다음 30분 독서를 하는데, 하루 중 아무도 제게 뭘 요구하지 않는 유일한 시간입니다. 잘 못 자면 아무것도 못 하니 자정 전에 자려고 합니다.",
           pron:"모스트 이브닝즈 아이 쿡 썸띵 심플 앤 스터디 어 랭귀지",
           keys:[["at the moment","현재는"],["the only time of day when","하루 중 ~한 유일한 시간"],["I'm useless if","~하면 아무것도 못 한다"]]}
        ]},
        {name:"Hometown", questions:[
          {id:"S1Q5", audio:"audio/s1-5.mp3", q:"Where is your hometown?",
           model:"I'm from Sangju, a small city in the middle of Korea. It's famous for apples, persimmons and a river that runs through the middle of it. It's quiet, and people still greet strangers in the street, which is something you don't get in Seoul. It's about three hours from the capital by car.",
           ko:"저는 한국 중부의 작은 도시 상주 출신입니다. 사과, 감, 도시를 가로지르는 강으로 유명합니다. 조용하고 사람들이 길에서 낯선 이에게도 인사하는데, 서울에서는 없는 일입니다. 차로 수도에서 세 시간쯤 걸립니다.",
           pron:"아임 프롬 상주, 어 스몰 시티 인 더 미들 오브 코리아",
           keys:[["is famous for","~로 유명하다"],["runs through the middle of it","그 한가운데를 가로지른다"],["which is something you don't get","~에서는 없는 것"]]},
          {id:"S1Q6", audio:"audio/s1-6.mp3", q:"What is your hometown famous for?",
           model:"Two things, really: apples and traditional markets. The apples are shipped all over the country because the climate suits them, and every autumn there's a festival. The market is less famous with tourists but more important to locals — you can buy almost anything there, and prices are lower than in supermarkets.",
           ko:"두 가지입니다. 사과와 전통 시장이요. 기후가 맞아 사과는 전국으로 팔려 나가고, 가을마다 축제가 열립니다. 시장은 관광객에게 덜 알려졌지만 주민에게 더 중요합니다. 거의 모든 것을 살 수 있고 슈퍼보다 쌉니다.",
           pron:"투 씽즈, 리얼리: 애플즈 앤 트래디셔널 마킷츠",
           keys:[["are shipped all over the country","전국으로 팔려 나가다"],["the climate suits them","기후가 그들에게 맞다"],["more important to locals","주민에게 더 중요하다"]]},
          {id:"S1Q7", audio:"audio/s1-7.mp3", q:"Has your hometown changed in recent years?",
           model:"Yes, quite a lot. The old cinema has gone, and there are more cafés than there used to be, mostly opened by people who moved back from Seoul. The population is still falling, though, and the school my mother taught at has half the students it had twenty years ago.",
           ko:"네, 꽤 많이요. 옛 영화관은 사라졌고, 예전보다 카페가 많아졌는데 대부분 서울에서 돌아온 사람들이 연 것입니다. 그래도 인구는 계속 줄고 있고, 어머니가 가르치던 학교는 20년 전의 절반만 남았습니다.",
           pron:"예스, 콰이트 어 랏",
           keys:[["there used to be","예전에는 ~가 있었다"],["moved back from","~에서 돌아왔다"],["half the students it had","예전의 절반 학생"]]},
          {id:"S1Q8", audio:"audio/s1-8.mp3", q:"Would you like to live there in the future?",
           model:"Possibly, but not yet. It's a good place to raise children and the cost of living is low, but there aren't many jobs for someone with my background. I'd rather return when I'm older, and in the meantime I visit several times a year. My parents would certainly be happy if I did.",
           ko:"아마도요, 하지만 아직은 아닙니다. 아이 키우기 좋고 생활비가 낮지만, 제 배경에 맞는 일자리가 많지 않습니다. 나이가 들면 돌아가고 싶고, 그때까지는 1년에 몇 번 방문합니다. 부모님은 분명 좋아하실 겁니다.",
           pron:"파서블리, 벗 낫 옛",
           keys:[["raise children","아이를 키우다"],["someone with my background","나 같은 배경의 사람"],["I'd rather return when","~할 때 돌아가고 싶다"]]}
        ]},
        {name:"Free time & hobbies", questions:[
          {id:"S1Q9", audio:"audio/s1-9.mp3", q:"What do you do in your free time?",
           model:"I read, and I study languages — that sounds like work, but for me it's genuinely relaxing. I also walk along the river near my flat, usually for about an hour, and listen to a podcast while I'm walking. I'm not very good at doing nothing.",
           ko:"독서를 하고 언어를 공부합니다. 일처럼 들리겠지만 저에게는 정말 쉬는 일입니다. 집 근처 강을 따라 보통 한 시간쯤 걷고, 걸으면서 팟캐스트를 듣습니다. 저는 아무것도 안 하는 걸 잘 못합니다.",
           pron:"아이 리드, 앤 아이 스터디 랭귀지스",
           keys:[["genuinely relaxing","진짜로 쉬는"],["while I'm walking","걷는 동안"],["I'm not very good at doing nothing","아무것도 안 하는 걸 잘 못한다"]]},
          {id:"S1Q10", audio:"audio/s1-10.mp3", q:"Do you prefer spending free time alone or with others?",
           model:"It depends on the day. After teaching all week, I need a couple of hours on my own to recover, so Saturday mornings are usually just me and a book. But I'd find a whole weekend alone depressing, so I nearly always meet friends on Saturday evening.",
           ko:"그날그날 다릅니다. 일주일 내내 가르치고 나면 회복하려면 혼자 두어 시간이 필요해서, 토요일 아침은 보통 저와 책뿐입니다. 하지만 주말 내내 혼자면 우울할 것 같아서 토요일 저녁에는 거의 항상 친구를 만납니다.",
           pron:"잇 디펜즈 온 더 데이",
           keys:[["It depends on the day","그날그날 다르다"],["on my own","혼자서"],["I'd find … depressing","~하면 우울할 것 같다"]]},
          {id:"S1Q11", audio:"audio/s1-11.mp3", q:"Is there a hobby you would like to take up?",
           model:"I'd like to learn the cello, though I suspect I've left it too late. I played the piano as a child and stopped, and I regret it. The cello appeals because the sound is warm and you can play alone without it sounding empty. I've looked at prices, and that's as far as I've got.",
           ko:"첼로를 배우고 싶지만 너무 늦은 것 같습니다. 어릴 때 피아노를 치다 그만둔 걸 후회합니다. 첼로는 소리가 따뜻하고 혼자 연주해도 허전하지 않아 끌립니다. 가격은 알아봤는데 거기까지입니다.",
           pron:"아이드 라이크 투 런 더 첼로",
           keys:[["take up a hobby","취미를 시작하다"],["I've left it too late","너무 늦었다"],["that's as far as I've got","거기까지밖에 못 했다"]]},
          {id:"S1Q12", audio:"audio/s1-12.mp3", q:"How has the way people spend free time changed in your country?",
           model:"Much of it has moved online. People still meet, but they often meet to watch something on a phone, and restaurants are full of people photographing their food. On the other hand, there's been a counter-movement — hiking and camping have become far more popular among younger people, partly because they're cheap.",
           ko:"많은 부분이 온라인으로 옮겨 갔습니다. 여전히 만나지만 휴대폰으로 뭔가를 보려고 만나는 경우가 많고, 식당은 음식 사진 찍는 사람들로 가득합니다. 반면에 반대 흐름도 있습니다. 등산과 캠핑이 젊은 층에서 훨씬 인기를 얻었는데, 일부는 저렴하기 때문입니다.",
           pron:"머치 오브 잇 해즈 무브드 온라인",
           keys:[["has moved online","온라인으로 옮겨 갔다"],["a counter-movement","반대 흐름"],["have become far more popular","훨씬 인기를 얻었다"]]}
        ]}
      ]
    },
    {
      id:"s2", no:2, label:"Part 2 · 큐카드 (1분 준비 + 2분 말하기)", timer:120,
      tip:"1분 동안 키워드 5~6개만 적고, 2분 동안 도입–본문(3요소)–마무리로 말합니다. 모든 항목을 다 말하려 하지 말고 한 가지에 구체적 예시를 붙이면 7.0이 나옵니다.",
      cards:[
        {id:"S2C1", audio:"audio/s2-1.mp3",
         cue:"Describe a person who has influenced you.\nYou should say:\n• who the person is\n• how you know them\n• what they did\nand explain why they influenced you.",
         model:`I'd like to talk about my first teaching mentor, a woman called Ms Park, who trained me when I started teaching Korean about eight years ago.

I met her during my first month at a language institute. I was twenty-five, extremely nervous, and convinced that I had no idea what I was doing in front of a class of adults. She sat at the back of my lessons for two weeks, took notes, and then gave me feedback that was both honest and kind.

What impressed me most was the way she handled mistakes. Instead of telling me what to do, she would ask why I had chosen a particular activity, and then wait — sometimes for what felt like a very long time — until I worked out the problem myself. She also insisted that I record my own classes and listen back, which was painful but incredibly useful.

She influenced me in two ways. First, she taught me that good teaching is mostly about listening, not talking. Second, she showed me how to give feedback to students without making them feel stupid, which is a skill I use every single day. I still ask myself what she would say before I walk into a new class.`,
         ko:`8년쯤 전 한국어를 가르치기 시작할 때 저를 훈련시킨 첫 멘토, 박 선생님에 대해 말하고 싶습니다.

처음 어학원에 온 첫 달에 만났습니다. 저는 스물다섯이었고, 극도로 긴장했고, 성인 반 앞에서 무엇을 해야 할지 전혀 모른다고 확신하고 있었습니다. 그분은 제 수업 뒷자리에 2주 동안 앉아 메모를 하고, 솔직하지만 다정한 피드백을 주었습니다.

가장 인상 깊었던 것은 실수를 다루는 방식이었습니다. 무엇을 하라고 말하는 대신, 왜 그 활동을 골랐는지 물어보고, 제가 스스로 답을 찾을 때까지 — 때로는 아주 오래 — 기다렸습니다. 또한 제 수업을 녹음해서 다시 들어 보라고 했는데, 괴로웠지만 엄청나게 유용했습니다.

두 가지로 영향을 주었습니다. 첫째, 좋은 수업은 말하기가 아니라 듣기라는 것을 가르쳐 주었습니다. 둘째, 학생을 무능하게 느끼게 하지 않고 피드백하는 법을 보여 주었고, 이는 매일 쓰는 기술입니다. 지금도 새 수업에 들어가기 전에 그분이라면 뭐라고 할지 생각합니다.`,
         pron:"아이드 라이크 투 토크 어바웃 마이 퍼스트 티칭 멘토",
         keys:[["mentor","멘토, 조언자"],["convinced that I had no idea","전혀 모른다고 확신했다"],["gave me feedback that was both honest and kind","솔직하고 다정한 피드백"],["she would ask why","왜 그런지 물어보곤 했다"],["what felt like a very long time","아주 오래처럼 느껴지는 시간"],["insisted that I record","녹음하라고 강하게 권했다"],["I still ask myself","지금도 스스로에게 묻는다"]]},
        {id:"S2C2", audio:"audio/s2-2.mp3",
         cue:"Describe a place where you go to relax.\nYou should say:\n• where it is\n• how often you go there\n• what you do there\nand explain why you find it relaxing.",
         model:`The place I go to relax is a small riverside path about ten minutes from my flat, on the edge of the city where the buildings give way to trees.

I go there three or four times a week, usually in the late afternoon, and almost always alone. It's a simple place — a path along the water, a few benches, and an old footbridge — but it has become part of my routine.

When I'm there I walk for about an hour, sometimes listening to a podcast, sometimes not. If I'm tired I sit on one of the benches and watch the herons, which are surprisingly common there. I never take work with me, and I've started leaving my phone in my pocket, because I realised I was walking while answering messages, which defeats the purpose.

It relaxes me because nothing there requires anything from me. The river doesn't care whether I answer an email, and the same people walk past at the same time every day, which is oddly comforting. It's also the point in my day when I stop being a teacher and become just a person walking. I usually come home with a clearer head than I left with, and on a bad day that half hour is what gets me through the evening.`,
         ko:`제가 쉬러 가는 곳은 집에서 10분 거리, 건물이 나무로 바뀌는 도시 외곽의 작은 강변 산책로입니다.

일주일에 서너 번, 보통 늦은 오후에, 거의 항상 혼자 갑니다. 물가를 따라 난 길, 벤치 몇 개, 낡은 인도교뿐인 단순한 곳이지만 제 일과의 일부가 되었습니다.

거기서 한 시간쯤 걷고, 팟캐스트를 들을 때도 있고 아닐 때도 있습니다. 피곤하면 벤치에 앉아 왜가리를 봅니다. 생각보다 흔히 보입니다. 일은 절대 가져가지 않고, 요즘은 휴대폰을 주머니에 두는데, 메시지에 답하면서 걷고 있었다는 걸 깨달았기 때문입니다. 그러면 목적이 사라지니까요.

아무것도 저에게 뭘 요구하지 않아서 편안합니다. 강은 제가 이메일에 답하든 말든 신경 쓰지 않고, 매일 같은 시간에 같은 사람들이 지나가는데 이상하게 위로가 됩니다. 하루 중 교사가 아니라 그냥 걷는 사람이 되는 시간입니다. 보통 갈 때보다 맑은 머리로 돌아오고, 힘든 날에는 그 30분이 저녁을 버티게 합니다.`,
         pron:"더 플레이스 아이 고 투 릴랙스 이즈 어 스몰 리버사이드 패스",
         keys:[["where the buildings give way to trees","건물이 나무로 바뀌는 곳"],["has become part of my routine","일과의 일부가 되었다"],["which defeats the purpose","그러면 목적에 어긋난다"],["nothing there requires anything from me","아무것도 나에게 뭘 요구하지 않는다"],["oddly comforting","이상하게 위로가 되는"],["with a clearer head","더 맑은 머리로"],["gets me through the evening","저녁을 버티게 해 준다"]]},
        {id:"S2C3", audio:"audio/s2-3.mp3",
         cue:"Describe a skill you would like to learn.\nYou should say:\n• what the skill is\n• why you want to learn it\n• how you would learn it\nand explain how it would change your life.",
         model:`The skill I'd most like to learn is speaking Portuguese well enough to hold a proper conversation — not fluent, but comfortable.

I've been studying it on and off for about a year, mostly with an app, and I can read simple texts and order coffee. The problem is that the moment someone replies at normal speed, I freeze. I want the skill because Brazil is somewhere I'd like to work for a few months, and because I've realised that teaching a language has made me a better learner — I want to test that properly.

If I were serious about it, I'd change my method. Apps are good for vocabulary but useless for speaking, so I'd take two lessons a week with a tutor, record them, and listen back. I'd also find a conversation partner and accept that I'll sound ridiculous for the first few months.

It would change my life in a small but real way: it would give me a second working language, which matters for my career, and it would make travel far more interesting. More importantly, it would remind me what my students feel like when they can't find the word — which, honestly, might make me a more patient teacher.`,
         ko:`가장 배우고 싶은 기술은 제대로 대화할 수 있을 만큼 포르투갈어를 말하는 것입니다. 유창함이 아니라 편안한 수준이요.

1년쯤 띄엄띄엄 공부했고, 주로 앱으로 해서 간단한 글을 읽고 커피를 주문할 수 있습니다. 문제는 누군가 정상 속도로 답하는 순간 얼어붙는다는 것입니다. 브라질에서 몇 달 일하고 싶기도 하고, 언어를 가르치면서 제가 더 나은 학습자가 되었다는 걸 깨달아 제대로 시험해 보고 싶습니다.

진지하게 한다면 방법을 바꿀 겁니다. 앱은 어휘에는 좋지만 말하기에는 쓸모없으니, 일주일에 두 번 튜터와 수업하고 녹음해서 다시 듣겠습니다. 대화 상대도 구하고, 처음 몇 달은 우스워 보여도 받아들이겠습니다.

삶이 작지만 실제로 바뀔 것입니다. 두 번째 업무 언어가 생겨 커리어에 중요하고, 여행이 훨씬 흥미로워집니다. 더 중요하게는, 학생들이 단어를 못 찾을 때 어떤 기분인지 떠올리게 해 줄 것입니다. 솔직히 그러면 더 참을성 있는 교사가 될 것 같습니다.`,
         pron:"더 스킬 아이드 모스트 라이크 투 런 이즈 스피킹 포르투기즈",
         keys:[["on and off","띄엄띄엄"],["the moment someone replies","누군가 답하는 순간"],["I freeze","얼어붙는다"],["If I were serious about it","진지하게 한다면"],["sound ridiculous","우스워 보이다"],["in a small but real way","작지만 실제로"],["more patient","더 참을성 있는"]]}
      ]
    },
    {
      id:"s3", no:3, label:"Part 3 · 심화 토론", timer:60,
      tip:"Part 3은 추상적인 질문입니다. '입장 → 이유 → 예시 → 양보/반전' 순서로 4~5문장. 개인 경험보다 사회·제도 수준으로 답하세요.",
      sets:[
        {name:"Influence & education", link:"Part 2 '영향을 준 사람'과 연결", questions:[
          {id:"S3Q1", audio:"audio/s3-1.mp3", q:"Why do some people have a stronger influence than others?",
           model:"I think influence usually comes from consistency rather than charisma. People who say the same thing every week, and whose actions match their words, gradually become the person others consult. Charismatic figures may attract attention quickly, but unless they are reliable, the effect fades. There's also a structural factor: a teacher or a manager has formal authority, so their opinions carry more weight whether or not they deserve it.",
           ko:"영향력은 보통 카리스마보다 일관성에서 나온다고 생각합니다. 매주 같은 말을 하고 행동이 말과 일치하는 사람이 서서히 다른 사람이 찾는 사람이 됩니다. 카리스마 있는 사람은 관심을 빨리 끌지만 신뢰할 만하지 않으면 효과가 사라집니다. 구조적 요인도 있습니다. 교사나 관리자는 공식 권한이 있어서 자격이 있든 없든 의견의 무게가 더 큽니다.",
           pron:"아이 띵크 인플루언스 유주얼리 컴스 프롬 컨시스턴시",
           keys:[["consistency rather than charisma","카리스마보다 일관성"],["actions match their words","행동이 말과 일치한다"],["the effect fades","효과가 사라진다"],["formal authority","공식 권한"]]},
          {id:"S3Q2", audio:"audio/s3-2.mp3", q:"Should schools teach values, or is that the parents' role?",
           model:"Both, but they teach different things. Parents teach values through example, and no school can replace that. Schools, however, teach something parents can't easily provide: how to disagree with someone without hostility, and how to share a space with people from different backgrounds. That is a value in itself. I'd be wary of schools teaching a single moral code, but teaching fairness and respect as part of daily conduct seems entirely appropriate.",
           ko:"둘 다지만 가르치는 내용이 다릅니다. 부모는 모범으로 가치를 가르치고 학교가 대신할 수 없습니다. 그러나 학교는 부모가 쉽게 줄 수 없는 것을 가르칩니다. 적대감 없이 의견을 달리하는 법, 다른 배경의 사람과 공간을 함께 쓰는 법입니다. 그것 자체가 가치입니다. 학교가 하나의 도덕 규범을 가르치는 것은 경계하겠지만, 공정과 존중을 일상 행동으로 가르치는 것은 전적으로 적절합니다.",
           pron:"보쓰, 벗 데이 티치 디퍼런트 씽즈",
           keys:[["teach values through example","모범으로 가치를 가르치다"],["without hostility","적대감 없이"],["I'd be wary of","~은 경계하겠다"],["daily conduct","일상 행동"]]}
          ,{id:"S3Q3", audio:"audio/s3-3.mp3", q:"How has the influence of celebrities changed compared with the past?",
           model:"It has become wider but shallower. Fifty years ago a film star was known for their work; today an influencer can be famous for being visible, and their influence extends into politics and shopping in ways that were unimaginable. The speed is new as well — a single post can move a market or a crowd within hours. The downside is that this influence is rarely accountable to anyone, and audiences are increasingly aware that it is paid for.",
           ko:"더 넓어지고 얕아졌습니다. 50년 전 영화배우는 작품으로 알려졌지만, 오늘날 인플루언서는 그냥 눈에 띄어서 유명해지고, 그 영향력은 상상할 수 없었던 방식으로 정치와 소비로 번집니다. 속도도 새롭습니다. 게시물 하나가 몇 시간 만에 시장이나 군중을 움직입니다. 단점은 이 영향력이 누구에게도 책임을 지지 않는 경우가 많고, 대중이 그것이 돈을 받은 것임을 점점 더 잘 안다는 점입니다.",
           pron:"잇 해즈 비컴 와이더 벗 셸로어",
           keys:[["wider but shallower","더 넓지만 더 얕게"],["famous for being visible","눈에 띄어서 유명한"],["a single post can move a market","게시물 하나가 시장을 움직인다"],["accountable to","~에 책임을 지는"]]}
        ]},
        {name:"Leisure & relaxation", link:"Part 2 '쉬는 장소'와 연결", questions:[
          {id:"S3Q4", audio:"audio/s3-4.mp3", q:"Why is it important for people to have time to relax?",
           model:"Rest isn't a reward for work; it's part of doing work well. Attention and judgement degrade without recovery, which is why people who never switch off make worse decisions, not more of them. There's a social dimension too: time to relax is when families and friendships are maintained, and when people participate in their communities. A society that treats rest as laziness tends to produce burnout rather than productivity.",
           ko:"휴식은 일에 대한 보상이 아니라 일을 잘하는 일부입니다. 회복 없이는 주의력과 판단력이 떨어지므로, 절대 쉬지 않는 사람은 더 많은 결정이 아니라 더 나쁜 결정을 합니다. 사회적 측면도 있습니다. 쉬는 시간에 가족과 우정이 유지되고 공동체에 참여합니다. 휴식을 게으름으로 여기는 사회는 생산성이 아니라 번아웃을 낳습니다.",
           pron:"레스트 이즌트 어 리워드 포 웍; 잇츠 파트 오브 두잉 웍 웰",
           keys:[["a reward for work","일에 대한 보상"],["degrade without recovery","회복 없이 떨어지다"],["switch off","(일에서) 벗어나다"],["produce burnout","번아웃을 낳다"]]},
          {id:"S3Q5", audio:"audio/s3-5.mp3", q:"Do people in your country have enough leisure time?",
           model:"On paper, yes — the legal working week is reasonable. In practice, it depends heavily on the job. Office workers in large companies often leave late and answer messages at weekends, while teachers and public servants have more predictable hours. There's also a cultural pressure to appear busy, which makes people feel guilty about resting even when they have the time. So the problem is partly hours and partly attitude.",
           ko:"서류상으로는 그렇습니다. 법정 근로시간은 합리적입니다. 실제로는 직업에 따라 크게 다릅니다. 대기업 사무직은 늦게 퇴근하고 주말에도 메시지에 답하는 반면, 교사와 공무원은 시간이 더 예측 가능합니다. 바빠 보여야 한다는 문화적 압박도 있어서, 시간이 있어도 쉬는 것에 죄책감을 느낍니다. 그래서 문제는 일부는 시간이고 일부는 태도입니다.",
           pron:"온 페이퍼, 예스",
           keys:[["on paper","서류상으로는"],["depends heavily on","~에 크게 좌우된다"],["predictable hours","예측 가능한 근무 시간"],["feel guilty about","~에 죄책감을 느끼다"]]},
          {id:"S3Q6", audio:"audio/s3-6.mp3", q:"Has technology made leisure more relaxing or less?",
           model:"Both, and the balance depends on how it's used. On the positive side, technology has made leisure more accessible: a concert, a language lesson or a long-distance conversation is now available at home, which matters for people who can't travel easily. The negative side is that the same devices keep work and social obligation within reach, so leisure is constantly interrupted. I'd say technology has made leisure more available but less restful.",
           ko:"둘 다이고 균형은 사용 방식에 달려 있습니다. 긍정적으로는 기술이 여가를 더 접근 가능하게 했습니다. 콘서트, 어학 수업, 장거리 대화를 집에서 할 수 있고, 쉽게 이동할 수 없는 사람에게 중요합니다. 부정적으로는 같은 기기가 일과 사회적 의무를 손 닿는 곳에 두어 여가가 끊임없이 방해받습니다. 기술이 여가를 더 가능하게 했지만 덜 편안하게 만들었다고 말하겠습니다.",
           pron:"보쓰, 앤 더 밸런스 디펜즈 온 하우 잇츠 유즈드",
           keys:[["more accessible","더 접근 가능한"],["within reach","손 닿는 곳에"],["less restful","덜 편안한"]]}
        ]}
      ]
    }
  ],
  selfAssess:[
    ["Fluency & Coherence","주제에서 벗어나지 않고, 멈춤 없이 2~4문장을 이어 말했다."],
    ["Fluency & Coherence","연결어(however, on the whole, what's more)를 자연스럽게 썼다."],
    ["Lexical Resource","주제에 맞는 덜 흔한 어휘를 2개 이상 썼다(예: accountable, burnout)."],
    ["Lexical Resource","같은 단어를 반복하지 않고 바꿔 말했다."],
    ["Grammatical Range","복문(관계절·조건절)을 섞어 썼다."],
    ["Grammatical Range","시제를 일관되게 썼다."],
    ["Pronunciation","문장 끝을 올리거나 내려 의미를 구분했다(억양)."],
    ["Pronunciation","핵심 단어의 강세를 바르게 두었다."]
  ]
};
