window.__ModuleLoader__.load({id:'dsh-ustc-sports',factory:require=>{const module={exports:{}};var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.mjs
var client_exports = {};
__export(client_exports, {
  SportsCard: () => SportsCard,
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);
var import_react = __toESM(require("react"), 1);

// src/catalog.mjs
var CATALOG_VERSION = "2026.12.21";
var VERIFIED_AT = "2026-12-21";
var RESERVATION_URL = "https://sport.ustc.edu.cn/";
var CAMPUSES = Object.freeze([
  "\u4E1C\u533A",
  "\u4E2D\u533A",
  "\u897F\u533A",
  "\u5357\u533A",
  "\u9AD8\u65B0\u56ED\u533A",
  "\u592A\u6E56\u8DEF\u56ED\u533A"
]);
var SPORTS = Object.freeze([
  "\u7FBD\u6BDB\u7403",
  "\u7BEE\u7403",
  "\u8DB3\u7403",
  "\u7F51\u7403",
  "\u4E52\u4E53\u7403",
  "\u6E38\u6CF3",
  "\u5065\u8EAB",
  "\u7530\u5F84/\u8DD1\u6B65",
  "\u6C14\u6392\u7403",
  "\u6392\u7403",
  "\u53F0\u7403",
  "\u95E8\u7403",
  "\u4F53\u64CD/\u821E\u8E48",
  "\u51B0\u4E0A\u8FD0\u52A8",
  "\u7EFC\u5408\u8FD0\u52A8"
]);
var CAMPUS_ALIASES = Object.freeze({
  "\u4E1C\u533A": ["\u4E1C\u533A", "\u4E1C\u6821\u533A", "east", "east campus", "eastcampus"],
  "\u4E2D\u533A": ["\u4E2D\u533A", "\u4E2D\u6821\u533A", "central", "central campus", "centralcampus"],
  "\u897F\u533A": ["\u897F\u533A", "\u897F\u6821\u533A", "west", "west campus", "westcampus"],
  "\u5357\u533A": ["\u5357\u533A", "\u5357\u6821\u533A", "south", "south campus", "southcampus"],
  "\u9AD8\u65B0\u56ED\u533A": ["\u9AD8\u65B0\u56ED\u533A", "\u9AD8\u65B0\u533A", "\u9AD8\u65B0\u6821\u533A", "\u9AD8\u65B0", "high-tech", "hightech", "high tech", "gaoxin"],
  "\u592A\u6E56\u8DEF\u56ED\u533A": ["\u592A\u6E56\u8DEF\u56ED\u533A", "\u592A\u6E56\u8DEF", "\u592A\u6E56\u8DEF\u6821\u533A", "taihu", "taihu road"]
});
var SPORT_ALIASES = Object.freeze({
  "\u7FBD\u6BDB\u7403": ["\u7FBD\u6BDB\u7403", "\u7FBD\u7403", "badminton"],
  "\u7BEE\u7403": ["\u7BEE\u7403", "basketball"],
  "\u8DB3\u7403": ["\u8DB3\u7403", "soccer", "football"],
  "\u7F51\u7403": ["\u7F51\u7403", "tennis"],
  "\u4E52\u4E53\u7403": ["\u4E52\u4E53\u7403", "table tennis", "tabletennis", "ping pong", "pingpong"],
  "\u6E38\u6CF3": ["\u6E38\u6CF3", "\u6CF3\u6C60", "\u6E38\u6CF3\u6C60", "swimming", "swimming pool", "swimmingpool"],
  "\u5065\u8EAB": ["\u5065\u8EAB", "\u5065\u8EAB\u623F", "gym", "fitness", "\u529B\u91CF\u8BAD\u7EC3", "\u529B\u91CF"],
  "\u7530\u5F84/\u8DD1\u6B65": ["\u7530\u5F84", "\u8DD1\u6B65", "\u6162\u8DD1", "\u5851\u80F6\u8DD1\u9053", "\u8DD1\u9053", "running", "jogging", "track"],
  "\u6C14\u6392\u7403": ["\u6C14\u6392\u7403", "\u6392\u7403", "air volleyball", "airvolleyball"],
  "\u6392\u7403": ["\u6392\u7403", "volleyball"],
  "\u53F0\u7403": ["\u53F0\u7403", "\u684C\u7403", "billiards", "snooker"],
  "\u95E8\u7403": ["\u95E8\u7403", "gateball", "croquet"],
  "\u4F53\u64CD/\u821E\u8E48": ["\u4F53\u64CD", "\u821E\u8E48", "\u5F62\u4F53", "gymnastics", "dance"],
  "\u51B0\u4E0A\u8FD0\u52A8": ["\u51B0\u4E0A\u8FD0\u52A8", "\u51B0\u4E0A", "\u6ED1\u51B0", "\u51B0\u573A", "\u51B0\u7403", "ice skating", "iceskating", "skating", "ice rink", "icerink"],
  "\u7EFC\u5408\u8FD0\u52A8": ["\u7EFC\u5408\u8FD0\u52A8", "\u8FD0\u52A8\u573A", "sports field", "sportsfield"]
});
var RESERVATION_MODE_LABELS = Object.freeze({
  required: "\u9700\u8981\u9884\u7EA6",
  group_only: "\u4EC5\u56E2\u4F53\u9700\u8981\u9884\u7EA6",
  not_required: "\u65E0\u9700\u9884\u7EA6",
  student_only: "\u4EC5\u9650\u5B66\u751F\u5065\u8EAB",
  unlisted: "\u6682\u672A\u516C\u5F00"
});
var POLICY = Object.freeze({
  teachingPriority: "\u5404\u7C7B\u4F53\u80B2\u573A\u9986\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\uFF1B\u975E\u6559\u5B66\u671F\u95F4\uFF0C\u5E08\u751F\u4E2A\u4EBA\u6216\u56E2\u4F53\u4F7F\u7528\u573A\u9986\u987B\u63D0\u524D\u9884\u7EA6\u3002",
  individualChannels: Object.freeze([
    "\u201C\u4E2D\u56FD\u79D1\u5927\u4FDD\u536B\u4E0E\u6821\u56ED\u7BA1\u7406\u5904\u201D\u5FAE\u4FE1\u516C\u4F17\u53F7 \u2192 \u201C\u4F53\u80B2\u573A\u9986\u9884\u7EA6\u201D",
    "\u201C\u4E2D\u56FD\u79D1\u5927\u4F53\u80B2\u8FD0\u52A8\u9884\u7EA6\u7BA1\u7406\u5C0F\u7A0B\u5E8F\u201D",
    "\u4F53\u80B2\u8FD0\u52A8\u9884\u7EA6\u7BA1\u7406\u7CFB\u7EDF\uFF08\u7EDF\u4E00\u8EAB\u4EFD\u8BA4\u8BC1\uFF0Chttps://sport.ustc.edu.cn/\uFF09"
  ]),
  groupApplications: "\u56E2\u4F53\u4F7F\u7528\u987B\u6309\u6821\u65B9\u6D41\u7A0B\u9884\u7EA6\uFF1B\u77ED\u671F\u56E2\u4F53\u6BD4\u8D5B\u7B49\u6D3B\u52A8\u5E94\u63D0\u524D 3 \u4E2A\u5DE5\u4F5C\u65E5\u9884\u7EA6\uFF0C\u5E76\u63D0\u4EA4\u7533\u8BF7\u8868\u7B49\u6750\u6599\u3002",
  cancelBeforeMinutes: 60,
  noShowBlacklistThreshold: 2,
  blacklistDays: 30,
  campusCardRequired: true,
  outsiderPolicy: "\u539F\u5219\u4E0A\u4E25\u7981\u6821\u5916\u4EBA\u5458\u8FDB\u9986\u3002",
  openingAdjustmentNote: "\u5F00\u653E\u65F6\u95F4\u7ED3\u5408\u5B63\u8282\u4EE5\u53CA\u5B9E\u9645\u4F7F\u7528\u60C5\u51B5\u8C03\u6574\uFF0C\u5982\u6709\u8C03\u6574\u5C06\u53E6\u884C\u901A\u77E5\uFF08\u6821\u65B9 2025 \u7248\u89C4\u5B9A\u9644\u8868\u5907\u6CE8\uFF09\u3002",
  systemNote: "2025 \u7248\u89C4\u5B9A\u6CE8\u660E\u201C\u573A\u9986\u7EDF\u4E00\u9884\u7EA6\u7CFB\u7EDF\u6B63\u5728\u5F00\u53D1\u4E2D\uFF0C\u5C06\u9646\u7EED\u6295\u5165\u4F7F\u7528\u3002\u5728\u65B0\u7CFB\u7EDF\u6295\u5165\u4F7F\u7528\u524D\uFF0C\u539F\u7CFB\u7EDF\u5C06\u7EE7\u7EED\u4F7F\u7528\u201D\u3002\u5F53\u524D\u6821\u65B9\u4F53\u80B2\u8FD0\u52A8\u9884\u7EA6\u7BA1\u7406\u7CFB\u7EDF\u4F7F\u7528\u7EDF\u4E00\u8EAB\u4EFD\u8BA4\u8BC1\u767B\u5F55\uFF1B\u5B9E\u9645\u53EF\u7528\u573A\u9986\u3001\u65F6\u6BB5\u548C\u9884\u7EA6\u6E20\u9053\u4EE5\u7CFB\u7EDF\u663E\u793A\u53CA\u6821\u65B9\u6700\u65B0\u901A\u77E5\u4E3A\u51C6\u3002",
  supervisionPhone: "0551-63603159"
});
var SOURCES = Object.freeze([
  Object.freeze({
    id: "bwc-rules-2025",
    shortTitle: "2025\u7248\u573A\u9986\u7BA1\u7406\u89C4\u5B9A",
    title: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u4F53\u80B2\u6D3B\u52A8\u573A\u9986\u9884\u7EA6\u53CA\u4F7F\u7528\u7BA1\u7406\u89C4\u5B9A\uFF082025 \u7248\uFF09",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u4FDD\u536B\u4E0E\u6821\u56ED\u7BA1\u7406\u5904",
    publishedAt: "2025-11-20",
    accessedAt: VERIFIED_AT,
    url: "https://bwc.ustc.edu.cn/2025/1120/c39434a709626/page.htm",
    documentUrl: "https://bwc.ustc.edu.cn/_upload/article/files/b0/56/c627049745e19f02d5678aed872a/d5af5d3e-4641-4089-824f-8cc909071169.pdf",
    kind: "rules",
    note: "\u9644\u8868\u5217\u51FA\u5404\u6821\u533A\u4F53\u80B2\u573A\u9986\u7684\u5F00\u653E\u65F6\u95F4\u3001\u95ED\u9986\u60C5\u51B5\u4E0E\u9884\u7EA6\u8981\u6C42\uFF1B\u6B63\u6587\u89C4\u5B9A\u63D0\u524D\u9884\u7EA6\u3001\u53D6\u6D88\u3001\u9ED1\u540D\u5355\u3001\u5165\u9986\u548C\u56E2\u4F53\u7533\u8BF7\u7B49\u89C4\u5219\u3002"
  }),
  Object.freeze({
    id: "bwc-personal-2025",
    shortTitle: "\u4E2A\u4EBA\u9884\u7EA6\u901A\u77E5",
    title: "\u4F53\u80B2\u573A\u9986\u4E2A\u4EBA\u9884\u7EA6",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u4FDD\u536B\u4E0E\u6821\u56ED\u7BA1\u7406\u5904",
    publishedAt: "2025-07-25",
    accessedAt: VERIFIED_AT,
    url: "https://bwc.ustc.edu.cn/2025/0725/c39423a692604/page.htm",
    kind: "notice",
    note: "\u63D0\u4F9B\u201C\u4E2D\u56FD\u79D1\u5927\u4F53\u80B2\u8FD0\u52A8\u9884\u7EA6\u7BA1\u7406\u5C0F\u7A0B\u5E8F\u201D\u5FAE\u4FE1\u626B\u7801\u5165\u53E3\u3002"
  }),
  Object.freeze({
    id: "sport-portal",
    shortTitle: "\u4F53\u80B2\u8FD0\u52A8\u9884\u7EA6\u7BA1\u7406\u7CFB\u7EDF",
    title: "\u4F53\u80B2\u8FD0\u52A8\u9884\u7EA6\u7BA1\u7406\u7CFB\u7EDF\uFF08\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\uFF09",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66",
    publishedAt: null,
    accessedAt: VERIFIED_AT,
    url: RESERVATION_URL,
    kind: "portal",
    note: "\u7EDF\u4E00\u8EAB\u4EFD\u8BA4\u8BC1\u767B\u5F55\u5165\u53E3\u3002\u6293\u53D6\u65F6\u9875\u9762\u54CD\u5E94\u5934 Last-Modified \u4E3A 2026-11-23\uFF1B\u672C\u63D2\u4EF6\u53EA\u628A\u8BE5\u5730\u5740\u4F5C\u4E3A\u5B98\u65B9\u9884\u7EA6\u5165\u53E3\uFF0C\u4E0D\u81EA\u52A8\u767B\u5F55\u6216\u63D0\u4EA4\u9884\u7EA6\u3002"
  }),
  Object.freeze({
    id: "tj-center-profile",
    shortTitle: "\u4F53\u80B2\u6559\u5B66\u4E2D\u5FC3\u7B80\u4ECB",
    title: "\u4E2D\u5FC3\u7B80\u4ECB",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u4F53\u80B2\u6559\u5B66\u4E2D\u5FC3",
    publishedAt: null,
    accessedAt: VERIFIED_AT,
    url: "https://www.tj.ustc.edu.cn/1454/list.htm",
    kind: "facility-intro",
    note: "\u9875\u9762\u672A\u6807\u6CE8\u53D1\u5E03\u65E5\u671F\uFF1B\u5217\u51FA\u5404\u6821\u533A\u4F53\u80B2\u9986\u3001\u6C14\u819C\u9986\u3001\u6E38\u6CF3\u9986\u3001\u7530\u5F84\u573A\u3001\u7403\u573A\u4E0E\u5065\u8EAB\u623F\u7684\u6570\u91CF\u4E0E\u7C7B\u578B\u3002"
  }),
  Object.freeze({
    id: "tj-venue-intro",
    shortTitle: "\u573A\u5730\u4ECB\u7ECD",
    title: "\u573A\u5730\u4ECB\u7ECD",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u4F53\u80B2\u6559\u5B66\u4E2D\u5FC3",
    publishedAt: null,
    accessedAt: VERIFIED_AT,
    url: "https://www.tj.ustc.edu.cn/1441/list.htm",
    kind: "facility-intro",
    note: "\u9875\u9762\u672A\u6807\u6CE8\u53D1\u5E03\u65E5\u671F\uFF1B\u5217\u6709\u4E1C\u533A\u7530\u5F84\u573A\u3001\u4E2D\u533A\u5065\u8EAB\u623F/\u7BEE\u7403\u9986/\u7FBD\u6BDB\u7403\u9986/\u640F\u51FB\u9986/\u53F0\u7403\u5BA4/\u6E38\u6CF3\u9986\u3001\u897F\u533A\u6C14\u819C\u9986/\u4E52\u4E53\u7403\u9986/\u5065\u8EAB\u623F\u3001\u5357\u533A\u4F53\u80B2\u9986\u3001\u9AD8\u65B0\u533A\u7530\u5F84\u573A/\u821E\u8E48\u623F/\u7BEE\u7403\u9986\u7B49\u3002"
  }),
  Object.freeze({
    id: "employment-campus-life",
    shortTitle: "\u79D1\u5927\u751F\u6D3B\u573A\u9986\u4ECB\u7ECD",
    title: "\u79D1\u5927\u751F\u6D3B\uFF08\u7EFC\u5408\u4F53\u80B2\u4E2D\u5FC3\u4E0E\u5065\u8EAB\u573A\u9986\u4ECB\u7ECD\uFF09",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u4EBA\u529B\u8D44\u6E90\u90E8",
    publishedAt: null,
    accessedAt: VERIFIED_AT,
    url: "https://employment.ustc.edu.cn/cn/indexinfo.aspx?sign=172",
    kind: "facility-intro",
    note: "\u9875\u9762\u672A\u6807\u6CE8\u53D1\u5E03\u65E5\u671F\uFF1B\u4ECB\u7ECD\u4E2D\u533A\u7EFC\u5408\u4F53\u80B2\u4E2D\u5FC3\uFF08\u7EFC\u5408\u9986\u3001\u8BAD\u7EC3\u9986\u3001\u6E38\u6CF3\u9986\u3001\u6237\u5916\u8FD0\u52A8\u573A\uFF09\u4EE5\u53CA\u4E2D\u533A\u3001\u4E1C\u533A\u3001\u897F\u533A\u5065\u8EAB\u623F/\u5065\u8EAB\u7A7A\u95F4\u7684\u4F4D\u7F6E\u4E0E\u8BBE\u65BD\u3002"
  }),
  Object.freeze({
    id: "bwc-form-2026",
    shortTitle: "\u573A\u9986\u4F7F\u7528\u7533\u8BF7\u8868\u901A\u77E5",
    title: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u4F53\u80B2\u6D3B\u52A8\u573A\u9986\u4F7F\u7528\u7533\u8BF7\u8868\uFF08\u542B\u4E1C\u3001\u4E2D\u3001\u897F\u3001\u9AD8\u65B0\u56ED\u533A\u53CA\u592A\u6E56\u8DEF\u56ED\u533A\uFF09",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u4FDD\u536B\u4E0E\u6821\u56ED\u7BA1\u7406\u5904",
    publishedAt: "2026-10-10",
    accessedAt: VERIFIED_AT,
    url: "https://bwc.ustc.edu.cn/2025/1120/c40358a709624/page.htm",
    documentUrl: "https://bwc.ustc.edu.cn/_upload/article/files/3a/10/d6e9aa104c579e9aee531358c424/edfaf8ac-ca36-4958-8717-104f9ffaca7e.docx",
    kind: "form",
    note: "\u9875\u9762\u53D1\u5E03\u65F6\u95F4\u4E3A 2026-10-10\uFF1B\u9644\u4EF6\u6587\u4EF6\u540D\u5DF2\u5305\u542B\u592A\u6E56\u8DEF\u56ED\u533A\uFF0C\u6B63\u6587\u91CD\u7533 2025 \u7248\u7BA1\u7406\u89C4\u5B9A\u3002"
  }),
  Object.freeze({
    id: "air-dome-move-2025",
    shortTitle: "\u6C14\u819C\u9986\u8FC1\u79FB\u901A\u77E5",
    title: "\u5173\u4E8E\u897F\u533A\u6C14\u819C\u9986\u8FC1\u79FB\u7684\u901A\u77E5",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u4F53\u80B2\u6559\u5B66\u4E2D\u5FC3\u3001\u57FA\u672C\u5EFA\u8BBE\u5904\u3001\u4FDD\u536B\u4E0E\u6821\u56ED\u7BA1\u7406\u5904",
    publishedAt: "2025-09-16",
    accessedAt: VERIFIED_AT,
    url: "https://www.ustc.edu.cn/info/1364/23864.htm",
    kind: "notice",
    note: "2025-09-20 \u81F3 2025-10-24 \u5BF9\u897F\u533A\u6C14\u819C\u9986\u8FDB\u884C\u62C6\u9664\u53CA\u8FC1\u79FB\u65BD\u5DE5\uFF0C\u671F\u95F4\u9986\u5185\u8BFE\u7A0B\u6559\u5B66\u3001\u529E\u516C\u3001\u6587\u4F53\u6D3B\u52A8\u6682\u505C\u3002"
  }),
  Object.freeze({
    id: "ice-rink-2026",
    shortTitle: "CO\u2082\u7EFF\u8272\u51B0\u573A\u542F\u7528",
    title: "\u4E2D\u56FD\u79D1\u5927\u4E3E\u884CCO\u2082\u7EFF\u8272\u51B0\u573A\u6350\u8D60\u66A8\u542F\u52A8\u4EEA\u5F0F",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u65B0\u95FB\u7F51",
    publishedAt: "2026-01-16",
    accessedAt: VERIFIED_AT,
    url: "https://news.ustc.edu.cn/info/1055/93786.htm",
    kind: "news",
    note: "2026-01-15 \u5728\u897F\u533A\u6C14\u819C\u9986\u4E3E\u884C\u542F\u52A8\u4EEA\u5F0F\uFF0CCO\u2082\u7EFF\u8272\u51B0\u573A\u6B63\u5F0F\u542F\u7528\u3002"
  }),
  Object.freeze({
    id: "west-badminton-2024",
    shortTitle: "\u897F\u533A\u6C14\u819C\u9986\u7FBD\u6BDB\u7403\u8D5B",
    title: "\u7FBD\u52A8\u9752\u6625\uFF0C\u6325\u6D12\u8D5B\u573A\u2014\u2014\u8BB0\u8FD1\u4EE3\u529B\u5B66\u7CFB2023\u7EA7\u7855\u58EB\u7814\u7A76\u751F\u73ED\u7FBD\u6BDB\u7403\u8D5B",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u8FD1\u4EE3\u529B\u5B66\u7CFB",
    publishedAt: "2024-09-26",
    accessedAt: VERIFIED_AT,
    url: "https://mech.ustc.edu.cn/2024/0926/c4596a654925/page.htm",
    kind: "news",
    note: "2024-09-22 \u5728\u897F\u533A\u6C14\u819C\u9986\u4E3E\u529E\u7FBD\u6BDB\u7403\u6BD4\u8D5B\u3002"
  }),
  Object.freeze({
    id: "taihu-open-2026",
    shortTitle: "\u592A\u6E56\u8DEF\u56ED\u533A\u542F\u7528",
    title: "\u4E2D\u56FD\u79D1\u5927\u592A\u6E56\u8DEF\u56ED\u533A\u542F\u7528",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u65B0\u95FB\u7F51",
    publishedAt: "2026-09-01",
    accessedAt: VERIFIED_AT,
    url: "https://news.ustc.edu.cn/info/1055/96082.htm",
    kind: "news",
    note: "2026-09-01 \u592A\u6E56\u8DEF\u56ED\u533A\u6B63\u5F0F\u542F\u7528\u3002"
  }),
  Object.freeze({
    id: "taihu-media-2026",
    shortTitle: "\u592A\u6E56\u8DEF\u56ED\u533A\u5A92\u4F53\u62A5\u9053",
    title: "\u3010\u65B0\u5B89\u665A\u62A5\u3011\u4E2D\u56FD\u79D1\u5927\u592A\u6E56\u8DEF\u56ED\u533A\u4ECA\u65E5\u542F\u7528",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u65B0\u95FB\u7F51\uFF08\u8F6C\u8F7D\u65B0\u5B89\u665A\u62A5\uFF09",
    publishedAt: "2026-09-02",
    accessedAt: VERIFIED_AT,
    url: "https://news.ustc.edu.cn/info/1056/96090.htm",
    kind: "media",
    note: "\u62A5\u9053\u79F0\u592A\u6E56\u8DEF\u56ED\u533A\u5185\u5305\u62EC\u5316\u5B66\u6750\u6599\u697C\u3001\u5B66\u672F\u4EA4\u6D41\u4E2D\u5FC3\u3001\u5B66\u751F\u5BBF\u820D\u3001\u8FD0\u52A8\u573A\u7B49\u3002"
  }),
  Object.freeze({
    id: "east-table-tennis-2026",
    shortTitle: "\u4E1C\u533A\u4E52\u4E53\u7403\u9986\u901A\u77E5",
    title: "\u5173\u4E8E\u4E3E\u529E\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u7B2C\u5341\u516B\u5C4A\u6559\u804C\u5DE5\u4E52\u4E53\u7403\u6BD4\u8D5B\uFF08\u5355\u9879\u8D5B\uFF09\u7684\u901A\u77E5",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u5DE5\u4F1A",
    publishedAt: "2026-12-07",
    accessedAt: VERIFIED_AT,
    url: "https://igonghui.ustc.edu.cn/news/show/243",
    kind: "notice",
    note: "\u6BD4\u8D5B\u5730\u70B9\u4E3A\u4E1C\u6821\u533A\u4E52\u4E53\u7403\u9986\uFF08\u7530\u5F84\u573A\u897F\u4FA7\u4EBA\u6587\u697C\u4E00\u697C\uFF09\u3002"
  }),
  Object.freeze({
    id: "central-badminton-2026",
    shortTitle: "\u4E2D\u533A\u7FBD\u6BDB\u7403\u8D5B",
    title: "\u6211\u6821\u7B2C\u4E94\u5C4A\u201C\u4E0E\u5E08\u4FF1\u8FDB\u201D\u5E08\u751F\u7FBD\u6BDB\u7403\u6DF7\u5408\u56E2\u4F53\u8D5B\u843D\u5E55",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u65B0\u95FB\u7F51",
    publishedAt: "2026-11-25",
    accessedAt: VERIFIED_AT,
    url: "https://news.ustc.edu.cn/info/1055/97039.htm",
    kind: "news",
    note: "2026-11-21 \u5728\u4E2D\u533A\u7EFC\u5408\u4F53\u80B2\u9986\u4E3E\u884C\u7FBD\u6BDB\u7403\u6BD4\u8D5B\u3002"
  }),
  Object.freeze({
    id: "south-volleyball-2026",
    shortTitle: "\u5357\u533A\u6C14\u6392\u7403\u8D5B",
    title: "\u5B66\u6821\u7B2C\u56DB\u5C4A\u6559\u804C\u5DE5\u6C14\u6392\u7403\u6DF7\u5408\u8D5B\u6210\u529F\u4E3E\u529E",
    publisher: "\u4E2D\u56FD\u79D1\u5B66\u6280\u672F\u5927\u5B66\u65B0\u95FB\u7F51",
    publishedAt: "2026-11-05",
    accessedAt: VERIFIED_AT,
    url: "https://news.ustc.edu.cn/info/1055/96828.htm",
    kind: "news",
    note: "2026-10-31 \u81F3 11-01 \u5728\u5357\u533A\u4F53\u80B2\u9986\u4E3E\u884C\u6559\u804C\u5DE5\u6C14\u6392\u7403\u6BD4\u8D5B\u3002"
  })
]);
var SOURCE_MAP = new Map(SOURCES.map((source) => [source.id, source]));
var OPENING_RULES = "2025-11-20";
function res(mode, note) {
  return Object.freeze({ mode, label: RESERVATION_MODE_LABELS[mode], note });
}
function outdoor(hours, lightsOut, closedDays = "\u4E0D\u95ED\u9986", note = "") {
  return Object.freeze({ hours, closedDays, lightsOut, note, asOf: OPENING_RULES });
}
function indoor(hours, closedDays = "\u4E0D\u95ED\u9986", note = "") {
  return Object.freeze({ hours, closedDays, lightsOut: null, note, asOf: OPENING_RULES });
}
var VENUES = Object.freeze([
  // ── 东区 ────────────────────────────────────────────────────────────────
  Object.freeze({
    id: "east-track",
    name: "\u4E1C\u533A\u7530\u5F84\u573A\uFF08\u5851\u80F6\u8DD1\u9053\uFF09",
    campus: "\u4E1C\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u7530\u5F84/\u8DD1\u6B65"]),
    location: "\u4E1C\u533A\u7530\u5F84\u573A",
    summary: "\u4E1C\u533A\u6237\u5916\u5851\u80F6\u8DD1\u9053\u4E0E\u7530\u5F84\u573A\uFF0C\u9002\u5408\u65E5\u5E38\u8DD1\u6B65\uFF1B\u6821\u65B9\u573A\u5730\u4ECB\u7ECD\u5217\u6709\u4E1C\u533A\u7530\u5F84\u573A\u4E0E\u4E3B\u5E2D\u53F0\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "23:30 \u7184\u706F", "\u4E0D\u95ED\u9986", "\u6821\u65B9\u573A\u5730\u4ECB\u7ECD\u5217\u6709\u4E1C\u533A\u7530\u5F84\u573A\u4E0E\u4E3B\u5E2D\u53F0\u3002"),
    reservation: res("not_required", "\u4E2A\u4EBA\u65E5\u5E38\u953B\u70BC\u65E0\u9700\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-venue-intro", "tj-center-profile"])
  }),
  Object.freeze({
    id: "east-tennis",
    name: "\u4E1C\u533A\u7F51\u7403\u573A",
    campus: "\u4E1C\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u7F51\u7403"]),
    location: "\u4E1C\u533A\u6237\u5916\u4F53\u80B2\u573A\u5730",
    summary: "\u4E1C\u533A\u6237\u5916\u7F51\u7403\u573A\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A\u201C\u9700\u8981\u9884\u7EA6\u201D\uFF0C23:30 \u7184\u706F\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "23:30 \u7184\u706F"),
    reservation: res("required", "\u4F7F\u7528\u524D\u987B\u901A\u8FC7\u6821\u65B9\u6E20\u9053\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "east-basketball",
    name: "\u4E1C\u533A\u7BEE\u7403\u573A",
    campus: "\u4E1C\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u7BEE\u7403"]),
    location: "\u4E1C\u533A\u6237\u5916\u4F53\u80B2\u573A\u5730",
    summary: "\u4E1C\u533A\u6237\u5916\u7BEE\u7403\u573A\uFF1B\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF0C\u56E2\u4F53\u4F7F\u7528\u987B\u9884\u7EA6\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "23:30 \u7184\u706F"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "east-football",
    name: "\u4E1C\u533A\u8DB3\u7403\u573A",
    campus: "\u4E1C\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u8DB3\u7403"]),
    location: "\u4E1C\u533A\u6237\u5916\u4F53\u80B2\u573A\u5730",
    summary: "\u4E1C\u533A\u6237\u5916\u8DB3\u7403\u573A\uFF1B\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF0C\u56E2\u4F53\u4F7F\u7528\u987B\u9884\u7EA6\uFF0C22:00 \u7184\u706F\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "22:00 \u7184\u706F"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "east-gym",
    name: "\u4E1C\u533A\u5E08\u6D3B\u6587\u4F53\u4E2D\u5FC3\u5065\u8EAB\u623F",
    campus: "\u4E1C\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u5065\u8EAB"]),
    location: "\u4E1C\u533A\u5E08\u751F\u6D3B\u52A8\u4E2D\u5FC3\u56DB\u697C\uFF08\u6821\u65B9\u4EBA\u624D\u62DB\u8058\u7F51\u4ECB\u7ECD\uFF09",
    summary: "\u5E08\u751F\u6D3B\u52A8\u4E2D\u5FC3\u6587\u4F53\u4E2D\u5FC3\u5065\u8EAB\u623F\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A\u5468\u4E00\u95ED\u9986\u3001\u4EC5\u56E2\u4F53\u9700\u8981\u9884\u7EA6\u3002\u6821\u65B9\u4ECB\u7ECD\u79F0\u8BE5\u4E2D\u5FC3\u8FD8\u8BBE\u591A\u529F\u80FD\u5385\u3001\u6392\u7EC3\u5385\u4E0E\u68CB\u724C\u5BA4\u3002",
    opening: indoor("08:00\u201322:30", "\u5468\u4E00\u95ED\u9986"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "employment-campus-life"])
  }),
  Object.freeze({
    id: "east-badminton",
    name: "\u4E1C\u533A\u7FBD\u6BDB\u7403\u9986",
    campus: "\u4E1C\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u7FBD\u6BDB\u7403"]),
    location: "\u4E1C\u533A\uFF082025\u7248\u9644\u8868\u540D\u79F0\uFF09",
    summary: "\u4E1C\u533A\u7FBD\u6BDB\u7403\u9986\uFF1B\u6821\u65B9 2025 \u7248\u9644\u8868\u5217\u4E3A 8:00\u201322:30\u3001\u4E0D\u95ED\u9986\u3001\u9700\u8981\u9884\u7EA6\u3002",
    opening: indoor("08:00\u201322:30", "\u4E0D\u95ED\u9986", "\u65E7\u7248 2017 \u670D\u52A1\u6307\u5357\u66FE\u79F0\u201C\u4E1C\u533A\u4F53\u80B2\u9986\u201D\uFF0C\u5176\u5F00\u653E\u65F6\u95F4\u4E0E\u540D\u79F0\u672A\u518D\u6CBF\u7528\u3002"),
    reservation: res("required", "\u4F7F\u7528\u524D\u987B\u901A\u8FC7\u6821\u65B9\u6E20\u9053\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([
      "2017 \u5E74\u65E7\u7248\u670D\u52A1\u6307\u5357\u4E2D\u7684\u5F00\u653E\u65F6\u95F4\u4E0E 2025 \u7248\u9644\u8868\u4E0D\u4E00\u81F4\uFF0C\u672C\u76EE\u5F55\u7EDF\u4E00\u91C7\u7528 2025 \u7248\u9644\u8868\u3002"
    ]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "east-table-tennis",
    name: "\u4E1C\u533A\u4E52\u4E53\u7403\u9986",
    campus: "\u4E1C\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u4E52\u4E53\u7403"]),
    location: "\u4E1C\u533A\u7530\u5F84\u573A\u897F\u4FA7\u4EBA\u6587\u697C\u4E00\u697C\uFF08\u6821\u65B9\u5DE5\u4F1A 2026-12-07 \u901A\u77E5\uFF09",
    summary: "\u4E1C\u533A\u4E52\u4E53\u7403\u9986\uFF1B\u6821\u65B9 2025 \u7248\u9644\u8868\u5217\u4E3A 8:00\u201322:30\u3001\u4E0D\u95ED\u9986\u3001\u9700\u8981\u9884\u7EA6\u3002",
    opening: indoor("08:00\u201322:30"),
    reservation: res("required", "\u4F7F\u7528\u524D\u987B\u901A\u8FC7\u6821\u65B9\u6E20\u9053\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "east-table-tennis-2026"])
  }),
  // ── 中区 ────────────────────────────────────────────────────────────────
  Object.freeze({
    id: "central-tennis",
    name: "\u4E2D\u533A\u7F51\u7403\u573A",
    campus: "\u4E2D\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u7F51\u7403"]),
    location: "\u4E2D\u6821\u533A\u6237\u5916\u8FD0\u52A8\u573A\uFF08\u7EFC\u5408\u4F53\u80B2\u4E2D\u5FC3\u6237\u5916\u8FD0\u52A8\u573A\u542B\u7F51\u7403\u573A\uFF09",
    summary: "\u4E2D\u6821\u533A\u6237\u5916\u7F51\u7403\u573A\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A\u9700\u8981\u9884\u7EA6\uFF0C23:30 \u7184\u706F\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "23:30 \u7184\u706F"),
    reservation: res("required", "\u4F7F\u7528\u524D\u987B\u901A\u8FC7\u6821\u65B9\u6E20\u9053\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "employment-campus-life"])
  }),
  Object.freeze({
    id: "central-basketball",
    name: "\u4E2D\u533A\u7BEE\u7403\u573A",
    campus: "\u4E2D\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u7BEE\u7403"]),
    location: "\u4E2D\u6821\u533A\u6237\u5916\u8FD0\u52A8\u573A",
    summary: "\u4E2D\u6821\u533A\u6237\u5916\u7BEE\u7403\u573A\uFF1B\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF0C\u56E2\u4F53\u4F7F\u7528\u987B\u9884\u7EA6\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "23:30 \u7184\u706F"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "employment-campus-life"])
  }),
  Object.freeze({
    id: "central-complex",
    name: "\u4E2D\u533A\u7EFC\u5408\u9986",
    campus: "\u4E2D\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u7FBD\u6BDB\u7403", "\u7BEE\u7403", "\u6392\u7403"]),
    location: "\u4E2D\u6821\u533A\u7EFC\u5408\u4F53\u80B2\u4E2D\u5FC3\u7EFC\u5408\u9986",
    summary: "\u7EFC\u5408\u4F53\u80B2\u4E2D\u5FC3\u4E3B\u573A\u9986\uFF0C\u6821\u65B9\u65B0\u95FB\u663E\u793A\u627F\u529E\u7FBD\u6BDB\u7403\u3001\u7BEE\u7403\u3001\u6392\u7403\u7B49\u6D3B\u52A8\uFF1B\u573A\u5730\u4ECB\u7ECD\u5217\u6709\u4E2D\u533A\u7FBD\u6BDB\u7403\u9986\u3001\u7BEE\u7403\u9986\u3002",
    opening: indoor("08:00\u201323:00", "\u4E0D\u95ED\u9986", "2026 \u5E74\u5F00\u5B66\u5178\u793C\u7B49\u6821\u7EA7\u6D3B\u52A8\u53EF\u80FD\u4E34\u65F6\u5360\u7528\u573A\u5730\uFF0C\u5177\u4F53\u5F00\u653E\u573A\u6B21\u4EE5\u9884\u7EA6\u7CFB\u7EDF\u4E3A\u51C6\u3002"),
    reservation: res("required", "\u4F7F\u7528\u524D\u987B\u901A\u8FC7\u6821\u65B9\u6E20\u9053\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([
      "\u5927\u578B\u6821\u7EA7\u6D3B\u52A8\u671F\u95F4\u53EF\u80FD\u4E34\u65F6\u8C03\u6574\u6216\u5360\u7528\u573A\u5730\uFF1B\u9884\u7EA6\u754C\u9762\u663E\u793A\u201C\u4E0D\u53EF\u9009\u201D\u8868\u793A\u6709\u6559\u5B66\u8BFE\u7A0B\u6216\u5DF2\u7EA6\u6EE1\u3002"
    ]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "employment-campus-life", "tj-venue-intro", "central-badminton-2026"])
  }),
  Object.freeze({
    id: "central-training",
    name: "\u4E2D\u533A\u8BAD\u7EC3\u9986\uFF08\u542B\u5065\u8EAB\u623F\uFF09",
    campus: "\u4E2D\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u7BEE\u7403", "\u5065\u8EAB"]),
    location: "\u4E2D\u6821\u533A\u7EFC\u5408\u4F53\u80B2\u4E2D\u5FC3\u8BAD\u7EC3\u9986\uFF08\u542B\u4E2D\u533A\u5065\u8EAB\u623F\uFF09",
    summary: "\u6807\u51C6\u7BEE\u7403\u8BAD\u7EC3\u573A\u9986\uFF08\u6821\u65B9\u4EBA\u624D\u62DB\u8058\u7F51\u4ECB\u7ECD\uFF09\uFF0C\u5185\u8BBE\u7EA6 522\u33A1 \u4E2D\u533A\u5065\u8EAB\u623F\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A\u201C\u4EC5\u56E2\u4F53\u9700\u8981\u9884\u7EA6\u201D\u3002",
    opening: indoor("08:00\u201323:00", "\u4E0D\u95ED\u9986", "\u8BAD\u7EC3\u9986\u4E0E\u5065\u8EAB\u623F\u4E3B\u8981\u7528\u4E8E\u6559\u5B66\u3001\u8BAD\u7EC3\u53CA\u56E2\u4F53\u6D3B\u52A8\uFF1B\u4E2A\u4EBA\u4F7F\u7528\u4EE5\u73B0\u573A\u4E0E\u9884\u7EA6\u7CFB\u7EDF\u4E3A\u51C6\u3002"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([
      "\u6821\u65B9\u9644\u8868\u5C06\u8BAD\u7EC3\u9986\u4E0E\u5065\u8EAB\u623F\u5408\u5E76\u5217\u4E3A\u201C\u4EC5\u56E2\u4F53\u9700\u8981\u9884\u7EA6\u201D\uFF0C\u4E2A\u4EBA\u5065\u8EAB\u5F00\u653E\u5B89\u6392\u8BF7\u4EE5\u73B0\u573A\u4E0E\u7CFB\u7EDF\u4E3A\u51C6\u3002"
    ]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "employment-campus-life", "tj-center-profile", "tj-venue-intro"])
  }),
  Object.freeze({
    id: "central-pool",
    name: "\u4E2D\u533A\u6E38\u6CF3\u9986",
    campus: "\u4E2D\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u6E38\u6CF3"]),
    location: "\u4E2D\u6821\u533A\u7EFC\u5408\u4F53\u80B2\u4E2D\u5FC3\u6E38\u6CF3\u9986",
    summary: "50 \u7C73\xD721 \u7C73\xD78 \u9053\u6807\u51C6\u7ADE\u8D5B\u6CF3\u6C60\uFF08\u6821\u65B9\u4EBA\u624D\u62DB\u8058\u7F51\u4ECB\u7ECD\uFF09\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A 13:00\u201321:30\u3001\u5468\u4E00\u95ED\u9986\u3001\u9700\u8981\u9884\u7EA6\u3002",
    opening: indoor("13:00\u201321:30", "\u5468\u4E00\u95ED\u9986"),
    reservation: res("required", "\u4F7F\u7528\u524D\u987B\u901A\u8FC7\u6821\u65B9\u6E20\u9053\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "employment-campus-life", "tj-center-profile", "tj-venue-intro"])
  }),
  Object.freeze({
    id: "central-yuedong",
    name: "\u4E2D\u533A\u60A6\u52A8\u7A7A\u95F4",
    campus: "\u4E2D\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u5065\u8EAB"]),
    location: "\u4E2D\u6821\u533A\u5BBF\u820D 5 \u53F7\u697C\u67B6\u7A7A\u5C42\uFF08\u6821\u65B9\u4EBA\u624D\u62DB\u8058\u7F51\u4ECB\u7ECD\uFF09",
    summary: "\u7EA6 220\u33A1 \u5B66\u751F\u5065\u8EAB\u7A7A\u95F4\uFF0C\u8BBE\u6709\u6C27\u8FD0\u52A8\u533A\u3001\u6C34\u963B\u5668\u6750\u533A\u3001\u529B\u91CF\u533A\u548C\u81EA\u7531\u529B\u91CF\u533A\uFF0C\u914D\u66F4\u8863\u5BA4\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A\u201C\u4EC5\u9650\u5B66\u751F\u5065\u8EAB\u201D\u3002",
    opening: indoor("06:00\u201322:00", "\u4E0D\u95ED\u9986", "\u6821\u65B9\u9644\u8868\u201C\u662F\u5426\u9700\u8981\u9884\u7EA6\u201D\u4E00\u680F\u4E3A\u201C\u4EC5\u9650\u5B66\u751F\u5065\u8EAB\u201D\uFF0C\u672A\u5355\u5217\u9884\u7EA6\u65B9\u5F0F\u3002"),
    reservation: res("student_only", "\u6821\u65B9\u9644\u8868\u5217\u4E3A\u201C\u4EC5\u9650\u5B66\u751F\u5065\u8EAB\u201D\uFF0C\u672A\u5355\u5217\u9884\u7EA6\u65B9\u5F0F\uFF1B\u8BF7\u4EE5\u9884\u7EA6\u7CFB\u7EDF\u53CA\u73B0\u573A\u4E3A\u51C6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "employment-campus-life"])
  }),
  // ── 西区 ────────────────────────────────────────────────────────────────
  Object.freeze({
    id: "west-track",
    name: "\u897F\u533A\u7530\u5F84\u573A\uFF08\u5851\u80F6\u8DD1\u9053\uFF09",
    campus: "\u897F\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u7530\u5F84/\u8DD1\u6B65"]),
    location: "\u897F\u533A\u7530\u5F84\u573A",
    summary: "\u897F\u533A\u6237\u5916\u5851\u80F6\u8DD1\u9053\u4E0E\u7530\u5F84\u573A\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A\u65E0\u9700\u9884\u7EA6\uFF0C23:00 \u7184\u706F\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "23:00 \u7184\u706F"),
    reservation: res("not_required", "\u4E2A\u4EBA\u65E5\u5E38\u953B\u70BC\u65E0\u9700\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "west-basketball",
    name: "\u897F\u533A\u7BEE\u7403\u573A",
    campus: "\u897F\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u7BEE\u7403"]),
    location: "\u897F\u533A\u6237\u5916\u4F53\u80B2\u573A\u5730",
    summary: "\u897F\u533A\u6237\u5916\u7BEE\u7403\u573A\uFF1B\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF0C\u56E2\u4F53\u4F7F\u7528\u987B\u9884\u7EA6\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "23:00 \u7184\u706F"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "west-table-tennis",
    name: "\u897F\u533A\u5E08\u6D3B\u4E52\u4E53\u7403\u9986",
    campus: "\u897F\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u4E52\u4E53\u7403"]),
    location: "\u897F\u533A\u5E08\u751F\u6D3B\u52A8\u4E2D\u5FC3\uFF082025\u7248\u9644\u8868\uFF1A\u897F\u6D3B\u4E52\u4E53\u7403\u9986\uFF09",
    summary: "\u897F\u533A\u5E08\u751F\u6D3B\u52A8\u4E2D\u5FC3\u4E52\u4E53\u7403\u9986\uFF1B\u6821\u65B9 2025 \u7248\u9644\u8868\u5217\u4E3A 8:00\u201322:30\u3001\u4E0D\u95ED\u9986\u3001\u9700\u8981\u9884\u7EA6\u3002",
    opening: indoor("08:00\u201322:30"),
    reservation: res("required", "\u4F7F\u7528\u524D\u987B\u901A\u8FC7\u6821\u65B9\u6E20\u9053\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-venue-intro"])
  }),
  Object.freeze({
    id: "west-gym",
    name: "\u897F\u533A\u5E08\u6D3B\u5065\u8EAB\u623F",
    campus: "\u897F\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u5065\u8EAB"]),
    location: "\u897F\u533A\u5E08\u751F\u6D3B\u52A8\u4E2D\u5FC3 1 \u697C\u53CA\u6D3B\u52A8\u4E2D\u5FC3\u5916\u8349\u5730\uFF08\u5065\u8EAB\u5C9B\uFF09",
    summary: "\u542B\u5065\u8EAB\u623F\u4E0E\u5BA4\u5916\u5065\u8EAB\u5C9B\uFF0C\u4EE5\u529B\u91CF\u5668\u68B0\u4E3A\u4E3B\uFF08\u6821\u65B9\u4EBA\u624D\u62DB\u8058\u7F51\u4ECB\u7ECD\uFF09\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A\u5468\u4E8C\u95ED\u9986\u3001\u4EC5\u56E2\u4F53\u9700\u8981\u9884\u7EA6\u3002",
    opening: indoor("08:00\u201322:30", "\u5468\u4E8C\u95ED\u9986"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "employment-campus-life", "tj-center-profile"])
  }),
  Object.freeze({
    id: "west-air-dome",
    name: "\u897F\u533A\u6C14\u819C\u9986",
    campus: "\u897F\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u7FBD\u6BDB\u7403", "\u51B0\u4E0A\u8FD0\u52A8"]),
    location: "\u897F\u533A",
    summary: "\u6821\u65B9 2025 \u7248\u9644\u8868\u5217\u4E3A 8:00\u201322:30\u3001\u4E0D\u95ED\u9986\u3001\u9700\u8981\u9884\u7EA6\uFF1B\u6821\u65B9\u65B0\u95FB\u663E\u793A\u9986\u5185\u66FE\u4E3E\u529E\u7FBD\u6BDB\u7403\u8D5B\uFF0C2026 \u5E74 1 \u6708 CO\u2082 \u7EFF\u8272\u51B0\u573A\u5728\u6B64\u542F\u7528\u3002",
    opening: indoor("08:00\u201322:30", "\u4E0D\u95ED\u9986", "\u5F00\u653E\u65F6\u95F4\u6765\u81EA 2025 \u7248\u9644\u8868\uFF1B\u51B0\u4E0A\u8FD0\u52A8\u4E0E\u7FBD\u6BDB\u7403\u7684\u5177\u4F53\u573A\u6B21\u3001\u5360\u7528\u60C5\u51B5\u4EE5\u5B98\u65B9\u7CFB\u7EDF\u53CA\u73B0\u573A\u901A\u77E5\u4E3A\u51C6\u3002"),
    reservation: res("required", "\u4F7F\u7528\u524D\u987B\u901A\u8FC7\u6821\u65B9\u6E20\u9053\u9884\u7EA6\uFF1B\u51B0\u4E0A\u8FD0\u52A8\u7B49\u65B0\u9879\u76EE\u7684\u9884\u7EA6\u65B9\u5F0F\u4EE5\u5B98\u65B9\u7CFB\u7EDF\u4E3A\u51C6\u3002"),
    tips: Object.freeze([
      "2025-09-20 \u81F3 2025-10-24 \u6821\u65B9\u5BF9\u897F\u533A\u6C14\u819C\u9986\u8FDB\u884C\u62C6\u9664\u53CA\u8FC1\u79FB\u65BD\u5DE5\uFF0C\u671F\u95F4\u6559\u5B66\u4E0E\u6D3B\u52A8\u6682\u505C\u3002",
      "2026-01-15 CO\u2082 \u7EFF\u8272\u51B0\u573A\u5728\u897F\u533A\u6C14\u819C\u9986\u4E3E\u884C\u542F\u7528\u4EEA\u5F0F\uFF1B\u573A\u9986\u7528\u9014\u4E0E\u5F00\u653E\u9879\u76EE\u53EF\u80FD\u8C03\u6574\uFF0C\u8BF7\u4EE5\u6821\u65B9\u6700\u65B0\u901A\u77E5\u4E3A\u51C6\u3002"
    ]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "west-badminton-2024", "air-dome-move-2025", "ice-rink-2026", "tj-center-profile"])
  }),
  // ── 南区 ────────────────────────────────────────────────────────────────
  Object.freeze({
    id: "south-track",
    name: "\u5357\u533A\u7530\u5F84\u573A\uFF08\u5851\u80F6\u8DD1\u9053\uFF09",
    campus: "\u5357\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u7530\u5F84/\u8DD1\u6B65"]),
    location: "\u5357\u533A\u7530\u5F84\u573A",
    summary: "\u5357\u533A\u6237\u5916\u5851\u80F6\u8DD1\u9053\u4E0E\u7530\u5F84\u573A\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A\u65E0\u9700\u9884\u7EA6\uFF0C22:00 \u7184\u706F\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "22:00 \u7184\u706F"),
    reservation: res("not_required", "\u4E2A\u4EBA\u65E5\u5E38\u953B\u70BC\u65E0\u9700\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "south-football",
    name: "\u5357\u533A\u8DB3\u7403\u573A",
    campus: "\u5357\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u8DB3\u7403"]),
    location: "\u5357\u533A\u6237\u5916\u4F53\u80B2\u573A\u5730",
    summary: "\u5357\u533A\u6237\u5916\u8DB3\u7403\u573A\uFF1B\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF0C\u56E2\u4F53\u4F7F\u7528\u987B\u9884\u7EA6\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "22:00 \u7184\u706F"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "south-basketball",
    name: "\u5357\u533A\u7BEE\u7403\u573A",
    campus: "\u5357\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u7BEE\u7403"]),
    location: "\u5357\u533A\u6237\u5916\u4F53\u80B2\u573A\u5730",
    summary: "\u5357\u533A\u6237\u5916\u7BEE\u7403\u573A\uFF1B\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF0C\u56E2\u4F53\u4F7F\u7528\u987B\u9884\u7EA6\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "22:00 \u7184\u706F"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "south-gateball",
    name: "\u5357\u533A\u95E8\u7403\u573A",
    campus: "\u5357\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u95E8\u7403"]),
    location: "\u5357\u533A\u6237\u5916\u4F53\u80B2\u573A\u5730",
    summary: "\u5357\u533A\u6237\u5916\u95E8\u7403\u573A\uFF1B\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF0C\u56E2\u4F53\u4F7F\u7528\u987B\u9884\u7EA6\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "22:00 \u7184\u706F"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025"])
  }),
  Object.freeze({
    id: "south-gym",
    name: "\u5357\u533A\u4F53\u80B2\u9986",
    campus: "\u5357\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u6C14\u6392\u7403"]),
    location: "\u5357\u533A\u4F53\u80B2\u9986",
    summary: "\u6821\u65B9\u65B0\u95FB\u663E\u793A\u5357\u533A\u4F53\u80B2\u9986\u591A\u6B21\u4E3E\u529E\u6559\u804C\u5DE5\u6C14\u6392\u7403\u6BD4\u8D5B\uFF1B2025 \u7248\u9644\u8868\u5217\u4E3A 8:00\u201322:30\u3001\u4E0D\u95ED\u9986\u3001\u4EC5\u56E2\u4F53\u9700\u8981\u9884\u7EA6\u3002",
    opening: indoor("08:00\u201322:30", "\u4E0D\u95ED\u9986", "\u6821\u65B9\u9644\u8868\u4EC5\u5217\u201C\u4F53\u80B2\u9986\u201D\u5E76\u8981\u6C42\u56E2\u4F53\u9884\u7EA6\uFF1B\u5177\u4F53\u9879\u76EE\u4E0E\u4E2A\u4EBA\u5F00\u653E\u5B89\u6392\u4EE5\u5B98\u65B9\u7CFB\u7EDF\u4E3A\u51C6\u3002"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([
      "\u6821\u65B9\u65B0\u95FB\u53EF\u786E\u8BA4\u6C14\u6392\u7403\u6BD4\u8D5B\u5728\u6B64\u4E3E\u529E\uFF1B\u5176\u4ED6\u9879\u76EE\u662F\u5426\u5BF9\u4E2A\u4EBA\u5F00\u653E\u672A\u5728\u516C\u5F00\u9875\u9762\u5217\u660E\u3002"
    ]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "south-volleyball-2026", "tj-venue-intro"])
  }),
  Object.freeze({
    id: "south-pool",
    name: "\u5357\u533A\u5BA4\u5916\u6E38\u6CF3\u6C60",
    campus: "\u5357\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u6E38\u6CF3"]),
    location: "\u5357\u533A",
    summary: "\u6821\u65B9\u300A\u4E2D\u5FC3\u7B80\u4ECB\u300B\u5217\u51FA\u7684\u5BA4\u5916\u6E38\u6CF3\u6C60\uFF1B\u76EE\u524D\u672A\u68C0\u7D22\u5230\u516C\u5F00\u7684\u5F00\u653E\u65F6\u95F4\u4E0E\u9884\u7EA6\u5B89\u6392\uFF0C\u8BF7\u4EE5\u6821\u65B9\u6700\u65B0\u901A\u77E5\u548C\u9884\u7EA6\u7CFB\u7EDF\u4E3A\u51C6\u3002",
    opening: Object.freeze({
      hours: "\u6682\u672A\u516C\u5F00",
      closedDays: "\u4EE5\u6821\u65B9\u901A\u77E5\u4E3A\u51C6",
      lightsOut: null,
      note: "\u6821\u65B9\u300A\u4E2D\u5FC3\u7B80\u4ECB\u300B\u5217\u6709\u5357\u6821\u533A\u5BA4\u5916\u6E38\u6CF3\u6C60\uFF1B2025 \u7248\u5F00\u653E\u9884\u7EA6\u9644\u8868\u672A\u5355\u5217\uFF0C\u5F00\u653E\u65F6\u95F4\u4E0E\u9884\u7EA6\u65B9\u5F0F\u672A\u516C\u5F00\u3002",
      asOf: null
    }),
    reservation: res("unlisted", "\u6821\u65B9\u516C\u5F00\u4FE1\u606F\u672A\u5355\u5217\u9884\u7EA6\u65B9\u5F0F\uFF0C\u6682\u65E0\u6CD5\u786E\u8BA4\u5F00\u653E\u5B63\u8282\u4E0E\u65F6\u6BB5\uFF1B\u8BF7\u4EE5\u5B98\u65B9\u7CFB\u7EDF\u4E0E\u73B0\u573A\u901A\u77E5\u4E3A\u51C6\u3002"),
    tips: Object.freeze([
      "\u4EC5\u786E\u8BA4\u573A\u9986\u5B58\u5728\uFF1B\u5F00\u653E\u5B63\u8282\u3001\u65F6\u6BB5\u4E0E\u9884\u7EA6\u65B9\u5F0F\u672A\u516C\u5F00\uFF0C\u4E0D\u63D0\u4F9B\u63A8\u6D4B\u4FE1\u606F\u3002"
    ]),
    coverage: "partial",
    sourceIds: Object.freeze(["tj-center-profile"])
  }),
  // ── 高新园区 ────────────────────────────────────────────────────────────
  Object.freeze({
    id: "hightech-track",
    name: "\u9AD8\u65B0\u56ED\u533A\u7530\u5F84\u573A\uFF08\u5851\u80F6\u8DD1\u9053\uFF09",
    campus: "\u9AD8\u65B0\u56ED\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u7530\u5F84/\u8DD1\u6B65"]),
    location: "\u9AD8\u65B0\u56ED\u533A\u6237\u5916\u4F53\u80B2\u573A\u5730",
    summary: "\u9AD8\u65B0\u56ED\u533A\u6237\u5916\u5851\u80F6\u8DD1\u9053\u4E0E\u7530\u5F84\u573A\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A\u65E0\u9700\u9884\u7EA6\uFF0C22:30 \u7184\u706F\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "22:30 \u7184\u706F"),
    reservation: res("not_required", "\u4E2A\u4EBA\u65E5\u5E38\u953B\u70BC\u65E0\u9700\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "hightech-football",
    name: "\u9AD8\u65B0\u56ED\u533A\u8DB3\u7403\u573A",
    campus: "\u9AD8\u65B0\u56ED\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u8DB3\u7403"]),
    location: "\u9AD8\u65B0\u56ED\u533A\u6237\u5916\u4F53\u80B2\u573A\u5730",
    summary: "\u9AD8\u65B0\u56ED\u533A\u6237\u5916\u8DB3\u7403\u573A\uFF1B\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF0C\u56E2\u4F53\u4F7F\u7528\u987B\u9884\u7EA6\u3002",
    opening: outdoor("\u5168\u5929\u5F00\u653E", "22:30 \u7184\u706F"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "hightech-basketball",
    name: "\u9AD8\u65B0\u56ED\u533A\u7BEE\u7403\u9986\uFF08\u542B\u5065\u8EAB\u9986\uFF09",
    campus: "\u9AD8\u65B0\u56ED\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u7BEE\u7403", "\u5065\u8EAB"]),
    location: "\u9AD8\u65B0\u56ED\u533A\u4F53\u80B2\u9986",
    summary: "\u9AD8\u65B0\u56ED\u533A\u7BEE\u7403\u9986\uFF08\u542B\u5065\u8EAB\u9986\uFF09\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A 8:00\u201322:30\u3001\u4E0D\u95ED\u9986\u3001\u4EC5\u56E2\u4F53\u9700\u8981\u9884\u7EA6\u3002",
    opening: indoor("08:00\u201322:30", "\u4E0D\u95ED\u9986", "\u6821\u65B9\u9644\u8868\u5C06\u7BEE\u7403\u9986\u4E0E\u5065\u8EAB\u9986\u5408\u5E76\u5217\u51FA\uFF0C\u5E76\u8981\u6C42\u56E2\u4F53\u9884\u7EA6\uFF1B\u4E2A\u4EBA\u5F00\u653E\u5B89\u6392\u4EE5\u5B98\u65B9\u7CFB\u7EDF\u4E3A\u51C6\u3002"),
    reservation: res("group_only", "\u4E2A\u4EBA\u4F7F\u7528\u4E0D\u9700\u8981\u9884\u7EA6\uFF1B\u56E2\u4F53\u4F7F\u7528\u987B\u63D0\u524D\u9884\u7EA6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile", "tj-venue-intro"])
  }),
  Object.freeze({
    id: "hightech-badminton",
    name: "\u9AD8\u65B0\u56ED\u533A\u7FBD\u6BDB\u7403\u9986",
    campus: "\u9AD8\u65B0\u56ED\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u7FBD\u6BDB\u7403"]),
    location: "\u9AD8\u65B0\u56ED\u533A\u4F53\u80B2\u9986",
    summary: "\u9AD8\u65B0\u56ED\u533A\u7FBD\u6BDB\u7403\u9986\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A 8:00\u201322:30\u3001\u4E0D\u95ED\u9986\u3001\u9700\u8981\u9884\u7EA6\u3002",
    opening: indoor("08:00\u201322:30"),
    reservation: res("required", "\u4F7F\u7528\u524D\u987B\u901A\u8FC7\u6821\u65B9\u6E20\u9053\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "hightech-table-tennis",
    name: "\u9AD8\u65B0\u56ED\u533A\u4E52\u4E53\u7403\u9986",
    campus: "\u9AD8\u65B0\u56ED\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u4E52\u4E53\u7403"]),
    location: "\u9AD8\u65B0\u56ED\u533A\u4F53\u80B2\u9986",
    summary: "\u9AD8\u65B0\u56ED\u533A\u4E52\u4E53\u7403\u9986\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A 8:00\u201322:30\u3001\u4E0D\u95ED\u9986\u3001\u9700\u8981\u9884\u7EA6\u3002",
    opening: indoor("08:00\u201322:30"),
    reservation: res("required", "\u4F7F\u7528\u524D\u987B\u901A\u8FC7\u6821\u65B9\u6E20\u9053\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-center-profile"])
  }),
  Object.freeze({
    id: "hightech-billiards",
    name: "\u9AD8\u65B0\u56ED\u533A\u53F0\u7403\u9986",
    campus: "\u9AD8\u65B0\u56ED\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u53F0\u7403"]),
    location: "\u9AD8\u65B0\u56ED\u533A\u4F53\u80B2\u9986",
    summary: "\u9AD8\u65B0\u56ED\u533A\u53F0\u7403\u9986\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A 8:00\u201322:30\u3001\u4E0D\u95ED\u9986\u3001\u9700\u8981\u9884\u7EA6\u3002",
    opening: indoor("08:00\u201322:30"),
    reservation: res("required", "\u4F7F\u7528\u524D\u987B\u901A\u8FC7\u6821\u65B9\u6E20\u9053\u9884\u7EA6\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025"])
  }),
  Object.freeze({
    id: "hightech-gymnastics",
    name: "\u9AD8\u65B0\u56ED\u533A\u4F53\u64CD\u623F",
    campus: "\u9AD8\u65B0\u56ED\u533A",
    facilityType: "indoor",
    facilityTypeLabel: "\u5BA4\u5185",
    sports: Object.freeze(["\u4F53\u64CD/\u821E\u8E48"]),
    location: "\u9AD8\u65B0\u56ED\u533A\u4F53\u80B2\u9986\uFF08\u573A\u5730\u4ECB\u7ECD\u5217\u6709\u9AD8\u65B0\u533A\u821E\u8E48\u623F\uFF09",
    summary: "\u9AD8\u65B0\u56ED\u533A\u4F53\u64CD\u623F\uFF1B\u6821\u65B9\u9644\u8868\u5217\u4E3A 8:00\u201322:30\u3001\u4E0D\u95ED\u9986\u3001\u65E0\u9700\u9884\u7EA6\u3002\u6821\u65B9\u573A\u5730\u4ECB\u7ECD\u53E6\u5217\u6709\u9AD8\u65B0\u533A\u821E\u8E48\u623F\u3002",
    opening: indoor("08:00\u201322:30", "\u4E0D\u95ED\u9986", "\u6821\u65B9\u9644\u8868\uFF1A\u65E0\u9700\u9884\u7EA6\uFF1B\u573A\u5730\u4ECB\u7ECD\u5217\u6709\u9AD8\u65B0\u533A\u821E\u8E48\u623F\uFF0C\u5177\u4F53\u5F00\u653E\u9879\u76EE\u4EE5\u73B0\u573A\u4E3A\u51C6\u3002"),
    reservation: res("not_required", "\u4E2A\u4EBA\u65E5\u5E38\u6D3B\u52A8\u65E0\u9700\u9884\u7EA6\uFF1B\u5F00\u653E\u671F\u95F4\u4F18\u5148\u4FDD\u969C\u4F53\u80B2\u6559\u5B66\u3002"),
    tips: Object.freeze([]),
    coverage: "full",
    sourceIds: Object.freeze(["bwc-rules-2025", "tj-venue-intro"])
  }),
  // ── 太湖路园区 ──────────────────────────────────────────────────────────
  Object.freeze({
    id: "taihu-field",
    name: "\u592A\u6E56\u8DEF\u56ED\u533A\u8FD0\u52A8\u573A",
    campus: "\u592A\u6E56\u8DEF\u56ED\u533A",
    facilityType: "outdoor",
    facilityTypeLabel: "\u6237\u5916",
    sports: Object.freeze(["\u7EFC\u5408\u8FD0\u52A8"]),
    location: "\u592A\u6E56\u8DEF\u56ED\u533A\uFF082026-09-01 \u542F\u7528\uFF09",
    summary: "\u592A\u6E56\u8DEF\u56ED\u533A\u4E8E 2026 \u5E74 9 \u6708 1 \u65E5\u542F\u7528\uFF0C\u6821\u65B9\u5A92\u4F53\u62A5\u9053\u56ED\u533A\u5305\u542B\u8FD0\u52A8\u573A\uFF1B2026-10-10 \u66F4\u65B0\u7684\u573A\u9986\u4F7F\u7528\u7533\u8BF7\u8868\u6587\u4EF6\u540D\u5DF2\u542B\u592A\u6E56\u8DEF\u56ED\u533A\u3002\u5177\u4F53\u8FD0\u52A8\u9879\u76EE\u3001\u5F00\u653E\u65F6\u6BB5\u4E0E\u9884\u7EA6\u65B9\u5F0F\u5C1A\u672A\u516C\u5F00\u3002",
    opening: Object.freeze({
      hours: "\u6682\u672A\u516C\u5F00",
      closedDays: "\u4EE5\u6821\u65B9\u901A\u77E5\u4E3A\u51C6",
      lightsOut: null,
      note: "\u6821\u65B9\u516C\u5F00\u62A5\u9053\u4EC5\u786E\u8BA4\u56ED\u533A\u8BBE\u6709\u8FD0\u52A8\u573A\uFF1B\u5177\u4F53\u9879\u76EE\u3001\u5F00\u653E\u65F6\u95F4\u4E0E\u9884\u7EA6\u65B9\u5F0F\u5C1A\u672A\u516C\u5F00\u3002",
      asOf: null
    }),
    reservation: res("unlisted", "\u672A\u68C0\u7D22\u5230\u516C\u5F00\u7684\u4E2A\u4EBA\u9884\u7EA6\u5B89\u6392\uFF1B\u56E2\u4F53\u4F7F\u7528\u53EF\u53C2\u8003\u6821\u65B9\u573A\u9986\u4F7F\u7528\u7533\u8BF7\u8868\u6D41\u7A0B\u3002"),
    tips: Object.freeze([
      "\u516C\u5F00\u62A5\u9053\u672A\u5217\u51FA\u5177\u4F53\u8FD0\u52A8\u9879\u76EE\uFF0C\u56E0\u6B64\u4E0D\u5C06\u5176\u6807\u6CE8\u4E3A\u7BEE\u7403\u3001\u8DB3\u7403\u7B49\u5177\u4F53\u573A\u5730\u3002",
      "\u8BF7\u4EE5\u6821\u65B9\u6700\u65B0\u901A\u77E5\u4E0E\u5B98\u65B9\u9884\u7EA6\u7CFB\u7EDF\u4E3A\u51C6\u3002"
    ]),
    coverage: "partial",
    sourceIds: Object.freeze(["taihu-open-2026", "taihu-media-2026", "bwc-form-2026"])
  })
]);

