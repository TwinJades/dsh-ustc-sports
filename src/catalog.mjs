/**
 * Curated, offline catalog of USTC sports venues.
 *
 * Every fact below comes from public USTC pages listed in SOURCES. The primary
 * source for opening hours and reservation requirements is the annex of the
 * 2025 venue rules (published 2025-11-20). No runtime scraping or booking is
 * performed by the plugin.
 */

export const CATALOG_VERSION = '2026.12.21';
export const VERIFIED_AT = '2026-12-21';
export const RESERVATION_URL = 'https://sport.ustc.edu.cn/';

export const CAMPUSES = Object.freeze([
  '东区',
  '中区',
  '西区',
  '南区',
  '高新园区',
  '太湖路园区'
]);

export const SPORTS = Object.freeze([
  '羽毛球',
  '篮球',
  '足球',
  '网球',
  '乒乓球',
  '游泳',
  '健身',
  '田径/跑步',
  '气排球',
  '排球',
  '台球',
  '门球',
  '体操/舞蹈',
  '冰上运动',
  '综合运动'
]);

export const CAMPUS_ALIASES = Object.freeze({
  '东区': ['东区', '东校区', 'east', 'east campus', 'eastcampus'],
  '中区': ['中区', '中校区', 'central', 'central campus', 'centralcampus'],
  '西区': ['西区', '西校区', 'west', 'west campus', 'westcampus'],
  '南区': ['南区', '南校区', 'south', 'south campus', 'southcampus'],
  '高新园区': ['高新园区', '高新区', '高新校区', '高新', 'high-tech', 'hightech', 'high tech', 'gaoxin'],
  '太湖路园区': ['太湖路园区', '太湖路', '太湖路校区', 'taihu', 'taihu road']
});

export const SPORT_ALIASES = Object.freeze({
  '羽毛球': ['羽毛球', '羽球', 'badminton'],
  '篮球': ['篮球', 'basketball'],
  '足球': ['足球', 'soccer', 'football'],
  '网球': ['网球', 'tennis'],
  '乒乓球': ['乒乓球', 'table tennis', 'tabletennis', 'ping pong', 'pingpong'],
  '游泳': ['游泳', '泳池', '游泳池', 'swimming', 'swimming pool', 'swimmingpool'],
  '健身': ['健身', '健身房', 'gym', 'fitness', '力量训练', '力量'],
  '田径/跑步': ['田径', '跑步', '慢跑', '塑胶跑道', '跑道', 'running', 'jogging', 'track'],
  '气排球': ['气排球', '排球', 'air volleyball', 'airvolleyball'],
  '排球': ['排球', 'volleyball'],
  '台球': ['台球', '桌球', 'billiards', 'snooker'],
  '门球': ['门球', 'gateball', 'croquet'],
  '体操/舞蹈': ['体操', '舞蹈', '形体', 'gymnastics', 'dance'],
  '冰上运动': ['冰上运动', '冰上', '滑冰', '冰场', '冰球', 'ice skating', 'iceskating', 'skating', 'ice rink', 'icerink'],
  '综合运动': ['综合运动', '运动场', 'sports field', 'sportsfield']
});

export const RESERVATION_MODE_LABELS = Object.freeze({
  required: '需要预约',
  group_only: '仅团体需要预约',
  not_required: '无需预约',
  student_only: '仅限学生健身',
  unlisted: '暂未公开'
});

