// Each row describes a separate operation demonstrated in ArtworkExamples.
const blends = [
  ['multiply', '곱하기 혼합', 'Multiply', '겹친 두 색의 채널 값을 곱해 잉크를 포갠 듯 어두워집니다.', '흰 바탕에 그린 스케치를 종이색 위에 얹을 때 흰 부분이 어떻게 사라지는지 보세요.'],
  ['screen', '스크린 혼합', 'Screen', '두 색을 반전해 곱한 뒤 다시 반전하므로 겹친 곳이 밝아집니다.', '어두운 배경에 조명 무늬를 얹을 때 검은 부분이 배경을 그대로 드러내는지 보세요.'],
  ['overlay', '오버레이 혼합', 'Overlay', '아래층의 밝기를 기준으로 어두운 곳은 곱하기, 밝은 곳은 스크린 방식으로 합칩니다.', '표지 삽화의 명암 구조를 살리면서 위에 브랜드 색을 입혀 보세요.'],
  ['darken', '어둡게 혼합', 'Darken', '두 층을 비교해 각 색 채널에서 작은 값을 고릅니다.', '밝은 바탕의 질감을 겹칠 때 어두운 자국이 남는 영역을 확인하세요.'],
  ['lighten', '밝게 혼합', 'Lighten', '두 층의 색 채널마다 큰 값을 선택합니다.', '야간 풍경에 작은 빛 무늬를 얹고 빛 주변 어두운 면이 어떻게 섞이는지 확인하세요.'],
  ['color-dodge', '컬러 닷지', 'Color Dodge', '윗색을 이용해 아랫색을 밝히며 밝은 영역의 차이를 크게 증폭할 수 있습니다.', '제품 표지의 반사광처럼 좁은 영역에 적용하고 밝은 부분의 세부가 보이는지 확인하세요.'],
  ['color-burn', '컬러 번', 'Color Burn', '윗색에 따라 아랫색을 짙게 만들며 강한 어두운 색을 냅니다.', '포스터의 잉크 얼룩을 진하게 표현할 때 그림자 속 윤곽이 남는지 보세요.'],
  ['hard-light', '하드 라이트', 'Hard Light', '윗색의 밝기에 따라 곱하기와 스크린을 전환해 강한 조명처럼 합성합니다.', '강연 표지에 뚜렷한 명암을 넣을 때 색이 겹치는 경계를 확인하세요.'],
  ['soft-light', '소프트 라이트', 'Soft Light', '윗색의 밝기에 따라 아랫색을 부드럽게 밝히거나 어둡게 만듭니다.', '인물 뒤의 배경에 옅은 색조를 더할 때 원래 명암이 읽히는지 확인하세요.'],
  ['difference', '차이 혼합', 'Difference', '겹친 두 층의 채널 값 차이를 절댓값으로 표시합니다.', '수정 전후 시안을 겹쳐 바뀐 위치를 찾으세요. 같은 색이 정확히 겹친 곳은 검어집니다.'],
  ['exclusion', '제외 혼합', 'Exclusion', '차이 혼합과 비슷한 반전 효과를 더 완만한 대비로 냅니다.', '두 색이 교차하는 행사 포스터에서 중간톤이 남는 효과를 살펴보세요.'],
  ['hue', '색상 혼합 모드', 'Hue Blend', '아래층의 광도와 채도를 유지하면서 윗색의 색상 성분을 사용합니다.', '표지의 색상 계열을 바꾸고 원래 그림의 밝기 차이가 남는지 보세요.'],
  ['saturation', '채도 혼합 모드', 'Saturation Blend', '아래층의 색상과 광도를 두고 윗색의 채도를 사용합니다.', '두 도판의 색 강도를 비슷하게 만들 때 겹치는 부분의 선명함을 비교하세요.'],
  ['color', '컬러 혼합 모드', 'Color Blend', '아래층의 광도에 위층의 색상과 채도를 결합합니다.', '명암을 가진 삽화에 기업 컬러를 입힐 때 원래 입체감이 보이는지 확인하세요.'],
  ['luminosity', '광도 혼합 모드', 'Luminosity Blend', '윗층의 광도를 취하고 아래층의 색상과 채도를 사용합니다.', '브랜드 배색에 다른 그림의 밝고 어두운 무늬를 입힐 때 활용하세요.'],
]

