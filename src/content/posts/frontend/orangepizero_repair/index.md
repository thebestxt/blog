---
title: '一下午修一块香橙派 Zero：从红灯不亮到 WiFi 联网'
description: '本来想拆旧 iPad 的屏做桌面时钟，顺手拿朋友送的香橙派当主机，结果一下午都在修这块板子。记录从串口无输出、SD 卡槽损坏，到 SPI 启动 + U 盘系统的完整排查过程。'
date: '2026-12-12 17:40:00'
updateDate: '2026-12-12 17:40:00'
category: 技术学习
tags: ['Orange Pi', 'Linux', '硬件调试', 'U-Boot']
---

> **AI 生成说明**
>
> **本文正文（从「起因」到「后记」）全部由 AI 根据当天的真实排错会话整理撰写**，引用的对话、终端输出和测量数值都来自实际记录，没有虚构；个别口语做了书面化整理。
>
> - 模型：DeepSeek `deepseek-flash`
> - Harness：DeepSeek Harness（DSH），Web GUI 会话
> - 会话时间：2026-12-12 13:28 — 17:30（Asia/Shanghai）
> - AI 承担：文字整理、命令与脚本编写、镜像与固件校验、串口读写、部分远程操作（写 SPI、登录系统、连 WiFi）
> - 人工承担：拆装、接线、万用表测量、拍照、跑手机维修店、路由器后台确认
> - 硬件：Orange Pi Zero（H2+，512MB）、CP2102 USB-TTL、32G TF 卡 + 读卡器、2MB SPI Flash

## 起因：我本来只想做个桌面时钟

家里有一台旧 iPad，屏幕还能用，扔了可惜。我的计划很简单：把屏拆下来，配一块驱动板，做成一个迷你桌面时钟，摆在桌上。

驱动板需要一个主机来输出画面。我想起朋友之前送的一块香橙派，一直吃灰，正好拿来用——装个桌面版 Linux，接上屏，跑个时钟页面，完美。

于是下午一点半，我坐下来，打开对话框，敲下第一句话：

> 我这有一个朋友之前送的香橙派 zero3，我还买了调试板。我应该怎么连接调试板，在本机可以连到系统的 shell 里

四个小时后，时钟没做成，但我把一块「红灯不亮、串口全静默、被判死刑」的板子救活了。

这篇文章就是这四个小时的完整记录。不是教程，是一次真实的排错流水账，里面有很多弯路，也有几个现在回头看非常低级的错误。

## 第一幕：连型号都记错了

我一开始很确定它是 **Zero 3**。于是按 Zero 3 的资料准备：调试串口在板边，是三个过孔，多数批次没焊排针，需要自己焊或者用探针顶。

直到准备接线时我才发现不对——我手上这块板子，调试串口是**网口旁边一个焊好的 3pin 排针**，而且板子上印着 `H2+`。

查了一下才确认：这是 2016 年的 **Orange Pi Zero**，全志 H2+，45×46mm，和 Zero 3（H618）完全是两代东西。

| | Zero 3 | **Zero（我这块）** |
|---|---|---|
| SoC | H618 | **H2+** |
| 调试串口 | 板边 3 个过孔 | **网口旁 3pin 排针** |
| 视频输出 | Micro HDMI | **无 HDMI**，只有 13pin 转 CVBS |
| 26pin | 已焊排针 | **空孔** |
| 供电 | Type-C | **Micro-USB（OTG）** |

**教训一：动手之前先确认型号。** 型号记错，后面每一步资料都是错的。

## 第二幕：MobaXterm 里什么都没有

按 Zero 的资料接好线：USB-TTL 模块插电脑，三根杜邦线接到网口旁的 3pin（GND、TX、RX 交叉），波特率 115200 8N1。

打开 MobaXterm，选串口，连接。

**一片空白。**

这时候最容易慌，但我先做了一件对的事：**先确认「到底有没有数据进来」**，而不是怀疑软件。

在 PowerShell 里列串口：

```powershell
[System.IO.Ports.SerialPort]::GetPortNames()
```

结果出现了 `COM3`，注册表里对应 `\Device\VCP0`——这是 **CP210x（Silicon Labs）** 的典型命名，说明调试板上的 USB 转串口芯片已经被系统正确识别，驱动没问题。

直接从脚本里打开 COM3 监听 6 秒：

```
opened COM3 @115200, listening 6s...
bytes: 1
```

**6 秒只收到 1 个字节**，还是个噪声字节。这就排除了 MobaXterm 的问题——**根本没有数据进来**。

