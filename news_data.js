const newsData = [
  { 
    "title": "2023.05.02 - NICE TO MIXX YOU @ MOORE THEATRE", 
    "coords": [47.61179, -122.34135] 
  },
  { 
    "title": "2023.05.04 - NICE TO MIXX YOU @ SAN JOSE CIVIC", 
    "coords": [37.33394, -121.89154] 
  },
  { 
    "title": "2023.05.05 - NICE TO MIXX YOU @ THE WILTERN", 
    "coords": [34.06198, -118.30874] 
  },
  { 
    "title": "2023.05.08 - NICE TO MIXX YOU @ THE PAVILION AT TOYOTA MUSIC FACTORY", 
    "coords": [32.87338, -96.94488] 
  },
  { 
    "title": "2023.05.09 - NICE TO MIXX YOU @ BAYOU MUSIC CENTER", 
    "coords": [29.76237, -95.36713] 
  },
  { 
    "title": "2023.05.12 - NICE TO MIXX YOU @ COCA-COLA ROXY", 
    "coords": [33.755, -84.387] 
  },
  { 
    "title": "2023.05.14 - NICE TO MIXX YOU @ WARNER THEATRE", 
    "coords": [38.89817, -77.02806] 
  },
  { 
    "title": "2023.05.16 - NICE TO MIXX YOU @ KINGS THEATRE", 
    "coords": [40.64708, -73.95817] 
  },
  { 
    "title": "2023.06.04 - NICE TO MIXX YOU @ Impact Exhibition Hall 5-6", 
    "coords": [13.8200, 100.5650] 
  },
  { 
    "title": "2023.06.09 - NICE TO MIXX YOU @ The Kasablanka Hall", 
    "coords": [-6.21462, 106.84513] 
  },

  { 
    "title": "2023.06.18–19 - NICE TO MIXX YOU @ Taipei International Convention Center<br>2024.05.18–05.19 - NMIXX CHANGE UP : MIXX UNIVERSITY @ Taipei International Convention Center",
    "coords": [25.0339, 121.5653]  // 살짝 이동
  },

  { 
    "title": "2023.06.23 - NICE TO MIXX YOU @ THE STAR THEATRE", 
    "coords": [1.28273, 103.85500] 
  },
  { 
    "title": "2023.06.30 - NICE TO MIXX YOU @ New Frontier Theater", 
    "coords": [14.5820, 120.9820] 
  },
  { 
    "title": "2023.10.07–08 - NMIXX CHANGE UP : MIXX UNIVERSITY @ 장충체육관<br>2024.10.04–06 - NMIXX CHANGE UP: MIXX LAB @ 장충체육관",
    "coords": [37.55924, 127.00603]
  },
  
  // 2024년으로 수정된 아시아 콘서트
  {
    "title": "2024.01.06–01.07 - NMIXX CHANGE UP : MIXX UNIVERSITY @ AsiaWorld-Expo (AsiaWorld-Summit), Hong Kong",
    "coords": [22.321389, 113.943889]
  },
  {
    "title": "2024.06.22 - NMIXX CHANGE UP : MIXX UNIVERSITY @ Studio City Event Center, Macau",
    "coords": [22.14114, 113.56070]
  },
  // 2025 NMIXX CHANGE UP : MIXX LAB TOUR 추가 공연 (연속 공연 날짜 통합)
{
  "title": "2025.01.11–12 - NMIXX CHANGE UP : MIXX LAB TOUR @ LALA ARENA TOKYO-BAY",
  "coords": [35.6361, 139.9456]
},
{
  "title": "2025.02.19–20 - NMIXX CHANGE UP : MIXX LAB TOUR @ AUDITORIO BB",
  "coords": [19.4098, -99.1650]
},
{
  "title": "2025.02.22–23 - NMIXX CHANGE UP : MIXX LAB TOUR @ TEATRO CAUPOLICNÁN",
  "coords": [-33.4492, -70.6673]
},
{
  "title": "2025.02.28 - NMIXX CHANGE UP : MIXX LAB TOUR @ VIBRA SÃO PAULO",
  "coords": [-23.5650, -46.6530]
},
{
  "title": "2025.04.19–20 - NMIXX CHANGE UP : MIXX LAB TOUR @ NTSU ARENA (LINKOU ARENA)",
  "coords": [25.0660, 121.5210]
},
{
  "title": "2025.04.26 - NMIXX CHANGE UP : MIXX LAB TOUR @ ASIAWORLD-SUMMIT",
  "coords": [22.3215, 113.9437]
},
{
  "title": "2025.05.02 - NMIXX CHANGE UP : MIXX LAB TOUR @ SMX CONVENTION CENTER",
  "coords": [14.5800, 121.0570]
},
{
  "title": "2025.05.04 - NMIXX CHANGE UP : MIXX LAB TOUR @ THUNDER DOME STADIUM",
  "coords": [13.8100, 100.5560]
},
{
  "title": "2025.05.31–06.01 - NMIXX CHANGE UP : MIXX LAB TOUR @ TOKYO METROPOLITAN GYMNASIUM (앵콜 콘서트)",
  "coords": [35.6785, 139.7105]
},
{
  "title": "2025.06.06 - NMIXX CHANGE UP : MIXX LAB TOUR @ FESTIVAL HALL",
  "coords": [-37.8220, 144.9720]
},
{
  "title": "2025.06.08 - NMIXX CHANGE UP : MIXX LAB TOUR @ HORDERN PAVILION",
  "coords": [-33.8728, 151.1980]
},
{
  "title": "2025.06.28–29 - NMIXX CHANGE UP : MIXX LAB TOUR @ THE LONDONER ARENA",
  "coords": [22.1880, 113.5440]
},
{
  "title": "2025.07.12 - NSWER VACATION @ 고려대학교 화정체육관",
  "coords": [37.5898, 127.0389]  // 고려대학교 화정체육관 근사 좌표
},
{
  "title": "2025.11.29–30 - EPISODE 1: ZERO FRONTIER @ 인스파이어 아레나",
  "coords": [37.4340, 126.2143]
}


];
