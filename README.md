# BDD 開發流程與架構報告

## 📋 目錄

1. [BDD 流程簡介](#bdd-流程簡介)
2. [討論 1：Feature 檔案與資料夾架構](#討論-1feature-檔案與資料夾架構)
3. [討論 2：React + Vite 測試方案](#討論-2react--vite-測試方案)

---

## BDD 流程簡介

**Behavior-Driven Development (行為驅動開發)** 是一種基於敏捷開發的協作模式，其核心在於透過共通語言減少開發者、測試者與業務人員之間的溝通落差。

### 核心三部曲

1. **探索 (Discovery)**
   團隊針對 User Story 討論，利用 Example Mapping 釐清模糊地帶。
2. **描述 (Formulation)**
   將討論出的實例轉化為結構化 Gherkin 語法（Given / When / Then）。
3. **自動化 (Automation)**
   將描述檔作為測試案例執行，驅動程式實作（測試先行）。

![核心三部曲](./src/assets/topic1.png)

---

## 討論 1：Feature 檔案與資料夾架構

本專案目前採用需求描述與測試實作分離的 Feature-by-Domain 變體，核心原則是：

- `features/` 放業務語言（Gherkin）
- `tests/bdd/` 放對應 Given/When/Then 的 Step Definitions
- `tests/e2e/` 放工程導向的一般 E2E 測試
- `tests/components/` 放元件行為測試

### 📂 目前專案的建議規劃架構

```text
features/
├── PackagesFlow/
│   └── 進入主頁.feature
└── CreatePackage/
    └── 建立交收包.feature

tests/
├── components/
│   └── Counter.test.jsx
├── e2e/
│   └── PackagesFlow/
│       └── 進到主頁.js
└── bdd/
    └── PackagesFlow/
        └── 進到主頁.js
```

✅ 架構優點：

- 高可讀性：`features/` 專注需求語意，PO、QA、工程可共同檢視。
- 高維護性：測試分層清楚，失敗時可快速定位是元件、流程或步驟對應問題。
- 高彈性：同一流程可同時保留 BDD（規格一致）與一般 E2E（工程效率）。
- 路徑一致性：`playwright-bdd` 以 `steps` glob 掃描檔案，路徑規劃一致可避免 missing steps。

![Feature 檔案與資料夾架構](./src/assets/topic2.png)

---

## 討論 2：React + Vite 測試方案

本專案建議採用三層測試策略，兼顧開發速度、回歸穩定與業務可讀性。

### 方案 A：Vitest + Testing Library（元件測試）

- 適用場景：驗證元件狀態轉換、事件互動、渲染結果。
- 目前對應：`tests/components/Counter.test.jsx`
- 優勢：
    - 與 Vite 整合，回饋速度快。
    - 適合日常開發高頻執行。

### 方案 B：Playwright（一般 E2E）

- 適用場景：驗證真實瀏覽器中的完整流程。
- 目前對應：`tests/e2e/PackagesFlow/進到主頁.js`、`playwright.config.js`
- 優勢：
    - 腳本彈性高，工程維護效率佳。
    - 適合作為主要回歸測試層。

### 方案 C：Playwright-bdd（Feature 驅動 E2E）

- 適用場景：關鍵流程需與需求文件一一對應，且需跨角色溝通。
- 目前對應：`features/**/*.feature`、`tests/bdd/**/*.js`、`playwright-bdd.config.js`
- 優勢：
    - Given/When/Then 可讀性高，測試即文件。
    - 可直接驗證 feature 與實作是否一致。

### 執行指令與建議節奏

- 元件測試：`npm run test:vitest`
- 一般 E2E：`npm run test:e2e`
- BDD E2E：`npm run test:bdd`

建議開發流程：

1. 開發中與提交前先跑 `npm run test:vitest`。
2. 功能整合後跑 `npm run test:e2e` 做流程回歸。
3. 驗收或里程碑檢查時跑 `npm run test:bdd` 驗證規格一致性。

![React + Vite 測試方案](./src/assets/topic3.png)

---

## 結語

好的 BDD 實踐不只是寫測試，而是確保代碼實作永遠符合業務預期。透過 Vitest、Playwright 與 Playwright-bdd 的分層搭配，可以取得開發效率、測試穩定度與規格可追蹤性。

![BDD 開發流程與架構報告](./src/assets/report.png)
