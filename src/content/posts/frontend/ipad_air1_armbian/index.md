---
title: '旧 iPad 屏 + 斐讯 N1 + Armbian：一块 4:3 触控中控屏的折腾记录'
description: '把旧 iPad Air 1 的 9.7 寸 4:3 屏拆下来，配上驱动板和 USB 触摸屏，用斐讯 N1 做主机。原本想刷 Android TV 当播放器，结果 Android TV 不能旋转 HDMI 输出，只好改走 Armbian。记录拆屏、转屏失败、U 盘启动、UID 1023 权限事故、xrandr 旋转、XFCE、eMMC、QQ 音乐 arm64 包和触摸屏的全过程。'
date: '2026-12-19 23:20:00'
updateDate: '2026-12-19 23:20:00'
category: 技术学习
tags: ['硬件', 'linux']
---

> **AI 生成说明**
>
> **本文正文（从「引子」到「后记」，以及文末附录和参考）全部由 AI 根据 2026-12-17 — 2026-12-19 的真实对话会话整理撰写**，命令、版本号、输出和数字都来自实际记录，口语做了书面化整理。
>
> - 模型：DeepSeek `deepseek-flash`
> - Harness：DeepSeek Harness（DSH），Web GUI 会话
> - 会话时间：2026-12-17 — 2026-12-19（Asia/Shanghai）
> - AI 承担：查资料、分析显示和输入问题、远程执行（adb / SSH）、编写脚本与命令、解网盘 PoW、安装配置、整理和撰写记录
> - 人工承担：购买硬件、拆屏、接线、拍照、插拔和通电、在屏幕前确认方向、物理组装和验证
> - 硬件：iPad Air 1（A1474，16GB，WiFi）、斐讯 N1（Amlogic S905D，2GB RAM / 8GB eMMC）、9.7 寸 iPad 屏驱动板、USB 电容触摸屏、32GB TF 卡 + 读卡器

## 引子：一块解不开 Apple ID 的旧 iPad

家里这台 iPad Air 1 是大学时候买的，16GB、WiFi 版、最低配，型号 A1474。它陪了我很多年，后来也确实老了。更麻烦的是，有一年拿回家，我爸在上面登了 Apple ID，还把密码忘了——解不开了，也下载不了软件。于是它基本上就闲置了，唯独屏幕还是一块完好的 9.7 寸 4:3 屏。

所以这次不是把它修好，而是把它的屏幕拆下来，做点别的。

计划一开始很简单：拿朋友送的香橙派 Zero 当主机，接这块屏，再连家里的哈曼卡顿音箱，当个播放器。结果香橙派 Zero 没有 HDMI（H2+ 这颗 SoC 本来就没这个模块），只好另找主机。最后选了斐讯 N1：Amlogic S905D、2GB 内存 + 8GB eMMC、千兆网口、HDMI 2.0、两个 USB-A，二手 123 块连运费，8 成新带电源。

N1 之前已经刷了 webpad 2.2（Android 7.1.2），装了 Projectivy Launcher、Fully Kiosk 和 QQ 音乐 Pad 版。它的性能比香橙派强，于是想法又多了一点：除了放歌，也许以后还能当时钟、或者当一个跑 Armbian 的小服务器。不过到现在能确定的需求只有“连哈曼卡顿放歌”，其他都还是想法。

这篇就是这一阶段的完整记录：拆屏、点亮、发现 Android TV 转不了屏、换 Armbian、写进 eMMC、装 QQ 音乐 Linux 版、修缺字、折腾触摸屏。过程里有很多弯路，也踩了不少现在回头看很离谱的坑，争取都记下来。

### 现在是什么状态

- Armbian 已经写进 N1 的 eMMC，开机自动登录 `xt` 进 XFCE，不再需要 U 盘；
- 显示是 1280×960 横屏（xrandr 里是 960×1280 的 3:4 模式 + 旋转），和 3:4 的面板对上，不再挤压；
- QQ 音乐 arm64 版能登录、能播放、绿钻权益正常；声音还没有接到音箱上听（硬件暂时收起来了）；
- 触摸屏用外置 USB 线接 N1 时指针可用、单击也能用（普通 USB 鼠标也正常）；触摸屏在 TVOS 上没有反应；内置线还在路上，到了再装；
- 屏幕目前是裸屏，iPad 的主板、电池、后壳还放在旁边；硬件暂时收起来了，等内置线到货；
- 最终形态打算横放、平时常亮，并希望能自动息屏；自动息屏还没做，等外壳和触摸定了再补；
- 蓝牙音箱、音频输出、外壳、3D 打印、触摸手势、kiosk、可能的 Android 9 尝试，都还在待办里。

下面按时间顺序来。

### 时间线

| 时间 | 发生了什么 |
|---|---|
| 12-17 | 拆 iPad 屏；接驱动板、电脑/N1 点亮；发现 N1 的 Android TV 画面在竖屏面板上转了 90° |
| 12-18 凌晨 | 改 `build.prop` 的 `ro.sf.hwrotation=270`，属性生效但画面没变 |
| 12-18 中午 | 试 `persist.demo.*` 等 AOSP demo 属性，无效；清理 |
| 12-18 下午 | 静态分析 SurfaceFlinger 和 HWC，确认 Android TV 7.1.2 显示栈没有旋转实现；决定换 Armbian |
| 12-18 傍晚 | 确认触摸屏缺“内置线”，联系商家补发；先用外置 USB 在 Windows 上测触摸 |
| 12-18 晚 | 找 Armbian 镜像、U 盘启动（要先 `adb shell reboot update`）；首次登录、建用户、重置密码；WiFi 与 UID 1023 权限事故；装 Xorg、自定义 960×1280 模式、xrandr 旋转；装 XFCE；第一轮中文字体（WenQuanYi） |
| 12-18 深夜 | `armbian-install` 写入 eMMC，拔 U 盘上电启动成功；QQ 音乐官方 amd64 失败，改下 Deepin 论坛的 arm64 移植包；安装、缺字、换 Noto；触摸屏识别；单击设置 |
| 12-19 | 确认触摸手势/平板系统/蓝牙的后续；整理这篇文章 |

## 一、硬件清单：屏、驱动板、触摸和 N1

这一阶段的硬件不复杂，但每一样都踩过一点坑。先把清单和价格放出来：

| 部件 | 型号 / SKU | 价格 | 备注 |
|---|---|---|---|
| 屏 | iPad Air 1（A1474）的 9.7 寸 4:3 屏 | 旧物 | 16GB WiFi 版；屏幕拆下来用，主板、电池、后壳收着 |
| 主机 | 斐讯 N1，Amlogic S905D，2GB RAM / 8GB eMMC | ¥123（含运费） | 8 成新 + 电源；接口：2×USB-A、HDMI、12V 供电、千兆网口 |
| 驱动板 | 卫讯数码科技：iPad 改便携屏显示器套件 9.7 寸 HD，SKU「iPad5/Air1-TypeC 一线通板套餐4」 | ¥99 | miniHDMI + Type-C；带 HDMI 线；支持 iPad Air A1474/A1475；无旋转功能 |
| 触摸屏 + USB 板 | 鑫华宇店：「驱动板[I2C]」¥25 + 「9.7寸 通道用32X24」¥50 | ¥80.68（含运费 ¥8） | 店家按描述给配的一套；Linux/Android 默认单点 |
| U 盘 | 32GB TF 卡 + USB 读卡器 | 旧的 | 之前折腾香橙派用过；用 Etcher 写入 |
| HDMI 线 | 驱动板商家带的 miniHDMI 线 | 含在套餐里 | 接 N1 的 HDMI 输出 |

这次新增的花费是 N1 ¥123 + 驱动板 ¥99 + 触摸 ¥80.68 = **¥302.68**；TF 卡、读卡器、iPad 都是旧物。

两家店的店主都挺好说话，特别是驱动板那位老板，软硬件都懂一些，问了不少问题都给解答了。触摸屏那家一开始少发了一根内置线，后来联系补发。

### 驱动板：卫讯数码科技的“一线通 Type-C 板”

