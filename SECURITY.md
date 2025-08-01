# Security Guidelines

## 🚨 보안 주의사항

### Private Keys & Addresses
- **절대로** 실제 private key를 코드나 문서에 포함하지 마세요
- 테스트용 계정만 사용하고, 실제 자금을 보내지 마세요
- 환경변수 (.env)를 사용해서 민감한 정보를 관리하세요

### 환경 설정
```bash
# .env 파일 예시 (실제 값으로 변경 필요)
CONTRACT_ADDRESS=0x...
INFURA_PROJECT_ID=your_project_id
PRIVATE_KEY=your_private_key_for_deployment_only
```

### 베스트 프랙티스
1. **로컬 개발만**: 이 프로젝트는 로컬 테스트용입니다
2. **실제 네트워크 금지**: mainnet이나 실제 testnet에 배포하지 마세요
3. **Private Key 관리**: 절대로 version control에 private key를 커밋하지 마세요
4. **환경 분리**: 개발/테스트/프로덕션 환경을 명확히 분리하세요

### Git History 정리
만약 실수로 민감한 정보를 커밋했다면:
```bash
# 전체 히스토리에서 파일 제거
git filter-branch --force --index-filter 'git rm --cached --ignore-unmatch sensitive-file.txt' --prune-empty --tag-name-filter cat -- --all

# 강제 푸시 (주의!)
git push origin --force --all
```

## 🔒 보안 체크리스트

- [ ] Private key가 코드에 없는지 확인
- [ ] 테스트 주소만 사용하는지 확인  
- [ ] .env 파일이 .gitignore에 포함되어 있는지 확인
- [ ] 실제 자금이 테스트 계정에 없는지 확인
- [ ] 프로덕션 배포 시 보안 감사 필요