const fills = [
  ['linear', '선형 그라디언트', 'Linear Gradient', '직선을 따라 색이 바뀌는 면 채움입니다.', '표지 한쪽에 제목을 얹을 수 있도록 그쪽을 짙은 색으로 시작하세요.'],
  ['radial', '방사형 그라디언트', 'Radial Gradient', '한 지점에서 바깥 방향으로 색이 퍼지는 면 채움입니다.', '제품이 놓일 중심부를 밝게 하고 바깥을 어둡게 만들어 시선을 모으세요.'],
  ['conic', '원뿔형 그라디언트', 'Conic Gradient', '중심 주위를 도는 각도에 따라 색이 달라집니다.', '색상환을 설명하는 표지에 적용하고 시작점과 끝점의 연결을 확인하세요.'],
  ['stops', '색상 중지점', 'Gradient Color Stop', '지정한 색이 나타날 위치를 고정하는 그라디언트의 기준점입니다.', '밝은 띠가 제목과 겹치면 중지점을 옮겨 글자 자리를 비워 보세요.'],
  ['hard-stop', '경계형 그라디언트', 'Hard Color Stop', '두 색의 중지점을 같은 위치에 두어 선명한 경계를 만듭니다.', '표지에서 본문과 사진 영역을 한 번에 나눌 때 경계를 제목 밖에 두세요.'],
  ['repeat', '반복 그라디언트', 'Repeating Gradient', '첫 색과 마지막 색 사이의 한 주기를 같은 방향으로 되풀이합니다.', '행사 자료의 구역 표지에 줄무늬를 넣고 띠의 폭을 일정하게 유지하세요.'],
  ['angle', '그라디언트 방향각', 'Gradient Angle', '선형 그라디언트가 진행되는 축을 정하는 각도입니다.', '사선으로 배치한 사진과 색의 진행 방향을 나란히 맞춰 보세요.'],
  ['focus', '방사형 채움 초점', 'Radial Gradient Focal Point', '방사형 그라디언트에서 안쪽 색이 시작하는 지점입니다.', '중앙을 벗어난 인물 쪽으로 밝은 초점을 옮겨 보세요.'],
  ['alpha-stop', '투명도 중지점', 'Gradient Stop Opacity', '색 중지점마다 불투명도를 달리해 아래 그림이 점차 보이게 합니다.', '사진 한쪽을 어둡게 덮어 제목을 얹고 반대쪽 풍경은 그대로 살리세요.'],
  ['reflect', '반사형 그라디언트 반복', 'Reflected Gradient Spread', '한 주기의 색 순서를 다음 주기에서 거꾸로 재생해 경계를 이어 붙입니다.', '금속 재질의 넓은 면에 밝고 어두운 띠가 매끄럽게 이어지도록 만드세요.'],
  ['ellipse', '타원형 그라디언트', 'Elliptical Radial Gradient', '가로와 세로 반경이 서로 다른 방사형 채움입니다.', '넓은 배너 뒤의 빛 번짐을 가로로 길게 펴 보세요.'],
  ['hint', '색 전환 중간점', 'Color Transition Hint', '인접한 두 색이 절반씩 섞이는 위치를 지정합니다.', '두 끝 색은 유지하면서 표지의 어두운 면이 차지하는 비율만 바꿔 보세요.'],
  ['hatch', '사선 해칭', 'Hatching', '일정한 방향으로 가는 선을 반복해 면을 구분합니다.', '흑백 인쇄용 도면에서 공사 예정 구역을 선 무늬로 표시하세요.'],
  ['crosshatch', '교차 해칭', 'Crosshatching', '두 방향 이상의 선을 겹쳐 짜인 질감과 농도를 만듭니다.', '단면도에서 재질이나 더 짙은 영역을 구분할 때 선 간격을 맞추세요.'],
  ['dot', '도트 패턴 채움', 'Dot Pattern Fill', '작은 점을 일정 간격으로 반복해 면의 질감을 만듭니다.', '설문 장표의 추정 구간에 점 무늬를 넣고 작은 크기에서도 구별되는지 보세요.'],
  ['tile', '패턴 타일', 'Pattern Tile', '작은 무늬 한 칸을 가로·세로로 반복해 넓은 면을 채웁니다.', '브랜드 모티프의 이음새를 확인한 뒤 구역 표지 전체에 반복하세요.'],
]

