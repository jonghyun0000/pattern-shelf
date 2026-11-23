const stripeKeys = { label: 'Stripe · API keys', url: 'https://docs.stripe.com/keys' }
const oauth = (section, name) => ({ label: 'IETF · OAuth 2.0 ' + name, url: 'https://datatracker.ietf.org/doc/html/rfc6749#section-' + section })

const entries = [
  {
    id: 'cred-secret-key', name: '비밀 API 키', en: 'Secret API Key',
    description: '서비스가 서버의 요청을 인증할 때 쓰는 비밀값. 가진 사람이 키에 부여된 권한을 사용할 수 있습니다.',
    usage: 'Stripe 결제 내역은 내 서버에서 키로 조회합니다. 대시보드에 로그인한 사람에게 어느 내역을 보여 줄지는 내 서버가 별도로 확인해요.',
    prompt: '주문 상세 화면에서 내 서버에 결제 상태를 요청하게 해 줘. 서버가 주문 소유자를 확인한 뒤 서버에 보관한 Stripe 키로 결제 상태만 읽어 반환해 줘.',
    keywords: ['시크릿 키', '시크릿키', '비밀키', '서버 키', 'API Key', 'secret key', 'sk_test', 'sk_live'], source: stripeKeys,
  },
  {
    id: 'cred-publishable-key', name: '공개용 API 키', en: 'Publishable Key',
    description: '서비스가 브라우저나 앱에 포함하도록 설계한 키. 공개해도 되는 값과 실행할 수 있는 기능은 서비스마다 다릅니다.',
    usage: 'Stripe.js를 초기화할 때 Stripe가 발급한 공개용 키를 전달합니다. 고객 목록처럼 서버 권한이 필요한 작업에는 별도의 인증이 필요해요.',
    prompt: 'Stripe 결제 화면에서 공개용 키로 Stripe.js를 초기화해 줘. 서버 전용 키는 결제 세션을 만드는 서버 함수에서만 읽도록 나눠 줘.',
    keywords: ['퍼블리셔블 키', '퍼블릭 키', '공개키', '프론트 키', 'pk_live', 'pk_test', 'Stripe.js'], source: stripeKeys,
  },
  {
    id: 'cred-restricted-key', name: '제한된 API 키', en: 'Restricted API Key',
    description: '전체 계정 권한 대신 지정한 리소스와 작업만 허용하도록 발급하는 서버용 API 키.',
    usage: 'Stripe 고객 명단을 읽는 보고서에는 Customers 읽기 권한만 줍니다. 고객을 추가하거나 수정할 권한은 보고서 실행에 필요하지 않아요.',
    prompt: '고객 이름을 읽는 Stripe 보고서에 필요한 제한 키 권한을 정리해 줘. Customers를 Read로 두고 다른 리소스는 None으로 시작해 줘.',
    keywords: ['리스트릭티드 키', '권한 제한 키', '최소 권한', '읽기 전용', 'read only', 'rk_test', 'rk_live'], source: stripeKeys,
  },
  {
    id: 'cred-test-live', name: '테스트 키와 운영 키', en: 'Test and Live Keys',
    description: '같은 서비스의 연습 환경과 실제 운영 환경을 구분하는 API 키. 키를 발급한 환경에 따라 접근할 데이터가 달라집니다.',
    usage: 'Stripe 샌드박스에서 만든 고객을 조회하려면 그 샌드박스의 키를 씁니다. 운영 환경에서는 운영 계정의 고객 ID와 키를 짝지어요.',
    prompt: 'Stripe 샌드박스와 운영 설정을 분리해 줘. 테스트용 고객 ID와 운영 키를 섞었을 때 어떤 항목을 확인해야 하는지도 적어 줘.',
    keywords: ['샌드박스', '테스트 모드', '라이브 모드', '운영 환경', '개발키', '실결제', 'sandbox'], source: { label: 'Stripe · Sandboxes', url: 'https://docs.stripe.com/sandboxes' },
  },
  {
    id: 'cred-fine-grained-pat', name: '세분화된 개인 액세스 토큰', en: 'Fine-grained Personal Access Token',
    description: 'GitHub에서 사용자를 대신해 API를 호출할 때, 저장소와 작업별로 권한을 좁혀 발급하는 개인 토큰.',
    usage: '개인 스크립트가 특정 비공개 저장소에 이슈를 등록한다면 그 저장소를 선택하고 Issues 쓰기를 부여합니다. 토큰은 발급자 본인의 권한 안에서 작동해요.',
    prompt: '내 비공개 저장소 하나에 이슈를 등록하는 개인 스크립트의 GitHub 인증 설정을 설명해 줘. 토큰 대상 저장소, Issues 쓰기 권한, 만료일 설정을 포함해 줘.',
    keywords: ['깃허브 토큰', '개인용 액세스 토큰', 'PAT', 'fine grained PAT', '퍼스널 액세스 토큰', '개인 접근 토큰'], source: { label: 'GitHub · Managing your personal access tokens', url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#creating-a-fine-grained-personal-access-token' },
  },
  {
    id: 'cred-access-token', name: '액세스 토큰', en: 'OAuth Access Token',
    description: '앱이 보호된 API에 제시하는 자격 증명. 승인된 권한 범위와 유효기간에 따라 요청을 처리할 수 있습니다.',
    usage: '캘린더 앱은 부여받은 일정 읽기 권한으로 목록을 가져옵니다. 만료 응답이 오면 지원되는 갱신 절차를 거치거나 사용자에게 다시 연결을 요청해요.',
    prompt: '일정 API를 읽는 앱에서 유효한 액세스 토큰과 만료된 토큰의 응답 흐름을 나눠 줘. 토큰 값은 화면과 로그에서 제외해 줘.',
    keywords: ['접근 토큰', '액세스토큰', 'access token', '인가', '만료 시간', 'OAuth2'], source: oauth('1.4', 'Access Token'),
  },
  {
    id: 'cred-refresh-token', name: '리프레시 토큰', en: 'OAuth Refresh Token',
    description: '앱이 인증 서버에서 새 액세스 토큰을 발급받을 때 쓰는 자격 증명. 제공자가 해당 흐름을 지원할 때 발급됩니다.',
    usage: '예약 발송 서버가 만료된 액세스 토큰을 갱신할 때 씁니다. 갱신 요청에서 새 리프레시 토큰도 받았다면 기존 값을 새 값으로 교체해요.',
    prompt: '예약 발송 서버에서 리프레시 토큰을 제공자의 토큰 엔드포인트에만 보내도록 설계해 줘. 갱신이 취소된 경우에는 계정 재연결 상태로 바꿔 줘.',
    keywords: ['갱신 토큰', '리프레시토큰', '토큰 재발급', '재인증', 'refresh_token'], source: oauth('6', 'Refreshing an Access Token'),
  },
  {
    id: 'cred-client-id', name: '클라이언트 ID와 시크릿', en: 'Client ID and Client Secret',
    description: 'OAuth 앱의 등록 정보를 가리키는 공개 식별자와, 비밀을 보관할 수 있는 앱이 자신의 신원을 증명하는 데 쓰는 값.',
    usage: '로그인 동의 화면으로 이동할 때 client_id로 앱을 알립니다. 기밀 클라이언트가 서버에서 인증할 때 쓸 client_secret은 사용자의 브라우저에 보내지 않아요.',
    prompt: '서버가 있는 웹앱의 OAuth 로그인 과정을 그려 줘. 동의 화면에 전달되는 client_id와 서버에서 토큰을 교환할 때 쓰는 client_secret 위치를 표시해 줘.',
    keywords: ['클라이언트 아이디', '앱 ID', 'client_id', 'client_secret', '클라이언트 비밀번호', 'OAuth 앱 등록'], source: oauth('2.2', 'Client Identifier'),
  },
  {
    id: 'cred-service-account', name: '서비스 계정', en: 'Service Account',
    description: '사용자 로그인 없이 프로그램이나 작업에 독립된 신원과 권한을 부여하는 계정.',
    usage: '야간 보고 작업에 전용 Google Cloud 서비스 계정을 연결하고 자료가 든 버킷의 조회 역할을 부여합니다. 담당자가 바뀌어도 같은 작업 신원으로 실행돼요.',
    prompt: '야간 집계 작업을 사람의 로그인 없이 실행하게 해 줘. 작업 전용 서비스 계정을 실행 환경에 연결하고 원본 버킷의 조회 역할만 부여해 줘.',
    keywords: ['서비스계정', '봇 계정', '작업 계정', '기계 계정', 'IAM', '비대화형 인증'], source: { label: 'Google Cloud · Service accounts overview', url: 'https://docs.cloud.google.com/iam/docs/service-account-overview' },
  },
  {
    id: 'cred-federation', name: '워크로드 아이덴티티 연동', en: 'Workload Identity Federation',
    description: '클라우드가 외부 실행 환경에서 발급한 신원 증명을 검증한 뒤 그 작업에 임시 자격 증명을 내주는 방식.',
    usage: '배포 작업이 보낸 OIDC 증명의 발급자와 대상, 저장소·브랜치 조건을 확인합니다. 신뢰 대상으로 설정한 작업만 제한된 시간 동안 클라우드 자원을 사용해요.',
    prompt: 'GitHub Actions 배포 작업과 Google Cloud 간 OIDC 신뢰 설정을 설명해 줘. 발급자와 대상, 허용할 저장소와 브랜치, 배포에 필요한 역할을 구분해 줘.',
    keywords: ['워크로드 신원 연합', '워크로드 ID 제휴', 'OIDC', '신원 연동', '단기 자격 증명', 'GitHub Actions', 'WIF'], source: { label: 'Google Cloud · Workload Identity Federation', url: 'https://docs.cloud.google.com/iam/docs/workload-identity-federation' },
  },
  {
    id: 'cred-scope', name: 'OAuth 스코프', en: 'OAuth Scope',
    description: 'OAuth 앱이 어떤 종류의 접근을 요청하고 승인받았는지 나타내는 범위. 서비스마다 범위를 표현하는 값이 다릅니다.',
    usage: '일정 열람 앱은 Google Calendar의 calendar.events.readonly 범위로 시작합니다. 사용자가 일정을 편집해야 할 때만 더 넓은 범위의 동의를 요청해요.',
    prompt: 'Google Calendar 일정 열람 기능에 필요한 최소 스코프를 알려 줘. 일정 수정 기능을 추가할 때 필요한 범위와 추가 동의 절차도 표시해 줘.',
    keywords: ['스콥', '권한 범위', '접근 범위', 'OAuth 동의', 'API scope', '읽기 쓰기'], source: { label: 'Google Calendar · Choose API scopes', url: 'https://developers.google.com/workspace/calendar/api/auth' },
  },
  {
    id: 'cred-role', name: 'IAM 역할과 권한', en: 'IAM Roles and Permissions',
    description: '권한은 가능한 작업 하나를, 역할은 여러 권한을 모은 단위를 뜻합니다. 역할을 특정 자원에서 사용자나 서비스 계정에 부여합니다.',
    usage: 'Google Cloud Storage에 새 백업만 쌓을 계정에는 해당 버킷의 Object Creator 역할을 줍니다. 이 역할로는 기존 파일을 읽거나 덮어쓸 수 없어요.',
    prompt: 'Google Cloud Storage 백업 계정의 역할을 선택해 줘. 새 파일만 올리는 경우와 기존 파일을 조회하는 경우에 필요한 역할을 각각 제시해 줘.',
    keywords: ['역할 기반 접근 제어', 'RBAC', 'IAM role', 'permission', '뷰어', '객체 생성자', '버킷 권한'], source: { label: 'Google Cloud · IAM roles for Cloud Storage', url: 'https://docs.cloud.google.com/storage/docs/access-control/iam-roles' },
  },
  {
    id: 'cred-rotation', name: 'API 키 교체', en: 'API Key Rotation',
    description: '새 키를 발급하고 이를 사용하는 앱을 전환한 뒤 이전 키의 사용을 종료하는 절차.',
    usage: '정기 교체 때 두 키가 잠시 유효할 수 있는 서비스라면 새 키를 먼저 배포합니다. 새 키의 요청 성공을 확인하고 기존 키의 유효기간을 끝내요.',
    prompt: 'Stripe 서버 키 정기 교체 순서를 써 줘. 기존 키의 만료 예약, 서버에 새 키 배포, 새 키로 요청 확인, 기존 키 종료를 포함해 줘.',
    keywords: ['키 로테이션', '비밀키 교체', '키 순환', '키 회전', '키 폐기', 'rotate key'], source: { label: 'Stripe · Rotate an API key', url: 'https://docs.stripe.com/keys#rotate-an-api-key' },
  },
  {
    id: 'cred-env', name: '환경 변수와 키 노출', en: 'Environment Variables and Client Exposure',
    description: '환경 변수는 코드 밖에서 설정값을 전달하는 방법입니다. 프런트엔드 빌드에 넣은 값은 최종 브라우저 코드에서 읽을 수 있어요.',
    usage: 'Vite의 기본 설정에서 VITE_로 시작하는 변수는 클라이언트 코드에서 쓸 수 있습니다. 비밀 키는 서버 환경에서만 사용하고 React에는 필요한 결과만 보내요.',
    prompt: 'React와 Vite 프로젝트에서 결제 API의 비밀 키를 서버 환경으로 옮겨 줘. 브라우저에는 공개용 키만 전달하고 비밀 키가 빌드 결과에 포함되지 않는지 확인해 줘.',
    keywords: ['환경변수', '.env', 'VITE_', '번들', '클라이언트 노출', '프론트엔드 키', '서버 환경'], source: { label: 'Vite · Env Variables and Modes', url: 'https://vite.dev/guide/env-and-mode#env-variables' },
  },
  {
    id: 'cred-key-restrictions', name: 'API 키 사용처 제한', en: 'API Key Restrictions',
    description: 'API 키를 쓸 수 있는 앱·웹사이트와 그 키로 호출할 수 있는 API를 발급 서비스에서 정하는 설정.',
    usage: 'Google Maps 브라우저 키에는 허용할 웹사이트와 Maps JavaScript API를 함께 지정합니다. 다른 서비스가 발급한 키는 해당 서비스의 공개·제한 정책을 확인해요.',
    prompt: 'Google Maps JavaScript API용 브라우저 키 설정을 정리해 줘. 허용할 사이트와 API를 지정하고 두 조건이 각각 어긋나는 경우도 보여 줘.',
    keywords: ['리퍼러 제한', '레퍼러 제한', '도메인 제한', 'HTTP referrer', 'API 허용 목록', '애플리케이션 제한'], source: { label: 'Google Cloud · Adding restrictions to API keys', url: 'https://docs.cloud.google.com/api-keys/docs/add-restrictions-api-keys' },
  },
  {
    id: 'cred-bearer', name: '베어러 토큰 인증', en: 'Bearer Authentication',
    description: '토큰을 소지한 쪽이 권한을 사용할 수 있는 인증 방식. 일반적으로 HTTPS 요청의 Authorization 헤더에 Bearer와 토큰을 함께 넣습니다.',
    usage: '제공자 문서가 Bearer 인증을 요구하면 유효한 토큰 앞에 Bearer와 공백을 붙입니다. 요청 로그에는 헤더에 담긴 실제 토큰 값을 남기지 않아요.',
    prompt: 'Bearer 인증이 필요한 API의 요청 예시를 만들어 줘. HTTPS와 Authorization 헤더를 쓰고 실제 토큰 자리는 예시 값으로 표시해 줘.',
    keywords: ['베어러', '베어러 인증', 'Authorization 헤더', '인증 헤더', 'Bearer Token', '인증 방식'], source: { label: 'IETF · Bearer Authorization Header', url: 'https://datatracker.ietf.org/doc/html/rfc6750#section-2.1' },
  },
]

export const credentialTerms = entries.map(entry => ({ ...entry, kind: entry.id, category: 'API 키·인증' }))