我买的是“iPad 改便携屏显示器套件 9.7 寸 HD”，SKU「iPad5/Air1-TypeC 一线通板套餐4」，¥99。商品页（图 11）上写的要点：

- “一线通 Type-C 板”；
- “有 Type-C 全功能口 / 雷电 3/4 设备才能一线直连”；
- “Mini HDMI + Type-C 一线通套件”；
- 接口标注：**Type-C 信号/供电**、**Mini HDMI 信号**；
- 适用型号里包括 **iPad Air -A1474 A1475**、iPad5 -A1822 A1823、iPad3 -A1416 A1430 A1403、iPad4 -A1458 A1459 A1460，以及 LP097QX1 / LTN097QL01 / LP097QX2 等 9.7 寸面板。

也就是说，它既能用 Type-C 一线通（画面 + 供电一根线，前提是源设备有 Type-C 全功能口/雷电 3/4），也能走 **miniHDMI 输画面 + Type-C 供电**——我这边因为 N1 只有普通 HDMI，用的就是后面这条路。商家配的 HDMI 线是 miniHDMI 的。

商品页之外更细的技术参数（主控型号、刷新率、功耗等）店家没有提供，所以文章里只能写到这个程度。驱动板的照片、它和屏幕排线的连接处、按键小板都放在下面（图 14、图 15）。

![商品页：一线通 Type-C 板，Mini HDMI + Type-C，Type-C 负责信号/供电](/uploads/frontend/ipad_air1_armbian/11-driverboard-product.jpg)

![驱动板、按键小板和排线（图 6）](/uploads/frontend/ipad_air1_armbian/14-driverboard.jpg)

![驱动板和屏幕排线的连接处（图 7）](/uploads/frontend/ipad_air1_armbian/15-driverboard-screen-flex.jpg)

订单里只有两条，商家分别是卫讯数码科技和鑫华宇店（图 9、图 10）——我把自己在淘宝的下单页面截成了两张：

![鑫华宇店的触摸屏订单：驱动板[I2C] ¥25 + 9.7 寸 通道用32X24 ¥50，12.12 实付 ¥80.68](/uploads/frontend/ipad_air1_armbian/09-order-touch.jpg)

![卫讯数码科技的驱动板订单：iPad5/Air1-TypeC 一线通板 套餐4，¥99](/uploads/frontend/ipad_air1_armbian/10-order-driver.jpg)

### 触摸屏：鑫华宇店的电容触摸屏 + 驱动板

触摸这块是我把需求（9.7 寸、iPad 屏、要 USB 接口）告诉店家之后，店家直接生成的购物车，我付了款：一个「驱动板[I2C]」（¥25，图 17 那块小板）和一个「9.7寸 通道用32X24」的电容触摸屏（¥50，图 16 那张带银色边框、黄色排线的玻璃）。两件加起来 ¥75，加运费 ¥8，实付 ¥80.68。

商品参数表（图 12）里比较有用的是这些：

| 项目 | 参数 |
|---|---|
| 结构 | G+G（Cover Glass + LOCA + ITO Glass） |
| 接口 | USB & COM，默认 USB |
| 触控 | 十点触控 |
| Linux | 默认单点触摸，修改内核后可支持多点 |
| Android | 默认单点；多点需要内核版本 ≥2.6.31 并修改内核 |
| 扫描频率 | 200Hz |
| 透光率 | ≥85% |
| 响应速度 | ≤3ms |
| 触摸精度 | <2.5mm |
| 供电 | USB 取电，DC 5V ±5%，<200mA |
| 横竖屏 | 自动切换 |

表里还写了 Windows 下的支持情况：Windows 7 旗舰版/专业版/家庭高级版以及 Windows 8/Vista/Android/Linux 可以十点触控（系统需要支持多点触控且是原版非 GHOST 版）；Windows 7 家庭普通版/Win XP/WinCE/Mac 是单点。校准方面 Win XP/Win7/Win8 可以直接校准，其他系统要在 Win7 校准后使用；串口在 Windows 下无需安装驱动。网页上还写了“Windows 7 8 10 操作系统下的操作，即插即用无需软件支持”——也就是说它是标准的 USB HID 设备，Windows 下免驱。

这也解释了为什么它在 Windows 上表现得像一块触控板/触摸屏；到了 Linux 上，Armbian 的 dmesg 里能看到它被 `hid-multitouch` 接管（后面第十三节会说）。

![电容触摸屏参数：G+G、USB/COM、十点触控；Linux/Android 默认单点，多点需改内核](/uploads/frontend/ipad_air1_armbian/12-touch-spec.jpg)

![独立电容触摸屏（图 8）](/uploads/frontend/ipad_air1_armbian/16-touch-panel.jpg)

![触摸屏的 USB 控制板（图 9）](/uploads/frontend/ipad_air1_armbian/17-touch-board.jpg)

另外，驱动板商家提醒过：要找触摸屏商家拿一根**内置线**，把触摸屏和驱动板连起来。当时确认这根线没发，已经联系补发。补发前只能先用外置 USB 线测触摸。到货后的接法是：触摸模块通过内置线接驱动板（里面其实就是插了个 USB）；显示走 HDMI、触摸走 USB。具体细节等线到了再补。

## 二、拆屏：吹风机、吸盘和一把美工刀

拆这块 iPad Air 1 的屏，前后也就十几分钟，但对这块屏来说是“毁灭性”的——外屏碎了。

工具很朴素，因为拆机套装丢了：

- 家里的吹风机；
- 厨房的测温枪（用来量屏幕边缘的温度）；
- 两个吸盘（吸得还挺稳）；
- 美工刀（美工刀片当撬片用）；
- 之前试过塑料拨片、牙线棒之类，最后发现还是小刀最好使。

过程：

1. 用吹风机对着屏幕边缘吹，厨房测温枪盯着，**iPad 边保持 60°C 左右，吹了两分钟**，胶就软了；
2. 用吸盘吸住屏幕往外拽——**吸盘拉不动，没啥感觉**，胶没有完全软、也没开缝；
3. 拿美工刀使劲往缝里插，一点点把胶划开；一圈都很顺利；
4. 最后差一点划完的时候，**外屏崩碎了**。于是破罐破摔，直接把碎着的外屏拎起来了；
5. 掉出来好多玻璃碎片。收拾的时候有一个特别小的碎片把手指划伤了，拿手纸摁了一会儿就止血了，伤口很小；
6. 拧掉内屏固定螺丝，抬起内屏，拆掉排线盖板螺丝，摘下盖板，把屏幕排线取下来；
7. 打开屏幕驱动板包装，找商家要了排线的方向说明；**先连屏幕，再连电源和 HDMI**；
8. 先用电脑测试，可以正常显示；又插 N1，也能显示。

拆完的结论：

- **外屏（触摸玻璃）碎了**，它是触摸层（电容触摸 sensor + 盖板玻璃）；
- **内屏（LCD）完好**，显示正常；
- 拆掉触摸玻璃之后，内屏还能正常显示，但本身没有触摸；后续要用新买的 USB 电容触摸屏贴到内屏上实现触摸；
- iPad 的主板、电池、后壳还放在旁边；后面打算把零件都拆出来，找个盒子收起来。毕竟这台平板大学就买了，跟了很多年；
- 拆屏幕的时候把外屏崩碎了，确实难过了一小会儿。

![碎掉的外屏（触摸玻璃）](/uploads/frontend/ipad_air1_armbian/01-cracked-glass.jpg)

![拆下屏幕后的 iPad 内部：电池和主板](/uploads/frontend/ipad_air1_armbian/02-inside-battery.jpg)

![拆掉触摸玻璃后的裸 LCD（图 5）](/uploads/frontend/ipad_air1_armbian/13-lcd-bare.jpg)

![接上驱动板和电脑，第一次点亮](/uploads/frontend/ipad_air1_armbian/03-pc-test.jpg)

## 三、第一次点亮：竖屏显示横屏内容

电脑能点亮，N1 也能点亮，但接上 N1 之后画面是歪的：

