export interface Project {
    id: string;
    name: { ko: string; ja: string; en: string };
    period: string;
    tech: string[];
    github: string;
    deployUrl?: string;
    /** 단일 경로 또는 다중 경로(스와이퍼) */
    screenshot?: string | string[];
    overview: { ko: string; ja: string; en: string };
    team?: { ko: string; ja: string; en: string };
    achievements?: { ko: string; ja: string; en: string }[];
}

export const projects: Project[] = [
    {
        id: 'netcode-lab',
        name: { ko: 'Netcode Lab', ja: 'Netcode Lab', en: 'Netcode Lab' },
        period: '2025.11 ~ 2026.01',
        tech: ['Node.js', 'WebSocket', 'HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/QCoQCo/Net-delay-parry-hit-simulator',
        screenshot: ['/images/netcode1.webp', '/images/netcode2.webp'],
        team: { ko: '개인', ja: '個人', en: 'Solo' },
        overview: {
            ko: '딜레이와 롤백 넷코드의 동작 차이를 직접 확인하는 1D 패링/타격 시뮬레이터',
            ja: 'ディレイとロールバックのネットコードの違いを視覚的に確認できる1Dパリング・打撃シミュレーター',
            en: '1D parry/hit simulator for visualizing the difference between delay and rollback netcode',
        },
        achievements: [
            {
                ko: '딜레이 기반·롤백 넷코드를 직접 구현하고, 동일 시뮬레이터 위에서 실시간 전환·비교',
                ja: 'ディレイ方式とロールバック方式のネットコードを自前で実装し、同一シミュレーター上でリアルタイム切り替え・比較',
                en: 'Implemented both delay-based and rollback netcode from scratch; real-time switching and comparison on the same simulator',
            },
            {
                ko: '레이턴시·지터·패킷 손실을 인위적으로 주입하는 가상 네트워크 레이어 구현 (8프레임 중복 전송으로 손실 복구)',
                ja: 'レイテンシ・ジッター・パケットロスを任意に注入できる仮想ネットワークレイヤーを実装（直近8フレーム重複送信で損失を補完）',
                en: 'Built a virtual network layer that injects configurable latency, jitter, and packet loss; redundant 8-frame history transmission for loss recovery',
            },
            {
                ko: '결정론적 정수 연산 기반 게임 상태 설계 및 FNV-1a 체크섬을 활용한 롤백 모드 디싱크 자동 감지',
                ja: '整数演算による決定論的ゲーム状態設計と、FNV-1aチェックサムを用いたロールバックモードのデシンク自動検出',
                en: 'Deterministic integer-math game state with FNV-1a checksum-based automatic desync detection in rollback mode',
            },
            {
                ko: 'transport 인터페이스 추상화로 루프백(단일 탭)·실제 WebSocket(두 탭) 모드를 넷코드 코드 수정 없이 전환',
                ja: 'transportインターフェース抽象化により、ループバック（単一タブ）と実WebSocket（2タブ）モードをネットコードコード無修正で切り替え',
                en: 'Transport interface abstraction enabling zero-code-change switching between loopback (single tab) and real WebSocket (two-tab) modes',
            },
        ],
    },
    {
        id: 'logbook',
        name: { ko: 'LogBook', ja: 'LogBook', en: 'LogBook' },
        period: '2025.07 ~ 2026.02',
        tech: [
            'React',
            'Vite',
            'Spring Boot',
            'JPA',
            'Spring Security',
            'WebSocket',
            'Firebase',
            'MySQL',
        ],
        github: 'https://github.com/QCoQCo/LogBook',
        deployUrl: 'https://logbooks.cc/',
        screenshot: [
            '/images/log-book1.webp',
            '/images/log-book2.webp',
            '/images/log-book3.webp',
            '/images/log-book4.webp',
        ],
        team: { ko: '3인 팀 (팀장)', ja: '全3名 (チームリーダー)', en: 'Team of 3 (Leader)' },
        overview: {
            ko: "'해적의 항해 일지'를 콘셉트로 한 블로그, 실시간 채팅, 음악 공유 기능 통합 차세대 소셜 플랫폼",
            ja: '「海賊の航海日誌」をコンセプトに、ブログ、リアルタイムチャット、音楽共有機能を統合した次世代ソーシャルプラットフォーム',
            en: 'Next-gen social platform integrating blog, real-time chat, and music sharing with a "pirate\'s log" concept',
        },
        achievements: [
            {
                ko: 'WebSocket 기반 실시간 알림 및 Firebase 다중 채팅방 구현',
                ja: 'WebSocketベースのリアルタイム通知およびFirebase複数チャットルーム実装',
                en: 'WebSocket-based real-time notifications and Firebase multi-chat room implementation',
            },
            {
                ko: 'React Grid Layout·메모이제이션 기반 렌더링 최적화',
                ja: 'React Grid Layoutおよびメモイゼーションによるレンダリング最適化',
                en: 'Rendering optimization with React Grid Layout and memoization',
            },
            {
                ko: 'GHCR 및 Aiven Cloud DB를 활용한 클라우드 인프라 구축과 멀티 아키텍처 도커 빌드 최적화',
                ja: 'GHCRおよびAiven Cloud DBを活用したクラウドインフラ構築とマルチアーキテクチャDockerビルド最適化',
                en: 'Cloud infrastructure setup and multi-architecture Docker build optimization using GHCR and Aiven Cloud DB',
            },
            {
                ko: '오라클 클라우드 서버 내 .env 단독 보관을 통한 배포 환경 변수 보안 강화',
                ja: 'Oracle Cloudサーバー内での.env単独保管によるデプロイ環境変数セキュリティの強化',
                en: 'Enhanced deployment environment variable security through isolated .env storage in Oracle Cloud server',
            },
        ],
    },
    {
        id: 'arata-busan',
        name: { ko: 'ARATA BUSAN', ja: 'あらた釜山', en: 'ARATA BUSAN' },
        period: '2025.07 ~ 2026.01',
        tech: ['Java', 'Spring Boot', 'MyBatis', 'OAuth2', 'Kakao Map API', 'Thymeleaf', 'MySQL'],
        github: 'https://github.com/QCoQCo/ORORAproject',
        deployUrl: 'https://www.arata-busan.com/',
        screenshot: ['/images/arata1.webp', '/images/arata2.webp', '/images/arata3.webp'],
        team: { ko: '5인 팀 (팀장)', ja: '全5名 (チームリーダー)', en: 'Team of 5 (Leader)' },
        overview: {
            ko: '방한 일본인 및 영어권 관광객 타겟 부산 명소 소개 종합 웹 플랫폼(데모버전 배포중)',
            ja: '訪韓日本人および英語圏の観光客をターゲットにした釜山の隠れた名所を紹介する総合ウェブプラットフォーム(デモバージョン公開中)',
            en: 'Comprehensive web platform introducing Busan attractions for Japanese and English-speaking visitors(Demo version available)',
        },
        achievements: [
            {
                ko: 'Spring Boot 기반 백엔드 환경 및 Docker Hub를 활용한 컨테이너 기반 배포 파이프라인 구축',
                ja: 'Spring Bootベースのバックエンド環境およびDocker Hubを活用したコンテナデプロイパイプライン構築',
                en: 'Spring Boot-based backend environment and container deployment pipeline setup using Docker Hub',
            },
            {
                ko: '도커 로컬 MySQL 연동 및 GitHub Secrets를 활용한 환경 변수 보안 관리',
                ja: 'DockerローカルMySQL連携およびGitHub Secretsを活用した環境変数セキュリティ管理',
                en: 'Docker local MySQL integration and environment variable security management using GitHub Secrets',
            },
        ],
    },
    {
        id: 'r-r-gebra',
        name: { ko: 'R_R_Gebra', ja: 'R_R_Gebra', en: 'R_R_Gebra' },
        period: '2025.12 ~ 2026.02',
        tech: ['Rust', 'Tauri', 'React', 'TypeScript', 'Mafs', 'MathLive'],
        github: 'https://github.com/QCoQCo/R_R_Gebra',
        screenshot: ['/images/r-r-gebra1.webp', '/images/r-r-gebra2.webp'],
        overview: {
            ko: '수학 학습용 복잡한 함수 그래프를 고속 렌더링하는 GeoGebra 스타일 데스크톱 앱',
            ja: '複雑な関数のグラフを高速かつ滑らかに可視化するGeoGebra風デスクトップアプリケーション',
            en: 'GeoGebra-style desktop app for high-speed rendering of complex function graphs for math learning',
        },
    },
    {
        id: 'ws-chat',
        name: { ko: 'WS Chat', ja: 'WS Chat', en: 'WS Chat' },
        period: '2025.07',
        tech: ['React', 'TypeScript', 'Vite', 'Node.js', 'WebSocket'],
        github: 'https://github.com/QCoQCo/WS-Chat',
        screenshot: '/images/ws-chat.webp',
        overview: {
            ko: 'WebSocket 기반 클라이언트 간 실시간 메시지 통신 채팅 데모 앱',
            ja: 'クライアント間のリアルタイムメッセージ通信が可能なチャットデモアプリ',
            en: 'Chat demo app with WebSocket-based real-time client-to-client messaging',
        },
    },
    {
        id: 'rogue01',
        name: { ko: 'Rogue01', ja: 'Rogue01', en: 'Rogue01' },
        period: '2025.07',
        tech: ['Java 21', 'Swing', 'Maven'],
        github: 'https://github.com/QCoQCo/Rogue01',
        screenshot: ['/images/rogue1.webp', '/images/rogue2.webp', '/images/rogue3.webp'],
        overview: {
            ko: '던전 탐색과 JRPG 전투를 결합한 클래식 로그라이크 데스크톱 게임',
            ja: 'ダンジョン探索とJRPGスタイルのターン制戦闘を組み合わせたローグライクデスクトップゲーム',
            en: 'Classic roguelike desktop game combining dungeon exploration with JRPG-style turn-based combat',
        },
    },
    {
        id: 'kanji-searcher',
        name: { ko: '일본어 한자 검색', ja: '日本語漢字検索', en: 'Japanese Kanji Search' },
        period: '2025.05 ~ 2026.07',
        tech: ['React', 'Vite', 'TypeScript', 'Jisho API', 'Kanji API', 'Netlify Functions'],
        github: 'https://github.com/QCoQCo/Kanji-Searcher',
        deployUrl: 'https://kanji-jisyo.netlify.app/',
        screenshot: ['/images/kanji.webp', '/images/kanji2.webp'],
        team: { ko: '개인', ja: '個人', en: 'Solo' },
        overview: {
            ko: '한자 검색(획순 GIF)·랜덤 단어·플래시카드·단어장을 통합한 JLPT 학습 툴. Netlify Functions로 CORS 우회',
            ja: '漢字検索(筆順GIF)・ランダム単語・フラッシュカード・単語帳を統合したJLPT学習ツール。Netlify FunctionsでCORS回避',
            en: 'JLPT study tool integrating kanji search (stroke-order GIFs), random words, flashcards, and a word bank. CORS workaround via Netlify Functions',
        },
        achievements: [
            {
                ko: 'Jisho API 순차 호출 단어 풀(레벨당 20단어, 로딩 1분 이상)을 오픈 Anki 덱(.apkg)의 SQLite를 파싱해 변환한 정적 JLPT JSON(N1~N5, 8,131단어)으로 교체 — 즉시 로딩 및 API 의존 제거',
                ja: 'Jisho API逐次呼び出しの単語プール(レベルあたり20語、ロード1分以上)を、オープンAnkiデッキ(.apkg)のSQLiteを解析・変換した静的JLPT JSON(N1〜N5、8,131語)に置き換え — 即時ロードを実現しAPI依存を解消',
                en: 'Replaced sequential Jisho API word pool (20 words/level, 1+ min loading) with static JLPT JSON (8,131 words, N1-N5) converted by parsing SQLite inside open Anki decks (.apkg) — instant loading, zero API dependency',
            },
            {
                ko: 'JLPT 레벨 다중 선택 필터 및 Fisher-Yates 셔플 덱 구현 — 한 사이클 내 중복 없는 출제 보장, 1/3/5/10개 배치 표시 지원',
                ja: 'JLPTレベル複数選択フィルターとFisher-Yatesシャッフルデッキを実装 — 1サイクル内の重複なし出題を保証し、1/3/5/10語のバッチ表示に対応',
                en: 'Multi-select JLPT level filter with a Fisher-Yates shuffle deck guaranteeing no repeats within a cycle; batch display of 1/3/5/10 words',
            },
            {
                ko: '단어·뜻 양방향 앞면 전환을 지원하는 플래시카드 모드 구현 (독해형·작문형 학습 대응)',
                ja: '単語・意味の両方向に表面を切り替え可能なフラッシュカードモードを実装（読解型・作文型学習に対応）',
                en: 'Flashcard mode with switchable word/meaning fronts, supporting both recognition and production practice',
            },
            {
                ko: 'localStorage 기반 단어장 구현 — 단어 데이터 전체 복사 저장 설계, 전용 페이지 및 JSON 내보내기 지원',
                ja: 'localStorageベースの単語帳を実装 — 単語データ全体を複製保存する設計で、専用ページとJSONエクスポートに対応',
                en: 'localStorage-backed word bank storing full word data copies, with a dedicated page and JSON export',
            },
        ],
    },
    {
        id: 'todov2',
        name: { ko: 'Todo 풀스택', ja: 'Todo フルスタック', en: 'Todo Full-stack' },
        period: '2025.03',
        tech: ['React', 'Node.js', 'Express', 'MySQL', 'AWS RDS', 'Google OAuth 2.0'],
        github: 'https://github.com/QCoQCo/TODOV2',
        screenshot: '/images/full-stack-todo.webp',
        overview: {
            ko: '소셜 로그인, 활동 통계 기능을 갖춘 풀스택 웹 애플리케이션. AWS RDS 인프라 구축',
            ja: 'Google OAuth連携や統計機能を備えたフルスタックWebアプリ。AWS RDSを用いたDBインフラ構築',
            en: 'Full-stack web app with social login and activity stats. AWS RDS infrastructure',
        },
    },
    {
        id: 'ferrari',
        name: { ko: '페라리 리디자인', ja: 'フェラーリ リデザイン', en: 'Ferrari Redesign' },
        period: '2024.12',
        tech: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Netlify'],
        github: 'https://github.com/QCoQCo/figma_ferrari',
        deployUrl: 'https://figmaferrari.netlify.app/',
        screenshot: ['/images/ferrari1.webp', '/images/ferrari2.webp'],
        overview: {
            ko: '페라리 브랜드 사이트 리디자인',
            ja: 'フェラーリ ブランドサイト・リデザイン',
            en: 'Ferrari brand site redesign',
        },
    },
    {
        id: 'tauri-todo',
        name: { ko: 'Todo (Tauri)', ja: 'Todo (Tauri)', en: 'Todo (Tauri)' },
        period: '2024.08',
        tech: ['Rust', 'Tauri', 'JavaScript', 'Chart.js', 'AES-GCM'],
        github: 'https://github.com/QCoQCo/Rust-Tauri-Todo-Remake',
        screenshot: '/images/tauri-todo.webp',
        overview: {
            ko: 'Rust와 Tauri를 사용한 데스크톱 앱, AES-256-GCM 암호화 시도',
            ja: 'RustとTauriを使用したデスクトップアプリ、AES-256-GCM暗号化試行',
            en: 'Desktop app with Rust and Tauri; AES-256-GCM encryption attempt',
        },
    },
    {
        id: 'cpp-cli-calculator',
        name: { ko: '계산기 (C++ CLI)', ja: '計算機 (C++ CLI)', en: 'Calculator (C++ CLI)' },
        period: '2026.02 ~ 2026.10',
        tech: ['C++17', 'CMake', 'Make', 'Bash'],
        github: 'https://github.com/QCoQCo/CPP_CLI_CALC_REMAKE',
        screenshot: '/images/cpp-cli-calc.webp',
        team: { ko: '개인', ja: '個人', en: 'Solo' },
        overview: {
            ko: '괄호·변수·과학 함수를 지원하는 터미널 계산기. 숫자 두 개만 계산하던 2023년 버전을 새로 작성',
            ja: '括弧・変数・科学関数に対応したターミナル電卓。数値2つしか計算できなかった2023年版を作り直し',
            en: 'Terminal calculator with parentheses, variables, and scientific functions, rewritten from a 2023 version that handled only two numbers',
        },
        achievements: [
            {
                ko: '외부 라이브러리 없이 재귀 하강 파서를 구현하여 길이에 상관없이 우선순위대로 수식을 계산',
                ja: '外部ライブラリを使わず再帰下降パーサーを実装し、長さを問わず優先順位どおりに数式を計算',
                en: 'Built a recursive descent parser without external libraries to evaluate expressions of any length with correct precedence',
            },
            {
                ko: '입력이 끝나도 프로그램이 종료되지 않던 문제를 해결하고, 자동 테스트 36개로 재발 방지',
                ja: '入力が終わってもプログラムが終了しない問題を解決し、自動テスト36件で再発を防止',
                en: 'Fixed the program never exiting at end of input, with 36 automated tests to prevent regressions',
            },
        ],
    },
    {
        id: 'rust-cli-calculator',
        name: { ko: '계산기 (Rust CLI)', ja: '計算機 (Rust CLI)', en: 'Calculator (Rust CLI)' },
        period: '2026.01 ~ 2026.10',
        tech: ['Rust', 'Cargo'],
        github: 'https://github.com/QCoQCo/Rust-cli-calc',
        screenshot: '/images/rust-cli-calc.webp',
        team: { ko: '개인', ja: '個人', en: 'Solo' },
        overview: {
            ko: '괄호·거듭제곱·직전 결과(ans)·계산 히스토리를 지원하는 터미널 계산기. 외부 라이브러리 없이 구현',
            ja: '括弧・累乗・直前の結果(ans)・計算履歴に対応したターミナル電卓。外部ライブラリを使わずに実装',
            en: 'Terminal calculator with parentheses, exponents, last-result reuse (ans), and calculation history, built without external libraries',
        },
        achievements: [
            {
                ko: '토크나이저와 재귀 하강 파서를 직접 구현하여 연산자 우선순위와 괄호를 처리',
                ja: 'トークナイザーと再帰下降パーサーを自作し、演算子の優先順位と括弧を処理',
                en: 'Hand-built tokenizer and recursive descent parser handling operator precedence and parentheses',
            },
            {
                ko: '직전 결과를 이어서 계산할 때 생기던 오차와 큰 수가 잘못 표시되던 문제를 해결하고, 자동 테스트 30개로 재발 방지',
                ja: '直前の結果を続けて計算する際の誤差と、大きな数が誤って表示される問題を解決し、自動テスト30件で再発を防止',
                en: 'Fixed precision loss when chaining results and incorrect display of large numbers, with 30 automated tests to prevent regressions',
            },
        ],
    },
    {
        id: 'calculator',
        name: { ko: '계산기 (GUI)', ja: '計算機 (GUI)', en: 'Calculator (GUI)' },
        period: '2026.01 ~ 2026.10',
        tech: ['Rust', 'Iced'],
        github: 'https://github.com/QCoQCo/RUST-GUI-Calculator',
        screenshot: '/images/rust-gui-calc.webp',
        team: { ko: '개인', ja: '個人', en: 'Solo' },
        overview: {
            ko: '마우스와 키보드로 조작하는 데스크톱 계산기. CLI 버전에 이어 같은 주제를 Iced 프레임워크로 GUI 구현',
            ja: 'マウスとキーボードで操作するデスクトップ電卓。CLI版に続き、同じテーマをIcedフレームワークでGUIとして実装',
            en: 'Desktop calculator operated by mouse and keyboard, following the CLI versions with a GUI built on the Iced framework',
        },
        achievements: [
            {
                ko: '모든 계산을 분수로 처리하여 0.1 + 0.2나 1 ÷ 3 × 3 같은 계산에서 소수 오차 제거',
                ja: 'すべての計算を分数で処理し、0.1 + 0.2 や 1 ÷ 3 × 3 のような計算での小数誤差を解消',
                en: 'Runs all calculations on exact fractions, removing decimal errors in cases like 0.1 + 0.2 or 1 ÷ 3 × 3',
            },
            {
                ko: '버튼과 키보드 입력을 하나의 처리 경로로 통합하고, 자동 테스트 89개로 동작 검증',
                ja: 'ボタンとキーボードの入力を1つの処理経路に統合し、自動テスト89件で動作を検証',
                en: 'Unified button and keyboard input into a single code path, verified with 89 automated tests',
            },
        ],
    },
    {
        id: 'stwch',
        name: { ko: '스톱워치 & To-Do', ja: 'ストップウォッチ＆To-Do', en: 'Stopwatch & To-Do' },
        period: '2024.06',
        tech: ['Python', 'tkinter', 'PyInstaller'],
        github: 'https://github.com/QCoQCo/stwch',
        screenshot: ['/images/stwatch-todo1.webp', '/images/stwatch-todo2.webp'],
        overview: {
            ko: 'macOS용 스톱워치 및 To-Do 리스트',
            ja: 'macOS用ストップウォッチおよびTo-Doリスト',
            en: 'macOS stopwatch and To-Do list app',
        },
    },
];
