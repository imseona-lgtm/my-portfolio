/* ─── PROJECT DATA ─────────────────────────────────────────────── */

const projects = [
  {
    id: 'seoul-visual-identity',
    titleEn: 'Metalwork & Jewelry Award',
    titleKo: '2025 올해의 금속공예가상',
    year: '2025',
    tags: ['graphic', 'editorial'],
    tagLabel: 'Graphic / Editorial',
    desc: '본 프로젝트는 매년 우수한 금속 공예가를 선정·지원하는 올해의 금속공예가 어워드의 그래픽 아이덴티티를 구축하는 작업이다. 이 어워드는 매년 서로 다른 아이디어를 바탕으로 아이덴티티를 변주하는 것을 특징으로 한다. 2025년 어워드에서는 입체적인 한글 형태소와 그라데이션을 활용한 전시 아이덴티티를 개발하였으며, 공모전 및 전시를 위한 포스터, 배너, 카탈로그 디자인을 함께 진행하였다.\n\n---\n\nThis project establishes the graphic identity of the Metalwork & Jewelry Award, an annual award program dedicated to discovering and supporting outstanding metal craftsmen. Each year, the visual identity is reinterpreted through a new conceptual approach. For the 2025 edition, an exhibition identity was developed using three-dimensional Korean morphemes and gradient-based visual language. The project includes the design of posters, banners, and catalogs for both the competition and the exhibition.',
    thumbSrc: 'images/project1-1.mp4',
    thumbGradient: 'linear-gradient(135deg, #E8D5C0 0%, #C9A882 100%)',
    images: [
      { src: 'images/project1-2.jpg' },
      { src: 'images/project1-3.jpg' },
      { src: 'images/project1-4.jpg' },
      { src: 'images/project1-5.jpg' },
      { src: 'images/project1-6.jpg' },
      { src: 'images/project1-7.jpg' },
      { src: 'images/project1-8.jpg' },
    ],
  },
  {
    id: 'companion-flora',
    titleEn: 'Companion Flora',
    titleKo: '',
    year: '2026',
    tags: ['exhibition', 'research'],
    tagLabel: 'Exhibition / Research',
    desc: 'Companion Flora는 반려식물을 시간의 기록으로 바라보는 연작이다. 식물을 하나의 순간으로 재현하기보다, 서로 다른 계절과 성장 과정, 그리고 다양한 시점을 하나의 화면 안에 겹쳐 배치하며 시간을 수집하는 방식을 탐구한다.\n\n사진, 드로잉, 벡터 그래픽 등 서로 다른 시각 언어는 하나의 식물을 반복해서 관찰하고 번역한 기록이다. 화면 속에서는 봄과 겨울, 생장과 쇠퇴, 기억과 관찰이 하나의 조형 안에서 공존하며 실제 자연에서는 존재할 수 없는 새로운 식물의 풍경을 만들어낸다.\n\n이 연작에서 식물은 단순한 자연의 대상이 아니라 함께 시간을 살아가는 존재이다. 다양한 식물의 조각들은 하나의 거대한 빌보드가 되기도 하고, 여러 계절을 품은 나무가 되기도 한다. 각각의 작품은 식물을 기록하는 행위이면서, 동시에 시간을 조형적으로 재구성하는 실험이기도 하다.\n\n<strong>Specimens</strong>\n\n<strong>01 Botanical Billboard</strong>\n\n<strong>02 Four Seasons Tree</strong>',
    thumbSrc: 'images/project02-02.jpg',
    images: [
      { src: 'images/project02-01.jpg' },
      { src: 'images/project02-03.jpg' },
    ],
  },
  {
    id: 'still-life-of-celebration',
    titleEn: 'A Still Life of Celebration',
    titleKo: '',
    year: '2023',
    tags: ['exhibition'],
    tagLabel: 'Exhibition',
    desc: '2023. 2. 21~26\nGallery JIN(Yokohama, Kanagawa 231-0868, Japan)\n\n2022년부터 관심을 가지고 탐구하는 \'축하사물\'이라는 주제를 확장하여 우리가 축하의 맥락에서 사용하는 사물들의 이미지를 활용하여 정물화를 만들어내고자 하였다. 바니타스화를 동시대의 맥락에서 재해석하여 익숙한 형식 안에서 새로운 맥락을 만들어 우리의 삶을 다른 관점으로 들여다보도록 의도하였다.\n\n---\n\nSince 2022, I have been exploring the theme of Celebratory Objects—the objects that accompany moments of joy, achievement, and commemoration. In this series, these familiar items are transformed into contemporary still lifes. Referencing the visual tradition of Vanitas paintings, the work examines how desire, abundance, and transience continue to shape our lives today. By recontextualizing everyday celebratory objects within a familiar artistic format, the project invites viewers to look beyond their surface meanings and consider the emotions, values, and aspirations they embody.',
    thumbSrc: 'images/project03-01.jpg',
    images: [
      { src: 'images/project03-01.jpg' },
      { src: 'images/project03-02.jpg' },
      { src: 'images/project03-03.jpg' },
      { src: 'images/project03-04.jpg' },
      { src: 'images/project03-05.jpg' },
      { src: 'images/project03-06.jpg' },
      { src: 'images/project03-07.jpg' },
      { src: 'images/project03-08.jpg' },
      { src: 'images/project03-09.jpg' },
      { src: 'images/project03-10.jpg' },
      { src: 'images/project03-11.jpg' },
      { src: 'images/project03-12.jpg' },
    ],
  },
  {
    id: 'parallel-folds',
    titleEn: 'Objets and Objects',
    titleKo: '오브제가 된 사물',
    year: '2022',
    tags: ['exhibition'],
    tagLabel: 'Exhibition',
    desc: '2022.12.8~ 2022.12.25\nKCDF갤러리, 1갤러리\n전시기획: 임선아\n참여작가: 김소연, 김희애, 송유경, 안혜민, 이선용, 임선아, 장혜민, 조형석, 폼투필(김서영, 김성준), 한지연\n한국공예디자인진흥원 단체전 부문 공모전시 선정\n\n본 전시는 디자이너와 공예가가 함께 한 팀을 이루어 총 다섯 팀이 참여하였으며 총 10팀의 공예가와 디자이너가 9개월간 함께 작업을 준비했다. 이 전시를 통해 공예가와 디자이너가 교류하고 창작하는 새로운 커뮤니티를 형성하고, 그 안에서 새로운 규칙과 언어, 미감을 창출하는 것을 목표로 하였다.\n임선아의 작업 〈축하사물사용설명서〉는 축하에 관한 행위, 사물, 사회적 의미 등 다양한 주제를 탐구하고자 한 결과이다. \'여기, 서울, 사람들\'이 사용하는 \'축하 관련 사물\'에 대한 관심을 바탕으로 그래픽 오브제를 만들고자 했다. 우리가 사용하는 축하사물을 활용한 사용설명서를 만들고, 축하 관련 행위를 매개로 한 오브제를 제작했다.\n\n---\n\nThis exhibition brought together designers and craftspeople in five collaborative teams, with a total of ten craftspeople and designers working together over nine months to prepare their works. Through this exhibition, the goal was to foster exchange and creative collaboration between craftspeople and designers, forming a new community in which new rules, languages, and aesthetic sensibilities could emerge.\nLim Seona\'s work &lt;Instructions for Celebratory Objects&gt; is the result of an exploration into various themes surrounding celebration — its actions, objects, and social meanings. Rooted in an interest in the "celebratory objects" used by people here, in Seoul, the work sought to create graphic objects based on this everyday material culture. Using objects commonly associated with celebration, the artist produced an instruction manual and crafted objects mediated through acts of celebration.',
    thumbSrc: 'images/project04-0.jpg',
    thumbGradient: 'linear-gradient(135deg, #D4C8E0 0%, #A890C0 100%)',
    images: [
      { src: 'images/project04-2.jpg' },
      { src: 'images/project04-3.jpg' },
      { src: 'images/project04-4.jpg' },
      { src: 'images/project04-5.jpg' },
      { src: 'images/project04-6.jpg' },
    ],
  },
  {
    id: 'jongro-communication',
    titleEn: 'A Study on Jongro-gu Communication System',
    titleKo: '',
    year: '2020',
    tags: ['identity', 'research'],
    tagLabel: 'Identity / Research',
    desc: '이 작업은 박사학위논문 연구이다. 종로구의 커뮤니케이션 시스템을 분석하며, 공공 영역의 브랜드가 고정된 상징이 아니라 유연한 소통 플랫폼으로 기능할 수 있는 가능성을 탐구한다. 연구자는 이러한 변화 양상을 설명하기 위해 \'단일 상징 시스템 아이덴티티\'와 \'확장형 아이덴티티\'라는 두 가지 모델을 제안하였다. 또한 종로구의 지역성과 맥락을 시각 언어로 재구성하여, 다양한 공공 매체에 적용 가능한 그래픽 가이드라인을 개발·적용하였다.\n\n---\n\nThis project explores the communication system of Jongno-gu, examining how public-sector brands can operate as flexible platforms for interaction rather than fixed symbols. It introduces two identity models—the Single Symbol System Identity and the Expandable Identity—to support sustainable brand communication. Based on the local context of Jongno-gu, medium-specific graphic guidelines were developed and applied across diverse public communication media.',
    thumbSrc: 'images/project11_00.jpg',
    thumbGradient: 'linear-gradient(135deg, #E0C8C8 0%, #C09090 100%)',
    images: [
      { src: 'images/project11-01.jpg' },
      { src: 'images/project11-02.jpg' },
      { src: 'images/project11-03.jpg' },
      { src: 'images/project11-04.jpg' },
      { src: 'images/project11-05.jpg' },
      { src: 'images/project11-06.jpg' },
      { src: 'images/project11-07.jpg' },
      { src: 'images/project11-08.jpg', pair: true },
      { src: 'images/project11-09.jpg', pair: true },
    ],
  },
  {
    id: 'grid-studies',
    titleEn: 'Hoam Faculty House',
    titleKo: '호암교수회관',
    year: '2025',
    tags: ['identity'],
    tagLabel: 'Identity',
    desc: '',
    thumbSrc: 'images/project06-00.jpg',
    thumbGradient: 'linear-gradient(135deg, #C8D4E0 0%, #8898B0 100%)',
    images: [
      { src: 'images/project06-01.jpg' },
      { src: 'images/project06-02.jpg' },
      { src: 'images/project06-03.jpg' },
      { src: 'images/project06-04.jpg' },
      { src: 'images/project06-05.jpg' },
      { src: 'images/project06-06.jpg' },
      { src: 'images/project06-07.jpg' },
      { src: 'images/project06-08.jpg' },
      { src: 'images/project06-09.jpg' },
    ],
  },
  {
    id: 'flora-of-jeju',
    titleEn: 'Flora of Jeju',
    titleKo: '제주식물',
    year: '2025',
    tags: ['graphic'],
    tagLabel: 'Graphic',
    desc: '',
    thumbSrc: 'images/project07-04.jpg',
    images: [
      { src: 'images/project07-01.jpg' },
      { src: 'images/project07-02.jpg' },
      { src: 'images/project07-03.jpg' },
    ],
  },
  {
    id: 'ten-symbols-longevity',
    titleEn: '',
    titleKo: '십장생도 그래픽 시스템',
    year: '2025',
    tags: ['graphic'],
    tagLabel: 'Graphic',
    desc: '십장생도를 현대적인 시각언어로 재해석한 그래픽 프로젝트이다. 전통 회화 속 십장생의 상징을 점, 선, 면으로 구성된 기하학적 형태소로 분해하고, 이를 조합하여 새로운 그래픽 텍스처와 조형 시스템을 구축하였다. 자연의 상징성을 유지하면서도 현대적인 정보 매체와 다양한 응용 환경에 활용할 수 있도록 확장성을 고려하였다. 이 작업은 주민등록증 디자인 공모전 출품을 위해 진행되었으며, 전통 문양을 단순히 재현하는 것이 아니라 현대 그래픽 언어로 번역하는 가능성을 탐구하였다.',
    thumbSrc: 'images/project08-03.jpg',
    images: [
      { src: 'images/project08-01.jpg' },
      { src: 'images/project08-02.jpg' },
    ],
  },
  {
    id: 'celebratory-objects-2023',
    titleEn: '축하사물, 2023, 서울',
    titleKo: '',
    year: '2024',
    tags: ['exhibition'],
    tagLabel: 'Exhibition',
    desc: '이 작품은 우리 삶에서 기억하고자하는 순간에 자주 등장하는 \'축하\'라는 행위에 주목하여 \'축하\'를 매개로 서울의 삶을 들여다보게 되는 경험을 유도하고자 하였다. 축하와 관련한 생일, 기념, 첫, 시작 이라는 4가지 소주제는 비슷하지만 다른 키워드들을 포함하며, 이들은 계속해서 반복적으로 생성되고 사라지며 가로로 긴 스크린을 천천히 지나가며 루프하게 된다. 이 작품은 인간의 기록에 해당하는 SNS에서 수집한 텍스트와 AI의 텍스트를 대비하고 인간이 기록과 소통에 사용하는 이모지, 사진 등의 이미지와 AI가 생성한 이미지가 함께 만들어내는 익숙하지만 익숙하지 않은 경험을 만들고자 하였다.',
    thumbSrc: 'images/project12-04.jpg',
    images: [
      { src: 'images/project12-02.jpg' },
      { src: 'images/project12-01.jpg' },
      { src: 'images/project12-03.jpg' },
      { src: 'images/project12-05.jpg' },
      { src: 'images/project12-06.jpg' },
    ],
  },
  {
    id: 'hoam-35th',
    titleEn: 'Hoam Faculty House 35th Anniversary',
    titleKo: '',
    year: '2025',
    tags: ['identity'],
    tagLabel: 'Identity',
    desc: '',
    thumbSrc: 'images/project09-04.jpg',
    images: [
      { src: 'images/project09-01.jpg' },
      { src: 'images/project09-03.jpg' },
      { src: 'images/project09-04.jpg' },
      { src: 'images/project09-05.jpg' },
      { src: 'images/project09-06.jpg' },
    ],
  },
  {
    id: 'typographic-atlas',
    titleEn: 'ARTS CENTER SEOUL',
    titleKo: '서울아트센터',
    year: '2023',
    tags: ['identity'],
    tagLabel: 'Identity',
    desc: 'art direction: 임선아\ndesign: studio FORM TO FILL(김서영, 김성준)\n\n서울아트센터는 1,000석의 대형 연주홀과 300평의 전시장을 갖춘 복합 예술센터로 \'예술을 매개로 모이는 이들의 기분좋은 관계와 지역에 좋은 힘을 퍼뜨리는 활력\'을 가치로 삼았다. 다양한 예술가와 공연을 담아내면서도 아트센터의 단단한 중심을 잡아낼 수 있는 아이덴티티 시스템을 구축했다.\n\n---\n\nArts Center Seoul is a multidisciplinary cultural venue comprising a 1,000-seat concert hall and a large-scale exhibition gallery. Rooted in the belief that art brings people together and enriches local communities, the center promotes vibrant cultural exchange through diverse artistic programs. The identity system was developed to embrace a wide spectrum of artists and performances while establishing a strong visual foundation that reflects the center\'s unique character and enduring presence.',
    thumbSrc: 'images/project05-1.jpeg',
    thumbGradient: 'linear-gradient(135deg, #B8D4C0 0%, #789880 100%)',
    images: [
      { src: 'images/project05-1.jpeg' },
      { src: 'images/project05-2.jpeg' },
      { src: 'images/project05-3.jpeg' },
      { src: 'images/project05-4.jpeg' },
      { src: 'images/project05-5.jpeg' },
      { src: 'images/project05-6.jpeg' },
    ],
  },
  {
    id: 'metalwork-award-2023',
    titleEn: 'Metalwork & Jewelry Award',
    titleKo: '2023 올해의 금속공예가상',
    year: '2023',
    tags: ['graphic', 'editorial'],
    tagLabel: 'Graphic / Editorial',
    desc: '',
    thumbSrc: 'images/project10-01.jpg',
    thumbGradient: 'linear-gradient(135deg, #E8D5C0 0%, #C9A882 100%)',
    images: [
      { src: 'images/project10-01.jpg' },
      { src: 'images/project10-02.jpg' },
      { src: 'images/project10-03.jpg' },
      { src: 'images/project10-04.jpg' },
      { src: 'images/project10-05.jpg' },
      { src: 'images/project10-06.jpg' },
      { src: 'images/project10-07.jpg' },
      { src: 'images/project10-08.jpg' },
    ],
  },
  {
    id: 'prism-studio',
    titleEn: 'Prism Studios',
    titleKo: '스튜디오 프리즘',
    year: '2023',
    tags: ['identity'],
    tagLabel: 'Identity',
    desc: 'SBS의 자회사 스튜디오프리즘의 아이덴티티 디자인 작업. 다양한 테마의 콘텐츠의 아이덴티티를 담아낼 수 있는 디자인 시스템을 구현하였다.\n\n---\n\nIdentity design project for Prism Studios, a subsidiary of SBS. A flexible design system was developed to accommodate and express the identities of diverse content themes across various media platforms.\n\nVideo Copyright © Prism Studios.',
    thumbSrc: 'images/project13-10.mp4',
    images: [
      { src: 'images/project13-10.mp4' },
      { src: 'images/project13-01.jpg' },
      { src: 'images/project13-02.jpg' },
      { src: 'images/project13-03.jpg' },
      { src: 'images/project13-04.jpg' },
      { src: 'images/project13-05.jpg' },
      { src: 'images/project13-06.jpg' },
      { src: 'images/project13-07.jpg' },
      { src: 'images/project13-08.jpg' },
    ],
  },
  {
    id: 'museum-coloring-sticker',
    titleEn: '',
    titleKo: '국립중앙박물관 유물 컬러링 스티커북',
    year: '2023',
    tags: ['identity', 'graphic'],
    tagLabel: 'Identity / Graphic',
    desc: 'Design © Seona Lim, Jiyon Han\nPhotography courtesy of the National Museum of Korea.',
    thumbSrc: 'images/project14-01.jpg',
    images: [
      { src: 'images/project14-01.jpg' },
      { src: 'images/project14-02.jpg' },
      { src: 'images/project14-03.jpg' },
      { src: 'images/project14-05.jpg' },
      { src: 'images/project14-06.jpg' },
      { src: 'images/project14-07.jpg' },
    ],
  },
  {
    id: 'museum-bangasayoo',
    titleEn: '',
    titleKo: '국립중앙박물관 반가와사유 캐릭터 상품 디자인',
    year: '2023',
    tags: ['identity', 'graphic'],
    tagLabel: 'Identity / Graphic',
    desc: 'Design © Seona Lim, Jiyon Han\nPhotography courtesy of the National Museum of Korea.',
    thumbSrc: 'images/project15-02.jpg',
    images: [
      { src: 'images/project15-01.jpg' },
      { src: 'images/project15-02.jpg' },
      { src: 'images/project15-03.jpg' },
      { src: 'images/project15-04.jpg' },
    ],
  },
  {
    id: 'aeseogas-modern-literature',
    titleEn: '',
    titleKo: '애서가들: 근대문학 모티프 문화상품',
    year: '2018',
    tags: ['identity', 'graphic'],
    tagLabel: 'Identity / Graphic',
    desc: '',
    thumbSrc: 'images/project16-05.jpg',
    images: [
      { src: 'images/project16-01.jpg' },
      { src: 'images/project16-02.jpg' },
      { src: 'images/project16-03.jpg' },
      { src: 'images/project16-04.jpg' },
      { src: 'images/project16-05.jpg' },
      { src: 'images/project16-06.jpg' },
    ],
  },
  {
    id: 'woorigangsan',
    titleEn: '',
    titleKo: '《우리강산을 그리다》전시 문화상품 개발',
    year: '2020',
    tags: ['graphic', 'identity'],
    tagLabel: 'Graphic / Identity',
    desc: 'Design © Seona Lim, Jiyon Han\nPhotography courtesy of the National Museum of Korea.',
    thumbSrc: 'images/project17-07.jpg',
    images: [
      { src: 'images/project017-01.jpg' },
      { src: 'images/project17-02.jpg' },
      { src: 'images/project17-03.jpg' },
      { src: 'images/project17-04.jpg' },
      { src: 'images/project17-05.jpg' },
      { src: 'images/project17-06.jpg' },
    ],
  },
  {
    id: 'gourmet-graph-postcard',
    titleEn: 'Gourmet Graph Postcard',
    titleKo: '',
    year: '2018',
    tags: ['identity', 'graphic'],
    tagLabel: 'Identity / Graphic',
    desc: '',
    thumbSrc: 'images/project18-01.jpg',
    images: [
      { src: 'images/project18-02.jpg' },
      { src: 'images/project18-01.jpg' },
      { src: 'images/project18-03.jpg' },
      { src: 'images/project18-04.jpg' },
    ],
  },
];

