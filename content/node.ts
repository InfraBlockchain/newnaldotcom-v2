// Copy for the Personal Data Node page (/personal-data-node/) in English,
// Korean and Chinese. All of it is NEW and awaits team review (docs/content.md).
// Source for every technical claim: the Personal Data Node Tech paper in
// public/docs (sections 2 to 4, 6, 7 and 9). Change the paper first.
import { localePath, type Locale } from "./landing";

export const NODE_SLUG = "personal-data-node/";
export const nodePath: Record<Locale, string> = {
  en: `${localePath.en}${NODE_SLUG}`,
  ko: `${localePath.ko}${NODE_SLUG}`,
  zh: `${localePath.zh}${NODE_SLUG}`,
};

const en = {
  meta: {
    title: "Personal Data Node: how it works — Newnal",
    description: "One node per customer, registered under the customer's DID. See how a company's service connects by permission, what an attacker can reach, and how to start with one service.",
  },
  hero: {
    title: "One node per customer. Your service connects by permission.",
    lede: "A Personal Data Node is a program that holds one person's data. It runs in the cloud and is registered under that person's DID, not under a company account. Your service receives only what the customer permits.",
    cta: "See the full picture",
  },
  map: {
    title: "How the parts connect",
    parts: {
      device: { title: "Customer's device", items: ["Holds the DID and recovery key", "Approves what each service can use"] },
      node: { title: "Personal Data Node", items: ["One per customer, encrypted with its own key", "Checks every request", "Records every access"] },
      agent: { title: "Service Agent Node", items: ["Holds only permitted data", "Runs your service logic and AI", "Run by Newnal, or by you"] },
      company: { title: "Your existing systems", items: ["Get results through an API", "Members, payments and support stay as they are"] },
    },
    links: ["Approval", "Permitted data", "Results"],
    ledger: { title: "InfraBlockchain, the public ledger", body: "DID registration, Data Sphere definitions, check values for permission and access logs, and settlement. No original data." },
  },
  steps: {
    title: "One request, five steps",
    items: [
      { title: "Register", body: "You define the scope of data your service needs, called a Data Sphere, and register that definition on the public ledger." },
      { title: "Permit", body: "Your service asks to join. The customer approves with their DID. For a child, a guardian approves." },
      { title: "Synchronize", body: "The node checks the Service Agent Node's access credential, and proof that it runs the published code in a confidential computing environment. If either fails, nothing is sent." },
      { title: "Serve", body: "Your service and AI run on that data. Your app gets the result through an API." },
      { title: "Record", body: "Each access is logged and the customer is told. A check value for the log goes on the ledger regularly, so later changes would show." },
    ],
    withdraw: "Permission is given per Data Sphere. If the customer withdraws it, syncing stops and their records are removed from the Service Agent Node's data view.",
  },
  keys: {
    title: "One DID, three types of key",
    body: "The DID is the node's name tag. The public ledger lists which keys belong to it and where to reach the node. Each key has one job.",
    where: "Where it is", job: "What it does",
    rows: [
      { name: "Recovery key", place: "The customer's device. A spare can be left with a trusted custody service.", job: "Replaces the other two keys. It lets the customer change operator and move the node." },
      { name: "Signing key", place: "Secure hardware on the server (HSM)", job: "Signs for the customer, so the node keeps working when the device is off." },
      { name: "Data key", place: "Secure hardware on the server (HSM)", job: "Encrypts this node's data. It is released only to a verified node, and administrators cannot extract it." },
    ],
  },
  attacks: {
    title: "What an attacker can reach",
    body: "No system stops every break-in. The node limits what a break-in is worth.",
    cols: ["", "Company server", "Personal Data Node and Service Agent Node"],
    rows: [
      ["An employee misuses access", "A valid account can read every customer.", "No operator account can read customer data."],
      ["A staff login is stolen", "The login opens the database.", "The login cannot read the data. Data outside the permitted scope is not in the Service Agent Node."],
      ["The server is broken into", "Millions of records can be copied at once, with names and contact details.", "Data is encrypted node by node, and each data key is released only to a verified node. The system identifies people by DID."],
      ["A cloud administrator looks inside", "They can read memory and disks.", "Software access does not show the contents. A copied disk cannot be read."],
    ],
    remainTitle: "What remains",
    remains: [
      "An attack on one customer's device can expose that customer's recovery key.",
      "Physical attacks on running memory remain possible. Newnal applies chip makers' updates and limits what each environment handles.",
      "Names or contact details in a Data Sphere are protected, but they still identify people. That includes ones customers type themselves.",
      "If you host your own Service Agent Node, keeping it running and available is your responsibility.",
      "Payment details held by payment providers and sales channels are outside the node.",
    ],
    source: "Source: Personal Data Node paper, sections 4 and 6.",
  },
  adopt: {
    title: "Start with one service",
    items: [
      { title: "Define the data", body: "List what the new service needs and divide it by purpose. Newnal designs this with you." },
      { title: "Set up the Service Agent Node", body: "Use Newnal's managed service, or build it in your own cloud with the open framework." },
      { title: "Connect your systems", body: "Link existing members to their nodes with a verifiable credential. Your systems then call the Service Agent Node's APIs." },
    ],
    sameTitle: "Stays the same",
    same: ["Member system", "Payments", "Customer support"],
    choice: "You decide, service by service, when to move existing data and whether to delete the old copy.",
  },
  faq: {
    title: "Questions from security and legal teams",
    items: [
      { q: "How is a node different from a database?", a: "A database controls access by company account. A node controls it by the customer's DID and permission, and does not send data outside the permitted scope." },
      { q: "How do we count customers without a member database?", a: "Customers, active use and subscriptions are counted by DID in your Service Agent Node." },
      { q: "Do millions of customers need millions of servers?", a: "No. Nodes are programs kept logically separate inside a confidential computing environment. Billing is by active Data Sphere." },
      { q: "What if a customer loses their device?", a: "The node keeps running. The customer registers a new device with a backup recovery key, or through a custody service they enrolled in earlier, after an identity check. For minors, a guardian takes part." },
      { q: "Who is responsible if something goes wrong?", a: "Newnal is responsible for running the nodes, the public ledger and any managed Service Agent Node. If you host your own Service Agent Node, you are responsible for its operation and availability." },
      { q: "Does this change our legal duties?", a: "Your role as controller or processor depends on the service and the country, so your legal team should confirm it. Newnal provides the technical material." },
    ],
  },
  end: { title: "Tell us one service. We'll show you what it asks, what it receives and what stays with the customer.", home: "Back to the main page" },
};

