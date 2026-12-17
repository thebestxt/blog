---
title: '斐讯 N1 刷机记：从原厂盒子到桌面中控台'
description: '拆 iPad 屏做桌面中控台，主机从香橙派换成了斐讯 N1。记录打开 ADB、fastboot 降级、USB Burning Tool 线刷 webpad 固件的完整过程，以及刷机后换 Projectivy Launcher、装 Fully Kiosk 和 QQ 音乐 Pad 版的选择。'
date: '2026-12-17 20:50:00'
updateDate: '2026-12-17 20:50:00'
category: 技术学习
tags: ['斐讯N1', 'Android TV', '刷机', 'Projectivy', 'Fully Kiosk']
---

> **AI 生成说明**
>
> **本文正文（从「为什么是 N1」到「后记」）全部由 AI 根据 2026-12-16 23:44 — 2026-12-17 20:36 的真实对话会话整理撰写**，引用的命令、版本号、校验值都来自实际记录；口语做了书面化整理。
>
> - 模型：DeepSeek `deepseek-flash`
> - Harness：DeepSeek Harness（DSH），Web GUI 会话
> - 会话时间：2026-12-16 23:44 — 2026-12-17 20:36（Asia/Shanghai）
> - AI 承担：查资料、整理刷机步骤、分析驱动问题、校验镜像、写过程记录
> - 人工承担：购买硬件、执行刷机、物理接线、验证结果
> - 硬件：斐讯 N1（Amlogic S905D，2GB RAM / 8GB eMMC）、双公头 USB 线、Windows 电脑

## 为什么是 N1

上一篇文章里，我为了拆旧 iPad 的屏做桌面时钟，把朋友送的那台香橙派 Zero 修好了。但它有个致命的问题：**没有 HDMI**——H2+ 这颗 SoC 本来就没这个模块，板子上只有 13pin 引出的 CVBS。

于是开始找替代的主机：

1. **Orange Pi Zero 2W**：有 micro HDMI，官方支持 Android 12 TV 和 Armbian，小而省电。但**4G 版涨到 500 多块**，比那块 iPad 都不值，pass；
2. **斐讯 N1**：Amlogic S905D，2G+8G，千兆网口，HDMI 2.0，二手 90~110 块，能跑 Android TV 也能刷 Armbian，是 N1 圈子里的老牌钉子户。

最后买了 N1。目标从「桌面时钟」升级成了「桌面中控台」：装 QQ 音乐、蓝牙连哈曼卡顿、配触控屏。

N1 的原厂系统是斐讯的 Android TV 7.1.2（天天链），能用，但：绑账号、广告多、装不了第三方桌面，也不能 root。所以第一件事就是**刷机**。

## N1 刷机的整体流程

这个盒子刷 Android TV 固件的套路比较固定：

```
原厂系统 → 打开 ADB → adb 进 fastboot → 刷 2.19 降级分区
        → 进 USB 线刷模式 → USB Burning Tool 刷 TV 固件
```

其中「降级」是必须的：原厂高版本固件会锁住 bootloader，不让直接线刷第三方固件，得先把 boot / bootloader / recovery 三个分区降回 2.19。

### 打开 ADB

在 N1 的设置里找到「固件版本」，**连续点击 4 次**，屏幕会提示「ADB 已打开」。这个状态重启后仍然保持。

盒子和电脑在同一个局域网（`192.168.3.60`），然后：

```powershell
adb connect 192.168.3.60:5555
```

### adb 工具：用 winget 装

电脑上本来没有 adb，最省事的办法：

```powershell
winget install Google.PlatformTools
```

装完重开终端，`adb version` 有输出就行。注意 `fastboot` 可能不在 PATH 里，要么先 cd 到 platform-tools 目录，要么用完整路径：

```
C:\Users\t\AppData\Local\Microsoft\WinGet\Packages\Google.PlatformTools_...\platform-tools\adb.exe
```

### 进 fastboot，然后被驱动卡住

```powershell
adb shell reboot fastboot
```

盒子重启后进入 fastboot，但电脑这边 `fastboot devices` 一直是空的。

看设备管理器，多出一个带着黄色感叹号的设备：

```
USB\VID_18D1&PID_0D02
Device Description: Unknown
Problem Code: 28 (CM_PROB_FAILED_INSTALL)
```

