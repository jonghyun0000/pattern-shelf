export const weatherUrl = 'https://api.open-meteo.com/v1/forecast?latitude=37.57&longitude=126.98&current=temperature_2m&timezone=Asia%2FSeoul'

export const guides = [
  {
    slug: 'ppt', field: 'PPT 디자인', title: '월간 성과를 슬라이드 한 장에 담기', platform: 'PowerPoint',
    goal: '같은 숫자도 제목과 강조 위치에 따라 다르게 읽힙니다. 가상의 가입 데이터를 사용해 월간 보고 슬라이드 한 장을 만듭니다.',
    needs: 'PowerPoint의 빈 16:9 슬라이드 한 장.',
    steps: [
      '제목에 결론을 씁니다. 4월 가입률 8%와 5월 가입률 12%를 비교하므로 ‘5월 가입률이 4%p 올랐다’라고 적으세요.',
      '삽입 → 차트 → 묶은 가로 막대형을 선택하세요. 범주를 4월과 5월로, 값을 0.08과 0.12로 넣습니다. 값 축과 데이터 레이블을 백분율로 지정하고 값 축 최솟값을 0으로 설정하세요.',
      '4월 막대는 회색, 5월 막대는 진한 강조색으로 바꾸고 두 막대에 값을 직접 표시하세요. 제목과 차트의 왼쪽을 맞추고 하단에 가입률의 분모와 자료 기준을 적으세요.'
    ],
    result: '두 막대가 각각 8%, 12%로 보이고, 색 없이 읽어도 어느 달이 얼마나 달라졌는지 알 수 있습니다.',
    file: '슬라이드에 붙여 넣을 원고',
    code: `5월 가입률이 4%p 올랐다

4월   8%    방문자 1,000명 중 80명 가입
5월  12%    방문자 1,000명 중 120명 가입

가입률 = 해당 월 가입자 수 ÷ 해당 월 방문자 수
자료 기준 · 설명을 위한 가상 데이터`,
    terms: ['slide-action-title', 'slide-chart-focus', 'slide-direct-label', 'slide-zero-baseline'], refs: [
      ['Microsoft · 발표 자료 만들기', 'https://support.microsoft.com/en-us/powerpoint/tips-for-creating-and-delivering-an-effective-presentation'],
      ['Duarte · 슬라이드 한 장의 핵심 메시지', 'https://www.duarte.com/blog/secrets-to-choosing-designing-unforgettable-visual-aids/']
    ]
  },
  {
    slug: 'weather', field: 'API 연동', title: '키 없이 서울 기온 읽기', platform: 'Open-Meteo',
    goal: '서울 좌표로 날씨를 요청한 뒤 응답에서 기온과 기준 시각을 꺼냅니다.',
    needs: '웹 브라우저. 내 컴퓨터에서 코드를 실행하려면 Node.js 22 이상.',
    steps: [
      '아래의 ‘서울 기온 조회’를 누르세요. Open-Meteo의 비상업용 공개 API에 서울 좌표와 기온 항목을 보냅니다.',
      '코드를 weather.mjs에 저장하고 터미널에서 node weather.mjs를 실행하세요. latitude와 longitude를 바꾸면 다른 지역도 조회할 수 있어요.',
      'HTTP 응답이 성공하면 current에서 시간·기온을, current_units에서 온도 단위를 읽습니다.'
    ],
    result: '서울 현지 시각과 기상 모델의 현재 기온 추정치가 표시됩니다.',
    file: 'weather.mjs',
    code: `const url = '${weatherUrl}'
const response = await fetch(url, { signal: AbortSignal.timeout(10000) })
if (!response.ok) throw new Error('날씨 요청 실패 · HTTP ' + response.status)

const { current, current_units } = await response.json()
console.log(current.time, current.temperature_2m, current_units.temperature_2m)`,
    terms: ['int-fetch', 'api-json'], refs: [
      ['Open-Meteo 날씨 API', 'https://open-meteo.com/en/docs'],
      ['데이터 출처와 이용 조건', 'https://open-meteo.com/en/terms']
    ]
  }, {
    slug: 'youtube', field: 'API 키·인증', title: 'API 키로 유튜브 영상 제목 읽기', platform: 'YouTube Data API',
    goal: '공개 영상의 ID를 사용해 제목을 조회합니다. API 키는 내 컴퓨터의 Node.js 프로세스에서만 읽습니다.',
    needs: 'Google Cloud 프로젝트, YouTube Data API v3 사용 설정, Node.js 22 이상.',
    steps: [
      'Google Cloud 콘솔에서 프로젝트를 선택하고 API 라이브러리에서 YouTube Data API v3를 사용 설정하세요. 사용자 인증 정보에서 API 키를 만들고 API 제한을 YouTube Data API v3로 지정하세요.',
      '새 작업 폴더의 .gitignore에 .env를 추가하세요. 같은 폴더에 .env 파일을 만들고 YOUTUBE_API_KEY= 뒤에 발급받은 키를 적으세요. React의 VITE_ 접두사가 붙은 변수는 브라우저에 공개됩니다.',
      '아래 코드를 video.mjs로 저장하고 해당 폴더에서 node --env-file=.env video.mjs를 실행하세요. 다른 공개 영상은 id 값을 바꿔 조회할 수 있어요.'
    ],
    result: '터미널에 공개 영상 제목 한 줄이 나옵니다. 403이면 API 사용 설정, 키 제한과 할당량을 확인하세요.',
    file: 'video.mjs',
    code: `const key = process.env.YOUTUBE_API_KEY
if (!key) throw new Error('YOUTUBE_API_KEY를 설정해 주세요.')

const url = new URL('https://www.googleapis.com/youtube/v3/videos')
url.searchParams.set('part', 'snippet')
url.searchParams.set('id', 'M7lc1UVf-VE')
const response = await fetch(url, {
  headers: { 'x-goog-api-key': key },
  signal: AbortSignal.timeout(10000)
})
if (!response.ok) throw new Error('YouTube 요청 실패 · HTTP ' + response.status)

const data = await response.json()
console.log(data.items[0]?.snippet?.title ?? '조회 가능한 영상이 없어요.')`,
    terms: ['cred-env', 'cred-key-restrictions'], refs: [
      ['YouTube 시작하기', 'https://developers.google.com/youtube/v3/getting-started'],
      ['영상 조회 매개변수', 'https://developers.google.com/youtube/v3/docs/videos/list'],
      ['Google API 키 전달 방법', 'https://docs.cloud.google.com/docs/authentication/api-keys-use']
    ]
  }, {
    slug: 'sheets', field: '업무 자동화', title: '시트에 첫 완료 시각 기록하기', platform: 'Google Sheets · Apps Script',
    goal: '업무의 상태를 완료로 바꾸면 옆 칸에 날짜와 시각을 한 번 기록합니다.',
    needs: '편집 권한이 있는 Google 스프레드시트.',
    steps: [
      '시트 탭의 이름을 업무로 바꾸고 1행의 A~D열에 업무명, 담당자, 상태, 첫 완료 시각을 적으세요. D열 서식을 날짜 시간으로 지정하세요.',
      '확장 프로그램 → Apps Script에서 아래 코드를 저장하세요. onEdit는 사용자가 시트를 편집할 때 이벤트를 받아 실행됩니다.',
      '업무 탭의 C2 한 칸에 완료를 입력해 보세요. 진행 중으로 되돌린 뒤 다시 완료로 입력해도 이미 기록된 D2의 첫 시각은 유지됩니다.'
    ],
    result: 'D2에 실제 편집 시각이 기록됩니다. 여러 셀을 한꺼번에 붙여 넣는 편집은 건너뜁니다.',
    file: 'Code.gs',
    code: `function onEdit(e) {
  const cell = e.range
  if (cell.getSheet().getName() !== '업무') return
  if (cell.getNumRows() !== 1 || cell.getNumColumns() !== 1) return
  if (cell.getRow() < 2 || cell.getColumn() !== 3 || e.value !== '완료') return

  const firstDoneAt = cell.offset(0, 1)
  if (firstDoneAt.isBlank()) firstDoneAt.setValue(new Date())
}`,
    terms: ['auto-edit'], refs: [
      ['Apps Script 편집 트리거', 'https://developers.google.com/apps-script/guides/triggers#onedite'],
      ['시트 범위 읽기와 쓰기', 'https://developers.google.com/apps-script/reference/spreadsheet/range']
    ]
  }, {
    slug: 'actions', field: '업무 자동화', title: '열린 이슈 목록을 매주 저장하기', platform: 'GitHub Actions',
    goal: '매주 월요일 한국 시각 오전 9시 17분에 열린 이슈를 최대 100개 조회하고 JSON 파일을 보관합니다.',
    needs: 'Issues와 Actions를 사용할 수 있고 기본 브랜치에 파일을 추가할 수 있는 GitHub 저장소.',
    steps: [
      '기본 브랜치에 .github/workflows/weekly-issues.yml 파일을 만들고 아래 내용을 저장하세요. 조회에는 GitHub가 실행마다 제공하는 읽기 권한 토큰을 사용합니다.',
      'Actions → Weekly issues → Run workflow에서 먼저 수동 실행해 보세요. 예약식 17 0 * * 1은 UTC 기준 월요일 00:17입니다. 예약 실행은 대기열에 따라 지연될 수 있어요.',
      '완료한 실행을 열고 Artifacts에서 open-issues를 내려받으세요. 압축을 풀어 open-issues.json의 번호, 제목, 수정 시각을 확인하세요.'
    ],
    result: '실행마다 결과 파일이 7일간 보관됩니다. 열린 이슈가 없을 때는 빈 배열 []이 저장됩니다.',
    file: '.github/workflows/weekly-issues.yml',
    code: `name: Weekly issues
on:
  workflow_dispatch:
  schedule:
    - cron: '17 0 * * 1'

permissions:
  contents: read
  issues: read

jobs:
  snapshot:
    runs-on: ubuntu-latest
    steps:
      - name: Read open issues
        env:
          GH_TOKEN: \${{ secrets.GITHUB_TOKEN }}
        run: >
          gh issue list --repo "$GITHUB_REPOSITORY"
          --state open --limit 100 --json number,title,updatedAt
          > open-issues.json
      - uses: actions/upload-artifact@v7
        with:
          name: open-issues
          path: open-issues.json
          retention-days: 7`,
    terms: ['auto-schedule', 'cred-scope'], refs: [
      ['GitHub Actions 예약 실행', 'https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule'],
      ['워크플로에서 GitHub CLI 사용', 'https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-github-cli'],
      ['결과 파일 보관 옵션', 'https://github.com/actions/upload-artifact#usage']
    ]
  }
]
