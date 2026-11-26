/**
 * KIIP (사회통합프로그램) vocabulary for korean-learning.html.
 *
 * Words are grouped by level and by the topic of each textbook unit
 * (한국어와 한국문화, 2020 edition; 한국사회 이해 for level 5).
 * The lists were written for this site and may differ from the textbook's own word lists.
 *
 * A unit is either written here, with a `words` block, or kept in its own text file:
 *   { file: 'assets/korean-learning/kiip/level4/lesson1.txt' }
 * The page reads that file when it opens, so its words are not repeated here.
 *
 * Every word line (here or in a file) is written as
 *   Korean | English
 * Khmer meanings (shown with "Meanings in: ខ្មែរ"; English is used when there is none) and an
 * example sentence (shown under the word and on the back of its flashcard) can be added:
 *   Korean | English | Khmer
 *   Korean | English | Korean example | English example
 *   Korean | English | Khmer | Korean example | English example | Khmer example
 * Several meanings are separated with ";" or ",". Text in (brackets) is a note:
 * it is shown, but not needed when typing the answer in Write mode.
 *
 * A lesson file looks like this (the title line first, then sections in [brackets]):
 *   1과: 한국 생활 적응 | Adapting to life in Korea | ការសម្របខ្លួនទៅនឹងជីវិតនៅកូរ៉េ
 *
 *   [어휘 | Vocabulary | វាក្យសព្ទ]
 *   설레다 | to be excited | រំភើបចិត្ត | 정말 설렜어요. | I was really excited. | ខ្ញុំរំភើបចិត្តខ្លាំងណាស់។
 *
 *   [예문 | Example sentences | ប្រយោគឧទាហរណ៍]
 *   정말 설렜어요. | I was really excited. | ខ្ញុំរំភើបចិត្តខ្លាំងណាស់។
 * The [어휘] section holds the words used in the games; every other section (example
 * sentences, notes, ...) is shown under the unit's word list, Korean first, then English.
 * Lines starting with # are comments.
 */
