import templates from '../data/templates.json';

/**
 * MBTI와 오행을 입력받아 templates.json에서 해당 조합을 찾아 반환합니다.
 * 결과에 faceType, hairType도 포함해서 반환합니다.
 *
 * @param {string} mbti - MBTI 유형 (예: "ENFP")
 * @param {string} element - 오행 (예: "목", "화", "토", "금", "수")
 * @returns {Object | undefined} - 매칭되는 이상형 정보 객체 또는 undefined
 */
export async function matchIdealType(mbti, element) {
  const found = templates.find(
    (template) => template.mbti === mbti && template.element === element
  );
  return found;
}

// 예시 사용법 (콘솔에서 확인용)
// matchIdealType("ENFP", "목").then(result => console.log(result));
// matchIdealType("ENFP", "화").then(result => console.log(result));
