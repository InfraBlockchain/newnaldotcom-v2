# Content

All landing copy lives in `content/landing.ts`. This page covers the rules for changing it, and the lines that still need the Newnal team's review.

## Rules

- **The approved copy comes first.** The copy on the live newnal.com was approved by the Newnal team. Improve it in place (clearer wording, a missing fact) rather than rewriting it, and list any new line below until the team has reviewed it.
- **Change all three languages together.** The `ko` and `zh` objects are typed against `en`, so a missing key fails the typecheck. A missing translation does not, so read all three.
- **Brand spelling.**
  - **Newnal:** capital N.
  - **aios:** always lowercase, written `{aios}` in copy so it renders in the dot-matrix face.
  - **Personal Data Node:** title case in English. The Korean term is 퍼스널 데이터 노드 and the Chinese term is 个人数据节点. In the aios components list, Personal Data Node, AI Interface, Agent Place and InfraBlockchain stay in English as product names in every language.
- **Korean.** Lines break only between words (`keep-all`), and Korean text is never justified. Large numbers use 만 and 억 (4,300만+).
- **Chinese.** Simplified characters only (`zh-Hans`), with full-width punctuation (，。：（）) and 万 and 亿 for large numbers. In running Chinese text a dash is "——"; the headings keep the live site's single "—".
- **Facts that change** (user counts, patents, dates) need a source the team stands behind. Don't round up.
- **After a copy change:**
  - Korean changed: run `npm run fonts`.
  - Substantial change in any language: set `CONTENT_UPDATED` in `lib/site.ts`.

## Awaiting team review

Checked against the live page on 21 Dec 2026. Everything not listed matches the live copy word for word.

**Interface labels (all languages)**
- Navigation:
  - EN: Build, Contact, Menu
  - KO: 만드는 방식, 메뉴, 언어
  - ZH: 联系, 菜单
- "Personal Data Management Architecture" as a button label, with 개인 데이터 관리 아키텍처 and 个人数据管理架构.
- "Company server" (diagram label).
- Hero video button: "Watch video" (English in all three languages). Its screen-reader title: "Newnal aios keynote film" / Newnal aios 키노트 영상 / Newnal aios 发布会影片.
- Office block: "Office" / 오피스 / 办公室; "Open in Naver Map" / 네이버 지도에서 보기 / 在 Naver 地图中查看; "Documents".
- The Chinese address: 首尔特别市瑞草区瑞草大路42街66.

**Stanford conference section (new)**
- The English titles, session names, times and venue come from the conference microsite (conference.newnal.com) and Stanford's event page.
- The Korean and Chinese translations of the description, session summaries and labels are new:
  - the status label: 스탠퍼드에서 개최, 已于斯坦福大学举办;
  - the button labels: Conference / 컨퍼런스 / 会议 and Hackathon / 해커톤 / 黑客松;
  - the role labels: 연사, 모더레이터, 演讲嘉宾, 主持人.
- The two buttons link to Stanford's pages:
  - events.stanford.edu, the conference. That site refuses automated requests, so click the link once by hand after any change.
  - sdgc.stanford.edu, the hackathon.

**Changed from the live copy**
- ZH, "three ways" subheading: 无需保管客户数据，也能让 AI 运用更多个人数据。 (the live line read as a fragment).
- ZH partners panel: "Personal Data Node" became 个人数据节点, matching the rest of the Chinese page.

A native-speaker read of the new Korean and Chinese lines is still pending.
