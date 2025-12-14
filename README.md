
    # 📝 Todo Task Management App

    작업(Task)을 추가하고 상태를 변경하며, 필터링 및 검색할 수 있는 간단한 작업 관리 웹 애플리케이션입니다.  
    과제 요구사항을 기준으로 기능을 단계적으로 구현하는 데 집중했습니다.

    ---

    ## 🚀 프로젝트 실행 방법

    ```bash
    # 패키지 설치
    npm install

    # 개발 서버 실행
    npm run dev
    ```

    브라우저에서 아래 주소로 접속합니다.

    http://localhost:5173

    ## 🛠 사용한 기술 및 버전

    - Frontend: React + TypeScript
    - 번들러/개발 서버: Vite
    - 스타일: Tailwind CSS
    - 상태관리: Zustand
    - Lint/Formatting: ESLint

    (버전 정보는 'package.json'을 참고해주세요.)

    ## 🎯 과제 진행 시 집중한 부분

    - 요구사항 단위로 기능을 분리하여 단계적으로 구현
    - 전역 상태 관리를 위해 Zustand를 활용한 상태 구조 설계
    - 초기 데이터 로딩 시 비동기 처리 및 로딩 UI 분기 (1초 지연 시뮬레이션)
    - 에러 상황을 가정한 에러 시뮬레이션 버튼 구현
    - 제목 검색 기능 추가 (부분 문자열 일치)
    - 모바일 환경에서도 사용하기 편하도록 간단한 반응형 UI 적용
    - 커밋 타입을 명확히 나누어 기능 흐름이 보이도록 Git 관리

    ## 🔧 시간이 더 있었다면 개선하고 싶었던 부분

    - Firebase 연동을 통해 Task 데이터를 실제 DB에 저장 및 조회
    - Firebase Authentication을 활용한 로그인 기능 추가
    - Task에 마감일(due date) 필드 추가 및 정렬 기능 구현
    - Drag & Drop을 활용한 Task 순서 변경
    - 테스트 코드(Jest 또는 Vitest) 작성으로 안정성 강화
    - UI/UX 개선 (애니메이션, 다크 모드 등)

-----