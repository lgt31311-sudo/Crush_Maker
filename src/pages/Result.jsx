import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { generateResult } from '../data/results'
import './Result.css'

function Result() {
  const location = useLocation()
  const navigate = useNavigate()
  const [result, setResult] = useState(null)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    if (!location.state) {
      navigate('/')
      return
    }

    const generatedResult = generateResult(location.state)
    setResult(generatedResult)

    // 애니메이션을 위한 딜레이
    setTimeout(() => setShowContent(true), 100)
  }, [location.state, navigate])

  const handleRetry = () => {
    navigate('/')
  }

  if (!result) {
    return null
  }

  return (
    <div className="result-page">
      <div className={`result-container ${showContent ? 'show' : ''}`}>
        <h1 className="result-title">💘 당신의 이상형</h1>

        <div className="result-card">
          <div className="image-placeholder">
            <span className="placeholder-icon">
              {result.targetGender === 'male' ? '👨' : '👩'}
            </span>
            <p className="placeholder-text">이미지 준비중</p>
          </div>

          <div className="result-content">
            <p className="description">{result.description}</p>

            <div className="probability-section">
              <p className="probability-label">만날 확률</p>
              <div className="probability-bar">
                <div
                  className="probability-fill"
                  style={{ width: `${result.probability}%` }}
                />
              </div>
              <p className="probability-value">{result.probability}%</p>
            </div>
          </div>
        </div>

        <button onClick={handleRetry} className="retry-btn">
          다시 뽑기 🔄
        </button>

        <p className="disclaimer">
          * 이 결과는 재미로만 봐주세요! 실제 운명은 당신이 만들어가는 것입니다 💪
        </p>
      </div>
    </div>
  )
}

export default Result
