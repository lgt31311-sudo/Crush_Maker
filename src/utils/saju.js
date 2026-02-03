import { Solar } from 'lunar-javascript'

// 천간 (10개)
const CHEONGAN = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계']
const CHEONGAN_HANJA = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']

// 지지 (12개)
const JIJI = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해']
const JIJI_HANJA = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']

// 천간 → 오행 매핑 (한글 + 한자)
const CHEONGAN_TO_OHENG = {
  // 한글
  '갑': '목', '을': '목',
  '병': '화', '정': '화',
  '무': '토', '기': '토',
  '경': '금', '신': '금',
  '임': '수', '계': '수',
  // 한자
  '甲': '목', '乙': '목',
  '丙': '화', '丁': '화',
  '戊': '토', '己': '토',
  '庚': '금', '辛': '금',
  '壬': '수', '癸': '수'
}

// 오행 정보
const OHENG_INFO = {
  '목': {
    name: '목(木)',
    element: '나무',
    color: '#22c55e',
    traits: '성장, 인자함, 창의성',
    description: '봄의 기운을 가진 당신은 새로운 시작과 성장을 상징합니다. 인자하고 창의적이며, 다른 사람을 돕는 것을 좋아합니다.'
  },
  '화': {
    name: '화(火)',
    element: '불',
    color: '#ef4444',
    traits: '열정, 예의, 활력',
    description: '여름의 기운을 가진 당신은 열정과 활력이 넘칩니다. 예의 바르고 따뜻한 마음을 가졌으며, 주변을 밝게 만듭니다.'
  },
  '토': {
    name: '토(土)',
    element: '흙',
    color: '#eab308',
    traits: '신뢰, 안정, 중재',
    description: '환절기의 기운을 가진 당신은 안정감과 신뢰를 상징합니다. 중립적이고 포용력이 있으며, 사람들 사이를 조화롭게 합니다.'
  },
  '금': {
    name: '금(金)',
    element: '쇠',
    color: '#a1a1aa',
    traits: '결단력, 의리, 정의',
    description: '가을의 기운을 가진 당신은 결단력과 의리를 상징합니다. 정의감이 강하고, 한번 맺은 인연을 소중히 여깁니다.'
  },
  '수': {
    name: '수(水)',
    element: '물',
    color: '#3b82f6',
    traits: '지혜, 유연함, 소통',
    description: '겨울의 기운을 가진 당신은 지혜와 유연함을 상징합니다. 상황에 잘 적응하고, 깊은 사고력을 가졌습니다.'
  }
}

/**
 * 생년월일시로 사주팔자 계산
 * @param {number} year - 년 (양력)
 * @param {number} month - 월 (1-12)
 * @param {number} day - 일 (1-31)
 * @param {number} hour - 시 (0-23)
 * @returns {object} 사주 정보
 */
export function calculateSaju(year, month, day, hour) {
  // Solar 객체 생성 (양력 기준)
  const solar = Solar.fromYmdHms(year, month, day, hour, 0, 0)
  const lunar = solar.getLunar()

  // 사주팔자 추출
  const bazi = lunar.getEightChar()

  // 연주 (年柱)
  const yearGan = bazi.getYearGan()   // 연간
  const yearZhi = bazi.getYearZhi()   // 연지

  // 월주 (月柱)
  const monthGan = bazi.getMonthGan() // 월간
  const monthZhi = bazi.getMonthZhi() // 월지

  // 일주 (日柱)
  const dayGan = bazi.getDayGan()     // 일간 (본명)
  const dayZhi = bazi.getDayZhi()     // 일지

  // 시주 (時柱)
  const hourGan = bazi.getTimeGan()   // 시간
  const hourZhi = bazi.getTimeZhi()   // 시지

  return {
    // 사주팔자 전체
    year: { gan: yearGan, zhi: yearZhi },
    month: { gan: monthGan, zhi: monthZhi },
    day: { gan: dayGan, zhi: dayZhi },
    hour: { gan: hourGan, zhi: hourZhi },

    // 일간 (가장 중요한 본명)
    dayGan,

    // 사주 문자열
    sajuString: `${yearGan}${yearZhi} ${monthGan}${monthZhi} ${dayGan}${dayZhi} ${hourGan}${hourZhi}`
  }
}

/**
 * 천간을 오행으로 변환
 * @param {string} gan - 천간 (갑, 을, 병, 정, 무, 기, 경, 신, 임, 계)
 * @returns {string} 오행 (목, 화, 토, 금, 수)
 */
export function ganToOheng(gan) {
  return CHEONGAN_TO_OHENG[gan] || null
}

/**
 * 일간으로 오행 정보 가져오기
 * @param {string} dayGan - 일간
 * @returns {object} 오행 상세 정보
 */
export function getDayGanOhengInfo(dayGan) {
  const oheng = ganToOheng(dayGan)
  if (!oheng) return null

  return {
    dayGan,
    oheng,
    ...OHENG_INFO[oheng]
  }
}

/**
 * 생년월일시로 오행 정보 한번에 가져오기
 * @param {number} year - 년
 * @param {number} month - 월
 * @param {number} day - 일
 * @param {number} hour - 시
 * @returns {object} 사주 및 오행 정보
 */
export function getSajuOheng(year, month, day, hour) {
  const saju = calculateSaju(year, month, day, hour)
  const ohengInfo = getDayGanOhengInfo(saju.dayGan)

  return {
    ...saju,
    ohengInfo
  }
}

// 상수 export
export { CHEONGAN, CHEONGAN_HANJA, JIJI, JIJI_HANJA, CHEONGAN_TO_OHENG, OHENG_INFO }
