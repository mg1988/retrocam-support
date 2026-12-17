/* ==========================================================================
   Retro Cam — 5-Language Internationalization (zh-CN, zh-TW, en, ja, ko)
   ========================================================================== */

(function () {
  const SUPPORTED_LANGS = ["zh-CN", "zh-TW", "en", "ja", "ko"];
  const LANG_LABELS = {
    "zh-CN": "简体中文",
    "zh-TW": "繁體中文",
    "en": "English",
    "ja": "日本語",
    "ko": "한국어"
  };

  const TRANSLATIONS = {
    "zh-CN": {
      "meta.home.title": "Retro Cam — 复古胶片与拍立得暗房相机",
      "meta.home.desc": "7 款照片级复古实体相机、真实化学显影拍立得、3D 翻门胶片暗盒与 100% 本地隐私处理。一次买断，重拾按下快门的仪式感。",
      "meta.privacy.title": "隐私政策 — Retro Cam",
      "meta.privacy.desc": "Retro Cam 坚持零数据收集、零广告追踪、100% 本地离线冲洗。了解我们如何保护您的照片与隐私。",
      "meta.support.title": "技术支持与常见问题 — Retro Cam",
      "meta.support.desc": "获取 Retro Cam 使用帮助、权限设置、Pro 恢复购买、胶片玩法指南与直接联系开发者方式。",

      "nav.cameras": "相机库",
      "nav.gallery": "显影画廊",
      "nav.craft": "暗房工艺",
      "nav.support": "技术支持",
      "nav.privacy": "隐私政策",
      "nav.download": "App Store 下载",

      "hero.eyebrow": "iOS 复古胶片 · 7 款传奇机身",
      "hero.title": "在快门落下之前，\n留住正在褪色的日落",
      "hero.subtitle": "将 7 台照片级复古相机装进口袋。旋转镜头环变焦、打开 3D 胶片暗盒换卷、看着拍立得在指尖缓缓显影——所有冲洗 100% 在本地完成。",
      "hero.cta.download": "在 App Store 获取",
      "hero.cta.explore": "探索 7 款机身",
      "hero.meta": "支持 iOS 17+ · 免费起步 · 一次买断无订阅陷阱 · 零数据收集",
      "hero.fan.hint": "左右滑动或点击两侧相机切换机身",

      "badge.free": "FREE",
      "badge.pro": "PRO",

      "cam.polaroid.name": "奶油拍立得 · Instax Mini",
      "cam.polaroid.spec": "即时显影相纸 · 擦雾显影仪式 · 冰蓝旋转变焦环",
      "cam.canon.name": "佳能 IXUS 85 IS · CCD",
      "cam.canon.spec": "千禧年金属 CCD 质感 · 6 档 3D 滚花模式转盘 · 日期钢印",
      "cam.fuji.name": "富士 X100V · 经典旁轴",
      "cam.fuji.spec": "23/35/50mm 数码增距 · 经典负片与胶片模拟仓",
      "cam.leica.name": "徕卡 M6 · 黑漆黄铜",
      "cam.leica.spec": "35/50/75mm 旁轴框线 · 德系高反差人文色彩",
      "cam.olympus.name": "奥林巴斯 µ-II · 胶囊胶片",
      "cam.olympus.spec": "35mm f/2.8 黄金定焦 · 街头抓拍与通透闪光质感",
      "cam.ricoh.name": "理光 GR IIIx · 街拍利器",
      "cam.ricoh.spec": "28/35/50mm 裁切焦段 · 高对比黑白与正片负冲",
      "cam.hasselblad.name": "哈苏 500C/M · 中画幅",
      "cam.hasselblad.spec": "蔡司 80mm 中画幅方画幅 · A12 胶片后背暗仓",

      "gallery.kicker": "INSTANT DARKROOM",
      "gallery.title": "晾在麻绳上的显影记忆",
      "gallery.desc": "按下快门后，相纸从顶部吐片槽缓缓滑出。轻点下方任意一张未显影相纸，体验化学显影从雾面到明晰的瞬间。",
      "gallery.mist": "轻点显影",
      "gallery.cap1": "午后咖啡桌",
      "gallery.cap2": "窗台打盹的猫",
      "gallery.cap3": "金色落日街角",
      "gallery.cap4": "暗房柔光人像",
      "gallery.developAll": "一键全部显影",
      "gallery.resetMist": "重新蒙上显影雾",

      "craft.kicker": "TACTILE CRAFTSMANSHIP",
      "craft.title": "把暗房的物理触感，搬进每一帧画面",
      "craft.desc": "不是冷冰冰的参数滑条，而是可旋转的金属镜头环、可翻开的 3D 胶片暗盒与真实光学特征。",
      "craft.c1.tag": "3D FILM CHAMBER",
      "craft.c1.title": "翻开 3D 胶片暗盒换卷",
      "craft.c1.desc": "左侧铰链 3D 翻门打开压铸铝胶片仓，自由更换 35mm 胶卷、拍立得相纸与复古插画边框。",
      "craft.c2.tag": "OPTICAL LENSES",
      "craft.c2.title": "可换镜头与光学物理特性",
      "craft.c2.desc": "内置黑柔滤镜、星芒衍射、移轴焦带、鱼眼与针孔暗角，实时在圆形取景窗内预览真实光学质感。",
      "craft.c3.tag": "CREATIVE LAB",
      "craft.c3.title": "双重曝光、漏光与贴纸工坊",
      "craft.c3.desc": "支持梦幻双曝、棱镜彩虹、时间胶囊封存以及智能抠图贴纸，让每一张成片都像手工冲洗的孤品。",

      "features.kicker": "DESIGNED FOR PHOTOGRAPHERS",
      "features.title": "克制、细腻、无打扰的拍摄体验",
      "features.desc": "每个交互细节都以真实相机为蓝本打磨，打开即拍，零广告弹窗。",
      "features.f1.title": "真实机械声学与触感",
      "features.f1.desc": "镜头旋转棘轮「咔咔」声、快门释放与胶片仓门阻尼震动，闭着眼也能感受到机械质感。",
      "features.f2.title": "桌面小组件与晾片墙",
      "features.f2.desc": "把刚冲洗好的拍立得直接钉在 iOS 主屏幕小组件与麻绳相册墙上，重温每天的微光时刻。",
      "features.f3.title": "导入本地照片二次冲洗",
      "features.f3.desc": "不只是实时拍摄，相册里的旧照片也能随时导入暗房，套用胶片色调、相纸画幅与日期钢印。",
      "features.f4.title": "36 格胶卷仪式模式",
      "features.f4.desc": "可选开启 36 张限额胶卷与时间胶囊模式，拍满一卷再统一冲洗，找回等待的惊喜感。",
      "features.f5.title": "ProRAW 与纯净原图",
      "features.f5.desc": "面向进阶创作者提供 ProRAW 采集、峰值对焦辅助与可调滤镜强度，细节保留完整。",
      "features.f6.title": "全离线本地冲洗引擎",
      "features.f6.desc": "基于 Metal 着色器实时渲染，不上传云端、无需注册账号，飞机模式也能畅快拍摄。",

      "pro.title": "一次买断，永久收藏整间暗房",
      "pro.desc": "免费版即可无限使用奶油拍立得与佳能 IXUS CCD。升级 Retro Cam Pro 仅需一次买断，告别按月续费焦虑。",
      "pro.p1": "解锁全部 7 款传奇相机机身",
      "pro.p2": "全部 35mm 胶片与相纸边框",
      "pro.p3": "可换光学镜头与漏光预设",
      "pro.p4": "无限胶卷与未来新增机身",
      "pro.cta": "前往 App Store 了解",

      "privacyStrip.title": "你的照片，只属于你自己的设备",
      "privacyStrip.desc": "Retro Cam 遵循 Apple 隐私清单规范：零用户追踪、零第三方分析 SDK、零云端上传，所有图像处理 100% 本地完成。",
      "privacyStrip.link": "阅读完整隐私政策",

      "footer.tagline": "把经典胶片相机的机械温度装进口袋。",
      "footer.rights": "© 2026 Retro Cam. 保留所有权利。",

      // Privacy Page
      "privacy.kicker": "PRIVACY POLICY",
      "privacy.title": "隐私政策",
      "privacy.subtitle": "我们像珍视底片一样珍视您的隐私。Retro Cam 是一款 100% 本地运行的离线相机应用。",
      "privacy.updated": "最后更新：2026 年 12 月 17 日",
      "privacy.version": "适用版本：Retro Cam iOS 1.0+",
      "privacy.p1.t": "零数据收集",
      "privacy.p1.d": "不收集姓名、邮箱、定位或任何个人身份信息",
      "privacy.p2.t": "零广告与追踪",
      "privacy.p2.d": "无第三方广告 SDK，无跨应用追踪（NSPrivacyTracking = false）",
      "privacy.p3.t": "100% 本地冲洗",
      "privacy.p3.d": "所有拍摄、滤镜渲染与贴纸抠图均在您的 iPhone 本地完成",

      "privacy.s1.h": "1. 我们不收集任何个人数据",
      "privacy.s1.p": "根据 Retro Cam 提交给 Apple App Store 的官方隐私清单（PrivacyInfo.xcprivacy），本应用不收集、不存储、不传输也不出售您的任何个人数据、照片内容、设备标识符或使用分析日志。您无需注册账号即可使用全部功能。",
      "privacy.s2.h": "2. 设备权限说明",
      "privacy.s2.p": "为实现核心拍摄与暗房冲洗功能，Retro Cam 仅在您主动触发时请求以下系统权限：",
      "privacy.s2.li1": "相机权限：仅用于实时取景器预览与按下快门拍摄照片，画面数据绝不离开您的设备。",
      "privacy.s2.li2": "相册权限：仅用于在您导入旧照片进行暗房冲洗，或将成片保存到系统相册时读取/写入您指定的图片。",
      "privacy.s3.h": "3. 本地存储与系统 API 使用",
      "privacy.s3.p": "应用仅在设备本地使用 Apple 标准 UserDefaults（记录您的常用相机、滤镜、音效等偏好设置）以及本地文件时间戳（用于排列相册墙与胶卷显影进度）。这些数据仅保留在您的设备本地，卸载应用即随之清除。",
      "privacy.s4.h": "4. 应用内购买（StoreKit 2）",
      "privacy.s4.p": "Retro Cam Pro 的一次买断与「恢复购买」完全通过 Apple 原生 StoreKit 2 结算系统处理。我们无法访问、也不会接触您的 Apple ID、银行卡或任何支付敏感信息。",
      "privacy.s5.h": "5. 联系我们",
      "privacy.s5.p": "如果您对本隐私政策有任何疑问或建议，欢迎随时通过邮件联系我们：genweimi@gmail.com。",

      // Support Page
      "support.kicker": "TECHNICAL SUPPORT",
      "support.title": "技术支持与帮助中心",
      "support.subtitle": "遇到使用问题、购买疑问，或想分享您的胶片作品与新机型建议？我们随时为您提供协助。",
      "support.c1.t": "邮件支持",
      "support.c1.d": "发送问题详情、设备型号与 iOS 版本，我们通常会在 24 小时内回复。",
      "support.c1.btn": "发送邮件",
      "support.c1.copy": "复制邮箱",
      "support.c2.t": "X (Twitter) 动态",
      "support.c2.d": "关注 @hellowmoji 获取新相机机身预告、更新日志与暗房拍摄技巧。",
      "support.c2.btn": "访问 X 主页",
      "support.c3.t": "摄影交流社区",
      "support.c3.d": "加入 Facebook Retro Cam 胶片同好群组，晒出你的拍立得与 35mm 作品。",
      "support.c3.btn": "加入社区",

      "support.faq.title": "常见问题解答 (FAQ)",
      "support.q1": "如何恢复已购买的 Retro Cam Pro？",
      "support.a1": "请确保您的设备已登录购买时使用的同一个 Apple ID，打开 Retro Cam → 进入「设置」或点击任意 Pro 相机进入解锁页 → 点击底部「恢复购买」即可立即同步您的永久买断权益，不会重复扣费。",
      "support.q2": "为什么拍完的照片没有出现在系统相册里？",
      "support.a2": "请前往 iPhone「设置 → 隐私与安全性 → 照片 → Retro Cam」，确认已授予「添加照片」或「完全访问」权限。所有成片也会同时保存在 App 内部的暗房相册墙中，随时可以重新导出。",
      "support.q3": "如何更换相机型号或打开 3D 胶片暗盒？",
      "support.a3": "点击拍摄页右下角的小相机图标即可唤出三相机扇形轮播，左右滑动或点击两侧相机即可切换 7 款机身；点击机身顶部的胶片仓键或侧边胶片圆钮即可 3D 翻门更换胶卷、相纸与边框。",
      "support.q4": "如何调节焦距、切换前后镜头或查看按键标注？",
      "support.a4": "手指沿相机镜头外环顺/逆时针旋转即可平滑变焦；双击圆形取景镜片可快速翻转前后镜头；点击画面左下角「标注」按钮可随时展开或收起当前机型的全部实体按键说明。",
      "support.q5": "Retro Cam 支持哪些设备与系统版本？",
      "support.a5": "支持运行 iOS 17.0 及以上系统的 iPhone 设备。ProRAW 拍摄功能需搭配支持 Apple ProRAW 的 Pro 系列机型使用。",
      "toast.copied": "已复制支持邮箱：genweimi@gmail.com"
    },

    "zh-TW": {
      "meta.home.title": "Retro Cam — 復古底片與拍立得暗房相機",
      "meta.home.desc": "7 款照片級復古實體相機、真實化學顯影拍立得、3D 翻門底片暗盒與 100% 本地隱私處理。一次買斷，重拾按下快門的儀式感。",
      "meta.privacy.title": "隱私權政策 — Retro Cam",
      "meta.privacy.desc": "Retro Cam 堅持零資料收集、零廣告追蹤、100% 本地離線沖洗。了解我們如何保護您的照片與隱私。",
      "meta.support.title": "技術支援與常見問題 — Retro Cam",
      "meta.support.desc": "獲取 Retro Cam 使用幫助、權限設定、Pro 恢復購買、底片玩法指南與直接聯繫開發者方式。",

      "nav.cameras": "相機庫",
      "nav.gallery": "顯影畫廊",
      "nav.craft": "暗房工藝",
      "nav.support": "技術支援",
      "nav.privacy": "隱私權政策",
      "nav.download": "App Store 下載",

      "hero.eyebrow": "iOS 復古底片 · 7 款傳奇機身",
      "hero.title": "在快門落下之前，\n留住正在褪色的日落",
      "hero.subtitle": "將 7 台照片級復古相機裝進口袋。旋轉鏡頭環變焦、打開 3D 底片暗盒換捲、看著拍立得在指尖緩緩顯影——所有沖洗 100% 在本地完成。",
      "hero.cta.download": "在 App Store 獲取",
      "hero.cta.explore": "探索 7 款機身",
      "hero.meta": "支援 iOS 17+ · 免費起步 · 一次買斷無訂閱陷阱 · 零資料收集",
      "hero.fan.hint": "左右滑動或點擊兩側相機切換機身",

      "badge.free": "FREE",
      "badge.pro": "PRO",

      "cam.polaroid.name": "奶油拍立得 · Instax Mini",
      "cam.polaroid.spec": "即時顯影相紙 · 擦霧顯影儀式 · 冰藍旋轉變焦環",
      "cam.canon.name": "佳能 IXUS 85 IS · CCD",
      "cam.canon.spec": "千禧年金屬 CCD 質感 · 6 檔 3D 滾花模式轉盤 · 日期鋼印",
      "cam.fuji.name": "富士 X100V · 經典旁軸",
      "cam.fuji.spec": "23/35/50mm 數位增距 · 經典負片與底片模擬倉",
      "cam.leica.name": "徠卡 M6 · 黑漆黃銅",
      "cam.leica.spec": "35/50/75mm 旁軸框線 · 德系高反差人文色彩",
      "cam.olympus.name": "奧林巴斯 µ-II · 膠囊底片",
      "cam.olympus.spec": "35mm f/2.8 黃金定焦 · 街頭抓拍與通透閃光質感",
      "cam.ricoh.name": "理光 GR IIIx · 街拍利器",
      "cam.ricoh.spec": "28/35/50mm 裁切焦段 · 高對比黑白與正片負沖",
      "cam.hasselblad.name": "哈蘇 500C/M · 中片幅",
      "cam.hasselblad.spec": "蔡司 80mm 中片幅方畫幅 · A12 底片後背暗倉",

      "gallery.kicker": "INSTANT DARKROOM",
      "gallery.title": "晾在麻繩上的顯影記憶",
      "gallery.desc": "按下快門後，相紙從頂部吐片槽緩緩滑出。輕點下方任意一張未顯影相紙，體驗化學顯影從霧面到明晰的瞬間。",
      "gallery.mist": "輕點顯影",
      "gallery.cap1": "午後咖啡桌",
      "gallery.cap2": "窗台打盹的貓",
      "gallery.cap3": "金色落日街角",
      "gallery.cap4": "暗房柔光人像",
      "gallery.developAll": "一鍵全部顯影",
      "gallery.resetMist": "重新蒙上顯影霧",

      "craft.kicker": "TACTILE CRAFTSMANSHIP",
      "craft.title": "把暗房的物理觸感，搬進每一幀畫面",
      "craft.desc": "不是冷冰冰的參數滑條，而是可旋轉的金屬鏡頭環、可翻開的 3D 底片暗盒與真實光學特徵。",
      "craft.c1.tag": "3D FILM CHAMBER",
      "craft.c1.title": "翻開 3D 底片暗盒換捲",
      "craft.c1.desc": "左側鉸鏈 3D 翻門打開壓鑄鋁底片倉，自由更換 35mm 底片、拍立得相紙與復古插畫邊框。",
      "craft.c2.tag": "OPTICAL LENSES",
      "craft.c2.title": "可換鏡頭與光學物理特性",
      "craft.c2.desc": "內建黑柔濾鏡、星芒繞射、移軸焦帶、魚眼與針孔暗角，即時在圓形觀景窗內預覽真實光學質感。",
      "craft.c3.tag": "CREATIVE LAB",
      "craft.c3.title": "雙重曝光、漏光與貼紙工坊",
      "craft.c3.desc": "支援夢幻雙曝、稜鏡彩虹、時間膠囊封存以及智慧去背貼紙，讓每一張成片都像手工沖洗的孤品。",

      "features.kicker": "DESIGNED FOR PHOTOGRAPHERS",
      "features.title": "克制、細膩、無打擾的拍攝體驗",
      "features.desc": "每個互動細節都以真實相機為藍本打磨，打開即拍，零廣告彈窗。",
      "features.f1.title": "真實機械聲學與觸感",
      "features.f1.desc": "鏡頭旋轉棘輪「咔咔」聲、快門釋放與底片倉門阻尼震動，閉著眼也能感受到機械質感。",
      "features.f2.title": "桌面小工具與晾片牆",
      "features.f2.desc": "把剛沖洗好的拍立得直接釘在 iOS 主畫面小工具與麻繩相簿牆上，重溫每天的微光時刻。",
      "features.f3.title": "匯入本地照片二次沖洗",
      "features.f3.desc": "不只是即時拍攝，相簿裡的舊照片也能隨時匯入暗房，套用底片色調、相紙畫幅與日期鋼印。",
      "features.f4.title": "36 格底片儀式模式",
      "features.f4.desc": "可選開啟 36 張限額底片與時間膠囊模式，拍滿一捲再統一沖洗，找回等待的驚喜感。",
      "features.f5.title": "ProRAW 與純淨原圖",
      "features.f5.desc": "面向進階創作者提供 ProRAW 採集、峰值對焦輔助與可調濾鏡強度，細節保留完整。",
      "features.f6.title": "全離線本地沖洗引擎",
      "features.f6.desc": "基於 Metal 著色器即時渲染，不上傳雲端、無需註冊帳號，飛航模式也能暢快拍攝。",

      "pro.title": "一次買斷，永久收藏整間暗房",
      "pro.desc": "免費版即可無限使用奶油拍立得與佳能 IXUS CCD。升級 Retro Cam Pro 僅需一次買斷，告別按月續費焦慮。",
      "pro.p1": "解鎖全部 7 款傳奇相機機身",
      "pro.p2": "全部 35mm 底片與相紙邊框",
      "pro.p3": "可換光學鏡頭與漏光預設",
      "pro.p4": "無限底片與未來新增機身",
      "pro.cta": "前往 App Store 了解",

      "privacyStrip.title": "你的照片，只屬於你自己的裝置",
      "privacyStrip.desc": "Retro Cam 遵循 Apple 隱私清單規範：零用戶追蹤、零第三方分析 SDK、零雲端上傳，所有影像處理 100% 本地完成。",
      "privacyStrip.link": "閱讀完整隱私權政策",

      "footer.tagline": "把經典底片相機的機械溫度裝進口袋。",
      "footer.rights": "© 2026 Retro Cam. 保留所有權利。",

      "privacy.kicker": "PRIVACY POLICY",
      "privacy.title": "隱私權政策",
      "privacy.subtitle": "我們像珍視底片一樣珍視您的隱私。Retro Cam 是一款 100% 本地運行的離線相機應用。",
      "privacy.updated": "最後更新：2026 年 12 月 17 日",
      "privacy.version": "適用版本：Retro Cam iOS 1.0+",
      "privacy.p1.t": "零資料收集",
      "privacy.p1.d": "不收集姓名、信箱、定位或任何個人識別資訊",
      "privacy.p2.t": "零廣告與追蹤",
      "privacy.p2.d": "無第三方廣告 SDK，無跨應用追蹤（NSPrivacyTracking = false）",
      "privacy.p3.t": "100% 本地沖洗",
      "privacy.p3.d": "所有拍攝、濾鏡渲染與貼紙去背均在您的 iPhone 本地完成",

      "privacy.s1.h": "1. 我們不收集任何個人資料",
      "privacy.s1.p": "根據 Retro Cam 提交給 Apple App Store 的官方隱私清單（PrivacyInfo.xcprivacy），本應用不收集、不儲存、不傳輸也不出售您的任何個人資料、照片內容、裝置識別碼或使用分析日誌。您無需註冊帳號即可使用全部功能。",
      "privacy.s2.h": "2. 裝置權限說明",
      "privacy.s2.p": "為實現核心拍攝與暗房沖洗功能，Retro Cam 僅在您主動觸發時請求以下系統權限：",
      "privacy.s2.li1": "相機權限：僅用於即時觀景器預覽與按下快門拍攝照片，畫面資料絕不離開您的裝置。",
      "privacy.s2.li2": "相簿權限：僅用於在您匯入舊照片進行暗房沖洗，或將成片儲存至系統相簿時讀取／寫入您指定的圖片。",
      "privacy.s3.h": "3. 本地儲存與系統 API 使用",
      "privacy.s3.p": "應用僅在裝置本地使用 Apple 標準 UserDefaults（記錄您的常用相機、濾鏡、音效等偏好設定）以及本地檔案時間戳記（用於排列相簿牆與底片顯影進度）。這些資料僅保留在您的裝置本地，解除安裝即隨之清除。",
      "privacy.s4.h": "4. 應用程式內購買（StoreKit 2）",
      "privacy.s4.p": "Retro Cam Pro 的一次買斷與「恢復購買」完全透過 Apple 原生 StoreKit 2 結算系統處理。我們無法存取、也不會接觸您的 Apple ID、銀行卡或任何付款敏感資訊。",
      "privacy.s5.h": "5. 聯繫我們",
      "privacy.s5.p": "如果您對本隱私權政策有任何疑問或建議，歡迎隨時透過電子郵件聯繫我們：genweimi@gmail.com。",

      "support.kicker": "TECHNICAL SUPPORT",
      "support.title": "技術支援與幫助中心",
      "support.subtitle": "遇到使用問題、購買疑問，或想分享您的底片作品與新機型建議？我們隨時為您提供協助。",
      "support.c1.t": "電子郵件支援",
      "support.c1.d": "傳送問題詳情、裝置型號與 iOS 版本，我們通常會在 24 小時內回覆。",
      "support.c1.btn": "傳送郵件",
      "support.c1.copy": "複製信箱",
      "support.c2.t": "X (Twitter) 動態",
      "support.c2.d": "追蹤 @hellowmoji 獲取新相機機身預告、更新日誌與暗房拍攝技巧。",
      "support.c2.btn": "造訪 X 主頁",
      "support.c3.t": "攝影交流社群",
      "support.c3.d": "加入 Facebook Retro Cam 底片同好群組，分享你的拍立得與 35mm 作品。",
      "support.c3.btn": "加入社群",

      "support.faq.title": "常見問題解答 (FAQ)",
      "support.q1": "如何恢復已購買的 Retro Cam Pro？",
      "support.a1": "請確認您的裝置已登入購買時使用的同一個 Apple ID，開啟 Retro Cam → 進入「設定」或點擊任意 Pro 相機進入解鎖頁 → 點擊底部「恢復購買」即可立即同步您的永久買斷權益，不會重複扣款。",
      "support.q2": "為什麼拍完的照片沒有出現在系統相簿裡？",
      "support.a2": "請前往 iPhone「設定 → 隱私權與安全性 → 照片 → Retro Cam」，確認已授予「加入照片」或「完整取用」權限。所有成片也會同時儲存在 App 內部的暗房相簿牆中，隨時可以重新匯出。",
      "support.q3": "如何更換相機型號或打開 3D 底片暗盒？",
      "support.a3": "點擊拍攝頁右下角的小相機圖示即可喚出三相機扇形輪播，左右滑動或點擊兩側相機即可切換 7 款機身；點擊機身頂部的底片倉鍵或側邊底片圓鈕即可 3D 翻門更換底片、相紙與邊框。",
      "support.q4": "如何調整焦距、切換前後鏡頭或查看按鍵標註？",
      "support.a4": "手指沿相機鏡頭外環順／逆時針旋轉即可平滑變焦；雙擊圓形觀景鏡片可快速翻轉前後鏡頭；點擊畫面左下角「標註」按鈕可隨時展開或收起當前機型的全部實體按鍵說明。",
      "support.q5": "Retro Cam 支援哪些裝置與系統版本？",
      "support.a5": "支援運行 iOS 17.0 及以上系統的 iPhone 裝置。ProRAW 拍攝功能需搭配支援 Apple ProRAW 的 Pro 系列機型使用。",
      "toast.copied": "已複製支援信箱：genweimi@gmail.com"
    },

    "en": {
      "meta.home.title": "Retro Cam — Analog Film & Instant Polaroid Darkroom Camera",
      "meta.home.desc": "7 photorealistic vintage cameras, real chemical-developing Polaroids, a 3D hinged film chamber, and 100% on-device privacy. One-time buyout, zero subscriptions.",
      "meta.privacy.title": "Privacy Policy — Retro Cam",
      "meta.privacy.desc": "Retro Cam collects zero personal data, uses zero ad trackers, and develops every frame 100% on-device.",
      "meta.support.title": "Support & FAQ — Retro Cam",
      "meta.support.desc": "Get help with Retro Cam, restore Pro purchases, configure permissions, explore film tips, or contact the developer directly.",

      "nav.cameras": "Cameras",
      "nav.gallery": "Gallery",
      "nav.craft": "Darkroom",
      "nav.support": "Support",
      "nav.privacy": "Privacy",
      "nav.download": "Get on App Store",

      "hero.eyebrow": "iOS Analog Camera · 7 Iconic Bodies",
      "hero.title": "Keep this sunset\nbefore it fades",
      "hero.subtitle": "Carry seven photorealistic vintage cameras in your pocket. Turn the tactile zoom ring, swing open the 3D film chamber, and watch instant prints develop in your hands—100% on-device.",
      "hero.cta.download": "Download on App Store",
      "hero.cta.explore": "Explore 7 Cameras",
      "hero.meta": "iOS 17+ · Free to start · One-time Pro buyout · Zero data collection",
      "hero.fan.hint": "Swipe or tap adjacent cameras to switch bodies",

      "badge.free": "FREE",
      "badge.pro": "PRO",

      "cam.polaroid.name": "Cream Polaroid · Instax Mini",
      "cam.polaroid.spec": "Instant developing prints · Wipe-the-mist ritual · Ice-blue zoom ring",
      "cam.canon.name": "Canon IXUS 85 IS · CCD",
      "cam.canon.spec": "Y2K metallic CCD warmth · 6-mode 3D knurled dial · Classic date stamp",
      "cam.fuji.name": "Fujifilm X100V · Rangefinder",
      "cam.fuji.spec": "23/35/50mm digital teleconverter · Classic Negative film simulations",
      "cam.leica.name": "Leica M6 · Black Paint Brass",
      "cam.leica.spec": "35/50/75mm framelines · High-contrast editorial monochrome & color",
      "cam.olympus.name": "Olympus µ-II · Pocket 35mm",
      "cam.olympus.spec": "35mm f/2.8 cult prime · Crisp street flash & effortless candid tones",
      "cam.ricoh.name": "Ricoh GR IIIx · Street Snap",
      "cam.ricoh.spec": "28/35/50mm crop modes · Deep high-contrast B&W and positive film",
      "cam.hasselblad.name": "Hasselblad 500C/M · Medium Format",
      "cam.hasselblad.spec": "Carl Zeiss 80mm square frame · A12 medium-format film back",

      "gallery.kicker": "INSTANT DARKROOM",
      "gallery.title": "Memories drying on the clothesline",
      "gallery.desc": "Press the shutter and watch fresh prints slide out of the top slot. Tap any misty print below to watch it chemically develop into rich analog tones.",
      "gallery.mist": "Tap to Develop",
      "gallery.cap1": "Afternoon Café",
      "gallery.cap2": "Sunlit Cat Nap",
      "gallery.cap3": "Golden Hour Street",
      "gallery.cap4": "Soft Studio Light",
      "gallery.developAll": "Develop All Prints",
      "gallery.resetMist": "Re-apply Latent Mist",

      "craft.kicker": "TACTILE CRAFTSMANSHIP",
      "craft.title": "Physical darkroom craft, down to every click",
      "craft.desc": "Forget clinical slider menus. Every dial, lens ring, and film door responds with mechanical sound and haptics.",
      "craft.c1.tag": "3D FILM CHAMBER",
      "craft.c1.title": "Swing open the 3D film door",
      "craft.c1.desc": "Open the hinged aluminum chamber to load 35mm film rolls, instant Polaroid paper stocks, and illustrated borders.",
      "craft.c2.tag": "OPTICAL LENSES",
      "craft.c2.title": "Swappable optical lenses",
      "craft.c2.desc": "Preview Black Mist halation, starlight diffraction, tilt-shift focus bands, fisheye, and pinhole vignettes live in the lens.",
      "craft.c3.tag": "CREATIVE LAB",
      "craft.c3.title": "Double exposure, light leaks & stickers",
      "craft.c3.desc": "Layer dreamy double exposures, prism rainbows, sealed time capsules, and smart cut-out stickers effortlessly.",

      "features.kicker": "DESIGNED FOR PHOTOGRAPHERS",
      "features.title": "Calm, tactile, zero-distraction shooting",
      "features.desc": "Crafted after classic hardware so you can stay present in the moment—zero ads, zero sign-ups.",
      "features.f1.title": "Mechanical sound & haptics",
      "features.f1.desc": "Crisp lens detent clicks, shutter release thumps, and hinged door feedback make every shot feel physical.",
      "features.f2.title": "Home Screen Widgets & Wall",
      "features.f2.desc": "Pin freshly developed Polaroids straight to your iOS Home Screen widget and clothesline gallery.",
      "features.f3.title": "Import & re-develop photos",
      "features.f3.desc": "Bring existing photos from your library into the darkroom for authentic film stocks, borders, and date stamps.",
      "features.f4.title": "36-frame roll & Time Capsule",
      "features.f4.desc": "Enable classic 36-shot rolls or seal a time capsule until the roll finishes to bring back analog anticipation.",
      "features.f5.title": "ProRAW & Pure Original mode",
      "features.f5.desc": "Capture Apple ProRAW with focus peaking and fine-tuned filter intensity when you want maximum dynamic range.",
      "features.f6.title": "100% offline Metal engine",
      "features.f6.desc": "Real-time GPU film rendering with no cloud uploads and no account required—works even in Airplane Mode.",

      "pro.title": "One-time buyout. Keep the whole darkroom forever.",
      "pro.desc": "Shoot unlimited Polaroid and Canon IXUS CCD frames for free. Upgrade to Retro Cam Pro once—no recurring subscription traps.",
      "pro.p1": "All 7 iconic vintage camera bodies",
      "pro.p2": "Full 35mm film stocks & paper borders",
      "pro.p3": "All swappable lenses & light leaks",
      "pro.p4": "Unlimited rolls & future camera drops",
      "pro.cta": "View on App Store",

      "privacyStrip.title": "Your photos never leave your iPhone",
      "privacyStrip.desc": "Backed by Apple's PrivacyInfo manifest: zero tracking, zero analytics SDKs, zero cloud servers. Every pixel is processed locally.",
      "privacyStrip.link": "Read Privacy Policy",

      "footer.tagline": "The mechanical soul of classic film cameras, right in your pocket.",
      "footer.rights": "© 2026 Retro Cam. All rights reserved.",

      "privacy.kicker": "PRIVACY POLICY",
      "privacy.title": "Privacy Policy",
      "privacy.subtitle": "We treat your photos like irreplaceable film negatives. Retro Cam runs 100% offline on your device.",
      "privacy.updated": "Last Updated: December 17, 2026",
      "privacy.version": "Applies to: Retro Cam iOS 1.0+",
      "privacy.p1.t": "Zero Data Collected",
      "privacy.p1.d": "We never collect names, emails, location, or personal identifiers",
      "privacy.p2.t": "Zero Ads or Tracking",
      "privacy.p2.d": "No third-party ad SDKs and no cross-app tracking (NSPrivacyTracking = false)",
      "privacy.p3.t": "100% On-Device",
      "privacy.p3.d": "Every shutter snap, film filter, and sticker cut-out runs locally on your iPhone",

      "privacy.s1.h": "1. Zero Personal Data Collection",
      "privacy.s1.p": "As declared in our official Apple Privacy Manifest (PrivacyInfo.xcprivacy), Retro Cam does not collect, store, transmit, or sell any personal information, photo content, device identifiers, or usage analytics. No account registration is ever required.",
      "privacy.s2.h": "2. Device Permissions",
      "privacy.s2.p": "Retro Cam requests system permissions only when needed for core photography features:",
      "privacy.s2.li1": "Camera Access: Used strictly for live viewfinder preview and capturing photos. Camera frames never leave your device.",
      "privacy.s2.li2": "Photo Library Access: Used only when you choose to import an existing photo into the darkroom or save developed prints to your Apple Photos library.",
      "privacy.s3.h": "3. Local Storage & Apple APIs",
      "privacy.s3.p": "The app uses standard local UserDefaults solely to remember your camera preferences (selected body, film stock, sound/haptics) and local file timestamps to organize your gallery and developing progress. Deleting the app removes all local preferences.",
      "privacy.s4.h": "4. In-App Purchases (StoreKit 2)",
      "privacy.s4.p": "Retro Cam Pro one-time purchases and purchase restoration are processed exclusively by Apple via native StoreKit 2. We never see or have access to your Apple ID or payment details.",
      "privacy.s5.h": "5. Contact Us",
      "privacy.s5.p": "If you have any questions about this Privacy Policy, please reach out anytime at genweimi@gmail.com.",

      "support.kicker": "TECHNICAL SUPPORT",
      "support.title": "Support & Help Center",
      "support.subtitle": "Need help with a feature, restoring Pro, or want to suggest a classic camera body? We're here to help.",
      "support.c1.t": "Email Support",
      "support.c1.d": "Send your question along with your iPhone model and iOS version. We typically respond within 24 hours.",
      "support.c1.btn": "Send Email",
      "support.c1.copy": "Copy Email",
      "support.c2.t": "X (Twitter)",
      "support.c2.d": "Follow @hellowmoji for upcoming camera drops, release notes, and analog darkroom tips.",
      "support.c2.btn": "Visit X Profile",
      "support.c3.t": "Photo Community",
      "support.c3.d": "Join our Facebook Retro Cam group to share your Polaroids, 35mm rolls, and favorite presets.",
      "support.c3.btn": "Join Community",

      "support.faq.title": "Frequently Asked Questions",
      "support.q1": "How do I restore my Retro Cam Pro purchase?",
      "support.a1": "Make sure you're signed into the same Apple ID used for the original purchase. Open Retro Cam → Settings (or tap any Pro camera) → tap \"Restore Purchases\" at the bottom to sync your lifetime access immediately with no extra charge.",
      "support.q2": "Why aren't my photos appearing in Apple Photos?",
      "support.a2": "Open iPhone Settings → Privacy & Security → Photos → Retro Cam and confirm access is set to \"Add Photos Only\" or \"Full Access\". All shots are also safely stored in the in-app Darkroom Gallery for re-export anytime.",
      "support.q3": "How do I switch camera bodies or open the 3D film chamber?",
      "support.a3": "Tap the mini camera icon in the bottom-right corner to open the 3-camera fan carousel and swipe between all 7 models. Tap the top film latch or side film roll button on the body to swing open the 3D film chamber.",
      "support.q4": "How do I zoom, flip the camera, or show button guides?",
      "support.a4": "Rotate your finger along the outer lens ring for smooth optical zoom, double-tap the circular viewfinder lens to flip front/rear cameras, and tap the bottom-left Guide button anytime to toggle hardware callouts.",
      "support.q5": "Which iPhones and iOS versions are supported?",
      "support.a5": "Retro Cam supports iPhones running iOS 17.0 or later. Apple ProRAW capture is available on Pro iPhone models that support ProRAW.",
      "toast.copied": "Support email copied: genweimi@gmail.com"
    },

    "ja": {
      "meta.home.title": "Retro Cam — クラシックフィルム＆ポラロイド暗室カメラ",
      "meta.home.desc": "7機種のリアルなヴィンテージカメラ、化学現像ポラロイド、3Dフィルム室、100%オンデバイス処理。買い切り型でサブスク不要。",
      "meta.privacy.title": "プライバシーポリシー — Retro Cam",
      "meta.privacy.desc": "Retro Cam はデータ収集ゼロ・広告追跡ゼロ・100%オフライン現像を徹底しています。",
      "meta.support.title": "サポート＆よくある質問 — Retro Cam",
      "meta.support.desc": "Retro Cam の使い方、Pro 購入の復元、権限設定、お問い合わせ窓口をご案内します。",

      "nav.cameras": "カメラ一覧",
      "nav.gallery": "現像ギャラリー",
      "nav.craft": "暗室クラフト",
      "nav.support": "サポート",
      "nav.privacy": "プライバシー",
      "nav.download": "App Store で入手",

      "hero.eyebrow": "iOS フィルムカメラ · 伝説の7機種",
      "hero.title": "色あせる前に、\nこの夕暮れを閉じ込めて",
      "hero.subtitle": "写真のように精巧な7台のクラシックカメラをポケットに。レンズリングでズームし、3Dフィルム室を開けてフィルムを装填。すべての現像は端末内で完結します。",
      "hero.cta.download": "App Store でダウンロード",
      "hero.cta.explore": "7機種を見る",
      "hero.meta": "iOS 17+ 対応 · 無料で開始 · 買い切りPro · データ収集ゼロ",
      "hero.fan.hint": "スワイプまたは左右のカメラをタップして切替",

      "badge.free": "FREE",
      "badge.pro": "PRO",

      "cam.polaroid.name": "クリームポラロイド · Instax Mini",
      "cam.polaroid.spec": "インスタント現像 · 霧を拭う現像体験 · アイスブルーズームリング",
      "cam.canon.name": "Canon IXUS 85 IS · CCD",
      "cam.canon.spec": "Y2K メタルCCDの質感 · 6モード3Dダイヤル · 日付スタンプ",
      "cam.fuji.name": "Fujifilm X100V · レンジファインダー",
      "cam.fuji.spec": "23/35/50mm デジタルテレコン · クラシックネガ風フィルムシミュレーション",
      "cam.leica.name": "Leica M6 · ブラックペイント真鍮",
      "cam.leica.spec": "35/50/75mm ブライトフレーム · 高コントラストなスナップ描写",
      "cam.olympus.name": "Olympus µ-II · カプセル35mm",
      "cam.olympus.spec": "35mm f/2.8 単焦点 · ストリートフラッシュと透明感のある発色",
      "cam.ricoh.name": "Ricoh GR IIIx · ストリートスナップ",
      "cam.ricoh.spec": "28/35/50mm クロップ · ハイコントラスト白黒＆ポジフィルム調",
      "cam.hasselblad.name": "Hasselblad 500C/M · 中判カメラ",
      "cam.hasselblad.spec": "Zeiss 80mm スクエア画角 · A12 中判フィルムマガジン",

      "gallery.kicker": "INSTANT DARKROOM",
      "gallery.title": "麻ひもに並ぶ、現像したての記憶",
      "gallery.desc": "シャッターを切ると上部スロットからプリントが滑り出ます。霧のかかった写真をタップして、化学現像のように色が浮かび上がる瞬間を体験してください。",
      "gallery.mist": "タップして現像",
      "gallery.cap1": "午後のカフェ",
      "gallery.cap2": "窓辺のうたた寝",
      "gallery.cap3": "黄金色の街角",
      "gallery.cap4": "やわらかな光",
      "gallery.developAll": "すべて現像する",
      "gallery.resetMist": "現像前に戻す",

      "craft.kicker": "TACTILE CRAFTSMANSHIP",
      "craft.title": "暗室の手触りを、すべてのシャッターに",
      "craft.desc": "無機質なスライダーではなく、回せるレンズリング、開ける3Dフィルム室、リアルな光学描写を追求しました。",
      "craft.c1.tag": "3D FILM CHAMBER",
      "craft.c1.title": "3D フィルム室を開けて交換",
      "craft.c1.desc": "左ヒンジの3Dドアを開けばアルミ製フィルム室が現れ、35mmフィルムやポラロイド台紙・フレームを自在に切り替えられます。",
      "craft.c2.tag": "OPTICAL LENSES",
      "craft.c2.title": "交換可能な光学レンズ表現",
      "craft.c2.desc": "ブラックミスト、クロスフィルター、チルトシフト、魚眼、ピンホールを丸いファインダー内でリアルタイム確認。",
      "craft.c3.tag": "CREATIVE LAB",
      "craft.c3.title": "多重露光・光漏れ・ステッカー",
      "craft.c3.desc": "幻想的な多重露光、プリズム虹、タイムカプセル封印、切り抜きステッカーまで一台で楽しめます。",

      "features.kicker": "DESIGNED FOR PHOTOGRAPHERS",
      "features.title": "静かで心地よい、撮影に集中できる体験",
      "features.desc": "広告もアカウント登録もありません。カメラを開くだけで、撮る喜びに没頭できます。",
      "features.f1.title": "機械式サウンド＆触覚フィードバック",
      "features.f1.desc": "レンズのクリック音、シャッター音、フィルム蓋の心地よい振動を細部まで再現。",
      "features.f2.title": "ホーム画面ウィジェット＆ギャラリー",
      "features.f2.desc": "現像したポラロイドを iOS ウィジェットや麻ひもギャラリーに飾って毎日眺められます。",
      "features.f3.title": "既存写真の読み込み＆再現像",
      "features.f3.desc": "写真ライブラリから思い出を読み込み、フィルム調・フレーム・日付印で仕上げられます。",
      "features.f4.title": "36枚撮りロール＆タイムカプセル",
      "features.f4.desc": "1本撮り終えるまで待つアナログのワクワク感を、36枚モードとタイムカプセルで再現。",
      "features.f5.title": "ProRAW＆ピュアオリジナル",
      "features.f5.desc": "Apple ProRAW 撮影、フォーカスピーキング、フィルター強度調整で細部までこだわり抜けます。",
      "features.f6.title": "完全オフライン Metal エンジン",
      "features.f6.desc": "クラウド送信ゼロ。機内モードでも高速・高画質にリアルタイム現像できます。",

      "pro.title": "買い切り一回で、暗室のすべてを永久に。",
      "pro.desc": "ポラロイドと Canon IXUS CCD は無料で無制限。Retro Cam Pro は一度の買い切りで、毎月の課金はありません。",
      "pro.p1": "伝説のクラシックカメラ全7機種",
      "pro.p2": "全35mmフィルム＆ポラロイド台紙",
      "pro.p3": "交換光学レンズ＆光漏れプリセット",
      "pro.p4": "無制限ロール＆今後の追加機種",
      "pro.cta": "App Store で詳細を見る",

      "privacyStrip.title": "あなたの写真は、iPhone の外へ一切出ません",
      "privacyStrip.desc": "Apple プライバシーマニフェスト準拠。追跡ゼロ・分析SDKゼロ・クラウド送信ゼロで、100%端末内処理を行います。",
      "privacyStrip.link": "プライバシーポリシーを読む",

      "footer.tagline": "クラシックフィルムカメラの機械的な温もりを、ポケットに。",
      "footer.rights": "© 2026 Retro Cam. All rights reserved.",

      "privacy.kicker": "PRIVACY POLICY",
      "privacy.title": "プライバシーポリシー",
      "privacy.subtitle": "大切なネガフィルムのようにプライバシーを守ります。Retro Cam は100%オフラインで動作します。",
      "privacy.updated": "最終更新日：2026年12月17日",
      "privacy.version": "対象バージョン：Retro Cam iOS 1.0+",
      "privacy.p1.t": "データ収集ゼロ",
      "privacy.p1.d": "氏名・メール・位置情報などの個人情報は一切収集しません",
      "privacy.p2.t": "広告・追跡ゼロ",
      "privacy.p2.d": "広告SDK・アプリ横断トラッキングなし（NSPrivacyTracking = false）",
      "privacy.p3.t": "100% 端末内現像",
      "privacy.p3.d": "撮影・フィルター処理・ステッカー切り抜きはすべて iPhone 内で完結",

      "privacy.s1.h": "1. 個人データの非収集",
      "privacy.s1.p": "Apple App Store に提出した公式プライバシーマニフェスト（PrivacyInfo.xcprivacy）の通り、Retro Cam は個人情報、写真データ、端末ID、利用ログを一切収集・保存・送信・販売しません。",
      "privacy.s2.h": "2. デバイス権限について",
      "privacy.s2.p": "撮影および現像機能のため、以下の権限のみを必要なタイミングでリクエストします：",
      "privacy.s2.li1": "カメラ権限：リアルタイムプレビューと撮影のみに使用し、映像が外部送信されることはありません。",
      "privacy.s2.li2": "写真ライブラリ権限：既存写真の読み込みや、現像済み写真の保存時にのみ使用します。",
      "privacy.s3.h": "3. ローカル保存とシステムAPI",
      "privacy.s3.p": "選択中のカメラやサウンド設定を保存する UserDefaults、およびギャラリー整理用のローカルファイルタイムスタンプのみを端末内で使用します。",
      "privacy.s4.h": "4. アプリ内課金（StoreKit 2）",
      "privacy.s4.p": "Retro Cam Pro の買い切り購入および購入の復元はすべて Apple の StoreKit 2 を通じて安全に処理されます。開発者が決済情報にアクセスすることはありません。",
      "privacy.s5.h": "5. お問い合わせ",
      "privacy.s5.p": "プライバシーに関するご質問は genweimi@gmail.com までお気軽にお問い合わせください。",

      "support.kicker": "TECHNICAL SUPPORT",
      "support.title": "技術サポート＆ヘルプ",
      "support.subtitle": "操作方法、購入の復元、新機種のリクエストなど、いつでもお気軽にご連絡ください。",
      "support.c1.t": "メールサポート",
      "support.c1.d": "ご質問内容・iPhone 機種・iOS バージョンを添えてご連絡ください。通常24時間以内に返信します。",
      "support.c1.btn": "メールを送る",
      "support.c1.copy": "アドレスをコピー",
      "support.c2.t": "X (Twitter)",
      "support.c2.d": "@hellowmoji をフォローして新機種情報やアップデートをチェック。",
      "support.c2.btn": "X を見る",
      "support.c3.t": "フォトコミュニティ",
      "support.c3.d": "Facebook の Retro Cam グループで作品やおすすめ設定をシェアしましょう。",
      "support.c3.btn": "コミュニティへ",

      "support.faq.title": "よくある質問 (FAQ)",
      "support.q1": "購入済みの Retro Cam Pro を復元するには？",
      "support.a1": "購入時と同じ Apple ID でサインインした状態で、Retro Cam の設定画面または Pro カメラ画面を開き、下部の「購入を復元」をタップしてください。追加課金なしで復元されます。",
      "support.q2": "撮影した写真が「写真」アプリに保存されません。",
      "support.a2": "iPhone の「設定 → プライバシーとセキュリティ → 写真 → Retro Cam」で「写真を追加のみ」または「フルアクセス」が許可されているかご確認ください。",
      "support.q3": "カメラ機種の切り替えや 3D フィルム室の開き方は？",
      "support.a3": "画面右下のミニカメラアイコンをタップすると3台扇形カルーセルが開き、スワイプで全7機種を切り替えられます。本体上部または側面のフィルムボタンで3Dフィルム室が開きます。",
      "support.q4": "ズーム、前後カメラ切替、ボタンガイドの表示方法は？",
      "support.a4": "レンズ外周リングを回転させるとズーム、丸いファインダーをダブルタップすると前後カメラ切替、左下の「ガイド」ボタンで各ボタンの説明を表示できます。",
      "support.q5": "対応機種と iOS バージョンは？",
      "support.a5": "iOS 17.0 以降の iPhone に対応しています。ProRAW 撮影は Apple ProRAW 対応の Pro モデルでご利用いただけます。",
      "toast.copied": "サポートメールをコピーしました：genweimi@gmail.com"
    },

    "ko": {
      "meta.home.title": "Retro Cam — 아날로그 필름 & 폴라로이드 암실 카메라",
      "meta.home.desc": "7종의 포토리얼 빈티지 카메라, 화학 현상 폴라로이드, 3D 필름 챔버, 100% 온디바이스 프라이버시. 구독 없는 평생 소장.",
      "meta.privacy.title": "개인정보 처리방침 — Retro Cam",
      "meta.privacy.desc": "Retro Cam은 개인정보 수집 제로, 광고 추적 제로, 100% 오프라인 로컬 현상을 약속합니다.",
      "meta.support.title": "기술 지원 및 자주 묻는 질문 — Retro Cam",
      "meta.support.desc": "Retro Cam 사용법, Pro 구매 복원, 권한 설정, 개발자 문의 안내.",

      "nav.cameras": "카메라",
      "nav.gallery": "현상 갤러리",
      "nav.craft": "암실 공예",
      "nav.support": "지원",
      "nav.privacy": "개인정보",
      "nav.download": "App Store 다운로드",

      "hero.eyebrow": "iOS 아날로그 카메라 · 7종의 전설적인 바디",
      "hero.title": "노을이 바래기 전에,\n이 순간을 필름에 담다",
      "hero.subtitle": "포토리얼한 7대의 빈티지 카메라를 주머니 속에. 렌즈 링을 돌려 줌을 조절하고, 3D 필름 도어를 열어 필름을 교체하며, 손끝에서 서서히 현상되는 폴라로이드를 경험하세요.",
      "hero.cta.download": "App Store에서 다운로드",
      "hero.cta.explore": "7종 카메라 둘러보기",
      "hero.meta": "iOS 17+ · 무료 시작 · 구독 없는 1회 평생 구매 · 데이터 수집 제로",
      "hero.fan.hint": "좌우로 스와이프하거나 양옆 카메라를 탭해 전환하세요",

      "badge.free": "FREE",
      "badge.pro": "PRO",

      "cam.polaroid.name": "크림 폴라로이드 · Instax Mini",
      "cam.polaroid.spec": "즉석 화학 현상 인화지 · 안개 걷기 현상 · 아이스블루 줌 링",
      "cam.canon.name": "Canon IXUS 85 IS · CCD",
      "cam.canon.spec": "Y2K 메탈 CCD 감성 · 6모드 3D 다이얼 · 빈티지 날짜 스탬프",
      "cam.fuji.name": "Fujifilm X100V · 레인지파인더",
      "cam.fuji.spec": "23/35/50mm 디지털 텔레컨버터 · 클래식 네거티브 필름 시뮬레이션",
      "cam.leica.name": "Leica M6 · 블랙 페인트 브라스",
      "cam.leica.spec": "35/50/75mm 프레임라인 · 고대비 에디토리얼 흑백 & 컬러",
      "cam.olympus.name": "Olympus µ-II · 포켓 35mm",
      "cam.olympus.spec": "35mm f/2.8 단렌즈 · 선명한 스트리트 플래시와 투명한 색감",
      "cam.ricoh.name": "Ricoh GR IIIx · 스트리트 스냅",
      "cam.ricoh.spec": "28/35/50mm 크롭 화각 · 강렬한 흑백과 포지티브 필름 톤",
      "cam.hasselblad.name": "Hasselblad 500C/M · 중형 포맷",
      "cam.hasselblad.spec": "칼 자이스 80mm 1:1 스퀘어 · A12 중형 필름 백 챔버",

      "gallery.kicker": "INSTANT DARKROOM",
      "gallery.title": "빨랫줄에 널린 현상된 기억들",
      "gallery.desc": "셔터를 누르면 상단 슬롯에서 인화지가 부드럽게 밀려 나옵니다. 아래 안개 낀 사진을 탭해 화학 현상처럼 색이 피어나는 순간을 경험해 보세요.",
      "gallery.mist": "탭하여 현상",
      "gallery.cap1": "오후의 카페 테이블",
      "gallery.cap2": "창가에서 조는 고양이",
      "gallery.cap3": "노을빛 거리",
      "gallery.cap4": "부드러운 스튜디오 빛",
      "gallery.developAll": "모두 현상하기",
      "gallery.resetMist": "현상 전으로 되돌리기",

      "craft.kicker": "TACTILE CRAFTSMANSHIP",
      "craft.title": "암실의 물리적 손맛을 모든 프레임에",
      "craft.desc": "차가운 슬라이더 대신 직접 돌리는 렌즈 링, 열리는 3D 필름 도어, 진짜 광학 질감을 구현했습니다.",
      "craft.c1.tag": "3D FILM CHAMBER",
      "craft.c1.title": "3D 필름 도어를 열어 필름 교체",
      "craft.c1.desc": "왼쪽 경첩으로 열리는 알루미늄 필름실에서 35mm 필름, 폴라로이드 인화지, 일러스트 프레임을 자유롭게 갈아 끼우세요.",
      "craft.c2.tag": "OPTICAL LENSES",
      "craft.c2.title": "교체 가능한 광학 렌즈 효과",
      "craft.c2.desc": "블랙 미스트, 스타라이트 회절, 틸트시프트, 어안, 핀홀 비네팅을 원형 뷰파인더에서 실시간으로 미리 보세요.",
      "craft.c3.tag": "CREATIVE LAB",
      "craft.c3.title": "이중 노광, 빛샘 & 스티커 스튜디오",
      "craft.c3.desc": "몽환적인 이중 노광, 프리즘 무지개, 타임캡슐 봉인, 스마트 누끼 스티커까지 한 번에 완성합니다.",

      "features.kicker": "DESIGNED FOR PHOTOGRAPHERS",
      "features.title": "방해 없는 고요하고 섬세한 촬영 경험",
      "features.desc": "광고도, 회원가입도 없습니다. 앱을 여는 순간 오직 셔터와 빛에만 집중하세요.",
      "features.f1.title": "기계식 사운드 & 햅틱",
      "features.f1.desc": "렌즈 링 클릭음, 셔터 감각, 필름 도어 댐핑 진동까지 실제 카메라의 손맛을 살렸습니다.",
      "features.f2.title": "홈 화면 위젯 & 빨랫줄 갤러리",
      "features.f2.desc": "방금 현상한 폴라로이드를 iOS 홈 화면 위젯과 갤러리 벽에 바로 걸어두세요.",
      "features.f3.title": "기존 사진 불러오기 & 재현상",
      "features.f3.desc": "앨범 속 예전 사진도 암실로 불러와 필름 색감, 프레임, 날짜 스탬프를 입힐 수 있습니다.",
      "features.f4.title": "36컷 필름 롤 & 타임캡슐",
      "features.f4.desc": "36장을 다 찍을 때까지 기다리는 아날로그의 설렘을 필름 롤과 타임캡슐 모드로 즐기세요.",
      "features.f5.title": "ProRAW & 순수 원본 모드",
      "features.f5.desc": "Apple ProRAW 촬영, 포커스 피킹, 필터 강도 조절로 디테일을 온전히 보존합니다.",
      "features.f6.title": "100% 오프라인 Metal 엔진",
      "features.f6.desc": "클라우드 업로드 없이 기기 내 GPU로 실시간 렌더링되며 비행기 모드에서도 완벽히 작동합니다.",

      "pro.title": "단 한 번의 구매로, 암실 전체를 평생 소장하세요",
      "pro.desc": "폴라로이드와 Canon IXUS CCD는 무료로 무제한 촬영할 수 있습니다. Retro Cam Pro는 구독 없는 1회 평생 구매입니다.",
      "pro.p1": "전설적인 빈티지 카메라 7종 전체 잠금 해제",
      "pro.p2": "모든 35mm 필름 및 폴라로이드 프레임",
      "pro.p3": "교체형 광학 렌즈 및 빛샘 프리셋",
      "pro.p4": "무제한 필름 롤 & 향후 추가 카메라 포함",
      "pro.cta": "App Store에서 보기",

      "privacyStrip.title": "당신의 사진은 절대 iPhone 밖으로 나가지 않습니다",
      "privacyStrip.desc": "Apple PrivacyInfo 규격 준수: 추적 제로, 분석 SDK 제로, 클라우드 서버 전송 제로. 모든 처리는 기기 내에서 완료됩니다.",
      "privacyStrip.link": "개인정보 처리방침 읽기",

      "footer.tagline": "클래식 필름 카메라의 기계적 온기를 주머니 속에.",
      "footer.rights": "© 2026 Retro Cam. All rights reserved.",

      "privacy.kicker": "PRIVACY POLICY",
      "privacy.title": "개인정보 처리방침",
      "privacy.subtitle": "소중한 필름 네거티브처럼 개인정보를 지킵니다. Retro Cam은 100% 오프라인으로 동작합니다.",
      "privacy.updated": "최종 업데이트: 2026년 12월 17일",
      "privacy.version": "적용 버전: Retro Cam iOS 1.0+",
      "privacy.p1.t": "데이터 수집 제로",
      "privacy.p1.d": "이름, 이메일, 위치 등 어떠한 개인정보도 수집하지 않습니다",
      "privacy.p2.t": "광고 및 추적 제로",
      "privacy.p2.d": "제3자 광고 SDK 및 앱 간 추적 없음 (NSPrivacyTracking = false)",
      "privacy.p3.t": "100% 온디바이스",
      "privacy.p3.d": "모든 촬영, 필터 렌더링, 스티커 누끼가 iPhone 내부에서만 처리됩니다",

      "privacy.s1.h": "1. 개인정보 비수집 원칙",
      "privacy.s1.p": "Apple App Store 공식 개인정보 매니페스트(PrivacyInfo.xcprivacy)에 명시된 대로, Retro Cam은 개인정보, 사진 데이터, 기기 식별자 또는 사용 로그를 수집·저장·전송·판매하지 않으며 회원가입도 필요하지 않습니다.",
      "privacy.s2.h": "2. 기기 권한 안내",
      "privacy.s2.p": "핵심 촬영 및 현상 기능을 위해 사용자가 직접 실행할 때에만 아래 권한을 요청합니다:",
      "privacy.s2.li1": "카메라 권한: 실시간 뷰파인더 미리보기와 사진 촬영에만 사용되며 영상은 기기 외부로 전송되지 않습니다.",
      "privacy.s2.li2": "사진 보관함 권한: 기존 사진을 불러와 현상하거나 완성된 사진을 Apple 사진 앱에 저장할 때만 사용합니다.",
      "privacy.s3.h": "3. 로컬 저장소 및 시스템 API",
      "privacy.s3.p": "선택한 카메라와 사운드 설정을 저장하는 로컬 UserDefaults 및 갤러리 정렬용 파일 타임스탬프만 기기 내부에서 사용합니다.",
      "privacy.s4.h": "4. 인앱 결제 (StoreKit 2)",
      "privacy.s4.p": "Retro Cam Pro 1회 구매 및 구매 복원은 Apple 네이티브 StoreKit 2를 통해 안전하게 처리되며, 개발자는 결제 정보에 접근하지 않습니다.",
      "privacy.s5.h": "5. 문의하기",
      "privacy.s5.p": "개인정보 처리방침에 대한 문의는 언제든 genweimi@gmail.com 으로 연락해 주세요.",

      "support.kicker": "TECHNICAL SUPPORT",
      "support.title": "기술 지원 및 도움말",
      "support.subtitle": "사용 중 궁금한 점, Pro 구매 복원, 새로운 카메라 바디 제안이 있다면 언제든 연락해 주세요.",
      "support.c1.t": "이메일 지원",
      "support.c1.d": "문의 내용과 iPhone 모델, iOS 버전을 함께 보내주시면 보통 24시간 내에 답변드립니다.",
      "support.c1.btn": "이메일 보내기",
      "support.c1.copy": "이메일 복사",
      "support.c2.t": "X (Twitter)",
      "support.c2.d": "@hellowmoji 를 팔로우하고 새 카메라 출시 소식과 업데이트를 받아보세요.",
      "support.c2.btn": "X 방문하기",
      "support.c3.t": "포토 커뮤니티",
      "support.c3.d": "Facebook Retro Cam 그룹에서 폴라로이드와 35mm 작품을 공유해 보세요.",
      "support.c3.btn": "커뮤니티 참여",

      "support.faq.title": "자주 묻는 질문 (FAQ)",
      "support.q1": "이미 구매한 Retro Cam Pro를 어떻게 복원하나요?",
      "support.a1": "처음 구매한 것과 동일한 Apple ID로 로그인한 뒤, Retro Cam 설정 또는 Pro 카메라 화면 하단의 '구매 복원'을 누르면 추가 결제 없이 즉시 복원됩니다.",
      "support.q2": "촬영한 사진이 Apple 사진 앱에 보이지 않아요.",
      "support.a2": "iPhone '설정 → 개인정보 보호 및 보안 → 사진 → Retro Cam'에서 '사진만 추가' 또는 '전체 접근'이 허용되어 있는지 확인해 주세요.",
      "support.q3": "카메라 바디를 바꾸거나 3D 필름 도어는 어떻게 여나요?",
      "support.a3": "우측 하단 미니 카메라 아이콘을 누르면 3대 부채꼴 캐러셀이 열리며 스와이프로 7종을 전환할 수 있습니다. 바디 상단 또는 측면 필름 버튼으로 3D 필름 도어를 열 수 있습니다.",
      "support.q4": "줌, 전/후면 전환, 버튼 가이드는 어떻게 사용하나요?",
      "support.a4": "렌즈 외곽 링을 돌리면 부드럽게 줌이 조절되고, 원형 뷰파인더를 두 번 탭하면 전/후면 카메라가 전환됩니다. 좌측 하단 가이드 버튼으로 모든 버튼 설명을 볼 수 있습니다.",
      "support.q5": "지원되는 기기 및 iOS 버전은 어떻게 되나요?",
      "support.a5": "iOS 17.0 이상이 설치된 iPhone을 지원합니다. Apple ProRAW 촬영은 ProRAW를 지원하는 Pro 모델에서 사용할 수 있습니다.",
      "toast.copied": "지원 이메일이 복사되었습니다: genweimi@gmail.com"
    }
  };

  function normalizeLang(raw) {
    if (!raw) return null;
    const lower = raw.toLowerCase();
    if (lower === "zh-tw" || lower === "zh-hk" || lower === "zh-mo" || lower.includes("hant")) return "zh-TW";
    if (lower.startsWith("zh")) return "zh-CN";
    if (lower.startsWith("ja")) return "ja";
    if (lower.startsWith("ko")) return "ko";
    if (lower.startsWith("en")) return "en";
    return null;
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = normalizeLang(params.get("lang"));
    if (urlLang) return urlLang;

    try {
      const saved = normalizeLang(localStorage.getItem("retrocam.siteLang"));
      if (saved) return saved;
    } catch (_) {}

    const navLang = normalizeLang(navigator.language || (navigator.languages && navigator.languages[0]));
    return navLang || "zh-CN";
  }

  let currentLang = detectInitialLang();

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS["zh-CN"];
    return dict[key] ?? TRANSLATIONS["en"][key] ?? key;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;

    const page = document.body.dataset.page || "home";
    const titleKey = `meta.${page}.title`;
    const descKey = `meta.${page}.desc`;
    if (TRANSLATIONS[currentLang]?.[titleKey]) {
      document.title = t(titleKey);
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && TRANSLATIONS[currentLang]?.[descKey]) {
      metaDesc.setAttribute("content", t(descKey));
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val.includes("\n")) {
        el.innerHTML = val.split("\n").map((line) => escapeHtml(line)).join("<br>");
      } else {
        el.textContent = val;
      }
    });

    const langLabel = document.getElementById("currentLangLabel");
    if (langLabel) {
      langLabel.textContent = LANG_LABELS[currentLang];
    }

    document.querySelectorAll(".lang-option").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    // Update internal links with current lang query param so navigation preserves language
    document.querySelectorAll("a[data-keep-lang]").forEach((link) => {
      const base = link.getAttribute("data-base-href") || link.getAttribute("href").split("?")[0];
      link.setAttribute("data-base-href", base);
      const hashParts = base.split("#");
      const pathPart = hashParts[0];
      const hashPart = hashParts[1] ? `#${hashParts[1]}` : "";
      link.setAttribute("href", `${pathPart}?lang=${encodeURIComponent(currentLang)}${hashPart}`);
    });

    window.dispatchEvent(new CustomEvent("retrocam:langchange", { detail: { lang: currentLang } }));
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setLang(lang) {
    const normalized = normalizeLang(lang);
    if (!normalized || !SUPPORTED_LANGS.includes(normalized)) return;
    currentLang = normalized;
    try {
      localStorage.setItem("retrocam.siteLang", currentLang);
    } catch (_) {}
    const url = new URL(window.location.href);
    url.searchParams.set("lang", currentLang);
    window.history.replaceState({}, "", url.toString());
    applyTranslations();
  }

  window.RetroCamI18n = {
    t,
    setLang,
    getLang: () => currentLang,
    applyTranslations
  };

  document.addEventListener("DOMContentLoaded", applyTranslations);
})();
