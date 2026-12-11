# Global Climate Atlas

NASA 기후 자료를 바탕으로 시대별 쾨펜–가이거 기후 분포를 탐색하기 위한 교육용 웹 프로젝트의 시작 템플릿입니다.

## 현재 구현된 기능
- NASA 스타일의 어두운 우주·과학 테마
- 한국어 / 영어 전환
- 3D 지구본 보기 (Globe.gl)
- 2D 세계지도 보기 (Leaflet + CARTO dark basemap)
- 분석 기간 선택 UI (1981–1990 ~ 2021–2025)
- 예시 위치 선택 및 정보 패널

> **중요:** 현재 표시되는 위치 표식과 기후 코드는 인터페이스 확인용 예시입니다. 실제 NASA 자료를 처리해 산출한 결과가 아닙니다. 실제 분석 결과로 발표하기 전에 NASA 원자료를 처리한 격자 데이터로 교체해야 합니다.

## 실행
인터넷 연결이 필요합니다. 외부 CDN에서 지도 라이브러리와 지구 이미지를 불러옵니다.

가장 간단한 방법:
1. 이 저장소를 GitHub에 업로드합니다.
2. GitHub 저장소의 **Settings → Pages**로 이동합니다.
3. **Deploy from a branch**를 선택합니다.
4. Branch를 `main`, folder를 `/ (root)`로 설정하고 저장합니다.
5. 표시되는 GitHub Pages 주소로 접속합니다.

로컬에서 확인하려면 저장소 폴더에서 간단한 정적 서버를 실행할 수 있습니다.
```bash
python -m http.server 8000
```
그 다음 `http://localhost:8000`으로 접속합니다.

## 폴더 구조
```text
global-climate-atlas/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── data/
│   └── (분석된 격자 데이터 추가 예정)
├── assets/
└── README.md
```

## 다음 개발 단계
1. NASA MERRA-2 월별 기온 및 강수량 자료 수집
2. 변수 단위와 시간 집계 방식 확인 및 전처리
3. 기간별 월 기후값으로 쾨펜–가이거 분류 수행
4. 분류 결과를 GeoTIFF 또는 웹 지도 타일로 내보내기
5. `app.js`의 `demoPoints`를 실제 분석 레이어로 교체
6. 데이터 출처, 라이선스, 해상도, 분류 기준과 불확실성을 웹사이트에 명시

## 기술
- HTML / CSS / JavaScript
- [Globe.gl](https://globe.gl/)
- [Leaflet](https://leafletjs.com/)
- [CARTO basemaps](https://carto.com/basemaps/)
