const source = (label, url) => ({ label, url })
const guide = source('Jarle Leirpoll · Premiere 색보정 실전', 'https://blog.frame.io/2024/08/25/complete-2024-premiere-pro-color-correction-guide/')
const scopes = source('Charles Haine · 컬러리스트의 스코프 활용', 'https://blog.frame.io/2023/09/18/when-to-use-color-scopes-and-when-not-to/')
const dynamics = source('Griffin Brown · 다이내믹 프로세서 비교', 'https://www.izotope.com/community/blog/audio-dynamics-101-compressors-limiters-expanders-and-gates')
const izotope = (author, title, slug) => source(author+' · '+title,'https://www.izotope.com/community/blog/'+slug)
const audacity = (title, slug) => source('Audacity · '+title,'https://www.audacityteam.org/manual/effects/'+slug+'/')

const color = [
  ['white-balance','화이트 밸런스','White Balance','조명 때문에 중성 물체에 묻은 색 기운을 바로잡는 보정.','푸른빛이 도는 설경에서 흰 벽이 중립색에 가까워지는지 보세요. 기준점이 될 부분을 정하면 눈의 적응에 덜 흔들려요.','차갑게 찍힌 장면의 흰 벽을 기준으로 채널 균형을 보정해 줘. 전후 색을 나란히 보여 줘.','화밸 색온도 백색균형 중립색 WB',guide],
  ['saturation','채도','Saturation','색이 회색에서 얼마나 멀리 떨어져 있는지 나타내는 선명함의 정도.','채도를 낮추며 빨간 지붕과 초록 언덕의 구분이 어떻게 바뀌는지 보세요.','장면의 채도를 단계별로 낮춰 줘. 흑백이 됐을 때도 지붕의 윤곽이 읽히는지 확인해 줘.','색감 색농도 무채색 채도조절',guide],
  ['curves','톤 커브','Tone Curve','그래프의 입력 밝기를 원하는 출력 밝기에 대응시켜 명암을 다듬는 도구.','양 끝을 고정한 상태에서 중간 밝기를 올리면 어두운 산등성이의 표면이 드러나요.','톤 커브로 검정과 흰색의 끝점은 유지하고 중간톤만 들어 올려 줘. 중간 밝기의 전후 값을 함께 보여 줘.','커브 감마 중간톤 RGB곡선',source('Jason Boone · 커브로 색과 밝기 다듬기','https://blog.frame.io/2017/09/20/beginners-guide-to-color-curves/')],
  ['secondary','세컨더리 색보정','Secondary Color Correction','색 범위나 마스크로 영역을 골라 그 부분만 조정하는 보정.','같은 풍경에서 지붕의 붉은색만 골라 바꾸면 하늘을 그대로 두고 시선이 닿는 곳을 조절할 수 있어요.','붉은 지붕의 색 범위를 추출하고 선택된 픽셀만 다른 색으로 바꿔 줘. 선택 마스크도 확인할 수 있게 해 줘.','부분보정 색선택 HSL 세컨더리 키잉',source('Adobe · HSL 세컨더리 색 선택','https://helpx.adobe.com/uk/premiere/desktop/correct-color/add-color-effects/correct-color-using-hsl-secondary-controls.html')],
  ['wheels','컬러 휠','Three-way Color Wheels','그림자·중간톤·밝은 영역 등 서로 다른 밝기 범위에 색 기운을 더하는 조절기.','그늘에 푸른 기운을 넣을 때와 밝은 하늘에 같은 기운을 넣을 때의 차이를 살펴보세요.','서로 다른 휘도 범위를 고르고 각 범위에 차가운 색을 더해 줘. 조정한 범위 이름을 표시해 줘.','컬러휠 색상환 그림자 중간톤 하이라이트 리프트 감마 게인',source('Adobe · 컬러 휠 사용법','https://helpx.adobe.com/uk/premiere/desktop/correct-color/add-color-effects/correct-color-using-color-wheel.html')],
  ['lut','룩업 테이블','Look-up Table · LUT','입력 색에 대응하는 출력 색을 미리 저장해 둔 변환표.','같은 풍경에 서로 다른 표를 적용해 보세요. 실제 촬영에서는 표가 가정하는 입력 색공간도 확인해야 해요.','세 가지 간단한 채널 변환표를 준비하고, 선택한 표를 같은 프레임에 적용한 결과를 보여 줘.','룩업테이블 룩 엘유티 색변환 LUT',source('Charles Haine · 필름 룩과 LUT','https://blog.frame.io/2023/05/29/35mm-film-look-lut/')],
  ['waveform','웨이브폼 모니터','Luma Waveform Monitor','영상의 가로 위치를 유지하며 각 위치의 밝기를 세로축에 펼쳐 보여 주는 계측기.','오른쪽 하늘을 밝히면 파형의 오른쪽 점들이 위로 움직여요. 어느 쪽이 밝은지 그림과 그래프를 함께 읽어 보세요.','영상 가로 위치에 대응하는 루마 파형을 그려 줘. 오른쪽 하늘 밝기를 바꾸면 그쪽 파형만 변하게 해 줘.','루마 스코프 파형모니터 휘도 영상웨이브폼',scopes],
  ['parade','RGB 퍼레이드','RGB Parade','프레임의 빨강·초록·파랑 채널을 각각 파형으로 펼쳐 나란히 놓은 측정 화면.','흰 건물에 붉은 기운을 더해 보고, 같은 가로 위치에서 R 파형이 G와 B에 비해 높아지는지 확인하세요.','R·G·B 파형을 나란히 보여 줘. 빨강 게인을 조절하면서 중성 영역의 세 채널 높이를 비교하게 해 줘.','알지비 퍼레이드 RGB채널 컬러스코프',source('Frame.io · 비디오 스코프 읽기','https://workflow.frame.io/guide/video-scopes')],
  ['vectorscope','벡터스코프','Vectorscope','색차 신호를 평면에 표시해 색의 방향과 세기를 읽는 계측기.','같은 색의 채도를 올릴 때 점 무리가 중앙에서 바깥쪽으로 퍼지는 모습을 보세요.','풍경 픽셀의 색차를 벡터스코프에 표시해 줘. 채도를 조절하면 중심에서 색 무리까지의 거리가 바뀌게 해 줘.','벡터 스코프 색차 크로마 채도계',scopes],
  ['histogram','히스토그램','Luma Histogram','밝기 구간마다 몇 개의 픽셀이 있는지 왼쪽의 어두움부터 오른쪽의 밝음까지 모아 그린 분포도.','노출을 올릴 때 가장 오른쪽 칸의 픽셀이 늘면 밝은 부분이 한 값에 몰리는지 원본 영상도 살펴보세요.','화면의 루마를 32구간으로 나눠 히스토그램을 그려 줘. 밝기를 바꾸면 분포가 어떻게 이동하는지 보여 줘.','도수분포 명암분포 히스토그램 밝기분포',source('Adobe · Lumetri 스코프 종류','https://helpx.adobe.com/premiere/desktop/correct-color/add-color-effects/available-lumetri-scopes.html')],
  ['vignette','비네트','Vignette','프레임 중심에서 가장자리로 갈수록 밝기를 달리하는 효과.','풍경의 모서리를 서서히 어둡게 해 중앙 오두막으로 눈이 모이는 강도를 찾아보세요.','중심부는 유지하고 화면 모서리만 부드럽게 어두워지는 비네트를 만들어 줘. 강도를 조절하게 해 줘.','비네팅 주변광량 모서리 원형그라데이션',guide],
  ['split-tone','스플릿 토닝','Split Toning','밝은 부분과 어두운 부분을 구분해 서로 다른 색으로 물들이는 기법.','산의 그림자에는 청록, 밝은 하늘에는 따뜻한 색을 더해 한 프레임의 색 대비를 만들어 보세요.','그림자와 하이라이트에 서로 다른 색을 더한 예시를 만들어 줘. 강도를 바꿔 중립 장면과 비교하게 해 줘.','분할토닝 듀얼톤 하이라이트 그림자',source('Adobe · 스플릿 토닝 실습','https://helpx.adobe.com/ee/lightroom-classic/how-to/stylize-photo-with-split-toning.html')],
  ['clipping','하이라이트 클리핑','Highlight Clipping','밝은 신호가 표현 가능한 최대값을 넘어 여러 밝기 차이가 같은 값으로 잘리는 현상.','밝기를 올렸을 때 하늘의 서로 다른 부분이 똑같은 흰색이 되는지 보세요. 이 예시의 경고는 RGB 중 하나라도 상한에 닿은 픽셀을 셉니다.','밝은 하늘의 노출을 높이고 RGB 중 한 채널이라도 포화된 픽셀 비율을 표시해 줘.','화이트클리핑 하얗게날아감 하이라이트 포화 노출과다',guide],
  ['shot-match','숏 매칭','Shot Matching','이어지는 컷의 노출과 색 균형을 맞춰 같은 장면으로 느끼게 하는 작업.','한 장면을 서로 다른 색으로 촬영했다고 가정해 보세요. 기준 컷은 고정하고 두 번째 컷을 기준에 가깝게 맞춰요.','기준 컷 A와 푸르게 기록된 컷 B를 나란히 놓고 B의 색 균형을 A에 맞춰 줘.','샷매칭 컷매칭 컬러매칭 연속성 기준컷',guide]
]

