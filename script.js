document.addEventListener('DOMContentLoaded', () => {
    // 1. 지도 초기화
    const map = L.map('map').setView([20, 0], 2); // 전 세계를 보여주는 초기 뷰

    // 배경 지도 레이어 추가 (밝은 스타일)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(map);

    // 2. 뉴스 데이터를 기반으로 지도에 별 마커 추가
    // (newsData 변수는 news_data.js 파일에서 로드됩니다)
    newsData.forEach(news => {
        const coords = news.coords; // news_data.js에서 직접 coords를 가져옴

        if (coords && coords.length === 2) { // 좌표 유효성 검사
            // CSS로 디자인한 별 모양 아이콘 생성
            const starIcon = L.divIcon({
                className: 'star-marker',
                html: '<span>★</span>',
                iconSize: [24, 24],
                iconAnchor: [12, 12]
            });

            // 마커 생성 및 팝업 추가
            const marker = L.marker(coords, { icon: starIcon }).addTo(map);
            marker.bindPopup(news.title);
        } else {
            console.warn(`뉴스 "${news.title}"의 좌표가 유효하지 않습니다:`, coords);
        }
    });
});
