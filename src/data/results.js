const personalityTraits = [
  '유머 감각이 넘치고 함께 있으면 늘 웃음이 끊이지 않는',
  '조용하지만 깊은 내면을 가진 신비로운',
  '열정적이고 에너지가 넘치는',
  '차분하고 지적인 매력을 가진',
  '다정하고 배려심이 깊은',
  '독립적이고 자신만의 세계가 뚜렷한',
  '사교적이고 어디서든 인기 많은',
  '예술적 감각이 뛰어난 감성적인',
  '리더십이 있고 카리스마 넘치는',
  '순수하고 맑은 영혼을 가진'
]

const appearances = [
  '부드러운 인상',
  '시크한 외모',
  '귀여운 매력',
  '세련된 분위기',
  '따뜻한 미소',
  '날카로운 눈매',
  '청순한 이미지',
  '강렬한 카리스마',
  '편안한 인상',
  '도시적인 느낌'
]

const hobbies = [
  '카페에서 책 읽기를 좋아하고',
  '운동을 즐기며 건강을 챙기고',
  '음악 감상과 악기 연주를 즐기고',
  '여행을 통해 새로운 경험을 추구하고',
  '요리로 사랑을 표현하며',
  '영화와 드라마 감상을 좋아하고',
  '게임을 통해 스트레스를 풀고',
  '사진 찍는 것을 좋아하며',
  '산책과 자연을 즐기고',
  '새로운 맛집 탐방을 즐기며'
]

const loveStyles = [
  '연인에게 매일 연락하는 다정한 스타일입니다.',
  '말보다 행동으로 사랑을 표현하는 타입입니다.',
  '서로의 공간을 존중하면서 깊이 사랑하는 스타일입니다.',
  '함께하는 시간을 소중히 여기는 타입입니다.',
  '작은 기념일도 챙기는 로맨틱한 연인입니다.',
  '진지하게 미래를 계획하는 스타일입니다.',
  '유머와 장난으로 즐거운 연애를 하는 타입입니다.',
  '감정 표현이 솔직하고 직접적인 스타일입니다.'
]

function seededRandom(seed) {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

export function generateResult(data) {
  const { myGender, targetGender, birthYear, birthMonth, birthDay, birthHour, mbti } = data

  // 입력값을 기반으로 시드 생성
  const seed = (birthYear * 10000 + birthMonth * 100 + birthDay) * 24 + birthHour + mbti.charCodeAt(0)

  const rand1 = seededRandom(seed)
  const rand2 = seededRandom(seed + 1)
  const rand3 = seededRandom(seed + 2)
  const rand4 = seededRandom(seed + 3)
  const rand5 = seededRandom(seed + 4)

  const trait = personalityTraits[Math.floor(rand1 * personalityTraits.length)]
  const appearance = appearances[Math.floor(rand2 * appearances.length)]
  const hobby = hobbies[Math.floor(rand3 * hobbies.length)]
  const loveStyle = loveStyles[Math.floor(rand4 * loveStyles.length)]

  // 만날 확률 계산 (15% ~ 85%)
  const probability = Math.floor(rand5 * 70) + 15

  const genderText = targetGender === 'male' ? '남성' : '여성'

  const description = `당신의 이상형은 ${appearance}의 ${genderText}입니다. ${trait} 성격을 가졌으며, ${hobby} 일상을 보냅니다. ${loveStyle}`

  return {
    description,
    probability,
    targetGender
  }
}