const lines = [
  ['butt','평면 선 끝','Butt Cap','선의 끝을 경로 끝점에서 수직으로 끊습니다.','치수선의 실제 길이를 표시할 때 끝점이 눈금에 닿는지 보세요.','stroke-linecap'],
  ['round-cap','둥근 선 끝','Round Cap','선 끝에 선 굵기의 절반을 반지름으로 하는 반원을 붙입니다.','짧은 진행 막대와 선형 아이콘의 끝을 부드럽게 처리하세요.','stroke-linecap'],
  ['square','돌출 사각 선 끝','Square Cap','평평한 선 끝을 경로 끝점보다 선 굵기의 절반만큼 연장합니다.','두 선을 맞댈 때 돌출부가 겹치는 범위를 확인하세요.','stroke-linecap'],
  ['miter','마이터 조인','Miter Join','양쪽 선의 바깥 변을 연장해 뾰족한 꼭짓점에서 만납니다.','산 능선이나 각진 로고를 그릴 때 꼭짓점이 지나치게 길어지는지 보세요.','stroke-linejoin'],
  ['round-join','둥근 선 이음','Round Join','두 선이 만나는 바깥쪽 모퉁이를 원호로 잇습니다.','지도 경로나 아이콘의 방향 전환이 매끄럽게 이어지게 하세요.','stroke-linejoin'],
  ['bevel','베벨 조인','Bevel Join','두 선이 만나는 바깥 모서리를 직선으로 잘라 연결합니다.','각진 아이콘에서 길게 튀어나온 뿔을 잘라 보세요.','stroke-linejoin'],
  ['limit','마이터 한계','Miter Limit','뾰족한 이음이 선 굵기에 비해 지나치게 길어질 때 잘라낼 기준입니다.','꺾이는 각이 작은 경로에서 한계를 바꾸고 꼭짓점 길이를 비교하세요.','stroke-miterlimit'],
  ['dashes','대시 배열','Dash Array','칠하는 길이와 비우는 길이의 순서를 정한 점선 규칙입니다.','계획 항로와 실제 항로를 구분할 때 간격이 다른 선 견본을 만드세요.','stroke-dasharray'],
  ['dashphase','점선 시작 오프셋','Dash Offset','선 위에서 반복 무늬의 출발 위치를 앞뒤로 옮깁니다.','사각 테두리 모서리에 점선이 끊기는 위치를 조정하세요.','stroke-dashoffset'],
  ['non-scaling','굵기 고정 선','Non-scaling Stroke','도형을 확대해도 화면에 보이는 선 굵기를 유지합니다.','크기가 다른 두 아이콘을 한 장에 놓고 외곽선 무게를 맞추세요.','vector-effect'],
  ['evenodd','홀짝 채움 규칙','Even-odd Fill Rule','점에서 바깥으로 그은 선이 윤곽을 홀수 번 가로지르는 영역만 채웁니다.','구멍이 있는 로고에서 안쪽 윤곽이 뚫리는지 확인하세요.','fill-rule'],
  ['nonzero','비영 채움 규칙','Nonzero Winding Rule','윤곽을 지나는 방향까지 세어 합이 0이 아닌 영역을 채웁니다.','복합 경로의 안쪽 윤곽 방향이 로고 중앙의 채움에 미치는 영향을 보세요.','fill-rule'],
  ['paintorder','칠 순서','Paint Order','면과 윤곽선을 그리는 순서를 조절해 같은 글자의 가장자리 모양을 바꿉니다.','두꺼운 테두리를 가진 제목에서 글자 획이 좁아지면 선을 먼저 그려 보세요.','paint-order'],
  ['stroke-opacity','윤곽선 불투명도','Stroke Opacity','면은 유지하고 테두리만 비치는 정도를 정합니다.','겹치는 기호에서 채움은 선명하게 두고 외곽선만 부드럽게 만드세요.','stroke-opacity'],
  ['fill-opacity','채움 불투명도','Fill Opacity','도형 내부에만 투명도를 적용하고 윤곽은 따로 유지합니다.','지도 위 강조 영역을 반투명하게 칠하고 경계선은 선명하게 남기세요.','fill-opacity'],
  ['midmarker','중간 꼭짓점 마커','Mid-vertex Marker','경로의 중간 꼭짓점 각각에 같은 기호를 배치합니다.','노선도에서 출발·도착 사이의 경유지를 한 번에 표시하세요.','marker-mid'],
]

