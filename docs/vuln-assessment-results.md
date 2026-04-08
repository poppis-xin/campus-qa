# 漏洞评估结果（按阿里云文档流程）

- 时间: 2026-04-04 13:12:50
- 检查项: 9
- PASS: 4, WARN: 3, FAIL: 2
- 漏洞发现: 5

## 检查明细
| ID | 检查项 | 结果 | 证据 |
|---|---|---|---|
| C-01 | 首页可访问 | PASS HTTP 200 | http://127.0.0.1:3000/ |
| C-02 | 登录SQL注入绕过 | PASS blocked HTTP 400 | http://127.0.0.1:8080/api/auth/login |
| C-03 | 伪造JWT访问后台 | PASS blocked HTTP 403 | http://127.0.0.1:8080/api/admin/videos |
| C-04 | 弱口令注册策略 | FAIL (weak password accepted) | http://127.0.0.1:8080/api/auth/register |
| C-05 | 暴力破解防护探测 | WARN no lock/rate-limit observed | 6次连续错误均即时返回，无封禁信号 |
| C-06 | 学生越权访问后台 | PASS blocked HTTP 403 | http://127.0.0.1:8080/api/admin/settings |
| C-07 | 默认管理员口令探测 | FAIL default credential works | http://127.0.0.1:8080/api/admin/login |
| C-08 | 安全响应头检查 | WARN missing: X-Frame-Options,X-Content-Type-Options,Content-Security-Policy,Referrer-Policy | http://127.0.0.1:3000/ |
| C-09 | 存储型XSS载荷处理 | WARN payload stored raw | http://127.0.0.1:8080/api/community/posts/2 |

## 漏洞清单
| 编号 | 标题 | 严重级别 | 状态 | 说明 | 修复建议 |
|---|---|---|---|---|---|
| F-01 | 注册口令策略过弱 | 高 | OPEN | 当前仅限制密码长度>=6，123456可注册成功，存在弱口令风险。 | 提升密码策略：至少8位，含大小写字母+数字+特殊字符，禁止常见弱口令。 |
| F-02 | 登录接口缺少限流与锁定机制 | 中 | OPEN | 连续错误登录未触发节流、验证码或短时锁定，存在暴力猜解风险。 | 增加IP+账号双维度限流、失败锁定、验证码和审计告警。 |
| F-04 | 存在默认管理员凭据 | 高 | OPEN | 内置 admin/Admin@123 可直接登录后台，易被撞库和弱口令攻击。 | 首次启动强制修改管理员密码，禁止默认凭据进入生产。 |
| F-05 | 安全响应头不完整 | 中 | OPEN | 前端响应缺少关键安全头，可能增加点击劫持与内容注入风险。 | 在网关或Next.js配置中补充X-Frame-Options、CSP、X-Content-Type-Options、Referrer-Policy。 |
| F-06 | 用户内容未做服务端净化 | 中 | OPEN | 评论/帖子内容可保存原始脚本标签，若后续有富文本渲染将触发存储型XSS。 | 入库前做HTML净化，或统一转义并限制富文本白名单。 |
