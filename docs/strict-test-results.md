# 严格自测执行结果

- 生成时间: 2026-04-04 13:02:39
- 总用例: 17
- 通过: 17
- 失败: 0

| 用例ID | 用例名称 | 预期 | 实际 | 结果 | 证据 |
|---|---|---|---|---|---|
| WEB-001 | 首页可访问 | status=200 | HTTP 200, contains=True | PASS | http://127.0.0.1:3000/ |
| WEB-002 | 演示页可访问 | status=200 | HTTP 200, contains=True | PASS | http://127.0.0.1:3000/demo |
| WEB-003 | 社区页可访问 | status=200 | HTTP 200, contains=True | PASS | http://127.0.0.1:3000/community |
| WEB-004 | 后台未登录拦截页可访问 | status=200 | HTTP 200, contains=True | PASS | http://127.0.0.1:3000/admin/community |
| API-001 | 首页数据接口 | heroTitle非空 | heroTitle=校园交流与小程序演示平台 | PASS | http://127.0.0.1:8080/api/site/home |
| API-002 | 视频列表接口 | 数组且>=1 | count=2 | PASS | http://127.0.0.1:8080/api/videos |
| AUTH-001 | 用户注册 | 返回role=USER | role=USER | PASS | http://127.0.0.1:8080/api/auth/register |
| AUTH-002 | 用户登录 | token非空 | tokenLen=157 | PASS | http://127.0.0.1:8080/api/auth/login |
| COM-001 | 用户发帖 | 返回postId | postId=3 | PASS | http://127.0.0.1:8080/api/community/posts |
| SEC-001 | 学生禁止访问后台视频接口 | HTTP 403 | HTTP 403 | PASS | http://127.0.0.1:8080/api/admin/videos |
| SEC-002 | 学生禁止访问后台设置接口 | HTTP 403 | HTTP 403 | PASS | http://127.0.0.1:8080/api/admin/settings |
| AUTH-003 | 管理员登录 | role=ADMIN | role=ADMIN | PASS | http://127.0.0.1:8080/api/admin/login |
| ADM-001 | 管理员查看视频 | HTTP200 | count=2 | PASS | http://127.0.0.1:8080/api/admin/videos |
| ADM-002 | 管理员查看设置 | HTTP200 | count=7 | PASS | http://127.0.0.1:8080/api/admin/settings |
| ADM-003 | 管理员审核发布帖子 | HTTP200 | HTTP200 | PASS | http://127.0.0.1:8080/api/admin/posts/3/status |
| COM-002 | 用户发表评论 | HTTP200 | HTTP200 | PASS | http://127.0.0.1:8080/api/community/posts/3/comments |
| ADM-004 | 管理员删除评论 | 评论转为HIDDEN | commentId=3, moved=True | PASS | http://127.0.0.1:8080/api/admin/comments/3 |