![接 N1：画面能显示，但横屏内容在竖屏面板上转了 90°](/uploads/frontend/ipad_air1_armbian/04-n1-test-rotated.jpg)

原因其实很明确了：

- **iPad Air 1 的 LCD 是竖屏原生**（厂商资料里直接写 “iPad Air is vertical screen”）；
- 这块驱动板**没有旋转功能**（商家确认），横屏显示由输出端决定；
- 所以 N1 输出的 1920×1080 横屏 UI 到了竖屏面板上就转了 90°，或者按比例被挤得很难看；
- 电脑上测试正常，是因为 Windows 显示设置里把屏幕方向转正了（商家的建议也是：**方向在电脑端改，不要在驱动板菜单里改**）；
- 电脑、N1 用 HDMI 接这块屏都是“竖屏显示横屏内容”；只有源端旋转能解决。

也就是说，问题不在屏，不在驱动板，而在于**谁给屏提供画面**，以及那个源能不能旋转输出。

## 四、Android TV 的转屏死路

接下来是这一段最费时间的部分：试图让 N1 上的 Android TV 来旋转 HDMI 输出。

当时的 N1 是 webpad 2.2 官改（Android 7.1.2，版本号 `N1_A0_V2.32_A00_0904_NS`）。adb 已经是 root，`/system` 挂载为 `ext4 (rw)`。此前在这个系统里装过 Projectivy Launcher、Fully Kiosk 和 QQ 音乐 Pad 版。

先把显示状态查清楚：

```
adb shell wm size
# Physical size: 1920x1080

adb shell dumpsys display | grep -E 'mDefaultViewport|orientation'
# ... orientation=0 ...

adb shell dumpsys display | grep supportedModes
# [{id=1, width=1920, height=1080, fps=60}]
```

N1 本身就是 **1920×1080 横屏输出**，且只有一个显示模式；`persist.sys.app.rotation=middle_port` 是 Amlogic 的 app 方向策略，不是全局旋转。

然后开始试各种“让系统转屏”的办法。

### 1. `settings put system user_rotation`

```
settings put system user_rotation 1
settings put system user_rotation 3
```

结果：`dumpsys display` 里 `orientation` 还是 0——**Android TV 的框架忽略 `user_rotation`**。试完把 `user_rotation` 恢复成 `null`。

### 2. 改 `build.prop` 的 `ro.sf.hwrotation`

先把 `/system/build.prop` 备份到 `/system/build.prop.bak`，电脑上也留了一份 `ref/n1-build.prop.bak`，然后追加：

```
ro.sf.hwrotation=270
```

`sync`、`adb reboot`。重启后 `getprop ro.sf.hwrotation` 返回 **270**，属性确实加载了；但 `dumpsys display` 仍是 1920×1080、orientation=0，supportedModes 还是只有 1920×1080@60，画面一点没变。用当时的话说：**“不好使，方向一点都没变”**。后来把 `build.prop` 恢复成了备份（`cp /system/build.prop.bak /system/build.prop`，`grep hwrotation` 无输出）。

### 3. AOSP 的 demo 属性

又试了 AOSP 那套演示属性：

```
setprop persist.demo.hdmirotation portrait
setprop persist.demo.hdmirotationlock false
setprop persist.demo.singledisplay true
```

重启后仍是 `Physical size: 1920x1080`、`orientation=0`、唯一支持模式 1920×1080@60。**这些 demo 属性对这台机器的内置 HDMI 输出无效。** 最后删掉 `/data/property/persist.demo.*` 三个文件（重启后消失），`build.prop` 也保持恢复后的原样。

### 4. 为什么这些都不行：看显示栈

光试属性不够，又去看了 N1 上的显示栈二进制：

- `/system/lib(64)/libsurfaceflinger.so` 里没有 `hwrotation`、`primary_display_orientation` 这些字符串；
- `/system/lib(64)/hw/hwcomposer.amlogic.so` 里连 `rotation` / `persist.sys.rotation` 都没有；
- `framework.jar` / `services.jar` 是 310 字节的 stub（实际代码在 oat 里），不方便直接改。

所以这不是“没找对属性”，而是**这版 Amlogic Android 7.1.2 TV 的显示栈里根本没有旋转实现**。

### 5. 还能试的深层路线

当时列了几条：

1. **刷 Android 9 固件**：恩山有人做了 N1 的 `slimBoxTv 9.20`（Android 9）。Amlogic Android 9 的 HWC 支持 `persist.sys.rotation`（有设备用它旋转 OSD/HDMI 输出）；如果这版固件的 HWC 带这段实现，设 `persist.sys.rotation=1/3` 可能直接得到旋转后的最终输出。风险/不确定：需要线刷；而且应用仍然锁横屏，只是 HWC 旋转最终输出，可能刚好对得上。**当时没试**——这个选项是在 Armbian 用顺了之后才知道的，后续可能还会试。
2. **改 framework 解锁旋转**：用 RRO 把 `config_forceDefaultOrientation` 改成 false + `user_rotation`，或者用 Xposed hook WindowManagerService。AOSP 的 ATV 提交自己都说 “known atv device do not support rotation correctly / weird stretched images”，N1 的 HWC/SF 也没实现，不建议。
3. **Linux（Armbian）**：xrandr / Wayland 旋转，最干净可靠；代价是 QQ 音乐 Pad 版不能直接跑。
4. **硬件**：换带旋转功能的驱动板 / HDMI 旋转器 / 换一个能旋转输出的源设备；iPad Air 面板本身是竖屏原生，线序解决不了。

另外，**在 Android TV 下插过 USB 触摸屏，没反应**。这条也成了后来换系统的推力之一。

综合起来：因为驱动板没有旋转功能，iPad Air 1 面板又是竖屏原生，Android 这条路走不通。于是决定试 Armbian。时间搭进去了不少，但至少把“Android TV 能不能转屏”这件事彻底查清了。

**这一段最直接的结论**：不是找错了属性，是 Android 7.1.2 的 Amlogic 显示栈没有做输出旋转。刷机换 ROM 或者换源设备，才能绕过。

## 五、换 Armbian：U 盘启动

既然 Android TV 转不了屏，就换一个能转屏的系统。当时列出的方案里，Armbian 是最优解：xrandr 可以转输出，Linux 上还能跑网页 kiosk、Chromium，QQ 音乐则退而求其次用网页版或者第三方方案。

### 镜像

用的是 ophub 的 Armbian：

| 项目 | 内容 |
|---|---|
| 镜像 | `Armbian_27.02.0_amlogic_s905d_bookworm_6.12.122_server_2026.12.16.img.gz` |
| 大小 | 887,044,685 字节（约 846 MB） |
| SHA256 | `53ac5beb088efc5a24b376f6e898752afbbf5899d4c58bbf528628ad5625947b` |
| 发行 | ophub/amlogic-s9xxx-armbian，release `Armbian_bookworm_arm64_server_2026.12` |
| 内核 | 6.12.122（LTS）；同版本另有 6.18.68 可选 |
| 来源 | GitHub release：`https://github.com/ophub/amlogic-s9xxx-armbian/releases/download/Armbian_bookworm_arm64_server_2026.12/Armbian_27.02.0_amlogic_s905d_bookworm_6.12.122_server_2026.12.16.img.gz` |

镜像链接是查到的，文件是自己下载的，下完按上面的 SHA256 校验。下载慢的话还有 `gh-proxy.org` 之类的加速地址。N1 对应的型号数据：FDT `meson-gxl-s905d-phicomm-n1.dtb`，UBOOT_OVERLOAD `u-boot-n1.bin`。

### 写 U 盘和 `uEnv.txt`

- U 盘是之前折腾香橙派用的 **32GB TF 卡 + USB 读卡器**；
- 写盘工具：**balenaEtcher**，可以直接写 `.img.gz`（Rufus 要先解压出 `.img`）；
- 写完之后 Windows 一度提示盘里显示 **“Mass Storage Device 0GB No Media”**，重新插拔一下恢复；
- U 盘里会出一个 **BOOT 分区（FAT32）**，里面 `/boot/uEnv.txt` 的 `FDT=` 是 `meson-gxl-s905d-phicomm-n1.dtb`。ophub 的 s905d 镜像默认就是 N1 的 dtb，实测确认，不用改；
- N1 的 U 盘要插在**靠近 HDMI 口的那个 USB 口**上。

