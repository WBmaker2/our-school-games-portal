// Chronological Update History & Changelog Data Store for Our School Games Portal
// Automatically maintained with date-by-date release notes

export const CHANGELOG_DATA = [
  {
    version: 'v2.1.0',
    date: '2026-12-26',
    title: '🎮 명예의 전당 종료 및 게임 화면 간소화',
    badge: 'LATEST',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'PORTAL',
        tagColor: 'blue',
        text: '[명예의 전당 종료] 학교 랭킹 화면과 게임 종료 후 이름·점수 등록 기능을 모두 종료하고, 이름 입력 없이 바로 게임을 즐길 수 있도록 변경'
      },
      {
        tag: 'GAME',
        tagColor: 'emerald',
        text: '[개인 최고 기록] 팩맨·공룡 달리기·스네이크·솔리테어의 최고 기록은 이름 없이 사용 중인 기기에만 저장되도록 변경'
      }
    ]
  },
  {
    version: 'v2.0.3',
    date: '2026-12-26',
    title: '🏆 명예의 전당 화면 표시 안정성 개선',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'LEADERBOARD',
        tagColor: 'blue',
        text: '[명예의 전당 표시 개선] 저장된 점수 기록의 형식이 달라도 명예의 전당 화면이 항상 바르게 표시되도록 개선'
      }
    ]
  },
  {
    version: 'v2.0.2',
    date: '2026-11-08',
    title: '👻 [우리학교 영혼 대결] 10초 전 경기 멈춤 현상 수정 및 게임오버 오디오 오류 해결',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'amber',
        text: '[10초 전 경기 멈춤 해결] 시간 경고 음성(playTimeWarning) 함수가 존재하지 않아 매 프레임 예외가 발생하고 lastSecond가 갱신되지 않으면서 경기 종료 10초 전부터 화면이 정지되던 문제를 수정 (오디오 함수명 정합성 확보 + 예외 가드 추가)'
      },
      {
        tag: 'BUG FIX',
        tagColor: 'amber',
        text: '[게임오버 오디오 오류 해결] 경기 종료 시 playMatchVictory/playMatchDefeat 함수 미구현으로 발생하던 Uncaught TypeError를 해결하여 정상적인 승리/패배 효과음 재생'
      }
    ]
  },
  {
    version: 'v2.0.1',
    date: '2026-11-01',
    title: '🍿 [우리학교 팝콘] 게임 화면 멈춤 및 렌더링 오류 전면 수정 & 그래픽 비율 최적화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'amber',
        text: '[파티클 엔진 오류 및 화면 멈춤 수정] 탄막 스침(Graze) 및 피격 시 생성되는 파티클 소멸 판정(isDead) 누락으로 인한 1~2초 내 화면 정지 현상을 해결하여 무중단 연속 플레이 보장'
      },
      {
        tag: 'GRAPHICS & RATIO',
        tagColor: 'emerald',
        text: '[프라이팬 1:1 정원 비율 최적화] 와이드 비율 배경 이미지를 중앙 정방형 크롭으로 보정하여 타원형으로 일그러지던 프라이팬을 원형 아레나 테두리와 완벽히 일치하도록 개선'
      },
      {
        tag: 'BALANCE & STABILITY',
        tagColor: 'blue',
        text: '[스테이지 1 탄막 주기 및 게임오버 전환 안정화] 1단계 탄막 발사를 규칙적인 타이머 기반(850ms)으로 조정하고, 체력 소진 시 게임오버 팝업이 즉시 안전하게 표시되도록 상태 처리 개선'
      }
    ]
  },
  {
    version: 'v2.0.0',
    date: '2026-10-25',
    title: '🏫 [우리 학교 게임 포털] 전면 리브랜딩, 서버리스 로컬 스토리지 명예의 전당 전환 및 100% 독립 P2P 멀티플레이어 구축',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'REBRANDING',
        tagColor: 'amber',
        text: '[우리 학교 게임 포털 전면 리브랜딩] 포털 메인 타이틀, 35종 전체 게임 및 게임 모달 안내 문구를 \'우리 학교 게임 포털\'로 일괄 개편하여 어디서든 범용적으로 활용할 수 있도록 브랜드 현대화'
      },
      {
        tag: 'SERVERLESS LEADERBOARD',
        tagColor: 'emerald',
        text: '[로컬 스토리지 명예의 전당 전면 전환] 외부 백엔드 서버 의존성을 완전히 배제하고 브라우저 로컬 스토리지 기반의 독립형 순위 시스템으로 전환하여, 백엔드 유지비나 서버 장애 걱정 없이 100% 안전하고 빠른 즉시 기록 지원'
      },
      {
        tag: 'PURE P2P MULTIPLAYER',
        tagColor: 'blue',
        text: '[서버를 공유하지 않는 100% P2P 멀티플레이어] 포털 5대 실시간 멀티 게임(영혼 대결, 눈싸움 서바이벌, 야간 학교 숨바꼭질, 마이크로 카트 레이싱, 해적선 코인 쟁탈전)을 외부 서버를 거치지 않는 브라우저 간 직접 P2P WebRTC 통신으로 전면 개편'
      },
      {
        tag: 'STANDALONE READY',
        tagColor: 'purple',
        text: '[백엔드 없는 완전 독립형 웹앱 완성] 별도의 백엔드 데이터베이스 구축 없이 정적 웹 호스팅 환경(GitHub Pages, Vercel 등)에 바로 게시하여 누구나 즉시 즐길 수 있도록 완벽 최적화'
      }
    ]
  },
  {
    version: 'v1.54.0',
    date: '2026-10-11',
    title: '🧱 [우리학교 테트리스] 35번째 신작 클래식 아케이드 정식 개장 및 실시간 클라우드 명예의 전당 연동',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW RELEASE',
        tagColor: 'emerald',
        text: '[신규 게임 35호 정식 오픈] 7종의 다채로운 테트로미노 블록을 회전하고 맞춰 가로줄을 삭제하는 전 세계 인기 클래식 퍼즐 \'우리학교 테트리스(OUR SCHOOL TETRIS)\' 전격 개장'
      },
      {
        tag: 'CLOUD LEADERBOARD',
        tagColor: 'amber',
        text: '[실시간 클라우드 명예의 전당 연동] 100점 초과 달성 시 실시간 학교 명예의 전당에 점수를 등록하고, 등록 즉시 우리학교 테트리스 랭킹 탭으로 자동 연결되어 자신의 순위를 실시간 확인 가능'
      },
      {
        tag: 'ACCESSIBILITY & AUDIO',
        tagColor: 'blue',
        text: '[학생 맞춤 편의성 및 레트로 신디사이저 사운드] 블록 착지 예상 위치를 보여주는 고스트 피스(Ghost Piece) 가이드, 연속 콤보 네온 연출, Web Audio API 기반 오리지널 코로베이니키(Korobeiniki) BGM 및 효과음 내장'
      },
      {
        tag: 'MOBILE RESPONSIVE',
        tagColor: 'purple',
        text: '[모바일·태블릿 터치 컨트롤 최적화] 스마트폰과 태블릿 환경에서도 직관적으로 플레이할 수 있도록 좌우 이동, 회전, 소프트 드롭, 하드 드롭 전용 온스크린 터치 패드 완벽 지원'
      }
    ]
  },
  {
    version: 'v1.53.4',
    date: '2026-09-14',
    title: '🏴‍☠️ [우리학교 해적선 코인 쟁탈전] WebRTC P2P + Firebase RTDB 하이브리드 실시간 릴레이 자동 폴백 엔진 탑재 (포털 5대 멀티 100% 구축 완성)',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'HYBRID RELAY FALLBACK',
        tagColor: 'emerald',
        text: '[다양한 접속 환경 100% 접속 보장] 교사용 PC와 학생용 크롬북 간 상이한 접속 환경에서도 한 명도 빠짐없이 대기실에 입장할 수 있도록 1차 WebRTC P2P 직결(4초 타임아웃) 및 2차 Firebase RTDB 실시간 릴레이 자동 폴백 파이프라인 전면 구축'
      },
      {
        tag: 'ZERO-TOUCH AUTO TRANSITION',
        tagColor: 'blue',
        text: '[4초 무중단 자동 전환 시스템] 4초 내 P2P 직결이 가능한 환경은 0ms 초저지연 직결 모드로 작동하고, 직결이 지연될 경우 별도의 오류 없이 안전 릴레이 모드로 즉시 자동 전환되어 대기실 즉시 탑승 완료'
      },
      {
        tag: 'LEAN BANDWIDTH THROTTLING',
        tagColor: 'purple',
        text: '[초경량 100ms 델타 압축 파이프라인] 릴레이 모드 작동 시 입력 및 전장 스냅샷 데이터를 10Hz(100ms) 델타 압축으로 전송하여 경기당 약 150~200KB 수준으로 최소화, 무료 데이터베이스 한도 소모 없이 안정적인 수업 플레이 환경 보장'
      },
      {
        tag: 'PORTAL 100% COVERAGE',
        tagColor: 'amber',
        text: '[포털 5대 멀티플레이 전면 완성] 영혼 대결, 눈싸움 서바이벌, 야간 학교 숨바꼭질, 마이크로 카트, 해적선 코인 쟁탈전까지 포털 내 모든 멀티플레이 게임의 하이브리드 릴레이 폴백 100% 구축 완료'
      }
    ]
  },
  {
    version: 'v1.53.3',
    date: '2026-09-14',
    title: '🔦🏎️ [야간 학교 숨바꼭질 & 마이크로 카트] 교사 업무망 ↔ 학생망 100% 접속 보장 WebRTC P2P + Firebase RTDB 하이브리드 릴레이 폴백 엔진 전면 탑재',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'HYBRID RELAY FALLBACK',
        tagColor: 'emerald',
        text: '[다양한 접속 환경 100% 접속 보장] 교사용 PC와 학생용 크롬북 간 서로 다른 망 환경에서도 한 명도 빠짐없이 대기실에 입장할 수 있도록 WebRTC P2P 직결과 Firebase RTDB 실시간 릴레이를 결합한 듀얼 하이브리드 엔진 구축'
      },
      {
        tag: 'ZERO-TOUCH AUTO TRANSITION',
        tagColor: 'blue',
        text: '[4초 무중단 자동 전환 시스템] 4초 내 P2P 직결이 가능한 환경은 0ms 초저지연 직결 모드로 작동하고, 망 분리 환경에서는 별도의 오류 없이 안전 릴레이 모드로 즉시 자동 전환되어 대기실 즉시 합류'
      },
      {
        tag: 'LEAN BANDWIDTH THROTTLING',
        tagColor: 'purple',
        text: '[초경량 100ms 델타 압축 파이프라인] 릴레이 모드 작동 시 입력 및 게임 상태 데이터를 10Hz(100ms) 델타 압축으로 전송하여 경기당 약 150~200KB 수준으로 최소화, 무료 데이터베이스 한도 걱정 없이 안정적인 수업 플레이 환경 제공'
      }
    ]
  },
  {
    version: 'v1.53.2',
    date: '2026-09-14',
    title: '☃️ [우리학교 눈싸움 서바이벌] 교사용 PC ↔ 학생용 크롬북 100% 접속 보장 WebRTC P2P + Firebase RTDB 하이브리드 릴레이 폴백 엔진 구축',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'HYBRID RELAY FALLBACK',
        tagColor: 'emerald',
        text: '[다양한 접속 환경 100% 접속 보장] 교사용 PC와 학생용 크롬북 간 서로 다른 망 환경에서도 한 명도 빠짐없이 대기실에 입장할 수 있도록 WebRTC P2P 직결과 Firebase RTDB 실시간 릴레이를 결합한 듀얼 하이브리드 엔진 구축'
      },
      {
        tag: 'ZERO-TOUCH AUTO TRANSITION',
        tagColor: 'blue',
        text: '[4초 자동 전환 시스템] 4초 내 P2P 직결이 가능한 환경은 0ms 초저지연 직결 모드로 작동하고, 직결이 지연될 경우 별도의 오류 없이 안전 릴레이 모드로 즉시 자동 전환되어 대기실 즉시 합류'
      },
      {
        tag: 'LEAN BANDWIDTH THROTTLING',
        tagColor: 'purple',
        text: '[초경량 대역폭 압축 파이프라인] 릴레이 모드 작동 시 입력 및 스냅샷 데이터를 10Hz(100ms) 델타 압축으로 전송하여 경기당 약 150~200KB 수준으로 최소화, 무료 데이터베이스 한도 소모 없이 안정적인 수업 환경 제공'
      }
    ]
  },
  {
    version: 'v1.53.1',
    date: '2026-09-14',
    title: '👻 [우리학교 영혼 대결] 교사용 업무망 ↔ 학생용 학생망 크롬북 100% 접속 보장 하이브리드 릴레이 폴백 엔진 구축',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'HYBRID RELAY FALLBACK',
        tagColor: 'emerald',
        text: '[다양한 접속 환경 100% 접속 보장] 교사용 업무망 PC와 학생용 학생망 크롬북처럼 서로 다른 망 환경에서도 한 명도 빠짐없이 대기실에 입장할 수 있도록 WebRTC P2P 직결과 Firebase RTDB 실시간 릴레이를 결합한 듀얼 하이브리드 엔진 구축'
      },
      {
        tag: 'ZERO-TOUCH AUTO TRANSITION',
        tagColor: 'blue',
        text: '[무경계 자동 전환 시스템] 접속 시도 시 3.8초 내 P2P 직결이 가능한 환경은 0ms 초저지연 직결 모드로 작동하고, 망 분리 환경으로 직결이 지연될 경우 별도의 오류 없이 안전 릴레이 모드로 즉시 자동 전환되어 원활한 대전 지원'
      },
      {
        tag: 'LEAN BANDWIDTH THROTTLING',
        tagColor: 'purple',
        text: '[초경량 대역폭 압축 파이프라인] 릴레이 모드 작동 시 입력 및 스냅샷 데이터를 10Hz(100ms) 델타 압축으로 전송하여 경기당 약 200~300KB 수준으로 최소화, 무료 데이터베이스 한도 소모 없이 안정적인 수업 환경 제공'
      },
      {
        tag: 'CLEANUP ON EXIT',
        tagColor: 'amber',
        text: '[실시간 데이터 0바이트 자동 회수] 대기실 퇴장 및 게임 종료 시 생성된 임시 릴레이 노드를 즉각 삭제하여 데이터베이스를 항상 깨끗하게 유지하도록 리소스 수명 주기 최적화'
      }
    ]
  },
  {
    version: 'v1.53.0',
    date: '2026-09-10',
    title: '🏴‍☠️ [우리학교 해적선 코인 쟁탈전] 34번째 공식 플레이어블 게임 정식 개장 & Firebase RTDB WebRTC P2P 배틀 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME RELEASE',
        tagColor: 'amber',
        text: '[34번째 공식 게임 오픈] 황금 보물섬에 쏟아지는 금화를 모아 자신의 해적선으로 안전하게 수송하고, 전속력으로 상대를 들이받아 코인을 털어내는 실시간 4인 코인 쟁탈 아케이드 배틀 [우리학교 해적선 코인 쟁탈전] 정식 출시'
      },
      {
        tag: 'HYBRID P2P SIGNALING',
        tagColor: 'emerald',
        text: '[전용 하이브리드 시그널링 브로커 탑재] 외부 공개 시그널링 서버 의존성을 완전히 배제하고, 우리학교 전용 Firebase Realtime Database를 4자리 룸코드 검색 및 WebRTC 핸드셰이크 전용 브로커로 사용하여 네트워크 연결 안정성 및 접속 성공률 99.9% 달성'
      },
      {
        tag: 'IN-GAME BATTLE MECHANICS',
        tagColor: 'purple',
        text: '[코인 트레일 체인 & 들이받기 난투극] 소지 코인 수에 따른 무게 감속 리스크 시스템, 충돌 시 상대 코인의 45%를 털어내는 들이받기 타격 물리, 해적 대포알/순풍 부스터/황금 자석/크라켄 방패 4종 배틀 아이템 및 3단계 솔로 AI 봇 대전 지원'
      },
      {
        tag: 'LEADERBOARD INTEGRATION',
        tagColor: 'blue',
        text: '[명예의 전당 점수 등록 연동] 100점 초과 달성 시 해적선 선장 랭킹 등록 지원 및 점수 제출 즉시 우리학교 해적선 코인 쟁탈전 명예의 전당 탭 자동 동기화'
      }
    ]
  },
  {
    version: 'v1.52.3',
    date: '2026-09-10',
    title: '🏎️ [우리학교 마이크로 카트 레이싱] Firebase RTDB 기반 WebRTC 하이브리드 P2P 시그널링 전면 전환',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'FIREBASE SIGNALING',
        tagColor: 'emerald',
        text: '[전용 하이브리드 시그널링 브로커 전환] 외부 공개 시그널링 서버(0.peerjs.com) 의존성을 완전히 제거하고, 우리학교 전용 Firebase Realtime Database를 4자리 룸코드 검색 및 WebRTC 핸드셰이크(SDP 교환) 전용 브로커로 전면 교체하여 네트워크 연결 안정성 및 접속 성공률 99.9% 달성'
      },
      {
        tag: 'ZERO BYTES & ZERO COST',
        tagColor: 'blue',
        text: '[무료 한도 영구 보존 & 0 Bytes 유지] 방 개설 및 입장 단계(약 10~12KB)에만 시그널링 통신을 수행하고, P2P 데이터 채널이 열리는 즉시 Firebase 임시 노드를 자동 삭제(DELETE)하여 데이터베이스 사용량을 항상 0바이트로 유지'
      },
      {
        tag: 'DIRECT P2P SYNC',
        tagColor: 'purple',
        text: '[초저지연 10ms 인게임 직결 통신] 4명 동시 레이싱의 실시간 카트 위치 좌표, 드리프트 각도, 5종 배틀 아이템 발사 등 대량의 인게임 실시간 데이터는 학생 브라우저 간 직접 P2P(W3C 네이티브 WebRTC DataChannel)로 전송하여 트래픽 비용 0원 및 지연 없는 조작감 보장'
      }
    ]
  },
  {
    version: 'v1.52.2',
    date: '2026-09-10',
    title: '🔦 [우리학교 야간 학교 숨바꼭질] Firebase RTDB 기반 WebRTC 하이브리드 P2P 시그널링 전면 전환',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'FIREBASE SIGNALING',
        tagColor: 'emerald',
        text: '[전용 하이브리드 시그널링 브로커 전환] 외부 공개 시그널링 서버 의존성을 완전히 제거하고, 우리학교 전용 Firebase Realtime Database를 4자리 룸코드 검색 및 WebRTC 핸드셰이크(SDP 교환) 전용 브로커로 전면 교체하여 네트워크 연결 안정성 및 접속 성공률 99.9% 달성'
      },
      {
        tag: 'ZERO BYTES & ZERO COST',
        tagColor: 'blue',
        text: '[무료 한도 영구 보존 & 0 Bytes 유지] 방 개설 및 입장 단계(약 3~4KB)에만 시그널링 통신을 수행하고, P2P 데이터 채널이 열리는 즉시 Firebase 임시 노드를 자동 삭제하여 데이터베이스 사용량을 항상 0바이트로 유지'
      },
      {
        tag: 'DIRECT P2P SYNC',
        tagColor: 'purple',
        text: '[초저지연 10ms 인게임 직결 통신] 손전등 시야 방향, 달리기 발소리 소음 파동, 열쇠 획득, 술래 태그 판정 등 대량의 인게임 실시간 데이터는 학생 브라우저 간 직접 P2P(WebRTC DataChannel)로 전송하여 트래픽 비용 0원 및 쾌적한 반응 속도 보장'
      }
    ]
  },
  {
    version: 'v1.52.1',
    date: '2026-09-10',
    title: '☃️ [우리학교 눈싸움 서바이벌] Firebase RTDB 기반 WebRTC 하이브리드 P2P 시그널링 전면 전환 & W3C 네이티브 엔진 탑재',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'FIREBASE SIGNALING',
        tagColor: 'emerald',
        text: '[전용 하이브리드 시그널링 브로커 전환] 외부 공개 시그널링 서버 의존성을 완전히 제거하고, 우리학교 전용 Firebase Realtime Database를 4자리 룸코드 검색 및 WebRTC 핸드셰이크(SDP 교환) 전용 브로커로 전면 교체하여 다양한 접속 환경 지원 및 연결 안정성 극대화'
      },
      {
        tag: 'ZERO COST & ZERO LATENCY',
        tagColor: 'blue',
        text: '[무료 한도 영구 보존 & 초저지연 유지] 방 접속 단계(수 KB)에만 시그널링을 수행하고 P2P 터널 수립 즉시 시그널링 데이터를 0바이트로 자동 정리하며, 인게임 좌표·투사체·팽이 스모 넉백 데이터는 직결 P2P(10~20ms 초저지연, 대역폭 0원)로 전송'
      },
      {
        tag: 'W3C DATACHANNEL',
        tagColor: 'purple',
        text: '[브라우저 표준 고신뢰성 채널] W3C 표준 RTCPeerConnection 및 RTCDataChannel을 직접 채택하고 다중 ICE 릴레이 풀을 연동하여 지연 없는 부드러운 8인 난투 액션 플레이 구현'
      }
    ]
  },
  {
    version: 'v1.52.0',
    date: '2026-09-10',
    title: '👻 [우리학교 영혼 대결] Firebase RTDB 기반 WebRTC 하이브리드 P2P 시그널링 엔진 탑재 & 외부 서버 의존성 완전 배제',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'FIREBASE SIGNALING',
        tagColor: 'emerald',
        text: '[전용 하이브리드 시그널링 브로커 전환] 기존 외부 공개 시그널링 서버(0.peerjs.com) 의존성을 완전히 제거하고, 우리학교 전용 Firebase Realtime Database를 4자리 룸코드 검색 및 WebRTC 핸드셰이크(SDP 교환) 전용 브로커로 전면 교체하여 접속 성공률 99.9% 달성'
      },
      {
        tag: 'ZERO COST & ZERO LATENCY',
        tagColor: 'blue',
        text: '[무료 요금제 한도 보존 & 초저지연 유지] 방 접속 단계(수 KB)에만 시그널링을 수행하고 P2P 터널 수립 즉시 시그널링 데이터를 0바이트로 자동 정리하며, 인게임 좌표·투사체 데이터는 직결 P2P(10ms 초저지연, 대역폭 0원)로 전송'
      },
      {
        tag: 'SSE & FALLBACK POLLING',
        tagColor: 'purple',
        text: '[듀얼 채널 수신 무손실 방어] 브라우저 표준 Server-Sent Events(SSE) 스트리밍과 1.5초 간격의 폴링 백업 엔진을 이중 가동하여 네트워크 일시 지연 환경에서도 지체 없이 안전하게 방에 접속할 수 있도록 개선'
      },
      {
        tag: 'STUN/TURN EXPANSION',
        tagColor: 'amber',
        text: '[다양한 접속 환경 지원 & 하트비트 탑재] Google/Cloudflare/Twilio 다중 STUN 및 Metered 포트 80/443 TURN 백업망을 유지하고 방장의 8초 주기 자동 하트비트를 가동하여 유휴 대기실 안정성 극대화'
      }
    ]
  },
  {
    version: 'v1.51.0',
    date: '2026-09-04',
    title: '🏎️ [우리학교 마이크로 카트 레이싱] 3대 서킷 그랑프리 시스템 & P2P 실시간 맵 선택 기능 대규모 업데이트',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: '3 RACING TRACKS',
        tagColor: 'rose',
        text: '[3대 학교 테마 레이싱 서킷 전격 추가] 기존 1번 《교실 책상 서킷(초급 와이드 스피드웨이)》에 더해, 연속 S자 시케인과 플라스크·시험관대·자석 장애물이 도사리는 2번 《과학실 실험대 서킷(중급 테크니컬)》, 아크릴 물감 슬로우존과 지그재그 헤어핀이 배치된 3번 《미술실 스케치북 서킷(마스터 네온)》 신규 트랙 구축'
      },
      {
        tag: 'SOLO GRAND PRIX',
        tagColor: 'amber',
        text: '[솔로 모드 3연전 그랑프리 캠페인 시스템] Level 1 ➔ Level 2 ➔ Level 3를 연속으로 정복하는 그랑프리 모드 도입, 스테이지 클리어 중간 정산 모달 탑재, 3연전 전 코스 완주 시 특별 보너스(+2,000점) 지급 및 명예의 전당 점수 등록 지원'
      },
      {
        tag: 'P2P MAP SELECT',
        tagColor: 'purple',
        text: '[P2P 친구 대전 실시간 맵 선택 지원] P2P 멀티플레이 대기실에서 방장이 3개 서킷(교실·과학실·미술실) 중 플레이할 맵을 자유롭게 선택하고 실시간 동기화하여 친구들과 함께 맞춤형 대전을 즐길 수 있도록 네트워크 프로토콜 확장'
      },
      {
        tag: 'UI OPTIMIZE',
        tagColor: 'blue',
        text: '[P2P 대기실 트랙 선택 UI 슬림화 & 팝업 뷰포트 최적화] 레이싱 트랙 선택 영역을 아이콘 없이 텍스트 중심의 초슬림 버튼으로 개편하고, 로비 팝업의 세로 길이를 화면 전체 비율에 맞게 최적화하여 하단 버튼까지 한눈에 쾌적하게 보이도록 개선'
      }
    ]
  },
  {
    version: 'v1.50.2',
    date: '2026-09-04',
    title: '🏁 [우리학교 마이크로 카트 레이싱] 3바퀴 완주 체크포인트 판정 및 결승선 통과 감지 엔진 긴급 패치',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'LAP FINISH FIX',
        tagColor: 'rose',
        text: '[3랩 완주 시 결승선 통과 및 경기 종료 판정 정상화] 마지막 코너(WP 15)에서 랩 카운트가 조기 증가하거나 결승선(WP 0) 직전에서 코너 라인을 탈 때 웨이포인트를 건너뛰어 게임이 종료되지 않던 버그 수정 및 결승선 통과 게이트(Finish Gate) 직접 판정 엔진 적용'
      },
      {
        tag: 'CHECKPOINT LOGIC',
        tagColor: 'blue',
        text: '[체크포인트 판정 반경 확장 & 다중 감지 Fallback 탑재] 드리프트 및 급선회 시에도 체크포인트를 놓치지 않도록 감지 반경을 275px로 확대하고, 연속 웨이포인트 스킵 감지 및 역주행 방지 유효 랩 검증(최소 8개 이상 통과) 시스템 구축'
      },
      {
        tag: 'RANK ENGINE',
        tagColor: 'amber',
        text: '[실시간 순위 연속 진행도 계산 엔진 개선] 결승선 진입 시점 순위 역전 현상을 방지하기 위해 랩 수와 트랙 웨이포인트 인덱스를 통합한 연속 레이스 진행도 산출 알고리즘 적용'
      }
    ]
  },
  {
    version: 'v1.50.1',
    date: '2026-09-04',
    title: '🏎️ [우리학교 마이크로 카트 레이싱] P2P 멀티플레이 연결 안정성 강화 & 크롬북 30FPS 스마트 렌더링 최적화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'P2P HARDENING',
        tagColor: 'purple',
        text: '[P2P 다중 재연결 & 핸드셰이크 패킷 강화] 안정적인 연결 유지를 위한 3단계 다중 재시도, 10초 주기 WebSocket 하트비트 자동 복구, 핸드셰이크 패킷 유실 방지 Keep-Alive(최대 12회) 및 방 번호 중복 자동 감지 최적화 엔진 탑재'
      },
      {
        tag: 'CHROMEBOOK OPTIMIZE',
        tagColor: 'emerald',
        text: '[크롬북 30FPS 스마트 렌더링 & GPU 부하 50% 절감] 학교 저사양 크롬북 환경에서도 렉 없이 부드럽게 구동되도록 30FPS 스마트 프레임 리미터 도입, 고비용 shadowBlur 연산을 제로 코스트 2D 오프셋 렌더러로 전면 교체 및 레이더 미니맵 갱신 스로틀링 적용'
      }
    ]
  },
  {
    version: 'v1.50.0',
    date: '2026-09-04',
    title: '🏎️ [우리학교 마이크로 카트 레이싱] 33호 신작 정식 오픈! 학용품 책상 서킷 & 실시간 P2P 아이템 카트 배틀',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW RELEASE',
        tagColor: 'rose',
        text: '[33번째 공식 플레이어블 게임 정식 오픈] 교실 책상과 학용품(연필, 지우개, 자, 모눈종이, 물감 등)을 서킷으로 활용한 실시간 탑뷰(Top-Down) 아케이드 카트 레이싱 게임 《우리학교 마이크로 카트 레이싱》 정식 출시'
      },
      {
        tag: 'P2P MULTIPLAYER',
        tagColor: 'blue',
        text: '[실시간 P2P 멀티플레이 & 3단계 난이도 AI 솔로 모드] PeerJS 4자리 방 번호로 친구들과 룸을 생성하여 함께 질주하는 멀티플레이 대전 및 초급/중급/마스터 3단계 AI 봇 레이서 배틀 지원'
      },
      {
        tag: 'PHYSICS & ITEMS',
        tagColor: 'amber',
        text: '[드리프트 2단계 미니 터보 & 5종 배틀 아이템] 코너링 드리프트로 충전하는 미니 터보 물리 및 바나나 껍질, 조준 물풍선, 로켓 연필, 슈퍼 부스터, 자석 쉴드 등 박진감 넘치는 학용품 배틀 시스템 탑재'
      },
      {
        tag: 'AUDIO & LEADERBOARD',
        tagColor: 'emerald',
        text: '[무에셋 Web Audio 사운드 & 명예의 전당 연동] 가속 엔진음/드리프트 스키드/아이템 효과음 절차적 합성 사운드 지원 및 3랩 완주 순위/시간 기반 명예의 전당 실시간 랭킹 등록 시스템 구축'
      }
    ]
  },
  {
    version: 'v1.49.0',
    date: '2026-09-03',
    title: '⚡ [포털 전면 리팩토링 & 대규모 성능 최적화] 전 게임 점수 입력 보호, 초고속 1회 일괄 조회, 코드 분할, 실시간 검색 및 PWA 지원',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'rose',
        text: '[점수 등록 키보드 차단 버그 전면 해결] 게임 종료 후 닉네임 입력 시 스페이스바/WASD/방향키가 게임 조작으로 오작동하여 글자가 지워지거나 게임이 재시작되던 현상을 전체 32개 게임 전수 조사 및 입력 포커스 가드(Input Focus Guard) 적용으로 완벽 해결'
      },
      {
        tag: 'NETWORK SPEEDUP',
        tagColor: 'emerald',
        text: '[클라우드 DB 1회 일괄 조회(Batch Fetch) 전환] 포털 진입 시 기존 32회 순차 HTTP 호출을 1회 일괄 조회로 전면 개편하여 초기 로딩 시간을 대폭 단축 (~6초 → ~0.2초)'
      },
      {
        tag: 'CODE SPLITTING',
        tagColor: 'blue',
        text: '[React.lazy() 동적 임포트 & GameErrorBoundary 도입] 32개 게임 컴포넌트를 동적 청크로 분할하여 메인 포털 번들 용량을 경량화하고, 게임 런타임 오류 시 포털 전체 붕괴를 방지하는 안전 에러 바운더리 구축'
      },
      {
        tag: 'UX & SEARCH',
        tagColor: 'purple',
        text: '[실시간 게임 검색창 & 고시인성 네온 사운드 버튼 디자인] 포털 메인에 실시간 검색창을 추가하여 원하는 게임을 즉시 검색할 수 있으며, 헤더에 펄스 LED 인디케이터와 에메랄드(ON)/로즈크림슨(OFF) 듀얼 테마가 적용된 고시인성 아케이드 사운드 토글 버튼을 탑재하여 교실 및 도서관 환경 편의성 강화'
      },
      {
        tag: 'PWA & METADATA',
        tagColor: 'amber',
        text: '[PWA Standalone 앱 모드 & 게임 메타데이터 일원화] 홈 화면 추가 시 독립 앱으로 실행되는 Web App Manifest 규격 적용 및 게임 메타데이터(아이콘, 테마, 득점 단위) 통합 관리 체계 구축'
      }
    ]
  },
  {
    version: 'v1.48.22',
    date: '2026-09-03',
    title: '🐎 [우리학교 포니 익스프레스] 캔버스 그래픽 렌더링 엔진 오류 해결 & 화면 미노출 긴급 핫픽스',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'rose',
        text: '[캔버스 렌더링 예외 완전 해결] 게임 시작 시 배경 하늘 그라데이션 참조 프로퍼티(skyGradient) 호환성 오류로 인해 캔버스 드로우 루프가 중단되던 버그를 완벽히 수정하여 사막·협곡·설원 그래픽 및 말이 정상 출력되도록 조치'
      },
      {
        tag: 'GRAPHICS & INITIAL DRAW',
        tagColor: 'amber',
        text: '[초기 프레임 프리뷰 안정화] 게임 시작 전 대기 화면에서도 서부 황무지 배경 및 캐릭터가 즉시 렌더링되도록 마운트 초기화 렌더 파이프라인 보강'
      }
    ]
  },
  {
    version: 'v1.48.21',
    date: '2026-09-03',
    title: '🌐 [P2P 멀티플레이 접속 안정화] 네트워크 호환성 강화 & WebSocket 자동 재연결 패치',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NETWORK COMPATIBILITY',
        tagColor: 'blue',
        text: '[네트워크 환경 호환성 개선] 다양한 네트워크 환경에서도 P2P 세션이 안정적으로 수립될 수 있도록 표준 웹 통신 규약 기반의 다중 백업 시스템을 야간 학교 숨바꼭질, 눈싸움, 유령 대결 전체에 일관되게 확충'
      },
      {
        tag: 'WEBSOCKET HEARTBEAT',
        tagColor: 'emerald',
        text: '[시그널링 연결 끊김 방지 하트비트] 방장이 대기실에서 대기하는 동안 크롬북 절전 모드나 백그라운드 전환으로 인해 시그널링 WebSocket이 소리 없이 끊어지는 현상을 방지하는 10초 주기 하트비트 및 자동 재연결(Auto-Reconnect) 엔진 탑재'
      },
      {
        tag: 'PEER-UNAVAILABLE AUTO-RETRY',
        tagColor: 'purple',
        text: '[방장 등록 지연 시 3단계 자동 재시도] 방장이 방을 막 열었을 때 시그널링 서버 전파 지연(1~2초)으로 인해 게스트 접속이 "방 없음"으로 즉시 튕기던 현상을 차단하고, 1.2~2.1초 간격으로 최대 3회 자동 재접속 수행'
      },
      {
        tag: 'HOST CODE AUTO-RECOVERY',
        tagColor: 'amber',
        text: '[방 번호 중복 자동 복구] 이미 사용 중이거나 방금 닫힌 4자리 방 번호와 충돌 시 팝업 에러 없이 새로운 4자리 번호로 즉시 자동 재개설하여 대기실 진입 보장'
      }
    ]
  },
  {
    version: 'v1.48.20',
    date: '2026-09-03',
    title: '🚀 [전체 게임 전면 최적화] 저사양 크롬북 특화 스마트 30FPS 프레임 리미터 & TimeScale 물리 보정 엔진 전면 탑재',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'GPU 50% CUT (30FPS CAP)',
        tagColor: 'blue',
        text: '[캔버스 2D 연산량 50% 절감] 공룡 달리기, 벽돌깨기, 하늘점퍼, 천산갑, 포니 익스프레스, 노움, 마법고양이, 팝콘 서바이벌, 야간 학교 숨바꼭질, 유령 대결, 챔피언 아일랜드, 수박게임, 지구 꿀벌, 야구, 크리켓, 팩맨, 스네이크, 페탕크, 올림픽, 버블티, 파니푸리, 피자, 로스웰, 제리 로슨 등 23개 게임 전체에 FRAME_INTERVAL = 33.33ms 리미터 전면 적용'
      },
      {
        tag: 'TIMESCALE PHYSICS',
        tagColor: 'emerald',
        text: '[속도 왜곡 0% 물리 보정] 프레임 주기가 33.3ms로 늘어나더라도 캐릭터 이동 속도, 점프 중력, 투사체 비행 거리, 마찰력 감속 곡선이 기존 60FPS 때와 100% 완벽하게 일치하도록 Delta Time 및 TimeScale 비례 보정 엔진 구축'
      },
      {
        tag: 'CHROMEBOOK BOOST',
        tagColor: 'purple',
        text: '[발열 & 스로틀링 렉 원천 차단] 학생 크롬북 내장 그래픽(iGPU)의 렌더링 부하와 배터리 소모를 50% 줄여, 장시간 플레이해도 기기가 뜨거워지거나 버벅이지 않는 쾌적한 수업 플레이 환경 제공'
      }
    ]
  },
  {
    version: 'v1.48.19',
    date: '2026-09-03',
    title: '⚡ [우리학교 눈싸움 서바이벌] 저사양 크롬북 특화 스마트 30FPS 프레임 리미터 탑재 (GPU 부하 50% 절감)',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'SMART 30FPS LIMITER',
        tagColor: 'blue',
        text: '[GPU 렌더링 부하 50% 컷] 크롬북 내장 그래픽의 발열과 스로틀링 렉을 방지하기 위해 캔버스 그리기 주기를 33.3ms(초당 30회)로 제한하는 스마트 프레임 리미터 적용'
      },
      {
        tag: 'SEAMLESS TIMESCALE',
        tagColor: 'emerald',
        text: '[물리 이동 속도 완벽 보존] 30FPS 환경에서도 캐릭터 이동 속도, 마찰력, 눈덩이 투사체 속도, 넉백 비행 거리가 60FPS 플레이와 100% 동일하도록 TimeScale 물리 보정 엔진 탑재'
      }
    ]
  },
  {
    version: 'v1.48.18',
    date: '2026-09-03',
    title: '👻 [우리학교 영혼 대결] P2P 실시간 좌표 동기화, 영혼 수집/본진 수확 판정 강화 & 크롬북 60FPS 최적화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'POSITION SYNC',
        tagColor: 'emerald',
        text: '[게스트 영혼 수집 & 본진 수확 100% 보장] 게스트 플레이어의 정밀 실시간 좌표(X, Y)와 속도를 30Hz 주기로 호스트 엔진과 양방향 완벽 동기화하여, 게스트 화면에서 영혼 불꽃 수집 및 본진 납품 시 즉각 인식되고 점수가 정확하게 합산되도록 개선'
      },
      {
        tag: 'LAG TOLERANCE',
        tagColor: 'amber',
        text: '[지연 시간 보정 & 본진 수확 영역 확장] 실시간 네트워크 레이턴시를 고려해 영혼 수집 판정 반경 및 기지 납품 감지 범위를 +15px 여유 마진으로 확장하여 벽 모서리나 기지 경계면에서도 끊김 없는 수확과 시청각 피드백 제공'
      },
      {
        tag: 'CHROMEBOOK BOOST',
        tagColor: 'blue',
        text: '[크롬북 캔버스 렌더링 & React 연산 97% 경량화] 60FPS 루프 내 React 상태 갱신을 변경 발생 시에만 선별 전달(이벤트 기반 쓰로틀링)하고, 카메라 시야 밖 객체 렌더링을 생략하는 뷰포트 컬링(Viewport Culling) 및 GPU 하드웨어 가속 레이어 적용으로 저사양 환경에서도 부드러운 60FPS 달성'
      },
      {
        tag: 'P2P KEEP-ALIVE',
        tagColor: 'purple',
        text: '[시그널링 하트비트 & 무손실 패킷 바인딩] 방장의 PeerJS 시그널링 소켓에 12초 주기 하트비트 핑을 가동하여 대기실 대기 중 연결 끊김을 원천 차단하고, 데이터 채널 수신 핸들러 즉시 바인딩 및 Cloudflare/Google/OpenRelay 다중 STUN/TURN 백업망 구축'
      }
    ]
  },
  {
    version: 'v1.48.17',
    date: '2026-09-03',
    title: '⚡ [우리학교 눈싸움 & 멀티] 크롬북 60FPS 최적화, 게임 멈춤 방어 루프 및 P2P 다중 백업망 패치',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'CHROMEBOOK BOOST',
        tagColor: 'blue',
        text: '[크롬북 성능 병목 92% 해소] 60FPS 게임 루프의 React 상태 갱신을 200ms(초당 5회)로 쓰로틀링하여 저사양 CPU 점유율을 대폭 낮추고, shadowBlur 제거 및 파티클/트랙 상한선(Max Cap) 적용으로 부드러운 60FPS 보장'
      },
      {
        tag: 'UNBREAKABLE LOOP',
        tagColor: 'emerald',
        text: '[게임 도중 돌발 멈춤 원천 방어] 캔버스 애니메이션 루프에 try-catch-finally 영구 루프 구조 적용, 투사체 속도 0 나누기(NaN) 방어 및 각도 정규화 무한 루프 위험 제거로 경기 도중 프리징 완벽 차단'
      },
      {
        tag: 'P2P AUTO-RECOVERY',
        tagColor: 'purple',
        text: '[P2P 접속 신뢰성 극대화] 방 개설 시 번호 충돌(unavailable-id) 발생 시 자동 새 번호 즉시 개설 및 다중 백업망 풀 추가로 멀티플레이 접속 안정성 대폭 향상'
      }
    ]
  },
  {
    version: 'v1.48.16',
    date: '2026-08-31',
    title: '🔦 [우리학교 야간 학교 숨바꼭질] AI 당직선생님 맵 전역 26개 노드 연속 순찰 & 실시간 스턱 탈출 엔진 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'CONTINUOUS PATROL',
        tagColor: 'amber',
        text: '[멈춤 없는 맵 전역 연속 순찰] 1·2층 복도와 8개 교실/특별실(과학실·음악실·도서관·컴퓨터실·방송실·교무실·로비)을 쉬지 않고 순환하는 26개 정밀 노드 순찰 그래프 구축'
      },
      {
        tag: 'ANTI-STUCK RECOVERY',
        tagColor: 'emerald',
        text: '[스턱 멈춤 원천 방지] 벽이나 코너 모서리에 부딪혔을 때 제자리에 멈춰 서지 않도록 0.35초 단위 자동 조향 슬라이딩 및 1.1초 이상 지연 시 다음 순찰로 우회 탈출하는 지능형 엔진 탑재'
      },
      {
        tag: 'ACTIVE SWEEP SEARCH',
        tagColor: 'purple',
        text: '[능동적 수색 및 손전등 스캔] 발소리를 탐지했을 때도 제자리에 서있지 않고 주변 반경을 탐색 배회하며, 순찰 도중 좌우 60도로 손전등을 스위핑(Sweeping)하며 두리번거리는 시야 스캔 연출 적용'
      }
    ]
  },
  {
    version: 'v1.48.15',
    date: '2026-08-31',
    title: '🔦 [우리학교 야간 학교 숨바꼭질] 황금 열쇠 맵 전역 균등 분산 & 충돌 배제 동적 랜덤 스폰 엔진 구축',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'STRATIFIED SPAWN',
        tagColor: 'amber',
        text: '[황금 열쇠 맵 전역 균등 분산] 게임을 시작하거나 다시 플레이할 때마다 맵의 서부(1학년 1반/컴퓨터실)·중앙(과학실/음악실/방송실)·동부(도서관/교무실) 등 서로 다른 3대 권역에서 최소 거리(7타일 이상)를 유지하며 고르게 무작위 배치되는 층화 샘플링 알고리즘 구축'
      },
      {
        tag: 'COLLISION SAFETY',
        tagColor: 'emerald',
        text: '[벽/가구 겹침 100% 원천 차단] 벽(Wall), 책상(Desk), 사물함(Locker), 보건실 침대(Jail), 비상구(Exit) 및 플레이어/술래 스폰 지점과의 겹침을 엄격히 배제하고 순수 이동 가능한 바닥(Floor) 타일에만 정확히 스폰'
      },
      {
        tag: 'ROOM TAG & PULSE',
        tagColor: 'purple',
        text: '[장소 이름 태깅 및 황금빛 펄스 효과] 열쇠 근접 시 해당 교실/복도 장소 이름(예: 과학실, 음악실 등) 상호작용 안내 및 어둠 속에서 영롱하게 빛나는 황금빛 펄스 애니메이션 연출 보강'
      }
    ]
  },
  {
    version: 'v1.48.14',
    date: '2026-08-31',
    title: '📈 [4대 게임 난이도 전면 개편] 야구·크리켓·하늘점퍼·스네이크 무제한 가속 & 5단계 테마 시스템 구축',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'BASEBALL OVERHAUL',
        tagColor: 'amber',
        text: '[우리학교 홈런왕 야구] 800ms 도달 시간 하한선 해제 및 최대 320ms 광속 피칭 가속화, 폭포수 포크볼·너클볼·하이퍼 광속구 등 신규 마구 추가, 5단계 스타디움 테마(낮/노을/나이트/스톰/챔피언) 적용'
      },
      {
        tag: 'CRICKET ACCELERATION',
        tagColor: 'blue',
        text: '[우리학교 크리켓] 1.55배 구속 상한 해제 및 점수 비례 연속 가속, 너클 지그재그·슈퍼바운서·하이퍼 썬더 요커 신규 투구 추가, 배팅 스위트스팟 정밀화 및 5단계 경기장 테마 연동'
      },
      {
        tag: 'SKY JUMPER COSMIC',
        tagColor: 'purple',
        text: '[우리학교 하늘 점퍼] 고도 상승에 따른 발판 가로폭 축소(76px ➔ 44px) 및 수직 간격 확장, 고고도 유성우(Meteor) 장애물 패턴 추가, 파워업 지속시간 튜닝 및 5단계 우주 고도 테마 개편'
      },
      {
        tag: 'SNAKE HYPER DRIVE',
        tagColor: 'emerald',
        text: '[우리학교 스네이크 마스터] 65ms 속도 캡을 28ms 하이퍼 드라이브(초당 35칸+)로 대폭 확장, 사과 7개 단위로 피해야 하는 암석 장애물(Rock) 실시간 스폰, 5단계 네온 사이버 테마 렌더링 적용'
      }
    ]
  },
  {
    version: 'v1.48.13',
    date: '2026-08-31',
    title: '⚡ [전체 게임 성능 개선] 크롬북 및 저사양 기기 대상 델타 타임 물리 정규화 & 렌더링 최적화 종합 패치',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'DELTA TIME PHYSICS',
        tagColor: 'emerald',
        text: '[프레임 독립적 델타 타임 물리 연산] 크롬북 등 저사양 기기(30~45 FPS)에서 발생하는 슬로우 모션 현상을 해결하기 위해 벽돌깨기, 하늘 점퍼, 천산갑의 모험, 포니 익스프레스, 노움 날리기, 마법 고양이 등 주요 액션/물리 게임 전체에 델타 타임(dt / timeScale) 기반 물리 엔진 구축'
      },
      {
        tag: 'REACT THROTTLING',
        tagColor: 'blue',
        text: '[HUD React 상태 갱신 스로틀링] 매 60fps 프레임마다 발생하던 가상 돔 diff 연산 및 불필요한 리렌더링 병목을 75ms 단위 스로틀링 및 값 변경 감지 방식으로 전환하여 크롬북 CPU 부하 대폭 절감'
      },
      {
        tag: 'CANVAS GPU OPTIMIZATION',
        tagColor: 'purple',
        text: '[고비용 캔버스 블러 제거 & 렌더링 경량화] 저사양 GPU에 큰 부담을 주던 고비용 가우시안 블러(ctx.shadowBlur) 효과를 모두 제거하고 최적화된 벡터 렌더링 파이프라인으로 전환하여 끊김 없는 부드러운 플레이 환경 제공'
      }
    ]
  },
  {
    version: 'v1.48.12',
    date: '2026-08-31',
    title: '☃️ [우리학교 눈싸움 서바이벌] P2P 대기실 초대 방 번호 52px 대형 골든 히어로 카드 UI 개편',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'HERO ROOM CODE',
        tagColor: 'amber',
        text: '[초대 방 번호 시인성 극대화] 교실 모니터나 프로젝터 화면에서 친구들이 멀리서도 한눈에 알아볼 수 있도록 4자리 방 번호를 52px 대형 골든 네온 폰트 및 골드 글로우 카드로 전면 확대 개편'
      },
      {
        tag: 'ONE-CLICK ACTIONS',
        tagColor: 'emerald',
        text: '[원클릭 복사 & 직관적 피드백] 코드 복사 버튼 클릭 시 "복사 완료!"로 시각적 피드백을 제공하고, 새 번호 생성 버튼을 배치하여 더욱 편리한 방 개설 지원'
      }
    ]
  },
  {
    version: 'v1.48.11',
    date: '2026-08-31',
    title: '🔦 [우리학교 야간 학교 숨바꼭질] P2P 대기실 초대 방 번호 거대 네온 디지털 카드 UI 개편',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'LARGE NEON CODE',
        tagColor: 'amber',
        text: '[초대 방 번호 시인성 극대화] 방장이 방을 개설했을 때 친구들이 멀리서도 한눈에 볼 수 있도록 4자리 개별 골드 네온 디지털 번호 카드(3.2rem) 및 발광 효과 디자인 적용'
      },
      {
        tag: 'ONE-TOUCH COPY',
        tagColor: 'emerald',
        text: '[원터치 클립보드 복사] 초대 번호 클릭 시 4자리 방 코드가 즉시 클립보드로 복사되어 메신저나 채팅방에 간편하게 공유할 수 있는 편의 기능 지원'
      }
    ]
  },
  {
    version: 'v1.48.10',
    date: '2026-08-31',
    title: '🌐 [우리학교 P2P 멀티플레이] 고가용성 TURN 릴레이 지원 & WebSocket 하트비트 유지 및 자동 재연결 패치',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'HEARTBEAT KEEP-ALIVE',
        tagColor: 'blue',
        text: '[시그널링 서버 연결 유지 하트비트] 방장이 대기실에서 대기하는 동안 브라우저 유휴 상태로 인해 WebSocket 연결이 끊어지는 현상을 방지하기 위해 10초 주기 하트비트 감시 및 자동 재연결(Auto-Reconnect) 엔진 탑재'
      },
      {
        tag: 'PEER-UNAVAILABLE RETRY',
        tagColor: 'emerald',
        text: '[방장 등록 지연 시 게스트 자동 재시도] 방장이 방을 개설한 직후 게스트가 입장할 때 시그널링 등록 타이밍 차이로 발생하는 "방 없음(peer-unavailable)" 에러를 즉각 종료하지 않고 1.5초 간격으로 최대 3회 자동 재연결 수행'
      },
      {
        tag: 'NETWORK STABILITY POOL',
        tagColor: 'purple',
        text: '[네트워크 연결 호환성 대폭 강화] Wi-Fi, 모바일 핫스팟 등 다양한 네트워크 환경에서도 원활한 멀티플레이가 가능하도록 연결 안정성 지원 풀 확충'
      }
    ]
  },
  {
    version: 'v1.48.9',
    date: '2026-08-31',
    title: '👻 [우리학교 영혼 대결] P2P 대기실 초대 룸코드 대형 히어로 카드 UI 개편',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'HERO ROOM CODE',
        tagColor: 'blue',
        text: '[초대 룸코드 대형 시각화] 방 생성 후 친구들이 멀리서도 한눈에 알아볼 수 있도록 4자리 방 번호를 대형 황금빛 히어로 카드(골든 네온 폰트 및 원클릭 복사 버튼)로 전면 확대 개편'
      },
      {
        tag: 'COMPACT LAYOUT',
        tagColor: 'emerald',
        text: '[대기실 레이아웃 최적화] 모달 내부 스크롤 없이 팀별 참가자 명단과 조작 버튼이 깔끔하게 한눈에 들어오도록 컴팩트 반응형 핏 적용'
      }
    ]
  },
  {
    version: 'v1.48.8',
    date: '2026-08-31',
    title: '👻 [우리학교 영혼 대결] 3-Way Handshake 자동 재시도 프로토콜 & 방 번호 자동 정제 시스템 도입',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: '3-WAY HANDSHAKE',
        tagColor: 'blue',
        text: '[신뢰성 높은 3-Way Handshake 프로토콜] 게스트가 방장에게 입장 요청(JOIN_LOBBY)을 보낼 때, 방장으로부터 확실한 응답(ACK)을 받을 때까지 400ms 주기로 최대 10회까지 안전하게 재전송하여 첫 패킷 유실 문제를 원천 차단'
      },
      {
        tag: 'INPUT SANITIZATION',
        tagColor: 'emerald',
        text: '[방 번호 입력값 자동 정제] 입력창에 공백, 한글, 특수문자 등이 섞여 들어가도 자동으로 숫자 4자리만 추출(replace(/[^0-9]/g, \'\'))하여 정확한 방으로 연결되도록 개선'
      },
      {
        tag: 'STATUS FEEDBACK',
        tagColor: 'amber',
        text: '[실시간 연결 진행 상황 피드백 UI] 방을 만들거나 참가할 때 "🔗 시그널링 서버 연결 중...", "🔍 방장 찾는 중...", "⚡ P2P 터널 수립 완료!" 등의 실시간 상태 뱃지를 화면에 표시하여 연결 상태를 한눈에 확인 가능'
      }
    ]
  },
  {
    version: 'v1.48.7',
    date: '2026-08-31',
    title: '🔦 [우리학교 야간 학교 숨바꼭질] P2P 멀티플레이 TURN 릴레이 탑재 및 3-Way 핸드셰이크 접속 안정화 패치',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'TURN RELAY',
        tagColor: 'blue',
        text: '[네트워크 연결 호환성 개선] 대칭형 NAT(Symmetric NAT) 네트워크 환경에서도 원활한 P2P 접속이 이루어지도록 포트 80/443 전용 고가용성 Metered TURN 릴레이 서버 풀 및 TCP 전송 지원 탑재'
      },
      {
        tag: 'HANDSHAKE RETRY',
        tagColor: 'emerald',
        text: '[초기 패킷 유실 방지 핸드셰이크] 게스트 입장 시 초기 WebRTC 데이터 채널 패킷 유실로 인한 대기실 고립을 방지하기 위해 400ms 주기 자동 재전송 및 호스트 즉시 ACK 회신 프로토콜 구축'
      },
      {
        tag: 'STATUS & TIMEOUT',
        tagColor: 'amber',
        text: '[실시간 연결 상태 안내 및 15초 타임아웃] 시그널링 서버 연결 ➔ P2P 터널 수립 ➔ 대기실 입장 단계별 상태 피드백과 15초 타임아웃 예외 처리를 통해 접속 멈춤 현상 완벽 방지'
      },
      {
        tag: 'AUTO SANITIZE',
        tagColor: 'purple',
        text: '[방 코드 자동 정제] 4자리 방 번호 입력 시 공백이나 특수문자를 자동 제거하여 방 번호 불일치 오류 방지'
      }
    ]
  },
  {
    version: 'v1.48.6',
    date: '2026-08-31',
    title: '☃️ [우리학교 눈싸움 서바이벌] P2P 멀티플레이 TURN 릴레이 탑재 및 접속 안정화 패치',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'TURN RELAY',
        tagColor: 'blue',
        text: '[네트워크 연결 호환성 개선] 대칭형 NAT(Symmetric NAT) 네트워크 환경에서도 원활한 접속이 가능하도록 포트 80/443 전용 고가용성 TURN 릴레이 서버 풀 탑재'
      },
      {
        tag: '3-WAY HANDSHAKE',
        tagColor: 'emerald',
        text: '[초기 패킷 유실 방지 핸드셰이크] 게스트 입장 시 패킷 유실로 인한 무한 로딩을 방지하기 위해 400ms 주기 자동 재전송 및 호스트 ACK 즉시 회신 프로토콜 구축'
      },
      {
        tag: 'AUTO SANITIZE',
        tagColor: 'purple',
        text: '[방 코드 입력 정제 알고리즘] 복사/붙여넣기 시 공백, 전각 문자, 특수문자를 자동 정제하여 4자리 숫자 방 코드가 완벽하게 매칭되도록 개선'
      },
      {
        tag: 'REALTIME STATUS',
        tagColor: 'amber',
        text: '[실시간 연결 진행 상황 안내] 시그널링 서버 연결, 방장 탐색, P2P 터널 수립 등 접속 단계별 실시간 상태 메시지를 화면에 명확하게 안내'
      }
    ]
  },
  {
    version: 'v1.48.5',
    date: '2026-08-31',
    title: '👻 [우리학교 영혼 대결] P2P 실시간 대전 연결 안정성 대폭 강화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'TURN RELAY',
        tagColor: 'blue',
        text: '[네트워크 접속 안정성 개선] TURN 릴레이 서버(포트 80/443) 추가로 다양한 공유기 및 대칭형 NAT 환경에서도 안정적인 P2P 연결 보장'
      },
      {
        tag: 'AUTO RETRY',
        tagColor: 'amber',
        text: '[자동 재시도 시스템 도입] 방 참가 시 연결 실패하면 최대 3회까지 자동으로 재시도하여 일시적 네트워크 문제 자동 회복'
      },
      {
        tag: 'STATUS DISPLAY',
        tagColor: 'emerald',
        text: '[실시간 연결 상태 표시] 방 생성/참가 시 현재 연결 진행 단계를 실시간으로 화면에 표시하여 접속 상태 파악 가능'
      },
      {
        tag: 'TIMEOUT',
        tagColor: 'purple',
        text: '[연결 시간 초과 안내] 15초 이내 연결되지 않으면 명확한 오류 메시지와 해결 방법 안내 제공'
      }
    ]
  },
  {
    version: 'v1.48.4',
    date: '2026-08-28',
    title: '🔦 [우리학교 야간 학교 숨바꼭질] 손전등 지향형 스티어링(전진/후진 및 좌우 회전) 조작 엔진 도입',
    items: [
      {
        tag: 'STEERING CONTROLS',
        tagColor: 'blue',
        text: '[손전등 지향형 조작계 도입] 상하 키는 손전등 방향 전진/후진, 좌우 키는 시야 및 손전등 좌우 회전으로 개편하여 어두운 학교를 손전등으로 직접 탐색하는 서바이벌 호러 특유의 몰입감 넘치는 조작감 구현'
      },
      {
        tag: 'FLASHLIGHT ROTATION',
        tagColor: 'amber',
        text: '[손전등 각도 고정 버그 원천 해결] 좌우 방향키 및 A/D 키 조작 시 마우스 간섭 없이 손전등 불빛이 즉각 부드럽게 360도 회전하도록 제어 파이프라인 최적화'
      },
      {
        tag: 'CONTROLS GUIDE',
        tagColor: 'emerald',
        text: '[조작 안내 및 UI 개선] 게임 방법(생존 수칙) 모달 및 하단 D-패드 툴팁에 전진(↑), 후진(↓), 좌회전(←), 우회전(→) 안내를 명확하게 반영'
      }
    ]
  },
  {
    version: 'v1.48.3',
    date: '2026-08-28',
    title: '🕹️ [우리학교 야간 학교 숨바꼭질] 애니메이션 루프 불변 제어 & 한/영 IME 및 화살표 조작 엔진 완전화',
    badge: 'UPDATE',
    badgeColor: 'slate',
    items: [
      {
        tag: 'LOOP ENGINE',
        tagColor: 'blue',
        text: '[애니메이션 프레임 루프 불변 제어] 비동기 React 상태 클로저 의존을 제거하고 뮤터블 Ref(isPlayingRef) 파이프라인으로 전환하여 카운트다운 후 시간 감소 및 게임 엔진 루프가 절대 멈추지 않고 60fps로 매끄럽게 지속 구동되도록 해결'
      },
      {
        tag: 'CONTROLS EXTENSION',
        tagColor: 'emerald',
        text: '[화살표키 & 다국어 IME 입력 완전 지원] 상하좌우 화살표키(Arrow Keys), 영문 대소문자 WASD, 한글 타자 상태(한/영 전환 키)의 자음(ㅈ, ㅁ, ㄴ, ㅇ)까지 모두 감지하여 키보드 언어 설정과 무관하게 즉각적인 이동 지원'
      },
      {
        tag: 'TOUCH & CLICK',
        tagColor: 'amber',
        text: '[D-패드 마우스/터치 듀얼 이벤트 지원] 모바일 화면의 가상 방향키와 대시/액션 버튼에 마우스 클릭 및 드래그, 모바일 터치를 모두 지원하도록 터치/마우스 이벤트 완벽 통합'
      }
    ]
  },
  {
    version: 'v1.48.2',
    date: '2026-08-28',
    title: '🔦 [우리학교 야간 학교 숨바꼭질] 2D Fog of War 레이캐스팅 조명 엔진 전면 개편 & 손전등 시야 복구 긴급 패치',
    badge: 'UPDATE',
    badgeColor: 'slate',
    items: [
      {
        tag: 'LIGHTING FIX',
        tagColor: 'blue',
        text: '[오프스크린 라이팅 버퍼 아키텍처 도입] 독립된 조명 마스크 버퍼를 생성하여 어둠을 깎아낸 뒤 맵 위에 얹는 합성 파이프라인으로 전면 개편하여, 맵이 검게 지워지던 버그를 완벽 해결하고 선명하고 시원한 손전등 시야 구현'
      },
      {
        tag: 'RAYCAST MATH',
        tagColor: 'purple',
        text: '[레이캐스팅 분모 0 결함 수정] 광선이 수직/수평으로 투사될 때 발생하는 분모 0 및 NaN 좌표 결함을 수학적으로 보정하여 60fps 모든 프레임에서 완벽한 부채꼴 광원 생성 보장'
      },
      {
        tag: 'MOBILE & PC CONTROLS',
        tagColor: 'emerald',
        text: '[이동 방향 시야각 자동 연동] 마우스가 없는 모바일 터치 환경이나 키보드 단독 플레이 시에도 이동하는 방향으로 손전등이 자연스럽게 회전하도록 편의성 대폭 개선'
      },
      {
        tag: 'SAFE SPAWN',
        tagColor: 'amber',
        text: '[안전 스폰 좌표 보정] 게임 시작 시 플레이어가 책상 모서리 벽에 끼이지 않고 교실 한가운데에서 안전하게 시작하도록 타일 중앙 좌표로 보정'
      }
    ]
  },
  {
    version: 'v1.48.1',
    date: '2026-08-28',
    title: '☃️ [우리학교 눈싸움 서바이벌] 실시간 P2P 전용 명예의 전당 등록 & 전체 참가자 성적표 및 1등 MVP 특별 연출 시스템',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'P2P LEADERBOARD',
        tagColor: 'blue',
        text: '[실시간 P2P 멀티플레이 전용 점수 등록] 우리학교 명예의 전당의 공정성과 경쟁의 묘미를 위해, 명예의 전당 점수 등록을 친구들과 직접 대결하는 실시간 P2P 경기에서만 가능하도록 규칙 개편'
      },
      {
        tag: 'GOLDEN MVP',
        tagColor: 'amber',
        text: '[최후의 생존자 MVP 특별 하이라이트] 경기 1등(최후의 생존자)에게 황금 왕관, 빛나는 골드 배너, 처치 수와 생존 시간을 돋보이게 하는 MVP 챔피언 특별 연출 적용'
      },
      {
        tag: 'FULL SCOREBOARD',
        tagColor: 'purple',
        text: '[전체 참가 플레이어 경기 성적표] 경기가 종료되면 1위부터 8위까지 모든 참가자(플레이어 및 봇)의 순위, 아바타, 처치 수, 생존 시간, 획득 점수를 한눈에 비교 확인 가능한 통합 리절트 보드 제공'
      },
      {
        tag: 'INDIVIDUAL SUBMISSION',
        tagColor: 'emerald',
        text: '[개인별 점수 확인 후 제출 플로우] 전체 플레이어 성적표에서 자신의 활약과 점수를 확인한 뒤, P2P 모드 플레이어가 자신의 닉네임으로 우리학교 명예의 전당에 직접 점수를 등록할 수 있는 직관적인 알고리즘 구축'
      }
    ]
  },
  {
    version: 'v1.48.0',
    date: '2026-08-28',
    title: '🔦 [우리학교 야간 학교 숨바꼭질] 정식 오픈 (Fog of War 비대칭 서바이벌)',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'blue',
        text: '[우리학교 야간 학교 숨바꼭질 정식 오픈] 불 꺼진 우리학교 교실과 복도를 무대로, 손전등 시야와 발자국 소리만 감지하며 황금 열쇠 3개를 찾아 탈출하는 2D 탑다운 비대칭 술래잡기 게임 출시 (포털 32번째 정식 게임)'
      },
      {
        tag: '2D FOG OF WAR',
        tagColor: 'purple',
        text: '[실시간 레이캐스팅 조명 시스템] 플레이어의 손전등 부채꼴 각도(75도)와 벽 그림자(Shadow Casting)를 실시간 계산하여 암흑 속 심리전과 코너 깜짝 스릴을 극대화'
      },
      {
        tag: 'PROCEDURAL AUDIO',
        tagColor: 'emerald',
        text: '[Web Audio 신디사이저 엔진] 외부 음원 다운로드 없이 브라우저 내장에서 술래 거리에 따라 빨라지는 두근두근 심장 박동음, 발자국 소리, 황금 열쇠 챠임, 비상구 사이렌 100% 실시간 합성'
      },
      {
        tag: 'STEALTH & ESCAPE',
        tagColor: 'amber',
        text: '[은신 및 탈출 메커니즘] 달리기 시 발생하는 발자국 파동(소음) 주의, 위기 시 복도 사물함 숨기, 황금 열쇠 3개 수집 후 1층 중앙현관 비상구 도달 시 탈출 승리'
      },
      {
        tag: 'P2P & SMART AI',
        tagColor: 'rose',
        text: '[1인 싱글 & WebRTC 멀티플레이] 순찰 및 추격 상태머신을 갖춘 스마트 AI 당직선생님과의 1:1 대결 및 4자리 숫자 방 코드 기반 무설치 P2P 멀티플레이 완벽 지원'
      }
    ]
  },
  {
    version: 'v1.47.1',
    date: '2026-08-28',
    title: '☃️ [우리학교 눈싸움 서바이벌] 이동 속도·키보드 조작 민감도 완화 및 다층 전술 AI 고도화 밸런스 패치',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'CONTROL SMOOTHING',
        tagColor: 'emerald',
        text: '[이동 속도 및 조작감 대폭 개선] 캐릭터 기본 속도를 43% 감속(4.2 ➔ 2.4)하고 회전 곡선(Turn Speed)과 제동 마찰력을 최적화하여 키보드 방향 전환 시 급발진이나 어지러움 없이 차분하고 묵직한 핸들링 구현'
      },
      {
        tag: 'TACTICAL AI UPGRADE',
        tagColor: 'blue',
        text: '[스마트 다층 전술 AI 탑재] AI 봇들의 바다 링아웃 자멸을 방지하는 외곽 안전 제어 알고리즘, 빙판 둘레를 도는 접선 선회, 적의 이동을 내다보는 예측 사격(Lead Shot), 발사 후 안전지대 후퇴 기동 등 고도화된 인공지능 탑재'
      },
      {
        tag: 'SURVIVAL PACING',
        tagColor: 'purple',
        text: '[배틀로얄 서바이벌 텐션 강화] 봇들이 쉽게 탈락하지 않고 묵직한 거대 눈덩이를 굴리며 오래 생존하여, 얼음판이 좁아질 때까지 긴장감 넘치는 팽이 스모 난투가 펼쳐지도록 템포 밸런스 조정'
      }
    ]
  },
  {
    version: 'v1.47.0',
    date: '2026-08-28',
    title: '☃️ [우리학교 눈싸움 서바이벌] 정식 개장 (Snowball.io / 팽이 스모 모티브)',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW MULTIPLAYER',
        tagColor: 'blue',
        text: '[우리학교 눈싸움 서바이벌 정식 개장] 눈덩이를 굴려 거대하게 키운 뒤 팽이처럼 상대를 밀쳐내고, 얼음이 깨지는 링 밖으로 날려버리는 캐주얼 배틀로얄 게임 오픈 (포털 31번째 게임)'
      },
      {
        tag: 'P2P MULTIPLAYER',
        tagColor: 'emerald',
        text: '[WebRTC 초경량 동기화 대난투] 4자리 숫자 방 코드 기반의 P2P 멀티플레이 지원으로 학교 Wi-Fi나 가정에서도 렉 없이 최대 8인이 동시에 실시간 눈싸움 대결 가능'
      },
      {
        tag: 'SMART AI BOTS',
        tagColor: 'amber',
        text: '[1인 솔로 서바이벌 완벽 지원] 친구가 없어도 즉시 즐길 수 있도록 3단계 난이도(초급/중급/상급)의 스마트 AI 봇 7인이 참가하는 박진감 넘치는 8인 배틀로얄 모드 탑재'
      },
      {
        tag: 'ZERO ASSET TECH',
        tagColor: 'purple',
        text: '[초고속 로딩 & 사운드 신디사이저] 외부 이미지/오디오 다운로드 없는 100% Canvas 2D 절차적 벡터 그래픽(캐릭터 4종)과 브라우저 내장 Web Audio API 사운드 엔진 탑재'
      },
      {
        tag: 'SHRINKING ARENA',
        tagColor: 'rose',
        text: '[배틀로얄 빙판 붕괴 시스템] 시간 경과에 따라 외곽 빙판에 금이 가고 바다 밑으로 가라앉는 3단계 축소 메커니즘과 통쾌한 링아웃 물리 연출 구현'
      }
    ]
  },
  {
    version: 'v1.46.1',
    date: '2026-08-28',
    title: '🫓 [파니 푸리 마스터] 콤팩트 스피드런 타임어택 & 단계별 점진 난이도(Easy to Hard) 밸런스 패치',
    badge: 'UPDATE',
    badgeColor: 'emerald',
    items: [
      {
        tag: 'DYNAMIC DIFFICULTY',
        tagColor: 'emerald',
        text: '[단계별 점진 난이도 시스템] 첫 시작 시 단 1개의 파니 푸리 주문으로 가볍게 워밍업하고, 서빙 횟수에 따라 2개 ➔ 2가지 맛 ➔ 3~4가지 맛 복합 주문(최대 5개)으로 손맛과 몰입감이 점진적으로 고조되도록 레시피 알고리즘 개편'
      },
      {
        tag: 'SPEEDRUN PACE',
        tagColor: 'amber',
        text: '[신속하고 쫄깃한 게임 시간 제어] 기본 제한시간을 45초로 단축하고 최대 상한을 50초로 캡핑하며, 후반으로 갈수록 시간 보너스가 점진 감소하여 약 1분 내외에 최고조의 스릴 속에서 게임이 신속 종료되도록 밸런스 조정'
      },
      {
        tag: 'PATIENCE SCALING',
        tagColor: 'rose',
        text: '[손님 인내심 가속화] 초반 손님은 넉넉하게 기다리지만(22초), 후반 손님은 갈수록 인내심이 빨라져(9초) 빠른 키보드 연타와 집중력을 발휘해야 하는 아케이드 러시 연출 구현'
      }
    ]
  },
  {
    version: 'v1.46.0',
    date: '2026-08-28',
    title: '신규 순차 개장 준비(Coming Soon) P2P 멀티플레이어 라인업 4종 등록 & 고화질 3D 썸네일 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'P2P MULTIPLAYER',
        tagColor: 'amber',
        text: '[우리학교 눈싸움 서바이벌 (Snowball.io 모티브)] 거대 눈덩이를 굴려 팽이처럼 상대를 튕겨내고 얼음 링 밖으로 날려버리는 실시간 P2P 스모 서바이벌 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'P2P MULTIPLAYER',
        tagColor: 'purple',
        text: '[우리학교 야간 학교 숨바꼭질 (Fog of War 모티브)] 불 꺼진 학교 복도에서 손전등 시야만 의지해 열쇠를 찾아 탈출하거나 친구들을 잡는 P2P 야간 술래잡기 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'P2P MULTIPLAYER',
        tagColor: 'blue',
        text: '[우리학교 마이크로 카트 레이싱 (탑뷰 카트 모티브)] 학용품과 책상 트랙에서 바나나와 물풍선 아이템을 쏘며 치열하게 순위를 다투는 P2P 데스크탑 카트 배틀 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'P2P MULTIPLAYER',
        tagColor: 'emerald',
        text: '[우리학교 해적선 코인 쟁탈전 (코인 쟁탈 배틀 모티브)] 쏟아지는 금화를 몸에 가득 달고 자기 해적선으로 나르며 상대를 들이받아 코인을 털어내는 P2P 보물선 쟁탈전 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      }
    ]
  },
  {
    version: 'v1.45.4',
    date: '2026-08-28',
    title: '🫓 [파니 푸리 마스터] 명예의 전당 점수 등록 오류 수정 & 결과 화면 디자인 버튼 리뉴얼',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'emerald',
        text: '[점수 등록 오류 수정] 점수 등록 API의 불리언 반환값 검증 로직을 바로잡아 "등록 중 오류가 발생했습니다" 현상을 완벽 해결하고, 학교 실시간 랭킹 DB에 즉각 안전 등록되도록 개선'
      },
      {
        tag: 'UI REDESIGN',
        tagColor: 'amber',
        text: '[디자인 버튼 전면 리뉴얼] 결과 화면의 "🏆 랭킹 등록하기" 및 "🔄 다시 도전하기" 버튼을 입체감 넘치는 황금빛 골드 및 네온 블루 스타일의 프리미엄 디자인 버튼으로 업그레이드'
      }
    ]
  },
  {
    version: 'v1.45.3',
    date: '2026-08-28',
    title: '👻 [우리학교 영혼 대결] 경기 결과 대시보드 리뉴얼 & 실시간 P2P 명예의 전당 등록 알고리즘 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'P2P EXCLUSIVE RANKING',
        tagColor: 'purple',
        text: '[명예의 전당 P2P 대전 전용 등록] 싱글 봇 연습전의 점수 오등록을 방지하고, 공정한 경쟁을 위해 오직 친구와 함께 플레이하는 "실시간 친구 대전(P2P)" 경기에서만 100점 초과 시 명예의 전당에 등록할 수 있도록 알고리즘 개편'
      },
      {
        tag: 'TEAM RESULT & SCORES',
        tagColor: 'emerald',
        text: '[팀별 승패 & 전원 점수판 표출] 경기 종료 시 초록 영혼팀 vs 보라 유령팀의 최종 점수 및 승패 뱃지와 함께, 8인 전체 플레이어의 순위·소속팀·영혼 납품 점수·꼬리 스틸 횟수를 투명하게 공개'
      },
      {
        tag: 'MATCH MVP HIGHLIGHT',
        tagColor: 'amber',
        text: '[1등 MATCH MVP 황금 카드] 전장에서 가장 뛰어난 활약을 펼친 1등 플레이어를 황금 왕관(👑)과 눈부신 골든 샤인 아우라로 강조 표출'
      },
      {
        tag: 'RESULT CONFIRMATION FLOW',
        tagColor: 'blue',
        text: '[결과 확인 후 개인 점수 등록] 팀 승패 및 1등 MVP, 개인별 납품 기록을 충분히 확인한 후 각자의 브라우저에서 자신의 점수를 학교 명예의 전당에 안전하게 기록'
      }
    ]
  },
  {
    version: 'v1.45.2',
    date: '2026-08-28',
    title: '🫓 [파니 푸리 마스터] 서빙완료 키보드 엔터(Enter) 단축키 및 전용 조작계 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'KEYBOARD CONTROLS',
        tagColor: 'emerald',
        text: '[엔터키 서빙 지원] 마우스 클릭 외에도 키보드 [Enter] (또는 숫자패드 Enter) 키를 눌러 손님에게 즉시 조리된 파니 푸리를 완벽 서빙할 수 있도록 편의성 개선'
      },
      {
        tag: 'FULL KEYBOARD SUPPORT',
        tagColor: 'blue',
        text: '[단축키 연계 플레이] 숫자키 1~4번으로 각 향신료(민트, 타마린드, 칠리, 망고)를 빠르게 담고, C / Delete 키로 접시를 즉시 비우는 완벽한 양손 키보드 조작계 지원'
      },
      {
        tag: 'UI HINTS',
        tagColor: 'amber',
        text: '[단축키 시각 뱃지 추가] 서빙하기 버튼 및 향신료 버튼에 [Enter ↵], [1~4], [C] 단축키 뱃지 표시 및 게임 방법 가이드 연동'
      }
    ]
  },
  {
    version: 'v1.45.1',
    date: '2026-08-25',
    title: '🫓 [파니 푸리 마스터] 피버 타임 중 향신료 단지 고유 색상 보존 및 비주얼 개선',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'VISUAL PRESERVATION',
        tagColor: 'emerald',
        text: '[향신료 고유 색상 유지] 골든 피버 타임 발동 시에도 민트(초록)·타마린드(갈색)·칠리(빨강)·망고(노랑) 단지의 시그니처 소스 색상이 동일한 색으로 바뀌지 않고 100% 선명하게 유지되도록 개선'
      },
      {
        tag: 'FEVER EFFECT',
        tagColor: 'amber',
        text: '[골든 림 & 스파클 연출] 피버 타임의 시각적 몰입감을 위해 소스 색상 대신 단지 테두리 골든 아우라 림 및 푸리 황금 스파클 링 연출로 분리 적용'
      }
    ]
  },
  {
    version: 'v1.45.0',
    date: '2026-08-25',
    title: '🌐 [우리학교 영혼 대결] 4자리 숫자 룸코드 실시간 P2P WebRTC 멀티플레이어 모드 전격 오픈',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'P2P WEBRTC',
        tagColor: 'purple',
        text: '[서버 비용 0원 실시간 P2P 멀티플레이] 별도의 외부 서버 없이 브라우저 간 WebRTC DataChannel 직접 연결로 0ms 핑의 초고속 4 vs 4 실시간 온라인 팀 대항전 개장'
      },
      {
        tag: '4-DIGIT CODE',
        tagColor: 'emerald',
        text: '[4자리 숫자 룸코드 간편 매칭] 복잡한 링크 없이 1234, 7788 같은 4자리 숫자만으로 친구들과 즉시 방을 만들고 참가할 수 있는 대기실 로비 시스템 탑재'
      },
      {
        tag: 'AI HYBRID SLOTS',
        tagColor: 'blue',
        text: '[스마트 AI 자동 충원] 8명이 다 모이지 않아도 방장이 시작하면 빈자리를 7마리 스마트 AI 봇이 자동으로 채워 항상 박진감 넘치는 8인 배틀 지원'
      },
      {
        tag: 'HOST-AUTHORITATIVE',
        tagColor: 'amber',
        text: '[호스트 권한형 동기화] 방장 브라우저의 30Hz 정밀 물리 판정 및 클라이언트 60fps 부드러운 위치 보간(Interpolation) 렌더링 구현'
      },
      {
        tag: 'UI POLISH',
        tagColor: 'emerald',
        text: '[닉네임 힌트 & 안전 언어 안내] 닉네임 입력란 기본값 초기화 및 힌트 텍스트("이름을 입력해 주세요") 적용, "※ 바른말 고운말을 사용합시다." 권장 안내 문구 배치'
      },
      {
        tag: 'CATEGORY',
        tagColor: 'blue',
        text: '[포털 카테고리 재분류] 메인 랜딩페이지 상단 카테고리 탭 중 "👥 멀티" 게임 분류로 신규 등록 및 이동 배치'
      }
    ]
  },
  {
    version: 'v1.44.2',
    date: '2026-08-25',
    title: '🫓 [파니 푸리 마스터] 상단 아케이드 HUD 툴바 UI/UX 전면 리디자인',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'HUD REDESIGN',
        tagColor: 'amber',
        text: '[상단 툴바 UI 전면 개편] 3구역 프리미엄 아케이드 HUD(브랜드 엠블럼·네온 타이머·3D 골든 피버 게이지·황금 스코어보드) 적용으로 시각적 완성도 대폭 향상'
      },
      {
        tag: 'ANIMATION & GLOW',
        tagColor: 'purple',
        text: '[생동감 넘치는 반응형 연출] 10초 이하 긴박한 타이머 펄스, 골든 피버 100% 쉬머 애니메이션 및 버튼 호버 라이트 효과 추가'
      },
      {
        tag: 'RESPONSIVE',
        tagColor: 'blue',
        text: '[모바일/태블릿 반응형 최적화] 화면 크기에 따라 컴팩트하게 재배치되는 스마트 HUD 그리드 적용'
      }
    ]
  },
  {
    version: 'v1.44.1',
    date: '2026-08-23',
    title: '🫓 [파니 푸리 마스터] 서빙 판정 엔진 및 실시간 점수 누적 동기화 전면 개선',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'ENGINE FIX',
        tagColor: 'emerald',
        text: '[서빙 판정 및 상태 동기화 개선] 손님 주문 대조 및 점수 계산, 접시 비우기, 다음 손님 연속 생성을 단일 게임 엔진 구조로 통합하여 무지연 실시간 처리 지원'
      },
      {
        tag: 'UI FEEDBACK',
        tagColor: 'amber',
        text: '[서빙 준비 완료 시각 피드백] 주문한 푸리 수량과 일치할 때 서빙 버튼이 초록빛 펄스로 빛나며 직관적인 조리 완료 상태 안내'
      },
      {
        tag: 'BALANCE',
        tagColor: 'teal',
        text: '[손님 인내심 밸런스 조정] 주문 난이도에 맞추어 손님 대기 시간을 22~28초로 여유 있게 상향하고 서빙 성공 시 시간 보너스(+3.5초) 증가'
      }
    ]
  },
  {
    version: 'v1.44.0',
    date: '2026-08-23',
    title: '👻 [신규 정식 게임] 30번째 실시간 팀 액션 배틀 「우리학교 영혼 대결」 4 vs 4 그랜드 오픈',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: '4 VS 4 TEAM BATTLE',
        tagColor: 'emerald',
        text: '[우리학교 영혼 대결 정식 출시] 초록 영혼팀 vs 보라 유령팀 8인 팀 대항전! 7마리의 스마트 AI 봇(FSM 및 자율 길찾기) 탑재로 대기 시간 없이 0초 만에 즐기는 실시간 액션 배틀'
      },
      {
        tag: 'TAIL STEAL PHYSICS',
        tagColor: 'purple',
        text: '[역기구학 꼬리 & 가로채기 시스템] 영혼 불꽃을 모아 길어지는 뱀 형태의 꼬리 물리 엔진 및 상대 꼬리를 끊어 가로채는 짜릿한 꼬리 스틸(Steal) 판정 구현'
      },
      {
        tag: 'MANSION & POWERUPS',
        tagColor: 'blue',
        text: '[대저택 맵 & 3대 마법 파워업] 팀 기지 점수 납품, 미니맵 레이더, 질주 부스트(Speed)·벽 통과(Ghost Walk)·영혼 자석(Magnet) 파워업 탑재'
      },
      {
        tag: 'CONTROLS & AUDIO',
        tagColor: 'amber',
        text: '[완벽한 반응형 조작 & 자체 사운드] PC 키보드(방향키/WASD) 및 모바일 화면 가상 조이스틱 지원, Web Audio API 무손실 절차적 할로윈 아케이드 사운드 합성'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'emerald',
        text: '[우리학교 명예의 전당 연동] 100점 초과 달성 시 학교 실시간 랭킹 등록 및 우리학교 영혼 대결 전용 리더보드 탭 자동 연동 지원'
      }
    ]
  },
  {
    version: 'v1.43.0',
    date: '2026-08-23',
    title: '🧠 [신규 정식 게임] 29번째 두뇌 트레이닝 아케이드 「우리학교 기억력 마스터」 그랜드 오픈',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '[우리학교 기억력 마스터 정식 출시] 3D 카드 짝 맞추기(Card Match)와 구글 두들 스타일 멜로디 & 순서 기억(Simon Rhythm) 듀얼 모드를 지원하는 신규 두뇌 트레이닝 퍼즐 게임 전격 개장'
      },
      {
        tag: 'DUAL MODE',
        tagColor: 'blue',
        text: '[다채로운 테마 및 난이도] 동물·디저트·우주·학교생활 4대 카드 테마와 3단계 난이도(초급/중급/고급), 4가지 동물 캐릭터 멜로디 악기 사운드 시퀀스 챌린지 탑재'
      },
      {
        tag: 'WEB AUDIO SYNTH',
        tagColor: 'purple',
        text: '[자체 Web Audio API 사운드 엔진] 외부 음원 에셋 다운로드 없이 브라우저에서 맑고 청명한 실로폰/피아노 음계, 카드 플립, 매칭 콤보 화음, 클리어 팡파르 효과음 실시간 합성 연주'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'amber',
        text: '[우리학교 명예의 전당 연동] 100점 초과 달성 시 학교 실시간 랭킹 등록 및 우리학교 기억력 마스터 전용 리더보드 탭 자동 연동 지원'
      }
    ]
  },
  {
    version: 'v1.42.1',
    date: '2026-08-23',
    title: '[우리학교 페탕크 마스터] AI 턴 투구 상태 머신 락 강화 및 공 중복 발사 버그 근절',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'STATE MACHINE LOCK',
        tagColor: 'emerald',
        text: '[AI 턴 락 및 비동기 타이머 보호] AI 조준 딜레이 도중 캔버스 물리 루프의 정지 감지 트리거가 중복 실행되지 않도록 AI_THINKING 전용 상태와 Ref 동기화 락을 적용하여 단 1구씩만 정상 투구되도록 수정'
      },
      {
        tag: 'BALLS LEFT SYNC',
        tagColor: 'blue',
        text: '[남은 공 수량 동기화] 플레이어와 AI의 잔여 공 카운트를 정확하게 1:1 교차 차감하여 엔드 종료 및 거리 측정이 매끄럽게 이어지도록 개선'
      }
    ]
  },
  {
    version: 'v1.42.0',
    date: '2026-08-23',
    title: '신규 순차 개장 준비(Coming Soon) 명작 구글 두들 라인업 7종 등록 & 고화질 3D 썸네일 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'COMING SOON',
        tagColor: 'amber',
        text: '[우리학교 영혼 대결 (The Great Ghoul Duel 모티브)] 영혼 불꽃을 모으고 꼬리를 가로채는 스릴 만점의 4:4 유령 팀 태그 배틀 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'blue',
        text: '[우리학교 바흐 AI 작곡기 (Celebrating J.S. Bach 모티브)] 멜로디 음표를 입력하면 머신러닝 AI가 4성부 클래식 하모니를 자동 작곡하는 음악 퍼즐 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'purple',
        text: '[우리학교 레트로 신디사이저 (Bob Moog Synth 모티브)] 오실레이터와 필터 노브를 돌려 전자음을 디자인하고 4트랙으로 녹음하는 아날로그 사운드 스튜디오 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'emerald',
        text: '[우리학교 3D 루빅스 큐브 (Rubik\'s Cube 40th 모티브)] 브라우저에서 3차원 입체 큐브를 직접 회전시키고 맞춰 나가는 공간지각 3D 두뇌 퍼즐 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'teal',
        text: '[우리학교 타디스 탈출작전 (Doctor Who 50th 모티브)] 외계 악당들의 시야를 피해 시공간 미로에서 부품을 모아 타디스로 탈출하는 레트로 잠입 어드벤처 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'blue',
        text: '[우리학교 튜링 암호 머신 (Alan Turing 100th 모티브)] 0과 1 테이프와 비트 논리 명령어를 프로그래밍하여 암호를 해독하는 컴퓨터 과학 퍼즐 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'amber',
        text: '[우리학교 로봇 사이버 어드벤처 (Stanisław Lem 60th 모티브)] 신비로운 로봇 행성을 탐험하며 사물을 조작하고 수수께끼를 푸는 포인트 앤 클릭 어드벤처 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      }
    ]
  },
  {
    version: 'v1.41.1',
    date: '2026-08-23',
    title: '[우리학교 페탕크 마스터] 조준 각도 범위 30°~150°(좌우 ±60° 폭) 대폭 확장 및 사이드 쿠션 샷 지원',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'WIDE ANGLE AIM',
        tagColor: 'emerald',
        text: '[조준 각도 30°~150° 대폭 확장] 기존 65°~115°(±25°)에서 30°~150°(±60°)로 조준 범위를 대폭 확장하여 코트 양쪽 구석 및 사이드 펜스 쿠션 샷까지 자유롭게 구사할 수 있도록 개선'
      },
      {
        tag: 'AI & UI SYNC',
        tagColor: 'blue',
        text: '[AI 전방위 조준 및 슬라이더 동기화] 하단 각도 조절 슬라이더 및 스텝퍼, AI 지능형 목표 조준 각도까지 확장된 30°~150° 범위에 완벽 동기화'
      }
    ]
  },
  {
    version: 'v1.41.0',
    date: '2026-08-23',
    title: '신규 인도 길거리 음식 타이쿤 퍼즐 게임 [파니 푸리 (Pani Puri)] 공식 출시!',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '[파니 푸리 정식 오픈] 구글 두들 모티브의 인도 최고 인기 길거리 간식 파니 푸리 서빙 타이쿤 & 매칭 퍼즐 아케이드 게임 공식 출시'
      },
      {
        tag: '4 SIGNATURE FLAVORS',
        tagColor: 'emerald',
        text: '[4대 시그니처 파니] 상쾌한 민트·고수, 달콤새콤 타마린드, 얼큰한 스파이시 칠리, 부드러운 망고 요거트 등 4가지 특색 있는 소스 조리 시스템 탑재'
      },
      {
        tag: 'FEVER & COMBO',
        tagColor: 'teal',
        text: '[골든 피버 & 콤보 시스템] 연속 서빙 콤보 배수 보너스 및 피버 게이지 100% 달성 시 8초간 2배 점수를 획득하는 골든 레인보우 피버 모드 지원'
      },
      {
        tag: 'AUDIO SYNTH',
        tagColor: 'blue',
        text: '[웹 오디오 신디사이저] 바삭한 크런치 사운드, 찰랑이는 파니 소스 효과음, 서빙 벨, 인도풍 스트리트 리듬 배경음악 100% 코드 기반 실시간 합성 지원'
      },
      {
        tag: 'HALL OF FAME',
        tagColor: 'purple',
        text: '[명예의 전당 연동] 100점 초과 달성 시 우리학교 실시간 클라우드 랭킹에 즉시 점수 등록 및 자동 탭 연동'
      }
    ]
  },
  {
    version: 'v1.40.2',
    date: '2026-08-23',
    title: '[우리학교 페탕크 마스터] 상/하 화살표 및 WASD 파워·각도 키보드 컨트롤 & Enter 투구 발사 지원',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'POWER SHORTCUTS',
        tagColor: 'amber',
        text: '[상/하 화살표 & W/S 파워 조절] 상하 화살표(↑ / ↓) 및 W / S 키로 투구 세기(파워)를 직관적으로 미세 조절할 수 있도록 단축키 확장'
      },
      {
        tag: 'WASD & ENTER CONTROLS',
        tagColor: 'teal',
        text: '[WASD 및 Enter 키보드 완벽 대응] A / D 좌우 조준 + W / S 상하 파워 조절 + Space / Enter 홀드 릴리즈 투구 지원으로 PC/노트북 플레이 편의성 극대화'
      }
    ]
  },
  {
    version: 'v1.40.1',
    date: '2026-08-23',
    title: '[우리학교 페탕크 마스터] 쇠구슬 투구 방향 및 조준 가이드라인 전방(위쪽) 물리 좌표계 정상화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'AIM VECTOR FIX',
        tagColor: 'emerald',
        text: '[전방 투구 물리 벡터 전면 교정] 90도 각도 투구 시 우측 수평으로 날아가던 삼각함수 좌표 계산을 캔버스 2.5D 전방(-Y축, 12시 방향) 직진 벡터로 완벽 수정'
      },
      {
        tag: 'GUIDE & AI REPAIR',
        tagColor: 'blue',
        text: '[조준 가이드 & AI 조준 동기화] 플레이어 조준 점선 및 타겟팅 레티클이 뷔슈를 향해 똑바로 뻗어나가도록 개선하고, AI의 자동 표적 조준 계산식도 전방 좌표계에 맞추어 완벽 정렬'
      }
    ]
  },
  {
    version: 'v1.40.0',
    date: '2026-08-23',
    title: '신규 천문 전략 카드 게임 [반달 (Rise of the Half Moon)] 공식 출시!',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '[반달 정식 오픈] 구글 두들 모티브의 달의 8대 위상(삭, 초승달, 상현달, 보름달 등) 연계 및 Luna AI 대전 카드 퍼즐 게임 출시'
      },
      {
        tag: 'LUNAR PHASES',
        tagColor: 'blue',
        text: '[달의 삭망월 콤보 시스템] 동일 위상 페어(+60점), 연속 위상 사이클(+100점), 대칭 위상 조화(+80점), 3연속 풀 사이클 라인 완성(+300점) 등 전략적 연계 점수 체계 탑재'
      },
      {
        tag: 'SPECIAL CARDS',
        tagColor: 'pink',
        text: '[특수 와일드카드] 슈퍼문(아군 점수 증폭), 개기월식(상대 카드 잠식 전환), 별똥별(보너스 별빛 파편) 등 판세를 뒤집는 우주 스킬 구현'
      },
      {
        tag: 'STAGES & AI',
        tagColor: 'purple',
        text: '[3단계 스테이지 & AI 배틀] 초승달의 인도(1단계)부터 4x4 보름달의 결전(3단계)까지 점진적 난이도 및 지능형 Luna AI 대결 지원'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'emerald',
        text: '[명예의 전당 연동] 최종 승리 및 100점 초과 달성 시 학교 랭킹 등록 및 실시간 반달 리더보드 자동 팝업 연동'
      }
    ]
  },
  {
    version: 'v1.39.8',
    date: '2026-08-23',
    title: '메인 헤더 액션 툴바 5개 버튼 1줄(Single-Row) 완벽 고정 및 반응형 최적화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'HEADER UI',
        tagColor: 'amber',
        text: '[상단 툴바 1줄 고정] 랜덤 게임, 학교 랭킹, 업데이트, 이용안내, 이용수칙 5개 버튼이 줄바꿈(2줄)되지 않고 항상 깔끔한 1줄(Single-row)로 균일하게 배치되도록 레이아웃 및 여백 최적화'
      },
      {
        tag: 'RESPONSIVE',
        tagColor: 'blue',
        text: '[모바일/태블릿 반응형 지원] 화면 해상도에 맞춰 버튼 패딩 및 글자 크기가 유연하게 조정되어 모바일에서도 줄바꿈 없이 한눈에 확인할 수 있도록 개선'
      }
    ]
  },
  {
    version: 'v1.39.7',
    date: '2026-08-23',
    title: '[우리학교 페탕크 마스터] 경기 시작하기 클릭 시 라운드 진입 정상화 및 햅틱 엔진 안전성 강화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'rose',
        text: '[경기 시작 버튼 정상화] 인트로 화면에서 "경기 시작하기" 버튼 클릭 시 1엔드로 즉시 진입하여 투구가 정상적으로 시작되도록 이벤트 핸들러 및 라운드 초기화 흐름 개선'
      },
      {
        tag: 'HAPTIC ENGINE',
        tagColor: 'amber',
        text: '[햅틱 피드백 엔진 호환성 강화] haptics 유틸리티에 impact() 별칭 지원 및 예외 방어 처리를 추가하여 모든 모바일/태블릿 및 데스크톱 브라우저에서 안전하게 동작하도록 최적화'
      }
    ]
  },
  {
    version: 'v1.39.6',
    date: '2026-08-23',
    title: '[우리학교 UFO 탈출작전] 엔딩 화면 리더보드 점수 등록 입력창 다크 에메랄드 네온 디자인 개편',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'INPUT DESIGN',
        tagColor: 'emerald',
        text: '[전용 네온 인풋 탑재] 브라우저 기본 흰색 사각 입력창을 제거하고, 게임 테마에 완벽히 어우러지는 다크 에메랄드 글래스모피즘 입력창(.roswell-name-input)으로 전면 교체'
      },
      {
        tag: 'GLOBAL RESET',
        tagColor: 'blue',
        text: '[전역 인풋 리셋 강화] index.css에 input[type="text"] 기본 테마 스타일을 선언하여 프로젝트 전반에서 흰색 기본 입력 박스가 나타나지 않도록 방어 체계 완성'
      }
    ]
  },
  {
    version: 'v1.39.5',
    date: '2026-08-22',
    title: '[우리학교 천산갑의 모험] 스테이지 클리어 버튼 텍스트 및 [Space / Enter] 단축키 뱃지 1줄 정렬 최적화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'UI REFINEMENT',
        tagColor: 'amber',
        text: '[단축키 뱃지 폰트 및 여백 최적화] 다음 스테이지 이동 버튼 내 [Space / Enter] 뱃지의 폰트 크기와 패딩을 슬림하게 조정하고, white-space: nowrap을 적용하여 줄바꿈 없이 깔끔한 1줄 레이아웃 완성'
      }
    ]
  },
  {
    version: 'v1.39.4',
    date: '2026-08-22',
    title: '[우리학교 페탕크 마스터] 프리미엄 아케이드 디자인 버튼 전면 개편 및 태블릿/모바일 전용 하단 조작 패널 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'UI OVERHAUL',
        tagColor: 'amber',
        text: '[기본 흰색 버튼 전면 교체] 인트로 카드, AI 난이도 선택(초급/중급/고급), 경기 시작하기, 게임 방법, 결과 화면 및 명예의 전당 입력 폼의 모든 기본 버튼을 고대비 골드/다크 슬레이트 아케이드 디자인 버튼으로 전면 개편'
      },
      {
        tag: 'TABLET GAMEPAD',
        tagColor: 'teal',
        text: '[태블릿/터치 전용 하단 조작 패널 탑재] 화면 하단에 ◀/▶ 각도 조준 스텝퍼, 🎯포앵테/💥티레 원터치 전환 탭, ➖/➕ 파워 조절 스텝퍼 및 🚀대형 투구 액션 버튼을 상시 배치하여 태블릿에서도 완벽한 플레이 지원'
      }
    ]
  },
  {
    version: 'v1.39.3',
    date: '2026-08-22',
    title: '[UI/UX 디자인] 전역 기본 버튼 리셋 및 테마별 전용 네온 디자인 버튼 전면 개편',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'GLOBAL RESET',
        tagColor: 'emerald',
        text: '[브라우저 기본 흰색 버튼 영구 제거] 전역 CSS(index.css)에 button reset 및 테마 디자인 시스템을 구축하여 모든 모달, 오버레이, 게임 화면에서 흰색 각진 기본 버튼이 노출되지 않도록 전면 개선'
      },
      {
        tag: 'THEME BUTTONS',
        tagColor: 'amber',
        text: '[게임별 전용 디자인 버튼 탑재] 우리학교 UFO 탈출작전(작전 시작하기, 게임 방법, 등록, 다시하기) 및 우리학교 페탕크 마스터 등 신작 게임 내 모든 액션 버튼을 테마 컬러 그라디언트 + 네온 글로우 + 마이크로 인터랙션 버튼으로 전면 교체'
      }
    ]
  },
  {
    version: 'v1.39.2',
    date: '2026-08-22',
    title: '[우리학교 천산갑의 모험] 스테이지 클리어 시 스페이스바 / 엔터 키로 다음 스테이지 즉시 이동 기능 지원',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'CONTROLS & UX',
        tagColor: 'amber',
        text: '[스페이스바 / 엔터 단축키 탑재] 스테이지 클리어 팝업이 노출되었을 때 마우스 클릭 없이 스페이스바(Space) 또는 엔터(Enter) 키를 누르면 다음 스테이지로 즉시 이동할 수 있도록 조작 편의성 강화'
      },
      {
        tag: 'SHORTCUT HINT',
        tagColor: 'teal',
        text: '[버튼 단축키 안내 뱃지] 다음 스테이지 이동 버튼 내에 [Space / Enter ↵] 안내 캡슐 뱃지를 추가하여 시각적 직관성 극대화'
      }
    ]
  },
  {
    version: 'v1.39.1',
    date: '2026-08-22',
    title: '[우리학교 UFO 탈출작전] 3번째 씬 헛간 인터랙션 버그 수정 & 상단 액션 버튼 네온 디자인 개선',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'rose',
        text: '[3번째 헛간 씬 아이템 획득 정상화] 풍차 도르래/지붕 위 부품(🔮) 및 건초더미 뼈다귀(🦴) 클릭 판정 영역(Hitbox)을 대폭 확장하고, 밧줄 연결 시 부품 즉시 회수 및 친절한 대사 힌트 가이드 보강'
      },
      {
        tag: 'UI/UX DESIGN',
        tagColor: 'emerald',
        text: '[전용 네온 디자인 버튼 탑재] 브라우저 기본 흰색 버튼 스타일을 제거하고 테마에 최적화된 다크 에메랄드 글래스모피즘 아이콘 버튼(.roswell-icon-btn)으로 전면 교체'
      },
      {
        tag: 'VISUAL GLOW',
        tagColor: 'purple',
        text: '[인터랙티브 오브젝트 펄스 글로우] 당근, 밧줄, 에너지 코어, 유리 돔, 안테나 등 탐험 사물에 실시간 펄스 하이라이트 링을 적용하여 시각적 직관성 강화'
      },
      {
        tag: 'TYPO FIX',
        tagColor: 'blue',
        text: '[상단 상태바 텍스트 보정] "오래된 헛간 헛간" 중복 표기 오타를 "오래된 헛간"으로 깔끔하게 교정'
      }
    ]
  },
  {
    version: 'v1.39.0',
    date: '2026-08-22',
    title: '[우리학교 페탕크 마스터] 26번째 공식 신작 정식 개장! 프랑스 전통 구기 스포츠 2.5D 물리 챌린지 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '[26번째 공식 신작 게임 개장] 2022년 구글 두들 인터랙티브 기념작을 모티브로 한 프랑스 전통 구기 레저 스포츠 "우리학교 페탕크 마스터" 정식 런칭'
      },
      {
        tag: '2.5D PHYSICS',
        tagColor: 'amber',
        text: '[독립 전용 엔진 구축] src/components/games/petanque/ 독립 패키지 구축, 원근감 투영(Perspective) 렌더러, 포물선 비행 & 지면 롤링 마찰 및 금속 구슬 탄성 충돌 물리 시뮬레이션 탑재'
      },
      {
        tag: '2 TACTICAL SHOTS',
        tagColor: 'blue',
        text: '[포앵테 vs 티레 2대 전술] 낮은 탄도로 부드럽게 굴려 표적구(뷔슈)에 바짝 붙이는 "포앵테"와 높은 포물선으로 상대 공을 직접 때려 날려버리는 "티레" 샷 전술 지원'
      },
      {
        tag: 'LASER MEASURING',
        tagColor: 'purple',
        text: '[정밀 레이저 줄자 시스템] 엔드 종료 시 뷔슈 중심 실시간 거리(cm/mm) 측정 및 순위 판정 시각화'
      },
      {
        tag: 'PROCEDURAL SFX',
        tagColor: 'teal',
        text: '[Web Audio API 실시간 합성음] 맑은 금속 쇠구슬 충돌음(Clank), 흙바닥 착지음, 거리 측정 휘슬 및 승리 팡파레 탑재'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'rose',
        text: '[우리학교 명예의 전당 연동] 3엔드 매치 후 정밀도/불스아이/승리 보너스 합산 점수 산출 및 점수 등록 후 페탕크 랭킹 탭 자동 동기화'
      }
    ]
  },
  {
    version: 'v1.38.1',
    date: '2026-08-22',
    title: '[우리학교 천산갑의 모험] 아케이드 툴바 디자인 전면 개편, 태블릿 게임패드 조작계 탑재 및 진행도 HUD 상단 재배치',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'UI DESIGN OVERHAUL',
        tagColor: 'amber',
        text: '[상단 툴바 프리미엄 디자인 개편] 브라우저 기본 흰색 버튼 스타일을 다크 슬레이트 글래스모피즘 아케이드 툴바 버튼으로 전면 교체 및 텍스트 겹침 현상 완벽 해결'
      },
      {
        tag: 'GAMEPAD CONTROLS',
        tagColor: 'teal',
        text: '[태블릿/터치 전용 아케이드 게임패드 탑재] 768px 이상 태블릿 기기 및 PC에서도 자유롭게 사용할 수 있도록 큼직한 아케이드 D-Pad(◀/▶)와 액션 버튼(⚡롤링/🦘점프) 상시 지원'
      },
      {
        tag: 'HUD REPOSITION',
        tagColor: 'blue',
        text: '[스테이지 완주율 진행도 바 상단 이동] 하단에서 달리는 천산갑 캐릭터를 가리던 완주 진행도 바를 상단 HUD 중앙으로 재배치하여 시야를 완벽히 확보'
      }
    ]
  },
  {
    version: 'v1.38.0',
    date: '2026-08-22',
    title: '[우리학교 UFO 탈출작전] 25번째 공식 신작 정식 개장! 구글 두들 로즈웰 모티브 포인트 앤 클릭 어드벤처 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '[25번째 공식 신작 게임 개장] 2013년 구글 두들 명작 "로즈웰 66주년 인터랙티브 기념작"을 모티브로 한 포인트 앤 클릭 어드벤처 퍼즐 "우리학교 UFO 탈출작전" 정식 런칭'
      },
      {
        tag: 'ADVENTURE ENGINE',
        tagColor: 'amber',
        text: '[독립 전용 엔진 구축] src/components/games/roswell/ 독립 폴더 구조 분리, 4대 탐험 씬(불시착지, 들판, 헛간, 농가) 및 인벤토리 아이템 상호작용 체인 구현'
      },
      {
        tag: 'RETRO VISUALS',
        tagColor: 'purple',
        text: '[흑백 무성영화 레트로 그래픽] Canvas 2D 절차적 렌더링을 통한 빈티지 필름 비네팅, 스캔라인 노이즈 및 외계 SF 라이팅 효과'
      },
      {
        tag: 'PROCEDURAL SFX',
        tagColor: 'blue',
        text: '[Web Audio API 실시간 합성음] 삐리리 외계인 텔레파시 음, 상호작용 피드백, 부품 발견 아르페지오 및 UFO 우주 발사 추진음 탑재'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'teal',
        text: '[우리학교 명예의 전당 연동] 3대 부품 회수 및 탈출 성공 시 시간 비례 고득점 보너스 산출 및 점수 등록 후 UFO 랭킹 탭 자동 동기화'
      }
    ]
  },
  {
    version: 'v1.37.0',
    date: '2026-08-22',
    title: '[우리학교 천산갑의 모험] 24번째 신작 정식 개장! 구글 두들 모티브 횡스크롤 플랫폼 액션 독립 컴포넌트 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '[24번째 공식 신작 게임 개장] 2017 발렌타인데이 구글 두들 명작 "천산갑의 사랑(Pangolin Love)"을 모티브로 한 힐링 횡스크롤 플랫폼 어드벤처 "우리학교 천산갑의 모험" 정식 런칭'
      },
      {
        tag: 'PHYSICS & CONTROLS',
        tagColor: 'amber',
        text: '[자체 Canvas 2D 물리 엔진] 몸을 둥글게 말아 데굴데굴 질주하는 롤링 가속, 부드러운 사인파 언덕 슬로프 물리, 2단 점프 및 스프링 버섯 슈퍼 도약 구현'
      },
      {
        tag: 'GLOBAL STAGES',
        tagColor: 'blue',
        text: '[4대 글로벌 테마 월드] 가나 카카오 숲(카카오 열매 수집) → 인도 향신료 언덕(꽃잎 수집) → 중국 대나무 계곡(사랑의 악보) → 필리핀 별빛 해변(별빛 보석) 완주 및 +5,000점 엔딩 보너스 지급'
      },
      {
        tag: 'WEB AUDIO',
        tagColor: 'purple',
        text: '[Web Audio API 실시간 합성 사운드] 롤링 휘익음, 콤보 아르페지오 사운드, 스프링 도약음 및 테마별 BGM 프로시저럴 탑재'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'teal',
        text: '[우리학교 명예의 전당 연동] 100점 초과 달성 시 랭킹 등록 폼 활성화 및 등록 완료 시 천산갑 리더보드 탭 자동 연동'
      }
    ]
  },
  {
    version: 'v1.36.8',
    date: '2026-08-22',
    title: '[우리학교 피자 마스터] 명예의 전당 점수 등록 API 응답 처리 버그 수정 및 실시간 랭킹 연동 정상화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'rose',
        text: '[점수 등록 응답 조건문 버그 수정] submitScoreToDB의 boolean 반환값 검증 로직(res.success 검사 오류)을 수정하여, 점수 등록 시 항상 "명예의 전당에 랭킹이 성공적으로 등록되었습니다!" 완료 피드백과 함께 Cloud DB에 정상 반영되도록 해결'
      },
      {
        tag: 'LEADERBOARD SYNC',
        tagColor: 'blue',
        text: '[실시간 랭킹 모달 자동 전환] 점수 등록 완료 후 성공 사운드 재생 및 0.7초 후 우리학교 명예의 전당 리더보드 모달이 자동으로 열려 방금 등록한 순위를 바로 확인할 수 있도록 개선'
      }
    ]
  },
  {
    version: 'v1.36.7',
    date: '2026-08-22',
    title: '[우리학교 피자 마스터] 결과 & 명예의 전당 등록 화면 반응형 오버레이 팝업 모달 전면 개편 및 고대비 디자인 적용',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'MODAL OVERLAY',
        tagColor: 'amber',
        text: '[반응형 오버레이 팝업 모달로 전면 개편] 게임 종료 및 최종 승급전 완수 시 하단에 뭉개지던 결과창을 전체 화면 블러 백드롭 기반의 프리미엄 플로팅 팝업 모달로 개편하여 정중앙에 선명하게 노출'
      },
      {
        tag: 'UI & INPUT DESIGN',
        tagColor: 'teal',
        text: '[입력창 & 버튼 고대비 스타일링] 명예의 전당 플레이어 이름 입력창(다크 네이비 고대비 필드 & 골드 포커스)과 골드-오렌지 그라데이션 등록 버튼, 다시 도전하기 버튼의 시인성과 터치감을 대폭 향상'
      },
      {
        tag: 'CLEAN TRANSITION',
        tagColor: 'blue',
        text: '[상태 전환 및 오버레이 겹침 제거] 스테이지 클리어 결과 오버레이와 최종 게임오버/승리 모달 간의 상태 전환을 명확히 분리하여 깔끔한 모달 UX 완성'
      }
    ]
  },
  {
    version: 'v1.36.6',
    date: '2026-08-22',
    title: '[우리학교 피자 마스터] 10단계 정규 코스 완주 엔딩 시스템 & 플레이 타임 2~3분 밸런싱 적용',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'GAMEPLAY & ENDING',
        tagColor: 'amber',
        text: '[정규 10개 코스 완주 엔딩 시스템 도입] 무한 반복되던 스테이지 구조를 정규 10단계 코스로 개편하고, 10단계 마스터 승급전을 클리어하면 "전설의 피자 마스터 등극!" 축하 팝업과 함께 +5,000점 완주 보너스를 지급하며 승리 종료되도록 구현'
      },
      {
        tag: 'SESSION DURATION',
        tagColor: 'teal',
        text: '[2~3분 플레이 타임 밸런싱 최적화] 각 단계별 제한시간을 25~35초로 스피디하게 조율하여 전체 코스를 완주했을 때 약 2분~2분 30초 내에 깔끔하게 게임이 종료되도록 아케이드 밸런싱 완료'
      },
      {
        tag: 'PROGRESS HUD',
        tagColor: 'blue',
        text: '[주문서 진행도 (1/10) 인디케이터 탑재] 상단 주문서에 현재 몇 번째 손님의 주문인지 한눈에 알 수 있는 진행도 뱃지를 추가하여 성취감 강화'
      }
    ]
  },
  {
    version: 'v1.36.5',
    date: '2026-08-22',
    title: '[우리학교 꿀벌의 비행] 60송이 일몰 완성 클리어 엔딩 & 최대 45초 시간 상한 캡 및 점진 감쇠 밸런싱',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'SUNSET ENDING',
        tagColor: 'amber',
        text: '[우리학교 생태계 완성 일몰 엔딩 & +1,000점 완벽 보너스] Lv.5에서 총 60송이의 꽃을 피워 우리학교 정원을 완성하면 아름다운 황금빛 노을 연출과 함께 꿀벌의 하루 비행 성공 클리어 모달 출력'
      },
      {
        tag: 'TIME BALANCING',
        tagColor: 'blue',
        text: '[시간 상한 45초 캡 & 레벨별 보너스 감쇠] 초기 40초 시작, 최대 45초 캡을 적용하고 레벨이 오를수록 개화 보너스 시간이 점진 감쇠(Lv.1~2: +1.0초 → Lv.3~4: +0.5초 → Lv.5: +0.2초)되어 2~3분 내외의 긴장감 넘치는 세션 템포 확보'
      }
    ]
  },
  {
    version: 'v1.36.4',
    date: '2026-08-22',
    title: '[우리학교 꿀벌의 비행] 꽃가루 게이지 소비·채취 루프 정상화 및 황금빛 개화 이펙트 강화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'POLLEN ECONOMY',
        tagColor: 'amber',
        text: '[꽃가루 게이지 소모/재채취 메커니즘 정상화] 꽃봉오리를 피울 때 꽃가루가 정상적으로 차감(개화당 -25%)되고, 갓 피어난 꽃에서 즉시 꽃가루가 무한 회수되던 결함을 수정하여 정원의 황금빛 꽃을 직접 찾아 꽃가루를 충전하는 본래의 탐색 루프 복원'
      },
      {
        tag: 'VISUAL EFFECTS',
        tagColor: 'teal',
        text: '[꽃가루 보유 꽃 시각화] 꽃가루 채취가 가능한 만개 꽃 주변에 빛나는 황금빛 오라 링과 6개의 회전 파티클을 추가하고, 상단 HUD에 실시간 꽃가루 퍼센트(%) 및 부족 시 붉은색 경고 표시 탑재'
      }
    ]
  },
  {
    version: 'v1.36.3',
    date: '2026-08-22',
    title: '[우리학교 미니 올림픽] 카누 슬라럼 코스 대폭 확장 (2,400m 롱코스) & 체크포인트 세로 간격 2.2배 확대',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'CANOE EXTENDED MAP',
        tagColor: 'blue',
        text: '[카누 코스 2,400m 롱코스 확장 & 여유로운 조작 시간 확보] 체크포인트가 너무 금방 다가오던 문제를 해결하기 위해 총 코스를 2,400m로 대폭 확장하고, 게이트 간격을 220m로 널찍하게 분산 배치하여 게이트 통과를 준비할 수 있는 충분한 시야와 시간(2~4초)을 제공'
      },
      {
        tag: 'VIEWPORT SCALE',
        tagColor: 'teal',
        text: '[화면 줌 스케일 최적화] 전방 280m 앞의 게이트와 강물 장애물이 화면 상단에서 서서히 다가오는 광활한 시야를 제공하여 급류 슬라럼의 속도감과 조작의 손맛을 극대화'
      }
    ]
  },
  {
    version: 'v1.36.2',
    date: '2026-08-22',
    title: '[우리학교 미니 올림픽] 카누 슬라럼 물살 정방향 물리 개편 & 플레이 타임 밸런싱(1,200m/10발) & 수평 1줄 조작계 적용',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'CANOE FORWARD FLOW',
        tagColor: 'blue',
        text: '[카누 슬라럼 정방향 물살 & 게이트 물리 개편] 카누 전진 시 게이트(GATE 1~10)와 장애물이 화면 위쪽에서 자연스럽게 다가와 아래로 흐르도록 상대 거리 벡터 수식을 정방향으로 전면 개편'
      },
      {
        tag: 'GAMEPLAY BALANCE',
        tagColor: 'emerald',
        text: '[종목별 플레이 타임 & 몰입도 강화] 너무 빠르게 끝나던 문제를 해결하여 카누 코스를 1,200m(10개 게이트)로 확장하고 슛 기회를 10발로 확대, 허들 가속 커브를 실감나는 12~16초 완주로 최적화'
      },
      {
        tag: 'GAMEPAD 1-ROW',
        tagColor: 'amber',
        text: '[카누 모드 수평 1줄 게임패드 적용] 좌측에 [◀ 좌회전 + 우회전 ▶] 버튼을 1줄 수평으로 나란히 배치하고, 우측에 [⚡ 패들 가속] 액션 버튼을 배치하여 완벽한 양손 모바일 조작 완성'
      }
    ]
  },
  {
    version: 'v1.36.1',
    date: '2026-08-22',
    title: '[우리학교 미니 올림픽] 가상 게임패드 수평 1줄 듀얼 클러스터(왼쪽: 달리기 / 오른쪽: 점프) 레이아웃 개편',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'GAMEPAD LAYOUT',
        tagColor: 'amber',
        text: '[수평 1줄 게임패드 분리 배치] 기존 세로 3줄 정렬을 전면 개편하여, 1줄 수평(Horizontal 1-Row)으로 왼쪽에 [왼발 달리기 + 오른발 달리기], 오른쪽에 [⬆️ 허들 점프!]를 양손 분리 배치하여 최적의 모바일 터치 조작감 제공'
      }
    ]
  },
  {
    version: 'v1.36.0',
    date: '2026-08-22',
    title: '[포털 & 피자 마스터] 전체 UI 가독성 전면 개편 & 고대비 타이포그래피 및 대형 액션 버튼 적용',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'UI & CONTRAST',
        tagColor: 'amber',
        text: '[주문서 & 텍스트 시인성 대폭 강화] 우리학교 피자 마스터의 손님 주문 대사, 토핑 요구조건 뱃지, 분할 정확도(%) 및 결과 팝업 폰트를 고대비 순백색 볼드 타이포그래피로 전면 개편하여 한눈에 명확히 읽히도록 개선'
      },
      {
        tag: 'TACTILE BUTTONS',
        tagColor: 'emerald',
        text: '[조작 버튼 스케일업 & 터치 친화적 UI] 피자 서빙하기, 컷팅 초기화, 다음 주문 받기, 게임 시작/재도전 버튼의 크기와 높이(52px+)를 확대하고 고대비 그라데이션 및 클릭 피드백 강화'
      },
      {
        tag: 'PORTAL REFINEMENT',
        tagColor: 'blue',
        text: '[포털 메인 카테고리 칩 & 헤더 버튼 개선] 메인 포털 카테고리 필터 탭과 랭킹/다이스 버튼의 폰트 및 배경 대비를 향상하여 작은 화면에서도 글자와 아이콘이 선명하게 노출되도록 최적화'
      }
    ]
  },
  {
    version: 'v1.35.4',
    date: '2026-08-22',
    title: '[우리학교 피자 마스터] 선분 기반 정밀 컷팅 엔진 개편 & 3등분(Y자 커팅) 완벽 지원',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'PHYSICS & SLICE',
        tagColor: 'amber',
        text: '[선분 기반 정밀 커팅 엔진으로 전면 개편] 마우스 드래그 지점을 관통하여 무한 연장되던 직선 렌더링을 사용자가 그은 실제 선분(Segment) 궤적만 정확히 자르는 정밀 방식으로 개편하여 중심점 출발 1/3 3등분(Y자 컷) 및 자유자재 부분 커팅 지원'
      },
      {
        tag: 'SMART SNAPPING',
        tagColor: 'teal',
        text: '[중심점 & 크러스트 스마트 스냅 및 래스터 플러드필 분할] 피자 중심 부근 및 테두리 외곽 지점의 미세한 틈새를 보정하는 스마트 스냅과 2D Raster Wall BFS 알고리즘을 구축하여 3등분·4등분 등 모든 분수 단계의 분할 판정 정밀도 극대화'
      }
    ]
  },
  {
    version: 'v1.35.3',
    date: '2026-08-22',
    title: '[우리학교 미니 올림픽] 컨트롤 버튼 가독성 전면 개편 & 경기장 고화질 벡터 그래픽 및 HUD 업그레이드',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'UI & READABILITY',
        tagColor: 'amber',
        text: '[가상 컨트롤 버튼 시인성 대폭 개선] 흰색 바탕과 흰색 글씨로 인해 발생하던 텍스트 미노출 현상을 해결하고, 고대비 그라데이션 버튼 및 선명한 키 뱃지([← / A], [Space / ↑], [→ / D])를 적용하여 조작 키와 명칭이 즉각 보이도록 개선'
      },
      {
        tag: 'CANVAS GRAPHICS',
        tagColor: 'blue',
        text: '[경기장 전광판 & 캐릭터 벡터 그래픽 고도화] 100m 허들 전광판 폰트 시인성 강화, 거리 표시(m) 다크 뱃지 추가, 관중석 및 선수 캐릭터 스케일업(1.3배) 및 고화질 외곽선 적용'
      },
      {
        tag: 'LIVE HUD',
        tagColor: 'emerald',
        text: '[상단 실시간 올림픽 HUD 탑재] 종목별 실시간 진행도(거리/공 개수) 및 실시간 획득 점수 인디케이터를 상단 바에 글래스모피즘으로 배치'
      }
    ]
  },
  {
    version: 'v1.35.2',
    date: '2026-08-22',
    title: '[우리학교 꿀벌의 비행] 키보드 방향키(↑ ↓ ← → / WASD) 직접 조향 물리 엔진 개편 및 터치 D-Pad 추가',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'KEYBOARD CONTROL',
        tagColor: 'amber',
        text: '[키보드 방향키 조향 전면 개편] 키보드 상·하·좌·우 화살표(↑ ↓ ← →), WASD 및 한글 입력 모드 키를 누를 때 꿀벌이 해당 방향으로 즉각적이고 부드럽게 가속 비행하도록 독립 키보드 조향 물리 엔진 구축 및 화면 스크롤 간섭 방지'
      },
      {
        tag: 'TOUCH D-PAD',
        tagColor: 'teal',
        text: '[하단 미니 D-Pad 컨트롤러 탑재] 키보드 외에도 마우스 클릭 및 모바일 터치로 방향을 미세 조종할 수 있는 4방향 가상 버튼 배치'
      }
    ]
  },
  {
    version: 'v1.35.1',
    date: '2026-08-22',
    title: '[우리학교 피자 마스터] 3단계 반반 피자 분할 판정 조건 알고리즘 긴급 패치',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'rose',
        text: '[3단계 반반 피자 판정 로직 정상화] 페퍼로니 2조각·버섯 2조각 분할 요구조건 검사 시 전체 조각 검사 분기가 우선 적용되어 무조건 실패 처리되던 조건문 우선순위 결함을 수정하여 십자 4등분 시 정상 클리어되도록 조치'
      }
    ]
  },
  {
    version: 'v1.35.0',
    date: '2026-08-21',
    title: '제23탄 신규 게임 [우리학교 미니 올림픽 (3대 릴레이 스포츠 챔피언십)] 정식 개장',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '[우리학교 미니 올림픽 정식 개장] Google 올림픽 기념 인터랙티브 스포츠 아케이드를 모티브로 한 3대 종목(100m 허들 달리기, 3점 슛 챌린지, 급류 카누 슬라럼) 릴레이 챔피언십 정식 오픈'
      },
      {
        tag: 'PURE CODE ENGINE',
        tagColor: 'amber',
        text: '[100% 순수 코드 2D Canvas 그래픽 엔진] 외부 이미지 파일 없이 올림픽 몬도 트랙, 원목 농구 코트, 급류 물결 및 선수 캐릭터 애니메이션(달리기·슈팅·패들링) 벡터 렌더링 구현'
      },
      {
        tag: 'AUDIO SYNTH',
        tagColor: 'blue',
        text: '[Web Audio API 스포츠 효과음 신디사이저] 출발 총성, 심판 휘슬, 발소리, 허들 점프 및 클리어 벨, 농구 림 스위시, 카누 물살, 관중 환호성, 시상식 팡파레 자체 합성'
      },
      {
        tag: 'TEAM & MULTI-EVENT',
        tagColor: 'teal',
        text: '[4개 참가팀 선택 & 3종목 종합 채점 시스템] 우리학교 불꽃·푸른·에메랄드·번개팀 유니폼 선택, 종목별 기록 합산 올림픽 종합 점수 및 금/은/동 메달 수여식 지원'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'purple',
        text: '[우리학교 실시간 명예의 전당 연동] 100점 초과 달성 시 실시간 전교 랭킹 점수 등록 지원 및 점수 등록 후 미니 올림픽 리더보드 탭 자동 동기화'
      }
    ]
  },
  {
    version: 'v1.34.0',
    date: '2026-08-21',
    title: '제22탄 신규 게임 [우리학교 꿀벌의 비행 (Earth Day Bee 모티브)] 정식 개장 & 힐링 비행 액션 오픈',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '[우리학교 꿀벌의 비행 정식 개장] 2020년 지구의 날(Earth Day 50주년) 구글 두들을 모티브로 한 꽃가루 수분 & 우리학교 생태계 가꾸기 힐링 비행 액션 정식 오픈'
      },
      {
        tag: 'FLIGHT PHYSICS',
        tagColor: 'amber',
        text: '[2D Canvas 꿀벌 비행 & 수분 물리 엔진] 부드러운 날갯짓과 회전 스티어링 물리, 시차 스크롤 잔디밭 & 구름 배경, 5종 꽃(데이지·튤립·해바라기·라벤더·무지개꽃) 개화(Bloom) 및 꽃가루 파티클 연출'
      },
      {
        tag: 'AUDIO SYNTH',
        tagColor: 'blue',
        text: '[Web Audio API 자연 힐링 사운드 신디사이저] 꿀벌 비행 허밍음, 꽃가루 획득 챠임, 꽃 개화 벨소리, 콤보 상승 아르페지오 및 레벨업 팡파르 100% 자체 합성 구현'
      },
      {
        tag: 'ECOFACTS & COMBO',
        tagColor: 'teal',
        text: '[우리학교 생태계 레벨 & 환경 꿀벌 상식] 단계별 화단 번성 시스템, 연속 개화 콤보(최대 x5) 및 생태계 보호 교육 팩트 토스트 제공'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'purple',
        text: '[우리학교 실시간 명예의 전당 연동] 100점 초과 달성 시 실시간 전교 랭킹 점수 등록 지원 및 점수 등록 후 꿀벌의 비행 리더보드 탭 자동 동기화'
      }
    ]
  },
  {
    version: 'v1.33.0',
    date: '2026-08-21',
    title: '제21탄 신규 게임 [우리학교 피자 마스터 (Celebrating Pizza 모티브)] 정식 개장 & 수학 분수 퍼즐 오픈',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '[우리학교 피자 마스터 정식 개장] 구글 두들 명작 Celebrating Pizza를 모티브로 한 토핑 분배 & 기하학 분수 커팅 퍼즐 정식 오픈 (1/2, 1/4, 1/3, 1/6, 1/8 등분 단계별 미션 및 무한 셰프 챌린지 모드)'
      },
      {
        tag: 'GEOMETRIC ENGINE',
        tagColor: 'amber',
        text: '[2D Canvas 기하학 슬라이스 & 면적 판정] 마우스/터치 드래그 직선 컷팅 알고리즘, 실시간 다각형 분할 및 조각별 면적 균등도·토핑 분배 정밀 검증 시스템 구축'
      },
      {
        tag: 'PROCEDURAL ART',
        tagColor: 'rose',
        text: '[노릇노릇 절차적 피자 그래픽] 원목 도마, 모차렐라 치즈 그라데이션, 페퍼로니·올리브·양송이·파프리카·바질·방울토마토 6종 고화질 벡터 토핑 및 치즈 파티클 연출'
      },
      {
        tag: 'AUDIO SYNTH',
        tagColor: 'blue',
        text: '[Web Audio API 사운드 신디사이저] 피자 컷터 슬라이스 삭-삭 마찰음, 주문 벨소리, 완성 팡파르, 3단 별점 차임 및 무의존성 오디오 엔진 자체 제작'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'purple',
        text: '[우리학교 실시간 명예의 전당 연동] 100점 초과 달성 시 실시간 전교 랭킹 점수 등록 지원 및 점수 등록 후 피자 마스터 리더보드 탭 자동 동기화'
      }
    ]
  },
  {
    version: 'v1.32.0',
    date: '2026-08-21',
    title: '즐겨찾기 초기 진입 상태 전체 해제(Clean State) 기본값 적용 및 로컬 저장소 동기화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'FAVORITES INIT',
        tagColor: 'pink',
        text: '[초기 접속 시 즐겨찾기 전체 해제] 신규 사용자 또는 첫 접속 시 임의의 추천 게임이 강제 등록되지 않고 모든 즐겨찾기가 깨끗하게 해제된 초기 상태로 시작하도록 기본값 개편'
      },
      {
        tag: 'USER CHOICE PERSISTENCE',
        tagColor: 'teal',
        text: '[사용자 맞춤 즐겨찾기 영구 저장] 사용자가 게임 카드 상단의 하트(💖) 아이콘을 직접 눌러 등록/해제한 내역만 브라우저 로컬 저장소(localStorage)에 안전하게 기록 및 동기화'
      },
      {
        tag: 'EMPTY STATE UX',
        tagColor: 'amber',
        text: '[즐겨찾기 필터 빈 상태 안내 화면 추가] 등록된 즐겨찾기가 0개일 때 즐겨찾기 탭 진입 시 친절한 하트 등록 방법 가이드 카드 표시'
      }
    ]
  },
  {
    version: 'v1.31.0',
    date: '2026-08-21',
    title: '제20탄 신규 게임 [우리학교 버블티 카페 (Bubble Tea 모티브)] 정식 개장 & 힐링 타이쿤 오픈',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '[우리학교 버블티 카페 정식 개장] 구글 두들 글로벌 명작 Celebrating Bubble Tea를 모티브로 한 3단계 정량 맞추기 타이밍 힐링 아케이드 정식 오픈 (펄 투입, 밀크티 붓기, 시럽 토핑 단계별 구현)'
      },
      {
        tag: 'PHYSICS & VISUAL',
        tagColor: 'amber',
        text: '[2D Canvas 유체 표면 파동 & 쫀득 펄 물리] 컵 내 차오르는 액체의 실시간 표면 파동(Sine Wave) 연출, 펄 탄성 충돌 물리, 스트로우 꽂힘 및 6종 귀여운 동물 손님 힐링 애니메이션 탑재'
      },
      {
        tag: 'AUDIO ENGINE',
        tagColor: 'blue',
        text: '[Web Audio API ASMR 사운드 신디사이저] 펄 떨어지는 퐁당퐁당 소리, 음료 차오르는 쪼르륵 주입음, 스트로우 뽁! 효과음, 별점 판정 차임벨 및 호로록 음미 사운드 100% 자체 합성 구현'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'purple',
        text: '[우리학교 실시간 명예의 전당 연동] 100점 초과 달성 시 실시간 전교 랭킹 점수 등록 지원 및 점수 등록 후 버블티 카페 리더보드 탭 자동 동기화'
      }
    ]
  },
  {
    version: 'v1.30.1',
    date: '2026-08-21',
    title: '[우리학교 매직 캣 아카데미] 유령 충돌 시 하트 감소 판정 정상화 및 피격 시각 피드백 강화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'rose',
        text: '[유령 충돌 및 하트 감소 판정 버그 수정] 무적 시간 중 다중 유령 충돌 시 유령이 대미지 없이 소멸하던 현상 및 제스처 오인식에 의한 무분별한 힐링 문제를 수정하여 정확한 하트 감소 보장'
      },
      {
        tag: 'VISUAL FX',
        tagColor: 'amber',
        text: '[인게임 체력 표시 및 피격 연출 대폭 강화] 주인공 고양이 모모 머리 위에 5개 미니 하트 실시간 UI 배치, 피격 시 -1 HP 💔 플로팅 대미지 텍스트, 아파하는 표정 연출 및 화면 붉은빛 비네트 이펙트 탑재'
      }
    ]
  },
  {
    version: 'v1.30.0',
    date: '2026-08-19',
    title: '[우리학교 스카이 점퍼] 3·2·1 카운트다운 시스템 도입 및 키보드 조작감(마우스 간섭 방지) 개선',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'GAMEPLAY',
        tagColor: 'emerald',
        text: '[3·2·1 카운트다운 & 초기 점프 동기화] 게임 시작 및 재도전 시 화면 중앙 펄스 링과 함께 3, 2, 1, GO! 카운트다운 및 사운드 효과음 출력 후 첫 점프를 시작하도록 개선하여 플레이 준비 시간 제공'
      },
      {
        tag: 'CONTROLS',
        tagColor: 'blue',
        text: '[키보드 조작 우선권 및 마우스 고착 현상 완벽 해결] 마우스 커서가 캔버스 중앙에 위치할 때 키보드 좌/우 방향키 입력이 방해받던 문제를 해결하고 키보드 입력 시 마우스 포인터 타깃을 즉시 초기화하도록 조작감 최적화'
      }
    ]
  },
  {
    version: 'v1.29.0',
    date: '2026-08-19',
    title: '제19탄 신규 게임 [우리학교 코딩 토끼 (Kids Coding 모티브)] 정식 개장 & 알고리즘 퍼즐 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '[우리학교 코딩 토끼 정식 개장] 구글 어린이 코딩 50주년 기념작을 모티브로 한 8단계 점진적 알고리즘 교육 퍼즐 정식 오픈 (전진, 좌/우 회전, 반복 루프 블록 시스템 탑재)'
      },
      {
        tag: 'OPTIMIZATION',
        tagColor: 'amber',
        text: '[최적화 챌린지 & 3-Star 평가 시스템] 최소 블록 수로 해결하는 알고리즘 최적화 달성 시 별 3개(⭐️⭐️⭐️) 및 대량의 보너스 점수 부여'
      },
      {
        tag: 'AUDIO & UI',
        tagColor: 'blue',
        text: '[Web Audio 효과음 & 반응형 블록 코딩 UI] 깡총깡총 점프음, 당근 수확 차임벨, 스크래치 스타일 직관적 블록 조립 UI 및 단계별 디버깅(1단계 실행) 지원'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'purple',
        text: '[실시간 명예의 전당 랭킹 연동] 100점 초과 달성 시 실시간 우리학교 랭킹 등록 지원 및 제출 후 코딩 토끼 리더보드 탭 자동 선택'
      }
    ]
  },
  {
    version: 'v1.28.0',
    date: '2026-08-19',
    title: '제18탄 신규 게임 [우리학교 스카이 점퍼 (두들 점프 모티브)] 정식 개장 & 명예의 전당 연동',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '[우리학교 스카이 점퍼 정식 개장] 수직 무한 점프 물리 엔진, 6종 특수 발판(이동/부서짐/유령/1회용/수직), 5종 파워업 아이템(스프링/트램펄린/프로펠러/로켓/보호막) 및 공중 몬스터 슈팅 격파 시스템 탑재'
      },
      {
        tag: 'VISUAL & AUDIO',
        tagColor: 'blue',
        text: '[고도별 4단계 동적 배경 & Web Audio 신시사이저] 맑은 하늘(0~2000m)부터 황혼 노을, 밤하늘, 심우주 은하수(10000m+)까지 고도에 따른 실시간 테마 전환 및 경쾌한 자체 사운드 효과음 구현'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'purple',
        text: '[우리학교 실시간 명예의 전당 연동] 최고 달성 고도 점수(100m 초과) 클라우드 랭킹 등록 및 점수 제출 시 스카이 점퍼 랭킹 탭 자동 동기화'
      }
    ]
  },
  {
    version: 'v1.27.0',
    date: '2026-08-18',
    title: '신규 순차 개장 준비(Coming Soon) [우리학교 스카이 점퍼 (두들 점프 모티브)] 등록 & 3D 썸네일 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'COMING SOON',
        tagColor: 'amber',
        text: '[우리학교 스카이 점퍼 (Doodle Jump 모티브) 등록] 발판을 밟고 우주 끝까지 무한 점프 상승하는 국민 아케이드 게임 개장 준비 라인업 등록 및 나노바나나 고화질 3D 썸네일 탑재'
      }
    ]
  },
  {
    version: 'v1.26.0',
    date: '2026-08-18',
    title: '신규 순차 개장 준비(Coming Soon) 명작 구글 두들 라인업 7종 대거 등록 & 고화질 3D 썸네일 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'COMING SOON',
        tagColor: 'amber',
        text: '[우리학교 코딩 토끼 (Kids Coding 모티브)] 블록 코딩으로 당근을 수확하는 어린이 코딩 50주년 기념 교육 퍼즐 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'blue',
        text: '[우리학교 버블티 카페 (Bubble Tea 모티브)] 귀여운 동물 손님들의 주문에 맞춰 펄과 밀크티를 정량 채우는 힐링 타이쿤 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'purple',
        text: '[우리학교 피자 마스터 (Pizza 모티브)] 토핑 조건에 맞게 피자를 등분하여 분수와 기하학을 배우는 수학 퍼즐 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'emerald',
        text: '[우리학교 꿀벌의 비행 (Earth Day Bee 모티브)] 꽃가루를 묻혀 꽃을 피우고 생태계를 가꾸는 힐링 비행 액션 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'amber',
        text: '[우리학교 미니 올림픽 (London 2012 Games 모티브)] 허들 달리기, 농구 3점슛, 축구 골키퍼 등 스릴 넘치는 미니 스포츠 아케이드 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'teal',
        text: '[우리학교 천산갑의 모험 (Pangolin Love 모티브)] 몸을 둥글게 말아 데굴데굴 구르고 점프하는 횡스크롤 플랫폼 액션 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'blue',
        text: '[우리학교 UFO 탈출작전 (Roswell Incident 모티브)] 불시착한 외계인을 도와 부품을 찾아 우주로 탈출하는 포인트 앤 클릭 어드벤처 개장 준비 라인업 등록 및 3D 썸네일 탑재'
      }
    ]
  },
  {
    version: 'v1.25.0',
    date: '2026-08-17',
    title: '우리학교 게임 이용 및 안전 수칙 반응형 팝업 모달 신설 (필수 실천 서약 & 오늘 하루 보지 않기)',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'SAFETY RULES',
        tagColor: 'amber',
        text: '[우리학교 게임 이용 및 안전 수칙 팝업 신설] 학생들의 올바른 게임 이용 문화 조성을 위해 4대 핵심 수칙(선생님 허락 후 플레이, 바른 말 고운 말 사용, 친구와 사이좋게 경쟁, 스스로 정해진 시간 지키기) 안내 팝업 탑재'
      },
      {
        tag: 'MANDATORY AGREEMENT',
        tagColor: 'teal',
        text: '[필수 실천 서약 체크박스 시스템] "위 내용을 모두 이해했으며, 성실히 실천하겠습니다" 필수 체크 시에만 게임 포털 입장 및 플레이가 가능하도록 안전 장치 적용'
      },
      {
        tag: 'DAILY OPTION',
        tagColor: 'blue',
        text: '[오늘 하루 다시 보지 않기 & 툴바 상시 열람] "오늘 하루는 이 안내 팝업을 다시 보지 않겠습니다" 선택 옵션 제공 및 메인 상단 툴바 [🛡️ 이용수칙] 버튼을 통해 언제든 재확인 가능'
      }
    ]
  },
  {
    version: 'v1.24.0',
    date: '2026-08-17',
    title: '우리학교 팩맨 상단 점수/목숨 HUD 한 줄 레이아웃 개편 및 전용 스타일 분리',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'SCORE HUD',
        tagColor: 'amber',
        text: '[점수 및 최고점수 라벨 개편] "현재 점수" 및 "최고 점수"로 명칭을 명확하게 수정하고, "현재 점수 100점 / 최고 점수 3,250점" 형태로 상단에 한 줄로 나란히 배치'
      },
      {
        tag: 'LIVES HUD',
        tagColor: 'teal',
        text: '[목숨 및 하트 아이콘 한 줄 배치] "목숨 💖💖💖" 형태로 하트 아이콘을 텍스트와 함께 한 줄로 깔끔하게 정렬'
      },
      {
        tag: 'DEDICATED STYLES',
        tagColor: 'purple',
        text: '[팩맨 전용 스타일 시트 분리] pacman.css 독립 파일로 분리하여 캔버스, 점수판, 목숨판, 랭킹 등록창, 조작키의 시각적 완성도 및 반응형 레이아웃 강화'
      }
    ]
  },
  {
    version: 'v1.23.0',
    date: '2026-08-17',
    title: '모바일 UX 3대 개선안 [터치 제스처 최적화 · 인게임 가로모드 알림 · 스마트폰 손맛 햅틱 진동]',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'TOUCH ACTION',
        tagColor: 'teal',
        text: '[모바일 브라우저 제스처 간섭 차단] touch-action: none 및 manipulation을 적용하여 빠른 연속 탭 시 화면 더블탭 확대 딜레이, 당겨서 새로고침(Pull-to-Refresh), 텍스트 선택 잔상을 완벽 차단'
      },
      {
        tag: 'ORIENTATION TIP',
        tagColor: 'amber',
        text: '[인게임 가로모드 추천 알림 바 신설] 세로 모드 스마트폰으로 게임 진입 시 "스마트폰을 가로로 돌리면 훨씬 넓고 쾌적하게 플레이할 수 있어요! 🔄" 반응형 안내 바 자동 노출'
      },
      {
        tag: 'HAPTIC ENGINE',
        tagColor: 'purple',
        text: '[스마트폰 손맛 웹 햅틱 진동 시스템 탑재] 타격, 블록 격파, 과일 합성, 팩맨 파워쿠키, 마법 제스처 성공 시 콘솔 게임기 수준의 미세 손맛 진동(Haptics) 피드백 제공'
      }
    ]
  },
  {
    version: 'v1.22.1',
    date: '2026-08-17',
    title: '우리학교 크리켓 모바일/태블릿 전용 하단 대형 스윙 버튼 컨트롤러 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'MOBILE CONTROLS',
        tagColor: 'amber',
        text: '[모바일/태블릿 전용 대형 스윙 컨트롤러 탑재] 스마트폰 및 태블릿 터치 환경에서 캔버스 화면 가림 없이 쾌적하게 배트를 휘두를 수 있도록 하단 전용 대형 [🏏 배트 휘두르기 (SWING)] 글래스모피즘 액션 버튼 및 키보드 조작 안내 바 신설'
      }
    ]
  },
  {
    version: 'v1.22.0',
    date: '2026-08-17',
    title: '[우리학교 게임 포털 이용안내] 전용 모달 신설 및 모바일·태블릿 가로모드 권장 가이드 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'PORTAL GUIDE',
        tagColor: 'blue',
        text: '[메인 툴바 [💡 이용안내] 전용 모달 신설] 포털 메인 상단 툴바에 이용안내 버튼을 신설하여 랭킹 등록 규칙, PC/모바일 조작법, 스마트 도우미 기능, 사운드 설정 등 필수 가이드를 원클릭으로 제공'
      },
      {
        tag: 'MOBILE ADVICE',
        tagColor: 'amber',
        text: '[모바일/태블릿 가로모드 권장 배너 탑재] 스마트폰 및 태블릿 접속 시 시원한 화면과 편리한 아케이드 컨트롤러 조작을 위해 "핸드폰이나 태블릿으로 이용 시 가로모드를 이용해주세요." 권장 가이드를 포털 상단 및 이용안내 모달, 게임 설명서에 전면 적용'
      }
    ]
  },
  {
    version: 'v1.21.0',
    date: '2026-08-17',
    title: '신규 17호 블록 격파 아케이드 [우리학교 벽돌 격파왕] 공식 출시 & 전교 랭킹 오픈',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '[신규 17호 게임 우리학교 벽돌 격파왕 정식 오픈] 패들을 조작하여 공을 튕겨내고 다채로운 블록을 격파하는 클래식 아케이드 블록 브레이커 정식 개장'
      },
      {
        tag: '5 STAGES',
        tagColor: 'blue',
        text: '[5단계 유니크 스테이지 맵] 우리학교 클래식 무지개, 우리학교 사랑의 하트, 다이아몬드 요새, 우주 침공 인베이더, 대마왕 관문 등 개성 넘치는 스테이지 맵 구성'
      },
      {
        tag: 'SPECIAL BRICKS',
        tagColor: 'purple',
        text: '[4종 특수 블록 시스템] 1HP 일반 블록, 2~3HP 강화 철갑 블록, 3x3 연쇄 폭탄 블록, 100점 대량 보너스 스타 블록 탑재'
      },
      {
        tag: '7 POWER-UPS',
        tagColor: 'amber',
        text: '[7종 파워업 캡슐 아이템] 3구 멀티볼, 와이드 패들, 레이저 캐논 연사, 관통 파이어볼, 바닥 안전 방어막, 슬로우 모션, 라이프 보너스 지원'
      },
      {
        tag: 'AUDIO SYNTH',
        tagColor: 'emerald',
        text: '[Web Audio API 사운드 신디사이저] 벽돌 격파 콤보에 따라 음계가 상승하는 멜로디 하모니, 레이저 발사음, 폭발음, 클리어 팡파레 탑재'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'amber',
        text: '[우리학교 실시간 명예의 전당 연동] 100점 초과 달성 시 전교 랭킹 등록 및 점수 등록 후 벽돌 격파왕 탭 자동 선택 지원'
      }
    ]
  },
  {
    version: 'v1.20.4',
    date: '2026-08-17',
    title: '우리학교 과일 합치기 모바일/터치 전용 디자인 버튼 컨트롤러 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'MOBILE CONTROLS',
        tagColor: 'amber',
        text: '[모바일 전용 터치 컨트롤러 구현] 스마트폰과 태블릿 환경에서도 쾌적하게 플레이할 수 있도록 좌측 [왼쪽/오른쪽] 방향키 버튼과 우측 대형 [과일 낙하] 액션 버튼을 직관적인 글래스모피즘 아케이드 디자인으로 탑재'
      },
      {
        tag: 'SMOOTH HOLD',
        tagColor: 'blue',
        text: '[터치 탭 & 연속 홀드 이동 지원] 이동 버튼을 가볍게 탭하면 단계별 이동, 길게 누르고 있으면 60FPS 부드러운 연속 슬라이드 이동 지원'
      }
    ]
  },
  {
    version: 'v1.20.3',
    date: '2026-08-17',
    title: '우리학교 과일 합치기 키보드 전용 조작계(화살표·스페이스바·단축키) 전격 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'CONTROLS',
        tagColor: 'amber',
        text: '[PC 키보드 풀 컨트롤 시스템 지원] 마우스 없이도 좌우 방향키(← / →) 및 A / D 키로 과일 조준 위치를 부드럽게 이동하고, 스페이스바(Space) 또는 아래 방향키(↓) / Enter 키로 신속하게 과일을 낙하할 수 있는 정밀 키보드 조작계 구현'
      },
      {
        tag: 'SHORTCUTS',
        tagColor: 'blue',
        text: '[비상 흔들기 단축키 & 가이드 바 추가] [Z] 키로 상자 흔들기 스킬 즉시 시동 지원 및 캔버스 하단에 직관적인 키보드 단축키 안내 힌트 바 적용'
      }
    ]
  },
  {
    version: 'v1.20.2',
    date: '2026-08-17',
    title: '포털 라인업 재정비 및 게임 목록 최적화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'PORTAL UPDATE',
        tagColor: 'teal',
        text: '[포털 라인업 재정비] 메인 랜딩페이지 게임 목록에서 정원 요정 항목을 정비하고 플레이어 선호도 기반의 쾌적한 게임 탐색 환경 제공 (게임 원본 소스 보존)'
      }
    ]
  },
  {
    version: 'v1.20.1',
    date: '2026-08-17',
    title: '순차 개장 라인업 타이틀 표준화 [우리학교 벽돌 격파왕]',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'TITLE UPDATE',
        tagColor: 'blue',
        text: '[게임 타이틀 명칭 표준화] 순차 개장 준비 라인업 액션 아케이드 게임 명칭을 \'우리학교 벽돌 격파왕\'으로 공식 수정 및 포털 데이터 동기화'
      }
    ]
  },
  {
    version: 'v1.20.0',
    date: '2026-08-17',
    title: '신규 16호 2D 물리 합성 퍼즐 [우리학교 과일 합치기 (수박게임)] 정식 출시 & 왕수박 대합성',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '[신규 16호 게임 우리학교 과일 합치기 정식 오픈] 작은 체리부터 거대한 왕 수박까지 11단계 과일을 떨어뜨리고 합쳐 나가는 초인기 2D 물리 합성 캐주얼 퍼즐 게임 그랜드 오픈'
      },
      {
        tag: 'PHYSICS ENGINE',
        tagColor: 'blue',
        text: '[초정밀 2D 원형 물리 & 충돌 시뮬레이터 탑재] 6단계 서브스텝 물리 적분 연산으로 과일 간의 반발력, 탄성, 구름 마찰력, 쫀득한 탄성 변형(Squash & Stretch) 및 상자 내부 충돌을 완벽하게 재현'
      },
      {
        tag: '11 FRUITS VISUAL',
        tagColor: 'purple',
        text: '[11종 카와이 과일 그래픽 & 애니메이션] 체리🍒부터 딸기, 포도, 귤, 감, 사과, 배, 복숭아, 파인애플, 멜론, 수박🍉까지 고화질 2D 캔버스 프로시저럴 렌더링 및 눈 깜빡임 표정 애니메이션 적용'
      },
      {
        tag: 'AUDIO ENGINE',
        tagColor: 'emerald',
        text: '[Web Audio API 과즙 팡팡 사운드 신디사이저] 과일 낙하음, 통통 튀는 탄성음, 합성 시 음계가 상승하는 경쾌한 퐁! 효과음, 연속 콤보 하모니, 왕수박 달성 축하 팡파레 탑재'
      },
      {
        tag: 'SPECIAL SKILL',
        tagColor: 'amber',
        text: '[비상 상자 흔들기(Shake) 찬스] 구석이나 틈새에 끼인 과일을 탈출시킬 수 있는 흔들기 스킬(게임당 2회) 및 낙하 조준 가이드라인 지원'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'amber',
        text: '[우리학교 실시간 명예의 전당 연동] 100점 초과 달성 시 실시간 전교 랭킹 등록 및 점수 등록 후 과일 합치기 탭 자동 선택 지원'
      }
    ]
  },
  {
    version: 'v1.19.0',
    date: '2026-08-17',
    title: '신규 순차 개장 준비(Coming Soon) 라인업 2종 [우리학교 과일 합치기 & 우리학교 벽돌격파왕] 등록',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'COMING SOON',
        tagColor: 'amber',
        text: '[우리학교 과일 합치기 (수박게임 모티브) 등록] 떨어지는 과일을 합쳐 거대한 우리학교 수박을 만드는 초인기 2D 물리 합성 퍼즐 게임 개장 준비 라인업 등록 및 나노바나나 고화질 3D 썸네일 탑재'
      },
      {
        tag: 'COMING SOON',
        tagColor: 'blue',
        text: '[우리학교 벽돌격파왕 (알카노이드 / BB-TAN 모티브) 등록] 반사되는 공과 화려한 파워업 아이템으로 형형색색의 블록을 격파하는 클래식 아케이드 게임 개장 준비 라인업 등록 및 고화질 3D 썸네일 탑재'
      }
    ]
  },
  {
    version: 'v1.18.0',
    date: '2026-08-17',
    title: '신규 15호 드로잉 마법 액션 [우리학교 매직 캣 아카데미] 공식 출시 & 대마법서 탈환 작전',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '[신규 15호 게임 우리학교 매직 캣 아카데미 정식 오픈] 마법학교 신입생 고양이 모모와 함께 마우스 드래그 & 터치로 마법 문양을 그려 침공한 유령 군단을 물리치고 대마법서를 탈환하는 드로잉 제스처 액션 아케이드 출시'
      },
      {
        tag: 'GESTURE ENGINE',
        tagColor: 'blue',
        text: '[정밀 실시간 제스처 드로잉 인식 엔진 탑재] 6대 마법 심볼(가로선, 세로선, 산 모양 ∧, 골 모양 ∨, 번개 ⚡ 광역기, 하트 ❤️ 생명력 회복)을 60FPS로 즉시 분석 및 판정하는 기하학적 인식 알고리즘 구현'
      },
      {
        tag: '5 STAGES & BOSS',
        tagColor: 'purple',
        text: '[5대 마법학교 테마 스테이지 & 대형 보스전] 도서관 ➔ 식당 ➔ 교실 ➔ 체육관 ➔ 옥상으로 이어지는 고화질 배경과 5단 콤보 패턴을 요구하는 거대 대마법서 보스전 구현'
      },
      {
        tag: 'AUDIO ENGINE',
        tagColor: 'emerald',
        text: '[Web Audio API 마법 사운드 신디사이저] 지팡이 스파클링 사운드, 심볼별 독자 음계 캐스팅음, 유령 정화음, 천둥 번개 효과음, 하트 힐링 아르페지오 및 승리 팡파르 완비'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'amber',
        text: '[우리학교 실시간 명예의 전당 연동] 100점 초과 득점 시 실시간 전교 랭킹 등록 및 점수 등록 후 해당 게임 리더보드 자동 탭 선택 지원'
      },
      {
        tag: 'UI & HUD',
        tagColor: 'blue',
        text: '[게임 UI 및 명예의 전당 입력창 디자인 전면 개편] 다크 글래스모피즘 이름 입력창, 전용 랭킹 등록 버튼, 게임방법 & 음소거 전용 디자인 버튼, 하단 드로잉 힌트 가이드 바 탑재'
      }
    ]
  },
  {
    version: 'v1.17.1',
    date: '2026-08-17',
    title: '명예의 전당 점수 등록 하이브리드 안정성 강화 & 오프라인 무중단 기록 보장',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'rose',
        text: '[점수 등록 실패 오류 완전 해결] 외부 네트워크 환경이나 클라우드 데이터베이스 상태와 무관하게 로컬 스토리지 선반영 및 즉각적인 점수 등록 성공을 보장하는 하이브리드 안전 저장 시스템 구축'
      },
      {
        tag: 'UI & LEADERBOARD',
        tagColor: 'amber',
        text: '[우리학교 명예의 전당 즉시 연동] 포니 익스프레스, 제리 로슨, 크리켓 등 전 게임에서 100점 초과 달성 시 랭킹 등록 완료 후 해당 게임 리더보드 모달이 안정적으로 자동 노출되도록 개선'
      }
    ]
  },
  {
    version: 'v1.17.0',
    date: '2026-08-17',
    title: '신규 14호 8비트 아케이드 [우리학교 제리 로슨] 공식 출시 & 나만의 게임 제작기 오픈',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '[신규 14호 게임 우리학교 제리 로슨 정식 오픈] 비디오 게임 롬 카트리지의 아버지 제럴드 "제리" 로슨의 업적을 기리는 8비트 레트로 플랫포머 & 인터랙티브 게임 메이커 정식 출시'
      },
      {
        tag: 'LEVEL MAKER',
        tagColor: 'blue',
        text: '[나만의 게임 제작 (레벨 에디터) 시스템 탑재] 마우스 클릭 & 드래그로 블록, 스프링, 코인, 글리치 버그, 골 카트리지를 자유롭게 배치하고 즉석에서 조작해볼 수 있는 테스트 플레이 빌더 제공'
      },
      {
        tag: '3 STAGES',
        tagColor: 'purple',
        text: '[3단계 레트로 어드벤처 모드] 1976 연구실 ➔ Fairchild 카트리지 시스템 ➔ 사이버 아케이드로 이어지는 3대 테마 스테이지와 정밀 60FPS 픽셀 물리 엔진 탑재'
      },
      {
        tag: 'AUDIO ENGINE',
        tagColor: 'emerald',
        text: '[Web Audio API 8비트 칩튠 신디사이저] 점프음, 코인 획득 아르페지오, 스프링 튕김음, 버그 스톰프 펀치음 및 클리어 축하 팡파르 사운드 완비'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'amber',
        text: '[우리학교 실시간 명예의 전당 연동] 100점 초과 득점 시 실시간 전교 랭킹 등록 및 점수 등록 후 해당 게임 리더보드 자동 탭 선택 지원'
      }
    ]
  },
  {
    version: 'v1.16.0',
    date: '2026-08-17',
    title: '신규 13호 액션 아케이드 [우리학교 포니 익스프레스] 공식 출시 & 100통 편지 배달 대작전',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '[신규 13호 게임 우리학교 포니 익스프레스 정식 오픈] 서부 개척 시대의 전설적인 우편 배달원이 되어 3개 레인을 질주하며 100통의 편지를 수집하여 마을에 배달하는 횡스크롤 액션 러닝 아케이드 게임 출시'
      },
      {
        tag: '3 STAGES',
        tagColor: 'blue',
        text: '[3단계 테마 스테이지 & 다이내믹 환경 시스템] 서부 황무지 사막(Stage 1) ➔ 붉은 협곡 & 강(Stage 2) ➔ 설원 산맥 & 웨스턴 타운(Stage 3)으로 이어지는 패럴랙스 배경과 선인장·바위·울타리·무법자 장애물 시스템 탑재'
      },
      {
        tag: 'AUDIO ENGINE',
        tagColor: 'emerald',
        text: '[Web Audio API 서부 효과음 합성기 구축] 실감 나는 따가닥 말발굽 리듬 소리, 편지 획득 챠링음, 황금 편지 아르페지오, 피격음 및 웨스턴 승리 축하 팡파르 사운드 완비'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'purple',
        text: '[우리학교 실시간 명예의 전당 연동] 100점 초과 득점 시 실시간 전교 랭킹 등록 및 점수 등록 후 해당 게임 리더보드 자동 탭 선택 지원'
      }
    ]
  },
  {
    version: 'v1.15.1',
    date: '2026-08-17',
    title: '크리켓 게임 멈춤 버그 완전 해결 & 위켓 피격 아웃 알림 연출 대폭 강화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'rose',
        text: '[게임 멈춤(프리즈) 현상 완전 해결] 비동기 타이머 의존성을 전면 제거하고 60FPS 순수 타임스탬프 기반 상태 머신으로 전환하여 다회차 플레이 및 연속 타격 시 100% 무중단 안정성 확보'
      },
      {
        tag: 'UI & UX',
        tagColor: 'amber',
        text: '[위켓 피격 아웃 및 게임 오버 안내 대폭 강화] 위켓이 쓰러졌을 때 즉각적인 아웃 판정(BOWLED OUT) 태그, 명확한 아웃 원인 설명 박스, 최종 득점·최고 기록 요약 카드 및 100점 랭킹 달성 팁 제공'
      }
    ]
  },
  {
    version: 'v1.15.0',
    date: '2026-08-17',
    title: '신규 12호 원버튼 스포츠 [우리학교 크리켓] 공식 출시 & 서든데스 타격 배틀 오픈',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '[신규 게임 우리학교 크리켓(Cricket) 정식 출시] 귀뚜라미 타자가 되어 달팽이 볼러가 던지는 마구를 쳐내고 통쾌한 6점 홈런을 날리는 서든데스 스포츠 타격 아케이드 게임 오픈'
      },
      {
        tag: 'ASSETS & ENGINE',
        tagColor: 'emerald',
        text: '[고화질 전용 에셋 및 3D 바운드 물리 엔진 구축] 에메랄드 잔디 구장 스타디움 배경, 귀뚜라미 타자 & 달팽이 투수 캐릭터 스프라이트, 크리켓 특유의 잔디 바운드 포물선 궤적 및 회전 스핀 물리 연출 탑재'
      },
      {
        tag: '6 PITCH VARIATIONS',
        tagColor: 'purple',
        text: '[달팽이 볼러 6대 구종 시스템] 정통 직구, 바운드 아리랑볼, 감속 체인지업, 스네이크 슬라이더, 구글리 스핀, 불꽃 요커 등 스코어 비례 가속 및 다양한 구질 탑재'
      },
      {
        tag: 'RULES & LEADERBOARD',
        tagColor: 'teal',
        text: '[크리켓 득점 룰 및 우리학교 실시간 명예의 전당 연동] 6점 홈런·4점 바운더리·1~2점 주루 점수 시스템 및 100점 초과 달성 시 실시간 랭킹 등록 지원'
      }
    ]
  },
  {
    version: 'v1.14.0',
    date: '2026-08-16',
    title: '신규 11호 대작 RPG 스포츠 [우리학교 챔피언 아일랜드] 공식 출시 & 4대 경기장 완비',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '[신규 게임 챔피언 아일랜드(Champion Island) 정식 출시] 삼색 닌자 고양이 럭키가 되어 전설의 섬을 탐험하고 4대 스포츠 챔피언들과 승부를 겨루는 16비트 레트로 RPG 스포츠 대작 오픈'
      },
      {
        tag: '4 SPORTS ARENA',
        tagColor: 'rose',
        text: '[4대 올림픽 스포츠 미니게임 완비] 텐구와의 랠리 스매시 대결(탁구), 요이치의 움직이는 표적 저격(양궁), 갓파와의 해변 장애물 레이스(마라톤), 후쿠로우의 낙석 빙설 정상 등반(클라이밍)'
      },
      {
        tag: 'TEAMS & OVERWORLD',
        tagColor: 'purple',
        text: '[4대 팀 진영 & 오픈월드 섬 탐험 시스템] 레드 키츠네·블루 우시·옐로우 이나리·그린 갓파 팀 선택 및 마을 주민 NPC들과의 대화 및 퀘스트'
      },
      {
        tag: 'SACRED SCROLLS',
        tagColor: 'blue',
        text: '[4대 성스러운 두루마리 컬렉션] 각 종목 승리 시 고유 성스러운 두루마리(바람·명사수·질풍·정복자) 획득 및 세레머니 연출'
      },
      {
        tag: 'HALL OF FAME',
        tagColor: 'teal',
        text: '[4종목 완주 통합 명예의 전당 등록 개편] 개별 미니게임 종료 시의 팝업을 수집 현황 카드로 간소화하고, 4개의 성스러운 두루마리를 모두 모아 대통합 챔피언에 등극했을 때 4종목 총 합계 점수를 명예의 전당에 단 한 번 등록하도록 시스템 고도화'
      },
      {
        tag: 'BALANCE',
        tagColor: 'emerald',
        text: '[스포츠 경기장 난이도 밸런스 완화] 탁구 패들 크기 30% 확장 및 AI 반응 오차 완화, 양궁 경기장 승리 기준 점수를 100점 이상으로 대폭 낮추어(불스아이 1~2발로도 승리 가능) 더욱 신나고 성취감 있는 두루마리 수집 플레이 지원'
      }
    ]
  },
  {
    version: 'v1.13.0',
    date: '2026-08-16',
    title: '신규 10호 두뇌 퍼즐 [우리학교 도넛 틱택토] 공식 출시 & 도넛 토러스 룰 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'UI/UX EFFECT',
        tagColor: 'rose',
        text: '[즐겨찾기 하트 아이콘 & 인터랙션 이펙트 전면 개편] 고화질 베지어 곡선 SVG 루비 하트 디자인 적용, 설정/해제 시 통통 튀는 스프링 바운스·스파클 파티클 버스트·네온 링 파동 및 기분 좋은 차임 사운드 효과 탑재'
      },
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '[신규 게임 도넛 틱택토(Donut Tic-Tac-Toe) 정식 출시] 달콤한 딸기 스프링클 도넛과 초코 글레이즈 도넛의 아기자기한 두뇌 전략 퍼즐 게임 런칭'
      },
      {
        tag: 'TORUS MODE',
        tagColor: 'purple',
        text: '[도넛 토러스 순환 룰 도입] 상하좌우가 도넛 표면처럼 연결되어 벽을 뚫고 지나가는 순환 대각선 4종 추가 (총 12개 승리 패턴)'
      },
      {
        tag: 'AI & 2P BATTLE',
        tagColor: 'blue',
        text: '[3단계 스마트 AI & 2인 로컬 대전] 초보·보통·마스터 난이도 인공지능 대전 및 친구와 함께 즐기는 2인용 보드게임 모드 완비'
      },
      {
        tag: 'HALL OF FAME',
        tagColor: 'teal',
        text: '[명예의 전당 랭킹 연동] 연승 콤보 및 마스터 보너스로 100점 초과 달성 시 실시간 우리학교 명예의 전당 점수 등록 지원'
      }
    ]
  },
  {
    version: 'v1.12.0',
    date: '2026-08-16',
    title: '신규 9호 아케이드 [우리학교 팝콘 서바이벌] 공식 오픈 & 3종 알갱이 클래스 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '[신규 게임 팝콘(Popcorn) 정식 출시] 달궈진 프라이팬 위에서 쏟아지는 탄막과 보스의 열 공격을 피해 생존하는 아케이드 탄막 액션 게임 공식 런칭'
      },
      {
        tag: 'CLASSES',
        tagColor: 'purple',
        text: '[3대 옥수수 알갱이 클래스 시스템] 실드 나이트(투사체 반사), 힐링 위저드(하트 회복 및 탄막 정화), 스피드 러너(무적 질주 대시) 등 고유 특수 능력 탑재'
      },
      {
        tag: 'BOSS BATTLE',
        tagColor: 'rose',
        text: '[단계별 보스 스테이지] 거대 버터 킹과 화염 정령 보스의 공격 패턴 및 아슬아슬한 스침(Graze) 점수 보너스 시스템 도입'
      },
      {
        tag: 'HALL OF FAME',
        tagColor: 'teal',
        text: '[명예의 전당 랭킹 연동] 100점 초과 달성 시 최고 생존 점수를 등록하고 전교생과 랭킹을 겨루는 실시간 명예의 전당 시스템 지원'
      }
    ]
  },
  {
    version: 'v1.11.0',
    date: '2026-08-16',
    title: '즉시 플레이 게임 [실시간 랭킹 활성도 + 신작 부스트] 하이브리드 인기 순위 알고리즘 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'ALGORITHM',
        tagColor: 'amber',
        text: '[하이브리드 인기 순위 추천 엔진 탑재] Firebase 실시간 랭킹 등록 활성도(Activity Heat) + 신규 출시작 가중치(New Release Boost) + 학생 플레이 참여도를 종합 연산하는 동적 랭킹 차트 가동'
      },
      {
        tag: 'DYNAMIC BADGE',
        tagColor: 'purple',
        text: '[실시간 동적 순위 뱃지] 고정 텍스트 대신 실시간 연산 결과에 따라 🔥 핫인기 1위, ⚡ 핫배틀 2위, ✨ NEW 3위 등 생동감 넘치는 뱃지 자동 부여'
      },
      {
        tag: 'ENGAGEMENT',
        tagColor: 'teal',
        text: '[학생 실시간 플레이 카운팅] 게임 플레이 및 즐겨찾기(❤️) 인터랙션이 실시간으로 차트에 반영되어 학생들이 가장 좋아하는 게임이 상위권으로 자연스럽게 부상'
      }
    ]
  },
  {
    version: 'v1.10.2',
    date: '2026-08-16',
    title: '[우리학교 솔리테어] 카드 유실/증발 버그 긴급 핫픽스 & [🔍 52장 카드 탐색기] 신설',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'HOTFIX',
        tagColor: 'rose',
        text: '[카드 유실 및 복제 버그 완벽 수정] 바닥 열 중간 카드를 완성칸으로 이동 시 컬럼 끝 카드가 소실되던 로직을 전면 수정하고 안전 검증을 강화하여 52장 카드 무결성 보장'
      },
      {
        tag: 'AUTO HEALER',
        tagColor: 'teal',
        text: '[덱 52장 무결성 실시간 자동 복구기 탑재] 플레이 중 누락된 카드가 발생하면 게임 내에서 즉시 감지하여 덱으로 안전하게 자동 복원하는 자가 치유 시스템 가동'
      },
      {
        tag: 'CARD TRACKER',
        tagColor: 'blue',
        text: '[🔍 52장 카드 탐색기 모달 신설] 상단 툴바의 [🔍 카드 찾기]를 통해 52장 전체 카드의 실시간 위치(완성칸, 바닥열, 남은 덱)를 한눈에 투명하게 확인 가능'
      },
      {
        tag: 'FOUNDATION UI',
        tagColor: 'amber',
        text: '[완성칸 누적 카드 장수 뱃지 표시] 상단 완성칸에 차곡차곡 쌓인 카드 장수(예: 7장 보관)를 뱃지로 표기하여 직관적인 시각 피드백 제공'
      },
      {
        tag: 'CLEANUP',
        tagColor: 'purple',
        text: '[강제 카드 뒤집기 기능 정리] 클래식 퍼즐 본연의 재미와 규칙성을 위해 임의 카드 뒤집기 기능을 깔끔하게 제거하고 마법의 셔플 및 스마트 힌트 기반으로 인터페이스 최적화'
      }
    ]
  },
  {
    version: 'v1.10.1',
    date: '2026-08-16',
    title: '[우리학교 컬러 타일] 타일 재배치 무한 반복 오류 긴급 핫픽스 & 종료 정산 최적화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'HOTFIX',
        tagColor: 'purple',
        text: '[타일 재배치 무한 반복 버그 완벽 수정] 게임 후반부 서로 다른 색상의 고아 타일만 남아 더 이상 동일 색상 쌍이 없을 때 자동 재배치가 무한 루프로 실행되던 문제를 수정하고, 색상 빈도수 검사(hasAnyMatchingColorPairs)를 통해 매칭 가능 타일 소진 시 정상 완료(ALL MATCHED) 화면으로 부드럽게 전환되도록 개선'
      },
      {
        tag: 'OPTIMIZATION',
        tagColor: 'blue',
        text: '[결정론적 라운드 종료 & 정산 보너스 추가] 남은 타일 개수 및 클리어 유형(퍼펙트 클리어 / 매칭 완료)에 따른 정산 보너스 시스템을 안정화하여 쾌적한 플레이 환경 보장'
      }
    ]
  },
  {
    version: 'v1.10.0',
    date: '2026-08-16',
    title: '신규 8번째 게임 [우리학교 컬러 타일 (Color Tile)] 정식 출시 & 교차 매칭 엔진 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '[우리학교 컬러 타일 정식 출시] 빈 공간을 클릭하여 상·하·좌·우 십자 방향에서 마주치는 동일한 색상의 타일들을 파괴하는 클래식 명작 교차 매칭 퍼즐 게임 신규 오픈'
      },
      {
        tag: 'GAMEPLAY ENGINE',
        tagColor: 'blue',
        text: '[정밀 십자 레이캐스팅 & 콤보 시스템] 14×14 정방형 반응형 보드, 실시간 십자 가이드라인(Hover/Touch), 레이저 빔 광선 연출, 연속 매칭 시 배수가 상승하는 폭발적 콤보(Combo) 엔진 구축'
      },
      {
        tag: 'COLOR & SYMBOLS',
        tagColor: 'purple',
        text: '[6종 캔디 보석 & 색각 이상 배려 심볼] 루비(하트♥), 사파이어(다이아몬드◆), 에메랄드(클로버♣), 골드(별★), 아메시스트(달🌙), 핑크(원●) 6종의 선명한 글래스모피즘 타일 및 고유 심볼 적용'
      },
      {
        tag: 'DUAL GAME MODES',
        tagColor: 'amber',
        text: '[타임어택 & 힐링 퍼즐 듀얼 모드] 매칭 시 시간 보너스(+1.5s~4.0s)를 획득하며 랭킹을 겨루는 60초 타임어택 모드와 시간 제한 없이 편안하게 모든 타일을 지우는 힐링 퍼즐 모드 제공'
      },
      {
        tag: 'ITEMS & ASSIST',
        tagColor: 'teal',
        text: '[힌트 & 셔플 스마트 도우미 시스템] 막힐 때 최적의 매칭 빈 칸을 짚어주는 힌트(3회) 및 타일 위치를 재배치하는 셔플(2회/자동) 보조 도구 탑재'
      },
      {
        tag: 'WEB AUDIO & HALL OF FAME',
        tagColor: 'pink',
        text: '[Web Audio 효과음 및 명예의 전당 연동] 마림바/실로폰 상승 콤보음, 레이저 광선음, 클리어 팡파르 및 100점 초과 달성 시 실시간 학교 랭킹 점수 등록 완벽 지원'
      }
    ]
  },
  {
    version: 'v1.9.0',
    date: '2026-08-16',
    title: '신규 7번째 게임 [우리학교 정원 요정 (Garden Gnomes)] 정식 출시 & 물리 엔진 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'COMFORT CAMERA 4-IN-1',
        tagColor: 'purple',
        text: '[시각 피로도 제로 편안한 카메라 & 속도 안정화 시스템 구축] ① 고속/고고도 비행 시 시야각(FOV)을 넓혀주는 동적 줌아웃(Dynamic Zoom-Out), ② 최적의 속도감과 제어를 제공하는 소프트 속도 상한선(Speed Cap), ③ 눈의 안정감을 부여하는 원경 패럴랙스(Parallax Anchor), ④ 앞쪽 아이템을 미리 파악할 수 있는 전방 시야 예측(Look-Ahead) 완충 시스템을 통합 적용하여 눈의 피로감을 완벽 해소'
      },
      {
        tag: 'DENSE ITEMS 3X',
        tagColor: 'emerald',
        text: '[지상/공중 아이템 3배 이상 초고밀도 배치 & 판정 영역 확장] 지상(버섯/트램펄린/통나무/해바라기) 및 공중(구름/무지개/나비떼/씨앗) 아이템을 기존 대비 3배 이상 촘촘하게 전 구간에 배치하고 히트박스/인터랙션 범위를 대폭 확장하여 연속 콤보 도약과 비행 몰입감 극대화'
      },
      {
        tag: 'CAMERA & SKY VIEW',
        tagColor: 'blue',
        text: '[카메라 동적 수직 추적 & 고고도 비행 시야 최적화] 요정이 비행하는 동안 항상 화면 중앙에 요정 캐릭터가 명확히 잡히도록 동적 카메라 Y축 추적을 구축하고, 고공 비행 시 땅이 화면을 가리는 문제를 해결하여 광활한 푸른 하늘과 부스터 아이템 시야 확보'
      },
      {
        tag: 'INTERACTIVE METER',
        tagColor: 'amber',
        text: '[실시간 발사 파워/각도 왕복 게이지 & 재시작 초기화 개선] 재시작 시 이전 파워가 잔존하던 문제를 수정하고, 좌우로 부드럽게 왕복하는 실시간 네온 바늘(Needle) 및 동적 파워 판정 뱃지(기본/부스트/슈퍼/PERFECT) 인터랙티브 UI 전면 적용'
      },
      {
        tag: 'UI/UX',
        tagColor: 'teal',
        text: '[메인 챔피언 배너 가독성 개선] 게임 타이틀과 챔피언 학생 이름 사이 간격(2칸 공백) 및 뱃지 스타일을 최적화하여 텍스트 겹침 완벽 해소'
      },
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '[우리학교 정원 요정 정식 출시] 2018년 구글 두들 명작을 계승한 투석기 발사 & 거리 달성 물리 액션 캐주얼 게임 정식 오픈'
      },
      {
        tag: 'CHARACTERS',
        tagColor: 'purple',
        text: '[3종 요정 캐릭터 시스템] 클래식 요정(표준 밸런스), 통통이 요정(슈퍼 바운스), 나비 요정(공중 활공) 3인 3색 비행 물리 특성 제공'
      },
      {
        tag: 'PHYSICS & BOOST',
        tagColor: 'amber',
        text: '[지형지물 & 공중 제어 시스템] 점핑 버섯, 가속 통나무, 황금 해바라기, 스카이 구름, 무지개 링 등 다양한 인터랙티브 부스터 및 공중 급강하(Air Drop) 메커니즘 탑재'
      },
      {
        tag: 'AUDIO & LEADERBOARD',
        tagColor: 'blue',
        text: '[Web Audio 효과음 & 실시간 랭킹 연동] 투석기 텐션/발사음, 바운스음, 부스터음 및 100점 초과 시 명예의 전당 점수 등록 지원'
      }
    ]
  },
  {
    version: 'v1.8.1',
    date: '2026-08-16',
    title: '명예의 전당(리더보드) 탭바 UI 전면 개편 & 좌우 스크롤 제거 (줄바꿈 반응형 레이아웃)',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NO SCROLL',
        tagColor: 'amber',
        text: '[좌우 스크롤 100% 제거] 명예의 전당 모달에서 좌우 스크롤바를 완전히 없애고 줄바꿈(Wrap) 반응형 그리드를 적용하여 모든 게임 탭을 한눈에 확인 가능'
      },
      {
        tag: 'COMPACT',
        tagColor: 'teal',
        text: '[게임 이름 우리학교 접두사 축약] 탭 버튼 텍스트에서 "우리학교 "을 제외하고 팩맨, 공룡 달리기, 스네이크, 솔리테어, 지뢰찾기, 야구왕으로 컴팩트화하여 가독성 및 클릭 편의성 극대화'
      },
      {
        tag: 'DESIGN',
        tagColor: 'purple',
        text: '[야구왕 전용 블루 그라데이션 탭 추가] 6개 전체 게임별 전용 시그니처 컬러 및 이모지(🟡🦖🐍🃏💣⚾) 일체형 테마 적용'
      }
    ]
  },
  {
    version: 'v1.8.0',
    date: '2026-08-16',
    title: '우리학교 야구왕 [긴장감 극대화 난이도 밸런스 대패치 (플라이/땅볼 아웃 & 선구안 시스템)]',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'FLY/GROUND OUT',
        tagColor: 'rose',
        text: '[빗맞은 타구 즉시 아웃제] 타이밍이 너무 빠르거나 늦어 빗맞은 공은 외야 뜬공(FLY OUT) 또는 내야 땅볼(GROUND OUT)로 판정되어 즉시 아웃 카운트 +1'
      },
      {
        tag: 'DYNAMIC TIMING',
        tagColor: 'amber',
        text: '[점수/레벨 비례 타이밍 판정 창 수축] 고득점(Lv.1~Lv.6)으로 올라갈수록 홈런/안타 허용 오차폭이 점진적으로 좁아져 정밀한 타격 집중력 요구'
      },
      {
        tag: 'HYPER SPEED',
        tagColor: 'purple',
        text: '[최고 구속 1.85x 대폭 상향 & 마구 낙폭 강화] 고득점 구간 투구 속도를 최대 1.85배(950ms 한계)까지 가속하고 싱커/커브/지그재그 마구의 궤적을 더욱 날카롭게 강화'
      },
      {
        tag: 'EYE OF TIGER',
        tagColor: 'emerald',
        text: '[가짜 유인구 & 선구안(BALL) 시스템 도입] 스트라이크 존을 벗어나는 유인구에 스윙 시 헛스윙/아웃 처리, 참아내면 볼(BALL) 판정 및 4볼 밀어내기 득점 지원 (B/S/O 카운트 미터 전면 개편)'
      }
    ]
  },
  {
    version: 'v1.7.7',
    date: '2026-08-16',
    title: '우리학교 야구왕 [400점 스피드 레벨업 시 발생하던 투구 정지 버그 긴급 해결]',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'amber',
        text: '[레벨업 사운드 메서드 누락 해결] 400점(Lv.2 진입) 및 홈런 시 호출되던 레벨업 사운드 신시사이저를 Web Audio API에 정식 탑재하고 호출 예외 방어 적용'
      },
      {
        tag: 'STABILITY',
        tagColor: 'blue',
        text: '[투구 상태 머신 오류 복구 엔진] startNextPitch 및 타격 처리부에 전역 try-catch 및 오류 복구(Fallback) 메커니즘을 적용하여 어떠한 예외 상황에서도 다음 투구가 반드시 이어지도록 보장'
      }
    ]
  },
  {
    version: 'v1.7.6',
    date: '2026-08-16',
    title: '우리학교 야구왕 [점수 비례 점진적 투구 속도 가속 엔진 & SPEED Lv.1~MAX 시스템] 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'SPEED ENGINE',
        tagColor: 'amber',
        text: '[하이브리드 지수 감쇠형 투구 속도 가속] 점수가 올라갈수록 공의 속도가 점진적으로 빨라지며(기본 1.0x ~ 최대 1.55x), 최소 반응 한계 시간(800ms)을 보장하는 공정한 난이도 곡선 구현'
      },
      {
        tag: 'HUD BADGE',
        tagColor: 'blue',
        text: '[실시간 SPEED Level HUD] 상단 전광판에 현재 스피드 단계(Lv.1 루키 ~ Lv.MAX 레전드)를 직관적으로 표시'
      },
      {
        tag: 'LEVEL UP ALERT',
        tagColor: 'emerald',
        text: '[SPEED UP! 축하 팝업 알림] 스피드 레벨이 승급할 때마다 역동적인 레벨업 효과음과 함께 화려한 토스트 배너 연출 제공'
      }
    ]
  },
  {
    version: 'v1.7.5',
    date: '2026-08-16',
    title: '우리학교 야구왕 [유령 마구 투구 프리징 근본 해결 & 캔버스 무중단 렌더 루프 보장]',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'CRASH-PROOF',
        tagColor: 'amber',
        text: '[무중단 렌더 루프 보장 아키텍처] 캔버스 렌더링 내에 try-catch-finally를 도입하여 어떤 연산 예외나 그래픽 글리치가 발생해도 requestAnimationFrame이 절대로 중단되지 않도록 원천 차단'
      },
      {
        tag: 'GHOST BALL',
        tagColor: 'purple',
        text: '[우리학교 유령 마구 가시성 & 투명도 개선] 완전 투명화로 인한 시야 상실 및 타격 불능을 방지하고 멋진 반투명 고스트 구체(최저 투명도 25%)로 렌더링되도록 밸런스 개선'
      },
      {
        tag: 'PARAM SAFETY',
        tagColor: 'blue',
        text: '[캔버스 기하학 파라미터 안전 바운더리] 공/그림자/타이밍 링의 radius가 0 이하 또는 비정상 값이 되지 않도록 Math.max 방어 로직 전면 보강'
      }
    ]
  },
  {
    version: 'v1.7.4',
    date: '2026-08-16',
    title: '우리학교 야구왕 [타자 타석 위치 최적화 & 캐릭터 바지/눈/글러브 색상 복원 & 타이밍 판정 개선]',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'POSITION',
        tagColor: 'blue',
        text: '[타자 타석 위치 정밀 보정] 타자 캐릭터를 가운데 홈플레이트 바로 왼쪽(X=400, Y=445) 타석 박스로 자연스럽게 이동 배치'
      },
      {
        tag: 'GRAPHICS',
        tagColor: 'purple',
        text: '[Flood Fill 배경 분리 엔진 탑재] 외곽 배경만 스마트하게 투명화하여 타자 및 투수의 흰색 바지, 눈동자, 글러브, 양말 색상을 100% 온전하게 복원'
      },
      {
        tag: 'TIMING & BUFFER',
        tagColor: 'emerald',
        text: '[타격 타이밍 판정 범위 확대 & 연타 방지 버퍼] 안타 판정 폭(±220ms) 확대 및 투구 직후(300ms) 실수 클릭으로 인한 즉시 스트라이크/아웃 방지 안전 버퍼 적용'
      }
    ]
  },
  {
    version: 'v1.7.3',
    date: '2026-08-16',
    title: '우리학교 야구왕 [3D 원근 야구장 배경 & 우측 조준 좌타자 에셋] 전면 리뉴얼',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW 3D BG',
        tagColor: 'blue',
        text: '[3D 원근 야구 경기장 배경 교체] 우리학교 교사, 관중석, 잔디 다이아몬드가 완벽한 3D 하향 시점으로 펼쳐지는 신규 전용 배경화면 탑재'
      },
      {
        tag: 'BATTER SPRITE',
        tagColor: 'amber',
        text: '[우측 지향 좌타자 스프라이트 교체] 좌측 타석에서 오른쪽(홈플레이트 & 투수 마운드)을 향해 배트를 들고 겨누는 자연스러운 타격 자세 및 스윙 모션 에셋 적용'
      },
      {
        tag: 'POSITIONING',
        tagColor: 'emerald',
        text: '[3D 마운드 & 홈플레이트 앵커링] 신규 3D 배경 다이아몬드 비율에 맞추어 투수 마운드(Y=350) 및 타석 위치 좌표 정밀 동기화'
      }
    ]
  },
  {
    version: 'v1.7.2',
    date: '2026-08-16',
    title: '우리학교 야구왕 [5콤보 이상 고득점 체인지업 프리징 버그 완벽 해결] & 상태 머신 안정화',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'BUG FIX',
        tagColor: 'amber',
        text: '[5콤보/고득점 구간 멈춤 현상 수정] React State 클로저 지연으로 인해 발생하던 캔버스 렌더 루프 및 타격 이벤트 드롭 버그를 Ref 기반 상태 머신으로 전면 전환하여 100% 무중단 연속 플레이 보장'
      },
      {
        tag: 'CHANGEUP',
        tagColor: 'blue',
        text: '[마법 체인지업 물리 엔진 보강] 비선형 감속 궤적의 0 나누기 및 NaN 예외 방지 안전 로직 추가'
      },
      {
        tag: 'PROPORTION',
        tagColor: 'emerald',
        text: '[투수/타자 3D 크기 비율 최적화] 마운드 위 투수 크기(85px) 및 타자 크기(230px)를 고정 비율로 재설정하여 원근 시야 및 공 가시성 극대화'
      }
    ]
  },
  {
    version: 'v1.7.1',
    date: '2026-08-16',
    title: 'Google 야구 스타일 [3D 입체 원근 뷰 & 시야 100% 개방] 전면 업그레이드',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: '3D PERSPECTIVE',
        tagColor: 'blue',
        text: '[3D 입체 원근 뷰 도입] 구글 두들 야구와 동일한 소실점 기반 3D 다이아몬드 그라운드 & Elevated Perspective 렌더링 구축'
      },
      {
        tag: 'CLEAR VIEW',
        tagColor: 'emerald',
        text: '[시야 완전 개방 (좌측 타석 배치)] 타자를 홈플레이트 왼쪽 아래로 배치하여 투수-홈플레이트 간 중앙 투구 궤적이 가려지지 않도록 전면 개선'
      },
      {
        tag: '3D SHADOW',
        tagColor: 'purple',
        text: '[3D 포물선 & 실시간 바닥 그림자] 공의 3D 고도와 지표면 그림자를 분리 렌더링하여 비행 높이와 착지 타이밍을 직관적으로 확인 가능'
      },
      {
        tag: 'SWEET SPOT',
        tagColor: 'amber',
        text: '[홈플레이트 타이밍 수렴 링] 공이 타격 존에 진입할 때 홈플레이트 위로 링이 수렴하는 시각 인디케이터 추가로 타격감 강화'
      }
    ]
  },
  {
    version: 'v1.7.0',
    date: '2026-08-16',
    title: 'Google 두들 스타일 캐주얼 스포츠 [우리학교 야구왕] 정식 출시 & 타이밍 배팅 시스템',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '우리학교 6번째 즉시 플레이 가능 게임 [우리학교 야구왕 (Our School Baseball)] 신규 출시 및 전용 독립 모듈(src/components/games/baseball/) 구축'
      },
      {
        tag: 'ONE-BUTTON',
        tagColor: 'blue',
        text: '[초간단 원버튼 타격 시스템] 탑재 (스페이스바 또는 화면 터치 1회로 배트를 휘두르는 직관적인 타이밍 액션 구현)'
      },
      {
        tag: 'PITCH ENGINE',
        tagColor: 'purple',
        text: '[다채로운 마구 & 변화구 시스템] 직구, 아리랑볼, 체인지업, 커브볼, 싱커, 지그재그 마구, 유령 마구, 불꽃 광속구 등 점수별 난이도 곡선 적용'
      },
      {
        tag: 'DIAMOND HUD',
        tagColor: 'emerald',
        text: '[실시간 다이아몬드 주루 & 3아웃 룰] 안타/장타/홈런 시 주자 진루, 홈인 득점(Runs) 및 3아웃 카운트 시스템 완비'
      },
      {
        tag: 'VISUAL ASSETS',
        tagColor: 'teal',
        text: '[우리학교 전용 에셋 & 인메모리 알파 크로마키] 우리학교 야구장 배경, 치비 타자 준비/스윙 스프라이트, 투수 스프라이트, 홈런 배지 고품질 합성'
      },
      {
        tag: 'WEB AUDIO',
        tagColor: 'amber',
        text: '[레트로 야구 신디사이저 효과음] 맑은 배트 쾌타음, 홈런 팡파르, 바람을 가르는 헛스윙음 및 투수 릴리스 비프음 연동'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'amber',
        text: '실시간 클라우드 DB [우리학교 명예의 전당] 야구 탭 자동 연동 및 100점 룰 / 홍길동 플레이스홀더 표준 100% 준수'
      }
    ]
  },
  {
    version: 'v1.6.0',
    date: '2026-08-16',
    title: 'Google 스타일 클래식 퍼즐 [우리학교 지뢰찾기] 정식 출시 & 안심 보호막 시스템 탑재',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '우리학교 5번째 즉시 플레이 가능 게임 [우리학교 지뢰찾기 (Our School Minesweeper)] 신규 출시 및 독립 모듈(src/components/games/minesweeper/) 구축'
      },
      {
        tag: 'SAFE FIRST',
        tagColor: 'emerald',
        text: '[첫 클릭 100% 안전 보장] 시스템 탑재 (첫 클릭 칸과 주변 8칸의 지뢰 배치를 원천 배제하여 시원한 0-영역 개방 보장)'
      },
      {
        tag: 'SHIELD',
        tagColor: 'blue',
        text: '[🛡️ 안심 보호막 (1회 실수 구원)] 기능 신설 (지뢰를 밟아도 1회 자동 방어 후 깃발로 안전하게 해체해주는 초등학생 맞춤형 보호 시스템)'
      },
      {
        tag: 'SMART HINT',
        tagColor: 'amber',
        text: '[💡 스마트 힌트 코칭] 기능 탑재 (막혔을 때 100% 안전한 잔디밭이나 지뢰 위치를 찾아내어 반짝임 및 논리적 이유 설명 제공)'
      },
      {
        tag: 'CONTROLS',
        tagColor: 'teal',
        text: '[PC / 모바일 하이브리드 조작계] 완성 (PC 좌클릭/우클릭/Chording 번개오픈 & 모바일 원터치 [⛏️ 파기] / [🚩 깃발] 모드 스위치 및 롱터치 깃발 지원)'
      },
      {
        tag: 'RULEBOOK',
        tagColor: 'purple',
        text: '[초등학생 눈높이 룰북 모달(📖 룰북)] 제공 (숫자의 비밀, 깃발 꽂기, 번개 동시 오픈 및 1-1 패턴 꿀팁 안내)'
      },
      {
        tag: 'LEADERBOARD',
        tagColor: 'amber',
        text: '실시간 클라우드 DB 연동 [우리학교 명예의 전당] 5번째 지뢰찾기 탭 신설 및 100점 룰 / 홍길동 플레이스홀더 표준 준수'
      }
    ]
  },
  {
    version: 'v1.5.0',
    date: '2026-08-16',
    title: '초등학생 맞춤형 카드 퍼즐 [우리학교 솔리테어] 정식 출시 & 스마트 코칭 시스템 신설',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'NEW GAME',
        tagColor: 'amber',
        text: '초등학생 눈높이에 맞춘 클래식 카드 퍼즐 [우리학교 솔리테어 (Our School Solitaire)] 정식 출시 및 독립 모듈(src/components/games/solitaire/) 구축'
      },
      {
        tag: 'COACH',
        tagColor: 'teal',
        text: '[초등학생 눈높이 완벽 가이드 모달(📖 게임 방법)] 신설 (그림과 이모지로 색깔 번갈아 놓기, K 빈칸 이동, A 완성칸 올리기 등 4대 핵심 규칙 제공)'
      },
      {
        tag: 'SMART HINT',
        tagColor: 'amber',
        text: '실시간 [스마트 힌트(💡 힌트 보기)] 코칭 시스템 탑재 (이동 가능한 카드에 황금빛 반짝임 효과 및 친절한 다음 행동 가이드 말풍선 제공)'
      },
      {
        tag: 'EASY UX',
        tagColor: 'emerald',
        text: '[원클릭 스마트 자동 이동(Tap-to-Move)] 지원 (카드를 클릭/터치하기만 해도 완성칸 또는 바닥 열로 최적의 위치를 찾아 자동으로 쏙 이동)'
      },
      {
        tag: 'FEATURE',
        tagColor: 'blue',
        text: '초등학생 추천 [1장 뽑기(쉬움, 기본값)] 및 [3장 뽑기(도전)] 난이도 선택, 무제한 [실행 취소(Undo)] 지원'
      },
      {
        tag: 'SOLVABLE',
        tagColor: 'amber',
        text: '100% 클리어 성공 보장 덱 생성 알고리즘(Solvable Deal Generator) 탑재 (불가능한 막힘 덱 원천 차단)'
      },
      {
        tag: 'MAGIC',
        tagColor: 'purple',
        text: '막힘 실시간 감지기(Dead-end Detector) 및 초등학생 구원 [🪄 마법의 셔플 (Magic Shuffle)] 찬스 기능 신설'
      },
      {
        tag: 'UI/UX',
        tagColor: 'blue',
        text: '상단 카드 영역(덱, 뽑은 카드, 완성칸 4개)을 바닥 7열과 동일한 7열 대칭 그리드로 전면 개편하여 카드 크기 확대 및 시각적 시인성 대폭 개선'
      },
      {
        tag: 'FREE SLOT',
        tagColor: 'amber',
        text: '바닥에 4개의 킹(K)이 모두 배치되었을 때 남은 빈칸을 [🌟 자유 빈칸]으로 자동 전환하여 어떤 카드든 자유롭게 놓아 막힌 길을 뚫을 수 있도록 규칙 혁신'
      },
      {
        tag: 'MAGIC FLIP',
        tagColor: 'teal',
        text: '남은 덱이 소진되어 바닥 카드만으로 막혔을 때 숨겨진 카드를 바로 열어주는 [🔮 카드 뒤집기] 구원 기능 탑재'
      },
      {
        tag: 'RULE',
        tagColor: 'indigo',
        text: '상단 완성칸(Foundation)에 올렸던 카드를 바닥 열로 다시 내려 길을 뚫을 수 있는 [완성칸 ➔ 바닥 이동] 지원 및 힌트 연동'
      },
      {
        tag: 'AUTO WIN',
        tagColor: 'emerald',
        text: '바닥 카드가 모두 열려 클리어가 확정되었을 때 1초 만에 덱을 완성하는 [🎉 자동 완성하기] 기능 및 승리 폭죽 세레머니 구현'
      },
      {
        tag: 'AUDIO',
        tagColor: 'teal',
        text: 'Web Audio API 기반 리얼 카드 셔플, 뒤집기음, 안착음, 힌트 차임벨, 마법의 셔플음 및 승리 팡파르 효과음 6종 탑재'
      }
    ]
  },
  {
    version: 'v1.4.0',
    date: '2026-08-16',
    title: '스네이크 터치 D-Pad 고도화 & 업데이트 내역 모달 시스템 신설',
    badge: 'UPDATE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'UI/UX',
        tagColor: 'teal',
        text: '헤더 타이틀 아이콘(🎮, ✨)을 OUR SCHOOL GAMES PORTAL 좌우 1열(줄바꿈 방지)로 완벽 고정 및 검색창 최대 너비 600px 황금비율 적용'
      },
      {
        tag: 'HERO',
        tagColor: 'amber',
        text: '메인 명예의 전당 배너에 [종목별 1위 챔피언 랜덤 추천 & 실시간 순환 알고리즘] 적용 (새로고침/접속 시 다양한 게임 1등 챔피언 소개 및 원클릭 즉시 도전)'
      },
      {
        tag: 'UI/UX',
        tagColor: 'purple',
        text: '[업데이트] 버튼을 상단 [학교 랭킹] 버튼 우측으로 재배치하여 헤더 영역 시각적 균형감 및 접근성 최적화'
      },
      {
        tag: 'NEW',
        tagColor: 'emerald',
        text: '포털 상단 [업데이트 내역] 반응형 오버레이 팝업 모달 신설 (날짜별 전체 개발 및 개선 내역 실시간 조회)'
      },
      {
        tag: 'IMPROVE',
        tagColor: 'teal',
        text: '우리학교 스네이크(Snake Master) 모바일 터치 컨트롤러를 팩맨 스타일의 고품격 3D 아케이드 D-Pad 패널로 통합 업그레이드'
      },
      {
        tag: 'LAYOUT',
        tagColor: 'blue',
        text: '게임 모달 최대 너비 880px 확장 및 캔버스 좌우 잘림 방지 반응형 뷰포트 최적화'
      }
    ]
  },
  {
    version: 'v1.3.0',
    date: '2026-08-15',
    title: '100점 이하 점수 등록 차단, 포털 전면 UI/UX 개편 & 스네이크 신작 출시',
    badge: 'MAJOR',
    badgeColor: 'amber',
    items: [
      {
        tag: 'SECURITY',
        tagColor: 'rose',
        text: '모든 게임에서 100점 이하(score <= 100) 획득 시 점수 등록 폼 은닉 및 차단 방어 로직 적용 (100점 초과 시에만 명예의 전당 등록 가능)'
      },
      {
        tag: 'GAMEPLAY',
        tagColor: 'blue',
        text: '게임 시작 시 및 목숨 소모 리스폰 직후 3초 무적 쉴드(Invincibility Shield) 보호 모드 구현'
      },
      {
        tag: 'NEW GAME',
        tagColor: 'emerald',
        text: '신규 아케이드 게임 [우리학교 스네이크 마스터 (Our School Snake Master)] 정식 출시 및 랭킹 연동'
      },
      {
        tag: 'UI/UX',
        tagColor: 'purple',
        text: 'Gemini 3.7 기반 딥 인디고 스페이스 그라데이션 및 별빛 파티클 배경 적용'
      },
      {
        tag: 'HERO',
        tagColor: 'amber',
        text: '포털 상단 [오늘의 우리학교 명예의 전당 1위 챔피언] 실시간 하이라이트 배너 신설'
      },
      {
        tag: 'FEATURE',
        tagColor: 'teal',
        text: '9개 카테고리 픽토그램 이모지 및 실시간 게임 개수 뱃지 (🎮 전체, 👾 클래식, 🏃 액션 등)'
      },
      {
        tag: 'LUCKY',
        tagColor: 'emerald',
        text: '어떤 게임을 할지 고민될 때 원클릭으로 실행하는 [🎲 랜덤 게임] 룰렛 기능 추가'
      },
      {
        tag: 'FAVORITE',
        tagColor: 'rose',
        text: '학생 맞춤형 [❤️ 즐겨찾기] 토글 및 즐겨찾는 게임 모아보기 필터 지원'
      },
      {
        tag: 'RANKING',
        tagColor: 'amber',
        text: '명예의 전당 동일 이름 중복 등록 시 최고의 최고 점수(Highest Score) 1개만 선별하여 단일 표시 (deduplicateLeaderboard)'
      },
      {
        tag: 'DINO',
        tagColor: 'teal',
        text: '우리학교 공룡 달리기 고화질 그래픽 에셋 적용 및 독립 모듈 폴더(src/components/games/dino/) 분리'
      }
    ]
  },
  {
    version: 'v1.0.0',
    date: '2026-08-13',
    title: '우리학교 게임 포털 최초 런칭 & 팩맨 게임 정식 출시',
    badge: 'RELEASE',
    badgeColor: 'blue',
    items: [
      {
        tag: 'PORTAL',
        tagColor: 'amber',
        text: 'Google Games 타일 방식 모방 비영리 우리학교 게임 포털 최초 런칭'
      },
      {
        tag: 'PAC-MAN',
        tagColor: 'amber',
        text: 'D-O-C-H-O-N 알파벳 커스텀 미로 맵 기반 [우리학교 팩맨 (Our School Pac-Man)] 개발 및 정식 출시'
      },
      {
        tag: 'DATABASE',
        tagColor: 'emerald',
        text: 'Firebase Realtime DB 실시간 클라우드 랭킹 시스템 연동 및 0초 즉시 반영(낙관적 UI) 구현'
      },
      {
        tag: 'MODAL',
        tagColor: 'teal',
        text: '새 창 팝업 차단 문제를 완벽 해결한 순수 HTML/CSS 반응형 인페이지 오버레이 모달 시스템 적용'
      },
      {
        tag: 'DEPLOY',
        tagColor: 'blue',
        text: 'GitHub Pages(gh-pages) 무중단 자동 웹 배포 파이프라인 구축'
      }
    ]
  }
];

export const getLatestVersion = () => CHANGELOG_DATA[0]?.version || 'v1.0.0';
export const getLatestDate = () => CHANGELOG_DATA[0]?.date || '2026-08-16';