/* ─── UTILS ────────────────────────────────────────────────────── */

function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

/* ─── INDEX PAGE ───────────────────────────────────────────────── */

function buildCard(project) {
  const a = document.createElement('a');
  a.className = 'project-card';
  a.href = `project.html?id=${project.id}`;
  a.dataset.tags = project.tags.join(' ');
  a.dataset.year = project.year;
  a.dataset.tagLabel = project.tagLabel;

  const thumbInner = project.thumbSrc
    ? project.thumbSrc.endsWith('.mp4')
      ? `<video src="${project.thumbSrc}" class="thumb-img" autoplay muted loop playsinline></video>`
      : `<img src="${project.thumbSrc}" class="thumb-img" alt="${project.titleEn}">`
    : `<div class="thumb-img" style="background:${project.thumbGradient};"></div>`;

  a.innerHTML = `
    <div class="thumb-wrap">${thumbInner}</div>
    <div class="card-meta">
      <span class="card-title">${project.titleKo} ${project.titleEn}</span>
      <span class="card-year">${project.year}</span>
      <span class="card-tag">${project.tagLabel.split(' / ').map(t => `<span class="card-tag-item">${t}</span>`).join('&nbsp;&nbsp;&nbsp;')}</span>
    </div>
  `;
  return a;
}

