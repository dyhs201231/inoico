# inoico ☕️ 

<img width="1000" height="300" alt="inoico" src="https://github.com/user-attachments/assets/50aabb5b-a532-4c72-9ac2-af406d524260" />

<main align="center">
    <h3 align="left">지금 듣고 계신 그 노래, 어떤 커피와 어울릴까요?</h3> 
</main>

이노이코(inoico)는 음악을 듣고, 그 감성에 꼭 맞는 커피 한 잔을 찾아드리는 서비스예요.
<br>비 오는 날 재즈에는 깊고 묵직한 에스프레소를, 즐겨듣던 팝송에는 산뜻한 콜드브루를.

지금 듣고 있는 음악을 검색하거나 인식시켜보세요.
<br>'이 노래에, 이 커피.' — 이노이코가 연결해드릴게요!

<br>

## 📌 프로젝트 개요

- **프로젝트 명**: inoico
- **개발 기간**: 25.06 ~ 25.08
- **서비스 URL**: https://inoico-dyhs.vercel.app

<br>

## 👨‍👩‍👧‍👦 팀원 소개

| 이름   | 역할     | GitHub                                       |
| ------ | -------- | -------------------------------------------- |
| 김현수 | Frontend | [@hsgustn](https://github.com/hsgustn)       |
| 심도연 | Frontend | [@shimdokite](https://github.com/shimdokite) |

<br>

## ✨ 주요 기능

- 🔍 **음원 인식 및 곡 검색 기능**

  - ACRCloud API를 활용한 실시간 음악 인식
  - Spotify API를 활용한 음악 검색

- ❣️ **음악에 어울리는 커피 추천**
  - 인식 혹은 검색으로 찾은 음악에 어울리는 커피 추천

<br>

## ⚙️ 기술 스택

- **Frontend**: Next.js
- **State Management**: TanStack Query
- **Styling**: Tailwind CSS
- **API**: ACRCloud, Spotify, Microsoft Text Translation API

<br>

## 🚀 실행 방법

### 🧱 환경

- **Node.js**: 20.13.1
- **npm**: 11.6.2

### 📦 설치 및 실행

```bash
npm install
npm run dev
```

### 🔐 환경 변수 (.env)

- 프로젝트 실행을 위해 `.env` 파일을 생성하고 아래 값을 설정해주세요.

```bash
NEXT_PUBLIC_MICROSOFT_TRANSLATOR_API_URL=YOUR_URL
NEXT_PUBLIC_MICROSOFT_TRANSLATOR_API_KEY=YOUR_KEY
NEXT_PUBLIC_MICROSOFT_TRANSLATOR_API_REGION=koreacentral

SPOTIFY_CLIENT_ID=YOUR_ID
SPOTIFY_CLIENT_SECRET=YOUR_KEY

NEXT_PUBLIC_ACRCLOUD_API_HOST=YOUR_HOST
NEXT_PUBLIC_ACRCLOUD_API_ACCESS_KEY=YOUR_KEY
NEXT_PUBLIC_ACRCLOUD_API_SECRET_KEY=YOUR_KEY

NEXT_PUBLIC_KAKAO_APP_KEY=YOUR_KEY
```

<br>

## 🖼️ 구현 이미지

### 🎧 음악 검색 후 매칭 화면

![검색후매칭](https://github.com/user-attachments/assets/c644d835-8917-4ff0-bb23-a0834848436a)

### 🎧 음악 인식 후 매칭 화면

![인식후매칭-1](https://github.com/user-attachments/assets/653aaeca-5ce6-4bff-9b38-afe534a1ef59)

<br>

## 🤝 팀 컨벤션

### 🌱 Git 전략

#### 브랜치 전략 (Git Flow)

- `main`: 배포용 브랜치
- `develop`: 개발 통합 브랜치
- `feature/*`: 기능 단위 개발 브랜치
- `fix/*`:버그 수정 브랜치
- `HOTFIX/*`: 긴급 버그 수정 브랜치

#### 🔀 Merge 전략 (Squash Merge)

- PR 머지 시 Squash Merge 적용  
  → 여러 커밋을 하나로 합쳐 커밋 히스토리 단순화  
  → 기능 단위로 변경 이력을 관리하여 가독성과 추적 용이성 확보

### 📝 커밋 메시지 규칙

- Feature: 기능 추가
- Fix: 버그 수정
- HOTFIX: 긴급 버그 수정
- TEST: 배포 등 테스트 시 사용
- Refactor: 코드 리팩토링
- Style: 코드 스타일 변경
- Docs: 문서 수정
- Config: 설정 관련 변경
- Assets: 이미지, 텍스트 데이터 변경
- Enhancement: 기능 강화 및 코드 개선

### 🔍 코드 리뷰

- PR 기반 코드 리뷰 진행
