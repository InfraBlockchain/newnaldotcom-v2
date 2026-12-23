# Content

The landing copy lives in `content/landing.ts` and the Personal Data Node page's copy in `content/node.ts`. This page covers the rules for changing it, and the lines that still need the Newnal team's review.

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
- "Company server" (diagram label).
- Hero video button: "Watch video" (English in all three languages). Its screen-reader title: "Newnal aios keynote film" / Newnal aios 키노트 영상 / Newnal aios 发布会影片.
- Office block: "Office" / 오피스 / 办公室; "Open in Naver Map" / 네이버 지도에서 보기 / 在 Naver 地图中查看; "Documents".
- The Chinese address: 首尔特别市瑞草区瑞草大路42街66.

**Personal Data Node focus (new, 23 Dec 2026)**

Lines marked `// NEW` in `content/landing.ts`, and every line of `content/node.ts`. All three languages.
- Page title and description, hero headline, lede and button, and the menu label Data Node / 데이터 노드 / 数据节点.
  - The Korean and Chinese headlines say "personal information" (개인정보, 个人信息), not "sensitive information": 민감정보 and 敏感个人信息 are narrower legal categories that a phone number does not normally fall into. Permission is stated in the line below.
- "Why companies are asking now": the CEO, 10% and 1,508 lines. Each figure is on a linked page: korea.kr (government) and datalaw.kr for the law, dt.co.kr for the leak reports. The 2026 count is provisional, so update it when the full-year figure is out.
- The placeholder block ("A placeholder in your database. The real number with your customer."). It is deliberately not labelled as an illustration.
  - The paper says the node can replace a real name with a temporary identifier, and that the customer decides which data is shared, for what purpose and until when. It does not mention phone numbers, or placeholders written into a company's existing database. Both were described as possible on 23 Dec 2026. The team still approves the wording, and says whether each is available now or planned.
  - Say "placeholder", never "hash": a simple hash of a phone number can be reversed by trying every number.
  - The sample numbers all start 010-1, a range that does not appear to be given to subscribers (no official source found). Keep it that way.
- In the headline, "sensitive data" (고객 개인정보, 客户个人信息) turns into the value being unlocked: 010-1234-5678, 1994-03-21, 120/80 mmHg. All are samples. Korean changes 를 to 을 where the number is read with a final consonant.
- The hero animation (no words): a sample phone number, a sample birth date that is only ever shared as "19+", and a heartbeat, each decrypted for one authorised request. The age answer follows the paper ("adult: yes" instead of a date of birth).
- "Your DID says who you are. Your key proves it." and the DID and key table.
- "Your service gets what it needs. The rest stays in the node." The six examples are illustrations of what a service could define, not live services. Only the age check and the temporary delivery ID come from the paper.
- The data statement, the COOV note, and the partner line about data (it no longer says partners carry no compliance burden, because the paper leaves controller or processor status to legal review).
- The node page. Every technical statement comes from the Personal Data Node Tech paper: sections 2 to 4 (parts, keys, steps), 6 (attacks and remaining risks), 7 (adoption) and 9 (questions). Checked line by line against the paper on 23 Dec 2026.
- `did:infra:7f3a…` is a made-up sample. Replace it if the team has a real sample format.
- Order: services now come first, then existing devices, then new devices.
- The page no longer links the Personal Data Management Architecture paper: it describes the keys differently from the newer Tech paper. The team needs to say which one is right. The PDF is still in `public/docs`.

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