// src/search.mjs
var MAX_QUERY_LENGTH = 100;
var MAX_FILTER_LENGTH = 30;
var DEFAULT_LIMIT = 50;
var MAX_LIMIT = 50;
var SENTINELS = /* @__PURE__ */ new Set(["", "\u5168\u90E8", "all", "any"]);
function normalizeText(value) {
  return String(value ?? "").normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
}
function compact(value) {
  return normalizeText(value).replace(/\s+/g, "");
}
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function aliasAppearsInQuery(normalizedQuery, compactQuery, alias) {
  const normalizedAlias = normalizeText(alias);
  const compactAlias = normalizedAlias.replace(/\s+/g, "");
  if (!compactAlias) return false;
  if (/^[a-z0-9 -]+$/.test(normalizedAlias)) {
    const pattern = normalizedAlias.split(/[\s-]+/).filter(Boolean).map(escapeRegExp).join("[\\s-]*");
    return new RegExp(`(?:^|[^a-z0-9])${pattern}(?:$|[^a-z0-9])`, "i").test(normalizedQuery);
  }
  return compactQuery.includes(compactAlias);
}
function resolveAlias(rawValue, canonicalList, aliases) {
  const normalized = normalizeText(rawValue);
  const compactText = normalized.replace(/\s+/g, "");
  if (SENTINELS.has(compactText)) {
    return { active: false, canonical: "", matched: true };
  }
  for (const canonical of canonicalList) {
    if (compact(canonical) === compactText) {
      return { active: true, canonical, matched: true };
    }
  }
  for (const canonical of canonicalList) {
    const names = aliases[canonical] ?? [];
    if (names.some((alias) => compact(alias) === compactText)) {
      return { active: true, canonical, matched: true };
    }
  }
  if (compactText.length >= 2) {
    for (const canonical of canonicalList) {
      const names = [canonical, ...aliases[canonical] ?? []];
      if (names.some((alias) => aliasAppearsInQuery(normalized, compactText, alias))) {
        return { active: true, canonical, matched: true };
      }
    }
  }
  return { active: true, canonical: normalized, matched: false };
}
function mentionedCanonicals(query, canonicalList, aliases) {
  const normalized = normalizeText(query);
  const compactQuery = normalized.replace(/\s+/g, "");
  if (!compactQuery) return [];
  return canonicalList.filter((canonical) => {
    const names = [canonical, ...aliases[canonical] ?? []];
    return names.some((alias) => aliasAppearsInQuery(normalized, compactQuery, alias));
  });
}
function buildIndex() {
  return VENUES.map((venue, index) => {
    const campusAliases = [...new Set([venue.campus, ...CAMPUS_ALIASES[venue.campus] ?? []].map(compact))];
    const sportAliases = /* @__PURE__ */ new Set();
    for (const sport of venue.sports) {
      sportAliases.add(compact(sport));
      for (const alias of SPORT_ALIASES[sport] ?? []) sportAliases.add(compact(alias));
    }
    const resolvedSportAliases = [...sportAliases];
    const comboTerms = [];
    for (const campusAlias of campusAliases) {
      for (const sportAlias of resolvedSportAliases) {
        comboTerms.push(`${campusAlias}${sportAlias}`, `${sportAlias}${campusAlias}`);
      }
    }
    const bodyText = normalizeText([
      venue.location,
      venue.summary,
      venue.opening.hours,
      venue.opening.closedDays,
      venue.opening.lightsOut,
      venue.opening.note,
      venue.reservation.label,
      venue.reservation.note,
      ...venue.tips ?? [],
      ...venue.sourceIds.map((id) => SOURCE_MAP.get(id)?.shortTitle ?? "")
    ].join(" "));
    const bodyCompact = bodyText.replace(/\s+/g, "");
    const nameCompact = compact(venue.name);
    const haystackCompact = [
      nameCompact,
      ...campusAliases,
      ...resolvedSportAliases,
      bodyCompact,
      ...comboTerms
    ].join(" ");
    return {
      venue,
      index,
      nameCompact,
      campusAliases,
      sportAliases: resolvedSportAliases,
      bodyCompact,
      haystackCompact
    };
  });
}
var INDEX = buildIndex();
function tokenScore(entry, token) {
  if (!token) return 0;
  let score = 0;
  if (entry.nameCompact.includes(token)) score = Math.max(score, 60);
  if (entry.sportAliases.some((alias) => alias.includes(token) || token.length >= 2 && token.includes(alias))) {
    score = Math.max(score, 30);
  }
  if (entry.campusAliases.some((alias) => alias.includes(token) || token.length >= 2 && token.includes(alias))) {
    score = Math.max(score, 20);
  }
  if (entry.bodyCompact.includes(token)) score = Math.max(score, 12);
  if (entry.haystackCompact.includes(token)) score = Math.max(score, 8);
  return score;
}
function formatOpening(opening) {
  return [opening.hours, opening.lightsOut, opening.closedDays].filter(Boolean).join(" \xB7 ");
}
function publicSource(source) {
  return { ...source };
}
function publicVenue(entry) {
  const { venue } = entry;
  const sources = venue.sourceIds.map((id) => SOURCE_MAP.get(id)).filter(Boolean).map(publicSource);
  return {
    id: venue.id,
    name: venue.name,
    campus: venue.campus,
    facilityType: venue.facilityType,
    facilityTypeLabel: venue.facilityTypeLabel,
    sports: [...venue.sports],
    location: venue.location,
    summary: venue.summary,
    opening: {
      ...venue.opening,
      display: formatOpening(venue.opening)
    },
    reservation: {
      mode: venue.reservation.mode,
      label: venue.reservation.label,
      note: venue.reservation.note,
      officialUrl: RESERVATION_URL,
      handoffOnly: true
    },
    tips: [...venue.tips ?? []],
    coverage: venue.coverage,
    verifiedAt: VERIFIED_AT,
    sources
  };
}
function normalizeLimit(rawLimit) {
  if (!Number.isFinite(rawLimit)) return DEFAULT_LIMIT;
  return Math.min(MAX_LIMIT, Math.max(1, Math.trunc(rawLimit)));
}
function searchCatalog(rawInput = {}) {
  const input = rawInput && typeof rawInput === "object" && !Array.isArray(rawInput) ? rawInput : {};
  const queryText = typeof input.query === "string" ? input.query : "";
  const campusRaw = typeof input.campus === "string" ? input.campus : "";
  const sportRaw = typeof input.sport === "string" ? input.sport : "";
  const query = normalizeText(queryText).slice(0, MAX_QUERY_LENGTH);
  const campusFilter = resolveAlias(campusRaw.slice(0, MAX_FILTER_LENGTH), CAMPUSES, CAMPUS_ALIASES);
  const sportFilter = resolveAlias(sportRaw.slice(0, MAX_FILTER_LENGTH), SPORTS, SPORT_ALIASES);
  const unmatchedFilters = [];
  if (campusFilter.active && !campusFilter.matched) {
    unmatchedFilters.push({ type: "campus", value: campusRaw.trim(), allowed: [...CAMPUSES] });
  }
  if (sportFilter.active && !sportFilter.matched) {
    unmatchedFilters.push({ type: "sport", value: sportRaw.trim(), allowed: [...SPORTS] });
  }
  const mentionedCampuses = mentionedCanonicals(query, CAMPUSES, CAMPUS_ALIASES);
  const mentionedSports = mentionedCanonicals(query, SPORTS, SPORT_ALIASES);
  const tokens = query ? query.split(" ").map(compact).filter(Boolean) : [];
  const limit = normalizeLimit(input.limit);
  const scored = [];
  for (const entry of INDEX) {
    const { venue } = entry;
    if (campusFilter.active && venue.campus !== campusFilter.canonical) continue;
    if (sportFilter.active && !venue.sports.includes(sportFilter.canonical)) continue;
    if (mentionedCampuses.length > 0 && !mentionedCampuses.includes(venue.campus)) continue;
    if (mentionedSports.length > 0 && !venue.sports.some((sport) => mentionedSports.includes(sport))) continue;
    let score = 0;
    let matched = true;
    for (const token of tokens) {
      const next = tokenScore(entry, token);
      if (next === 0) {
        matched = false;
        break;
      }
      score += next;
    }
    if (!matched) continue;
    scored.push({ entry, score });
  }
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const campusDiff = CAMPUSES.indexOf(a.entry.venue.campus) - CAMPUSES.indexOf(b.entry.venue.campus);
    if (campusDiff !== 0) return campusDiff;
    return a.entry.index - b.entry.index;
  });
  const total = scored.length;
  const items = scored.slice(0, limit).map(({ entry }) => publicVenue(entry));
  const hints = [];
  if (unmatchedFilters.length > 0) {
    for (const unmatched of unmatchedFilters) {
      hints.push(
        unmatched.type === "campus" ? `\u672A\u8BC6\u522B\u6821\u533A\u201C${unmatched.value}\u201D\uFF0C\u53EF\u7528\u6821\u533A\uFF1A${unmatched.allowed.join("\u3001")}\u3002` : `\u672A\u8BC6\u522B\u8FD0\u52A8\u9879\u76EE\u201C${unmatched.value}\u201D\uFF0C\u53EF\u7528\u9879\u76EE\uFF1A${unmatched.allowed.join("\u3001")}\u3002`
      );
    }
  } else if (total === 0) {
    hints.push("\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u573A\u9986\u3002\u53EF\u5C1D\u8BD5\u66F4\u6362\u5173\u952E\u8BCD\uFF0C\u6216\u6E05\u7A7A\u6821\u533A/\u8FD0\u52A8\u9879\u76EE\u7B5B\u9009\u3002");
  }
  return {
    catalogVersion: CATALOG_VERSION,
    verifiedAt: VERIFIED_AT,
    query: {
      text: queryText.trim(),
      campus: campusFilter.active ? campusFilter.canonical : null,
      sport: sportFilter.active ? sportFilter.canonical : null,
      limit
    },
    mentioned: {
      campuses: mentionedCampuses,
      sports: mentionedSports
    },
    items,
    total,
    returned: items.length,
    limit,
    unmatchedFilters,
    hints,
    filters: {
      campuses: [...CAMPUSES],
      sports: [...SPORTS]
    },
    reservation: {
      officialUrl: RESERVATION_URL,
      handoffOnly: true,
      autoBooking: false,
      note: "\u4EC5\u63D0\u4F9B\u6821\u65B9\u5B98\u65B9\u9884\u7EA6\u5165\u53E3\uFF0C\u63D2\u4EF6\u4E0D\u4F1A\u767B\u5F55\u3001\u63D0\u4EA4\u6216\u4EE3\u9884\u7EA6\u3002"
    },
    policy: POLICY,
    sources: SOURCES.map(publicSource),
    disclaimer: `\u76EE\u5F55\u79BB\u7EBF\u5185\u7F6E\uFF0C\u6838\u9A8C\u65E5\u671F ${VERIFIED_AT}\uFF1B\u5F00\u653E\u65F6\u95F4\u4E0E\u9884\u7EA6\u8981\u6C42\u4E3B\u8981\u6765\u81EA\u6821\u65B9 2025 \u7248\u7BA1\u7406\u89C4\u5B9A\u9644\u8868\uFF082025-11-20\uFF09\uFF0C\u6821\u65B9\u53EF\u80FD\u968F\u5B63\u8282\u6216\u5B9E\u9645\u4F7F\u7528\u8C03\u6574\uFF0C\u8BF7\u4EE5\u5B98\u65B9\u9884\u7EA6\u7CFB\u7EDF\u4E0E\u73B0\u573A\u901A\u77E5\u4E3A\u51C6\u3002`
  };
}

