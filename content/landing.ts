// Landing copy for newnal.com in English, Korean and Chinese.
// Source: the team-approved live site (newnal.com, captured 2026-12-21).
// Inline markup: {aios} renders the aios wordmark, **text** renders emphasis.
// Blocks marked NEW are not on the live site yet and still need team approval:
// navigation labels, the Stanford conference, the office address and the
// architecture document link.

export type Locale = "en" | "ko" | "zh";
export const locales: Locale[] = ["en", "ko", "zh"];
export const localePath: Record<Locale, string> = { en: "/", ko: "/ko/", zh: "/zh/" };
export const localeLabel: Record<Locale, string> = { en: "English", ko: "한국어", zh: "中文" };
export const htmlLang: Record<Locale, string> = { en: "en", ko: "ko", zh: "zh-Hans" };

export const deviceKeys = ["seniors", "children", "fans", "sports", "pets", "wellness", "gamers", "business"] as const;
export const mockupKeys = ["tv", "fridge", "watch", "car", "glasses", "xr"] as const;
export const serviceKeys = ["finance", "contact-center", "healthcare", "insurance", "commerce"] as const;
// the 60-second keynote film, hosted on R2 (newnal-media bucket)
export const heroVideo = {
  src: "https://pub-b813a4149fe84563962d1bb450855eb6.r2.dev/video/newnal-aios-60s.mp4",
  poster: "https://pub-b813a4149fe84563962d1bb450855eb6.r2.dev/video/newnal-aios-60s-poster.jpg",
  seconds: 60,
} as const;
export const partnerLogos = [
  { key: "kdca", alt: "KDCA" },
  { key: "mofa", alt: "Ministry of Foreign Affairs of Korea" },
  { key: "eu", alt: "European Union" },
  { key: "g20", alt: "G20 Indonesia 2022" },
  { key: "govtech", alt: "GovTech Singapore" },
  { key: "linux", alt: "The Linux Foundation" },
] as const;

const patentIds = [
  ["USPTO US-20250055712-A1 · EPO EP-23195338.1 · KIPO 10-2023-0103842", "USPTO US-20240414014-A1 · KIPO 10-2023-0073929", "USPTO US-19/038309 · KIPO 10-2024-0012155"],
  ["USPTO US-18/779899 · KIPO 10-2024-0090806", "USPTO US-19/303959, US-63/764594 · KIPO 10-2025-0107438", "USPTO US-19/702994, US-63/865619 · KIPO 10-2026-0079294", "USPTO US-19/041098 · KIPO 10-2024-0014525"],
  ["USPTO US-19/059568 · KIPO 10-2025-0019132", "USPTO US-19/277871 · KIPO 10-2025-0098140", "USPTO US-63/884059"],
  ["USPTO US-11636450-B2 · WIPO/PCT WO/2019/182202 · KIPO 10-225081", "USPTO US-20240330915-A1 · KIPO 10-2023-0042651", "WIPO/PCT WO/2019/035573 · KIPO 10-2309819"],
  ["USPTO US-19/104055 · WIPO/PCT WO/2024/048838 · KIPO 10-2773087", "USPTO US-19/059751 · KIPO 10-2025-0017836"],
  ["USPTO US-18/709142 · WIPO/PCT WO/2023/085802", "USPTO US-20240185994-A1 · WIPO/PCT WO/2022/196851 · KIPO 10-2488139", "KIPO 10-2022-0100263"],
];

type Patent = { title: string; body: string };
type PatentGroup = { title: string; body: string; items: Patent[] };

function withIds(groups: PatentGroup[]) {
  return groups.map((g, gi) => ({ ...g, items: g.items.map((p, pi) => ({ ...p, ids: patentIds[gi][pi] })) }));
}

const docsEn = {
  intro: "/docs/Newnal_aios_Operating_System_for_AI_Era_Intro_EN.pdf",
  tech: "/docs/Newnal_Personal_Data_Node_Tech_EN.pdf",
  arch: "/docs/Newnal_Personal_Data_Management_Architecture_EN.pdf",
};
const docsKo = {
  intro: "/docs/Newnal_aios_Operating_System_for_AI_Era_Intro_KR.pdf",
  tech: "/docs/Newnal_Personal_Data_Node_Tech_KR.pdf",
  arch: "/docs/Newnal_Personal_Data_Management_Architecture_KR.pdf",
};

export const mapUrl = "https://naver.me/FEU5jw6R";
export const email = "partner@newnal.com";
// the Stanford conference, in machine-readable form (structured data)
export const conferenceEvent = {
  start: "2026-05-18T16:30:00-07:00",
  end: "2026-05-18T18:30:00-07:00",
  url: "https://events.stanford.edu/event/2026-exploring-the-path-to-native-ai",
  venue: "Simonyi Conference Center, CoDa",
  street: "389 Jane Stanford Way",
  city: "Stanford",
  region: "CA",
  postalCode: "94305",
  country: "US",
};
// portraits from conference.newnal.com/portraits
export const speakers = [
  { name: "Rajat Monga", role: "Founder, TensorFlow", photo: "/n/images/speakers/rajat.webp" },
  { name: "May Wang", role: "CTO (IoT), Palo Alto Networks", photo: "/n/images/speakers/may.webp" },
  { name: "Jia Li", role: "Co-founder, LiveX AI", photo: "/n/images/speakers/jia.webp" },
];
export const moderator = { name: "Michael Lepech", role: "Professor, Stanford", photo: "/n/images/speakers/michael.webp" };
export const founder = [{ name: "YT Kim", role: "Founder, Newnal", photo: "/n/images/speakers/yt.webp" }];