- `VID_18D1` = Google（Android 通用 VID）；
- `PID_0D02` = fastboot 设备；
- 代码 28 = **没有驱动**。

**注意：`adb connect` 走网络，不需要驱动；`fastboot` 走 USB，必须要驱动。**

去 Google 下了 **USB Driver r13**（`usb_driver_r13-windows`），解压后在设备管理器里右键那个未知设备 → 更新驱动程序 → 浏览到解压出来的 `usb_driver` 目录。装完后设备变成 `Android ADB Interface`（Google, Inc.），然后：

```
> fastboot devices
????????????    fastboot
```

那串 `????` 是 N1 序列号非 ASCII 导致的，**能显示 `fastboot` 就说明识别成功了**。

### 刷降级分区

降级包来自 GitHub 上的 [dreamrover/phicomm-n1](https://github.com/dreamrover/phicomm-n1)，`firmware_2.19/` 里有三个文件：

| 文件 | 大小 |
|---|---|
| `boot.img` | 13.53 MB |
| `bootloader.img` | 0.64 MB |
| `recovery.img` | 17.45 MB |

（这个仓库顺手还带了 Amlogic USB Burning Tool 的两个版本和 MaskROM 短接示意图，很省事。）

```powershell
fastboot flash bootloader bootloader.img
fastboot flash boot boot.img
fastboot flash recovery recovery.img
fastboot reboot
```

重启后验证一下版本：

```powershell
adb shell getprop ro.build.display.id
# N1_A0_V2.19_A00_0307_NS
```

**Android 7.1.2，版本到 2.19，降级成功。**

> 顺带一提：adb shell 是 `uid=2000(shell)`，不是 root；`adb root` 会卡住没反应，这个不影响刷机，不用管。

### 第一次 `reboot update` 失败了

按教程，进入线刷模式要执行：

```powershell
adb shell reboot update
```

结果盒子重启之后**又回到了 Android**（adb 又连上了，IP 还是 192.168.3.60），设备管理器也没有出现 `WorldCup Device`。

当时排查了一圈，最后定位到：**USB Burning Tool 必须先在「开始」状态等着**，盒子进线刷模式时它才能接住；另外第一次试的时候工具还没准备好，WorldCup 驱动也还没确认。后来确认：**USB Burning Tool 安装时会把 WorldCup 驱动一起装上**（系统驱动里有 `oem42.inf`，`libusb-win32`，`worldcup_device.inf`），不用单独装。驱动文件在：

```
C:\Program Files (x86)\Amlogic\USB_Burning_Tool\WorldCup_Device\
```

### 线刷 webpad 固件

固件选了 **webpad 官改 v2.2**（`N1_mod_by_webpad_v2.2_20180920.img`，1.28 GB），Android 7.1.2，精简、root、能装第三方桌面。

来源是 Google Drive 的一个文件夹（收集了 webpad、Rush、Lilith 几个固件）：
`https://drive.google.com/drive/folders/1nCz-nfmoxHBjTjaDaGsjZbSZOo_nUIir`

校验了一下：

```
文件大小: 1,369,430,412 字节
MD5:   012E6684E60D8B86F8882CE82002CD51   （与 hash.txt 一致）
SHA256: 6ADFFE7F9085DDD5411930D7FB1829F2B06C281255DFCF9B73822884BE208863
```

刷机步骤：

1. USB Burning Tool **2.1.7.3** → 文件 → 导入烧录包 → 选上面的 `.img`；
2. **「擦除 flash」和「擦除 bootloader」都不勾**（webpad 教程这么要求）；
3. 点「开始」，让工具处于等待设备状态；
4. 双公头 USB 线：电脑 ↔ N1 **靠近 HDMI 口的 USB 口**；
5. `adb connect 192.168.3.60:5555` → `adb shell reboot update`；
6. 设备管理器出现 `WorldCup Device`，工具开始烧录；
7. **100%，显示成功**。

刷完后没做「恢复出厂设置」，直接用着，系统自带的一些 App 还挺好用。能正常进系统，没卡。

## 刷完之后：桌面和 Kiosk

先聊一下为什么不装「普通安卓平板系统」：

- N1 能刷的 ROM 全是 **Android TV 官改**（webpad / YYF / rush_mod 这类），没有可用的 AOSP 平板系统——Amlogic 的驱动闭源，没人做移植；
- 而且触控屏在 Android 下默认**只有单点**（规格表写的，改内核才有多点），平板 UI 的多点手势本来也用不上；
- 2GB 内存跑平板级 UI 只会更卡。

TV 系统看起来「奇怪」，主要是桌面和应用都按遥控器设计。解决方式不是换系统，而是**换桌面**。

### Projectivy Launcher

- GitHub：[spocky/miproja1](https://github.com/spocky/miproja1/releases)，包名 `com.spocky.projengmenu`，4.74，要求 Android 6.0+；
- 无广告、可定制壁纸/图标包/显示配置，对老设备友好；
- 已安装并设为**默认桌面**。

### Fully Kiosk Browser

- 官网 APK：[Fully-Kiosk-Browser-v1.61.4.apk](https://www.fully-kiosk.com/files/2026/10/Fully-Kiosk-Browser-v1.61.4.apk)，包名 `de.ozerov.fully`；
- 支持 Android 6~17，正好覆盖 N1 的 7.1.2；
- 用途：全屏加载自己的网页中控台，开机自启、屏保、远程管理都有；
- 已安装，还没配置——这周还没顾上研究它怎么用，PLUS 授权（€8.90/台）能不能接受也还没想。

### QQ 音乐：TV 版 vs Pad 版

这是个小坑。QQ 音乐的会员分两种：

- **TV 会员**：单独售卖，TV 版 App 只认这个；
- **普通绿钻**：只能在移动端用。

我开的是普通包年绿钻，TV 版装上去提示会员不可用。最后的选择是：**装安卓 Pad 版**（官网 `https://y.qq.com/download/download.html`），走移动端权益，能登录、能正常用。

> 官方会员协议其实写了「付费会员服务可在移动端使用，但不可在电视端使用」，所以把 Pad 版装在 TV 盒子上属于非官方用法，自己用着没毛病，别拿去商用就行。

## 还没做的事

- **蓝牙**：还没配对哈曼卡顿，等屏幕装好再说；
- **HDMI 分辨率**：还没设，同样等装完屏幕再调；
- **iPad 还没拆**：屏幕、触控、驱动板这部分完全没动。

这台 N1 现在的定位是「桌面中控台的主机」：上一台修好的 Orange Pi Zero 已经放弃拿来连这块屏了，之后回去当个小服务器。上一篇文章在这里：[一下午修一块香橙派 Zero：从红灯不亮到 WiFi 联网](/blog/frontend/orangepizero_repair/)。

## 踩过的坑

| 坑 | 现象 | 解决 |
|---|---|---|
| 不会开 ADB | 找不到开关 | 设置里连点「固件版本」4 次 |
| fastboot 不识别 | 设备管理器出现 `VID_18D1&PID_0D02`，代码 28 | 安装 Google USB Driver r13 |
| fastboot 显示 `????` | 以为没识别 | N1 序列号非 ASCII，正常现象 |
| `reboot update` 回安卓 | 设备管理器没 WorldCup | USB Burning Tool 先点「开始」，驱动随工具已安装 |
| 线刷选项 | 不知道勾不勾擦除 | webpad 教程要求两项都不勾 |
| QQ 音乐会员 | TV 版要 TV 会员 | 改装安卓 Pad 版，普通绿钻可用 |
| 平板系统 | 找不到 AOSP ROM | 不用换系统，换 Launcher 即可 |

## 常用命令

```powershell
# 装 adb/fastboot
winget install Google.PlatformTools

# 连接与重启
adb connect 192.168.3.60:5555
adb shell reboot fastboot      # 进 fastboot
adb shell reboot update        # 让盒子进 USB 线刷模式（工具要先在等待状态）

# 降级
fastboot flash bootloader bootloader.img
fastboot flash boot boot.img
fastboot flash recovery recovery.img

# 版本确认
adb shell getprop ro.build.display.id
```

## 后记

到这一步，N1 已经是一个刷好 webpad 2.2、换了 Projectivy 桌面、装了 Fully Kiosk 和 QQ 音乐 Pad 版的 Android TV 盒子，能正常登录放歌。

接下来才是最初的计划：拆 iPad、把已经买好的驱动板和触控屏接上、装进壳子里。等这些弄完，再来写下一篇文章。