接下来做了整个下午最有价值的一个测试：**回环测试**。

把模块自己的 TX 和 RX 用一根线短接，然后发一串字符：

```powershell
powershell -ExecutionPolicy Bypass -File .\ref\loopback-test.ps1 -Port COM3
```

结果：

```
已打开 COM3 @115200，发送测试字符串 3 次...
结果：收到 78 字节回显 ->
LOOPBACK-TEST-1234567890
LOOPBACK-TEST-1234567890
LOOPBACK-TEST-1234567890
```

**78 字节全对。** 模块、驱动、串口参数、供电，全部正常。

结论非常明确：问题不在电脑这一侧，在「板子 → 模块」这一段。

**这个方法强烈建议记下来**：串口没输出时，先短接 TX/RX 做回环。能回显，就说明后面所有的怀疑方向都该指向板子，而不是软件。

## 第三幕：红灯不亮，和一次关键误判

板子上有个红色 LED，从上电开始就没亮过。

我当时的判断是：**红灯是电源灯，不亮就是没电。**

于是开始查供电：

- 万用表量 26pin 的 **1 脚（3.3V）** 对 GND：**3.3V**，正常；
- 量 **2 脚（5V）** 对 GND：**5V**，正常。

两条主供电轨都在，说明板子其实是有电的。但我仍然不放心，又换了数据线、换了 5V/2A 充电头，红灯依旧不亮。

然后量了调试串口的 **TXD 对 GND**：

```
3.5mV
```

UART 空闲时 TX 应该是稳定的 3.3V（被上拉或被 SoC 驱动），3.5mV 意味着这根线是**浮空**的。

到这里可以推出一个很关键的结论：

> **SoC 没有初始化 UART0。**

而在 Allwinner 平台上，UART 是由卡里的 `boot0`（SPL）启动后才打开的。UART 不工作，说明 **BootROM 根本没走到加载 boot0 那一步**。

**这里我犯了一个错**：一直把「红灯不亮」当作「没电」的证据。实际上这颗红灯在部分批次上是 GPIO 状态灯，不是硬连电源的指示灯。后来绿灯亮起、系统跑起来之后，红灯依然没亮——它可能本来就是坏的，或者压根不归电源管。

**教训二：指示灯只能当参考，不能当结论。** 真正的证据是电压和日志。

## 第四幕：FEL——整个下午的转折点

板子有电、SoC 有可能在跑、但串口一个字节都没有。卡也换了、镜像也重烧了，还是不行。

这时候我想起 Allwinner 芯片的一个特性：**BootROM 找不到任何可启动介质时，会进入 FEL 模式**，通过 USB OTG 等待主机下发程序。

也就是说，如果板子现在正处于「找不到启动设备」的状态，把它插到电脑上，电脑应该能枚举出一个特定设备。

于是把 Micro-USB（OTG 口）插到电脑，用 `pnputil` 查当前连接的设备：

```powershell
pnputil /enum-devices /connected
```

在一堆设备里看到了这一行：

```
Instance ID: USB\VID_1F3A&PID_EFE8\5&cc3f949&0&10
Status:      Problem (代码 28，没有驱动)
```

`VID_1F3A` 是 Allwinner，`PID_EFE8` 是 FEL。

**这一刻整个下午的方向都变了。**

它说明：

- SoC 是活的；
- 内存、时钟、供电都正常；
- 板子没有坏；
- 唯一的问题是——**它读不到启动介质**。

**教训三：当「没输出」和「有电」同时成立时，去找芯片自己的状态指示（比如 FEL），比继续猜供电有效一百倍。**

## 第五幕：卡、镜像、烧录，三个连环误判

既然确认是读不到启动介质，嫌疑就集中在 TF 卡上。这一段我走了最多弯路。

### 误判一：32G 是不是太大了

我第一反应是容量问题。其实 H2+ 支持 SDHC，**32G 正好是上限，完全能用**，真正容易出兼容问题的是 64G 以上的 SDXC。但当时不知道，白纠结了一阵。

### 误判二：读卡器坏了

把卡插到电脑上，Windows 一直显示「无介质」。我一度以为读卡器坏了。

后来才明白：**烧过 Linux 镜像的卡，在 Windows 里本来就看不到内容**。镜像只有一个 ext4 分区，Windows 不认识，表现就是没有盘符或者提示「需要格式化」。

我当时还真的点了格式化——**这一步把镜像直接抹了**，卡变成了一个 1.31G 的空 FAT 分区。

