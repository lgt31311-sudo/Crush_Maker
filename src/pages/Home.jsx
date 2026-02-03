import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mbtiTypes } from '../data/mbti'
import './Home.css'

function Home() {
  const navigate = useNavigate()
  const currentYear = new Date().getFullYear()

  const [formData, setFormData] = useState({
    myGender: '',
    targetGender: '',
    birthYear: '',
    birthMonth: '',
    birthDay: '',
    birthHour: '',
    mbti: ''
  })

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // 유효성 검사
    const { myGender, targetGender, birthYear, birthMonth, birthDay, birthHour, mbti } = formData
    if (!myGender || !targetGender || !birthYear || !birthMonth || !birthDay || !birthHour || !mbti) {
      alert('모든 항목을 입력해주세요.')
      return
    }

    // 결과 페이지로 이동
    navigate('/result', { state: formData })
  }

  const years = Array.from({ length: 100 }, (_, i) => currentYear - i)
  const months = Array.from({ length: 12 }, (_, i) => i + 1)
  const days = Array.from({ length: 31 }, (_, i) => i + 1)
  const hours = Array.from({ length: 24 }, (_, i) => i)

  return (
    <div className="home">
      <div className="container">
        <h1 className="title">💘 이상형 찾기</h1>
        <p className="subtitle">당신의 운명적인 이상형을 찾아드립니다</p>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label className="label">내 성별</label>
            <div className="gender-buttons">
              <button
                type="button"
                className={`gender-btn ${formData.myGender === 'male' ? 'active' : ''}`}
                onClick={() => handleChange('myGender', 'male')}
              >
                남성
              </button>
              <button
                type="button"
                className={`gender-btn ${formData.myGender === 'female' ? 'active' : ''}`}
                onClick={() => handleChange('myGender', 'female')}
              >
                여성
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="label">이상형 성별</label>
            <div className="gender-buttons">
              <button
                type="button"
                className={`gender-btn ${formData.targetGender === 'male' ? 'active' : ''}`}
                onClick={() => handleChange('targetGender', 'male')}
              >
                남성
              </button>
              <button
                type="button"
                className={`gender-btn ${formData.targetGender === 'female' ? 'active' : ''}`}
                onClick={() => handleChange('targetGender', 'female')}
              >
                여성
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="label">생년월일시</label>
            <div className="date-inputs">
              <select
                value={formData.birthYear}
                onChange={(e) => handleChange('birthYear', e.target.value)}
                className="select"
              >
                <option value="">년</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}년</option>
                ))}
              </select>
              <select
                value={formData.birthMonth}
                onChange={(e) => handleChange('birthMonth', e.target.value)}
                className="select"
              >
                <option value="">월</option>
                {months.map(month => (
                  <option key={month} value={month}>{month}월</option>
                ))}
              </select>
              <select
                value={formData.birthDay}
                onChange={(e) => handleChange('birthDay', e.target.value)}
                className="select"
              >
                <option value="">일</option>
                {days.map(day => (
                  <option key={day} value={day}>{day}일</option>
                ))}
              </select>
              <select
                value={formData.birthHour}
                onChange={(e) => handleChange('birthHour', e.target.value)}
                className="select"
              >
                <option value="">시</option>
                {hours.map(hour => (
                  <option key={hour} value={hour}>{hour}시</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="label">MBTI</label>
            <div className="mbti-grid">
              {mbtiTypes.map(type => (
                <button
                  key={type}
                  type="button"
                  className={`mbti-btn ${formData.mbti === type ? 'active' : ''}`}
                  onClick={() => handleChange('mbti', type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="submit-btn">
            이상형 찾기 💕
          </button>
        </form>
      </div>
    </div>
  )
}

export default Home