### 启动：直接开机还是进 Android

直接上电，N1 还是进 Android——这是正常的，因为 bootloader 只认 eMMC 上的 Android。要进 U 盘的 Armbian，得从 Android 触发一次：

```powershell
adb connect 192.168.3.60:5555
adb shell reboot update
```

这时盒子才会从 U 盘启动。后来 eMMC 装好 Armbian 之后就不需要这一步了：直接上电就进 Armbian。

### 第一次登录

第一次是用屏幕显示 + USB 键盘登入的（SSH 也可以，但刚启动还没配好）。Armbian 默认账号 `root` / `1234`，首次登录会强制改密码；按提示创建普通用户 `xt`。时区设在 Asia/Shanghai。

后来有一回忘了密码，就在 U 盘的 `uEnv.txt` 的 `APPEND=` 行末尾加 `init=/bin/bash` 进单用户，然后：

```bash
mount -o remount,rw /
passwd root
passwd xt
sync
```

改完把 `init=/bin/bash` 删掉，重启。

这里用的是 `server` 镜像——**没有桌面环境**。所以接下来才要自己装 Xorg 和 XFCE。

## 六、57,774 个文件的属主是 1023

系统起来以后，第一件事是把网弄好。有线网（eth0）是通的；但 WiFi 出了个特别邪门的问题：

```bash
nmcli device wifi list
# Error: No Wi-Fi device found
```

而 `iw dev wlan0 scan` 明明能扫到 SSID。`nmcli device show wlan0` 里出现了 `GENERAL.NM-PLUGIN-MISSING: yes`。

同时还有一个看起来很熟的警告：

```
sudo: /etc/sudo.conf is owned by uid 1023, should be 0
```

NetworkManager 的日志里写着：

```
plugin: skip invalid file .../libnm-device-plugin-wifi.so: file has invalid owner (should be root)
```

顺着这条线查：

```bash
find / -xdev -user 1023 | wc -l
# 57774
```

**rootfs 里 57,774 个文件的属主是 UID 1023**——一个系统里根本不存在的用户。1023 正好是 Android 的 `media_rw`。可能是之前把 Armbian 的 U 盘插进运行中的 Android（看 `/storage`）时被 Android 改了属主；ophub 镜像也有类似 ownership 的已知 bug。总之，后果是 NetworkManager 以“属主不对”为由跳过了 WiFi 插件，`wlan0` 被当成普通设备，WiFi 就用不了；`sudo` 的警告也是同一个原因。

说实话，当时看到这个数字我其实没啥感觉——反正有问题都丢给对话框了。

修复：

```bash
find / -xdev -user 1023 -exec chown -h root:root {} +
find / -xdev -group 1023 -exec chgrp -h root {} +
```

但这还不够，有几个文件需要特殊属主/权限，得单独改回来：

| 路径 | 属主 / 权限 |
|---|---|
| `/etc/shadow`、`/etc/gshadow` | root:shadow 640 |
| `/var/mail` | root:mail 2775 |
| `/var/local`、`/usr/local/share/fonts` | root:staff 2775 |
| `/usr/lib/polkit-1/polkit-agent-helper-1` | root:root 4755 |
| `/var/log/journal` | root:systemd-journal 2755 |
| `/etc/ssl/private` | root:root 710 |

一开始还怀疑过 ophub 的 6.1/6.12 镜像缺 N1 的 brcmfmac 固件名（一个已知问题），照教程建软链接；结果名字拼成了 `phicomn`，而正确的 `brcmfmac43455-sdio.phicomm,n1.*` 文件镜像里本来就有。所以问题不在这里。顺手删掉了那两个拼错的软链接，重启 NetworkManager：

```bash
systemctl restart NetworkManager
```

WiFi 插件终于加载成功，可以扫到 SSID 了。连上 5GHz 的 `bigc`（WPA2），`wlan0` 拿到 `192.168.3.62`；网线 `eth0` 是 `192.168.3.61`。验证了一下，`find / -xdev -user 1023` 剩下 0 个文件。

一键脚本留在 N1 上：`/root/fix-1023-ownership.sh`。以后如果又出现 1023，跑一下就行。

**教训**：以后别在开着机的 Android 状态下插这个 Armbian U 盘；等 Armbian 写进 eMMC 之后，也就不会再碰 Android 了。

### apt 源

联网之后第一件事是 `apt update`，结果发现 deb.debian.org 很慢，清华的 HTTPS 还返回 403。最后把 apt 源换成了 USTC：

```
https://mirrors.ustc.edu.cn/debian
https://mirrors.ustc.edu.cn/debian-security
```

又加了一个 `/etc/apt/apt.conf.d/99force-ipv4`：

```
Acquire::ForceIPv4 "true";
```

之后 apt 就正常了。中途你在终端里 `sudo apt update` 碰过一次锁——那是我后台在装 X 的 apt 进程；等它跑完就好，不是系统坏了。

## 七、Xorg、960×1280 和 xrandr

### 先把 X 跑起来

```bash
apt-get install -y xserver-xorg xinit x11-xserver-utils xterm openbox
```

启动一个 X server（测试时手动起的是 `Xorg :1 -nolisten tcp`；后来 `startx` 走默认的 `:0`），用 `xrandr` 查询：

```
Screen 0: minimum 320 x 200, current 1280 x 960, maximum 3840 x 2160
HDMI-1 connected primary 1280x960+0+0 (normal left inverted right x axis y axis) 148mm x 197mm
   1920x1080     60.00    60.00    50.00    59.94
   1920x1080i    60.00    50.00    59.94
   1680x1050     59.88
   1600x900      60.00
   ...
```

输出名是 `HDMI-1`，默认模式 1280×960，物理尺寸 148mm×197mm——注意那个 148×197：宽比高小，说明 EDID 里这台“显示器”本来就是竖着的。

顺便一提，控制台的画面是另一个样子：内核命令行里 `video=HDMI-A-1:1920x1080@60e` 把 HDMI 强制成 1920×1080，驱动板没有旋转，只能把这个 16:9 横屏帧硬塞进 3:4 竖屏（横向压到约 0.8、纵向拉到约 1.9），所以控制台文字也是挤的：

![Armbian 控制台：被驱动板硬塞进 3:4 竖屏的 1920×1080 画面](/uploads/frontend/ipad_air1_armbian/05-armbian-console-squeezed.jpg)

这是内核控制台，跟 X 无关；等 X 设置对了，桌面就好了。

### 第一次旋转和“一块白”

先试了：

```bash
DISPLAY=:1 xrandr --output HDMI-1 --rotate left
```

逻辑分辨率变成 960×1280。再开一个 xterm，屏幕上只有窗口，其余全是黑的：

![Xorg 里只有 xterm：根窗口是黑的，先确认画面能转](/uploads/frontend/ipad_air1_armbian/06-xterm-rotated.jpg)

当时你说“现在只有一块是白的，其余的是黑的，看上去很怪”。这是正常的——那时候还没装桌面环境，X 的根窗口默认就是黑的，唯一的窗口是 xterm。

### 自定义 960×1280 模式

默认的 1280×960 是 4:3，和面板的 3:4 对不上；用 `rotate` 转成 960×1280 虽然方向对了，但时序还是那个 1280×960 的时序，画面会被驱动板挤。于是用 `gtf` 生成一个 3:4 的自定义模式：

```bash
gtf 960 1280 60
# Modeline "960x1280_60.00"  103.03  960 1024 1128 1296  1280 1281 1284 1325  -HSync +Vsync

xrandr --newmode "960x1280_60.00" 103.028 960 1024 1128 1296 1280 1281 1284 1325 -HSync +Vsync
xrandr --addmode HDMI-1 "960x1280_60.00"
xrandr --output HDMI-1 --mode "960x1280_60.00" --rotate right
```