const KIIP_LEVELS = [
  {
    level: 0, ko: '기초', en: 'Foundation',
    units: [
      { ko: '기본 모음과 자음', en: 'Basic vowels and consonants', words: `
아이 | child
오이 | cucumber
우유 | milk
여우 | fox
이유 | reason
가구 | furniture
고기 | meat
구두 | dress shoes
나비 | butterfly
나무 | tree
다리 | leg; bridge
두부 | tofu
머리 | head; hair
모자 | hat
바다 | sea
비누 | soap
사자 | lion
소 | cow
자두 | plum
지도 | map
치마 | skirt
코 | nose
기차 | train
토마토 | tomato
포도 | grapes
피아노 | piano
허리 | waist; lower back
` },
      { ko: '복합 모음', en: 'Complex vowels', words: `
개 | dog
새 | bird
배 | pear; ship; stomach
노래 | song
얘기 | talk, story
세계 | world
시계 | clock; watch
과자 | snack; cookie
사과 | apple
화가 | painter
돼지 | pig
왜 | why
외국 | foreign country
회사 | company
뭐 | what
샤워 | shower
귀 | ear
위 | top; above
가위 | scissors
의자 | chair
의사 | doctor
` },
      { ko: '받침', en: 'Final consonants (batchim)', words: `
책 | book
밥 | rice (cooked); meal
물 | water
산 | mountain
집 | house; home
꽃 | flower
옷 | clothes
빵 | bread
눈 | eye; snow
손 | hand
발 | foot
문 | door
돈 | money
방 | room
강 | river
밖 | outside
앞 | front
옆 | side; next to
부엌 | kitchen
닭 | chicken
값 | price
` },
      { ko: '된소리와 거센소리', en: 'Tense and aspirated consonants', words: `
까치 | magpie
꼬리 | tail
토끼 | rabbit
아빠 | dad
오빠 | older brother (said by a woman)
뿌리 | root
싸다 | cheap
짜다 | salty
찌개 | stew
떡 | rice cake
땀 | sweat
아저씨 | middle-aged man; sir
쌀 | rice (uncooked)
커피 | coffee
차 | car; tea
키 | height; key
피 | blood
칼 | knife
` },
      { ko: '숫자', en: 'Numbers', words: `
일 | one (1)
이 | two (2)
삼 | three (3)
사 | four (4)
오 | five (5)
육 | six (6)
칠 | seven (7)
팔 | eight (8)
구 | nine (9)
십 | ten (10)
백 | hundred
천 | thousand
만 | ten thousand
하나 | one (native Korean)
둘 | two (native Korean)
셋 | three (native Korean)
넷 | four (native Korean)
다섯 | five (native Korean)
여섯 | six (native Korean)
일곱 | seven (native Korean)
여덟 | eight (native Korean)
아홉 | nine (native Korean)
열 | ten (native Korean)
` },
      { ko: '인사와 교실 표현', en: 'Greetings and classroom expressions', words: `
안녕하세요 | hello
감사합니다 | thank you
죄송합니다 | I'm sorry (formal)
안녕히 가세요 | goodbye (to someone leaving)
안녕히 계세요 | goodbye (when you are leaving)
네 | yes
아니요 | no
괜찮아요 | it's okay
처음 뵙겠습니다 | nice to meet you (first meeting)
실례합니다 | excuse me
잘 먹겠습니다 | thank you for the meal (before eating)
잘 먹었습니다 | I enjoyed the meal (after eating)
보세요 | please look
들으세요 | please listen
읽으세요 | please read
쓰세요 | please write
따라 하세요 | please repeat after me
알겠어요 | I understand
모르겠어요 | I don't know
다시 한번 말해 주세요 | please say it again
질문 있어요 | I have a question
` },
    ],
  },

  {
    level: 1, ko: '초급 1', en: 'Beginner 1',
    units: [
      { n: 1, ko: '인사와 소개', en: 'Greetings and introductions', words: `
나라 | country
이름 | name
직업 | job; occupation
학생 | student
회사원 | office worker
선생님 | teacher
의사 | doctor
간호사 | nurse
요리사 | cook; chef
주부 | homemaker
공무원 | civil servant
경찰관 | police officer
가수 | singer
운동선수 | athlete
농부 | farmer
한국 | Korea
캄보디아 | Cambodia
베트남 | Vietnam
중국 | China
필리핀 | the Philippines
태국 | Thailand
몽골 | Mongolia
우즈베키스탄 | Uzbekistan
미국 | the United States
일본 | Japan
사람 | person
저 | I (humble)
소개 | introduction
` },
      { n: 2, ko: '사물', en: 'Things', words: `
공책 | notebook
볼펜 | ballpoint pen
연필 | pencil
지우개 | eraser
가방 | bag
우산 | umbrella
안경 | glasses
지갑 | wallet
휴대폰 | cell phone
컴퓨터 | computer
책상 | desk
칠판 | blackboard
달력 | calendar
열쇠 | key
거울 | mirror
컵 | cup
휴지 | tissue; toilet paper
사전 | dictionary
필통 | pencil case
텔레비전 | television
냉장고 | refrigerator
침대 | bed
이것 | this (thing)
그것 | that (thing near you)
저것 | that (thing over there)
무엇 | what
` },
      { n: 3, ko: '일상생활', en: 'Daily life', words: `
자다 | to sleep
일어나다 | to get up
먹다 | to eat
마시다 | to drink
보다 | to see; to watch
읽다 | to read
쓰다 | to write
듣다 | to listen
말하다 | to speak
공부하다 | to study
일하다 | to work
운동하다 | to exercise
쉬다 | to rest
만나다 | to meet
이야기하다 | to talk
전화하다 | to make a phone call
요리하다 | to cook
청소하다 | to clean
빨래하다 | to do the laundry
샤워하다 | to take a shower
사다 | to buy
가다 | to go
오다 | to come
좋아하다 | to like
영화 | movie
음악 | music
친구 | friend
` },
      { n: 4, ko: '장소', en: 'Places and locations', words: `
학교 | school
병원 | hospital
약국 | pharmacy
은행 | bank
우체국 | post office
시장 | market
마트 | supermarket
편의점 | convenience store
식당 | restaurant
카페 | café
도서관 | library
공원 | park
백화점 | department store
화장실 | restroom
교실 | classroom
사무실 | office
위 | top; above
아래 | bottom; below
뒤 | back; behind
안 | inside
사이 | between
여기 | here
거기 | there
저기 | over there
어디 | where
` },
      { n: 5, ko: '날짜와 요일', en: 'Dates and days of the week', words: `
월요일 | Monday
화요일 | Tuesday
수요일 | Wednesday
목요일 | Thursday
금요일 | Friday
토요일 | Saturday
일요일 | Sunday
오늘 | today
어제 | yesterday
내일 | tomorrow
모레 | the day after tomorrow
그저께 | the day before yesterday
주말 | weekend
평일 | weekday
이번 주 | this week
지난주 | last week
다음 주 | next week
날짜 | date
요일 | day of the week
생일 | birthday
년 | year
월 | month
며칠 | what date; a few days
휴일 | day off; holiday
` },
      { n: 6, ko: '하루 일과', en: 'Daily routine', words: `
시 | o'clock
분 | minute
반 | half
오전 | a.m.; morning
오후 | p.m.; afternoon
아침 | morning; breakfast
점심 | lunch; noon
저녁 | evening; dinner
밤 | night
새벽 | dawn
출근하다 | to go to work
퇴근하다 | to leave work
세수하다 | to wash one's face
이를 닦다 | to brush one's teeth
옷을 입다 | to get dressed
수업 | class
시작하다 | to start
끝나다 | to end
매일 | every day
보통 | usually
자주 | often
가끔 | sometimes
항상 | always
몇 시 | what time
` },
      { n: 7, ko: '음식', en: 'Food', words: `
김치 | kimchi
불고기 | bulgogi (marinated beef)
비빔밥 | bibimbap (mixed rice)
김밥 | gimbap (seaweed rice roll)
냉면 | cold noodles
라면 | ramyeon (instant noodles)
떡볶이 | tteokbokki (spicy rice cakes)
된장찌개 | soybean paste stew
김치찌개 | kimchi stew
삼계탕 | ginseng chicken soup
갈비 | ribs
맵다 | spicy
달다 | sweet
시다 | sour
쓰다 | bitter
싱겁다 | bland
맛있다 | delicious
맛없다 | not tasty
주문하다 | to order
메뉴 | menu
숟가락 | spoon
젓가락 | chopsticks
그릇 | bowl
인분 | serving; portion
계산하다 | to pay
여기요 | excuse me (calling staff)
` },
      { n: 8, ko: '쇼핑', en: 'Shopping', words: `
얼마 | how much
원 | won (Korean currency)
가격 | price
비싸다 | expensive
바나나 | banana
딸기 | strawberry
수박 | watermelon
귤 | tangerine
감자 | potato
양파 | onion
당근 | carrot
개 | item (counter)
병 | bottle
봉지 | bag; pack
상자 | box
권 | counter for books
장 | counter for sheets of paper
마리 | counter for animals
손님 | customer; guest
주인 | owner
깎아 주세요 | please give me a discount
영수증 | receipt
카드 | card
현금 | cash
` },
      { n: 9, ko: '주말', en: 'Weekend', words: `
등산하다 | to go hiking
산책하다 | to take a walk
쇼핑하다 | to go shopping
여행하다 | to travel
낚시하다 | to go fishing
자전거를 타다 | to ride a bicycle
게임하다 | to play games
사진을 찍다 | to take a photo
공연 | performance; show
노래방 | karaoke room
찜질방 | Korean sauna (jjimjilbang)
놀이공원 | amusement park
동물원 | zoo
박물관 | museum
미술관 | art gallery
재미있다 | fun; interesting
재미없다 | boring; not fun
피곤하다 | tired
즐겁다 | joyful
혼자 | alone
같이 | together
` },
      { n: 10, ko: '가족', en: 'Family', words: `
가족 | family
할아버지 | grandfather
할머니 | grandmother
아버지 | father
어머니 | mother
부모님 | parents
형 | older brother (said by a man)
누나 | older sister (said by a man)
언니 | older sister (said by a woman)
남동생 | younger brother
여동생 | younger sister
동생 | younger sibling
남편 | husband
아내 | wife
아들 | son
딸 | daughter
결혼하다 | to get married
계시다 | to be; to stay (honorific)
주무시다 | to sleep (honorific)
드시다 | to eat; to drink (honorific)
연세 | age (honorific)
나이 | age
성함 | name (honorific)
삼촌 | uncle
사촌 | cousin
` },
      { n: 11, ko: '특별한 날', en: 'Special days', words: `
파티 | party
선물 | gift; present
케이크 | cake
축하하다 | to congratulate
생일 축하합니다 | happy birthday
초대하다 | to invite
결혼식 | wedding
돌잔치 | first-birthday party
졸업식 | graduation ceremony
입학식 | entrance ceremony
어린이날 | Children's Day
어버이날 | Parents' Day
스승의 날 | Teachers' Day
크리스마스 | Christmas
미역국 | seaweed soup
기념일 | anniversary
받다 | to receive
주다 | to give
보내다 | to send
편지 | letter
` },
      { n: 12, ko: '휴가 계획', en: 'Vacation plans', words: `
휴가 | vacation; leave
여행 | trip; travel
계획 | plan
섬 | island
호텔 | hotel
숙소 | accommodation
예약하다 | to make a reservation
비행기 | airplane
구경하다 | to look around; to sightsee
출발하다 | to depart
도착하다 | to arrive
짐 | luggage
여권 | passport
수영하다 | to swim
경치 | scenery
유명하다 | famous
아름답다 | beautiful
제주도 | Jeju Island
바닷가 | beach; seaside
캠핑 | camping
기념품 | souvenir
` },
      { n: 13, ko: '교통', en: 'Transportation', words: `
버스 | bus
지하철 | subway
택시 | taxi
자전거 | bicycle
오토바이 | motorcycle
자동차 | car
걸어가다 | to walk (to a place)
타다 | to ride; to take
내리다 | to get off
갈아타다 | to transfer
정류장 | bus stop
역 | station
공항 | airport
터미널 | terminal
교통카드 | transportation card
출구 | exit
입구 | entrance
호선 | subway line (number)
왼쪽 | left
오른쪽 | right
똑바로 | straight
걸리다 | to take (time)
얼마나 | how long; how much
막히다 | to be congested
` },
      { n: 14, ko: '약속', en: 'Making plans', words: `
약속 | appointment; promise
시간 | time
바쁘다 | busy
한가하다 | free; not busy
일이 있다 | to have something to do
시간이 있다 | to have time
약속을 지키다 | to keep a promise
약속을 취소하다 | to cancel an appointment
늦다 | to be late
일찍 | early
기다리다 | to wait
연락하다 | to contact
문자 | text message
장소 | place
정하다 | to decide; to set
바꾸다 | to change
다음에 | next time
언제 | when
영화관 | movie theater
` },
      { n: 15, ko: '날씨', en: 'Weather and seasons', words: `
날씨 | weather
봄 | spring
여름 | summer
가을 | autumn; fall
겨울 | winter
계절 | season
맑다 | clear; sunny
흐리다 | cloudy
비가 오다 | to rain
눈이 오다 | to snow
바람이 불다 | the wind blows
덥다 | hot
춥다 | cold
따뜻하다 | warm
시원하다 | cool; refreshing
쌀쌀하다 | chilly
구름 | cloud
기온 | temperature (air)
장마 | rainy season
꽃이 피다 | flowers bloom
단풍 | autumn leaves
일기 예보 | weather forecast
습하다 | humid
건조하다 | dry
` },
      { n: 16, ko: '병원', en: 'Hospital', words: `
아프다 | to be sick; to hurt
목 | throat; neck
입 | mouth
팔 | arm
어깨 | shoulder
감기 | cold (illness)
열이 나다 | to have a fever
기침하다 | to cough
콧물이 나다 | to have a runny nose
배탈이 나다 | to have an upset stomach
약 | medicine
내과 | internal medicine (clinic)
치과 | dentist
안과 | eye clinic
이비인후과 | ENT clinic (ear, nose and throat)
피부과 | dermatology
정형외과 | orthopedics
소아과 | pediatrics
진찰 | medical examination
푹 쉬다 | to get a good rest
` },
      { n: 17, ko: '공공장소', en: 'Public places', words: `
공공장소 | public place
담배를 피우다 | to smoke
금연 | no smoking
떠들다 | to make noise
조용히 | quietly
줄을 서다 | to stand in line
쓰레기 | trash; garbage
버리다 | to throw away
들어가다 | to go in
나가다 | to go out
뛰다 | to run
만지다 | to touch
주차하다 | to park
끄다 | to turn off
안내 | information; guidance
규칙 | rule
지키다 | to keep; to obey
극장 | theater
수영장 | swimming pool
사용하다 | to use
빌리다 | to borrow
반납하다 | to return (a borrowed item)
` },
      { n: 18, ko: '한국 생활', en: 'Life in Korea', words: `
생활 | life; living
익숙하다 | familiar; used to
적응하다 | to adapt
힘들다 | hard; difficult
그립다 | to miss
문화 | culture
다르다 | different
비슷하다 | similar
배우다 | to learn
가르치다 | to teach
한국어 | Korean (language)
외국인 | foreigner
이웃 | neighbor
동료 | coworker
외국인등록증 | alien registration card
비자 | visa
처음 | first time; beginning
아직 | still; yet
벌써 | already
열심히 | hard; diligently
꿈 | dream
앞으로 | from now on; in the future
` },
    ],
  },

  {
    level: 2, ko: '초급 2', en: 'Beginner 2',
    units: [
      { n: 1, ko: '고향', en: 'Hometown', words: `
고향 | hometown
도시 | city
시골 | countryside
수도 | capital city
인구 | population
조용하다 | quiet
복잡하다 | crowded; complicated
깨끗하다 | clean
더럽다 | dirty
넓다 | wide; spacious
좁다 | narrow; cramped
높다 | high; tall
낮다 | low
많다 | many; a lot
적다 | few; little
특산물 | local specialty
관광지 | tourist attraction
호수 | lake
자연 | nature
살기 좋다 | good to live in
편리하다 | convenient
` },
      { n: 2, ko: '집안일', en: 'Housework', words: `
집안일 | housework
설거지하다 | to do the dishes
빨래를 널다 | to hang out the laundry
빨래를 개다 | to fold the laundry
걸레질하다 | to mop
쓰레기를 버리다 | to take out the trash
분리수거 | separating recyclables
정리하다 | to tidy up
다리미질하다 | to iron
청소기를 돌리다 | to vacuum
세탁기 | washing machine
청소기 | vacuum cleaner
장을 보다 | to go grocery shopping
음식물 쓰레기 | food waste
재활용 | recycling
종량제 봉투 | official garbage bag (pay-per-bag)
이불 | blanket; comforter
창문 | window
닦다 | to wipe; to polish
대청소 | big cleaning
화분에 물을 주다 | to water the plants
` },
      { n: 3, ko: '옷차림', en: 'Clothes', words: `
티셔츠 | T-shirt
셔츠 | shirt
바지 | pants; trousers
청바지 | jeans
원피스 | dress
정장 | suit
코트 | coat
점퍼 | jacket
운동화 | sneakers
목도리 | scarf
장갑 | gloves
양말 | socks
입다 | to wear (clothes)
신다 | to wear (shoes, socks)
쓰다 | to wear (hat, glasses)
끼다 | to wear (gloves, ring)
매다 | to tie (tie, belt)
벗다 | to take off
입어 보다 | to try on
사이즈 | size
길다 | long
짧다 | short
헐렁하다 | loose
어울리다 | to suit; to look good on
색깔 | color
탈의실 | fitting room
` },
      { n: 4, ko: '전화', en: 'Phone calls', words: `
전화번호 | phone number
전화를 걸다 | to make a call
전화를 받다 | to answer the phone
전화를 끊다 | to hang up
문자를 보내다 | to send a text
통화 중 | on the phone; line busy
여보세요 | hello (on the phone)
메시지 | message
바꿔 주세요 | please put (someone) on the phone
잘못 걸다 | to dial the wrong number
연락처 | contact information
충전하다 | to charge (a battery)
배터리 | battery
영상 통화 | video call
부재중 전화 | missed call
남기다 | to leave (a message)
잠깐만요 | just a moment
전하다 | to pass on (a message)
들리다 | to be heard
` },
      { n: 5, ko: '약국', en: 'Pharmacy and medicine', words: `
약사 | pharmacist
처방전 | prescription
감기약 | cold medicine
소화제 | digestive medicine
두통약 | headache medicine
해열제 | fever reducer
진통제 | painkiller
연고 | ointment
파스 | pain relief patch
반창고 | adhesive bandage
알약 | pill; tablet
식후 | after meals
식전 | before meals
하루 세 번 | three times a day
복용하다 | to take (medicine)
부작용 | side effect
다치다 | to get hurt
베이다 | to get cut
데다 | to get burned
삐다 | to sprain
붓다 | to swell
가렵다 | itchy
소화가 안 되다 | to have indigestion
몸살 | body aches (from fatigue)
상처 | wound
` },
      { n: 6, ko: '기분과 감정', en: 'Moods and feelings', words: `
기분 | mood; feeling
감정 | emotion
기쁘다 | glad; happy
슬프다 | sad
화가 나다 | to get angry
행복하다 | happy
외롭다 | lonely
걱정하다 | to worry
무섭다 | scary; afraid
놀라다 | to be surprised
긴장되다 | to be nervous
신나다 | excited
심심하다 | bored
답답하다 | frustrated; stuffy
속상하다 | upset
부끄럽다 | shy; embarrassed
창피하다 | ashamed
부럽다 | envious
섭섭하다 | let down; sad to part
아쉽다 | regretful; a pity
짜증이 나다 | to be annoyed
스트레스를 받다 | to get stressed
설레다 | to be excited (heart fluttering)
편하다 | comfortable
` },
      { n: 7, ko: '집들이', en: 'Housewarming', words: `
집들이 | housewarming party
이사하다 | to move (house)
세제 | detergent
화분 | potted plant; flowerpot
거실 | living room
욕실 | bathroom
베란다 | balcony
현관 | entrance hall
아파트 | apartment
원룸 | studio apartment
주택 | house
층 | floor; story
햇빛이 잘 들다 | to get a lot of sunlight
대접하다 | to treat; to host (guests)
준비하다 | to prepare
구경시켜 주다 | to show around
가구 | furniture
새집 | new house
` },
      { n: 8, ko: '수강 신청', en: 'Signing up for a class', words: `
수강 신청 | course registration
신청하다 | to apply
신청서 | application form
접수하다 | to submit; to accept (an application)
등록하다 | to register
수업료 | tuition fee
무료 | free (of charge)
유료 | paid; charged
강의 | lecture
과정 | course; program
단계 | level; stage
시험 | exam; test
합격하다 | to pass (an exam)
불합격하다 | to fail (an exam)
출석하다 | to attend
결석하다 | to be absent
지각하다 | to be late (for class or work)
숙제 | homework
기간 | period
마감 | deadline
서류 | documents
작성하다 | to fill out; to write up
강사 | instructor
교재 | textbook; teaching material
` },
      { n: 9, ko: '맛집', en: 'Good restaurants', words: `
맛집 | famous restaurant; good place to eat
분위기 | atmosphere
인기가 많다 | popular
메뉴판 | menu (board)
대표 메뉴 | signature dish
양 | amount; portion
푸짐하다 | generous (portion)
친절하다 | kind; friendly
불친절하다 | unfriendly
반찬 | side dishes
배달 | delivery
포장하다 | to pack; to take out
고소하다 | nutty; savory
담백하다 | light; mild (taste)
느끼하다 | greasy; oily
얼큰하다 | spicy and hot (soup)
새콤달콤하다 | sweet and sour
쫄깃하다 | chewy
바삭하다 | crispy
깔끔하다 | clean; neat
후기 | review
단골 | regular customer
` },
      { n: 10, ko: '길 찾기', en: 'Finding the way', words: `
길 | road; way
길을 잃다 | to get lost
찾다 | to find; to look for
건너다 | to cross
횡단보도 | crosswalk
사거리 | intersection (four-way)
신호등 | traffic light
육교 | pedestrian overpass
지하도 | underpass
골목 | alley
모퉁이 | corner
건물 | building
맞은편 | opposite side
쭉 가다 | to go straight
돌다 | to turn
지나다 | to pass
근처 | nearby; vicinity
방향 | direction
표지판 | sign
길을 묻다 | to ask for directions
멀다 | far
가깝다 | close; near
` },
      { n: 11, ko: '명절', en: 'Holidays', words: `
명절 | traditional holiday
설날 | Lunar New Year
추석 | Chuseok (Korean Thanksgiving)
세배 | New Year's bow
세뱃돈 | New Year's money (given to children)
떡국 | rice cake soup
송편 | songpyeon (half-moon rice cake)
한복 | hanbok (traditional clothes)
차례 | ancestral rite (on holidays)
성묘 | visiting ancestors' graves
친척 | relatives
윷놀이 | yut (traditional board game)
연휴 | consecutive holidays; long weekend
보름달 | full moon
소원을 빌다 | to make a wish
덕담 | words of good wishes
전 | jeon (Korean pancake)
음력 | lunar calendar
양력 | solar calendar
새해 복 많이 받으세요 | Happy New Year
전통 | tradition
모이다 | to gather
` },
      { n: 12, ko: '실수', en: 'Mistakes', words: `
실수하다 | to make a mistake
잃어버리다 | to lose (something)
잊어버리다 | to forget
놓고 오다 | to leave (something) behind
떨어뜨리다 | to drop
깨뜨리다 | to break (glass, dishes)
쏟다 | to spill
넘어지다 | to fall down
부딪치다 | to bump into
고장 나다 | to break down
늦잠을 자다 | to oversleep
사과하다 | to apologize
용서하다 | to forgive
일부러 | on purpose
실수로 | by mistake
분실물 센터 | lost and found
다행이다 | fortunate; a relief
조심하다 | to be careful
착각하다 | to mistake (one thing for another)
당황하다 | to be flustered
` },
      { n: 13, ko: '우체국과 은행', en: 'Post office and bank', words: `
소포 | parcel; package
택배 | parcel delivery
우표 | stamp
봉투 | envelope
주소 | address
우편번호 | postal code
보내는 사람 | sender
받는 사람 | recipient
무게 | weight
국제 우편 | international mail
통장 | bankbook
계좌 | bank account
입금하다 | to deposit
출금하다 | to withdraw
송금하다 | to send money; to remit
환전하다 | to exchange currency
현금 인출기 | ATM
비밀번호 | password; PIN
신분증 | ID card
이자 | interest (money)
수수료 | fee; commission
번호표 | number ticket
창구 | counter; window
환율 | exchange rate
` },
      { n: 14, ko: '공공기관', en: 'Public offices', words: `
공공기관 | public institution
출입국·외국인청 | Immigration Office
주민센터 | community service center
구청 | district office
시청 | city hall
경찰서 | police station
소방서 | fire station
보건소 | public health center
고용센터 | employment center
체류 기간 | period of stay
연장하다 | to extend
발급하다 | to issue
재발급 | reissue
방문 예약 | visit reservation
증명서 | certificate
담당자 | person in charge
민원 | civil petition; public service request
처리하다 | to process; to handle
하이코리아 | HiKorea (immigration website)
전입 신고 | moving-in report (address registration)
` },
      { n: 15, ko: '직장 생활', en: 'Work life', words: `
직장 | workplace; job
무역 회사 | trading company
부서 | department
사장님 | company president; boss
부장님 | department head
과장님 | manager
대리 | assistant manager
직원 | employee; staff
출장 | business trip
회의 | meeting
보고서 | report
야근하다 | to work overtime (at night)
월급 | monthly salary
근무하다 | to work (at a job)
담당하다 | to be in charge of
업무 | work; duties
거래처 | client company
수출 | export
수입 | import; income
계약 | contract
회식 | company dinner
승진하다 | to get promoted
` },
      { n: 16, ko: '행사와 축제', en: 'Events and festivals', words: `
축제 | festival
행사 | event
열리다 | to be held
참가하다 | to participate
불꽃놀이 | fireworks
체험 | hands-on experience
입장료 | admission fee
먹거리 | food (to eat at an event)
볼거리 | things to see
즐길 거리 | things to enjoy
지역 | region; area
홍보 | promotion; publicity
포스터 | poster
벚꽃 | cherry blossom
퍼레이드 | parade
붐비다 | to be crowded
기념하다 | to commemorate
다문화 | multicultural
` },
      { n: 17, ko: '건강', en: 'Health', words: `
건강 | health
건강하다 | healthy
규칙적으로 | regularly
스트레칭 | stretching
체중 | body weight
살이 찌다 | to gain weight
살을 빼다 | to lose weight
다이어트 | diet
식습관 | eating habits
골고루 | evenly; a balanced variety
채소 | vegetables
과일 | fruit
영양 | nutrition
술 | alcohol
담배 | cigarette
끊다 | to quit
잠 | sleep
충분히 | sufficiently; enough
스트레스를 풀다 | to relieve stress
건강 검진 | health checkup
면역력 | immunity
습관 | habit
` },
      { n: 18, ko: '진로', en: 'Career path', words: `
진로 | career path
장래 희망 | future dream (job)
전공 | major (field of study)
대학교 | university
대학원 | graduate school
졸업하다 | to graduate
입학하다 | to enter (a school)
자격증 | certificate; license
따다 | to obtain (a certificate)
취직하다 | to get a job
경력 | work experience; career
적성 | aptitude
관심 | interest
고민하다 | to worry over; to think hard about
결정하다 | to decide
목표 | goal
학원 | private academy
기술 | skill; technology
미래 | future
성공하다 | to succeed
노력하다 | to make an effort
상담 | counseling; consultation
` },
    ],
  },

  {
    level: 3, ko: '중급 1', en: 'Intermediate 1',
    units: [
      { n: 1, ko: '대인 관계', en: 'Relationships with others', words: `
대인 관계 | interpersonal relationships
인간관계 | human relationships
사귀다 | to make friends; to date
친하다 | close (friendly)
친해지다 | to become close
어색하다 | awkward
사이가 좋다 | to get along well
다투다 | to quarrel
싸우다 | to fight
화해하다 | to make up; to reconcile
오해 | misunderstanding
오해를 풀다 | to clear up a misunderstanding
배려하다 | to be considerate
이해하다 | to understand
존중하다 | to respect
칭찬하다 | to praise
갈등 | conflict
선배 | senior (at school or work)
후배 | junior (at school or work)
모임 | gathering; meeting
동호회 | club (hobby group)
연락이 끊기다 | to lose contact
마음이 맞다 | to get along; to be like-minded
첫인상 | first impression
예의 | manners; courtesy
거절하다 | to refuse
` },
      { n: 2, ko: '성격', en: 'Personality', words: `
성격 | personality
활발하다 | lively; outgoing
외향적이다 | extroverted
내성적이다 | introverted
꼼꼼하다 | meticulous; careful
덜렁거리다 | to be careless
성실하다 | sincere; hardworking
게으르다 | lazy
부지런하다 | diligent
착하다 | good-natured; kind
솔직하다 | honest; frank
겸손하다 | humble
적극적이다 | active; proactive
소극적이다 | passive
긍정적이다 | positive
부정적이다 | negative
급하다 | impatient; hasty
느긋하다 | easygoing; relaxed
고집이 세다 | stubborn
책임감이 강하다 | to have a strong sense of responsibility
차분하다 | calm
이기적이다 | selfish
장점 | strength; merit
단점 | weakness; shortcoming
다정하다 | affectionate; warm
` },
      { n: 3, ko: '지역 복지 서비스', en: 'Local welfare services', words: `
복지 | welfare
복지관 | welfare center
다문화가족지원센터 | Multicultural Family Support Center
강좌 | course; class
혜택 | benefit
지원하다 | to support
지원금 | subsidy; financial support
대상 | target; eligible person
신청 자격 | eligibility
노인 | elderly person
장애인 | person with a disability
저소득층 | low-income group
한부모 가정 | single-parent family
통역 | interpretation
번역 | translation
자원봉사 | volunteer work
봉사하다 | to volunteer; to serve
이용하다 | to use (a service)
문의하다 | to inquire
안내문 | notice; information sheet
돌봄 | care
어린이집 | daycare center
보육료 | childcare fee
` },
      { n: 4, ko: '교환과 환불', en: 'Exchanges and refunds', words: `
교환하다 | to exchange
환불하다 | to refund
반품하다 | to return (an item)
불량 | defective
흠집 | scratch
얼룩 | stain
찢어지다 | to be torn
깨지다 | to break; to crack
마음에 들다 | to like; to be satisfied with
구입하다 | to purchase
결제하다 | to pay; to make a payment
할부 | installment payment
일시불 | lump-sum payment
고객센터 | customer service center
배송 | shipping; delivery
상품 | product; goods
제품 | product (manufactured)
포장 | packaging; wrapping
뜯다 | to tear open
기한 | time limit
이내 | within
규정 | regulations
` },
      { n: 5, ko: '소비와 절약', en: 'Spending and saving', words: `
소비 | consumption; spending
절약하다 | to economize; to save
아끼다 | to use sparingly; to save
낭비하다 | to waste
저축하다 | to save money
용돈 | pocket money; allowance
생활비 | living expenses
지출 | expenditure
가계부 | household account book
충동구매 | impulse buying
할인 | discount
세일 | sale
쿠폰 | coupon
적립 | earning (points)
포인트 | points
중고 | secondhand; used
알뜰하다 | frugal; thrifty
공과금 | utility bills
전기 요금 | electricity bill
관리비 | maintenance fee
신용카드 | credit card
체크카드 | debit card
대출 | loan
빚 | debt
예산 | budget
` },
      { n: 6, ko: '주거 환경', en: 'Living environment', words: `
주거 환경 | living environment
빌라 | villa (low-rise apartment)
오피스텔 | officetel (studio for living and working)
단독 주택 | detached house
기숙사 | dormitory
편의 시설 | amenities; convenience facilities
교통 | traffic; transportation
역세권 | area near a subway station
주변 | surroundings
소음 | noise
층간 소음 | noise between floors
채광 | natural lighting
환기 | ventilation
난방 | heating
냉방 | air conditioning
곰팡이 | mold
벌레 | bug; insect
관리 사무소 | building management office
경비실 | security office
주차장 | parking lot
엘리베이터 | elevator
분리수거장 | recycling area
놀이터 | playground
쾌적하다 | pleasant; comfortable
` },
      { n: 7, ko: '문화생활', en: 'Cultural life', words: `
문화생활 | cultural life
연극 | play (theater)
뮤지컬 | musical
콘서트 | concert
전시회 | exhibition
관람하다 | to watch; to view (a show)
관객 | audience
예매하다 | to book (tickets) in advance
매진 | sold out
좌석 | seat
감동적이다 | moving; touching
지루하다 | boring
인상적이다 | impressive
배우 | actor; actress
감독 | director
줄거리 | plot; storyline
장르 | genre
공포 영화 | horror movie
코미디 | comedy
여가 | leisure; free time
취미 | hobby
감상하다 | to appreciate (art, music)
출연하다 | to appear (in a film or show)
` },
      { n: 8, ko: '음식과 요리', en: 'Food and cooking', words: `
요리법 | recipe
재료 | ingredient
썰다 | to slice; to cut
다지다 | to mince
볶다 | to stir-fry
굽다 | to grill; to bake
끓이다 | to boil
삶다 | to boil (eggs, noodles)
튀기다 | to deep-fry
찌다 | to steam
섞다 | to mix
넣다 | to put in
붓다 | to pour
데우다 | to heat up
간을 맞추다 | to season (to taste)
양념 | seasoning; sauce
간장 | soy sauce
된장 | soybean paste
고추장 | red chili paste
소금 | salt
설탕 | sugar
참기름 | sesame oil
식초 | vinegar
마늘 | garlic
파 | green onion
냄비 | pot
프라이팬 | frying pan
도마 | cutting board
손질하다 | to prepare (clean, trim) ingredients
` },
      { n: 9, ko: '고장과 수리', en: 'Breakdowns and repairs', words: `
고장 | breakdown; out of order
수리하다 | to repair
고치다 | to fix
서비스 센터 | service center
수리 기사 | repair technician
방문하다 | to visit
출장비 | call-out fee
부품 | part; component
교체하다 | to replace
수리비 | repair cost
무상 수리 | free repair
보증 기간 | warranty period
작동하다 | to operate; to work
전원 | power (switch)
켜지다 | to turn on
꺼지다 | to go off; to turn off
물이 새다 | water leaks
변기 | toilet (bowl)
배수구 | drain
전구 | light bulb
화면 | screen
소리가 나다 | to make a sound
점검하다 | to inspect; to check
상태 | condition; state
` },
      { n: 10, ko: '취업', en: 'Getting a job', words: `
취업 | getting a job; employment
구직 | job seeking
구인 광고 | job advertisement
채용 | hiring; recruitment
지원하다 | to apply (for a job)
이력서 | résumé
자기소개서 | cover letter; personal statement
면접 | interview
면접관 | interviewer
신입 | newcomer; entry-level
정규직 | full-time (permanent) position
비정규직 | non-regular position
계약직 | contract position
아르바이트 | part-time job
근무 조건 | working conditions
근무 시간 | working hours
연봉 | annual salary
시급 | hourly wage
최저임금 | minimum wage
4대 보험 | four major social insurances
근로 계약서 | employment contract
우대 | preference; preferential treatment
자격 요건 | qualifications
고용허가제 | Employment Permit System (EPS)
외국인 근로자 | foreign worker
출퇴근 | commuting
` },
      { n: 11, ko: '부동산', en: 'Real estate', words: `
부동산 | real estate; real estate agency
공인중개사 | licensed real estate agent
매매 | buying and selling
전세 | jeonse (lease with a large lump-sum deposit)
월세 | monthly rent
보증금 | deposit
계약금 | down payment
계약서 | contract (document)
집주인 | landlord
세입자 | tenant
계약 기간 | contract period
만기 | expiration (of a term)
중개 수수료 | brokerage fee
매물 | property for sale or rent
평 | pyeong (unit of area, about 3.3 ㎡)
풀옵션 | fully furnished
위치 | location
확정일자 | fixed date (stamp on a lease)
시세 | market price
집을 구하다 | to look for a house
조건 | condition; terms
` },
      { n: 12, ko: '전통 명절', en: 'Traditional holidays', words: `
정월 대보름 | first full moon of the lunar year
부럼 | nuts cracked on Daeboreum
오곡밥 | five-grain rice
단오 | Dano (5th day of the 5th lunar month)
그네뛰기 | swinging
씨름 | ssireum (Korean wrestling)
동지 | winter solstice
팥죽 | red bean porridge
풍습 | custom
유래 | origin
조상 | ancestor
제사 | ancestral rite
지내다 | to hold (a rite); to spend (time)
풍년 | good harvest year
농사 | farming
강강술래 | ganggangsullae (circle dance)
널뛰기 | neolttwigi (seesaw jumping)
연날리기 | kite flying
제기차기 | jegichagi (shuttlecock kicking)
기원하다 | to pray for; to wish for
쫓다 | to drive away; to chase
세시 풍속 | seasonal customs
민속놀이 | folk game
` },
      { n: 13, ko: '직장 생활', en: 'Life at work', words: `
상사 | boss; superior
부하 직원 | subordinate
신입 사원 | new employee
보고하다 | to report
결재 | approval (sign-off)
발표하다 | to present; to announce
제출하다 | to submit
지시하다 | to instruct
협조하다 | to cooperate
입사하다 | to join a company
퇴사하다 | to leave a company
이직하다 | to change jobs
휴직 | leave of absence
연차 | annual leave
병가 | sick leave
육아 휴직 | parental leave
수당 | allowance; extra pay
성과 | performance; results
평가 | evaluation
직장 내 괴롭힘 | workplace harassment
갑질 | abuse of power
일과 삶의 균형 | work-life balance
` },
      { n: 14, ko: '인터넷과 스마트폰', en: 'Internet and smartphones', words: `
스마트폰 | smartphone
앱 | app
설치하다 | to install
삭제하다 | to delete
다운로드하다 | to download
업데이트 | update
검색하다 | to search
로그인하다 | to log in
회원 가입 | sign-up; membership registration
아이디 | user ID
와이파이 | Wi-Fi
데이터 | data
요금제 | phone plan
인터넷 쇼핑 | online shopping
댓글 | comment
게시판 | bulletin board
올리다 | to post; to upload
공유하다 | to share
개인 정보 | personal information
스팸 문자 | spam text
보이스피싱 | voice phishing
중독 | addiction
저장하다 | to save (a file)
` },
      { n: 15, ko: '고민과 상담', en: 'Worries and counseling', words: `
고민 | worry; concern
상담하다 | to consult; to get counseling
상담사 | counselor
조언 | advice
충고 | advice; warning
해결하다 | to solve
해결책 | solution
털어놓다 | to confide; to open up
들어주다 | to listen (to someone)
위로하다 | to comfort; to console
격려하다 | to encourage
힘내다 | to cheer up
극복하다 | to overcome
문제 | problem
스트레스 | stress
우울하다 | depressed; gloomy
불안하다 | anxious
마음이 무겁다 | to feel heavy-hearted
속마음 | true feelings
도움을 청하다 | to ask for help
비밀 | secret
걱정거리 | something to worry about
` },
      { n: 16, ko: '기후와 날씨', en: 'Climate and weather', words: `
기후 | climate
사계절 | four seasons
뚜렷하다 | distinct; clear
영하 | below zero
영상 | above zero
최고 기온 | highest temperature
최저 기온 | lowest temperature
일교차 | daily temperature range
황사 | yellow dust
미세 먼지 | fine dust
태풍 | typhoon
폭우 | heavy rain
폭설 | heavy snow
폭염 | heat wave
한파 | cold wave
열대야 | tropical night
가뭄 | drought
홍수 | flood
소나기 | rain shower
천둥 | thunder
번개 | lightning
습도 | humidity
기상청 | Korea Meteorological Administration
주의보 | weather advisory
지구 온난화 | global warming
` },
    ],
  },

  {
    level: 4, ko: '중급 2', en: 'Intermediate 2',
    units: [
      { file: 'assets/korean-learning/kiip/level4/lesson1.txt' },
      { file: 'assets/korean-learning/kiip/level4/lesson2.txt' },
      { n: 3, ko: '생활 속의 과학', en: 'Science in daily life', words: `
과학 | science
원리 | principle
발명 | invention
발명품 | invention (device)
발견 | discovery
실험 | experiment
연구 | research
개발하다 | to develop
인공 지능 | artificial intelligence (AI)
로봇 | robot
자율 주행 | self-driving
전자레인지 | microwave oven
보관하다 | to store; to keep
온도 | temperature
증발 | evaporation
마찰 | friction
압력 | pressure
열 | heat; fever
전기 | electricity
에너지 | energy
발전하다 | to develop; to advance
효과 | effect
적용하다 | to apply
과학 기술 | science and technology
첨단 | cutting-edge; high-tech
원리를 이용하다 | to use a principle
생활용품 | household goods
편리해지다 | to become convenient
` },
      { n: 4, ko: '한국의 의례', en: 'Korean ceremonies', words: `
의례 | rite; ceremony
관혼상제 | the four ceremonies (coming of age, wedding, funeral, ancestral rites)
성년의 날 | Coming-of-Age Day
신랑 | groom
신부 | bride
하객 | wedding guest
축의금 | congratulatory money (at weddings)
청첩장 | wedding invitation
폐백 | pyebaek (bride's greeting to the in-laws)
주례 | wedding officiant
장례식 | funeral
장례식장 | funeral hall
조문하다 | to pay one's condolences
부의금 | condolence money
빈소 | funeral altar room
상주 | chief mourner
고인 | the deceased
명복을 빌다 | to pray for the soul of the deceased
돌잡이 | doljabi (first-birthday object grab)
백일 | 100th day after birth
환갑 | 60th birthday
칠순 | 70th birthday
예절 | etiquette
절하다 | to bow (deeply)
격식 | formality
조의 | condolences
상복 | mourning clothes
` },
      { n: 5, ko: '문화유산', en: 'Cultural heritage', words: `
문화유산 | cultural heritage
세계 유산 | World Heritage
문화재 | cultural property
국보 | national treasure
보물 | treasure
유적지 | historic site
궁궐 | palace
경복궁 | Gyeongbokgung Palace
불국사 | Bulguksa Temple
석굴암 | Seokguram Grotto
종묘 | Jongmyo Shrine
수원 화성 | Hwaseong Fortress (Suwon)
한옥 | hanok (traditional house)
훈민정음 | Hunminjeongeum (original Hangul text)
팔만대장경 | Tripitaka Koreana
탑 | pagoda; tower
절 | Buddhist temple
왕 | king
왕릉 | royal tomb
조선 | Joseon Dynasty
신라 | Silla Kingdom
고려 | Goryeo Dynasty
보존하다 | to preserve
복원하다 | to restore
훼손 | damage
지정되다 | to be designated
가치 | value
역사적 | historical
등재되다 | to be listed; to be inscribed
` },
      { n: 6, ko: '국제화 시대', en: 'The age of globalization', words: `
국제화 | internationalization
세계화 | globalization
국제 사회 | international community
교류 | exchange
협력 | cooperation
무역 | trade
해외 | overseas
진출하다 | to expand into; to advance into
다국적 기업 | multinational corporation
한류 | Korean Wave (Hallyu)
외국어 | foreign language
유학 | studying abroad
유학생 | international student
이민 | immigration; emigration
국제기구 | international organization
원조 | aid
개발도상국 | developing country
선진국 | developed country
경쟁력 | competitiveness
국경 | border
다양성 | diversity
공존하다 | to coexist
세계 시민 | global citizen
상호 | mutual
의존 | dependence
문화 교류 | cultural exchange
영향을 미치다 | to influence; to affect
` },
      { n: 7, ko: '현대인의 질병', en: 'Modern diseases', words: `
질병 | disease
현대인 | modern people
성인병 | lifestyle disease
고혈압 | high blood pressure
당뇨병 | diabetes
비만 | obesity
암 | cancer
우울증 | depression
불면증 | insomnia
거북목 증후군 | text neck (forward head posture)
손목 터널 증후군 | carpal tunnel syndrome
안구 건조증 | dry eye syndrome
디스크 | herniated disc
운동 부족 | lack of exercise
과로 | overwork
증상 | symptom
원인 | cause
예방하다 | to prevent
치료하다 | to treat; to cure
진단 | diagnosis
수술 | surgery
입원하다 | to be hospitalized
퇴원하다 | to leave the hospital
건강 보험 | health insurance
만성 | chronic
유전 | heredity
생활 습관 | lifestyle habits
정기 검진 | regular checkup
` },
      { n: 8, ko: '정보화 사회', en: 'Information society', words: `
정보화 사회 | information society
정보 | information
디지털 | digital
온라인 | online
비대면 | contactless; non-face-to-face
전자 상거래 | e-commerce
인터넷 뱅킹 | internet banking
키오스크 | kiosk
개인 정보 유출 | personal information leak
사이버 범죄 | cybercrime
악성 댓글 | malicious comment
가짜 뉴스 | fake news
저작권 | copyright
불법 다운로드 | illegal download
디지털 격차 | digital divide
빅데이터 | big data
사생활 | privacy; private life
침해 | infringement; violation
보안 | security
소셜 미디어 | social media
1인 미디어 | one-person media (personal channel)
구독하다 | to subscribe
활용하다 | to make use of
의존하다 | to depend on
확산되다 | to spread
해킹 | hacking
` },
      { n: 9, ko: '사건과 사고', en: 'Incidents and accidents', words: `
사건 | incident; case
사고 | accident
교통사고 | traffic accident
화재 | fire (disaster)
도난 | theft
도둑 | thief
소매치기 | pickpocket
사기 | fraud; scam
피해 | damage; harm
피해자 | victim
가해자 | perpetrator; offender
범인 | criminal; culprit
목격자 | witness
신고하다 | to report (to the police)
112 | 112 (police emergency number)
119 | 119 (fire and ambulance number)
구조하다 | to rescue
구급차 | ambulance
응급실 | emergency room
부상 | injury
사망 | death
안전 | safety
대피하다 | to evacuate
지진 | earthquake
재난 | disaster
부주의 | carelessness
음주 운전 | drunk driving
발생하다 | to occur; to happen
` },
      { n: 10, ko: '언어생활', en: 'Language in daily life', words: `
언어 | language
표준어 | standard language
사투리 | dialect
줄임말 | abbreviation; shortened word
신조어 | newly coined word
유행어 | buzzword
외래어 | loanword
고유어 | native Korean word
한자어 | Sino-Korean word
높임말 | honorific language
맞춤법 | spelling rules
띄어쓰기 | word spacing
발음 | pronunciation
억양 | intonation
의사소통 | communication
표현 | expression
속담 | proverb
관용어 | idiom
어휘 | vocabulary
의미 | meaning
문법 | grammar
비속어 | slang; vulgar language
오해하다 | to misunderstand
바르게 쓰다 | to use correctly
` },
      { n: 11, ko: '교육 제도', en: 'Education system', words: `
교육 제도 | education system
의무 교육 | compulsory education
유치원 | kindergarten
초등학교 | elementary school
중학교 | middle school
고등학교 | high school
학년 | grade; school year
학기 | semester
수능 | CSAT (college entrance exam)
입시 | entrance exam
사교육 | private education
공교육 | public education
장학금 | scholarship
등록금 | tuition
검정고시 | high school equivalency exam
방과 후 수업 | after-school class
교과서 | textbook
담임 선생님 | homeroom teacher
학부모 | parent of a student
성적 | grades
교육열 | zeal for education
평생 교육 | lifelong education
진학하다 | to go on to the next school
학교 폭력 | school violence
` },
      { n: 12, ko: '선거와 투표', en: 'Elections and voting', words: `
선거 | election
투표하다 | to vote
투표소 | polling station
유권자 | voter
후보 | candidate
공약 | campaign promise
당선되다 | to be elected
낙선하다 | to lose an election
대통령 | president
국회의원 | member of the National Assembly
지방 선거 | local election
시장 | mayor; market
정당 | political party
선거권 | right to vote
피선거권 | right to run for office
투표율 | voter turnout
사전 투표 | early voting
개표 | vote counting
민주주의 | democracy
국민 | citizens; the people
참여하다 | to participate
비밀 투표 | secret ballot
선거 운동 | election campaign
여론 조사 | opinion poll
대표 | representative
임기 | term of office
주민 | resident
` },
      { n: 13, ko: '환경 보호', en: 'Protecting the environment', words: `
환경 | environment
보호하다 | to protect
환경 오염 | environmental pollution
대기 오염 | air pollution
수질 오염 | water pollution
토양 오염 | soil pollution
일회용품 | disposable products
플라스틱 | plastic
분리배출 | sorting waste for disposal
에너지 절약 | saving energy
대중교통 | public transportation
탄소 | carbon
배출 | emission; discharge
온실가스 | greenhouse gas
기후 변화 | climate change
친환경 | eco-friendly
장바구니 | reusable shopping bag
텀블러 | tumbler (reusable cup)
멸종 | extinction
생태계 | ecosystem
자원 | resources
실천하다 | to put into practice
캠페인 | campaign
미세 플라스틱 | microplastic
줄이다 | to reduce
` },
      { n: 14, ko: '생활과 경제', en: 'Daily life and the economy', words: `
경제 | economy
물가 | prices; cost of living
오르다 | to rise; to go up
내리다 | to fall; to go down
경기 | economic conditions
불황 | recession
호황 | boom
금리 | interest rate
주식 | stock; shares
투자하다 | to invest
적금 | installment savings
예금 | deposit (savings)
세금 | tax
소득 | income
연말정산 | year-end tax settlement
국민연금 | National Pension
건강 보험료 | health insurance premium
소비자 | consumer
생산자 | producer
수요 | demand
공급 | supply
실업 | unemployment
일자리 | job; position
재테크 | personal finance; money management
가계 | household finances
` },
      { n: 15, ko: '법과 질서', en: 'Law and order', words: `
법 | law
질서 | order
어기다 | to break (a rule)
위반하다 | to violate
처벌 | punishment
벌금 | fine (penalty)
과태료 | administrative fine
범죄 | crime
불법 | illegal
합법 | legal
권리 | right
의무 | duty; obligation
헌법 | constitution
법원 | court
재판 | trial
판사 | judge
변호사 | lawyer
검사 | prosecutor
경찰 | police
고소하다 | to file a complaint; to sue
법률 상담 | legal counseling
무단 횡단 | jaywalking
신호 위반 | running a red light
무단 투기 | illegal dumping
공공질서 | public order
기초 질서 | basic public order
체류 자격 | visa status; status of stay
` },
      { n: 16, ko: '이민 생활', en: 'Life as an immigrant', words: `
이민 생활 | immigrant life
사회 통합 | social integration
사회통합프로그램 | Korea Immigration and Integration Program (KIIP)
귀화 시험 | naturalization test
국적 취득 | acquiring nationality
결혼 이민자 | marriage immigrant
이주 노동자 | migrant worker
동포 | overseas Korean; compatriot
다문화 사회 | multicultural society
정체성 | identity
이중 언어 | bilingual
모국어 | mother tongue
모국 | home country
기여하다 | to contribute
공헌 | contribution
역량 | capability; competence
자립 | self-reliance
자조 모임 | self-help group
멘토 | mentor
성공담 | success story
꿈을 이루다 | to achieve a dream
희망 | hope
포기하다 | to give up
도전하다 | to take on a challenge
` },
    ],
  },

  {
    level: 5, ko: '한국사회 이해', en: 'Understanding Korean Society',
    units: [
      { ko: '한국의 상징과 지리', en: 'Symbols and geography of Korea', words: `
태극기 | Taegeukgi (Korean flag)
애국가 | national anthem
무궁화 | rose of Sharon (national flower)
국경일 | national holiday
삼일절 | Independence Movement Day (March 1)
광복절 | National Liberation Day (August 15)
개천절 | National Foundation Day (October 3)
한글날 | Hangul Day (October 9)
제헌절 | Constitution Day (July 17)
서울특별시 | Seoul Special City
광역시 | metropolitan city
특별자치도 | special self-governing province
행정 구역 | administrative district
한반도 | Korean Peninsula
동해 | East Sea
서해 | West Sea (Yellow Sea)
백두산 | Mt. Baekdu
한라산 | Mt. Halla
한강 | Han River
독도 | Dokdo
평야 | plain
산맥 | mountain range
분단 | division (of Korea)
휴전선 | armistice line
통일 | reunification
` },
      { ko: '정치와 민주주의', en: 'Politics and democracy', words: `
삼권 분립 | separation of powers
입법부 | legislature
행정부 | executive branch
사법부 | judiciary
국회 | National Assembly
정부 | government
대법원 | Supreme Court
헌법재판소 | Constitutional Court
국무총리 | prime minister
장관 | minister
지방 자치 | local self-government
지방 자치 단체 | local government
시민 단체 | civic group
여당 | ruling party
야당 | opposition party
국민 주권 | popular sovereignty
기본권 | fundamental rights
평등권 | right to equality
자유권 | right to freedom
참정권 | right to political participation
사회권 | social rights
청구권 | right to petition
납세의 의무 | duty to pay taxes
국방의 의무 | duty of national defense
교육의 의무 | duty to educate (one's children)
근로의 의무 | duty to work
` },
      { ko: '경제와 사회', en: 'Economy and society', words: `
시장 경제 | market economy
한강의 기적 | Miracle on the Han River
경제 성장 | economic growth
산업화 | industrialization
반도체 | semiconductor
조선업 | shipbuilding industry
자동차 산업 | automobile industry
중소기업 | small and medium-sized business
대기업 | large corporation
근로자 | worker; employee
노동조합 | labor union
사회 보장 제도 | social security system
고용 보험 | employment insurance
산재 보험 | industrial accident insurance
기초 생활 보장 | basic livelihood security
도시화 | urbanization
금융 | finance
신용 | credit
공정 거래 | fair trade
자영업 | self-employment
창업 | starting a business
` },
      { ko: '역사', en: 'History', words: `
고조선 | Gojoseon (first Korean kingdom)
단군 | Dangun (legendary founder of Gojoseon)
삼국 시대 | Three Kingdoms period
고구려 | Goguryeo
백제 | Baekje
통일 신라 | Unified Silla
발해 | Balhae
세종대왕 | King Sejong the Great
이순신 | Admiral Yi Sun-sin
임진왜란 | Imjin War (Japanese invasion of 1592)
일제 강점기 | Japanese colonial period
독립운동 | independence movement
3·1 운동 | March 1st Movement
대한민국 임시 정부 | Provisional Government of the Republic of Korea
광복 | liberation (1945)
정부 수립 | founding of the government (1948)
6·25 전쟁 | Korean War
휴전 | armistice; ceasefire
4·19 혁명 | April 19 Revolution
5·18 민주화 운동 | May 18 Democratic Uprising
민주화 | democratization
서울 올림픽 | Seoul Olympics (1988)
금속 활자 | metal movable type
측우기 | rain gauge
` },
      { ko: '생활과 법', en: 'Law in daily life', words: `
출생 신고 | birth registration
혼인 신고 | marriage registration
가족관계증명서 | family relationship certificate
주민등록 | resident registration
상속 | inheritance
유언 | will (testament)
근로기준법 | Labor Standards Act
임금 체불 | unpaid wages
퇴직금 | severance pay
부당 해고 | unfair dismissal
산업 재해 | industrial accident
고용노동부 | Ministry of Employment and Labor
소송 | lawsuit
한국소비자원 | Korea Consumer Agency
가정 폭력 | domestic violence
아동 학대 | child abuse
성희롱 | sexual harassment
대한법률구조공단 | Korea Legal Aid Corporation
형사 | criminal (case)
민사 | civil (case)
임대차 | lease
등기 | registration (of property)
출입국관리법 | Immigration Act
` },
      { ko: '한국의 문화', en: 'Korean culture', words: `
김장 | kimjang (making kimchi for winter)
온돌 | ondol (floor heating)
한식 | Korean food
발효 음식 | fermented food
판소리 | pansori (narrative singing)
탈춤 | mask dance
사물놀이 | samulnori (percussion quartet)
태권도 | taekwondo
아리랑 | Arirang (folk song)
한지 | hanji (Korean paper)
도자기 | ceramics; pottery
청자 | celadon
백자 | white porcelain
서예 | calligraphy
유교 | Confucianism
불교 | Buddhism
종교의 자유 | freedom of religion
공휴일 | public holiday
대체 공휴일 | substitute holiday
띠 | Chinese zodiac sign
만 나이 | international age
호칭 | form of address
경조사 | family events (weddings and funerals)
품앗이 | pumasi (exchange of labor)
계 | gye (mutual savings club)
` },
    ],
  },
];
