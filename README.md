# Dependabot + Copilot Autofix Demo

> **教學用途，請勿部署。** 這個 repository 故意包含已知漏洞，用來實際示範 GitHub Dependabot 與 Copilot Autofix 的完整修復流程。

## Demo 內容

1. **Dependabot：修第三方套件**
   - `lodash` 固定在已知有漏洞的 `4.17.20`
   - 預期 Dependabot 發出 alert 並建立 security update PR

2. **CodeQL + Copilot Autofix：修自己寫的程式**
   - `GET /user?id=...` 故意把使用者輸入直接串進 SQL query
   - 預期 CodeQL 偵測 SQL Injection，Autofix 建議改成 parameterized query

## 本機測試

```bash
npm ci
npm test
```

`/user` endpoint 需要 MySQL；單元測試只驗證 `/health` 與 HTML escaping，不需要真的連上資料庫。

## 安全提醒

- 不要把這個 demo 部署到公開環境。
- 不要在這個 repo 放入真實密碼、token 或私人資料。
- Demo 完成後，修復 PR 與 alert 關閉結果會保留作為教學證據。