（这里的 `--rotate left/right` 试过，手动执行 `xrandr --output HDMI-1 --rotate left` 立即生效、按预期旋转了；最后定下来的方向是 `right`。）

最终 `xrandr` 显示：

```
Screen 0: minimum 320 x 200, current 1280 x 960, maximum 3840 x 2160
HDMI-1 connected primary 1280x960+0+0 right (normal left inverted right x axis y axis) 148mm x 197mm
   960x1280_60.00  60.00*
```

也就是说：**960×1280 的 3:4 模式 + right 旋转 → 逻辑 1280×960 横屏**。`960×1280` 的 3:4 和面板的 148×197mm 匹配，不再挤压；X 里 XFCE 跑起来以后，`xrandr` 也没有被改回去。

这条命令写成了脚本 `/usr/local/bin/x11-display-setup.sh`：

```bash
#!/bin/bash
xrandr --newmode "960x1280_60.00" 103.028 960 1024 1128 1296 1280 1281 1284 1325 -HSync +Vsync 2>/dev/null
xrandr --addmode HDMI-1 "960x1280_60.00" 2>/dev/null
xrandr --output HDMI-1 --mode "960x1280_60.00" --rotate right
```

现在显示没有任何问题（黑边、模糊、亮度都没有再动过）。

## 八、XFCE 与自动登录

在“装一个正常桌面”和“直接做 kiosk”之间，先选了前者：先装个 XFCE 当普通桌面用，等触摸屏到了看体验，再决定要不要做 kiosk。A 方案是 XFCE，B 方案是 openbox + Chromium 全屏。

### 安装

```bash
apt-get install -y xfce4 xfce4-terminal dbus-x11
```

**没有装 lightdm**，不想要图形登录器。于是用 systemd 让 `tty1` 自动登录 `xt`：

```ini
# /etc/systemd/system/getty@tty1.service.d/autologin.conf
[Service]
ExecStart=
ExecStart=-/sbin/agetty --autologin xt --noclear - $TERM
```

`~/.zprofile`：在 tty1、非 SSH 时自动 `startx`：

```bash
if [ -z "$DISPLAY" ] && [ -z "$SSH_CONNECTION" ] && [ "$(tty)" = "/dev/tty1" ]; then
    exec /usr/bin/startx
fi
```

`~/.xinitrc`：先跑显示设置，再启动 XFCE：

```sh
#!/bin/sh
/usr/local/bin/x11-display-setup.sh
exec /usr/bin/startxfce4
```

### 验证

`xfce4-session`、`xfwm4`、`xfsettingsd`、`xfce4-panel`、`xfdesktop` 都在跑；`xrandr` 仍是 `1280x960 ... right`，没被 `xfsettingsd` 改回去；内存大约 386MB / 1.8GB。

这里有一个小插曲：中途重启 XFCE 会话用的是

```bash
pkill -u xt xfce4-session
```

会话退出后，`getty` 的自动登录和 `.zprofile` 的 `startx` 又把它拉起来了。

## 九、第一轮中文字体：先是方块字

装好 XFCE 之后发现中文显示很不对劲——界面上的中文都变成了方块/怪字符：

![装了 XFCE 之后：中文显示成方块（系统里没有中文字体）](/uploads/frontend/ipad_air1_armbian/07-xfce-desktop-broken-fonts.jpg)

查了一下：

```bash
locale
# LANG=zh_CN.UTF-8
fc-list :lang=zh | wc -l
# 0
```

系统 locale 是 `zh_CN.UTF-8`，但**一个中文字体都没有**。于是装文泉驿：

```bash
apt-get install -y fonts-wqy-zenhei fonts-wqy-microhei
fc-cache -f
```

`fc-list :lang=zh` 从 0 变成了 5（文泉驿正黑、点阵正黑、等宽正黑、微米黑、等宽微米黑）。重启 XFCE 会话后，大部分中文能显示了。

但这不是结束——**还有个别字缺失**，而且 QQ 音乐来了之后更明显。那是下一轮的问题，见第十二节。

## 十、把 Armbian 写进 eMMC

在 U 盘上跑着没问题，但总不能一直插着 U 盘。分析过：当前系统在 U 盘上（`/` 是 `/dev/sda2`，29G），eMMC 里还是 webpad Android。要让 N1 脱离 U 盘启动 Armbian，必须在这个 U 盘系统里执行 `armbian-install`，把系统写入 eMMC。

先查了型号数据库，确认 N1 的 ID：

```
/etc/model_database.conf:101 :Phicomm-N1 ... :meson-gxl-s905d-phicomm-n1.dtb ...
```

然后：

```bash
armbian-install
# 型号选 101（Phicomm-N1）
# 文件系统选 1（ext4）
```

脚本检测到 eMMC 是 `/dev/mmcblk2`，用 `ampart` 重新分区，格式化 BOOTFS / ROOTFS，然后把 etc、home、opt、root、selinux、srv、usr、var 拷过去。日志大概长这样（重复的进度省略）：

```
[ STEPS ] Installing Armbian to internal eMMC...
[ INFO ] Detected eMMC device: [ /dev/mmcblk2 ]
[ STEPS ] Processing BOOTFS partition...
[ INFO ] Formatting BOOTFS partition...
[ INFO ] Copying BOOTFS partition data...
[ INFO ] Update the [ uEnv.txt ] file.
[ STEPS ] Processing ROOTFS partition...
[ INFO ] Formatting ROOTFS partition...
[ INFO ] Copying ROOTFS partition data...
[ INFO ] Copying [ etc ] ...
[ INFO ] Copying [ home ] ...
[ INFO ] Copying [ opt ] ...
[ INFO ] Copying [ root ] ...
[ INFO ] Copying [ selinux ] ...
[ INFO ] Copying [ srv ] ...
[ INFO ] Copying [ usr ] ...
[ INFO ] Copying [ var ] ...
[ INFO ] Generate the new fstab file.
[ INFO ] Update parameters related to the releases file.
[ SUCCESS ] Installation completed successfully. Run [ poweroff ], remove the installation media, then re-insert the power supply to boot the new system.
```

分区结果：`/dev/mmcblk2p1` 是 vfat，标签 `BOOT_EMMC`；`/dev/mmcblk2p2` 是 ext4，6.4G（安装后 used 约 2.5G）。fstab 里的 root UUID 是新的，`/boot` 用 LABEL=BOOT_EMMC；eMMC 上的 `uEnv.txt` 里 FDT 还是 N1 的 dtb。

装完顺手核对了 eMMC 里的文件：`.xinitrc`、`.zprofile`、`x11-display-setup.sh`、`getty@tty1` autologin、wqy 字体、`bigc` WiFi 配置、USTC apt 源都在。

然后 `sync` + `poweroff`。接下来：

1. 拔掉 U 盘；
2. 重新上电；
3. 不再需要 `adb shell reboot update`；
4. 直接进 eMMC 上的 Armbian，XFCE 自动登录；
5. 鼠标可用。

代价是 eMMC 上的 webpad Android 被覆盖了：Projectivy Launcher、Fully Kiosk、QQ 音乐 Pad 版、蓝牙配对都没了。U 盘里的 Armbian 镜像是旧版（没带 XFCE/QQ 音乐/Noto 等配置）；如果真要回 Android，可以再用 USB Burning Tool 刷 `N1_mod_by_webpad_v2.2_20180920.img`。

顺便说一句：eMMC 的 `uEnv.txt` 里 `video=` 还是 1920×1080，所以开机时控制台会短暂挤一下；XFCE 启动后 `x11-display-setup.sh` 会把显示切回 960×1280 + right。

## 十一、QQ 音乐：官方只有 amd64，绕道 arm64

系统搞定后，重头戏是 QQ 音乐。毕竟这一整套的原始需求就是“连哈曼卡顿放歌”。

### 官方 Linux 包：只给 amd64

QQ 音乐官方下载页 `y.qq.com/download/download.html` 的 Linux 版本是 1.1.8（发布时间 2025-09-18），只提供两个链接：

- `qqmusic_1.1.8_amd64.deb`（约 73MB）；
- `qqmusic-1.1.8.AppImage`（约 80MB）。