const en = {
  meta: {
    title: "Newnal — AI device foundry",
    description: "Newnal Inc. — The foundry building AI devices for every business, powered by its own operating system, aios.",
  },
  nav: { aios: "aios", ways: "Build", data: "Data", proof: "Proof", partners: "Partners", contact: "Contact", cta: "Partnership inquiries", menu: "Menu", language: "Language" },
  hero: {
    title: "Now any company can build AI devices and services on personal data, with each person's permission.",
    lede: "Newnal's AI operating system, {aios}, keeps personal data with the people it belongs to. Build new AI devices, run it on existing ones, or connect the services you already have.",
    cta: "Learn more",
    video: "Watch video",
    videoTitle: "Newnal aios keynote film",
  },
  ways: {
    title: "{aios} for AI Devices and AI Services",
    sub: "AI that uses more personal data — without storing customer data.",
    intro: "Three ways to build AI devices and services with {aios}.",
    devices: {
      title: "New AI Devices",
      lede: "Different AI devices for every industry — all built on one {aios}.",
      items: {
        seniors: "AI device for seniors",
        children: "AI device for children",
        fans: "Official Artist AI for Fans",
        sports: "AI device for sports fans",
        pets: "AI device for pet families",
        wellness: "AI device for wellness",
        gamers: "AI device for gamers",
        business: "Secure communications module",
      },
      more: "Applicable across many other industries as well.",
      note: "Newnal handles design, component sourcing, quality certification, and after-sales service; tooling and mass production are handled by manufacturing partners in Korea, China, and Vietnam.",
      note2: "Partners launch under their own brand without going through manufacturing.",
    },
    existing: {
      title: "Integration with Existing Devices",
      lede: "**Not just new devices.** Existing devices, including Android, can run {aios} too.",
      items: { tv: "Android TV", fridge: "Refrigerator", watch: "Smartwatch", car: "In-car display", glasses: "Smart glasses", xr: "XR" },
      note: "The existing OS stays as it is — {aios} runs on top as a personal data and agent layer.",
    },
    services: {
      title: "Integration with Existing Services",
      lede: "Bring {aios} into your company's apps and services. Leave your existing database as it is, and start new services from the customer's node.",
      items: {
        finance: { title: "Finance apps", body: "Personalize with transaction, spending, and lifestyle data — without a customer database." },
        "contact-center": { title: "AI contact center", body: "Agents and AI access only what is permitted, and no consultation data is stored." },
        healthcare: { title: "Hospital & healthcare apps", body: "Read checkup results and everyday data together in the patient's node." },
        insurance: { title: "Insurance", body: "Design products with the health and lifestyle data customers permit." },
        commerce: { title: "Retail & commerce apps", body: "Recommend from purchase history and permitted data — without building a member database." },
      },
      more: "The same approach applies to telecom, education, and public services.",
    },
  },
  os: {
    label: "Newnal AI Operating System",
    lead: "{aios} is an operating system that manages personal data and runs AI agents.",
    p1: "Personalized AI requires **bringing fragmented personal data together** and making it accessible with user permission.",
    p2: "While iOS and Android manage devices and apps, {aios} **manages personal data and AI agents**. Data is stored in **Personal Data Nodes**, protected by individual keys, and AI agents can access only what users authorize.",
    runs: "{aios} runs on new devices, existing devices, and services, with any AI model and any cloud.",
    componentsTitle: "{aios} Components",
    components: [
      { title: "Personal Data Node", body: "Gathers each person's scattered data into a node of their own. The data AI uses lives there." },
      { title: "AI Interface", body: "Using the data in the node, AI proposes first and the person simply approves." },
      { title: "Agent Place", body: "Companies don't have to build every function themselves. Verified agents extend the service with data the individual permits." },
      { title: "InfraBlockchain", body: "Ownership, permission, and access are verified on a public ledger. No cryptocurrency needed." },
    ],
    doc: "View Newnal aios Intro Document",
  },
  data: {
    title: "Data Security & Access — Personal Data Nodes",
    p1: "Collecting personal data on company servers brings responsibility for storage, breaches, and regulation. That is why AI devices and services that use personal data have not existed until now.",
    p2: "Companies can use customer-authorized data **without directly storing sensitive personal information**. Each Personal Data Node connects first-party data with authorized external data, while ownership and access records can be verified on a public ledger.",
    p3: "Personal Data Nodes are independent of any specific cloud or AI model. They can be freely migrated across clouds, allowing various AI models to **securely access data with user permission**.",
    statement: "Companies gain the value of personalization without taking on responsibility for the data.",
    doc: "View Newnal Personal Data Node Tech Document",
    // NEW: the architecture document is live on newnal.com but not linked from the page.
    arch: "Personal Data Management Architecture",
    serverLabel: "Company server",
    nodeLabel: "Personal Data Nodes",
  },
  proof: {
    title: "Proven at Scale, Patented Technology",
    coovNote: "(COVID-19 vaccine pass)",
    coovTitle: "The world's largest blockchain-based public service",
    coovBody: "Adopted by the Korean government as its blockchain-based vaccine verification service, running its own infrastructure-blockchain technology reliably at national scale.",
    stats: [
      { value: 43, suffix: "M+", unit: "", label: "users" },
      { value: 30, suffix: "M", unit: "/day", label: "verifications" },
      { value: 120, suffix: "+", unit: "countries", label: "supported" },
      { value: 260, suffix: "M+", unit: "", label: "DIDs issued" },
    ],
    partners: "Partners",
    patentsTitle: "Patents — 90+ patents registered & filed.",
    groups: withIds([
      { title: "Personal Data Ownership & Web Data Infrastructure", body: "Systems that give individuals verifiable ownership and control over their own web and personal data.", items: [
        { title: "Web Data Ownership & Access Management", body: "Blockchain system establishing verifiable ownership of web data and managing access, letting individuals track and control how AI collects and uses their data." },
        { title: "DID-Based Multi-Cloud Personal Data Service", body: "Blockchain and DID-based multi-cloud service that distributes and stores personal data in encrypted form across multiple clouds under each user's decentralized identity." },
        { title: "Personal Web Nodes for Verifiable Data Ownership", body: "System allowing individuals to store verifiable personal data and hold ownership through blockchain-based personal web nodes, enabling secure personal data trading." },
      ] },
      { title: "Personalized AI Model & AI Agent", body: "Personalized AI inference and agent technology that learns from and acts on an individual's own data.", items: [
        { title: "Personalized AI Action-Graph Inference Device", body: "AI inference device that builds a personalized action-graph model from an individual's data to predict and act on user-specific intent and behavior." },
        { title: "AI Agent Network (AI-ID, AI-Contract)", body: "Blockchain-based AI agent network built on AI-ID and AI-Contract, enabling verifiable, confidential computing between autonomous AI agents." },
        { title: "AI Agent Service Marketplace", body: "Blockchain-based marketplace where personal AI agents and service AI agents trade personal data and exchange personalized services through open markets." },
        { title: "Verifiable Personal Data Extraction (Multi-Modal AI)", body: "Device and method using multi-modal and language AI models to extract and structure verifiable personal data from a user's on-device inputs and outputs." },
      ] },
      { title: "Personal AI Operating System & Devices", body: "The operating-system layer that runs personalized AI agents securely and consistently across devices.", items: [
        { title: "On-Device Personal AI Agent", body: "Mobile device that runs a personalized AI agent locally on the user's personal data, keeping inference and personalization on-device for privacy and control." },
        { title: "Cross-Device AI-Dedicated OS Interface", body: "User interface enabling a personalized AI-dedicated operating system to run consistently across diverse types of user devices." },
        { title: "Blockchain-Based AI Computing OS", body: "Blockchain-based AI computing OS for secure, decentralized handling of personal data and delivery of personalized AI agent services on the device." },
      ] },
      { title: "Core Blockchain Technology (InfraBlockchain)", body: "Foundational consensus and trading technology for blockchain networks that operate without issuing virtual cryptocurrency.", items: [
        { title: "Proof-of-Transaction (PoT) Consensus Algorithm", body: "World's first Proof-of-Transaction (PoT) blockchain consensus algorithm, enabling a nationwide, scalable stablecoin-based blockchain network without issuing virtual cryptocurrency." },
        { title: "Aggregated PoT Multi-Chain Consensus", body: "Aggregated Proof-of-Transaction (PoT) multi-chain consensus algorithm enabling large numbers of multi-blockchain networks to operate in parallel without issuing virtual cryptocurrency." },
        { title: "Blockchain-Based Large-Scale High-Frequency Trading System", body: "Large-scale, high-frequency trading system and method built on blockchain for secure, verifiable on-chain/off-chain hybrid transactions." },
      ] },
      { title: "DID-based Secure Communication & Messaging", body: "End-to-end encrypted messaging and communication infrastructure anchored in blockchain DID technology.", items: [
        { title: "Blockchain DID-Based Secret Messenger", body: "Electronic device and method delivering a secret messenger with end-to-end encryption anchored in blockchain DID technology for verifiable, private communication." },
        { title: "Distributed Secure Communication Infrastructure", body: "Scalable blockchain-based decentralized federated security communication infrastructure node network using a DID-based phone number generation mechanism." },
      ] },
      { title: "DID & Verifiable Credentials", body: "Blockchain-based identity and credentialing technology, proven at national scale through COOV.", items: [
        { title: "Smart Card DID Authentication", body: "DID authentication method and smart card device enabling decentralized identity verification through a physical secure card." },
        { title: "Vaccine Certification & Management (COOV)", body: "Method and system for issuing and verifying vaccine inoculation certificates and managing post-inoculation records using blockchain-based verifiable credentials." },
        { title: "Blockchain-Based DID Identity Management", body: "Identity management systems and methods using blockchain-based identifiers (DID) on blockchain to give users self-sovereign control over their identity." },
      ] },
    ]),
  },
  // NEW: from conference.newnal.com
  conference: {
    label: "Held at Stanford",
    title: "Designing the Operating Systems for the World of Tomorrow",
    sub: "2026 Exploring the Path to Native AI",
    body: "A conference on how humans can cope with a future with AI, architecture for AI agents, data sovereignty, and secure AI/ML frameworks.",
    when: "May 18, 2026 · 4:30 – 6:30 PM",
    where: "Simonyi Conference Center, CoDa · 389 Jane Stanford Way, Stanford, CA 94305",
    sessions: [
      { time: "4:30 – 5:20 PM", title: "Asking Leaders the Path Forward", body: "Industry leaders from a diverse range of fields discuss the future of AI and society.", speakers, moderator },
      { time: "5:30 – 6:30 PM", title: "Case Example in Technology", body: "Showcasing the AI-native OS phone (Newnal) and the Stanford hackathon winners: designing and building agents on Newnal aios.", speakers: founder, moderator: null },
    ],
    speakerLabel: "Speakers",
    moderatorLabel: "Moderator",
    // Stanford's own pages for the event, more credible than our microsite
    links: [
      { href: "https://events.stanford.edu/event/2026-exploring-the-path-to-native-ai", label: "Conference" },
      { href: "https://sdgc.stanford.edu/ai-os-hackathon", label: "Hackathon" },
    ],
  },
  roles: {
    title: "The Roles of Partners and Newnal",
    lede: "Newnal does not enter the consumer market under its own brand. Customers always see the partner's brand.",
    partner: "Partner",
    newnal: "Newnal",
    approaches: [
      { name: "New AI Devices", partner: ["Brand, product name, design", "Pricing and product lineup", "Content and service operations"], newnal: ["{aios}", "Personal Data Node", "Device design (manufacturing by partners)"] },
      { name: "Integration with Existing Devices", partner: ["Device and existing operating system", "Service operations"], newnal: ["{aios} layer", "Personal Data Node"] },
      { name: "Integration with Existing Services", partner: ["App and service operations", "Customer relationships"], newnal: ["{aios} data layer (Personal Data Node + InfraBlockchain)", "Optional: AI Interface and Agent Place"] },
    ],
    p1: "With any approach, revenue and the customer relationship belong to the partner. Because data lives in the customer's Personal Data Node, partners carry no storage, breach, or compliance burden — and build services with all the data customers permit.",
    p2: "{aios} works alongside existing operating systems, AI models, and clouds — it doesn't replace them.",
  },
  contact: {
    title: "Tell us your business, and we'll show you how your service becomes a device or a service with {aios}.",
    label: "Partnership inquiries",
    email,
    // NEW: the new office, from the Naver Map link
    officeLabel: "Office",
    address: ["Newnal Building", "66 Seochodae-ro 42-gil, Seocho-gu, Seoul"],
    addressKo: "서울 서초구 서초대로42길 66 뉴날빌딩",
    map: "Open in Naver Map",
    mapUrl,
  },
  footer: {
    about: "**Newnal Inc.** — develops and supplies the AI operating system {aios} to partners' AI devices and AI services, keeping personal data in each person's Personal Data Node.",
    copyright: "© 2026 Newnal Inc.",
  },
  docs: docsEn,
};