// src/client-api.mjs
var SPORTS_API_PATH = "/api/ustc-sports";
async function sportsApi(op, data = {}, signal) {
  const response = await fetch(SPORTS_API_PATH, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ op, data }),
    signal
  });
  let body = null;
  try {
    body = await response.json();
  } catch {
    throw new Error("\u4F53\u80B2\u573A\u9986\u670D\u52A1\u672A\u8FD4\u56DE\u6709\u6548\u7ED3\u679C");
  }
  if (!response.ok) {
    const message = typeof body?.error === "string" && body.error ? body.error : "\u4F53\u80B2\u573A\u9986\u670D\u52A1\u5F02\u5E38";
    throw new Error(message);
  }
  if (!body || typeof body !== "object" || !body.value || typeof body.value !== "object") {
    throw new Error("\u4F53\u80B2\u573A\u9986\u670D\u52A1\u672A\u8FD4\u56DE\u6709\u6548\u7ED3\u679C");
  }
  return body.value;
}
function localSearch(filters = {}) {
  return searchCatalog(filters);
}
async function searchVenues(filters = {}, { signal, api = sportsApi } = {}) {
  try {
    const value = await api("search", filters, signal);
    if (!value || !Array.isArray(value.items) || !value.filters) {
      throw new Error("invalid search payload");
    }
    return { data: value, offlineFallback: false };
  } catch (error) {
    if (signal?.aborted || error?.name === "AbortError") throw error;
    return { data: localSearch(filters), offlineFallback: true };
  }
}