`music.qq.com/computer/download.html` 打开只有 74 字节；换 UOS/Kylin 的 ARM User-Agent 访问下载页，返回的仍然是这两个 amd64 链接。**官方页面没有 arm64 包。**

还是把这两个包下到 N1 上试了：

```bash
dpkg -i qqmusic_1.1.8_amd64.deb
# dpkg: error processing archive ...:
#  package architecture (amd64) does not match system (arm64)

chmod +x qqmusic-1.1.8.AppImage
./qqmusic-1.1.8.AppImage
# cannot execute binary file: Exec format error
```

结论很简单：不是缺依赖，是 CPU 架构不对。清理了 `/tmp/qqmusic` 里的 152MB——`/tmp` 是 tmpfs，占的是内存。

### 备选路线调研

官方走不通，当时列了几条备选：

1. **Deepin 论坛的 arm64 移植版** `com.qq.music_1.1.8.3_arm64.deb`：第三方移植，把官方 Linux 客户端重打包到了 arm64；下载在 `pan.huang1111.cn/s/dke7qUV`，帖子在 `bbs.deepin.org/post/298842`；
2. **麒麟/UOS 平台流传的 `QQMusic_ARM64.deb`**：常被称为官方 ARM 版，但下载多在百度网盘，需要提取码；
3. **YAQMC**：开源非官方 QQ 音乐 Electron/Rust 客户端，GitHub 有 `linux-arm64` AppImage；
4. **网页版 y.qq.com**：用 Chromium 全屏，官方、免安装，但功能少；
5. **Waydroid + 安卓 Pad 版 APK**：要 binder 内核支持，2GB 内存下偏重；
6. **box64 转译官方 amd64 包**：Electron 在 2GB 上不现实。

最后走的是第 1 条：**Deepin 论坛网友移植的 arm64 版**。这里要强调一句：**它是第三方包，不是腾讯官方发布的 Linux arm64 客户端；使用前自行评估，尤其是账号安全。** 我这边只是为了验证它能不能在这台 N1 上跑起来。

### 番外：从 Cloudreve 分享里把 arm64 包弄下来

下载这一步比想象中费劲，记录一下，算是一个很硬核的插曲。

分享页是 Cloudreve。直接 `curl` 页面能看到前端 JS，但文件信息在 API 里：

```
GET https://pan.huang1111.cn/api/v3/share/info/dke7qUV
{"code":0,"data":{"access_mode":"public","key":"dke7qUV","locked":false,"is_dir":false,
 "source":{"name":"com.qq.music_1.1.8.3_arm64.deb","size":74552516}, ...}}
```

下载前还需要通过站点的反滥用验证：`site/config` 里 `shareDownloadCaptchaMode=always`、`captcha_type=pow`、`pow_protocol=cloudreve-pow-v1`。流程大致是：

1. `GET /api/v3/site/config`，拿 `cloudreve-session` cookie 和响应头里的 `x-csrf-token`；
2. 带 `X-Cloudreve-Captcha-Protocol: 2` 和 `X-CSRF-Token` 调 `PUT /api/v3/share/download/dke7qUV?path=%2Fcom.qq.music_1.1.8.3_arm64.deb`，返回 `code: 41700` 和一个 PoW 挑战（如果没有 `X-Cloudreve-Captcha-Protocol: 2`，会收到 `41709` “Please update this page to use the new verification”）；
3. 解 PoW：算法 `PBKDF2-SHA-256`，`iterations=3000`，从 `counter=0` 试到 `counterLimit=5000`：

   ```python
   password = b"Cloudreve-PoW/v1\x00" + nonce
   salt = base_salt + counter.to_bytes(4, "big")   # 大端 uint32
   dk = hashlib.pbkdf2_hmac("sha256", password, salt, 3000, 32)
   if dk == target:
       break
   ```

   在 N1 上一次求解大约 30–35 秒（每次挑战的 counter 位置随机，得从头试）；
4. 把结果交回去：`POST /api/v3/site/captcha/policy`，body 是

   ```json
   {"id": "<policy id>", "pow_payload": "{\"token\":\"<token>\",\"counter\":<counter>}"}
   ```

   返回 `pow_done: true`、`ready: true`，这个 policy 的 `id` 就是 `X-Cloudreve-Captcha-Permit`；
5. 带 `X-Cloudreve-Captcha-Permit: <id>` 再 PUT 一次，拿到签名下载链接：

   ```
   https://download-sc2.huang1111.cn/api/v3/download-session/v3_...?...&ticket=v3.1....
   ```

签名的下载节点是 `download-sc2.huang1111.cn`，解析到 `51.195.107.97`（OVH）。**单连接速度只有 20–60KB/s，而且会卡住**——第一次下到 10,485,760 字节（10MB）就不动了，文件停在 23:06 那一秒。后来改成 **16 路并发 Range 请求**：把 74,552,516 字节按 1MiB 切成 72 块，用 `Range: bytes=start-end` 分别下，最后按顺序拼起来。**总耗时 102.8 秒**，校验大小 74,552,516 字节。一个下午的折腾，最后是并发把时间救回来的。

### 安装

包名 `com.qq.music`，版本 1.1.8.3，架构 arm64。依赖：

```
libgtk-3-0, libnotify4, libnss3, libxss1, libxtst6, xdg-utils,
libatspi2.0-0, libuuid1, libappindicator3-1, libsecret-1-0
```

Debian 12 的源里**没有 `libappindicator3-1`**（只有 `libayatana-appindicator3-1`）。用 `dpkg-deb` 做了一个空的 dummy 包 `libappindicator3-1`（版本 `0.0.0-dummy`，架构 arm64）来满足依赖；`ldd` 查过 `qqmusic` 可执行文件，它其实并不链接 `libappindicator3`，所以这个空壳不影响运行。

```bash
dpkg -i libappindicator3-1_0.0.0-dummy_arm64.deb
dpkg -i --force-depends com.qq.music_1.1.8.3_arm64.deb
apt-get -f install
```

`apt-get -f install` 补齐了 `libnss3`、`libxss1`、`libxtst6`、`xdg-utils`、`libsecret-1-0` 等；之后 `ldd` 已经没有 missing。

包自带的 `postinst` 只做了：

```bash
ln -sf '/opt/apps/com.qq.music/files/qqmusic' '/usr/bin/qqmusic'
chmod 4755 '/opt/apps/com.qq.music/files/chrome-sandbox' || true
update-mime-database /usr/share/mime || true
update-desktop-database /usr/share/applications || true
```

它**没有装 `.desktop` 文件和图标**，所以应用菜单里一开始找不到。手动补上：

```bash
ln -sf /opt/apps/com.qq.music/entries/applications/com.qq.qqmusic.desktop \
       /usr/share/applications/com.qq.qqmusic.desktop
for size in 16x16 32x32 64x64 128x128 256x256; do
  mkdir -p /usr/share/icons/hicolor/$size/apps
  ln -sf /opt/apps/com.qq.music/entries/icons/hicolor/$size/apps/qqmusic.png \
         /usr/share/icons/hicolor/$size/apps/qqmusic.png
done
update-desktop-database /usr/share/applications
gtk-update-icon-cache -f /usr/share/icons/hicolor
```

desktop entry 里写的是 `Exec=/opt/apps/com.qq.music/files/qqmusic --no-sandbox %U`、`Icon=qqmusic`、`Name[zh_CN]=QQ音乐`。菜单里出现了“QQ音乐”。

启动方式是（论坛作者也是这么建议的）：

```bash
cd /opt/apps/com.qq.music/files && ./qqmusic
```

进程正常起来：main、zygote、renderer、gpu-process、audio service 都在；日志里只有 Node 的 deprecation warning 和一条 `login refresh fail`（没登录时正常）。内存大约 905MB / 1.8GB。界面能打开、能登录、能播放，绿钻权益也正常。

不过**声音还没验证**：当时硬件已经收起来了，也没接 HDMI 音频或蓝牙音箱；等内置线到了再测。

## 十二、第二轮缺字：WenQuanYi 不行，上 Noto

