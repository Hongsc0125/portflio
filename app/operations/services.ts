import type { Photo } from "../modal/PhotoViewer";
export const serviceSlugs = ["kkaetery", "score2"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];
export type Incident = {
  date: string;
  category: string;
  title: string;
  issue: string;
  analysis: string;
  fix: string;
  result: string;
  chart?: [
    title: string,
    caption: string,
    max: number,
    rows: [label: string, value: number, text: string][],
  ];
  metrics?: [label: string, value: string][];
  photos?: number[];
};
type Service = {
  title: string;
  label: string;
  intro: string;
  stack: string[];
  featured: string;
  description: string;
  source: string;
  photos: Photo[];
  /** Indexes into photos for the PC window and phone on the cover. */
  cover: { desktop: number; mobile: number; address?: string };
  cases: Incident[];
};
export const services: Record<ServiceSlug, Service> = {
  kkaetery: {
    title: "깹터기",
    label: "도깨비의세계 · 전투 및 사냥 분석",
    intro:
      "게임 화면에서 전투와 사냥 결과를 실시간으로 확인하고, 웹에서 스킬별 피해량과 획득 아이템을 다시 보는 서비스입니다. Windows 앱과 웹, 저장 API, 실시간 세션 서버를 함께 운영합니다.",
    stack: [
      "Rust",
      "Tokio",
      "Python",
      "SQLite",
      "PostgreSQL",
      "Tauri",
      "Vue 3",
    ],
    featured: "운영 서버 메모리 21.3 → 7.0 GB",
    description:
      "Rust 서버의 힙을 분석해 완료된 작업이 쌓이는 원인을 찾았습니다. 회수 로직을 수정하고 약 2,400개 세션을 순차 이관했습니다.",
    source:
      "깹터기 1.0.75와 1.0.76 배포본을 브라우저에서 실행해 캡처했습니다. 사용자 안내서의 익명 예시 데이터에 가방과 아이템 등 최신 항목을 테스트 값으로 채웠습니다.",
    photos: [
      {
        src: "/portfolio/kkaetery/meter-stats.png",
        caption: "웹 미터기 · DPS와 공격·방어 판정",
        width: 1704,
        height: 1088,
      },
      {
        src: "/portfolio/kkaetery/meter-overlay.png",
        caption: "측정 오버레이 · 전투와 사냥 통계",
        width: 623,
        height: 1233,
      },
      {
        src: "/portfolio/kkaetery/meter-home.png",
        caption: "1.0.75 · 체력과 측정 지역",
        width: 2070,
        height: 605,
      },
      {
        src: "/portfolio/kkaetery/meter-skills.png",
        caption: "스킬별 피해량과 기여도",
        width: 1680,
        height: 891,
      },
      {
        src: "/portfolio/kkaetery/meter-detail.png",
        caption: "천벌 · 타격 및 판정 상세",
        width: 660,
        height: 912,
      },
      {
        src: "/portfolio/kkaetery/meter-hunt.png",
        caption: "본인 처치와 시간당 보상, 가방 잔여 칸",
        width: 1680,
        height: 1149,
      },
      {
        src: "/portfolio/kkaetery/meter-items.png",
        caption: "아이템별 누적 획득량",
        width: 1611,
        height: 416,
      },
      {
        src: "/portfolio/kkaetery/meter-recent-items.png",
        caption: "최근 획득 순서와 아이템 등급",
        width: 1611,
        height: 416,
      },
      {
        src: "/portfolio/kkaetery/meter-graph.png",
        caption: "측정 시간별 DPS 추이",
        width: 1680,
        height: 365,
      },
      {
        src: "/portfolio/kkaetery/meter-recent.png",
        caption: "최근 타격 · 대상과 피해량",
        width: 1680,
        height: 1004,
      },
      {
        src: "/portfolio/kkaetery/meter-targets.png",
        caption: "공격자 순위와 개별 타겟",
        width: 1680,
        height: 827,
      },
      {
        src: "/portfolio/kkaetery/meter-timer.png",
        caption: "DPS·사냥 자동 저장 타이머",
        width: 375,
        height: 333,
      },
      {
        src: "/portfolio/kkaetery/meter-compact.png",
        caption: "사냥 통계를 접은 오버레이",
        width: 570,
        height: 732,
      },
      {
        src: "/portfolio/kkaetery/meter-light.png",
        caption: "화이트 테마 · 오버레이",
        width: 638,
        height: 1233,
      },
      {
        src: "/portfolio/kkaetery/meter-review.png",
        caption: "화이트 테마 · 전투 분석과 스킬 표",
        width: 1704,
        height: 2007,
      },
      {
        src: "/portfolio/kkaetery/meter-web.png",
        caption: "1.0.76 · PC 웹 미터기",
        width: 1776,
        height: 1110,
      },
      {
        src: "/portfolio/kkaetery/meter-mobile.png",
        caption: "1.0.76 · 모바일 웹의 사냥 통계",
        width: 780,
        height: 1600,
      },
    ],
    cover: { desktop: 15, mobile: 16, address: "kkab-dps.xyz/meter" },
    cases: [
      {
        date: "2026.11.22",
        category: "Tokio 메모리 누수",
        title: "4,000개 연결로 재현한 Rust 서버의 메모리 누수",
        issue:
          "접속이 줄어드는 밤에도 서버 메모리 사용량이 시간당 350~400MB씩 늘었습니다. 28시간 만에 API가 메모리 기준치 7GiB를 넘었고, 저장 상태 조회를 비롯한 요청들이 시간 안에 끝나지 않았습니다.",
        analysis:
          "힙에서 Tokio 작업과 JoinSet 항목이 짝을 이뤄 반복되는 패턴을 발견했습니다. 연결마다 작업을 하나씩 만들지만, 새 연결을 받는 분기와 완료 작업을 회수하는 분기가 경쟁하면서 평균 두 연결당 하나만 회수되고 있었습니다. 요청량으로 추산한 잔여 작업의 크기도 실제 힙 사용량과 비슷했습니다.",
        fix: "HTTP와 WebSocket 모두 새 연결을 받기 전에 try_join_next()로 끝난 작업을 전부 회수하도록 수정했습니다. 장시간 유지되는 세션 약 2,400개는 새 프로세스를 먼저 띄운 뒤 5초마다 5개씩 재연결해 접속이 한꺼번에 몰리지 않도록 했습니다.",
        result:
          "4,000개 연결을 처리하는 회귀 테스트에서 남은 작업이 1,200~2,800개에서 최대 4개로 줄었습니다. 운영 환경에서는 API와 보조 프로세스를 교체하고 세션 이관을 마친 직후 서버 전체 메모리 사용량이 21.3GB에서 7.0GB로 내려갔습니다.",
        chart: [
          "서버 전체 메모리 사용량",
          "운영 서버 24GB 기준 · 프로세스 교체 및 세션 이관 시점별 관측값",
          24,
          [
            ["장애 시점", 21.3, "21.3 GB"],
            ["API 등 교체", 10.4, "10.4 GB"],
            ["세션 이관 후", 7, "7.0 GB"],
          ],
        ],
      },
      {
        date: "2026.11.19",
        category: "저장 큐 병목",
        title: "DB 연결은 남는데 저장 상태 조회가 503을 반환한 이유",
        issue:
          "저장 요청 처리 슬롯 16개와 대기열 128개가 모두 찼지만 PostgreSQL에서 사용 중인 저장용 연결은 0개였습니다. 오류 직전 요청 1만 건 중 HTTP 503 응답 156건을 확인하니 153건이 저장 상태 조회였습니다.",
        analysis:
          "상태 조회가 업로드 파일 쓰기와 같은 SQLite 큐 스레드를 기다리고 있었습니다. 이 스레드를 30초간 추적한 결과, 디스크 반영을 기다리는 fsync 호출이 638회로 총 14.7초를 차지했습니다.",
        fix: "진행 중인 작업을 메모리에 색인해 접수 직후의 반복 조회가 디스크 큐에 접근하지 않도록 했습니다. 재시작 때 색인을 복원하고 오래된 항목은 DB와 큐를 다시 조회합니다. 업로드 파일 준비는 별도 스레드로 옮기고, 최대 64건을 SQLite WAL 트랜잭션 하나로 묶어 개별 작업의 실패는 SAVEPOINT로 격리했습니다.",
        result:
          "조회 경로를 분리하고 대기열을 확대한 전후 각 8분 동안 저장 상태 조회의 503은 3,201건에서 0건으로 줄었습니다. 재시작 직후 10초간 발생한 502는 별도 집계했습니다. 이어 쓰기 경로를 개선한 뒤 큐 스레드의 30초당 fsync 대기 시간은 7.0초로 줄었습니다.",
        chart: [
          "저장 큐 스레드의 디스크 동기화 대기 시간",
          "단계별 운영 추적 30초 동안의 fsync 누적 시간",
          30,
          [
            ["변경 전", 14.7, "14.7초"],
            ["일괄 커밋", 10.1, "10.1초"],
            ["WAL 적용", 7, "7.0초"],
          ],
        ],
      },
      {
        date: "2026.11.07",
        category: "비동기 저장과 멱등성",
        title: "저장 응답이 끊겨도 작업을 중복 실행하지 않도록 설계",
        issue:
          "전투 기록이나 랭킹을 올릴 때 서버가 요청을 접수한 뒤에도 실제 저장까지 시간이 걸렸습니다. 앱이 접수를 완료로 판단하면 원본을 너무 일찍 지울 수 있고, 응답을 받지 못해 요청을 다시 보내면 같은 기록을 두 번 처리할 수 있었습니다.",
        analysis:
          "앱과 서버가 각각 다른 시점에 종료될 수 있었습니다. 특히 DB 반영은 끝났지만 큐 파일을 정리하기 전에 서버가 멈추면, 재시작한 작업자는 남아 있는 파일만 보고 처리 여부를 알 수 없었습니다.",
        fix: "앱은 전송 전에 작업 ID와 본문을 로컬에 보관하고, 서버는 디스크 큐에 접수한 뒤 HTTP 202와 조회용 영수증을 반환합니다. 같은 ID와 본문으로 재시도하면 기존 작업을 돌려주고, 본문이 다르면 거절합니다. 서버는 실제 데이터와 완료 상태를 PostgreSQL의 같은 트랜잭션에 기록하고, 앱은 재시작 뒤에도 완료를 확인한 변경분만 정리합니다.",
        result:
          "격리한 PostgreSQL 환경에서 테스트 60건이 통과했습니다. 테스트 서버와 운영 서버에 합성 요청을 보내 새 앱의 접수·완료 조회, 구버전의 재요청, 잘못된 영수증 거절까지 확인했습니다.",
      },
    ],
  },
  score2: {
    title: "스코어2",
    label: "마비노기 모바일 · 전투 분석 및 타이머",
    intro:
      "마비노기 모바일에서 전투 기여도를 분석하고, 스킬 효과의 남은 시간과 중첩 수를 게임 위에 표시하는 Windows 앱입니다. 한국과 대만의 업데이트 주기에 맞춰 지역별 데이터와 랭킹 서비스를 관리합니다.",
    stack: ["Rust", "Tauri 2", "Vue 3", "Kotlin", "Spring Boot", "PostgreSQL"],
    featured: "요청 32건을 카탈로그 생성 한 번으로 처리",
    description:
      "재접속 때 DB 연결 풀이 고갈돼 같은 요청끼리 결과를 공유하도록 바꿨습니다. 16개 스레드로 동시에 요청하는 테스트에서 검증했습니다.",
    source:
      "스코어2 2.2.39의 DPS 화면에 한국·대만 전투 기록을 불러와 캡처했습니다. 모바일 화면은 같은 기록을 웹 공유 페이지에서 연 모습입니다. 플레이어 식별 정보는 제외했고, 게임 연결과 앱 통신은 테스트 환경에서 모의했습니다.",
    photos: [
      {
        src: "/portfolio/score2/kr-main.png",
        caption: "한국 · 데스펠 DPS 측정 화면",
        width: 1680,
        height: 1229,
      },
      {
        src: "/portfolio/score2/tw-main.png",
        caption: "대만 · 4개 대상의 전투 측정 화면",
        width: 1680,
        height: 1229,
      },
      {
        src: "/portfolio/score2/kr-summary.png",
        caption: "15초 전투 · 누적 피해와 공격 판정",
        width: 1542,
        height: 554,
      },
      {
        src: "/portfolio/score2/kr-skills.png",
        caption: "스킬별 피해 기여도와 사용 횟수",
        width: 1542,
        height: 495,
      },
      {
        src: "/portfolio/score2/kr-graph.png",
        caption: "DPS 그래프 · 선택한 버프의 적용 구간",
        width: 1511,
        height: 836,
      },
      {
        src: "/portfolio/score2/kr-unguarded.png",
        caption: "무방비 구간의 스킬별 피해",
        width: 1542,
        height: 467,
      },
      {
        src: "/portfolio/score2/kr-blessing.png",
        caption: "밤의 축복 구간의 피해 분석",
        width: 1542,
        height: 536,
      },
      {
        src: "/portfolio/score2/kr-buffs.png",
        caption: "시전 버프의 지속 시간과 적용 비율",
        width: 1542,
        height: 1235,
      },
      {
        src: "/portfolio/score2/tw-white.png",
        caption: "화이트 서큐버스 선택 · 기여도 68.8%",
        width: 1632,
        height: 1010,
      },
      {
        src: "/portfolio/score2/tw-black.png",
        caption: "블랙 서큐버스 선택 · 기여도 13.0%",
        width: 1632,
        height: 842,
      },
      {
        src: "/portfolio/score2/tw-flow.png",
        caption: "3분 37초 전투 · 누적 피해와 DPS",
        width: 1602,
        height: 311,
      },
      {
        src: "/portfolio/score2/tw-graph.png",
        caption: "두 버프의 적용 시점과 피해 추이",
        width: 1568,
        height: 836,
      },
      {
        src: "/portfolio/score2/tw-skills.png",
        caption: "대만 · 19개 스킬의 피해 내역",
        width: 1602,
        height: 951,
      },
      {
        src: "/portfolio/score2/tw-phase.png",
        caption: "두 번째 무방비 구간 상세",
        width: 1602,
        height: 260,
      },
      {
        src: "/portfolio/score2/tw-range.png",
        caption: "그래프에서 전투 구간 선택",
        width: 1632,
        height: 1010,
      },
      {
        src: "/portfolio/score2/kr-mobile.png",
        caption: "모바일 웹 · 전투 기록 공유 페이지",
        width: 780,
        height: 1600,
      },
    ],
    cover: { desktop: 0, mobile: 15 },
    cases: [
      {
        date: "2026.12.17 – 20",
        category: "DB 연결 풀 고갈",
        title: "재접속이 몰려도 카탈로그를 한 번만 생성하도록 변경",
        issue:
          "서버 재시작 직후 수십 개의 앱이 동시에 접속하면 DB 연결 풀이 고갈됐습니다. 앱에서 사용하는 스킬·장비 목록을 내려주는 요청과 서버 초기화 작업이 같은 연결 풀을 두고 경쟁했습니다.",
        analysis:
          "연결마다 같은 한국·대만 데이터를 DB에서 다시 읽어 카탈로그를 만들었습니다. 캐시를 추가해도 비어 있는 첫 순간에 모든 요청이 동시에 생성을 시작하면 부하는 그대로입니다. 서버 초기화 또한 요청을 받기 시작한 뒤 약 130차례의 개별 DB 작업을 수행했습니다.",
        fix: "캐시 키마다 첫 요청만 카탈로그를 만들고, 나머지는 잠금을 얻은 뒤 캐시를 다시 확인해 같은 결과를 공유하도록 했습니다. 결과는 60초간 재사용합니다. 초기 데이터 준비는 Tomcat이 요청을 받기 전으로 옮기고 한 트랜잭션으로 묶어 연결 하나로 끝내도록 했습니다.",
        result:
          "16개 스레드에서 요청 32건을 보낸 동시성 테스트로 모두 같은 객체를 받고 한국·대만의 스킬 조회가 각각 한 번만 실행되는 것을 확인했습니다. 가상 시계로 만료 직전과 직후를 비교했고, 초기화 테스트에서는 한 번의 커밋과 실패 시 전체 롤백을 검증했습니다.",
        metrics: [
          ["테스트 요청", "32건"],
          ["카탈로그 생성", "1회"],
          ["캐시 유효 시간", "60초"],
        ],
      },
      {
        date: "2026.07.08",
        category: "Rust 교착 상태",
        title: "던전 재도전 때 간헐적으로 멈춘 전투 측정기",
        issue:
          "던전에 다시 들어가면 가끔 DPS와 보스 체력 표시가 동시에 멈추고 초기화 버튼도 반응하지 않았습니다. 프로세스는 살아 있었지만 CPU 사용률은 약 1%였고, 스레드 22개가 모두 대기 상태였습니다.",
        analysis:
          "재입장하면 캐릭터 ID가 바뀌어 이전 상태를 새 ID에 연결합니다. Rust의 동시성 자료구조인 DashMap에서 이전 키의 읽기 잠금을 쥔 채 새 키에 쓰기를 시도했습니다. 두 키가 같은 잠금 구역에 배정될 때만 스레드가 자신이 쥔 잠금을 기다려 멈췄습니다.",
        fix: "기존 상태를 가리키는 Arc만 복제한 뒤 읽기 잠금을 먼저 해제했습니다. 이후 새 ID에 상태가 없을 때만 연결해 이미 수신한 상태도 덮어쓰지 않도록 했습니다.",
        result:
          "서로 다른 ID 5,000쌍으로 상태 이관을 반복하고 매번 새 ID에서 상태를 읽을 수 있는지 검사하는 회귀 테스트를 추가했습니다. 개발 빌드에는 교착 상태를 3초마다 감지해 관련 스레드의 호출 경로를 남기는 진단 기능을 넣었습니다.",
      },
      {
        date: "2026.09.16",
        category: "랭킹 데이터 복구",
        title: "잘못 분류된 랭킹 937건을 전투 기록으로 복구",
        issue:
          "던전 안에서 무기를 바꿔 직업이 달라져도 랭킹에는 입장 당시 직업이 남았습니다. 직업 전환을 새 기록에 반영하도록 고친 뒤에도 이미 등록된 기록 중 어떤 항목을 수정할지 판단해야 했습니다.",
        analysis:
          "실제 전투에서 쓴 스킬에 주목했습니다. 스킬 이름에서 확인한 직업과 사용 기록의 직업 분포를 교차 검증하니 두 근거가 모두 있는 369종에서 불일치가 없었습니다. 20건 이상 등장하고 한 직업의 비중이 90% 이상인 스킬만 판정에 사용했습니다.",
        fix: "직업을 판별할 수 있는 스킬이 전체 피해의 절반 이상이고, 그중 한 직업의 기여도가 80% 이상일 때만 수정했습니다. 변경 전후 값을 백업하고, 분석 이후 값이 바뀌지 않은 행만 조건부 갱신했습니다. 원본 전투 기록은 보존하고 랭킹의 직업 필드만 바꿨습니다.",
        result:
          "937건을 백업하고 대상 937건 모두에 변경을 적용했습니다. 근거가 부족한 4,853건은 원래 값을 유지했습니다. 교정한 데이터로 스킬 분류를 다시 만들고 같은 기준을 재적용했을 때 추가 수정 대상은 0건이었습니다.",
        metrics: [
          ["교정 완료", "937건"],
          ["근거 부족으로 유지", "4,853건"],
          ["재검사 추가 대상", "0건"],
        ],
        photos: [3, 12],
      },
    ],
  },
};
