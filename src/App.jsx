import { useState, useEffect } from 'react'

function App() {
  const [timeLeft, setTimeLeft] = useState(2879 * 60 + 53) // Convert to seconds
  const [bidAmount, setBidAmount] = useState('1050000')
  const [currentBid, setCurrentBid] = useState(1000000)
  const [bidHistory, setBidHistory] = useState([
    {
      id: 1,
      bidder: 'Bạn',
      time: '09:18:23',
      amount: 200000,
      isCurrentUser: true
    },
    {
      id: 2,
      bidder: 'Mark Minekov',
      time: '#189304',
      amount: 50000,
      isCurrentUser: false
    },
    {
      id: 3,
      bidder: 'Mark Minekov',
      time: '#189304',
      amount: 50000,
      isCurrentUser: false
    },
    {
      id: 4,
      bidder: 'Bạn',
      time: '09:18:23',
      amount: 200000,
      isCurrentUser: true
    },
    {
      id: 5,
      bidder: 'Mark Minekov',
      time: '#189304',
      amount: 50000,
      isCurrentUser: false
    }
  ])

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) return 0
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours} giờ ${minutes} phút ${secs} giây`
    }
    return `${minutes} phút ${secs} giây`
  }

  const formatNumber = (num) => {
    return parseInt(num).toLocaleString('en-US')
  }

  const handleBidInput = (e) => {
    let value = e.target.value.replace(/[^\d]/g, '')
    if (value) {
      value = parseInt(value).toLocaleString('en-US')
    }
    setBidAmount(value)
  }

  const handlePlaceBid = () => {
    const bidValue = parseInt(bidAmount.replace(/,/g, ''))
    if (bidValue && bidValue > currentBid) {
      const newBid = {
        id: Date.now(),
        bidder: 'Bạn',
        time: new Date().toLocaleTimeString('vi-VN'),
        amount: bidValue - currentBid,
        isCurrentUser: true
      }
      
      setBidHistory(prev => [newBid, ...prev])
      setCurrentBid(bidValue)
      setBidAmount((bidValue + 50000).toLocaleString('en-US'))
    }
  }

  const items = [
    { name: '[RL] Benefactor ASG P...', rarity: 'rare' },
    { name: '[RL] Benefactor ASG P...', rarity: 'epic' },
    { name: '[RL] Benefactor ASG P...', rarity: 'legendary' },
    { name: '[RL] Benefactor ASG P...', rarity: 'legendary' },
    { name: '[RL] Benefactor ASG P...', rarity: 'epic' },
    { name: '[RL] Benefactor ASG P...', rarity: 'legendary' },
    { name: '[RL] Benefactor ASG P...', rarity: 'common' },
    { name: '[RL] Benefactor ASG P...', rarity: 'common' },
    { name: '[RL] Benefactor ASG P...', rarity: 'common' }
  ]

  return (
    <div className="h-[100vh] bg-[#f8f9fa] text-[#333333]" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div className="w-full h-full p-[2vh]" style={{ display: 'grid', gridTemplateColumns: '1fr 35vw', gap: '3vw' }}>

        {/* Main Content */}
        <div className="w-full bg-[#ffffff] rounded-[2vh] p-[3vh]" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}>

          {/* Container Image */}
          <div className="w-[50vw] h-[20vh] bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-[1.5vh] mb-[3vh]" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            <div className="w-[40vw] h-[8vh] bg-[#4a5568] rounded-[0.5vh]"></div>
            <div className="text-[#ffffff] text-[3vh]" style={{ position: 'absolute', fontWeight: '700', zIndex: 10 }}>JETSAM</div>
          </div>

          {/* Container Title */}
          <h1 className="text-[3.5vh] mb-[2vh] text-[#2d3748]" style={{ fontWeight: '700' }}>CONTAINER #1</h1>

          {/* Container Stats */}
          <div className="mb-[3vh] p-[2vh] bg-[#f7fafc] rounded-[1.5vh]" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div className="text-[1.8vh] text-[#718096] mb-[0.5vh]">Bước đấu giá:</div>
              <div className="text-[2.2vh] text-[#2d3748]" style={{ fontWeight: '600' }}>$50 000</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="text-[1.8vh] text-[#718096] mb-[0.5vh]">Giá khởi điểm:</div>
              <div className="text-[2.2vh] text-[#2d3748]" style={{ fontWeight: '600' }}>$1 400 000</div>
            </div>
            <div className="text-[#3182ce]" style={{ display: 'flex', alignItems: 'center', gap: '1vh' }}>
              <div className="w-[1vh] h-[1vh] bg-[#3182ce] animate-pulse-custom" style={{ borderRadius: '50%' }}></div>
              <div>
                <div className="text-[1.8vh] text-[#718096] mb-[0.5vh]">Thời gian còn lại:</div>
                <div className="text-[2.2vh] text-[#2d3748]" style={{ fontWeight: '600' }}>{timeLeft > 0 ? formatTime(timeLeft) : 'Đấu giá đã kết thúc'}</div>
              </div>
            </div>
          </div>

          {/* Items Section */}
          <div className="text-[2.2vh] text-[#2d3748] mb-[1.5vh]" style={{ fontWeight: '600' }}>Vật phẩm có thể có</div>
          <div className="mt-[3vh]" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5vh' }}>
            {items.map((item, index) => (
              <div
                key={index}
                className={`w-full p-[1.5vh] rounded-[1.5vh] border-[0.2vh] ${
                  item.rarity === 'rare' ? 'bg-gradient-to-br from-[#fff7ed] to-[#fef5e7] border-[#d69e2e]' :
                  item.rarity === 'epic' ? 'bg-gradient-to-br from-[#faf5ff] to-[#f7fafc] border-[#9f7aea]' :
                  item.rarity === 'legendary' ? 'bg-gradient-to-br from-[#fff5f5] to-[#fed7d7] border-[#f56565]' :
                  'bg-[#ffffff] border-[#e2e8f0]'
                }`}
                style={{
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = '#3182ce'
                  e.target.style.transform = 'translateY(-0.2vh)'
                  e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = item.rarity === 'rare' ? '#d69e2e' :
                                             item.rarity === 'epic' ? '#9f7aea' :
                                             item.rarity === 'legendary' ? '#f56565' : '#e2e8f0'
                  e.target.style.transform = 'translateY(0)'
                  e.target.style.boxShadow = 'none'
                }}
              >
                <div
                  className="w-[8vh] h-[6vh] mb-[1vh]"
                  style={{
                    margin: '0 auto',
                    background: 'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 60\'><rect width=\'100\' height=\'60\' fill=\'%23e2e8f0\'/><path d=\'M20 15h60v30h-60z\' fill=\'%234a5568\'/><rect x=\'25\' y=\'20\' width=\'50\' height=\'5\' fill=\'%23718096\'/><rect x=\'25\' y=\'30\' width=\'30\' height=\'5\' fill=\'%23718096\'/><circle cx=\'15\' cy=\'45\' r=\'8\' fill=\'%232d3748\'/><circle cx=\'85\' cy=\'45\' r=\'8\' fill=\'%232d3748\'/></svg>") center/contain no-repeat'
                  }}
                ></div>
                <div className="text-[1.5vh] text-[#4a5568]" style={{ fontWeight: '500' }}>{item.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-full bg-[#ffffff] rounded-[2vh] p-[2.5vh]" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)', height: 'fit-content' }}>

          {/* Sidebar Header */}
          <div className="mb-[2.5vh]" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 className="text-[2.5vh] text-[#2d3748]" style={{ fontWeight: '700' }}>TIẾN TRÌNH ĐẤU GIÁ</h2>
            <button
              className="text-[2.2vh] text-[#718096] p-[0.5vh] rounded-[0.8vh]"
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f7fafc'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              onClick={() => alert('Đang đóng phiên đấu giá...')}
            >ESC</button>
          </div>

          {/* Current Bid */}
          <div className="mb-[2.5vh]" style={{ textAlign: 'center' }}>
            <div className="text-[1.8vh] text-[#718096] mb-[0.5vh]">Giá hiện tại</div>
            <div className="text-[4.5vh] text-[#3182ce]" style={{ fontWeight: '700' }}>${formatNumber(currentBid)}</div>
          </div>

          {/* Bid Input */}
          <div className="mb-[2.5vh]">
            <label className="text-[1.8vh] text-[#4a5568] mb-[1vh]" style={{ display: 'block' }}>Tăng giá lên $50 000</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={bidAmount}
                onChange={handleBidInput}
                className="w-full p-[1.5vh] pr-[6vh] border-[0.2vh] border-[#e2e8f0] rounded-[1.5vh] text-[2.2vh] text-[#2d3748] bg-[#f7fafc]"
                style={{
                  fontWeight: '600',
                  transition: 'all 0.2s ease',
                  outline: 'none'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#3182ce'
                  e.target.style.backgroundColor = '#ffffff'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0'
                  e.target.style.backgroundColor = '#f7fafc'
                }}
              />
              <span className="text-[#718096]" style={{ position: 'absolute', right: '1.5vh', top: '50%', transform: 'translateY(-50%)', fontWeight: '500' }}>$</span>
            </div>
          </div>

          {/* Bid History */}
          <div className="mb-[2.5vh]">
            <h3 className="text-[2vh] text-[#2d3748] mb-[1.5vh]" style={{ fontWeight: '600' }}>Lịch sử đấu giá</h3>

            <div className="p-[1vh] bg-[#f0fff4] text-[#38a169] rounded-[1vh] text-[1.5vh] mb-[1.5vh]" style={{ textAlign: 'center', fontWeight: '500' }}>
              🏆 Phiên đấu giá được gia hạn thêm 2 phút
            </div>

            {bidHistory.map((bid) => (
              <div
                key={bid.id}
                className={`p-[1.2vh] mb-[1vh] rounded-[1.2vh] border-l-[0.4vh] ${
                  bid.isCurrentUser ? 'bg-[#e6fffa] border-l-[#38b2ac]' : 'bg-[#f7fafc] border-l-transparent'
                }`}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span className="text-[#2d3748] text-[1.8vh]" style={{ fontWeight: '600' }}>{bid.bidder}</span>
                  <span className="text-[1.5vh] text-[#718096]">{bid.time}</span>
                </div>
                <div className="text-[#3182ce]" style={{ fontWeight: '600' }}>Đã tăng giá ${formatNumber(bid.amount)}</div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '1.5vh' }}>
            <button
              onClick={handlePlaceBid}
              className="p-[1.5vh] rounded-[1.5vh] text-[2vh] text-[#ffffff] bg-gradient-to-br from-[#4299e1] to-[#3182ce]"
              style={{
                flex: 1,
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1vh'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #3182ce 0%, #2c5282 100%)'
                e.target.style.transform = 'translateY(-0.1vh)'
                e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #4299e1 0%, #3182ce 100%)'
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = 'none'
              }}
            >
              💰 Đặt giá
            </button>
            <button
              className="p-[1.5vh] border-[0.2vh] border-[#e2e8f0] rounded-[1.5vh] text-[2vh] bg-[#f7fafc] text-[#4a5568]"
              style={{
                flex: 1,
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1vh'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#edf2f7'
                e.target.style.borderColor = '#cbd5e0'
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#f7fafc'
                e.target.style.borderColor = '#e2e8f0'
              }}
            >
              📤 Thoát
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