function initGrid() {
  const grid = document.getElementById('project-grid');
  if (!grid) return;

  let isListView = false;
  let sortCol = null;
  let sortDir = 'asc';
  const allCards = projects.map(p => buildCard(p));

  function getColCount() {
    return window.innerWidth < 768 ? 2 : 3;
  }

  function updateGridHeight() {
    if (isListView) return;
    const filterBar = document.querySelector('.filter-bar');
    if (!filterBar) return;
    grid.style.height = (window.innerHeight - filterBar.getBoundingClientRect().bottom) + 'px';
  }

  function distributeToGrid() {
    grid.querySelectorAll('.grid-col').forEach(c => c.remove());
    allCards.forEach(c => { if (c.parentNode) c.parentNode.removeChild(c); });

    const n = getColCount();
    const cols = Array.from({ length: n }, () => {
      const col = document.createElement('div');
      col.className = 'grid-col';
      grid.appendChild(col);
      return col;
    });

    let idx = 0;
    allCards.forEach(card => {
      if (!card.classList.contains('hidden')) {
        cols[idx % n].appendChild(card);
        idx++;
      }
    });

    updateGridHeight();
  }

  // List view header
  const listHeader = document.createElement('div');
  listHeader.className = 'list-view-header';
  listHeader.innerHTML = `
    <span class="list-header-no">NO.</span>
    <span class="list-header-name">Name</span>
    <button class="list-sort-btn" data-sort="year" data-label="Year">Year</button>
    <button class="list-sort-btn" data-sort="tagLabel" data-label="Type">Type</button>
  `;

  function flattenToList() {
    grid.querySelectorAll('.grid-col').forEach(col => {
      while (col.firstChild) grid.appendChild(col.firstChild);
      col.remove();
    });
    allCards.forEach(c => { if (!c.parentNode) grid.appendChild(c); });
    grid.insertBefore(listHeader, grid.firstChild);
    grid.style.height = '';
  }

  function updateSortBtns() {
    listHeader.querySelectorAll('.list-sort-btn').forEach(btn => {
      const active = btn.dataset.sort === sortCol;
      btn.classList.toggle('sort-active', active);
      btn.textContent = active
        ? `${btn.dataset.label} ${sortDir === 'asc' ? '▲' : '▼'}`
        : btn.dataset.label;
    });
  }

  function applySort() {
    if (!sortCol || !isListView) return;
    const cards = [...grid.querySelectorAll('.project-card')];
    cards.sort((a, b) => {
      const cmp = (a.dataset[sortCol] || '').localeCompare(b.dataset[sortCol] || '');
      return sortDir === 'asc' ? cmp : -cmp;
    });
    cards.forEach(card => grid.appendChild(card));
  }

  listHeader.querySelectorAll('.list-sort-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (sortCol === btn.dataset.sort) {
        sortDir = sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        sortCol = btn.dataset.sort;
        sortDir = 'asc';
      }
      updateSortBtns();
      applySort();
    });
  });

  // Initial render
  distributeToGrid();

  // Apply filter from URL param
  const urlFilter = getParam('filter');
  if (urlFilter) {
    const matchBtn = document.querySelector(`.filter-btn[data-filter="${urlFilter}"]`);
    if (matchBtn) matchBtn.click();
  }

  // Filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      allCards.forEach(card => {
        const match = filter === 'all' || card.dataset.tags.includes(filter);
        card.classList.toggle('hidden', !match);
      });
      if (!isListView) distributeToGrid();
    });
  });

  // View toggle
  const viewBtns = document.querySelectorAll('.view-btn');
  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      isListView = btn.dataset.view === 'list';
      grid.classList.toggle('list-view', isListView);
      if (isListView) {
        flattenToList();
      } else {
        if (listHeader.parentNode === grid) grid.removeChild(listHeader);
        distributeToGrid();
      }
    });
  });

  // Recalculate on resize — width change: re-distribute; height-only change (mobile address bar): just update height
  let resizeTimer;
  let lastWidth = window.innerWidth;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!isListView) {
        const currentWidth = window.innerWidth;
        if (currentWidth !== lastWidth) {
          lastWidth = currentWidth;
          distributeToGrid();
        } else {
          updateGridHeight();
        }
      }
    }, 100);
  });
}

