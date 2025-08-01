# My Coin (MYC) - ERC20 Token Project

간단한 ERC-20 토큰 프로젝트입니다. 로컬 테스트 환경에서 토큰을 발행, 전송, 소각할 수 있는 기능을 제공합니다.

## 🚀 빠른 시작

### 1. 의존성 설치
```bash
npm install
```

### 2. 컨트랙트 컴파일
```bash
npm run compile
```

### 3. 테스트 실행
```bash
npm run test
```

### 4. 로컬 블록체인 네트워크 시작
```bash
npm run node
```
이 명령을 실행하면 Hardhat 로컬 네트워크가 시작되고 테스트 계정들이 생성됩니다.

### 5. 컨트랙트 배포 (새 터미널에서)
```bash
npm run deploy
```

### 6. 프론트엔드 실행
```bash
npm run serve
```

## 📋 주요 기능

### 토큰 정보
- **이름**: My Coin
- **심볼**: MYC
- **초기 공급량**: 1,000,000 MYC
- **소수점**: 18자리

### 스마트 컨트랙트 기능
- ✅ ERC-20 표준 준수
- ✅ 토큰 전송
- ✅ 토큰 발행 (소유자만)
- ✅ 토큰 소각
- ✅ 잔액 조회

### 프론트엔드 기능
- 🔗 MetaMask 지갑 연결
- 📊 실시간 토큰 정보 표시
- 💸 토큰 전송
- 🏭 토큰 발행 (소유자만)
- 🔥 토큰 소각
- 🔍 잔액 조회

## 🛠 사용 방법

### MetaMask 설정
1. MetaMask에서 로컬 네트워크 추가:
   - 네트워크 이름: Hardhat Local
   - RPC URL: http://127.0.0.1:8545
   - 체인 ID: 1337
   - 통화 기호: ETH

2. Hardhat에서 제공하는 테스트 계정을 MetaMask에 import:
   ```bash
   # 로컬 네트워크 시작 후 콘솔에서 테스트 계정 정보 확인
   npm run node
   
   # 출력된 Account #0 주소와 Private Key를 MetaMask에 import
   # ⚠️ 주의: 테스트용 계정만 사용하고, 실제 자금을 보내지 마세요!
   ```

### 프론트엔드 사용
1. 브라우저에서 http://localhost:3000 접속
2. "MetaMask 연결" 버튼 클릭
3. 로컬 네트워크로 전환 (자동으로 요청됨)
4. 다양한 토큰 작업 수행

## 📁 프로젝트 구조

```
coin/
├── contracts/
│   └── MyCoin.sol          # ERC-20 토큰 컨트랙트
├── scripts/
│   └── deploy.js           # 배포 스크립트
├── test/
│   └── MyCoin.test.js      # 테스트 코드
├── public/
│   ├── index.html          # 프론트엔드 HTML
│   └── app.js              # Web3 연동 JavaScript
├── hardhat.config.js       # Hardhat 설정
└── package.json
```

## 🧪 테스트

```bash
# 모든 테스트 실행
npm run test

# 특정 테스트 파일 실행
npx hardhat test test/MyCoin.test.js
```

테스트는 다음 항목들을 검증합니다:
- 컨트랙트 배포
- 토큰 전송
- 토큰 발행
- 토큰 소각
- 권한 관리

## 🔧 개발 명령어

```bash
# 컨트랙트 컴파일
npm run compile

# 로컬 네트워크 시작
npm run node

# 컨트랙트 배포
npm run deploy

# 테스트 실행
npm run test

# 프론트엔드 서버 시작
npm run serve
```

## 📝 라이센스

ISC

## 🤝 기여

이 프로젝트는 학습 목적으로 만들어졌습니다. 개선사항이나 버그를 발견하시면 이슈를 등록해주세요.