export type LandingCopy = typeof en;

const ko: LandingCopy = {
  meta: {
    title: "Newnal — AI 디바이스 파운드리",
    description: "Newnal은 자체 AI 운영체제 aios로 모든 기업을 위한 AI 디바이스를 만드는 파운드리입니다.",
  },
  nav: { aios: "aios", ways: "만드는 방식", data: "데이터", proof: "검증", partners: "파트너", contact: "문의", cta: "파트너십 문의", menu: "메뉴", language: "언어" },
  hero: {
    title: "이제 어느 기업이든 고객 데이터를 활용한 AI 디바이스와 AI 서비스를 만들 수 있습니다.",
    lede: "Newnal의 자체 AI 운영체제인 {aios}는 개인 데이터 관리를 담당하고, 새 디바이스 개발, 기존 디바이스 탑재, 그리고 기존 서비스 연동까지 지원합니다.",
    cta: "더 알아보기",
    video: "Watch video",
    videoTitle: "Newnal aios 키노트 영상",
  },
  ways: {
    title: "{aios}로 만드는 AI 디바이스와 AI 서비스",
    sub: "고객 데이터를 보관하지 않고, 더 다양한 개인 데이터를 활용하는 AI.",
    intro: "{aios}로 AI 디바이스와 AI 서비스를 만드는 세 가지 방식입니다.",
    devices: {
      title: "새로운 AI 디바이스",
      lede: "산업마다 다른 AI 디바이스 — 모두 하나의 {aios} 위에서 만들어집니다.",
      items: {
        seniors: "시니어를 위한 AI 디바이스",
        children: "아이를 위한 AI 디바이스",
        fans: "팬을 위한 아티스트 공식 AI",
        sports: "스포츠 팬을 위한 AI 디바이스",
        pets: "반려 가정을 위한 AI 디바이스",
        wellness: "웰니스를 위한 AI 디바이스",
        gamers: "게이머를 위한 AI 디바이스",
        business: "보안통신 모듈",
      },
      more: "이외에도 다양한 산업군에 적용이 가능합니다.",
      note: "설계·부품 수급·품질 인증·사후 서비스는 Newnal이, 금형과 양산은 한국·중국·베트남의 제조 협력사가 담당합니다.",
      note2: "파트너는 제조 과정 없이 자기 브랜드로 출시합니다.",
    },
    existing: {
      title: "기존 디바이스와의 결합",
      lede: "**새 디바이스만이 아닙니다.** 안드로이드를 포함한 기존 기기에도 {aios}를 탑재할 수 있습니다.",
      items: { tv: "안드로이드 TV", fridge: "냉장고", watch: "스마트워치", car: "차량 디스플레이", glasses: "스마트글래스", xr: "XR" },
      note: "기존 OS는 그대로 두고, {aios}가 그 위에 개인 데이터·에이전트 계층으로 더해집니다.",
    },
    services: {
      title: "기존 서비스와의 결합",
      lede: "기업의 앱·서비스 안에 {aios}를 도입합니다. 기존 데이터베이스는 그대로 두고, 새 서비스부터 고객의 노드에서 시작합니다.",
      items: {
        finance: { title: "금융 앱", body: "고객 데이터베이스 없이 거래·소비·생활 데이터로 개인화합니다." },
        "contact-center": { title: "AI 콘택트센터", body: "상담사와 AI는 허락된 범위만 호출하고, 상담 데이터를 보관하지 않습니다." },
        healthcare: { title: "병원·헬스케어 앱", body: "검진 결과와 일상 데이터를 환자의 노드에서 함께 읽습니다." },
        insurance: { title: "보험", body: "고객이 허락한 건강·생활 데이터로 상품을 설계합니다." },
        commerce: { title: "유통·커머스 앱", body: "구매 이력과 허락된 데이터로 추천하고, 회원 데이터베이스는 구축하지 않습니다." },
      },
      more: "통신·교육·공공 서비스에도 같은 방식으로 적용합니다.",
    },
  },
  os: {
    label: "Newnal AI 운영체제",
    lead: "{aios}는 개인의 데이터를 관리하고 AI 에이전트를 실행하는 운영체제입니다.",
    p1: "개인화된 AI를 위해서는 **흩어진 개인 데이터를 하나로 연결**하고, 사용자의 허락 아래 활용할 수 있어야 합니다.",
    p2: "iOS와 안드로이드가 디바이스와 앱을 관리한다면, {aios}는 **개인 데이터와 AI 에이전트를 관리**합니다. 데이터는 개인의 키로 보호되는 **퍼스널 데이터 노드**에 보관되며, AI는 허락된 범위에서만 접근합니다.",
    runs: "{aios}는 새 디바이스·기존 디바이스·서비스 어디에나 탑재되고, 어떤 AI 모델·클라우드와도 결합합니다.",
    componentsTitle: "{aios} 구성 요소",
    components: [
      { title: "퍼스널 데이터 노드", body: "흩어진 개인 데이터를 한 사람당 하나의 노드에 모읍니다. AI가 쓰는 데이터는 노드에 있습니다." },
      { title: "AI 인터페이스", body: "노드의 데이터를 바탕으로 AI가 먼저 제안하고, 사람은 승인만 합니다." },
      { title: "에이전트 플레이스", body: "기업이 모든 기능을 직접 만들 필요가 없습니다. 검증된 에이전트들이 개인이 허락한 데이터로 서비스를 확장합니다." },
      { title: "인프라블록체인", body: "소유·허락·접근 기록은 기업 밖 공개 원장에서 검증됩니다. 가상화폐 없이 작동합니다." },
    ],
    doc: "Newnal aios 소개 문서 보기",
  },
  data: {
    title: "데이터 보안과 활용 — 퍼스널 데이터 노드",
    p1: "개인 데이터를 기업 서버로 모으면 보관·유출·규제의 책임이 생깁니다. 개인 데이터를 활용하는 AI 디바이스와 서비스가 지금까지 없었던 이유입니다.",
    p2: "기업은 **민감한 개인 데이터를 직접 보관하지 않고**, 고객이 허락한 데이터만 활용합니다. 개인별 노드에 보관된 데이터는 기업이 직접 수집한 데이터와 외부 데이터를 연결하며, 소유권과 접근 기록은 공개 원장에서 검증할 수 있습니다.",
    p3: "퍼스널 데이터 노드는 특정 클라우드나 AI 모델에 종속되지 않습니다. 자유롭게 이전할 수 있으며, 다양한 AI 모델이 **고객의 허락 아래 데이터를 안전하게 활용**합니다.",
    statement: "기업은 개인화의 가치를 얻고 데이터의 책임은 지지 않습니다.",
    doc: "Newnal 퍼스널 데이터 노드 기술 문서 보기",
    arch: "개인 데이터 관리 아키텍처",
    serverLabel: "기업 서버",
    nodeLabel: "퍼스널 데이터 노드",
  },
  proof: {
    title: "국가 규모의 검증과 특허 기술",
    coovNote: "(COVID-19 백신패스)",
    coovTitle: "세계 최대 규모의 블록체인 기반 서비스",
    coovBody: "대한민국 정부가 채택한 블록체인 기반 백신 증명 서비스로, 자체 개발한 인프라블록체인 기술이 국가 단위 대규모 운영에서도 안정적으로 작동함을 입증했습니다.",
    stats: [
      { value: 4300, suffix: "만+", unit: "", label: "사용자 수" },
      { value: 3000, suffix: "만+", unit: "/일", label: "트랜잭션 발생 수" },
      { value: 120, suffix: "+", unit: "개국", label: "사용 가능 국가" },
      { value: 2.6, suffix: "억+", unit: "", label: "DID 발급" },
    ],
    partners: "Partners",
    patentsTitle: "특허 — 등록·출원 특허 90건 이상 보유.",
    groups: withIds([
      { title: "개인 데이터 소유권 및 웹 데이터 인프라", body: "개인이 자신의 웹·개인 데이터에 대한 검증 가능한 소유권과 통제권을 갖게 하는 기술입니다.", items: [
        { title: "웹 데이터 소유권 및 접근 관리", body: "웹 데이터에 대한 검증 가능한 소유권 및 접근 권한을 관리하여, 개인이 AI의 데이터 수집·활용 과정을 추적·통제할 수 있게 하는 블록체인 기반 시스템 기술" },
        { title: "DID 기반 멀티 클라우드 개인데이터 서비스", body: "블록체인 및 DID 기반 멀티 클라우드 서비스를 제공하여, 개인의 탈중앙 신원(DID)으로 다수의 클라우드 환경에 개인데이터를 암호화된 형태로 분산 저장·관리하는 기술" },
        { title: "개인 웹 노드 기반 데이터 소유·거래", body: "블록체인 기반 개인 웹 노드를 통해 개인이 검증 가능한 개인 데이터를 저장·소유하고, 데이터 주권을 바탕으로 안전하게 거래할 수 있도록 하는 시스템 기술" },
      ] },
      { title: "개인화 AI 모델 및 AI 에이전트", body: "개인의 데이터를 학습하고 이를 기반으로 행동하는 개인화 AI 추론·에이전트 기술입니다.", items: [
        { title: "개인화 AI 액션 그래프 추론", body: "개인 데이터로부터 학습된 개인화 액션 그래프 모델을 생성하여 사용자별 의도와 행동을 예측하고, 개인의 컨텍스트에 맞는 작업을 실행하는 AI 추론 시스템 기술" },
        { title: "AI 에이전트 네트워크 (AI-ID, AI-Contract)", body: "블록체인 기반 AI-ID 및 AI-Contract 위에 구축되는 탈중앙화 AI 에이전트 네트워크로, 에이전트 간 검증 가능하고 기밀성 있는 컴퓨팅을 지원하는 기술" },
        { title: "AI 에이전트 서비스 마켓플레이스", body: "개인 AI 에이전트와 서비스 AI 에이전트가 오픈 마켓을 통해 개인데이터와 개인화 서비스를 거래하는 블록체인 기반 마켓플레이스 플랫폼 기술" },
        { title: "멀티모달 AI 기반 개인데이터 추출", body: "멀티모달 LLM AI 모델을 이용하여 사용자의 기기 내 입출력 데이터로부터 검증 가능한 개인 데이터를 추출·구조화하는 시스템 기술" },
      ] },
      { title: "개인 AI 운영체제 및 디바이스", body: "개인화된 AI 에이전트를 다양한 디바이스에서 안전하고 일관되게 구동하는 운영체제 계층 기술입니다.", items: [
        { title: "온디바이스 개인 AI 에이전트", body: "사용자의 개인 데이터를 기반으로 개인화된 AI 에이전트를 단말에서 직접 구동해, 추론과 개인화를 온디바이스로 처리함으로써 프라이버시와 데이터 통제권을 보장하는 기술" },
        { title: "AI 전용 OS 크로스 디바이스 인터페이스", body: "개인화된 AI 전용 운영체제를 다양한 종류의 사용자 디바이스에서 일관되게 구동할 수 있도록 하는 사용자 인터페이스 기술" },
        { title: "블록체인 기반 AI 컴퓨팅 OS", body: "개인 데이터를 안전하고 탈중앙적으로 처리하고 개인화된 AI 에이전트 서비스를 단말에서 제공하는 블록체인 기반 AI 컴퓨팅 운영체제 기술" },
      ] },
      { title: "블록체인 코어 기술 (InfraBlockchain)", body: "가상화폐 발행 없이 국가 단위로 확장 가능한 블록체인 네트워크를 구축하는 핵심 합의·거래 기술입니다.", items: [
        { title: "PoT(Proof-of-Transaction) 합의 알고리즘", body: "세계 최초로 개발된 가상화폐를 발행하지 않고 국가단위의 확장 가능한 스테이블코인 기반 블록체인 네트워크를 구축 가능하게 하는 PoT 블록체인 합의 알고리즘 기술" },
        { title: "Aggregated PoT 멀티체인 합의 알고리즘", body: "가상화폐 발행 없이 다수의 대규모 멀티 블록체인 네트워크를 운영할 수 있는 Aggregated PoT 멀티체인 합의 알고리즘 기술. 병렬 운영되는 다수의 블록체인 네트워크로 구성된 초거대 연합형 네트워크 구축 기술" },
        { title: "블록체인 기반 대규모 고빈도 거래 시스템", body: "대규모 고빈도 거래소 구현을 위한 블록체인 기반 안전하고 검증 가능한 온체인/오프체인 하이브리드 토큰 거래 시스템 구축 기술" },
      ] },
      { title: "블록체인 기반 보안 통신 및 메시징", body: "블록체인 DID 기술에 기반한 종단간 암호화 통신·메시징 인프라 기술입니다.", items: [
        { title: "블록체인 DID 기반 시크릿 메신저", body: "블록체인 DID 기술에 기반한 종단간 암호화(E2EE)로 단말간 완전한 보안 통신을 제공하는 암호화 메시징 플랫폼 구축 기술" },
        { title: "분산형 보안 통신 인프라", body: "DID 기반 전화번호 생성 메커니즘을 이용한 확장성 있는 블록체인 기반 분산형 보안 통신 인프라 노드 네트워크 구축 기술" },
      ] },
      { title: "블록체인기반 신원(DID) 및 검증 가능한 자격증명", body: "국가 규모로 검증된 블록체인기반 신원 및 자격증명 기술로, COOV의 기반이 되었습니다.", items: [
        { title: "스마트카드 기반 DID 인증", body: "물리적 보안 IC 칩을 통해 탈중앙 신원을 생성하고 인증을 수행하는 블록체인 기반 DID 인증 시스템 및 스마트카드 장치 기술" },
        { title: "백신 접종 증명 및 관리 (COOV)", body: "블록체인 기반 검증 가능한 자격증명을 활용해 백신 접종 증명서를 발급·검증하고 접종 후 이력을 관리하는 시스템 기술" },
        { title: "블록체인 DID 기반 신원 관리", body: "블록체인 기반 탈중앙 식별자(DID)를 이용해 사용자가 자신의 신원을 자기주권적으로 통제할 수 있게 하는 신원 관리 시스템 및 방법" },
      ] },
    ]),
  },
  conference: {
    label: "스탠퍼드에서 개최",
    title: "Designing the Operating Systems for the World of Tomorrow",
    sub: "2026 Exploring the Path to Native AI",
    body: "AI와 함께할 미래에 사람이 어떻게 대응할지, AI 에이전트를 위한 아키텍처, 데이터 주권, 안전한 AI/ML 프레임워크를 논의한 컨퍼런스입니다.",
    when: "2026년 5월 18일 · 오후 4:30 – 6:30",
    where: "Simonyi Conference Center, CoDa · 389 Jane Stanford Way, Stanford, CA 94305",
    sessions: [
      { time: "오후 4:30 – 5:20", title: "Asking Leaders the Path Forward", body: "다양한 분야의 업계 리더들이 AI와 사회의 미래를 논의합니다.", speakers, moderator },
      { time: "오후 5:30 – 6:30", title: "Case Example in Technology", body: "AI 네이티브 OS 폰(Newnal) 시연과 스탠퍼드 해커톤 수상팀 발표: Newnal aios 위에서 에이전트 설계·구축하기.", speakers: founder, moderator: null },
    ],
    speakerLabel: "연사",
    moderatorLabel: "모더레이터",
    // Stanford's own pages for the event, more credible than our microsite
    links: [
      { href: "https://events.stanford.edu/event/2026-exploring-the-path-to-native-ai", label: "컨퍼런스" },
      { href: "https://sdgc.stanford.edu/ai-os-hackathon", label: "해커톤" },
    ],
  },
  roles: {
    title: "파트너와 Newnal의 역할",
    lede: "Newnal은 자체 브랜드로 소비자 시장에 진출하지 않습니다. 고객이 만나는 이름은 언제나 파트너의 브랜드입니다.",
    partner: "파트너",
    newnal: "Newnal",
    approaches: [
      { name: "새로운 AI 디바이스", partner: ["브랜드·제품명·디자인", "가격과 상품 구성", "콘텐츠와 서비스 운영"], newnal: ["{aios}", "퍼스널 데이터 노드", "디바이스 설계 (제조는 협력사)"] },
      { name: "기존 디바이스와의 결합", partner: ["디바이스와 기존 운영체제", "서비스 운영"], newnal: ["{aios} 계층", "퍼스널 데이터 노드"] },
      { name: "기존 서비스와의 결합", partner: ["앱·서비스 운영", "고객 관계"], newnal: ["{aios} 데이터 계층 (퍼스널 데이터 노드 + 인프라블록체인)", "선택 시 AI 인터페이스와 에이전트 플레이스"] },
    ],
    p1: "어느 방식이든 수익과 고객 관계는 파트너의 것입니다. 데이터는 고객의 퍼스널 데이터 노드에 있으므로, 파트너는 보관·유출·규제 부담 없이 고객이 허락한 데이터로 서비스를 만듭니다.",
    p2: "{aios}는 기존 운영체제·AI 모델·클라우드를 대체하지 않고 함께 사용합니다.",
  },
  contact: {
    title: "사업 분야를 알려 주시면, 귀사의 서비스가 {aios}로 어떤 디바이스 또는 서비스가 되는지 보여 드립니다.",
    label: "파트너십 문의",
    email,
    officeLabel: "오피스",
    address: ["뉴날빌딩", "서울 서초구 서초대로42길 66"],
    addressKo: "서울 서초구 서초대로42길 66 뉴날빌딩",
    map: "네이버 지도에서 보기",
    mapUrl,
  },
  footer: {
    about: "**Newnal Inc.** — 개인 데이터를 개인의 퍼스널 데이터 노드에 두는 AI 운영체제 {aios}를 개발해 파트너의 AI 디바이스와 AI 서비스에 공급하는 회사입니다.",
    copyright: "© 2026 Newnal Inc.",
  },
  docs: docsKo,
};