// src/styles.mjs
var STYLE_ID = "uc-sports-styles";
var SPORTS_CSS = `
.us-sports-card {
  inline-size: 100%;
  max-inline-size: 1040px;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-inline-size: 0;
}

.us-sports-card__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px 12px;
}

.us-sports-card__heading {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-inline-size: 0;
}

.us-sports-card__subtitle {
  margin: 0;
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.5;
}

.us-sports-policy-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  padding: 10px 12px;
  border-radius: var(--md-sys-shape-corner-medium);
  background: var(--md-sys-color-surface-container-low);
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.5;
}

.us-sports-filter-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(148px, 190px) minmax(148px, 190px) auto;
  gap: 10px;
  align-items: end;
}

.us-sports-filter-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  min-block-size: 40px;
}

.us-sports-card .uc-input,
.us-sports-card .uc-select {
  min-block-size: 40px;
}

.us-sports-card .us-sports-query-input {
  min-inline-size: 0;
}

.us-sports-result-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.us-sports-result-count {
  margin: 0;
  color: var(--md-sys-color-on-surface);
  font-size: var(--md-sys-typescale-label-large-size);
  font-weight: 600;
}

.us-sports-result-meta {
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-label-small-size);
}

.us-sports-venue-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 12px;
  align-items: start;
}

.us-venue-card {
  container-type: inline-size;
  display: grid;
  gap: 10px;
  align-content: start;
  min-inline-size: 0;
  padding: 14px 16px;
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-corner-medium);
  background: var(--md-sys-color-surface-container-lowest);
  color: var(--md-sys-color-on-surface);
}

.us-venue-card__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.us-venue-card__title {
  margin: 0;
  font-family: var(--md-ref-typeface-brand);
  font-size: var(--md-sys-typescale-title-medium-size);
  line-height: 1.35;
  font-weight: 600;
  color: var(--md-sys-color-on-surface);
  overflow-wrap: anywhere;
}

.us-venue-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.us-venue-meta {
  display: grid;
  gap: 7px;
  margin: 0;
}

.us-venue-meta__row {
  display: grid;
  grid-template-columns: 4.5em minmax(0, 1fr);
  gap: 8px;
  align-items: start;
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.5;
}

.us-venue-meta__label {
  color: var(--md-sys-color-on-surface-variant);
  font-weight: 500;
}

.us-venue-meta__value {
  color: var(--md-sys-color-on-surface);
  overflow-wrap: anywhere;
}

.us-venue-card__summary {
  margin: 0;
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.6;
}

.us-venue-tips {
  margin: 0;
  padding-inline-start: 18px;
  display: grid;
  gap: 4px;
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.55;
}

.us-venue-card__footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-block-start: 8px;
  border-block-start: 1px solid var(--md-sys-color-outline-variant);
}

@container (min-width: 420px) {
  .us-venue-card__footer {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
  }
}

.us-action-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-block-size: 36px;
  text-decoration: none;
  white-space: nowrap;
}

.us-venue-sources {
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-label-small-size);
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.us-venue-sources a {
  color: var(--md-sys-color-primary);
  text-underline-offset: 2px;
}

.us-sports-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.us-sports-more {
  justify-self: start;
}

.us-sports-empty {
  display: grid;
  gap: 8px;
  padding: 16px;
  border: 1px dashed var(--md-sys-color-outline);
  border-radius: var(--md-sys-shape-corner-medium);
  color: var(--md-sys-color-on-surface);
}

.us-sports-empty p {
  margin: 0;
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.55;
}

.us-sports-footer {
  display: grid;
  gap: 8px;
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.55;
}

.us-sports-footer p {
  margin: 0;
}

.us-sports-details {
  padding: 8px 12px;
  border-radius: var(--md-sys-shape-corner-small);
  background: var(--md-sys-color-surface-container-low);
}

.us-sports-details summary {
  display: flex;
  align-items: center;
  min-block-size: 24px;
  cursor: pointer;
  color: var(--md-sys-color-on-surface);
  font-weight: 600;
}

.us-sports-source-list {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: grid;
  gap: 6px;
}

.us-sports-source-list li {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
}

.us-sports-source-list a {
  color: var(--md-sys-color-primary);
  overflow-wrap: anywhere;
}

.us-sports-card :where(a, button, input, select, summary):focus-visible {
  outline: 2px solid var(--md-sys-color-primary);
  outline-offset: 2px;
}

.us-sports-card .uc-btn,
.us-sports-card .uc-input,
.us-sports-card .uc-select {
  min-block-size: 36px;
}

@media (max-width: 760px) {
  .us-sports-filter-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .us-sports-filter-actions {
    justify-content: flex-start;
  }
}

@media (pointer: coarse) {
  .us-sports-card .uc-btn,
  .us-sports-card .uc-input,
  .us-sports-card .uc-select,
  .us-action-link,
  .us-sports-details summary {
    min-block-size: 44px;
  }
}
`;
function ensureSportsStyles() {
  if (typeof document === "undefined" || !document.head) return () => {
  };
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    document.head.append(style);
  }
  if (style.textContent !== SPORTS_CSS) style.textContent = SPORTS_CSS;
  return () => {
    const el = document.getElementById(STYLE_ID);
    if (el) el.remove();
  };
}