QQ 音乐能打开之后又发现一个问题：界面里有些字是空的。

![QQ 音乐：“世事难料” 缺 “料”、“归零” 缺 “归”、“林忆莲” 缺 “忆”](/uploads/frontend/ipad_air1_armbian/08-qqmusic-missing-glyphs.jpg)

当时举的例子：

- “世事难料” 少了 “料”；
- “归零” 少了 “归”；
- “林忆莲” 少了 “忆”。

而且**不只是 QQ 音乐**，系统 UI 里也有个别字缺失。所以这不是 QQ 音乐这个包的问题，是系统的字体/字体回退。

先确认了一下：文泉驿的字体其实包含这几个字：

```bash
for cp in 6599 5f52 5fc6; do
  echo "U+$cp:"
  fc-list ":charset=$cp" family | sort -u
done
```

三个字在 WenQuanYi Micro Hei / Zen Hei 等字体里都有。但 `fc-match "sans-serif:lang=zh-cn"` 选的是 **WenQuanYi Zen Hei**，于是怀疑是 WenQuanYi 的渲染/回退问题。解决办法是换字体：

```bash
apt-get install -y fonts-noto-cjk
fc-cache -f
```

装完后：

```
fc-match "sans-serif:lang=zh-cn"
# NotoSansCJK-Regular.ttc: "Noto Sans CJK SC" "Regular"
fc-match "sans-serif:lang=zh-cn:weight=bold"
# NotoSansCJK-Bold.ttc: "Noto Sans CJK SC" "Bold"
```

重启 XFCE 会话，重新打开 QQ 音乐。缺字问题全部解决。

**教训**：QQ 音乐里缺字、系统 UI 也缺字的时候，先查系统字体，别急着怪 App；文泉驿是“有覆盖但渲染有问题”，换 Noto 才是根治。第一轮（完全没有中文字体）和这一轮（有字体但个别字缺失）是两回事。

## 十三、触摸屏：已识别，内置线还在路上

触摸屏是整个项目里比较特殊的一块。

### 触摸屏从哪来

iPad 的外屏就是触摸层，拆屏时碎了，所以 iPad 原装触摸已经不能用了。新买的是一块 9.7 寸电容触摸屏 + 一块 USB 控制板（鑫华宇店，一套 ¥80.68）。触点规格前面列过了：G+G 结构、USB 接口、默认十点，Linux/Android 默认单点、要改内核才有多点。

在 Windows 上先用外置 USB 线试过：

- 触摸屏像触控板一样可以操作鼠标；
- 这说明触摸屏和 USB 板本身是好的；
- 当时内置线还没到（商家漏发，已联系补发），所以触摸屏和驱动板之间还没连起来。

在 Android TV（webpad）上也插过，**没有反应**——这也是后来决定不再折腾 TVOS 的其中一个原因。

### Armbian 识别

用外置 USB 把触摸屏接到 N1 上，dmesg 里会看到：

```
usb 1-2: Product: SingWon-CTP-V1.18B
usb 1-2: Manufacturer: UsbHID
usb 1-2: New USB device found, idVendor=222a, idProduct=0001
# 之后内核自动绑定 hid-multitouch（触摸 interface，input0）；
# 另一个 interface 被识别成 HID Keyboard（input1）
```

它有两个 HID 接口：一个被 **hid-multitouch** 接管（触摸），另一个是 HID Keyboard（板子自带的键/别的功能）。Linux 下**免驱**，识别成标准的多点触摸设备。

在 Armbian 里用外置 USB 测的结果：

- 指针能正常移动；
- 拖动就是鼠标的框选行为；
- 双击点不上——这才有了后来把桌面/Thunar 改成单击的操作。

### 单击设置

把桌面和 Thunar 改成单击（在 `xt` 用户的 xfconf 里设）：

```bash
xfconf-query -c xfce4-desktop -p /desktop-icons/single-click -n -t bool -s true
xfconf-query -c thunar -p /misc-single-click -n -t bool -s true
```

两项都读回 `true`。效果是：桌面图标单击就打开、Thunar 里单击就打开；面板菜单本来就是单击。其他应用（Electron、Qt 等）不一定会跟着变，它们有各自的逻辑。这个设置当时就是针对“触摸屏也是鼠标，双击别扭”做的；目前只在系统 UI 里明显生效。

### 现在的状态

- **已识别、能用**（用外置 USB 线接 N1）：指针正常；
- 触摸屏 —— 驱动板 —— N1 的最终连接还差**内置线**：到货后触摸模块接到驱动板（内部 USB），再按商家的接法连到 N1；显示走 HDMI；
- 硬件暂时收起来了，等线到了再装进外壳测试；
- 至于触摸手势（单指滑动=滚轮、点击再拖动=拖动、指针怎么动，想做成触控板那种逻辑）——**待定**，后面再说。

关于手势，当时研究到的情况是：Debian 12 的源里没有 `touchegg`、`libinput-gestures`（touch 屏在 X 里默认是绝对定位的触摸设备，libinput 的 touchpad 设置对它不生效）；有 `python3-evdev`，可以自己写一个 `evdev -> uinput` 的手势守护进程，把单指滑动映射成滚轮、点击拖动映射成鼠标拖动。不过这件事还没做。

### 外壳计划

现在屏幕还是裸屏，iPad 主板、电池、后壳在旁边。初步的想法是：找 AI 做一个底座/外壳的 3D 模型，找 3D 打印商家打印；LCD 和触摸屏嵌进凹槽里。具体设计等内置线到了、触摸确认能用了再做。

## 十四、番外：Android TV、触摸和“平板系统”

### 为什么不刷回 TVOS

后来还讨论过“要不要刷回 webpad Android TV 只测一下触摸”——因为手里有旧线刷包 `N1_mod_by_webpad_v2.2_20180920.img`（1.37GB）。

但这个测试价值有限：

- webpad Android TV 不能旋转 HDMI 输出（前面已经试透了），就算触摸能用，屏幕还是歪的；
- Android TV 是遥控器操作习惯，不是平板体验；
- 而且之前插过一次，触摸没反应。

所以最终还是留在 Armbian。

### N1 有没有“平板系统”

没有真正可用的。N1/T1 的 boot 是加密的，Android 只有官方固件的派生版；第三方固件基本都是官方 Android 7.1 的删改（webpad、rush_mod、当贝纯净、夏杰语音、joyo1 双系统 = Android TV + CoreELEC 等）。另外还有 iStoreOS、fnOS ARM、Armbian、CoreELEC、EmuELEC 等可刷，但它们都不是平板系统。

2026 年有人做了 N1 的 **Android 9 slimBoxTv 9.20**，但它仍然是 Android TV，不是平板；查到的资料说它还是 32 位内核、需要付费激活、稳定性口碑一般，而且会覆盖 eMMC 上的 Armbian。所以目前只是“后续可能会试”，优先级不高。

像 LineageOS 的 Tablet 版本（比如 S905D3 的 Radxa Zero 2）也不是给 N1 的，S905D 用不了。iPad Air 1 自己的 bootloader 也锁着，基本没有能刷的第三方平板系统，所以不存在“把 iPad 救回平板系统”这个选项。

### 关于平板化的现实选项

当时分析过几条：

1. 留在 Armbian：做 kiosk/中控，或者试 Waydroid 跑安卓 QQ 音乐 Pad；
2. 刷 Android 7.1 定制固件 + 平板向桌面 + QQ 音乐 Pad 版；
3. 换一块有平板 ROM 支持的板子（比如 LineageOS 支持的 S905D3 板子）；
4. 刷 Android 9 slimBoxTv 试 HWC 旋转（仍 TV）。

“kiosk”的意思是：不装普通桌面，开机就全屏进一个应用/网页（比如 Chromium 全屏的中控页），没有桌面图标和任务栏，界面全是大按钮；触摸屏就是鼠标，点一下就是单击。这是把当前 XFCE 换成“专用中控”的一种做法。现在先保留 XFCE，等触摸屏到了再看是否要切 kiosk。

## 十五、现状、待办和后记

到写这篇的时候，这一阶段算是告一段落：

