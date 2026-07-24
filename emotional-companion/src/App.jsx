import { useState, useEffect } from 'react'
import './App.css'

// 模拟的 AI 回复数据
const emotionalResponses = [
  "我理解你的感受，能和我多说一些吗？",
  "听起来这对你来说很重要。你现在的感受是怎样的？",
  "感谢你的分享。每个人都会有这样的时候，你并不孤单。",
  "我能感受到你的困扰。让我们一起慢慢梳理这个问题。",
  "你的感受是完全正常的。想聊聊是什么让你有这种感觉的吗？",
  "我在这里倾听你。继续说，我在听。",
  "这需要勇气来面对。你已经做得很好了。",
  "情绪就像波浪，会来也会去。你现在感觉怎么样？"
]

// 情绪选项
const moodOptions = [
  { emoji: '😊', label: '开心', color: '#FFD700' },
  { emoji: '😌', label: '平静', color: '#90EE90' },
  { emoji: '😔', label: '难过', color: '#87CEEB' },
  { emoji: '😠', label: '生气', color: '#FF6B6B' },
  { emoji: '😰', label: '焦虑', color: '#DDA0DD' },
  { emoji: '😴', label: '疲惫', color: '#D3D3D3' }
]

function App() {
  const [activeTab, setActiveTab] = useState('chat')
  const [messages, setMessages] = useState([
    { id: 1, text: '你好！我是你的情感陪伴助手。今天过得怎么样？有什么想和我聊的吗？💙', sender: 'bot', timestamp: new Date() }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [diaryEntries, setDiaryEntries] = useState([])
  const [newEntry, setNewEntry] = useState({ title: '', content: '', mood: '' })
  const [selectedMood, setSelectedMood] = useState(null)
  const [moodHistory, setMoodHistory] = useState([])

  // 加载本地存储的数据
  useEffect(() => {
    const savedDiaries = localStorage.getItem('diaryEntries')
    const savedMoods = localStorage.getItem('moodHistory')
    if (savedDiaries) setDiaryEntries(JSON.parse(savedDiaries))
    if (savedMoods) setMoodHistory(JSON.parse(savedMoods))
  }, [])

  // 保存数据到本地存储
  useEffect(() => {
    localStorage.setItem('diaryEntries', JSON.stringify(diaryEntries))
  }, [diaryEntries])

  useEffect(() => {
    localStorage.setItem('moodHistory', JSON.stringify(moodHistory))
  }, [moodHistory])

  // 发送消息
  const sendMessage = () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // 模拟 AI 回复延迟
    setTimeout(() => {
      const randomResponse = emotionalResponses[Math.floor(Math.random() * emotionalResponses.length)]
      const botMessage = {
        id: messages.length + 2,
        text: randomResponse,
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  // 记录情绪
  const recordMood = (mood) => {
    const moodRecord = {
      id: Date.now(),
      mood: mood,
      timestamp: new Date().toISOString()
    }
    setMoodHistory(prev => [moodRecord, ...prev.slice(0, 29)]) // 保留最近 30 条记录
    setSelectedMood(mood)
  }

  // 添加日记
  const addDiaryEntry = () => {
    if (!newEntry.title.trim() || !newEntry.content.trim()) return

    const entry = {
      id: Date.now(),
      ...newEntry,
      timestamp: new Date().toISOString()
    }
    setDiaryEntries(prev => [entry, ...prev])
    setNewEntry({ title: '', content: '', mood: '' })
  }

  // 删除日记
  const deleteDiaryEntry = (id) => {
    setDiaryEntries(prev => prev.filter(entry => entry.id !== id))
  }

  // 格式化时间
  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>💙 心灵港湾</h1>
        <p>你的情感陪伴空间</p>
      </header>

      <nav className="nav-tabs">
        <button 
          className={`tab ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => setActiveTab('chat')}
        >
          💬 倾诉聊天
        </button>
        <button 
          className={`tab ${activeTab === 'diary' ? 'active' : ''}`}
          onClick={() => setActiveTab('diary')}
        >
          📔 情感日记
        </button>
        <button 
          className={`tab ${activeTab === 'mood' ? 'active' : ''}`}
          onClick={() => setActiveTab('mood')}
        >
          📊 情绪追踪
        </button>
      </nav>

      <main className="main-content">
        {activeTab === 'chat' && (
          <div className="chat-container">
            <div className="messages-container">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
                >
                  <div className="message-content">{message.text}</div>
                  <div className="message-time">{formatTime(message.timestamp)}</div>
                </div>
              ))}
              {isTyping && (
                <div className="message bot-message">
                  <div className="typing-indicator">正在输入...</div>
                </div>
              )}
            </div>
            <div className="input-container">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="分享你的感受..."
                className="message-input"
              />
              <button onClick={sendMessage} className="send-button">发送</button>
            </div>
          </div>
        )}

        {activeTab === 'diary' && (
          <div className="diary-container">
            <div className="diary-form">
              <h2>写一篇新日记</h2>
              <input
                type="text"
                placeholder="标题"
                value={newEntry.title}
                onChange={(e) => setNewEntry(prev => ({ ...prev, title: e.target.value }))}
                className="diary-title-input"
              />
              <textarea
                placeholder="写下你的心情和想法..."
                value={newEntry.content}
                onChange={(e) => setNewEntry(prev => ({ ...prev, content: e.target.value }))}
                className="diary-content-input"
                rows="5"
              />
              <div className="mood-selector">
                <span>选择今天的心情：</span>
                <div className="mood-options">
                  {moodOptions.map((mood, index) => (
                    <button
                      key={index}
                      className={`mood-option ${newEntry.mood === mood.label ? 'selected' : ''}`}
                      onClick={() => setNewEntry(prev => ({ ...prev, mood: mood.label }))}
                      title={mood.label}
                    >
                      {mood.emoji}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={addDiaryEntry} className="save-diary-button">保存日记</button>
            </div>

            <div className="diary-entries">
              <h2>我的日记</h2>
              {diaryEntries.length === 0 ? (
                <p className="no-entries">还没有日记，开始记录你的心情吧~</p>
              ) : (
                diaryEntries.map((entry) => (
                  <div key={entry.id} className="diary-entry">
                    <div className="diary-entry-header">
                      <h3>{entry.title}</h3>
                      <div className="diary-meta">
                        {entry.mood && <span className="diary-mood">{entry.mood}</span>}
                        <span className="diary-date">{formatDate(entry.timestamp)}</span>
                      </div>
                    </div>
                    <p className="diary-content">{entry.content}</p>
                    <button 
                      onClick={() => deleteDiaryEntry(entry.id)}
                      className="delete-diary-button"
                    >
                      删除
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'mood' && (
          <div className="mood-container">
            <h2>今天感觉如何？</h2>
            <div className="current-mood-selector">
              {moodOptions.map((mood, index) => (
                <button
                  key={index}
                  className={`mood-button ${selectedMood === mood.label ? 'selected' : ''}`}
                  onClick={() => recordMood(mood)}
                  style={{ borderColor: mood.color }}
                >
                  <span className="mood-emoji">{mood.emoji}</span>
                  <span className="mood-label">{mood.label}</span>
                </button>
              ))}
            </div>

            {selectedMood && (
              <div className="mood-recorded">
                ✓ 已记录：你今天感觉{selectedMood.label}
              </div>
            )}

            <div className="mood-history">
              <h3>最近的情绪记录</h3>
              {moodHistory.length === 0 ? (
                <p className="no-mood">还没有情绪记录，点击上方按钮开始记录吧~</p>
              ) : (
                <div className="mood-timeline">
                  {moodHistory.slice(0, 14).map((record, index) => (
                    <div key={record.id} className="mood-item">
                      <span className="mood-item-emoji">{record.mood.emoji}</span>
                      <span className="mood-item-date">{formatDate(record.timestamp)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {moodHistory.length > 0 && (
              <div className="mood-stats">
                <h3>情绪统计</h3>
                <p>总共记录了 {moodHistory.length} 次情绪</p>
                <div className="mood-distribution">
                  {moodOptions.map((option, index) => {
                    const count = moodHistory.filter(r => r.mood.label === option.label).length
                    const percentage = moodHistory.length > 0 ? (count / moodHistory.length * 100).toFixed(1) : 0
                    return (
                      <div key={index} className="mood-stat-item">
                        <span>{option.emoji} {option.label}</span>
                        <div className="stat-bar">
                          <div 
                            className="stat-fill" 
                            style={{ width: `${percentage}%`, backgroundColor: option.color }}
                          ></div>
                        </div>
                        <span>{count}次</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>记住：你的感受很重要，你并不孤单 💙</p>
      </footer>
    </div>
  )
}

export default App