export const POLICY = Object.freeze({
  teachingPriority: '各类体育场馆开放期间优先保障体育教学；非教学期间，师生个人或团体使用场馆须提前预约。',
  individualChannels: Object.freeze([
    '“中国科大保卫与校园管理处”微信公众号 → “体育场馆预约”',
    '“中国科大体育运动预约管理小程序”',
    '体育运动预约管理系统（统一身份认证，https://sport.ustc.edu.cn/）'
  ]),
  groupApplications: '团体使用须按校方流程预约；短期团体比赛等活动应提前 3 个工作日预约，并提交申请表等材料。',
  cancelBeforeMinutes: 60,
  noShowBlacklistThreshold: 2,
  blacklistDays: 30,
  campusCardRequired: true,
  outsiderPolicy: '原则上严禁校外人员进馆。',
  openingAdjustmentNote: '开放时间结合季节以及实际使用情况调整，如有调整将另行通知（校方 2025 版规定附表备注）。',
  systemNote: '2025 版规定注明“场馆统一预约系统正在开发中，将陆续投入使用。在新系统投入使用前，原系统将继续使用”。当前校方体育运动预约管理系统使用统一身份认证登录；实际可用场馆、时段和预约渠道以系统显示及校方最新通知为准。',
  supervisionPhone: '0551-63603159'
});