### 误判三：镜像是不是有问题

为了确认镜像，我干脆把 `.img` 文件拆开看了它的 MBR：

```
#   type  boot   LBA start   sectors    size GiB
1   0x83         8192        2752512    1.312
```

整个镜像只有一个分区，类型 `0x83`（Linux），起始 LBA 8192，大小 1.312 GiB。再检查 8KB 偏移处：

```
0x2000: 16 00 00 ea 65 47 4f 4e 2e 42 54 30 ...
        ....eGON.BT0
```

`eGON.BT0` 是 Allwinner 的引导头，说明镜像是可启动的；分区里是 ext4（magic `0xEF53`）。

再算 SHA256 和官方 `.sha` 文件对比：

```
1CCB83D87655CCE5F75A19B4FF8526D94A2EEFB8B534ABAD6B20F4718FDA6C36
```

**完全一致。** 镜像没问题，文件完整。

那问题只能出在「板子读卡」这一步。

### 最后：换卡、按压、清洁，全试了

换了第二张 32G 卡，重新烧录，Etcher 绿勾，烧完 Windows 提示格式化（正确现象），插到板子上——**还是 FEL**。

按住卡上电、擦金手指、检查卡槽，都没用。

最后拿去楼下手机维修店，师傅看了一眼说：**卡槽坏了。**

到这里，SD 卡这条路正式判死。

## 第六幕：换一条路——从 SPI 启动

卡槽坏了，但 SoC 是好的。那就绕开卡槽。

Allwinner H2+ 的 BootROM 支持从 **SPI NOR Flash** 启动。这块板子上正好有一颗 **2MB 的 SPI Flash**，容量不大，放不下系统，但**放一个 U-Boot 绰绰有余**。

思路就变成了：

```
SPI Flash（2MB）  →  U-Boot  →  扫描 USB  →  读卡器里的 TF 卡（系统）
```

这样一来，SD 卡槽坏不坏都不影响使用。

### 缺的那块砖：U-Boot 二进制

香橙派官网只提供整机镜像，不单独给 U-Boot。而镜像里的 bootloader 是给 SD 卡用的，直接抄到 SPI 上不工作。

最后在 Armbian 的软件包里找到了现成的：

```
linux-u-boot-orangepizero-current_26.11.6_armhf__2026.07-...deb
```

包里的 `u-boot-sunxi-with-spl.bin` 就是我要的东西。

拿到之后先别急着写，**先检查这个二进制能不能用**：

| 检查项 | 结果 |
|---|---|
| 文件大小 | 550,200 字节（2MB 装得下） |
| 头部 | `eGON.BT0` + `SPL` ✓ |
| 内嵌板名 | `sun8i-h2-plus-orangepi-zero` ✓ 正是这块板 |
| SPL 里的驱动 | 字符串 `sunxi SPI` ✓ 支持 SPI 启动 |
| U-Boot proper | 位于 0x8000，uImage magic `27 05 19 56` ✓ |

关键就是 `sunxi SPI` 这个字符串——它证明这个 SPL 带 SPI 驱动，能从 SPI Flash 继续加载 U-Boot。

### 工具：xfel + WinUSB 驱动