- 操作系统固定在 Armbian，写在 eMMC，开机自动进 XFCE，1280×960 横屏，不再需要 U 盘；
- QQ 音乐 arm64 版能登录、能播放、绿钻正常，但声音还没接出来；
- 触摸屏在 Armbian 下能用（外置 USB），内置线还在路上；
- 硬件收起来了，等内置线到货；
- 后续是在这个基础上小修小补。

还没做的事：

- **内置线到货** → 把触摸屏接到驱动板 → 装进外壳，验证触摸；
- **声音**：连哈曼卡顿。计划用蓝牙，但在 Armbian 的系统设置里没找到蓝牙设置，后面要装/配 BlueZ 和蓝牙管理工具；也可能走驱动板音频/HDMI 音频，待定；
- **触摸手势**：单指滑动=滚轮、点击拖动=拖动、指针怎么动；像笔记本触控板那样的逻辑，待定；
- **外壳/底座**：3D 打印，LCD 和触摸屏嵌入凹槽；
- **kiosk** 还是继续 XFCE：等触摸体验出来再决定；
- **Waydroid**（在 Armbian 上跑安卓 Pad 版）；
- **Android 9 slimBoxTv**：后续可能会试；
- U 盘上的 Armbian 镜像还是旧的，没同步 XFCE/QQ 音乐/Noto 等配置；
- 可能还有时钟、Armbian 服务器之类的小想法，暂时未定。

后记：这一通折腾里，最爽的瞬间大概是看到 960×1280 + 旋转后画面终于不挤、方向也对了的那一刻；最哭笑不得的是 57,774 个文件属于 1023；最费时间的是从 Cloudreve 网盘下那个 arm64 包；最难过的是拆屏时外屏碎了——毕竟这台 iPad 是大学时买的。不过屏还能亮，QQ 音乐也跑起来了，就继续往下折腾吧。

感谢**卫讯数码科技**（驱动板，老板软硬件都懂，有问必答）和**鑫华宇店**（触摸屏，后来补发了内置线）。也感谢 Deepin 论坛上把 QQ 音乐移植到 arm64 的网友。

## 附录 A：踩坑表

| 坑 | 现象 | 解决 |
|---|---|---|
| 拆屏 | 用吸盘拉不动，最后美工刀划胶；外屏崩碎 | 吹风机 60°C 两分钟；外屏是触摸层，碎了就只能换 USB 触摸屏 |
| 竖屏显示横屏 | iPad 屏竖屏原生、驱动板不旋转 | 只能从源端旋转；Android TV 不行 → 换 Armbian |
| Android TV 转屏 | `user_rotation`、`ro.sf.hwrotation`、`persist.demo.*` 全无效 | 显示栈没有旋转实现；换系统或用 Android 9 slimBoxTv（未试） |
| 开机进 Android | 直接上电进的是 Android | `adb shell reboot update` 从 U 盘启动 |
| U 盘写完后 0GB | “Mass Storage Device 0GB No Media” | 重新插拔 |
| U 盘里的文件属主 | sudo 警告、`nmcli` 找不到 WiFi 设备、NM 跳过插件 | `find / -xdev -user 1023`，共 57,774 个文件；chown、修特殊权限 |
| apt | deb.debian.org 慢、清华 HTTPS 403 | USTC 镜像 + `Acquire::ForceIPv4 true` |
| 控制台挤压 | 1920×1080 被硬塞进 3:4 竖屏 | X 里用 960×1280 自定义模式 + 旋转 |
| 黑屏一块白 | 只有 xterm，其余黑 | 没装桌面环境；根窗口本来就是黑的 |
| 中文方块字 | `fc-list :lang=zh` 为 0 | 装文泉驿 |
| 个别字缺失 | “世事难料”缺“料”、“归零”缺“归”、“林忆莲”缺“忆”，QQ 音乐和系统 UI 都有 | 装 Noto CJK，Noto Sans CJK SC |
| QQ 音乐官方包 | 只有 amd64，`dpkg` 架构不匹配、AppImage `Exec format error` | 换 Deepin 论坛 arm64 移植包 |
| 网盘 | Cloudreve PoW + 单连接 20–60KB/s | 解 PoW、16 路 Range 并发下载 |
| QQ 音乐依赖 | Debian 12 没有 `libappindicator3-1` | 做空壳包 dummy + `apt-get -f install` |
| QQ 音乐没有桌面图标 | postinst 没装桌面文件 | 手动软链 desktop + hicolor 图标 |
| 触摸双击别扭 | 触摸屏被当鼠标，双击难 | xfconf 设 `single-click`；其他 App 仍按自己的逻辑 |
| 触摸在 TVOS 无反应 | Android TV 不认 | Armbian 下 `hid-multitouch` 能识别 |
| 触摸内置线 | 商家漏发 | 联系补发；等线到了再接 |
| 蓝牙音箱 | Armbian 系统设置里找不到蓝牙设置 | 待办 |
| 平板系统 | N1/T1 boot 加密 | 没有真正的平板 ROM；Android 9 slimBoxTv 仍是 TV |

## 附录 B：常用命令和文件

```bash
# Android TV 时代
adb shell wm size
adb shell dumpsys display | grep -E 'mDefaultViewport|orientation'
adb shell dumpsys display | grep supportedModes
adb shell settings put system user_rotation 1
adb shell getprop ro.sf.hwrotation
adb shell reboot update

# Armbian 首次登录：root / 1234 → 强制改密码 → 建用户 xt
# 忘记密码：uEnv.txt APPEND 加 init=/bin/bash
#   mount -o remount,rw /; passwd root; passwd xt; sync

# 显示
DISPLAY=:1 xrandr --query
DISPLAY=:1 xrandr --output HDMI-1 --rotate left
gtf 960 1280 60
xrandr --newmode "960x1280_60.00" 103.028 960 1024 1128 1296 1280 1281 1284 1325 -HSync +Vsync
xrandr --addmode HDMI-1 "960x1280_60.00"
xrandr --output HDMI-1 --mode "960x1280_60.00" --rotate right

# XFCE 单击
xfconf-query -c xfce4-desktop -p /desktop-icons/single-click -n -t bool -s true
xfconf-query -c thunar -p /misc-single-click -n -t bool -s true

# 字体
locale
fc-list :lang=zh | wc -l
fc-match "sans-serif:lang=zh-cn"
apt-get install -y fonts-wqy-zenhei fonts-wqy-microhei
apt-get install -y fonts-noto-cjk
fc-cache -f

# eMMC
cat /etc/model_database.conf | grep Phicomm
armbian-install

# 触摸
dmesg | grep -iE 'hid|multitouch|touch'

# QQ 音乐
dpkg -i --force-depends com.qq.music_1.1.8.3_arm64.deb
apt-get -f install
cd /opt/apps/com.qq.music/files && ./qqmusic
```

文件：

- `/usr/local/bin/x11-display-setup.sh`：960×1280 + right 旋转的显示脚本；
- `/home/xt/.xinitrc`：跑显示脚本 + `startxfce4`；
- `/home/xt/.zprofile`：tty1 自动 `startx`；
- `/etc/systemd/system/getty@tty1.service.d/autologin.conf`：自动登录 `xt`；
- `/root/fix-1023-ownership.sh`：1023 权限修复脚本。

## 参考

- Armbian 镜像：`https://github.com/ophub/amlogic-s9xxx-armbian/releases`
- Deepin 论坛“第三方蓝奏云Linux版 + QQ音乐arm64版”：`https://bbs.deepin.org/post/298842`
- 分享链接：`https://pan.huang1111.cn/s/dke7qUV`
- QQ 音乐 Linux 下载页：`https://y.qq.com/download/download.html`
- N1 Android 9 slimBoxTv 资料（后续参考）：`https://www.right.com.cn/forum/thread-8466440-1-1.html`、`https://www.znds.com/tv-1269874-1-1.html`

> 再次提醒：`com.qq.music_1.1.8.3_arm64.deb` 是第三方移植包，不是腾讯官方发布的 Linux arm64 客户端；使用需自行评估风险。

**完。**