export const SOURCES = Object.freeze([
  Object.freeze({
    id: 'bwc-rules-2025',
    shortTitle: '2025版场馆管理规定',
    title: '中国科学技术大学体育活动场馆预约及使用管理规定（2025 版）',
    publisher: '中国科学技术大学保卫与校园管理处',
    publishedAt: '2025-11-20',
    accessedAt: VERIFIED_AT,
    url: 'https://bwc.ustc.edu.cn/2025/1120/c39434a709626/page.htm',
    documentUrl: 'https://bwc.ustc.edu.cn/_upload/article/files/b0/56/c627049745e19f02d5678aed872a/d5af5d3e-4641-4089-824f-8cc909071169.pdf',
    kind: 'rules',
    note: '附表列出各校区体育场馆的开放时间、闭馆情况与预约要求；正文规定提前预约、取消、黑名单、入馆和团体申请等规则。'
  }),
  Object.freeze({
    id: 'bwc-personal-2025',
    shortTitle: '个人预约通知',
    title: '体育场馆个人预约',
    publisher: '中国科学技术大学保卫与校园管理处',
    publishedAt: '2025-07-25',
    accessedAt: VERIFIED_AT,
    url: 'https://bwc.ustc.edu.cn/2025/0725/c39423a692604/page.htm',
    kind: 'notice',
    note: '提供“中国科大体育运动预约管理小程序”微信扫码入口。'
  }),
  Object.freeze({
    id: 'sport-portal',
    shortTitle: '体育运动预约管理系统',
    title: '体育运动预约管理系统（中国科学技术大学）',
    publisher: '中国科学技术大学',
    publishedAt: null,
    accessedAt: VERIFIED_AT,
    url: RESERVATION_URL,
    kind: 'portal',
    note: '统一身份认证登录入口。抓取时页面响应头 Last-Modified 为 2026-11-23；本插件只把该地址作为官方预约入口，不自动登录或提交预约。'
  }),
  Object.freeze({
    id: 'tj-center-profile',
    shortTitle: '体育教学中心简介',
    title: '中心简介',
    publisher: '中国科学技术大学体育教学中心',
    publishedAt: null,
    accessedAt: VERIFIED_AT,
    url: 'https://www.tj.ustc.edu.cn/1454/list.htm',
    kind: 'facility-intro',
    note: '页面未标注发布日期；列出各校区体育馆、气膜馆、游泳馆、田径场、球场与健身房的数量与类型。'
  }),
  Object.freeze({
    id: 'tj-venue-intro',
    shortTitle: '场地介绍',
    title: '场地介绍',
    publisher: '中国科学技术大学体育教学中心',
    publishedAt: null,
    accessedAt: VERIFIED_AT,
    url: 'https://www.tj.ustc.edu.cn/1441/list.htm',
    kind: 'facility-intro',
    note: '页面未标注发布日期；列有东区田径场、中区健身房/篮球馆/羽毛球馆/搏击馆/台球室/游泳馆、西区气膜馆/乒乓球馆/健身房、南区体育馆、高新区田径场/舞蹈房/篮球馆等。'
  }),
  Object.freeze({
    id: 'employment-campus-life',
    shortTitle: '科大生活场馆介绍',
    title: '科大生活（综合体育中心与健身场馆介绍）',
    publisher: '中国科学技术大学人力资源部',
    publishedAt: null,
    accessedAt: VERIFIED_AT,
    url: 'https://employment.ustc.edu.cn/cn/indexinfo.aspx?sign=172',
    kind: 'facility-intro',
    note: '页面未标注发布日期；介绍中区综合体育中心（综合馆、训练馆、游泳馆、户外运动场）以及中区、东区、西区健身房/健身空间的位置与设施。'
  }),
  Object.freeze({
    id: 'bwc-form-2026',
    shortTitle: '场馆使用申请表通知',
    title: '中国科学技术大学体育活动场馆使用申请表（含东、中、西、高新园区及太湖路园区）',
    publisher: '中国科学技术大学保卫与校园管理处',
    publishedAt: '2026-10-10',
    accessedAt: VERIFIED_AT,
    url: 'https://bwc.ustc.edu.cn/2025/1120/c40358a709624/page.htm',
    documentUrl: 'https://bwc.ustc.edu.cn/_upload/article/files/3a/10/d6e9aa104c579e9aee531358c424/edfaf8ac-ca36-4958-8717-104f9ffaca7e.docx',
    kind: 'form',
    note: '页面发布时间为 2026-10-10；附件文件名已包含太湖路园区，正文重申 2025 版管理规定。'
  }),
  Object.freeze({
    id: 'air-dome-move-2025',
    shortTitle: '气膜馆迁移通知',
    title: '关于西区气膜馆迁移的通知',
    publisher: '中国科学技术大学体育教学中心、基本建设处、保卫与校园管理处',
    publishedAt: '2025-09-16',
    accessedAt: VERIFIED_AT,
    url: 'https://www.ustc.edu.cn/info/1364/23864.htm',
    kind: 'notice',
    note: '2025-09-20 至 2025-10-24 对西区气膜馆进行拆除及迁移施工，期间馆内课程教学、办公、文体活动暂停。'
  }),
  Object.freeze({
    id: 'ice-rink-2026',
    shortTitle: 'CO₂绿色冰场启用',
    title: '中国科大举行CO₂绿色冰场捐赠暨启动仪式',
    publisher: '中国科学技术大学新闻网',
    publishedAt: '2026-01-16',
    accessedAt: VERIFIED_AT,
    url: 'https://news.ustc.edu.cn/info/1055/93786.htm',
    kind: 'news',
    note: '2026-01-15 在西区气膜馆举行启动仪式，CO₂绿色冰场正式启用。'
  }),
  Object.freeze({
    id: 'west-badminton-2024',
    shortTitle: '西区气膜馆羽毛球赛',
    title: '羽动青春，挥洒赛场——记近代力学系2023级硕士研究生班羽毛球赛',
    publisher: '中国科学技术大学近代力学系',
    publishedAt: '2024-09-26',
    accessedAt: VERIFIED_AT,
    url: 'https://mech.ustc.edu.cn/2024/0926/c4596a654925/page.htm',
    kind: 'news',
    note: '2024-09-22 在西区气膜馆举办羽毛球比赛。'
  }),
  Object.freeze({
    id: 'taihu-open-2026',
    shortTitle: '太湖路园区启用',
    title: '中国科大太湖路园区启用',
    publisher: '中国科学技术大学新闻网',
    publishedAt: '2026-09-01',
    accessedAt: VERIFIED_AT,
    url: 'https://news.ustc.edu.cn/info/1055/96082.htm',
    kind: 'news',
    note: '2026-09-01 太湖路园区正式启用。'
  }),
  Object.freeze({
    id: 'taihu-media-2026',
    shortTitle: '太湖路园区媒体报道',
    title: '【新安晚报】中国科大太湖路园区今日启用',
    publisher: '中国科学技术大学新闻网（转载新安晚报）',
    publishedAt: '2026-09-02',
    accessedAt: VERIFIED_AT,
    url: 'https://news.ustc.edu.cn/info/1056/96090.htm',
    kind: 'media',
    note: '报道称太湖路园区内包括化学材料楼、学术交流中心、学生宿舍、运动场等。'
  }),
  Object.freeze({
    id: 'east-table-tennis-2026',
    shortTitle: '东区乒乓球馆通知',
    title: '关于举办中国科学技术大学第十八届教职工乒乓球比赛（单项赛）的通知',
    publisher: '中国科学技术大学工会',
    publishedAt: '2026-12-07',
    accessedAt: VERIFIED_AT,
    url: 'https://igonghui.ustc.edu.cn/news/show/243',
    kind: 'notice',
    note: '比赛地点为东校区乒乓球馆（田径场西侧人文楼一楼）。'
  }),
  Object.freeze({
    id: 'central-badminton-2026',
    shortTitle: '中区羽毛球赛',
    title: '我校第五届“与师俱进”师生羽毛球混合团体赛落幕',
    publisher: '中国科学技术大学新闻网',
    publishedAt: '2026-11-25',
    accessedAt: VERIFIED_AT,
    url: 'https://news.ustc.edu.cn/info/1055/97039.htm',
    kind: 'news',
    note: '2026-11-21 在中区综合体育馆举行羽毛球比赛。'
  }),
  Object.freeze({
    id: 'south-volleyball-2026',
    shortTitle: '南区气排球赛',
    title: '学校第四届教职工气排球混合赛成功举办',
    publisher: '中国科学技术大学新闻网',
    publishedAt: '2026-11-05',
    accessedAt: VERIFIED_AT,
    url: 'https://news.ustc.edu.cn/info/1055/96828.htm',
    kind: 'news',
    note: '2026-10-31 至 11-01 在南区体育馆举行教职工气排球比赛。'
  })
]);

