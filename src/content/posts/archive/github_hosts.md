---
title: '设置 hosts 让 github 飞上天'
description: ''
date: '2019-12-26 18:26:11'
updateDate: '2019-12-26 18:26:11'
category: 技术学习
tags: []
---
这篇文章解决的是，在服务器上执行`git clone`时龟速的问题。

# hosts
```shell
151.101.185.194 github.global.ssl.fastly.net
192.30.253.112 github.com
```

##如果自己会修改hosts和刷新dns缓存，就别往下看了。##

# 修改hosts
## mac和linux下

编辑
```shell
/etc/hosts
```

## windows下

编辑
```shell
c:\\windows\\system32\\drivers\\etc\\hosts
```

把上边的hosts配置项复制进去，保存。

# 刷新dns缓存

刷新dns缓存可以使新的hosts配置立即生效。
不刷新也可能生效，看你电脑心情。

## windows下
按Winkey+R，在弹出的运行窗口中粘贴
```shell
ipconfig /flushdns
```

## mac下
在终端中执行命令
```shell
sudo killall -HUP mDNSResponder
```

## linux下
在终端中执行命令
```shell
/etc/init.d/network restart
```
