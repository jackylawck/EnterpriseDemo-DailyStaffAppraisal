(function () {
  "use strict";

  function deepFreeze(obj) {
    if (obj === null || typeof obj !== "object") {
      return obj;
    }
    Object.freeze(obj);
    Object.getOwnPropertyNames(obj).forEach(function (prop) {
      var val = obj[prop];
      if (val !== null && (typeof val === "object" || typeof val === "function") && !Object.isFrozen(val)) {
        deepFreeze(val);
      }
    });
    return obj;
  }

  var APP_DATA = {
    allowedLangs: ["zh-HK", "en"],
    allowedCases: ["t1", "t2", "t3", "t4"],
    q03Blacklist: ["", "無", "沒有", "冇", "n/a", "na", "nil", "none", "-", "0", "無事項", "未有"],

    criteria: [
      { id: 1, w: 2, tier: "W1", "zh-HK": "團隊精神、服從性及工作態度", en: "Teamwork, Compliance & Attitude" },
      { id: 2, w: 2, tier: "W1", "zh-HK": "責任感、自律及積極性", en: "Responsibility, Self-Discipline & Initiative" },
      { id: 3, w: 1, tier: "W1", "zh-HK": "創造力及創新思維（受實證規則約束）", en: "Creativity & Innovation (Substantiation Governed)" },
      { id: 4, w: 1, tier: "W1", "zh-HK": "自我增值及提升個人能力", en: "Self-Enhancement & Capability Growth" },
      { id: 5, w: 3, tier: "W1", "zh-HK": "按時完成所分配工作", en: "Timely Completion of Assigned Tasks" },
      { id: 6, w: 3, tier: "W1", "zh-HK": "技術質量及手工藝", en: "Technical Quality & Workmanship" },
      { id: 7, w: 2, tier: "W1", "zh-HK": "解決問題能力", en: "Problem-Solving Capability" },
      { id: 8, w: 2, tier: "W1", "zh-HK": "相關工作崗位之知識", en: "Job-Related Technical Knowledge" },
      { id: 9, w: 2, tier: "W1", "zh-HK": "安全及環保意識", en: "Safety & Environmental Awareness" },
      { id: 10, w: 1, tier: "W1", "zh-HK": "對公司或其他人之正面影響", en: "Positive Influence on Company & Peers" },
      { id: 11, w: 2, tier: "W2", "zh-HK": "及時作出決定並執行", en: "Timely Decision-Making & Execution" },
      { id: 12, w: 2, tier: "W2", "zh-HK": "成本控制的意識和能力", en: "Cost Control Awareness & Capability" },
      { id: 13, w: 3, tier: "W2", "zh-HK": "安排及管理團隊的工作，例如派工", en: "Team Scheduling & Task Allocation" },
      { id: 14, w: 1, tier: "W2", "zh-HK": "協助團隊的培訓發展及工藝傳承", en: "Team Coaching & Craftsmanship Transfer" },
      { id: 15, w: 2, tier: "W2", "zh-HK": "鼓勵、指導及支持團隊完成目標", en: "Encouraging & Guiding Team to Goals" }
    ],

    sandboxCases: {
      t1: {
        id: "t1",
        template: "W1",
        scores: { 1: 4, 2: 4, 3: 4, 4: 4, 5: 4, 6: 4, 7: 4, 8: 4, 9: 4, 10: 4 },
        proof: {
          "zh-HK": "改良紮鐵支架擺放流程，縮短吊運時間",
          en: "Redesigned rebar rack layout to reduce crane hoisting time"
        },
        label: {
          "zh-HK": "T1：W1 正常達標（10 題）",
          en: "T1: W1 Standard Pass (10 Items)"
        },
        desc: {
          "zh-HK": "【UAT 情境 T1】一般工種（W1 範本，100 分制）：監工填寫了有效創新具體事項，Q03 保留原評分，系統自動折算為 B 級。",
          en: "[UAT Case T1] General Trades (W1 Template, 100-pt scale): Valid innovation proof provided; Q03 score retained and graded cleanly."
        }
      },
      t2: {
        id: "t2",
        template: "W2",
        scores: { 1: 5, 2: 5, 3: 5, 4: 4, 5: 5, 6: 5, 7: 5, 8: 5, 9: 5, 10: 4, 11: 5, 12: 5, 13: 5, 14: 4, 15: 5 },
        proof: {
          "zh-HK": "制定分區預製組裝排程，節省工地返工工時 15%",
          en: "Introduced modular zone scheduling, cutting site rework hours by 15%"
        },
        label: {
          "zh-HK": "T2：W2 工頭優異（15 題）",
          en: "T2: W2 Foreman Excellence (15 Items)"
        },
        desc: {
          "zh-HK": "【UAT 情境 T2】工頭／助理工頭（W2 範本，150 分制）：自動展開全部 15 項指標（含派工與成本控制），5 分制平均分達 4.5 以上評為 A 級。",
          en: "[UAT Case T2] Foreman Tier (W2 Template, 150-pt scale): Expands all 15 supervisory criteria; 5-pt average >= 4.5 achieves Grade A."
        }
      },
      t3: {
        id: "t3",
        template: "W1",
        scores: { 1: 4, 2: 4, 3: 5, 4: 3, 5: 4, 6: 4, 7: 3, 8: 4, 9: 4, 10: 3 },
        proof: {
          "zh-HK": "無",
          en: "無"
        },
        label: {
          "zh-HK": "T3：Q03 填「無」強制歸零",
          en: "T3: Q03 \"無\" Forced Zero"
        },
        desc: {
          "zh-HK": "【UAT 情境 T3】防呆規則驗證：監工在 Q03 點選 5 分但具體事項填寫「無」，確定性規則引擎即時將 Q03 覆寫為 0 分並同步扣減總分。",
          en: "[UAT Case T3] Zero-Score Governance Test: Supervisor selects 5 for Q03 but enters \"無\" as justification; engine deterministically overrides Q03 to 0."
        }
      },
      t4: {
        id: "t4",
        template: "W2",
        scores: { 1: 3, 2: 3, 3: 5, 4: 3, 5: 3, 6: 3, 7: 3, 8: 3, 9: 3, 10: 3, 11: 3, 12: 3, 13: 3, 14: 3, 15: 3 },
        proof: {
          "zh-HK": "N/A",
          en: "N/A"
        },
        label: {
          "zh-HK": "T4：W2 填「N/A」觸發防呆",
          en: "T4: W2 \"N/A\" Zero-Score Trigger"
        },
        desc: {
          "zh-HK": "【UAT 情境 T4】英文大小寫忽略驗證：監工輸入大寫「N/A」，經 toLower() 轉小寫後命中黑名單，系統強制將 Q03 覆寫為 0 分。",
          en: "[UAT Case T4] Case-Insensitive Blacklist Test: Supervisor enters uppercase \"N/A\"; toLower() normalization triggers deterministic Q03 override to 0."
        }
      }
    },

    dict: {
      "zh-HK": {
        metaTitle: "EnterpriseDemo-DailyStaffAppraisal：日薪員工績效評估前置自動化系統",
        metaDesc: "零額外授權的前線日薪員工績效評估前置採集與確定性自動定級系統示範，銜接既有核心系統並對齊香港 PDPO 與 ISO/IEC 27001/27701 治理規範。",
        toggleLang: "Switch to English",
        corpBadge: "企業管治數位轉型・開源示範專案",
        heroTitle: "EnterpriseDemo-DailyStaffAppraisal：日薪員工績效評估前置系統",
        heroSubtitle: "零授權前線日薪員工績效評估前置採集與自動定級工作流（Demo-Form）",
        badgeSystem: "EnterpriseDemo-DailyStaffAppraisal",
        badgeCompliance: "香港 PDPO 第 486 章 | ISO 27001/27701",
        badgeAi: "非 AI 確定性規則引擎",
        badgeStack: "Forms | Power Automate | SharePoint",
        badgeNetwork: "零第三方外連請求",
        taglineTitle: "「零額外授權成本、確定性規則防呆之既有核心評估系統前置採集引擎」",
        taglineBody: "無縫銜接非授權前線日薪工友與企業既有核心人事評估系統，貫徹資料最小化與可稽核治理閉環。",
        sec1Title: "1. 專案摘要與架構定位",
        sec1Lead: "本儲存庫為一項企業管治示範專案，展示如何運用 Microsoft 365 標準組件與確定性「治理即代碼」（Governance-as-Code）搭建無授權邊緣採集前置層（Sidecar Pattern）。",
        sec1P1: "企業內部已建置運作穩定的既有核心績效評估系統（Core Appraisal System），但基於授權成本與資安隔離考量，並未開放前線日薪／工地員工帳號登入。本專案在完全不更動既有核心系統、亦不增加前線員工軟體授權的前提下，透過 Microsoft 365 標準連接器（Forms、Power Automate、SharePoint Online 及 Outlook）搭建自動化前置採集與加權定級層。",
        sec1P2: "在合規治理定性上，本系統完全基於確定性條件邏輯與獲授權監工的實質人工評核，不採用任何機器學習或生成式 AI 演算法，從架構源頭規避《歐盟人工智能法案》（EU AI Act）附件三高風險 AI 監管門檻，並全面對齊香港《個人資料（私隱）條例》（第 486 章）、ISO/IEC 27001 及 ISO/IEC 27701 控制基準。",
        sec2Title: "2. 流程生命週期與雙問卷接力閉環",
        sec2Intro: "為解決前線員工「無企業帳號登入」與傳統紙本評核「難以落實權重與防呆」的雙重痛點，系統透過雙問卷與雙自動化流程實現端到端閉環管理：",
        s1Step: "步驟 01 • 問卷 A",
        s1Title: "手機掃碼免登入自評",
        s1Desc: "公開問卷（Anyone can respond），4 節分支自動區分一般工種與工頭題目。",
        s2Step: "步驟 02 • 流程一",
        s2Title: "模板分流與預填網址",
        s2Desc: "正規化員工編號，自動指派 W1/W2 範本，組裝 URI 編碼連結電郵通知監工。",
        s3Step: "步驟 03 • 問卷 B",
        s3Title: "監工登入驗證評核",
        s3Desc: "限內部帳號登入（Only people in my org），自動帶出工友資料並要求填寫創新實證。",
        s4Step: "步驟 04 • 流程二",
        s4Title: "確定性防呆與自動定級",
        s4Desc: "第 3 題無具體事項自動覆寫為 0 分；SharePoint 即時計算加權總分與等級 A–E。",
        s5Step: "步驟 05 • 核心系統閉環",
        s5Title: "HR 核對取數錄入歸檔",
        s5Desc: "系統自動電郵通知 HR 及行政團隊核對計算結果，安全錄入既有核心評估系統。",
        sec3Title: "3. 業務治理與權限隔離矩陣",
        thStage: "階段",
        thRole: "責任角色",
        thPlatform: "承載平台",
        thControl: "處置動作與內控審計機制",
        m1Stage: "一、前線自評",
        m1Role: "日薪工友",
        m1Platform: "Microsoft Forms（問卷 A）",
        m1Control: "免登入掃碼填報基本資料與自評分數；僅具單向寫入權限（Write-Only），無法讀取後端清單。",
        m2Stage: "二、路由分流",
        m2Role: "自動化流程一",
        m2Platform: "Power Automate",
        m2Control: "執行 trim(toUpper()) 清洗編號，按職位自動判定 W1（100 分）或 W2（150 分），組裝 encodeUriComponent 預填連結。",
        m3Stage: "三、主管評核",
        m3Role: "地盤監工",
        m3Platform: "Microsoft Forms（問卷 B）",
        m3Control: "強制企業 M365 帳號登入驗證，留存提交者身份與 UTC 時間戳記；第 3 題須填寫創新具體事例。",
        m4Stage: "四、防呆定級",
        m4Role: "流程二與資料庫",
        m4Platform: "Power Automate + Lists",
        m4Control: "自動檢核 Q03 實證黑名單，無實證強制計 0 分；4 個計算欄即時運算加權總分、百分比、5 分制平均分及等級 A–E。",
        m5Stage: "五、核心歸檔",
        m5Role: "HR 行政團隊",
        m5Platform: "Outlook + 既有核心系統",
        m5Control: "接收完成通知電郵後，於受控權限之 SharePoint 清單核對取數並錄入既有核心評估系統，定期清理暫存紀錄。",
        sec4Title: "4. 互動式加權計分與「無實證即零分」沙盒模擬器",
        sec4Intro: "點擊下方 4 組 UAT 沙盒情境（支援網址參數 ?lang=en&case=t4 直接定位），或手動修改評分與第 3 題具體事項，即時驗證確定性規則引擎運算結果：",
        sandboxLabel: "快速載入 UAT 測試情境：",
        lblTemplate: "評估範本路由：",
        lblQ03Proof: "Q03「創造力及創新思維」具體事項（留空或填「無」測試零分規則）：",
        q03Placeholder: "留空或填「無 / N/A」測試零分規則",
        selectW1: "W1 — 一般工種（10 題 / 滿分 100 分）",
        selectW2: "W2 — 工頭及助理工頭（15 題 / 滿分 150 分）",
        thNum: "#",
        thCriterion: "能力評估指標",
        thWeight: "權重",
        thRating: "評分 (1–5)",
        thWeighted: "加權得分",
        zeroAlert: "觸發確定性防呆規則：監工未填寫有效創新具體事項（留空或命中「無 / 沒有 / 冇 / N/A / - / 0」黑名單），系統已自動將 Q03 得分強制覆寫為 0 分！",
        kpiTotalLabel: "加權總分",
        kpiPctLabel: "得分百分比",
        kpiAvgLabel: "5 分制平均分",
        kpiGradeLabel: "自動定級",
        gradeA: "A (優異)",
        gradeB: "B (良好)",
        gradeC: "C (一般)",
        gradeD: "D (水平以下)",
        gradeE: "E (惡劣)",
        sec5Title: "5. 技術亮點與合規工程實踐",
        t1Title: "1. 零授權邊緣採集前置層",
        t1Desc: "在不更動既有核心人事系統、亦不購買前線 M365 授權的前提下，透過標準連接器實現前線掃碼採集與自動定級。",
        t2Title: "2. 實證強制零分防呆引擎",
        t2Desc: "透過 contains(createArray(...), trim(toLower(coalesce(...)))) 過濾無效敷衍字眼，杜絕無實證「人情分」。",
        t3Title: "3. 雙軌動態模板與分支轉型",
        t3Desc: "按職位自動路由 10 題（W1）或 15 題（W2）範本，並以 if(empty(...), 0, int(...)) 防止跳題空字串引發執行期報錯。",
        t4Title: "4. URI 編碼預填網址接力",
        t4Desc: "利用 encodeUriComponent() 安全封裝中文姓名與職位參數，確保預填連結在桌面及手機版 Outlook 穩定開啟。",
        t5Title: "5. 確定性非 AI 治理邊界",
        t5Desc: "刻意採用透明確定性算術規則與人工主管簽核，主動排除歐盟 AI 法案（EU AI Act）高風險 AI 系統合規負擔。",
        t6Title: "6. 零外連與零 DOM 注入防護",
        t6Desc: "全站零第三方外連、零 unsafe-inline、零 innerHTML，並以 deepFreeze 凍結唯讀字典與 URL 白名單驗證，確保 F12 Console 零警告。",
        linkForms: "問卷分支與權重矩陣",
        linkSp: "SharePoint 結構與公式",
        linkPa: "Power Automate 運算式",
        linkCompliance: "PDPO / ISO / 非 AI 評估",
        linkUat: "部署與 UAT 驗收清單",
        linkFlow1: "流程一 JSON 定義",
        linkFlow2: "流程二 JSON 定義",
        linkSchema: "JSON 數據結構規範",
        linkSecurity: "資安與脫敏政策",
        footerCopy: "© 2026 Enterprise Demo Framework. 採 MIT License 授權發佈。",
        footerDisclaimerLabel: "免責聲明：",
        footerDisclaimerBody: "本專案為企業管治與低代碼架構研究而設之通用示範（Enterprise Demo），文中所使用之數據、機構名稱、表單識別碼（GUID）及端點網址均為虛擬或脫敏佔位符。"
      },

      en: {
        metaTitle: "EnterpriseDemo-DailyStaffAppraisal: Frontline Appraisal Intake Engine",
        metaDesc: "Zero-license M365 pre-collection and deterministic scoring workflow bridging non-licensed frontline daily workers with an existing core appraisal system, aligned with HK PDPO and ISO/IEC 27001/27701.",
        toggleLang: "切換至繁體中文",
        corpBadge: "Enterprise Governance Digital Transformation • Open-Source Demo",
        heroTitle: "EnterpriseDemo-DailyStaffAppraisal: Frontline Appraisal Intake Engine",
        heroSubtitle: "Zero-License Frontline Performance Appraisal Pre-Collection & Automated Scoring Workflow (Demo-Form)",
        badgeSystem: "EnterpriseDemo-DailyStaffAppraisal",
        badgeCompliance: "HK PDPO Cap. 486 | ISO 27001/27701",
        badgeAi: "Non-AI Deterministic Engine",
        badgeStack: "Forms | Power Automate | SharePoint",
        badgeNetwork: "Zero External Requests",
        taglineTitle: "\"Zero-License Edge Intake & Deterministic Grading Bridge for Existing Core HR Appraisal Systems\"",
        taglineBody: "Bridging non-licensed daily-paid site workers with an existing core HR appraisal system via zero-license M365 connectors and deterministic governance rules.",
        sec1Title: "1. Executive Summary & Sidecar Architectural Positioning",
        sec1Lead: "This repository is an Enterprise Demo showcasing a Zero-License Edge Intake (Sidecar) Pattern using standard Microsoft 365 components and deterministic Governance-as-Code.",
        sec1P1: "While the enterprise operates a mature Core Appraisal System for HR archiving and payroll reconciliation, frontline daily-paid site workers are not provisioned with corporate M365 accounts or core system logins. Without modifying the legacy core system or purchasing frontline licenses, this workflow automates mobile self-assessment intake, URI-encoded supervisor routing, deterministic zero-score enforcement, and weighted grading prior to verified core system entry.",
        sec1P2: "By relying strictly on deterministic conditional rules and authenticated human-in-the-loop supervisory sign-off with zero AI/ML inference, the design intentionally remains outside the scope of High-Risk AI regulations (EU AI Act Annex III, ISO/IEC 42001) while aligning rigorously with Hong Kong PDPO (Cap. 486), ISO/IEC 27001, and ISO/IEC 27701.",
        sec2Title: "2. End-to-End Workflow Lifecycle & Closed-Loop Relay",
        sec2Intro: "To reconcile anonymous frontline accessibility with authenticated supervisory accountability, the system orchestrates two forms and two cloud flows into a closed-loop pipeline:",
        s1Step: "Step 01 • Form A",
        s1Title: "Anonymous QR Intake",
        s1Desc: "Public form (Anyone can respond) with 4-section conditional branching for general trades vs. foremen.",
        s2Step: "Step 02 • Flow 1",
        s2Title: "Routing & Pre-Filled URL",
        s2Desc: "Normalizes Staff ID, assigns W1/W2 template, and emails URI-encoded Form B link to the supervisor.",
        s3Step: "Step 03 • Form B",
        s3Title: "Authenticated Review",
        s3Desc: "Corporate M365 login required; pre-fills worker context and captures Q03 innovation proof.",
        s4Step: "Step 04 • Flow 2",
        s4Title: "Zero-Score Rule & Grading",
        s4Desc: "Forces Q03 = 0 if unsubstantiated; SharePoint calculates weighted total, percentage, and Grade A–E.",
        s5Step: "Step 05 • Core Closure",
        s5Title: "HR Core System Entry",
        s5Desc: "Notifies HR Admin with verified scores and direct list link for final core appraisal system archiving.",
        sec3Title: "3. Governance & Access Isolation Matrix",
        thStage: "Stage",
        thRole: "Role",
        thPlatform: "Platform",
        thControl: "Action & Governance Control",
        m1Stage: "1. Self-Appraisal",
        m1Role: "Daily Worker",
        m1Platform: "Microsoft Forms (Form A)",
        m1Control: "Anonymous QR submission with 4-section branching; write-only ingress with zero backend read access.",
        m2Stage: "2. Dynamic Routing",
        m2Role: "Flow 1 Engine",
        m2Platform: "Power Automate",
        m2Control: "Normalizes Staff ID via trim(toUpper()), classifies W1 (100-pt) vs. W2 (150-pt), and builds URI-encoded pre-filled link.",
        m3Stage: "3. Supervisor Review",
        m3Role: "Site Supervisor",
        m3Platform: "Microsoft Forms (Form B)",
        m3Control: "Enforces corporate M365 authentication and UTC audit trail; requires concrete substantiation for Criterion 3.",
        m4Stage: "4. Rule Enforcement",
        m4Role: "Flow 2 & SharePoint",
        m4Platform: "Power Automate + Lists",
        m4Control: "Deterministic zero-score override for unsubstantiated Q03; auto-calculates weighted total, %, 5-pt avg, and Grade A–E.",
        m5Stage: "5. Core Archiving",
        m5Role: "HR Admin Team",
        m5Platform: "Outlook + Core HR System",
        m5Control: "Reviews verified summary in restricted SharePoint list, reconciles into Core System, and purges staging data periodically.",
        sec4Title: "4. Interactive Weighted Scoring & Zero-Score Governance Sandbox",
        sec4Intro: "Select any of the 4 UAT sandbox presets below (supports direct deep links via ?lang=en&case=t4), or edit scores and Q03 justification to test the deterministic engine live:",
        sandboxLabel: "Load UAT Sandbox Case:",
        lblTemplate: "Appraisal Template Routing:",
        lblQ03Proof: "Q03 Innovation Proof (Leave blank or enter \"N/A\" to test zero-score rule):",
        q03Placeholder: "Leave blank or enter \"N/A\" / \"無\" to test zero-score rule",
        selectW1: "W1 — General Trades (10 Criteria / 100 Max Pts)",
        selectW2: "W2 — Foreman & Assistant Foreman (15 Criteria / 150 Max Pts)",
        thNum: "#",
        thCriterion: "Competency Criterion",
        thWeight: "Weight",
        thRating: "Rating (1–5)",
        thWeighted: "Weighted Score",
        zeroAlert: "Deterministic Rule Triggered: Q03 justification is blank or matches the non-substantive blacklist (無 / N/A / - / 0). Q03 score has been overridden to 0!",
        kpiTotalLabel: "Weighted Total",
        kpiPctLabel: "Percentage",
        kpiAvgLabel: "5-Point Average",
        kpiGradeLabel: "Final Grade",
        gradeA: "A (Excellent)",
        gradeB: "B (Good)",
        gradeC: "C (Satisfactory)",
        gradeD: "D (Below Standard)",
        gradeE: "E (Unsatisfactory)",
        sec5Title: "5. Technical & Compliance Engineering Highlights",
        t1Title: "1. Zero-License Edge Intake",
        t1Desc: "Bridges non-licensed frontline workers with an existing core appraisal system using pure M365 Standard Connectors.",
        t2Title: "2. Zero-Score Rule Engine",
        t2Desc: "Deterministically overrides Q03 rating to 0 when justification text is blank or matches placeholder blacklists.",
        t3Title: "3. Dynamic W1/W2 & Null-Safe Cast",
        t3Desc: "Auto-routes W1 (100-pt) vs. W2 (150-pt) templates and applies null-safe integer casting for skipped branch questions.",
        t4Title: "4. URI-Encoded URL Relay",
        t4Desc: "Encodes Traditional Chinese parameters via encodeUriComponent() so pre-filled Form B links never break across mail clients.",
        t5Title: "5. Non-AI Regulatory Scope-Out",
        t5Desc: "Transparent rule-based arithmetic with human-in-the-loop review intentionally avoids High-Risk AI regulatory overhead.",
        t6Title: "6. Zero-External & Zero-XSS Hardening",
        t6Desc: "Zero third-party requests, zero unsafe-inline, zero innerHTML, deepFreeze immutable state, and strict URL parameter allowlisting.",
        linkForms: "Forms Branching & Weights",
        linkSp: "SharePoint Schema & Formulas",
        linkPa: "Power Automate Expressions",
        linkCompliance: "PDPO / ISO / Non-AI Scope-Out",
        linkUat: "Deployment & UAT Matrix",
        linkFlow1: "Flow 1 JSON",
        linkFlow2: "Flow 2 JSON",
        linkSchema: "JSON Schema",
        linkSecurity: "Security & Privacy Policy",
        footerCopy: "© 2026 Enterprise Demo Framework. Released under the MIT License.",
        footerDisclaimerLabel: "Disclaimer: ",
        footerDisclaimerBody: "This project is a generic enterprise demo created for architectural and governance research. All data, organizational names, Form GUIDs, and endpoints used are fictional or generic placeholders."
      }
    }
  };

  Object.defineProperty(window, "APP_I18N", {
    value: deepFreeze(APP_DATA),
    writable: false,
    configurable: false,
    enumerable: true
  });
})();