const audio = [
  ['high-pass','하이패스 필터','High-pass Filter','차단 주파수 아래의 저음을 점차 감쇠시키는 필터.','낮은 웅웅거림과 높은 음을 함께 들으면서 차단 주파수를 올려 보세요. 지나치면 소리의 몸통도 가벼워져요.','저음과 중음이 섞인 신호에 하이패스를 적용해 줘. 차단 주파수를 바꾸어 원음과 비교하게 해 줘.','HPF 로우컷 하이패스 저역차단',izotope('Nick Messitte','하이패스 필터 활용','6-ways-to-use-a-high-pass-filter-when-mixing')],
  ['eq','이퀄라이저','Equalizer · EQ','특정 주파수 대역을 강조하거나 줄여 음색의 균형을 바꾸는 도구.','샘플의 가운데 음역만 올려 들어 보세요. 전체 볼륨을 올리는 경우와 다른 음색을 들을 수 있어요.','세 음역이 섞인 샘플에서 중역 성분만 조절해 줘. 저역과 고역의 크기는 그대로 유지해 줘.','이큐 EQ 등화기 주파수 음색',izotope('Chris Wainwright','믹싱 엔지니어의 EQ 사용법','16-common-eq-mistakes-mixing-engineers-make')],
  ['compressor','컴프레서','Compressor','신호가 기준 레벨을 넘는 정도에 따라 게인을 낮춰 큰 구간과 작은 구간의 차이를 조절하는 장치.','세기가 다른 네 음을 들으며 압축비를 바꿔 보세요. 큰 음의 봉우리가 먼저 줄어들어요.','임계값은 고정하고 압축비만 바꿀 수 있는 컴프레서 예시를 만들어 줘. 보상 게인을 추가하지 말아 줘.','컴프레션 압축비 레이쇼 스레숄드 다이내믹',dynamics],
  ['limiter','리미터','Limiter','큰 피크가 설정한 상한을 넘어가지 않도록 강하게 제어하는 다이내믹 프로세서.','순간적으로 튀는 음의 상한을 낮추며 파형 꼭대기가 어디까지 도달하는지 확인하세요.','짧게 튀는 샘플에 피크 제한을 적용해 줘. 설정한 상한과 처리 후 실제 샘플 피크를 함께 보여 줘.','리미팅 피크 제한 실링 ceiling',dynamics],
  ['gate','노이즈 게이트','Noise Gate','신호 레벨이 문턱값보다 작아지는 구간에서 게인을 줄이는 장치.','음 사이에 깔린 작은 배경음이 어디까지 사라지는지 들어 보세요. 문턱이 너무 높으면 작은 음도 끊겨요.','조용한 배경음 위에 세기가 다른 음을 놓고 게이트 문턱값을 바꾸며 사라지는 구간을 보여 줘.','게이트 잡음 제거 임계값 무음',dynamics],
  ['de-esser','디에서','De-esser','치찰음이 두드러지는 순간에 특정 고역 또는 전체 신호의 게인을 줄이는 처리기.','고음이 짧게 치솟는 샘플에서 해당 순간만 부드럽게 만들어 보세요.','치찰음을 흉내 낸 짧은 고역 신호를 합성하고 해당 순간의 고역만 낮춰 줘. 기본 음정은 유지해 줘.','디에싱 치찰음 에스발음 시옷 sibilance',izotope('Nick Messitte','보컬 치찰음과 디에싱','the-dos-and-donts-of-de-essing')],
  ['delay','딜레이','Delay','입력 소리의 복사본을 일정 시간 뒤에 들려주는 시간계 효과.','한 음 뒤에 두 번 따라오는 복사본 사이의 간격을 바꾸고, 파형의 봉우리 사이 거리와 맞춰 들어 보세요.','한 번 친 음을 같은 간격으로 두 번 반복해 줘. 딜레이 시간을 밀리초 단위로 바꾸고 파형과 함께 듣게 해 줘.','에코 지연음 반복음 딜레이타임',source('Ableton · Delay 장치','https://www.ableton.com/en/manual/live-audio-effect-reference/#delay')],
  ['reverb','리버브','Reverb','공간 곳곳에서 반사된 소리가 겹치며 원음 뒤에 남는 잔향 효과.','짧은 타격음 뒤로 촘촘한 반사음이 사라지는 시간을 비교해 보세요.','같은 타격음에 짧은 잔향과 긴 잔향을 붙여 줘. 원음 뒤의 잔향 꼬리를 파형으로 확인하게 해 줘.','잔향 울림 룸 홀 공간감',izotope('Griffin Brown','리버브 믹싱 팁','essential-tips-for-mixing-reverb')],
  ['pan','패닝','Stereo Panning','좌우 채널에 보내는 신호의 비율을 바꿔 스테레오 음상의 위치를 정하는 작업.','한 음을 가운데부터 양옆으로 옮겨 보세요. 스테레오 재생 환경에서는 소리의 위치를, 화면에서는 두 채널의 크기를 비교할 수 있어요.','음 하나를 좌우로 이동시키는 이퀄파워 팬을 만들어 줘. 좌우 파형과 팬 위치를 함께 표시해 줘.','팬 패닝 스테레오 좌우 음상 밸런스',izotope('Nick Messitte','스테레오 패닝 실전','10-tips-for-better-mixes-through-panning')],
  ['ducking','사이드체인 더킹','Sidechain Ducking','별도의 신호가 들어오는 동안 다른 트랙의 레벨을 자동으로 낮추는 방식.','내레이션 역할의 짧은 신호가 나타날 때만 바탕음이 작아지는 시점을 보세요.','지속되는 배경음 위에 세 번의 큐를 놓고, 큐가 있는 동안에만 배경음 레벨이 내려가게 해 줘.','덕킹 더킹 사이드체인 BGM 내레이션',izotope('Nick Messitte','사이드체인으로 소리 비켜 주기','what-is-audio-ducking')],
  ['fade','오디오 페이드','Audio Fade','소리의 시작 또는 끝에서 볼륨을 시간에 따라 점진적으로 바꾸는 처리.','같은 지속음의 끝을 짧게 또는 길게 줄여 끊기는 느낌이 어떻게 달라지는지 들어 보세요.','지속음의 마지막 부분에 페이드아웃을 넣고 길이를 바꿔 줘. 줄어드는 진폭이 파형에도 나타나게 해 줘.','페이드인 페이드아웃 볼륨자동화 audio fade',audacity('페이드 효과','fading')],
  ['polarity','극성 반전','Polarity Inversion','각 샘플의 부호를 반대로 바꿔 파형을 위아래로 뒤집는 연산.','같은 모노 신호 두 개 중 하나의 극성을 바꿔 합쳐 보세요. 시간과 크기가 같은 두 신호는 서로 상쇄돼요.','같은 소리를 두 트랙으로 복사해 합산해 줘. 한 트랙의 극성을 반전하면 합이 어떻게 변하는지 보여 줘.','폴라리티 역극성 위상반전 상쇄',audacity('파형 부호 반전','special/invert')],
  ['headroom','오디오 헤드룸','Digital Headroom','현재 피크와 디지털 상한 사이에 남은 레벨 여유.','샘플 피크가 −6 dBFS이면 0 dBFS까지 약 6 dB의 여유가 있어요. 출력 게인을 바꿔 남은 간격을 확인해 보세요.','게인에 따라 최대 샘플 레벨과 0 dBFS까지의 여유를 함께 계산해 줘.','피크 여유 믹싱 레벨 dBFS 게인스테이징',izotope('Ian Stewart','믹싱과 마스터링의 헤드룸','headroom-how-to-set-levels-mixing-and-mastering')],
  ['normalize','피크 노멀라이즈','Peak Normalization','샘플 전체에 같은 게인을 적용해 최대 피크를 목표 레벨에 맞추는 처리.','작은 음과 큰 음의 비율을 유지한 채 파일 전체의 크기를 바꿀 때 사용해요.','피크 목표값을 정하면 모든 샘플에 같은 배율을 곱해 줘. 처리 전후의 최대 피크를 dBFS로 표시해 줘.','정규화 노멀라이징 피크노멀라이즈 음량',audacity('피크 정규화','volume-and-compression/normalize')]
]

function records(entries, prefix, category) {
  return entries.map(([slug,name,en,description,usage,prompt,aliases,source]) => {
    const id = prefix + slug
    return { id, kind:id, name, en, category, description, usage, prompt, keywords:aliases.split(' '), source }
  })
}
export const postTerms = [...records(color,'color-','색보정'), ...records(audio,'audio-','오디오')]
