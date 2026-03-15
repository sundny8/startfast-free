# 跨境电商商品图片生成网站系统设计说明书

## 1. 系统架构概览

本项目基于 `startfast-free` 模板架构构建，重点满足商家对电商主图、详情图进行 AI 生成、编辑与下载的需求。

*   **前端/全栈架构**：Next.js 15 (App Router) + React 19 + TypeScript 5
*   **UI/样式组件库**：Tailwind CSS + next-themes + Shadcn/ui (可选) + lucide-react，支持自适应及暗黑模式。
*   **后端服务/API**：Next.js API Routes (Server Actions + Route Handlers)。
*   **数据库引擎与ORM**：PostgreSQL 分布式/云原生数据库，Drizzle ORM。
*   **身份鉴权**：Better-Auth（支持邮箱密码、第三方授权）。
*   **支付与交易**：Stripe 订阅/内购系统，结合自定义支付宝/微信支付网关。
*   **图像存储**：AWS S3 或 Cloudflare R2 / 阿里云 OSS 对象存储。
*   **队列与异步任务**：支持异步执行长耗时 AI 生图 API。

---

## 2. 网站界面设计 (UI/UX)

基于现代化 SaaS 风格设计，包含深浅色主题切换。

### 2.1 整体布局
*   **Header (顶部导航)**：Logo、核心功能菜单（AI生图工作台、作品画廊、价格方案）、积分余额显示、用户个人中心下拉菜单、主题切换按钮。
*   **Footer (底部信息)**：版权信息、隐私政策、服务条款、联系方式。
*   **主要交互范式**：响应式布局，侧边栏用于功能/参数控制（如左侧），主视觉区用于图像预览与生成结果展示（如中右侧）。

### 2.2 核心页面
1.  **Landing Page (着陆页)**：说明系统解决的痛点（免摄影师、快速出图、鞋类电商定制），展示一键生成的前后对比，并包含显眼的 CTA 按钮引导注册和购买。
2.  **Auth Pages (认证页面)**：通过 Better-Auth 提供的简洁登录框，支持账号密码+常用三方登录。
3.  **Workspace (AI生图控制台)**：
    *   **上传区**：拖拽上传原商品图组件，具备清晰的区域高亮反馈。
    *   **参数配置侧边栏**：平台选择（TEMU/Shopee等预设）、商品分类（限定词选择）、场景/风格定制输入框、尺寸和质量选择、高级生图提示词（Prompt）补充项。
    *   **操作与反馈**：醒目的【立即生成 (消耗10积分)】按钮。
    *   **生图结果区**：骨架屏加载动画，生成完成后展示多宫格缩略图，支持大图无缝预览、局部重新生成和一键下载至本地。
4.  **Gallery (我的作品/图库)**：瀑布流或网格展示历史生成图片。筛选器包含：时间、状态（已生成/失败）、使用预设等。支持多选下载、删除、回收站恢复等操作。
5.  **Pricing & Billing (定价与充值)**：直观的价格卡片展示包月/年订阅和积分补给包，提供明显的支付入口，以及详细的充值/消耗记录列表。

---

## 3. 用户功能设计

*   **注册与登录**：支持多方式（电话、微信、QQ、邮箱）注册登录（Better-Auth）。
*   **账户管理**：
    *   显示个人资料。
    *   实时显示积分余额。1元=20积分（有效期一年）。
*   **核心图文生成 (AI Pipeline)**：
    *   上传商品图：用户上传商户自拍的白底商品图片/场景图。
    *   选择电商平台：不同平台带不同的固定系统提示词（System Prompts）前缀/后缀，确保合规。
    *   定制生成参数：选择图片尺寸比例、生成质量参数等。系统基于输入生成完整的 Prompt 并发送到 AI API (Stable Diffusion/Midjourney 等)。
    *   异步状态：由于生图需几秒至数分钟，界面提供进度条与状态通知，防止阻塞。生成一张直接扣除 10 积分（不足时自动中断并提示充值）。
*   **历史与资产管理**：
    *   图片预览、下载（本地永久保存）、删除放入回收站、从回收站恢复、永久删除。
    *   搜索与排序：按平台、时间、图集进行快速定位查找。
*   **消费与交易账单**：
    *   查看积分余额。
    *   订阅包月/包年/包季度服务或零散购买积分。
    *   查看每笔消耗记录表（生图扣减）和充值流水表。当积分不足但图片已生成过，依然允许自由无限次下载。

---

## 4. 后台管理端功能设计 (Admin Dashboard)

使用独立的 `/admin` 路由（需要管理员角色权限访问）。

1.  **Dashboard 概览**：数据大盘显示今日新增用户数、生图API调用总次数、总充值流水金额、系统报错告警信息。
2.  **User Management (用户管理)**：查看所有注册用户详情、其当前积分余额；支持人工拉黑用户、冻结账户、手工发放/扣除积分补偿。
3.  **Generation Logs (生图任务管理)**：查看平台上所有的生图任务流（用于巡检图片质量与合法合规度）、耗时统计，以及生图失败的问题排查日志。
4.  **Order & Finance (订单与财务)**：充值订单管理，可以查看全部的支付流水，可给订单修改状态（如果发生回调丢失等情况可以手动补单）。
5.  **Prompt & Platform Config (AI模板配置表)**：
    *   管理不同电商平台（TEMU等）对应的强制预设与推荐提示词。
    *   支持热更新提示词模板。
    *   支持切换底层的模型 API 接口渠道（例如一键从 DALL-E 切换为阿里万象以应对故障或成本控制）。