操作 FEL 用的是 [xfel](https://github.com/xboot/xfel)（比 sunxi-tools 的 Windows 支持好），驱动用 Zadig 装 WinUSB。

Windows 下 FEL 设备默认没有驱动（就是前面那个「代码 28」），用 Zadig：

1. 以管理员身份运行；
2. `Options` → 勾选 `List All Devices`；
3. 选 `USB Device (VID_1F3A&PID_EFE8)`；
4. 目标驱动选 **WinUSB**；
5. `Replace Driver`。

装好之后：

```
$ xfel version
AWUSBFEX ID=0x00168000(H2/H3) dflag=0x44 dlength=0x08 scratchpad=0x00007e00
```

能跟芯片通信了。

### 先备份，再写入

```
$ xfel spinor
Found spi nor flash 'SFDP' with 2097152 bytes

$ xfel spinor read 0 0x200000 spi-backup.bin
```

读出来一看：**2MB 全部是 0xFF**。也就是说这块 SPI Flash 之前是完全空的——这解释了为什么之前 SPI 启动没发生过，也说明写坏了也没有「原有数据」可丢。

写入：

```
$ xfel spinor erase 0 0x100000
$ xfel spinor write 0 u-boot-sunxi-with-spl.bin
100% [================================================] 537.305 KB, 77.996 KB/s
耗时 15.2 s
```

写完立刻回读校验：

```
源文件: 1AC66A13E86C6EFB93645B90C08CC878C208F73005F4E9B11566AB24908A5F53
回读值: 1AC66A13E86C6EFB93645B90C08CC878C208F73005F4E9B11566AB24908A5F53
```

一致。

然后复位：

```
$ xfel reset
```

**FEL 设备从设备管理器里消失了。**

这说明板子没有回到 FEL——它从 SPI 读到了 U-Boot，跑起来了。

那一刻绿灯亮了。这块板子，活了。

## 第七幕：好了，但串口又坏了

板子启动了，串口却没有输出。之前是「一个字节都没有」，现在是**一堆乱码**。

把乱码的字节打出来看：

```
115200 采样：0x00 ×82, 0x3f ×44
```

全是 `0x00` 和 `0x3f`。这不是「波特率不对」的典型特征（波特率错通常是规律的重复字节），更像是**接收脚接到了错误的地方，收到的是噪声**。

又扫了一遍常见波特率（115200 / 1500000 / 921600 / 460800…），全是乱码。

于是回到最原始的方法：**看照片，一根一根对线。**

照片放大之后问题一目了然：

- **模块那端**：一个 4pin 黑色插头压在 `GND / RX / TX / VCC` 四个针上——**VCC 其实一直插着**；
- **板子那端**：只有 3 根线进了 3pin 排针。

两头线数都不一样（4 对 3），中间必然错位。

### 用通断档找 GND，又发现一个坑

这次学乖了，用万用表的通断档确认 GND。

第一个坑：**网口的金属壳不响**。

这很反直觉——大多数板子的 RJ45 屏蔽壳是接地的。但 Zero 支持 PoE，金属壳做了隔离，**它不是 GND**。

第二个发现：把黑笔挪到 **Micro-USB 供电口的外壳**上，再点 3pin 最外侧那个针——**响了**。

所以：**3pin 最外侧的针是 GND**，网口壳不能拿来当参考地。

### 重接：用 3 根独立的线

不用那根 4pin 排线了，换成三根独立的杜邦线：

| 模块 | 板子 |
|---|---|
| GND | 最外侧（通断档确认） |
| RX | 最内侧（TXD） |
| TX | 中间（RXD） |

VCC 不接。

上电。

**这次串口终于清爽了。**

## 第八幕：系统起来了

```
U-Boot SPL 2026.07_armbian-2026.07-... (Nov 12 2026)
U-Boot 2026.07_armbian-... Allwinner Technology
U-boot loaded from SPI
Found U-Boot script /boot/boot.scr
## Loading Ramdisk ... OK
## Loading Device Tree ... OK
Loading, please wait...
Begin: Loading essential drivers ... done.
...
Welcome to Orange Pi 2.0.8 Buster!
orangepizero login:
```

从 SPI 的 U-Boot，到 U 盘上的 `/boot/boot.scr`，再到内核、initramfs、rootfs，整条链自动跑通了。

登录：

```
orangepizero login: root
Password: orangepi
```

进去看块设备：

```bash
$ lsblk
NAME   MAJ:MIN RM   SIZE RO TYPE MOUNTPOINT
sda      8:0    1  29.7G  0 disk
└─sda1   8:1    1  29.4G  0 part /
zram0  254:0    0    50M  0 disk /var/log
zram1  254:1    0 246.3M  0 disk [SWAP]
```

系统盘就是读卡器里的那张卡（`sda1`），首次启动自动扩容到了 29.4G。

内核命令行也印证了这一点：

```
root=UUID=b2ac1ef4-... rootwait rootfstype=ext4 console=ttyS0,115200
ubootsource=usb
```

`ubootsource=usb` 这句挺有意思——U-Boot 自己记录了它是从 USB 启动的。

### 一次无人值守的重启验证

为了确认「以后上电就能用」，直接执行 `reboot`，然后什么都不碰，盯串口：

```
U-Boot SPL 2026.07 ...
U-Boot 2026.07 ...
U-boot loaded from SPI
Found U-Boot script /boot/boot.scr
...
Welcome to Orange Pi 2.0.8 Buster!
orangepizero login:
```

**全自动，一次成功。**

> 日志里有一句 `Loading Environment from SPIFlash... Invalid bus 0 (err=-19)`，不影响启动，只是 U-Boot 的环境变量存不住（`saveenv` 无效）。2MB 的 SPI 没给 env 留位置，属于正常现象。

## 第九幕：联网，最后一个坑

系统起来了，但 `eth0` 和 `wlan0` 都是 DOWN。我家里有 WiFi，先试无线。

我一直以为 SSID 是 `bigc`，密码就是家里那个。执行：

```bash
nmcli device wifi connect bigc password <你的密码>
```

报错：

```
Error: No network with SSID 'bigc' found.
```

扫一遍才发现，实际 SSID 是 **`bigc2.4G`**——`bigc` 应该是 5G 那个。

而且这块板的无线芯片是 **XR819，只支持 2.4G**，就算有 5G 也连不上。

```bash
nmcli device wifi connect bigc2.4G password <你的密码>
```

```
Device 'wlan0' successfully activated.
```

拿到 IP：

```
inet 192.168.3.123/24
default via 192.168.3.1 dev wlan0
```

从电脑测一下 SSH 端口：

```powershell
Test-NetConnection 192.168.3.123 -Port 22
TcpTestSucceeded = True
```

然后就能 `ssh root@192.168.3.123` 了。串口这个救命通道，到此可以功成身退。

## 复盘：这次踩过的坑

| 坑 | 现象 | 正确做法 |
|---|---|---|
| 记错型号 | 按 Zero 3 的资料接 Zero | 先看板子丝印，确认 SoC 型号 |
| 用 4pin 排线 | 两端线数不一致，线序错位 | 用独立的单根杜邦线，一根一根接 |
| VCC 误接 | 模块的 VCC 也插上了 | 串口只接 GND/TX/RX，VCC 不接 |
| 拿网口壳当 GND | 通断档不响 | 用 USB 口外壳或 26pin 的 GND |
| 把红灯当电源灯 | 红灯不亮就以为没电 | 以电压和 FEL 状态为准 |
| 格式化烧好的卡 | 镜像被抹掉 | Windows 提示「需要格式化」时点取消 |
| 以为 Windows 看不到卡就是坏了 | 读卡器显示「无介质」 | ext4 分区 Windows 本来就不认 |
| 怀疑波特率 | 乱码后疯狂换波特率 | 先怀疑接线，乱码多半是接错脚 |
| 忘了要先备份 SPI | 差点直接写 | 写之前先 `spinor read` 备份 |

还有一些「现在看很简单、当时很懵」的点：

- **FEL 是判断 SoC 死活的黄金标准**。能枚举出 `VID_1F3A&PID_EFE8`，就说明芯片、内存、时钟、供电都是好的。
- **UART 不输出，不等于 SoC 没跑**。要区分「没启动」和「启动了但串口坏了」。
- **镜像里的 `eGON.BT0`** 可以快速判断一个 Allwinner 镜像是不是可启动的。
- **SPI 启动的关键**是 SPL 里要有 SPI 驱动，检查二进制里有没有 `sunxi SPI` 这类字符串就能预判。

## 一些留着备用的命令

```bash
# 串口控制台（Windows）
powershell -ExecutionPolicy Bypass -File .\serial-console.ps1 -Port COM3 -LogPath .\boot.log

# 回环测试
powershell -ExecutionPolicy Bypass -File .\ref\loopback-test.ps1 -Port COM3

# FEL 操作
xfel version
xfel spinor
xfel spinor read 0 0x200000 spi-backup.bin
xfel spinor write 0 u-boot-sunxi-with-spl.bin
xfel reset

# 板子上
nmcli device wifi connect <SSID> password <PASSWORD>
nmcli device status
ip -4 addr show
lsblk
```

## 后记：接下来才是正事

到这一刻，派修好了：**SPI 引导 + U 盘系统 + WiFi 联网 + SSH 可登**。

但桌面时钟还没开始做。

接下来要做的事，反而回到了我熟悉的领域：

1. **确认 iPad 屏的型号**，配对应的驱动板（eDP/LVDS，供电和接口都要对上）；
2. **决定系统形态**：现在装的是 Debian Buster server，没有桌面。要做时钟，可以跑一个全屏的网页或者 Qt 程序，甚至不装桌面环境，直接 framebuffer 输出；
3. **考虑供电和外壳**：一块屏 + 驱动板 + 派 + 读卡器，怎么塞进一个能摆在桌上的壳子里；
4. **把读卡器换成 U 盘**：读卡器当系统盘终究不稳，换个 16G 的小 U 盘，用同样的方法烧镜像就行。

另外提醒自己一句：这块板子跑的是 2020 年的 Debian Buster，软件源大概率已经失效，装东西之前得先换源。

一个下午，时钟没做成，但捡回了一块板子。

也不算亏。