export const SOURCE_MAP = new Map(SOURCES.map((source) => [source.id, source]));

const OPENING_RULES = '2025-11-20';

function res(mode, note) {
  return Object.freeze({ mode, label: RESERVATION_MODE_LABELS[mode], note });
}

function outdoor(hours, lightsOut, closedDays = '不闭馆', note = '') {
  return Object.freeze({ hours, closedDays, lightsOut, note, asOf: OPENING_RULES });
}

function indoor(hours, closedDays = '不闭馆', note = '') {
  return Object.freeze({ hours, closedDays, lightsOut: null, note, asOf: OPENING_RULES });
}

export const VENUES = Object.freeze([
  // ── 东区 ────────────────────────────────────────────────────────────────
  Object.freeze({
    id: 'east-track',
    name: '东区田径场（塑胶跑道）',
    campus: '东区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['田径/跑步']),
    location: '东区田径场',
    summary: '东区户外塑胶跑道与田径场，适合日常跑步；校方场地介绍列有东区田径场与主席台。',
    opening: outdoor('全天开放', '23:30 熄灯', '不闭馆', '校方场地介绍列有东区田径场与主席台。'),
    reservation: res('not_required', '个人日常锻炼无需预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-venue-intro', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'east-tennis',
    name: '东区网球场',
    campus: '东区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['网球']),
    location: '东区户外体育场地',
    summary: '东区户外网球场；校方附表列为“需要预约”，23:30 熄灯。',
    opening: outdoor('全天开放', '23:30 熄灯'),
    reservation: res('required', '使用前须通过校方渠道预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'east-basketball',
    name: '东区篮球场',
    campus: '东区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['篮球']),
    location: '东区户外体育场地',
    summary: '东区户外篮球场；个人使用不需要预约，团体使用须预约。',
    opening: outdoor('全天开放', '23:30 熄灯'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'east-football',
    name: '东区足球场',
    campus: '东区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['足球']),
    location: '东区户外体育场地',
    summary: '东区户外足球场；个人使用不需要预约，团体使用须预约，22:00 熄灯。',
    opening: outdoor('全天开放', '22:00 熄灯'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'east-gym',
    name: '东区师活文体中心健身房',
    campus: '东区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['健身']),
    location: '东区师生活动中心四楼（校方人才招聘网介绍）',
    summary: '师生活动中心文体中心健身房；校方附表列为周一闭馆、仅团体需要预约。校方介绍称该中心还设多功能厅、排练厅与棋牌室。',
    opening: indoor('08:00–22:30', '周一闭馆'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'employment-campus-life'])
  }),
  Object.freeze({
    id: 'east-badminton',
    name: '东区羽毛球馆',
    campus: '东区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['羽毛球']),
    location: '东区（2025版附表名称）',
    summary: '东区羽毛球馆；校方 2025 版附表列为 8:00–22:30、不闭馆、需要预约。',
    opening: indoor('08:00–22:30', '不闭馆', '旧版 2017 服务指南曾称“东区体育馆”，其开放时间与名称未再沿用。'),
    reservation: res('required', '使用前须通过校方渠道预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([
      '2017 年旧版服务指南中的开放时间与 2025 版附表不一致，本目录统一采用 2025 版附表。'
    ]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'east-table-tennis',
    name: '东区乒乓球馆',
    campus: '东区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['乒乓球']),
    location: '东区田径场西侧人文楼一楼（校方工会 2026-12-07 通知）',
    summary: '东区乒乓球馆；校方 2025 版附表列为 8:00–22:30、不闭馆、需要预约。',
    opening: indoor('08:00–22:30'),
    reservation: res('required', '使用前须通过校方渠道预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'east-table-tennis-2026'])
  }),

  // ── 中区 ────────────────────────────────────────────────────────────────
  Object.freeze({
    id: 'central-tennis',
    name: '中区网球场',
    campus: '中区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['网球']),
    location: '中校区户外运动场（综合体育中心户外运动场含网球场）',
    summary: '中校区户外网球场；校方附表列为需要预约，23:30 熄灯。',
    opening: outdoor('全天开放', '23:30 熄灯'),
    reservation: res('required', '使用前须通过校方渠道预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'employment-campus-life'])
  }),
  Object.freeze({
    id: 'central-basketball',
    name: '中区篮球场',
    campus: '中区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['篮球']),
    location: '中校区户外运动场',
    summary: '中校区户外篮球场；个人使用不需要预约，团体使用须预约。',
    opening: outdoor('全天开放', '23:30 熄灯'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'employment-campus-life'])
  }),
  Object.freeze({
    id: 'central-complex',
    name: '中区综合馆',
    campus: '中区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['羽毛球', '篮球', '排球']),
    location: '中校区综合体育中心综合馆',
    summary: '综合体育中心主场馆，校方新闻显示承办羽毛球、篮球、排球等活动；场地介绍列有中区羽毛球馆、篮球馆。',
    opening: indoor('08:00–23:00', '不闭馆', '2026 年开学典礼等校级活动可能临时占用场地，具体开放场次以预约系统为准。'),
    reservation: res('required', '使用前须通过校方渠道预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([
      '大型校级活动期间可能临时调整或占用场地；预约界面显示“不可选”表示有教学课程或已约满。'
    ]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'employment-campus-life', 'tj-venue-intro', 'central-badminton-2026'])
  }),
  Object.freeze({
    id: 'central-training',
    name: '中区训练馆（含健身房）',
    campus: '中区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['篮球', '健身']),
    location: '中校区综合体育中心训练馆（含中区健身房）',
    summary: '标准篮球训练场馆（校方人才招聘网介绍），内设约 522㎡ 中区健身房；校方附表列为“仅团体需要预约”。',
    opening: indoor('08:00–23:00', '不闭馆', '训练馆与健身房主要用于教学、训练及团体活动；个人使用以现场与预约系统为准。'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([
      '校方附表将训练馆与健身房合并列为“仅团体需要预约”，个人健身开放安排请以现场与系统为准。'
    ]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'employment-campus-life', 'tj-center-profile', 'tj-venue-intro'])
  }),
  Object.freeze({
    id: 'central-pool',
    name: '中区游泳馆',
    campus: '中区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['游泳']),
    location: '中校区综合体育中心游泳馆',
    summary: '50 米×21 米×8 道标准竞赛泳池（校方人才招聘网介绍）；校方附表列为 13:00–21:30、周一闭馆、需要预约。',
    opening: indoor('13:00–21:30', '周一闭馆'),
    reservation: res('required', '使用前须通过校方渠道预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'employment-campus-life', 'tj-center-profile', 'tj-venue-intro'])
  }),
  Object.freeze({
    id: 'central-yuedong',
    name: '中区悦动空间',
    campus: '中区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['健身']),
    location: '中校区宿舍 5 号楼架空层（校方人才招聘网介绍）',
    summary: '约 220㎡ 学生健身空间，设有氧运动区、水阻器材区、力量区和自由力量区，配更衣室；校方附表列为“仅限学生健身”。',
    opening: indoor('06:00–22:00', '不闭馆', '校方附表“是否需要预约”一栏为“仅限学生健身”，未单列预约方式。'),
    reservation: res('student_only', '校方附表列为“仅限学生健身”，未单列预约方式；请以预约系统及现场为准。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'employment-campus-life'])
  }),

  // ── 西区 ────────────────────────────────────────────────────────────────
  Object.freeze({
    id: 'west-track',
    name: '西区田径场（塑胶跑道）',
    campus: '西区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['田径/跑步']),
    location: '西区田径场',
    summary: '西区户外塑胶跑道与田径场；校方附表列为无需预约，23:00 熄灯。',
    opening: outdoor('全天开放', '23:00 熄灯'),
    reservation: res('not_required', '个人日常锻炼无需预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'west-basketball',
    name: '西区篮球场',
    campus: '西区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['篮球']),
    location: '西区户外体育场地',
    summary: '西区户外篮球场；个人使用不需要预约，团体使用须预约。',
    opening: outdoor('全天开放', '23:00 熄灯'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'west-table-tennis',
    name: '西区师活乒乓球馆',
    campus: '西区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['乒乓球']),
    location: '西区师生活动中心（2025版附表：西活乒乓球馆）',
    summary: '西区师生活动中心乒乓球馆；校方 2025 版附表列为 8:00–22:30、不闭馆、需要预约。',
    opening: indoor('08:00–22:30'),
    reservation: res('required', '使用前须通过校方渠道预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-venue-intro'])
  }),
  Object.freeze({
    id: 'west-gym',
    name: '西区师活健身房',
    campus: '西区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['健身']),
    location: '西区师生活动中心 1 楼及活动中心外草地（健身岛）',
    summary: '含健身房与室外健身岛，以力量器械为主（校方人才招聘网介绍）；校方附表列为周二闭馆、仅团体需要预约。',
    opening: indoor('08:00–22:30', '周二闭馆'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'employment-campus-life', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'west-air-dome',
    name: '西区气膜馆',
    campus: '西区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['羽毛球', '冰上运动']),
    location: '西区',
    summary: '校方 2025 版附表列为 8:00–22:30、不闭馆、需要预约；校方新闻显示馆内曾举办羽毛球赛，2026 年 1 月 CO₂ 绿色冰场在此启用。',
    opening: indoor('08:00–22:30', '不闭馆', '开放时间来自 2025 版附表；冰上运动与羽毛球的具体场次、占用情况以官方系统及现场通知为准。'),
    reservation: res('required', '使用前须通过校方渠道预约；冰上运动等新项目的预约方式以官方系统为准。'),
    tips: Object.freeze([
      '2025-09-20 至 2025-10-24 校方对西区气膜馆进行拆除及迁移施工，期间教学与活动暂停。',
      '2026-01-15 CO₂ 绿色冰场在西区气膜馆举行启用仪式；场馆用途与开放项目可能调整，请以校方最新通知为准。'
    ]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'west-badminton-2024', 'air-dome-move-2025', 'ice-rink-2026', 'tj-center-profile'])
  }),

  // ── 南区 ────────────────────────────────────────────────────────────────
  Object.freeze({
    id: 'south-track',
    name: '南区田径场（塑胶跑道）',
    campus: '南区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['田径/跑步']),
    location: '南区田径场',
    summary: '南区户外塑胶跑道与田径场；校方附表列为无需预约，22:00 熄灯。',
    opening: outdoor('全天开放', '22:00 熄灯'),
    reservation: res('not_required', '个人日常锻炼无需预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'south-football',
    name: '南区足球场',
    campus: '南区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['足球']),
    location: '南区户外体育场地',
    summary: '南区户外足球场；个人使用不需要预约，团体使用须预约。',
    opening: outdoor('全天开放', '22:00 熄灯'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'south-basketball',
    name: '南区篮球场',
    campus: '南区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['篮球']),
    location: '南区户外体育场地',
    summary: '南区户外篮球场；个人使用不需要预约，团体使用须预约。',
    opening: outdoor('全天开放', '22:00 熄灯'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'south-gateball',
    name: '南区门球场',
    campus: '南区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['门球']),
    location: '南区户外体育场地',
    summary: '南区户外门球场；个人使用不需要预约，团体使用须预约。',
    opening: outdoor('全天开放', '22:00 熄灯'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025'])
  }),
  Object.freeze({
    id: 'south-gym',
    name: '南区体育馆',
    campus: '南区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['气排球']),
    location: '南区体育馆',
    summary: '校方新闻显示南区体育馆多次举办教职工气排球比赛；2025 版附表列为 8:00–22:30、不闭馆、仅团体需要预约。',
    opening: indoor('08:00–22:30', '不闭馆', '校方附表仅列“体育馆”并要求团体预约；具体项目与个人开放安排以官方系统为准。'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([
      '校方新闻可确认气排球比赛在此举办；其他项目是否对个人开放未在公开页面列明。'
    ]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'south-volleyball-2026', 'tj-venue-intro'])
  }),
  Object.freeze({
    id: 'south-pool',
    name: '南区室外游泳池',
    campus: '南区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['游泳']),
    location: '南区',
    summary: '校方《中心简介》列出的室外游泳池；目前未检索到公开的开放时间与预约安排，请以校方最新通知和预约系统为准。',
    opening: Object.freeze({
      hours: '暂未公开',
      closedDays: '以校方通知为准',
      lightsOut: null,
      note: '校方《中心简介》列有南校区室外游泳池；2025 版开放预约附表未单列，开放时间与预约方式未公开。',
      asOf: null
    }),
    reservation: res('unlisted', '校方公开信息未单列预约方式，暂无法确认开放季节与时段；请以官方系统与现场通知为准。'),
    tips: Object.freeze([
      '仅确认场馆存在；开放季节、时段与预约方式未公开，不提供推测信息。'
    ]),
    coverage: 'partial',
    sourceIds: Object.freeze(['tj-center-profile'])
  }),

  // ── 高新园区 ────────────────────────────────────────────────────────────
  Object.freeze({
    id: 'hightech-track',
    name: '高新园区田径场（塑胶跑道）',
    campus: '高新园区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['田径/跑步']),
    location: '高新园区户外体育场地',
    summary: '高新园区户外塑胶跑道与田径场；校方附表列为无需预约，22:30 熄灯。',
    opening: outdoor('全天开放', '22:30 熄灯'),
    reservation: res('not_required', '个人日常锻炼无需预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'hightech-football',
    name: '高新园区足球场',
    campus: '高新园区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['足球']),
    location: '高新园区户外体育场地',
    summary: '高新园区户外足球场；个人使用不需要预约，团体使用须预约。',
    opening: outdoor('全天开放', '22:30 熄灯'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'hightech-basketball',
    name: '高新园区篮球馆（含健身馆）',
    campus: '高新园区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['篮球', '健身']),
    location: '高新园区体育馆',
    summary: '高新园区篮球馆（含健身馆）；校方附表列为 8:00–22:30、不闭馆、仅团体需要预约。',
    opening: indoor('08:00–22:30', '不闭馆', '校方附表将篮球馆与健身馆合并列出，并要求团体预约；个人开放安排以官方系统为准。'),
    reservation: res('group_only', '个人使用不需要预约；团体使用须提前预约。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile', 'tj-venue-intro'])
  }),
  Object.freeze({
    id: 'hightech-badminton',
    name: '高新园区羽毛球馆',
    campus: '高新园区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['羽毛球']),
    location: '高新园区体育馆',
    summary: '高新园区羽毛球馆；校方附表列为 8:00–22:30、不闭馆、需要预约。',
    opening: indoor('08:00–22:30'),
    reservation: res('required', '使用前须通过校方渠道预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'hightech-table-tennis',
    name: '高新园区乒乓球馆',
    campus: '高新园区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['乒乓球']),
    location: '高新园区体育馆',
    summary: '高新园区乒乓球馆；校方附表列为 8:00–22:30、不闭馆、需要预约。',
    opening: indoor('08:00–22:30'),
    reservation: res('required', '使用前须通过校方渠道预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-center-profile'])
  }),
  Object.freeze({
    id: 'hightech-billiards',
    name: '高新园区台球馆',
    campus: '高新园区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['台球']),
    location: '高新园区体育馆',
    summary: '高新园区台球馆；校方附表列为 8:00–22:30、不闭馆、需要预约。',
    opening: indoor('08:00–22:30'),
    reservation: res('required', '使用前须通过校方渠道预约。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025'])
  }),
  Object.freeze({
    id: 'hightech-gymnastics',
    name: '高新园区体操房',
    campus: '高新园区',
    facilityType: 'indoor',
    facilityTypeLabel: '室内',
    sports: Object.freeze(['体操/舞蹈']),
    location: '高新园区体育馆（场地介绍列有高新区舞蹈房）',
    summary: '高新园区体操房；校方附表列为 8:00–22:30、不闭馆、无需预约。校方场地介绍另列有高新区舞蹈房。',
    opening: indoor('08:00–22:30', '不闭馆', '校方附表：无需预约；场地介绍列有高新区舞蹈房，具体开放项目以现场为准。'),
    reservation: res('not_required', '个人日常活动无需预约；开放期间优先保障体育教学。'),
    tips: Object.freeze([]),
    coverage: 'full',
    sourceIds: Object.freeze(['bwc-rules-2025', 'tj-venue-intro'])
  }),

  // ── 太湖路园区 ──────────────────────────────────────────────────────────
  Object.freeze({
    id: 'taihu-field',
    name: '太湖路园区运动场',
    campus: '太湖路园区',
    facilityType: 'outdoor',
    facilityTypeLabel: '户外',
    sports: Object.freeze(['综合运动']),
    location: '太湖路园区（2026-09-01 启用）',
    summary: '太湖路园区于 2026 年 9 月 1 日启用，校方媒体报道园区包含运动场；2026-10-10 更新的场馆使用申请表文件名已含太湖路园区。具体运动项目、开放时段与预约方式尚未公开。',
    opening: Object.freeze({
      hours: '暂未公开',
      closedDays: '以校方通知为准',
      lightsOut: null,
      note: '校方公开报道仅确认园区设有运动场；具体项目、开放时间与预约方式尚未公开。',
      asOf: null
    }),
    reservation: res('unlisted', '未检索到公开的个人预约安排；团体使用可参考校方场馆使用申请表流程。'),
    tips: Object.freeze([
      '公开报道未列出具体运动项目，因此不将其标注为篮球、足球等具体场地。',
      '请以校方最新通知与官方预约系统为准。'
    ]),
    coverage: 'partial',
    sourceIds: Object.freeze(['taihu-open-2026', 'taihu-media-2026', 'bwc-form-2026'])
  })
]);

export function getSourceById(id) {
  return SOURCE_MAP.get(id) ?? null;
}
