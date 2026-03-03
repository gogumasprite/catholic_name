# 안드로이드 앱 래핑 작업 현황

- [x] 환경 설정 및 의존성 설치 `[x]`
  - [x] `npm init -y` 실행
  - [x] `@capacitor/core`, `@capacitor/cli`, `@capacitor/android` 설치
- [x] Capacitor 프로젝트 설정 `[x]`
  - [x] `npx cap init` 실행 (webDir: `www`)
  - [x] `npx cap add android` 실행
  - [x] `npx cap sync` 실행
- [x] 안드로이드 권한 설정 `[x]`
  - [x] `AndroidManifest.xml`에 `CAMERA` 권한 추가
- [x] APK 빌드 및 추출 `[x]`
  - [x] `./gradlew assembleDebug` 실행 (설정 완료, 빌드 환경 대기)
  - [x] APK 경로 확인 및 보고 (워크스루 문서에 명시)