// src/client.mjs
var UI_REGISTRY_SYMBOL = Symbol.for("dsh-ustc-campus.ui.v1");
var ALL = "\u5168\u90E8";
var PAGE_SIZE = 6;
var MAX_RESULTS = 50;
var OPENING_AS_OF = "2025-11-20";
var INITIAL_DATA = localSearch({ limit: MAX_RESULTS });
var CAMPUS_OPTIONS = [ALL, ...INITIAL_DATA.filters?.campuses ?? []];
var SPORT_OPTIONS = [ALL, ...INITIAL_DATA.filters?.sports ?? []];
function Badge({ kit, tone = "neutral", children }) {
  const MdBadge = kit?.MdBadge;
  if (typeof MdBadge === "function") return /* @__PURE__ */ import_react.default.createElement(MdBadge, { tone }, children);
  return /* @__PURE__ */ import_react.default.createElement("span", { className: `uc-badge uc-badge--${tone}` }, children);
}
function Button({ kit, variant = "tonal", size = "sm", className = "", children, ...rest }) {
  const MdButton = kit?.MdButton;
  if (typeof MdButton === "function") {
    return /* @__PURE__ */ import_react.default.createElement(MdButton, { variant, size, className, ...rest }, children);
  }
  const classes = [
    "uc-btn",
    `uc-btn--${variant}`,
    size === "sm" ? "uc-btn--sm" : "",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: classes, ...rest }, children);
}
function Banner({ kit, tone = "info", children }) {
  const MdStatusBanner = kit?.MdStatusBanner;
  if (typeof MdStatusBanner === "function") {
    return /* @__PURE__ */ import_react.default.createElement(MdStatusBanner, { tone }, children);
  }
  return /* @__PURE__ */ import_react.default.createElement("div", { className: `uc-banner uc-banner--${tone}`, role: tone === "error" ? "alert" : "status" }, children);
}
function ExternalLink({ kit, href, className = "", showIcon = false, children, ...rest }) {
  const SafeLink = kit?.SafeLink;
  if (typeof SafeLink === "function") {
    return /* @__PURE__ */ import_react.default.createElement(SafeLink, { href, className, showIcon, ...rest }, children);
  }
  if (typeof href !== "string" || !/^https?:\/\//.test(href)) {
    return /* @__PURE__ */ import_react.default.createElement("span", { className, ...rest }, children);
  }
  return /* @__PURE__ */ import_react.default.createElement("a", { className, href, target: "_blank", rel: "noopener noreferrer", ...rest }, children, showIcon ? /* @__PURE__ */ import_react.default.createElement("span", { "aria-hidden": "true" }, " \u2197") : null);
}
function reservationTone(mode) {
  if (mode === "required") return "primary";
  if (mode === "group_only") return "secondary";
  if (mode === "not_required") return "success";
  if (mode === "student_only") return "tertiary";
  return "warning";
}
function VenueCard({ venue, kit, idPrefix }) {
  const titleId = `${idPrefix}-${venue.id}-title`;
  return /* @__PURE__ */ import_react.default.createElement("article", { className: "us-venue-card", "aria-labelledby": titleId }, /* @__PURE__ */ import_react.default.createElement("header", { className: "us-venue-card__header" }, /* @__PURE__ */ import_react.default.createElement("h3", { className: "us-venue-card__title", id: titleId }, venue.name), /* @__PURE__ */ import_react.default.createElement("div", { className: "us-venue-badges" }, /* @__PURE__ */ import_react.default.createElement(Badge, { kit, tone: "neutral" }, venue.campus), /* @__PURE__ */ import_react.default.createElement(Badge, { kit, tone: reservationTone(venue.reservation.mode) }, venue.reservation.label), venue.coverage === "partial" ? /* @__PURE__ */ import_react.default.createElement(Badge, { kit, tone: "warning" }, "\u90E8\u5206\u4FE1\u606F\u5F85\u516C\u5F00") : null)), /* @__PURE__ */ import_react.default.createElement("div", { className: "us-venue-badges", "aria-label": "\u8FD0\u52A8\u9879\u76EE\u4E0E\u573A\u5730\u7C7B\u578B" }, venue.sports.map((sport) => /* @__PURE__ */ import_react.default.createElement(Badge, { key: sport, kit, tone: "secondary" }, sport)), /* @__PURE__ */ import_react.default.createElement(Badge, { kit, tone: "neutral" }, venue.facilityTypeLabel)), /* @__PURE__ */ import_react.default.createElement("dl", { className: "us-venue-meta" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "us-venue-meta__row" }, /* @__PURE__ */ import_react.default.createElement("dt", { className: "us-venue-meta__label" }, "\u5F00\u653E\u65F6\u95F4"), /* @__PURE__ */ import_react.default.createElement("dd", { className: "us-venue-meta__value" }, venue.opening.display)), /* @__PURE__ */ import_react.default.createElement("div", { className: "us-venue-meta__row" }, /* @__PURE__ */ import_react.default.createElement("dt", { className: "us-venue-meta__label" }, "\u5730\u70B9"), /* @__PURE__ */ import_react.default.createElement("dd", { className: "us-venue-meta__value" }, venue.location)), /* @__PURE__ */ import_react.default.createElement("div", { className: "us-venue-meta__row" }, /* @__PURE__ */ import_react.default.createElement("dt", { className: "us-venue-meta__label" }, "\u9884\u7EA6"), /* @__PURE__ */ import_react.default.createElement("dd", { className: "us-venue-meta__value" }, venue.reservation.note))), /* @__PURE__ */ import_react.default.createElement("p", { className: "us-venue-card__summary" }, venue.summary), venue.opening.note ? /* @__PURE__ */ import_react.default.createElement("p", { className: "us-venue-card__summary" }, "\u5F00\u653E\u5907\u6CE8\uFF1A", venue.opening.note) : null, venue.tips.length > 0 ? /* @__PURE__ */ import_react.default.createElement("ul", { className: "us-venue-tips" }, venue.tips.map((tip) => /* @__PURE__ */ import_react.default.createElement("li", { key: tip }, tip))) : null, /* @__PURE__ */ import_react.default.createElement("footer", { className: "us-venue-card__footer" }, /* @__PURE__ */ import_react.default.createElement(
    ExternalLink,
    {
      kit,
      href: venue.reservation.officialUrl || RESERVATION_URL,
      className: "uc-btn uc-btn--filled uc-btn--sm us-action-link",
      showIcon: true,
      "aria-label": `\u524D\u5F80\u5B98\u65B9\u9884\u7EA6\u7CFB\u7EDF\u67E5\u770B${venue.name}\uFF08\u65B0\u7A97\u53E3\uFF09`
    },
    "\u5B98\u65B9\u9884\u7EA6\u5165\u53E3"
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "us-venue-sources" }, "\u6765\u6E90\uFF1A", venue.sources.map((source, index) => /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, { key: source.id }, index > 0 ? " \xB7 " : null, /* @__PURE__ */ import_react.default.createElement(
    ExternalLink,
    {
      kit,
      href: source.url,
      showIcon: false,
      "aria-label": `${source.title}\uFF08${source.publishedAt ?? `\u8BBF\u95EE\u65E5\u671F ${source.accessedAt}`}\uFF09`
    },
    source.shortTitle,
    "\uFF08",
    source.publishedAt ?? source.accessedAt,
    "\uFF09"
  ))))));
}
function SportsCard({ active = true, kit }) {
  const idPrefix = (0, import_react.useId)().replace(/[^a-zA-Z0-9_-]/g, "");
  const [query, setQuery] = (0, import_react.useState)("");
  const [campus, setCampus] = (0, import_react.useState)(ALL);
  const [sport, setSport] = (0, import_react.useState)(ALL);
  const [data, setData] = (0, import_react.useState)(INITIAL_DATA);
  const [offlineFallback, setOfflineFallback] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)("");
  const [visibleCount, setVisibleCount] = (0, import_react.useState)(PAGE_SIZE);
  const [searchNonce, setSearchNonce] = (0, import_react.useState)(0);
  const seqRef = (0, import_react.useRef)(0);
  const ctrlRef = (0, import_react.useRef)(null);
  const immediateRef = (0, import_react.useRef)(false);
  const firstRunRef = (0, import_react.useRef)(true);
  const styleCleanupRef = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    styleCleanupRef.current?.();
    styleCleanupRef.current = ensureSportsStyles();
    return () => {
      styleCleanupRef.current?.();
      styleCleanupRef.current = null;
    };
  }, []);
  (0, import_react.useEffect)(() => () => {
    seqRef.current += 1;
    ctrlRef.current?.abort();
  }, []);
  (0, import_react.useEffect)(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, campus, sport]);
  (0, import_react.useEffect)(() => {
    if (!active) return void 0;
    const seq = ++seqRef.current;
    ctrlRef.current?.abort();
    const controller = new AbortController();
    ctrlRef.current = controller;
    const filters = {
      query: query.trim(),
      campus: campus === ALL ? "" : campus,
      sport: sport === ALL ? "" : sport,
      limit: MAX_RESULTS
    };
    const immediate = firstRunRef.current || immediateRef.current;
    firstRunRef.current = false;
    immediateRef.current = false;
    const timer = setTimeout(async () => {
      try {
        const result = await searchVenues(filters, { signal: controller.signal });
        if (controller.signal.aborted || seq !== seqRef.current) return;
        setData(result.data);
        setOfflineFallback(result.offlineFallback);
        setError("");
      } catch (err) {
        if (controller.signal.aborted || seq !== seqRef.current || err?.name === "AbortError") return;
        try {
          setData(localSearch(filters));
          setOfflineFallback(true);
          setError("");
        } catch {
          setError("\u8BFB\u53D6\u4F53\u80B2\u573A\u9986\u76EE\u5F55\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002");
        }
      }
    }, immediate ? 0 : 120);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [active, query, campus, sport, searchNonce]);
  const applyNow = (0, import_react.useCallback)(() => {
    immediateRef.current = true;
    setVisibleCount(PAGE_SIZE);
    setSearchNonce((value) => value + 1);
  }, []);
  const reset = (0, import_react.useCallback)(() => {
    immediateRef.current = true;
    setQuery("");
    setCampus(ALL);
    setSport(ALL);
    setVisibleCount(PAGE_SIZE);
    setSearchNonce((value) => value + 1);
  }, []);
  const hasFilters = query.trim() !== "" || campus !== ALL || sport !== ALL;
  const visibleItems = (0, import_react.useMemo)(
    () => data.items.slice(0, visibleCount),
    [data.items, visibleCount]
  );
  const remaining = Math.max(0, data.items.length - visibleItems.length);
  const total = data.total;
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "uc-surface-card us-sports-card", "aria-labelledby": `${idPrefix}-heading` }, /* @__PURE__ */ import_react.default.createElement("div", { className: "us-sports-card__head" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "us-sports-card__heading" }, /* @__PURE__ */ import_react.default.createElement("h2", { className: "uc-section-title", id: `${idPrefix}-heading` }, "\u4F53\u80B2\u573A\u9986"), /* @__PURE__ */ import_react.default.createElement("p", { className: "us-sports-card__subtitle" }, "\u6309\u6821\u533A\u4E0E\u8FD0\u52A8\u9879\u76EE\u68C0\u7D22\u5F00\u653E\u65F6\u95F4\u3001\u9884\u7EA6\u8981\u6C42\uFF1B\u53EA\u63D0\u4F9B\u6821\u65B9\u5B98\u65B9\u9884\u7EA6\u5165\u53E3\uFF0C\u4E0D\u4EE3\u9884\u7EA6\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "us-venue-badges" }, /* @__PURE__ */ import_react.default.createElement(Badge, { kit, tone: "primary" }, "\u76EE\u5F55 ", data.catalogVersion ?? VERIFIED_AT), offlineFallback ? /* @__PURE__ */ import_react.default.createElement(Badge, { kit, tone: "warning" }, "\u5185\u7F6E\u79BB\u7EBF\u76EE\u5F55") : /* @__PURE__ */ import_react.default.createElement(Badge, { kit, tone: "success" }, "\u5DF2\u8FDE\u63A5\u672C\u673A\u670D\u52A1"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "us-sports-policy-strip" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5F00\u653E\u4FE1\u606F\u4F9D\u636E\u6821\u65B9 2025 \u7248\u573A\u9986\u7BA1\u7406\u89C4\u5B9A\uFF082025-11-20\uFF09\uFF0C\u53EF\u80FD\u968F\u5B63\u8282\u8C03\u6574\uFF1B\u6700\u65B0\u5B89\u6392\u4EE5\u5B98\u65B9\u7CFB\u7EDF\u4E3A\u51C6\u3002"), /* @__PURE__ */ import_react.default.createElement("span", null, "\u9884\u7EA6\u8BF7\u524D\u5F80\u6821\u65B9\u7CFB\u7EDF\uFF0C\u672C\u63D2\u4EF6\u4E0D\u4F1A\u767B\u5F55\u6216\u63D0\u4EA4\u9884\u7EA6\u3002")), /* @__PURE__ */ import_react.default.createElement("search", { "aria-label": "\u7B5B\u9009\u4F53\u80B2\u573A\u9986" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "us-sports-filter-grid" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "uc-field" }, /* @__PURE__ */ import_react.default.createElement("label", { className: "uc-field-label", htmlFor: `${idPrefix}-query` }, "\u641C\u7D22\u573A\u9986\u6216\u8FD0\u52A8"), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      id: `${idPrefix}-query`,
      name: "query",
      type: "search",
      className: "uc-input us-sports-query-input",
      value: query,
      onChange: (event) => setQuery(event.target.value),
      onKeyDown: (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          applyNow();
        }
      },
      placeholder: "\u4F8B\u5982\uFF1A\u4E2D\u533A \u7FBD\u6BDB\u7403\u3001\u6E38\u6CF3\u3001\u5468\u4E00\u95ED\u9986",
      autoComplete: "off",
      autoCorrect: "off",
      autoCapitalize: "none",
      spellCheck: "false",
      maxLength: 100,
      enterKeyHint: "search"
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "uc-field" }, /* @__PURE__ */ import_react.default.createElement("label", { className: "uc-field-label", htmlFor: `${idPrefix}-campus` }, "\u6821\u533A"), /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      id: `${idPrefix}-campus`,
      name: "campus",
      className: "uc-select",
      value: campus,
      onChange: (event) => setCampus(event.target.value)
    },
    CAMPUS_OPTIONS.map((option) => /* @__PURE__ */ import_react.default.createElement("option", { key: option, value: option }, option))
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "uc-field" }, /* @__PURE__ */ import_react.default.createElement("label", { className: "uc-field-label", htmlFor: `${idPrefix}-sport` }, "\u8FD0\u52A8\u9879\u76EE"), /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      id: `${idPrefix}-sport`,
      name: "sport",
      className: "uc-select",
      value: sport,
      onChange: (event) => setSport(event.target.value)
    },
    SPORT_OPTIONS.map((option) => /* @__PURE__ */ import_react.default.createElement("option", { key: option, value: option }, option))
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "us-sports-filter-actions" }, /* @__PURE__ */ import_react.default.createElement(Button, { kit, variant: "filled", size: "md", onClick: applyNow }, "\u67E5\u8BE2"), /* @__PURE__ */ import_react.default.createElement(Button, { kit, variant: "text", size: "md", onClick: reset, disabled: !hasFilters }, "\u91CD\u7F6E")))), offlineFallback ? /* @__PURE__ */ import_react.default.createElement(Banner, { kit, tone: "info" }, "\u672C\u673A\u63A5\u53E3\u6682\u4E0D\u53EF\u7528\uFF0C\u5DF2\u4F7F\u7528\u5185\u7F6E\u79BB\u7EBF\u76EE\u5F55\uFF1B\u68C0\u7D22\u4E0E\u5B98\u65B9\u9884\u7EA6\u5165\u53E3\u4ECD\u53EF\u7528\u3002") : null, error ? /* @__PURE__ */ import_react.default.createElement(Banner, { kit, tone: "error" }, error) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "us-sports-result-row" }, /* @__PURE__ */ import_react.default.createElement("p", { className: "us-sports-result-count", role: "status", "aria-live": "polite", "aria-atomic": "true" }, total === 0 ? "\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u573A\u9986" : `\u627E\u5230 ${total} \u4E2A\u573A\u9986`), /* @__PURE__ */ import_react.default.createElement("span", { className: "us-sports-result-meta" }, "\u5F00\u653E\u4FE1\u606F\u622A\u81F3 ", OPENING_AS_OF, " \xB7 \u76EE\u5F55\u6838\u9A8C ", data.verifiedAt ?? VERIFIED_AT)), total > 0 ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "us-sports-venue-grid" }, visibleItems.map((venue) => /* @__PURE__ */ import_react.default.createElement(VenueCard, { key: venue.id, venue, kit, idPrefix }))), remaining > 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "us-sports-toolbar" }, /* @__PURE__ */ import_react.default.createElement(
    Button,
    {
      kit,
      variant: "tonal",
      size: "sm",
      className: "us-sports-more",
      onClick: () => setVisibleCount((count) => Math.min(data.items.length, count + PAGE_SIZE))
    },
    "\u663E\u793A\u66F4\u591A\uFF08\u8FD8\u6709 ",
    remaining,
    " \u4E2A\uFF09"
  )) : null) : /* @__PURE__ */ import_react.default.createElement("div", { className: "us-sports-empty" }, /* @__PURE__ */ import_react.default.createElement("p", null, "\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u573A\u9986\u3002\u53EF\u5C1D\u8BD5\u66F4\u6362\u5173\u952E\u8BCD\uFF0C\u6216\u6E05\u7A7A\u6821\u533A\u4E0E\u8FD0\u52A8\u9879\u76EE\u7B5B\u9009\u3002"), Array.isArray(data.hints) && data.hints.length > 0 ? /* @__PURE__ */ import_react.default.createElement("p", null, data.hints.join(" ")) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "us-sports-toolbar" }, /* @__PURE__ */ import_react.default.createElement(Button, { kit, variant: "tonal", size: "sm", onClick: reset }, "\u6E05\u7A7A\u7B5B\u9009"))), /* @__PURE__ */ import_react.default.createElement("footer", { className: "us-sports-footer" }, /* @__PURE__ */ import_react.default.createElement("p", null, "\u5F00\u653E\u65F6\u95F4\u4E0E\u9884\u7EA6\u8981\u6C42\u4E3B\u8981\u4F9D\u636E\u6821\u65B9\u300A\u4F53\u80B2\u6D3B\u52A8\u573A\u9986\u9884\u7EA6\u53CA\u4F7F\u7528\u7BA1\u7406\u89C4\u5B9A\uFF082025 \u7248\uFF09\u300B\u9644\u8868\uFF082025-11-20\uFF09\u3002 \u6821\u65B9\u6CE8\u660E\u5F00\u653E\u65F6\u95F4\u4F1A\u7ED3\u5408\u5B63\u8282\u53CA\u5B9E\u9645\u4F7F\u7528\u8C03\u6574\uFF1B\u672C\u76EE\u5F55\u4E3A\u79BB\u7EBF\u5FEB\u7167\uFF08\u6838\u9A8C\u65E5\u671F ", data.verifiedAt ?? VERIFIED_AT, "\uFF09\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u65F6\u4F59\u4F4D\u3002"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u6821\u65B9\u4E2A\u4EBA\u9884\u7EA6\u6E20\u9053\uFF1A\u4F53\u80B2\u8FD0\u52A8\u9884\u7EA6\u7BA1\u7406\u7CFB\u7EDF\uFF08\u7EDF\u4E00\u8EAB\u4EFD\u8BA4\u8BC1\uFF09\u3001\u5FAE\u4FE1\u516C\u4F17\u53F7\u201C\u4E2D\u56FD\u79D1\u5927\u4FDD\u536B\u4E0E\u6821\u56ED\u7BA1\u7406\u5904\u201D\u2192\u201C\u4F53\u80B2\u573A\u9986\u9884\u7EA6\u201D\u3001 \u201C\u4E2D\u56FD\u79D1\u5927\u4F53\u80B2\u8FD0\u52A8\u9884\u7EA6\u7BA1\u7406\u5C0F\u7A0B\u5E8F\u201D\u3002\u9700\u9884\u7EA6\u7684\u573A\u6B21\u8BF7\u63D0\u524D\u9884\u7EA6\uFF1B\u4E2A\u4EBA\u9884\u7EA6\u540E\u987B\u672C\u4EBA\u5237\u6821\u56ED\u4E00\u5361\u901A\u5165\u573A\uFF0C \u4E0D\u80FD\u6309\u65F6\u5230\u573A\u8BF7\u63D0\u524D 1 \u5C0F\u65F6\u53D6\u6D88\u3002\u5177\u4F53\u89C4\u5219\u4EE5\u6821\u65B9\u6700\u65B0\u901A\u77E5\u4E3A\u51C6\u3002"), /* @__PURE__ */ import_react.default.createElement("details", { className: "us-sports-details" }, /* @__PURE__ */ import_react.default.createElement("summary", null, "\u67E5\u770B\u6570\u636E\u6765\u6E90\u4E0E\u65E5\u671F\uFF08", data.sources?.length ?? 0, " \u9879\uFF09"), /* @__PURE__ */ import_react.default.createElement("ul", { className: "us-sports-source-list" }, (data.sources ?? []).map((source) => /* @__PURE__ */ import_react.default.createElement("li", { key: source.id }, /* @__PURE__ */ import_react.default.createElement(ExternalLink, { kit, href: source.url, showIcon: false }, source.title), /* @__PURE__ */ import_react.default.createElement("span", null, "\xB7 ", source.publisher, " \xB7 ", source.publishedAt ? `\u53D1\u5E03 ${source.publishedAt}` : `\u8BBF\u95EE ${source.accessedAt}`), source.documentUrl ? /* @__PURE__ */ import_react.default.createElement(ExternalLink, { kit, href: source.documentUrl, showIcon: false }, "\u9644\u4EF6") : null))))));
}
function tryMount() {
  const ui = globalThis[UI_REGISTRY_SYMBOL];
  if (!ui || typeof ui.registerServiceCard !== "function") return null;
  return ui.registerServiceCard({
    id: "dsh-ustc-sports",
    pluginId: "dsh-ustc-sports",
    title: "\u4F53\u80B2\u573A\u9986",
    area: "main",
    order: 58,
    Component: SportsCard
  });
}
var inject = [];
function apply(ctx) {
  ctx.effect(() => {
    let disposeCard = null;
    let timer = null;
    let attempts = 0;
    const mount = () => {
      disposeCard = tryMount();
      return Boolean(disposeCard);
    };
    if (!mount()) {
      timer = setInterval(() => {
        attempts += 1;
        if (mount() || attempts >= 300) {
          clearInterval(timer);
          timer = null;
        }
      }, 100);
      timer.unref?.();
    }
    return () => {
      clearInterval(timer);
      try {
        disposeCard?.();
      } catch {
      }
    };
  });
}

return module.exports;}});