export type NodeCopy = typeof en;

const ko: NodeCopy = {
  meta: {
    title: "퍼스널 데이터 노드 작동 방식 — Newnal",
    description: "고객 한 사람에 노드 하나, 고객의 DID로 등록됩니다. 기업의 서비스가 허락을 받아 연결되는 방식, 공격자가 닿을 수 있는 범위, 서비스 하나로 시작하는 방법을 설명합니다.",
  },
  hero: {
    title: "고객 한 사람에 노드 하나. 서비스는 허락을 받아 연결됩니다.",
    lede: "퍼스널 데이터 노드는 한 사람의 데이터를 담는 프로그램입니다. 클라우드에서 실행되고, 회사 계정이 아니라 그 사람의 DID로 등록됩니다. 기업의 서비스는 고객이 허락한 것만 받습니다.",
    cta: "전체 구조 보기",
  },
  map: {
    title: "전체 구조",
    parts: {
      device: { title: "고객의 디바이스", items: ["DID와 복구키를 보관합니다", "서비스가 쓸 수 있는 범위를 허락합니다"] },
      node: { title: "퍼스널 데이터 노드", items: ["고객마다 하나, 각자의 키로 암호화합니다", "모든 요청을 확인합니다", "모든 접근을 기록합니다"] },
      agent: { title: "서비스 에이전트 노드", items: ["허락받은 데이터만 있습니다", "서비스 기능과 AI가 실행됩니다", "Newnal 또는 기업이 운영합니다"] },
      company: { title: "기업의 기존 시스템", items: ["API로 결과를 받습니다", "회원·결제·고객 지원은 그대로입니다"] },
    },
    links: ["허락", "허락한 데이터", "결과"],
    ledger: { title: "공개 원장, 인프라블록체인", body: "DID 등록, 데이터 스피어 정의, 허락·접근 기록의 검증값, 정산을 기록합니다. 원본 데이터는 없습니다." },
  },
  steps: {
    title: "요청 하나, 다섯 단계",
    items: [
      { title: "등록", body: "서비스에 필요한 데이터 범위를 데이터 스피어로 정의하고 공개 원장에 등록합니다." },
      { title: "허락", body: "서비스가 참여를 요청하고, 고객이 자신의 DID로 승인합니다. 아동은 보호자가 승인합니다." },
      { title: "동기화", body: "노드가 서비스 에이전트 노드의 접근 자격증명과, 공개된 코드가 기밀 컴퓨팅 환경에서 실행 중이라는 증명을 확인합니다. 하나라도 실패하면 보내지 않습니다." },
      { title: "서비스", body: "그 데이터로 서비스와 AI가 실행됩니다. 앱은 API로 결과를 받습니다." },
      { title: "기록", body: "접근은 모두 기록되고 고객에게 통보됩니다. 기록의 검증값이 주기적으로 원장에 올라가므로, 나중에 고치면 드러납니다." },
    ],
    withdraw: "허락은 데이터 스피어마다 따로 이루어집니다. 고객이 철회하면 동기화가 중단되고, 서비스 에이전트 노드의 데이터 뷰에서 그 고객의 기록이 제거됩니다.",
  },
  keys: {
    title: "DID 하나, 세 종류의 키",
    body: "DID는 노드의 이름표입니다. 어떤 키가 이 DID에 속하는지, 노드에 어떻게 연결하는지가 공개 원장에 등록됩니다. 키마다 맡은 일이 다릅니다.",
    where: "위치", job: "역할",
    rows: [
      { name: "복구키", place: "고객의 디바이스. 여분은 신뢰할 수 있는 보관 서비스에 맡길 수 있습니다.", job: "나머지 두 키를 교체합니다. 고객이 운영자를 바꾸고 노드를 옮길 수 있습니다." },
      { name: "서명키", place: "서버의 보안 하드웨어(HSM)", job: "고객 대신 서명합니다. 디바이스가 꺼져 있어도 노드가 작동합니다." },
      { name: "데이터 키", place: "서버의 보안 하드웨어(HSM)", job: "이 노드의 데이터를 암호화합니다. 검증된 노드에만 제공되며, 관리자도 꺼낼 수 없습니다." },
    ],
  },
  attacks: {
    title: "공격자가 닿을 수 있는 범위",
    body: "모든 침입을 막는 시스템은 없습니다. 노드는 침입으로 얻을 수 있는 것을 줄입니다.",
    cols: ["", "회사 서버", "퍼스널 데이터 노드와 서비스 에이전트 노드"],
    rows: [
      ["직원이 권한을 악용할 때", "정당한 계정으로 전체 고객을 조회할 수 있습니다.", "고객 데이터를 열람할 수 있는 운영자 계정이 없습니다."],
      ["직원 계정이 탈취될 때", "탈취한 계정으로 데이터베이스에 접근합니다.", "그 계정에는 열람 권한이 없습니다. 허락 범위 밖의 데이터는 서비스 에이전트 노드에 없습니다."],
      ["서버가 침입당할 때", "수백만 건의 기록이 실명·연락처와 함께 한 번에 복사될 수 있습니다.", "데이터는 노드마다 암호화되고, 데이터 키는 검증된 노드에만 제공됩니다. 시스템은 사람을 DID로 구분합니다."],
      ["클라우드 관리자가 들여다볼 때", "메모리와 디스크를 읽을 수 있습니다.", "소프트웨어로 접근해도 내용이 보이지 않습니다. 디스크를 복사해도 읽을 수 없습니다."],
    ],
    remainTitle: "남는 위험",
    remains: [
      "특정 고객의 디바이스가 공격받으면 그 고객의 복구키가 노출될 수 있습니다.",
      "실행 중인 메모리에 대한 물리적 공격 가능성은 남습니다. Newnal은 칩 제조사의 업데이트를 적용하고, 한 환경이 다루는 범위를 제한합니다.",
      "데이터 스피어에 든 이름이나 연락처는 보호되지만 여전히 사람을 식별할 수 있습니다. 고객이 직접 입력한 경우도 같습니다.",
      "기업이 서비스 에이전트 노드를 직접 운영하면 그 운영과 가용성은 기업의 책임입니다.",
      "결제 대행사와 판매 채널에 남는 결제 정보는 노드 밖에 있습니다.",
    ],
    source: "출처: 퍼스널 데이터 노드 기술 문서 4장, 6장.",
  },
  adopt: {
    title: "서비스 하나로 시작하세요",
    items: [
      { title: "데이터 정의", body: "새 서비스에 필요한 데이터를 용도별로 나눕니다. Newnal이 설계를 함께합니다." },
      { title: "서비스 에이전트 노드 준비", body: "Newnal의 관리형 서비스를 이용하거나, 공개 프레임워크로 자사 클라우드에 구축합니다." },
      { title: "기존 시스템 연결", body: "검증 가능 자격증명으로 기존 회원을 노드와 연결합니다. 기존 시스템은 서비스 에이전트 노드의 API를 호출합니다." },
    ],
    sameTitle: "그대로 유지됩니다",
    same: ["회원 체계", "결제", "고객 지원"],
    choice: "기존 데이터를 언제 옮길지, 옮긴 뒤 사본을 삭제할지는 기업이 서비스마다 결정합니다.",
  },
  faq: {
    title: "보안·법무 담당자가 묻는 질문",
    items: [
      { q: "노드는 데이터베이스와 무엇이 다른가요?", a: "데이터베이스는 회사 계정을 기준으로 접근을 통제합니다. 노드는 고객의 DID와 허락을 기준으로 통제하고, 허락 범위 밖의 데이터는 보내지 않습니다." },
      { q: "회원 데이터베이스 없이 고객 수를 어떻게 아나요?", a: "고객 수, 활성 여부, 구독 상태는 서비스 에이전트 노드에서 DID 단위로 집계됩니다." },
      { q: "고객이 수백만 명이면 서버도 수백만 대가 필요한가요?", a: "아닙니다. 노드는 기밀 컴퓨팅 환경 안에서 논리적으로 분리되어 실행되는 프로그램입니다. 과금은 활성 데이터 스피어 단위입니다." },
      { q: "고객이 디바이스를 잃어버리면 어떻게 되나요?", a: "노드는 계속 작동합니다. 고객은 백업한 복구키로, 또는 미리 가입한 보관 서비스의 본인 확인을 거쳐 새 디바이스를 등록합니다. 미성년자는 보호자가 함께 참여합니다." },
      { q: "사고가 나면 누가 책임지나요?", a: "노드와 공개 원장, 관리형 서비스 에이전트 노드의 운영은 Newnal의 책임입니다. 기업이 직접 구축한 서비스 에이전트 노드의 운영과 가용성은 기업의 책임입니다." },
      { q: "우리 회사의 법적 의무가 달라지나요?", a: "처리자·수탁자 지위는 서비스와 국가에 따라 다르므로 법무 검토로 확정해야 합니다. Newnal은 필요한 기술 자료를 제공합니다." },
    ],
  },
  end: { title: "서비스 하나를 알려 주세요. 무엇을 묻고, 무엇을 받고, 무엇이 고객에게 남는지 보여 드립니다.", home: "메인 페이지로" },
};

