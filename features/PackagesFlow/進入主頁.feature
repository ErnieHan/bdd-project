Feature: PackagesFlow 主頁流程

  Scenario: 進入主頁後點擊確認按鈕
    Given 使用者進入主頁
    When 使用者點擊「確認」按鈕
    Then 畫面應顯示「已確認」