---

## 5. 数据库设计 (Drizzle + PostgreSQL)

以下为核心数据表与关联逻辑的大纲，适用于 Drizzle/Prisma 进行 Schema 定义。

### `users` (用户表 - Better Auth 提供基础，扩展业务字段)
*   `id` (PK, String)
*   `name`, `email`, `emailVerified`, `image` 等基础鉴权字段
*   `phone`, `wechat_id`, `qq_id` (拓展登录支持)
*   `role` (Enum: USER, ADMIN)
*   `points_balance` (Int, default 0, 用户的当前积分余额)
*   `subscription_tier` (Enum: FREE, MONTHLY, YEARLY 等)
*   `createdAt`, `updatedAt`

### `point_transactions` (积分流水明细表)
*   `id` (PK, String)
*   `user_id` (FK -> users)
*   `amount` (Int, 正数为充值/奖励，负数为生图耗费)
*   `type` (Enum: RECHARGE, GENERATE_COST, REFUND, EXPIRED)
*   `related_order_id` (可选, 关联充值订单)
*   `related_task_id` (可选, 关联生图任务)
*   `description` (String, 如 "10积分兑换生存商品图")
*   `expiresAt` (充值获得的积分过期时间)
*   `createdAt`

### `orders` (充值订单与流水表)
*   `id` (PK, String)
*   `user_id` (FK -> users)
*   `status` (Enum: PENDING, PAID, FAILED)
*   `payment_method` (Enum: STRIPE, ALIPAY, WECHAT)
*   `amount_cents` (Int, 实际支付的法币金额，例如分为单位)
*   `plan_type` (String, 订阅计划或散装积分包)
*   `external_transaction_id` (String, 支付网关返回的序列号)
*   `createdAt`, `paidAt`

### `image_tasks` (生成任务表 - 聚合商品、配置与结果)
*   `id` (PK, String)
*   `user_id` (FK -> users)
*   `status` (Enum: PENDING, PROCESSING, COMPLETED, FAILED) 
*   `platform` (String, e.g. "TEMU", "SHOPEE")
*   `prompt_payload` (JSON, 发送给 AI 接口的最终参数集)
*   `original_image_url` (String, 用户上传的参考原图OSS URL)
*   `cost_points` (Int, 本次消耗了多少积分, 默认10)
*   `ai_provider` (String, e.g. "DALL-E", "Tencent")
*   `error_message` (Text, 若失败的报错信息)
*   `createdAt`, `completedAt`, `deletedAt` (软删除标志位)

### `generated_images` (生成的图片资源表)
(一张任务可能对应产生多张变体图片 1-to-N 关系)
*   `id` (PK, String)
*   `task_id` (FK -> image_tasks)
*   `user_id` (FK -> users, 冗余设计方便快速查询画廊)
*   `image_url` (String, 生成的图片 OSS URL)
*   `width`, `height` (Int)
*   `is_favorited` (Boolean, 是否在画廊被收藏)
*   `is_deleted` (Boolean, 回收站逻辑支持)
*   `createdAt`

---

## 6. 图像存储与网络设计

考虑到图像可能长期存在占用大量网盘和带宽，采取对象存储(OSS)方案构建分离的资源体系。

1.  **存储媒介选型**：AWS S3, Cloudflare R2 (推荐，流出带宽成本为0，利于大量下载)，或者阿里云 OSS (若面向国内高速访问)。
2.  **生命周期与安全性**：
    *   **上传流程**：采用 `Presigned URL`（预签名URL）。前端向 Next.js 请求一个临时的可写 URL，拿到后客户端直接把大文件推给 S3。减轻 Next.js 服务器的宽带压力。
    *   **CDN 缓存分发**：所有的 OSS 资源挂载在统一的独立域名下（如 `cdn.yourdomain.com`），经过 Cloudflare CDN 缓存加速，提高海外商家的预览图渲染速度。
3.  **隐私保护**：商家的原始未发品图具有商品保密性。图片虽然公开在 CDN，但路径依赖高强度的 UUID，难以枚举。可对敏感需求设置带签名的资源访问（有过期时间的 Token 化 URL 访问机制）。

---

## 总结

此系统架构结合了 Next.js 全栈服务端渲染特性和数据库高效管理能力，针对 **"一键上传 -> 配置提示词模板 -> 调用 AI API 处理 -> 回传并对象存储托管 -> 积分扣款与账单生命周期"** 服务链路进行了最顺滑的架构设计。

通过严格遵循该架构说明，各种大模型代码生成器（Cursor/Cline 等）可以很快速、精准地在 `startfast-free` 的基础上补全这套 SaaS 系统的全部数据表、路由和服务代码。