const filters = [
  ['gaussian','가우시안 흐림','Gaussian Blur','주변 픽셀을 거리에 따라 가중 평균해 경계를 부드럽게 만듭니다.','제목 뒤에 놓인 복잡한 삽화를 흐려 본문과의 경쟁을 줄이세요.','feGaussianBlur'],
  ['motion','방향성 흐림','Directional Blur','한 축으로 흐림을 길게 적용해 움직임의 방향을 표현합니다.','달리는 물체 뒤의 배경을 진행 방향으로 흐려 속도감을 만드세요.','feGaussianBlur'],
  ['shadow','드롭 섀도','Drop Shadow','원본 실루엣에서 떨어진 위치에 그림자를 만듭니다.','배경과 비슷한 색의 제품 윤곽을 구분할 때 한 방향으로 옅게 드리우세요.','feDropShadow'],
  ['glow','외부 발광','Outer Glow','실루엣 바깥으로 퍼지는 밝은 빛을 합성합니다.','어두운 표지에서 작은 핵심 오브젝트의 테두리를 밝히세요.','feGaussianBlur'],
  ['dilate','윤곽 팽창','Morphological Dilation','주변의 채널 최댓값으로 모양의 밝거나 불투명한 영역을 확장합니다.','인쇄용 픽토그램 견본에서 얇은 틈이 어느 정도까지 닫히는지 보세요.','feMorphology'],
  ['erode','윤곽 침식','Morphological Erosion','주변의 채널 최솟값으로 밝거나 불투명한 영역을 줄입니다.','스텐실 모양을 가늘게 만들 때 좁은 연결부가 사라지는지 확인하세요.','feMorphology'],
  ['displace','변위 맵','Displacement Map','다른 이미지의 채널 값에 따라 원본 픽셀의 위치를 옮깁니다.','물결이나 유리 표면을 설명할 때 뒷면의 형태가 일그러지는 모습을 보여 주세요.','feDisplacementMap'],
  ['grain','프랙털 노이즈 질감','Fractal Noise','여러 크기의 부드러운 잡음을 겹쳐 불규칙한 무늬를 만듭니다.','표지의 매끈한 면에 종이 같은 결을 입히고 글자가 읽히는지 보세요.','feTurbulence'],
  ['sharpen','샤프닝 커널','Sharpening Kernel','이웃 픽셀과의 차이를 강조해 경계를 또렷하게 만드는 계산입니다.','축소한 삽화의 윤곽을 선명하게 할 때 경계에 생기는 밝은 테를 확인하세요.','feConvolveMatrix'],
  ['edge','에지 검출','Edge Detection','밝기나 색이 급격하게 바뀌는 위치를 뽑아냅니다.','제품 일러스트에서 윤곽 위주의 기술 설명용 도판을 만들어 보세요.','feConvolveMatrix'],
  ['emboss','엠보싱 필터','Emboss Filter','한쪽 경계는 밝게, 반대쪽은 어둡게 만들어 돋을새김처럼 보이게 합니다.','패키지 발표에서 압인 로고의 느낌을 작은 견본으로 보여 주세요.','feConvolveMatrix'],
  ['posterize','포스터라이즈','Posterization','연속된 명암이나 색의 단계를 몇 개의 구간으로 줄입니다.','복잡한 이미지를 실크스크린풍 표지로 단순화할 때 명암 경계를 보세요.','feComponentTransfer'],
  ['threshold','이진 임곗값 처리','Binary Threshold','기준 밝기보다 어두운 픽셀과 밝은 픽셀을 두 색으로 나눕니다.','배경에서 어두운 실루엣을 추출할 때 어떤 세부가 남는지 보세요.','feComponentTransfer'],
  ['gamma','감마 보정','Gamma Correction','거듭제곱 함수로 명암을 다시 매핑해 중간톤의 밝기를 조절합니다.','어두운 도판에서 중간 밝기의 부분을 읽기 쉽게 꺼내 보세요.','feComponentTransfer'],
  ['duotone','듀오톤','Duotone','어두운 색과 밝은 색 두 가지를 기준으로 중간 명암을 다시 채색합니다.','서로 다른 사진을 브랜드용 두 색으로 통일해 구역 표지를 만드세요.','feComponentTransfer'],
  ['invert','네거티브 반전','Color Inversion','채널 값의 높고 낮음을 뒤집어 각 색의 반대 값을 만듭니다.','표지 시안에서 밝은 면과 어두운 선을 뒤집었을 때의 인상을 비교하세요.','feComponentTransfer'],
  ['matrix','색상 행렬','Color Matrix','각 출력 채널을 입력 채널의 가중합으로 계산해 색을 재구성합니다.','삽화의 빨강과 파랑 채널을 교환한 색 견본을 만들어 보세요.','feColorMatrix'],
  ['alpha-mask','알파 마스크','Alpha Mask','마스크의 불투명도를 이용해 원본의 어느 부분을 얼마나 보일지 정합니다.','표지 사진의 한쪽이 서서히 사라져 제목 영역과 이어지도록 하세요.','mask-type'],
  ['luma-mask','휘도 마스크','Luminance Mask','마스크의 밝기와 불투명도로 아래 그림의 보이는 정도를 정합니다.','흰색·회색·검은색 마스크가 한 그림을 각각 얼마나 드러내는지 보세요.','mask-type'],
  ['clip','클리핑 패스','Clipping Path','정해 둔 벡터 윤곽 안에 있는 부분만 화면에 표시합니다.','정사각형 사진을 맞춤 윤곽 안에 담아 표지의 작은 삽화로 쓰세요.','clipPath'],
]

