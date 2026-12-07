# Security & Data Privacy Policy | 資訊安全與私隱保護政策

## 1. Supported Versions | 支援與維護版本

| Version / 版本 | Branch / 分支 | Security Status / 安全維護狀態 | Notes / 備註 |
| :--- | :--- | :--- | :--- |
| `v2.x` (Current) | `main` | **Active / 持續維護** | Hardened zero-external-request UI (`assets/` decoupled), strict CSP, and sanitized M365 blueprints. |
| `v1.x` | — | **Deprecated / 已停止支援** | Legacy single-file prototype; superseded by `v2.x` security hardening. |

---

## 2. Repository Sanitization & De-Identification Policy | 儲存庫脫敏合規聲明

* **English:**  
  This repository serves strictly as a sanitized architectural Proof of Work (`EnterpriseDemo-DailyStaffAppraisal`). No production credentials, API tokens, Microsoft Entra ID Tenant GUIDs, internal SharePoint URLs, Microsoft Forms identifiers, or personally identifiable information (PII) of real employees are stored or committed in this codebase. All endpoints, organizational names, and test records use generic placeholders.
* **繁體中文：**  
  本儲存庫僅作為企業架構之脫敏技術展示範例（`EnterpriseDemo-DailyStaffAppraisal`）。本專案之所有程式碼與文件中，均不包含任何真實系統憑證、API 金鑰、Microsoft Entra ID 租戶識別碼、內部 SharePoint 網址、Microsoft Forms 識別碼或真實員工個人資料（PII）。所有端點、機構名稱及測試紀錄均已替換為通用佔位符。

---

## 3. Static Demo Web Hardening & Platform Boundary | 展示網頁資安強化與平台邊界

To avoid "Security Theater" and keep browser developer tools (F12 Console) free of policy warnings during security audits, the interactive GitHub Pages showcase (`index.html`) enforces strict client-side controls while transparently documenting static hosting boundaries:  
為避開無效標頭的「安全劇院（Security Theater）」陷阱並確保瀏覽器開發者工具（F12 Console）在安全審計期間維持零警告，互動展示網頁落實以下前端防禦機制，並如實列明靜態託管平台之技術邊界：

### A. Enforced Client-Side Controls | 已落實之前端防禦控制
1. **Zero-External-Request & Zero-`unsafe-inline` CSP（零外連與零行內腳本策略）：**  
   All stylesheets and scripts are decoupled into local static assets (`assets/css/style.css`, `assets/js/i18n.js`, `assets/js/app.js`), and external badge services are replaced with pure local CSS badges. Meta CSP enforces:
   ```text
   default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; media-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none';
   ```
   paired with `<meta name="referrer" content="no-referrer">` so no outbound network requests or referrer headers are leaked.
2. **DOM XSS Prevention（零 `innerHTML` 渲染規範）：**  
   All dynamic UI components and UAT sandbox tables are constructed exclusively via `document.createElement()` and `textContent`, mitigating DOM-based cross-site scripting vectors.
3. **Runtime Immutability & Input Allowlisting（執行期防篡改與參數白名單）：**  
   Global i18n and UAT sandbox dictionaries (`window.APP_I18N`) are locked read-only via recursive `deepFreeze()` and `Object.defineProperty(..., { writable: false, configurable: false })`. URL query parameters (`?lang=`, `?case=`) are validated against strict allowlists before state hydration.

### B. GitHub Pages HTTP Response Header Boundary | GitHub Pages 平台邊界說明
* **Architectural Disclosure（平台邊界誠實揭露）：** Per W3C specifications, **`frame-ancestors`**, **`Permissions-Policy`**, **`X-Content-Type-Options`**, and **`Strict-Transport-Security (HSTS)`** take effect **only when delivered via HTTP response headers** and are ignored (or emit console errors) if placed inside HTML `<meta>` tags.
* **Production Edge Mitigation（企業生產環境部署建議）：** Because GitHub Pages static hosting does not support custom HTTP response headers, header-only directives are intentionally omitted from `<meta>` tags. When deploying static web frontends in enterprise production (e.g., behind Azure Front Door, Cloudflare, or Nginx), inject the following HTTP headers at the edge proxy:
  ```http
  Content-Security-Policy: frame-ancestors 'none';
  Permissions-Policy: accelerometer=(), camera=(), geolocation=(), gyroscope=(), microphone=(), payment=()
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  ```

---

## 4. Enterprise M365 Production Security & Privacy Controls | 生產環境 M365 資安與私隱控制基準

When deploying this workflow architecture in a live enterprise environment, baseline controls align with **ISO/IEC 27001**, **ISO/IEC 27701**, and **Hong Kong's Personal Data (Privacy) Ordinance (PDPO, Cap. 486)**:  
在企業生產環境部署本工作流架構時，安全與私隱控制基準全面對齊 **ISO/IEC 27001**、**ISO/IEC 27701** 及 **香港《個人資料（私隱）條例》（第 486 章）**：

1. **Ingress / Storage Decoupling（入口與儲存隔離 — PDPO DPP4）：**  
   Form A (`Anyone can respond`) operates strictly as a write-only intake dropbox; external respondents have no read, list, or query privileges on backend SharePoint lists.
2. **Authenticated Supervisory Sign-Off（監工強制實名驗證 — ISO/IEC 27001 A.5 / A.8）：**  
   Form B restricts access to corporate M365 accounts (`Only people in my organization can respond`), preserving authenticated user identity and standardized UTC completion timestamps (`utcNow()`).
3. **Least-Privilege List Governance（最小權限清單管理）：**  
   Backend SharePoint lists (`Supervisors` and `DailyStaffAppraisal`) break inheritance where required and restrict read/write permissions to designated HR administrators and service connection accounts.
4. **Transparency & Scheduled Data Purging（告知義務與定期清理 — PDPO DPP1 & DPP2）：**  
   Bilingual Personal Information Collection Statements (PICS) are embedded at form ingress. Staging records in SharePoint are purged on a scheduled cycle after verification and reconciliation into the core HR appraisal system.
5. **Deterministic Non-AI Governance Boundary（確定性非 AI 治理定性）：**  
   Scoring and rule enforcement (`Final_SupQ03_Score`) execute strictly via transparent, auditable deterministic expressions with mandatory human supervisory review—avoiding opaque AI profiling risks.

---

## 5. Reporting a Vulnerability | 安全漏洞通報

* **Preferred Channel（建議優先渠道）：** Please report potential security vulnerabilities privately via this repository's **GitHub Security Advisories** (`Security` tab $\rightarrow$ `Advisories` $\rightarrow$ `New draft security advisory`) so issues can be assessed and remediated prior to public disclosure.  
  如發現本專案存在任何潛在安全隱患或配置疏漏，請優先透過本儲存庫的 **GitHub Security Advisories**（點擊上方 `Security` 分頁 $\rightarrow$ `Advisories` $\rightarrow$ `New draft security advisory`）進行私密通報，以便在公開披露前完成評估與修復。
* **Alternative Demo Contact（備用聯絡佔位符）：** For general architectural or compliance inquiries in enterprise adaptations, replace with your internal security team address (e.g., `security@companydemo.com`).  
  如在企業內部改編部署時涉及一般架構或合規查詢，請替換為貴機構內部資訊安全團隊聯絡電郵（範例佔位符：`security@companydemo.com`）。