const zh: LandingCopy = {
  meta: {
    title: "Newnal — AI 设备 Foundry",
    description: "Newnal 是一家 AI 设备 Foundry，以自主研发的 AI 操作系统 aios 为基础，为企业制造专用 AI 设备。",
  },
  nav: { aios: "aios", ways: "三种方式", data: "数据", proof: "验证", partners: "合作伙伴", contact: "联系", cta: "合作咨询", menu: "菜单", language: "语言" },
  hero: {
    title: "如今，任何企业都可以基于用户数据，开发 AI 设备并提供 AI 服务。",
    lede: "Newnal 自主研发的 AI 操作系统 {aios} 负责管理个人数据，支持开发新设备、适配现有设备，并可与现有服务进行集成。",
    cta: "了解更多",
    video: "Watch video",
    videoTitle: "Newnal aios 发布会影片",
  },
  ways: {
    title: "{aios} 支持的 AI 设备与 AI 服务",
    sub: "无需保管客户数据，也能让 AI 运用更多个人数据。",
    intro: "通过 {aios} 支持 AI 设备与 AI 服务的三种方式。",
    devices: {
      title: "全新 AI 设备",
      lede: "不同行业，不同的 AI 设备，均基于同一套操作系统 {aios} 运行。",
      items: {
        seniors: "面向老年人的 AI 设备",
        children: "面向儿童的 AI 设备",
        fans: "面向粉丝的艺人官方 AI",
        sports: "面向体育迷的 AI 设备",
        pets: "面向养宠家庭的 AI 设备",
        wellness: "面向健康生活的 AI 设备",
        gamers: "面向游戏玩家的 AI 设备",
        business: "安全通信模块",
      },
      more: "还可以广泛应用于更多行业。",
      note: "设计、零部件采购、质量认证及售后服务由 Newnal 负责，模具与量产由韩国、中国、越南的制造合作伙伴负责。",
      note2: "合作伙伴无需参与制造过程，即可以自有品牌推出产品。",
    },
    existing: {
      title: "与现有设备结合",
      lede: "**不仅适用于新设备。** 包括 Android 在内的现有设备也可搭载 {aios}。",
      items: { tv: "Android TV", fridge: "冰箱", watch: "智能手表", car: "车载显示屏", glasses: "智能眼镜", xr: "XR" },
      note: "原有操作系统保持不变，{aios} 作为个人数据与智能体层叠加其上。",
    },
    services: {
      title: "与现有服务结合",
      lede: "在企业的 App 与服务中引入 {aios}。现有数据库保持不变，新服务从客户的节点开始。",
      items: {
        finance: { title: "金融 App", body: "无需客户数据库，基于交易、消费与生活数据实现个性化。" },
        "contact-center": { title: "AI 客服中心", body: "客服人员与 AI 只调用获授权的范围，不保管咨询数据。" },
        healthcare: { title: "医院 · 医疗健康 App", body: "在患者的节点中同时读取体检结果与日常数据。" },
        insurance: { title: "保险", body: "基于客户授权的健康与生活数据设计保险产品。" },
        commerce: { title: "零售 · 电商 App", body: "基于购买记录与获授权的数据进行推荐，无需构建会员数据库。" },
      },
      more: "同样的方式也适用于通信、教育与公共服务。",
    },
  },
  os: {
    label: "Newnal AI 操作系统",
    lead: "{aios} 是一款管理个人数据、运行 AI 智能体的操作系统。",
    p1: "个性化 AI 需要**将分散的个人数据汇集在一起**，并在用户授权下加以运用。",
    p2: "iOS 和 Android 管理设备与 App，而 {aios} **管理个人数据与 AI 智能体**。数据保存在由个人密钥保护的**个人数据节点**中，AI 智能体只能访问用户授权的内容。",
    runs: "{aios} 可搭载于新设备、现有设备与服务，并可与任何 AI 模型、云平台结合。",
    componentsTitle: "{aios} 组成部分",
    components: [
      { title: "Personal Data Node", body: "将分散的个人数据汇集到每人各自的节点中，AI 所用的数据就在节点里。" },
      { title: "AI Interface", body: "基于节点中的数据，AI 主动提出建议，用户只需确认。" },
      { title: "Agent Place", body: "企业无需自行开发所有功能。经过验证的智能体可基于用户授权的数据扩展服务。" },
      { title: "InfraBlockchain", body: "所有权、授权与访问记录均在企业之外的公共账本上验证，无需加密货币。" },
    ],
    doc: "查看 Newnal aios 介绍文档",
  },
  data: {
    title: "数据安全与访问 — 个人数据节点",
    p1: "将个人数据集中存储在企业服务器上，企业就要承担数据保管、泄露及合规方面的责任。这也是运用个人数据的 AI 设备与服务至今未能出现的原因。",
    p2: "企业**无需直接保管敏感的个人数据**，只使用客户授权的数据。每个个人数据节点将企业自有数据与经授权的外部数据相连接，所有权与访问记录均可在公共账本上验证。",
    p3: "个人数据节点不依赖任何特定的云平台或 AI 模型，可在不同云平台之间自由迁移，让多种 AI 模型**在用户授权下安全地使用数据**。",
    statement: "企业可以获得个性化服务带来的价值，而无需承担数据带来的责任。",
    doc: "查看 Newnal 个人数据节点技术文档",
    arch: "个人数据管理架构",
    serverLabel: "企业服务器",
    nodeLabel: "个人数据节点",
  },
  proof: {
    title: "国家级规模的应用验证与专利技术",
    coovNote: "（新冠疫苗通行证）",
    coovTitle: "全球规模最大的区块链公共服务",
    coovBody: "作为韩国政府采用的区块链疫苗接种凭证服务，COOV 证明了自主研发的 InfraBlockchain 技术能够在全国范围的大规模应用中稳定运行。",
    stats: [
      { value: 4300, suffix: "万+", unit: "", label: "用户数" },
      { value: 3000, suffix: "万+", unit: "/日", label: "交易发生次数" },
      { value: 120, suffix: "+", unit: "个国家", label: "支持使用的国家" },
      { value: 2.6, suffix: "亿+", unit: "", label: "已签发的 DID" },
    ],
    partners: "合作伙伴",
    patentsTitle: "专利 — 累计授权及申请专利 90 余项",
    groups: withIds([
      { title: "个人数据所有权与 Web 数据基础设施", body: "让用户对自己的 Web 数据及个人数据拥有可验证的所有权与控制权。", items: [
        { title: "Web 数据所有权与访问管理", body: "通过区块链确立可验证的 Web 数据所有权并管理访问权限，让用户能够追踪并控制 AI 收集和使用其数据的过程。" },
        { title: "基于 DID 的多云个人数据服务", body: "基于区块链和去中心化标识符（DID）构建多云服务，以用户自身的数字身份为基础，将个人数据加密，并在多个云环境中进行分布式存储与管理。" },
        { title: "基于个人 Web 节点的数据所有权与交易", body: "通过基于区块链的个人 Web 节点，让用户存储并拥有可验证的个人数据，在掌握数据主权的前提下进行安全交易。" },
      ] },
      { title: "个性化 AI 模型与 AI 智能体", body: "基于个人数据进行学习，并据此执行任务的个性化 AI 推理与智能体技术。", items: [
        { title: "个性化 AI 动作图谱（Action Graph）推理", body: "基于个人数据学习并构建个性化动作图谱模型，预测不同用户的意图与行为，并根据个人情境执行相应任务。" },
        { title: "AI 智能体网络（AI-ID、AI-Contract）", body: "基于区块链上的 AI-ID 与 AI-Contract 构建去中心化 AI 智能体网络，支持智能体之间开展可验证的机密计算。" },
        { title: "AI 智能体服务市场", body: "基于区块链构建开放的服务交易平台，支持个人 AI 智能体与服务型 AI 智能体交易个人数据及个性化服务。" },
        { title: "基于多模态 AI 的个人数据提取", body: "利用多模态大语言模型，从用户设备的输入与输出数据中提取可验证的个人数据，并进行结构化处理。" },
      ] },
      { title: "个人 AI 操作系统与设备", body: "用于在不同设备上安全、一致地运行个性化 AI 智能体的操作系统层技术。", items: [
        { title: "端侧个人 AI 智能体", body: "基于用户的个人数据，在设备本地直接运行个性化 AI 智能体，并在端侧完成推理和个性化处理，保障隐私与数据控制权。" },
        { title: "AI 专用操作系统跨设备交互界面", body: "支持个性化 AI 专用操作系统在不同类型的用户设备上保持一致运行体验的用户界面技术。" },
        { title: "基于区块链的 AI 计算操作系统", body: "通过区块链实现个人数据的安全、去中心化处理，并在设备端提供个性化 AI 智能体服务。" },
      ] },
      { title: "区块链核心技术（InfraBlockchain）", body: "通过核心共识与交易技术，支持在不发行虚拟货币的情况下，构建可扩展至全国规模的区块链网络。", items: [
        { title: "PoT（Proof-of-Transaction）共识算法", body: "全球首创的 PoT 区块链共识算法，可在不发行虚拟货币的情况下，构建基于稳定币、可扩展至全国规模的区块链网络。" },
        { title: "Aggregated PoT 多链共识算法", body: "无需发行虚拟货币，即可支持多个大规模区块链网络并行运行，并将其组成超大规模的联合网络。" },
        { title: "基于区块链的大规模高频交易系统", body: "为大规模高频交易所提供基于区块链的安全、可验证的链上与链下混合代币交易系统。" },
      ] },
      { title: "基于区块链的安全通信与消息服务", body: "基于区块链 DID 技术，构建采用端到端加密的通信与消息传递基础设施。", items: [
        { title: "基于区块链 DID 的加密即时通信平台", body: "通过基于区块链 DID 的端到端加密（E2EE），构建可实现设备间全程安全通信的加密消息平台。" },
        { title: "分布式安全通信基础设施", body: "采用基于 DID 的电话号码生成机制，构建基于区块链的分布式安全通信节点网络，并支持网络扩展。" },
      ] },
      { title: "基于区块链的身份标识（DID）与可验证凭证", body: "作为 COOV 的基础，这套基于区块链的身份与凭证技术已在全国范围的大规模应用中得到验证。", items: [
        { title: "基于智能卡的 DID 认证", body: "基于区块链的 DID 认证系统及智能卡设备技术，通过实体安全 IC 芯片生成去中心化身份并完成认证。" },
        { title: "疫苗接种凭证与管理（COOV）", body: "利用基于区块链的可验证凭证，签发和验证疫苗接种证明，并管理接种后的相关记录。" },
        { title: "基于区块链 DID 的身份管理", body: "利用基于区块链的去中心化标识符（DID），让用户自主掌控自己的数字身份。" },
      ] },
    ]),
  },
  conference: {
    label: "已于斯坦福大学举办",
    title: "Designing the Operating Systems for the World of Tomorrow",
    sub: "2026 Exploring the Path to Native AI",
    body: "探讨人类如何应对 AI 时代的未来、AI 智能体架构、数据主权以及安全的 AI/ML 框架。",
    when: "2026 年 5 月 18 日 · 下午 4:30 – 6:30",
    where: "Simonyi Conference Center, CoDa · 389 Jane Stanford Way, Stanford, CA 94305",
    sessions: [
      { time: "下午 4:30 – 5:20", title: "Asking Leaders the Path Forward", body: "来自不同领域的业界领袖探讨 AI 与社会的未来。", speakers, moderator },
      { time: "下午 5:30 – 6:30", title: "Case Example in Technology", body: "展示 AI 原生操作系统手机（Newnal）及斯坦福黑客松获奖团队：在 Newnal aios 上设计与构建智能体。", speakers: founder, moderator: null },
    ],
    speakerLabel: "演讲嘉宾",
    moderatorLabel: "主持人",
    // Stanford's own pages for the event, more credible than our microsite
    links: [
      { href: "https://events.stanford.edu/event/2026-exploring-the-path-to-native-ai", label: "会议" },
      { href: "https://sdgc.stanford.edu/ai-os-hackathon", label: "黑客松" },
    ],
  },
  roles: {
    title: "合作伙伴与 Newnal 的分工",
    lede: "Newnal 不以自有品牌进入消费市场，客户看到的始终是合作伙伴的品牌。",
    partner: "合作伙伴",
    newnal: "Newnal",
    approaches: [
      { name: "全新 AI 设备", partner: ["品牌 · 产品名称 · 设计", "定价与产品组合", "内容与服务运营"], newnal: ["{aios}", "个人数据节点", "设备设计（制造由合作厂商负责）"] },
      { name: "与现有设备结合", partner: ["设备与原有操作系统", "服务运营"], newnal: ["{aios} 层", "个人数据节点"] },
      { name: "与现有服务结合", partner: ["App 与服务运营", "客户关系"], newnal: ["{aios} 数据层（个人数据节点 + InfraBlockchain）", "可选：AI Interface 与 Agent Place"] },
    ],
    p1: "无论采用哪种方式，收入与客户关系都归合作伙伴所有。数据保存在客户的个人数据节点中，合作伙伴无需承担存储、泄露与合规负担，即可运用客户授权的数据打造服务。",
    p2: "{aios} 不取代现有的操作系统、AI 模型与云平台，而是与之协同使用。",
  },
  contact: {
    title: "请告诉我们您的业务领域，看看 {aios} 能为您打造怎样的设备或服务。",
    label: "合作咨询",
    email,
    officeLabel: "办公室",
    address: ["Newnal Building", "首尔特别市瑞草区瑞草大路42街66"],
    addressKo: "서울 서초구 서초대로42길 66 뉴날빌딩",
    map: "在 Naver 地图中查看",
    mapUrl,
  },
  footer: {
    about: "**Newnal Inc.** — 开发将个人数据保存在本人个人数据节点中的 AI 操作系统 {aios}，并将其提供给合作伙伴的 AI 设备与 AI 服务。",
    copyright: "© 2026 Newnal Inc.",
  },
  docs: docsEn,
};

export const landing: Record<Locale, LandingCopy> = { en, ko, zh };