const mdn = 'https://developer.mozilla.org/en-US/docs/Web/'
function source(family, key, ref) {
  if (family === 'blend') return ['W3C · Compositing and Blending', 'https://www.w3.org/TR/compositing-1/#blending' + key.replaceAll('-', '')]
  if (family === 'line') return ['MDN · ' + ref, mdn + 'SVG/Reference/Attribute/' + ref]
  if (family === 'filter') {
    const type = ref === 'mask-type' ? 'Attribute' : 'Element'
    return ['MDN · ' + ref, mdn + 'SVG/Reference/' + type + '/' + ref]
  }
  const references = {conic:'CSS/Reference/Values/gradient/conic-gradient', focus:'SVG/Reference/Element/radialGradient', reflect:'SVG/Reference/Attribute/spreadMethod', 'alpha-stop':'SVG/Reference/Attribute/stop-opacity', tile:'SVG/Reference/Element/pattern', hatch:'SVG/Reference/Element/pattern', crosshatch:'SVG/Reference/Element/pattern', dot:'SVG/Reference/Element/pattern'}
  const radial = ['radial','ellipse'].includes(key)
  return ['MDN · ' + (references[key]?.split('/').pop() || (radial ? 'radial-gradient' : 'linear-gradient')), mdn + (references[key] || 'CSS/Reference/Values/gradient/' + (radial ? 'radial-gradient' : key === 'repeat' ? 'repeating-linear-gradient' : 'linear-gradient'))]
}

const families = [
  ['blend','레이어 혼합',blends], ['fill','그라디언트·패턴',fills],
  ['line','벡터 선·채움',lines], ['filter','이미지 효과',filters]
]
export const artworkTerms = families.flatMap(([family, group, rows]) => rows.map(([key, name, en, description, usage, ref]) => {
  const id = 'artwork-' + family + '-' + key
  const [label, url] = source(family, key, ref)
  return {id, kind:id, category:'PPT 디자인', group, name, en, description, usage,
    prompt: name + ' 기법을 적용한 발표용 그래픽을 만들고, 원본과 나란히 배치해 달라진 부분을 표시해 주세요. ' + usage,
    keywords:[group, en, name, '발표 그래픽', '일러스트'], source:{label, url}}
}))