const zh: NodeCopy = {
  meta: {
    title: "个人数据节点如何运作 — Newnal",
    description: "每位客户一个节点，以客户的 DID 注册。了解企业服务如何凭授权连接、攻击者能接触到什么，以及如何从一项服务开始。",
  },
  hero: {
    title: "每位客户一个节点，您的服务凭授权连接。",
    lede: "个人数据节点是保存一个人数据的程序。它在云端运行，以本人的 DID 注册，而不是以企业账户注册。您的服务只会收到客户授权的内容。",
    cta: "查看整体结构",
  },
  map: {
    title: "各部分如何连接",
    parts: {
      device: { title: "客户的设备", items: ["保存 DID 与恢复密钥", "授权每项服务可使用的范围"] },
      node: { title: "个人数据节点", items: ["每位客户一个，用各自的密钥加密", "核验每一次请求", "记录每一次访问"] },
      agent: { title: "服务智能体节点", items: ["只保存获授权的数据", "运行您的服务逻辑与 AI", "由 Newnal 或贵公司运营"] },
      company: { title: "企业现有系统", items: ["通过 API 获取结果", "会员、支付与客服保持不变"] },
    },
    links: ["授权", "获授权的数据", "结果"],
    ledger: { title: "公共账本 InfraBlockchain", body: "记录 DID 注册、数据域定义、授权与访问记录的校验值以及结算，不含原始数据。" },
  },
  steps: {
    title: "一次请求，五个步骤",
    items: [
      { title: "注册", body: "您定义服务所需的数据范围（数据域），并将其注册到公共账本。" },
      { title: "授权", body: "服务提出加入请求，客户以自己的 DID 批准。儿童由监护人批准。" },
      { title: "同步", body: "节点核验服务智能体节点的访问凭证，以及其在机密计算环境中运行公开代码的证明。任一项未通过，便不发送数据。" },
      { title: "服务", body: "您的服务与 AI 基于这些数据运行，App 通过 API 获取结果。" },
      { title: "记录", body: "每次访问都会记录并通知客户，记录的校验值会定期写入账本，事后改动便会显现。" },
    ],
    withdraw: "授权以数据域为单位。客户撤回后，同步停止，其记录也会从服务智能体节点的数据视图中移除。",
  },
  keys: {
    title: "一个 DID，三类密钥",
    body: "DID 是节点的名牌。公共账本上登记了哪些密钥属于它，以及如何连接该节点。每把密钥各司其职。",
    where: "保存位置", job: "作用",
    rows: [
      { name: "恢复密钥", place: "客户的设备，备用密钥可交由可信的保管服务保存。", job: "可更换另外两把密钥，让客户能够更换运营方并迁移节点。" },
      { name: "签名密钥", place: "服务器端的安全硬件（HSM）", job: "代表客户签名，设备关机时节点也能继续运行。" },
      { name: "数据密钥", place: "服务器端的安全硬件（HSM）", job: "加密该节点的数据。只提供给通过验证的节点，管理员也无法取出。" },
    ],
  },
  attacks: {
    title: "攻击者能接触到什么",
    body: "没有任何系统能阻止所有入侵。节点减少的是入侵所能得到的东西。",
    cols: ["", "企业服务器", "个人数据节点与服务智能体节点"],
    rows: [
      ["员工滥用权限", "正当账户可以查询所有客户。", "没有任何运营账户能够读取客户数据。"],
      ["员工账户被盗", "被盗账户可以打开数据库。", "该账户没有读取权限，授权范围之外的数据也不在服务智能体节点中。"],
      ["服务器被入侵", "数百万条记录可能连同姓名与联系方式一次性被复制。", "数据按节点分别加密，数据密钥只提供给通过验证的节点。系统以 DID 识别个人。"],
      ["云管理员查看内部", "可以读取内存与磁盘。", "通过软件访问看不到内容，复制磁盘也无法读取。"],
    ],
    remainTitle: "仍然存在的风险",
    remains: [
      "针对某位客户设备的攻击，可能导致该客户的恢复密钥泄露。",
      "针对运行中内存的物理攻击仍有可能。Newnal 会应用芯片厂商的安全更新，并限制每个环境处理的范围。",
      "数据域中的姓名或联系方式会受到保护，但仍可识别个人，客户自行输入的内容也是如此。",
      "自行托管服务智能体节点时，其运营与可用性由贵公司负责。",
      "支付服务商与销售渠道保存的支付信息不在节点之内。",
    ],
    source: "来源：个人数据节点技术文档第 4 章与第 6 章。",
  },
  adopt: {
    title: "从一项服务开始",
    items: [
      { title: "定义数据", body: "列出新服务所需的数据，并按用途划分。Newnal 与您共同设计。" },
      { title: "准备服务智能体节点", body: "使用 Newnal 的托管服务，或以公开框架在自有云中搭建。" },
      { title: "连接现有系统", body: "通过可验证凭证将现有会员与其节点相连，现有系统随后调用服务智能体节点的 API。" },
    ],
    sameTitle: "保持不变",
    same: ["会员体系", "支付", "客户支持"],
    choice: "何时迁移现有数据、迁移后是否删除旧副本，由您按服务逐一决定。",
  },
  faq: {
    title: "安全与法务团队常问的问题",
    items: [
      { q: "节点与数据库有什么不同？", a: "数据库以企业账户控制访问。节点以客户的 DID 与授权控制访问，不会发送授权范围之外的数据。" },
      { q: "没有会员数据库，如何统计客户数量？", a: "客户数量、活跃情况与订阅状态，在服务智能体节点中以 DID 为单位统计。" },
      { q: "数百万客户需要数百万台服务器吗？", a: "不需要。节点是在机密计算环境中逻辑隔离运行的程序，按活跃的数据域计费。" },
      { q: "客户丢失设备怎么办？", a: "节点会继续运行。客户可用备份的恢复密钥，或通过事先加入的保管服务并完成身份核验，来注册新设备。未成年人须由监护人参与。" },
      { q: "发生事故由谁负责？", a: "节点、公共账本以及托管的服务智能体节点由 Newnal 负责运营。企业自行搭建的服务智能体节点，其运营与可用性由企业负责。" },
      { q: "这会改变我们的法律义务吗？", a: "贵公司属于控制者还是处理者，取决于具体服务与国家，应由法务团队确认。Newnal 提供所需的技术资料。" },
    ],
  },
  end: { title: "请告诉我们一项服务。我们会展示它问什么、得到什么，以及什么留在客户手中。", home: "返回主页" },
};

export const node: Record<Locale, NodeCopy> = { en, ko, zh };