/* ─── PROJECT DETAIL PAGE ──────────────────────────────────────── */

function initDetail() {
  const root = document.getElementById('project-detail');
  if (!root) return;

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      window.location.href = filter === 'all' ? 'index.html' : `index.html?filter=${filter}`;
    });
  });

  const id = getParam('id');
  console.log('[initDetail] search=' + window.location.search + ' id=' + JSON.stringify(id));

  const project = projects.find(p => p.id === id);

  if (!project) {
    console.warn('[initDetail] no match. id=' + id + ' available=' + projects.map(p => p.id).join(','));
    window.location.replace('index.html');
    return;
  }

  document.title = `${project.titleEn} — Portfolio`;

  const makeImgInner = (img) => {
    if (!img.src) return `<div class="img-placeholder" style="background:${img.bg};"></div>`;
    if (img.src.endsWith('.mp4')) return `<video src="${img.src}" class="img-placeholder" autoplay muted loop playsinline></video>`;
    return `<img src="${img.src}" class="img-placeholder" alt="${project.titleEn}">`;
  };

  const imagesHtml = (() => {
    const imgs = project.images;
    let html = '';
    let i = 0;
    while (i < imgs.length) {
      if (imgs[i].pair && imgs[i + 1]?.pair) {
        html += `<div class="detail-img-row"><div class="detail-img-section">${makeImgInner(imgs[i])}</div><div class="detail-img-section">${makeImgInner(imgs[i + 1])}</div></div>`;
        i += 2;
      } else {
        html += `<div class="detail-img-section">${makeImgInner(imgs[i])}</div>`;
        i++;
      }
    }
    return html;
  })();

  root.innerHTML = `
    <div class="detail-images">${imagesHtml}</div>
    <div class="detail-divider"></div>
    <div class="detail-text">
      <div class="detail-text-meta">${project.year}&nbsp;&nbsp;${project.tagLabel.split(' / ').map(t => `<span class="detail-text-tag">${t}</span>`).join('&nbsp;&nbsp;&nbsp;')}</div>
      <h1 class="detail-text-title">${project.titleKo} ${project.titleEn}</h1>
      ${(() => {
        const parts = project.desc.split('\n\n---\n\n');
        if (parts.length > 1) {
          const koParts = parts[0].split('\n\n');
          if (koParts.length > 1) {
            const koMeta = koParts[0];
            const koBody = koParts.slice(1).join('\n\n');
            const enParas = parts[1].split('\n\n').map(p => `<p class="detail-text-desc detail-text-desc-en">${p}</p>`).join('');
            return `<p class="detail-text-desc detail-text-meta-block">${koMeta}</p><p class="detail-text-desc detail-text-desc-ko">${koBody}</p>${enParas}`;
          }
          const enParas = parts[1].split('\n\n').map(p => `<p class="detail-text-desc detail-text-desc-en">${p}</p>`).join('');
          return `<p class="detail-text-desc detail-text-desc-ko">${parts[0]}</p>${enParas}`;
        }
        return project.desc.split('\n\n').map(p => {
          const isLabel = /^<strong>[^<]*<\/strong>$/.test(p.trim());
          return `<p class="detail-text-desc${isLabel ? ' detail-text-label' : ''}">${p.replace(/\n/g, '<br>')}</p>`;
        }).join('');
      })()}
    </div>
  `;
}

/* ─── INIT ─────────────────────────────────────────────────────── */

function initAbout() {
  const leftCol = document.querySelector('.about-col:first-child');
  const rightCol = document.querySelector('.about-col:last-child');
  if (!leftCol || !rightCol) return;

  function syncHeight() {
    rightCol.style.paddingBottom = '';
    const diff = leftCol.scrollHeight - rightCol.scrollHeight;
    if (diff > 0) {
      const currentPb = parseFloat(getComputedStyle(rightCol).paddingBottom) || 0;
      rightCol.style.paddingBottom = (currentPb + diff) + 'px';
    }
  }

  syncHeight();
  window.addEventListener('resize', syncHeight);
}

function init() {
  initGrid();
  initDetail();
  initAbout();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
