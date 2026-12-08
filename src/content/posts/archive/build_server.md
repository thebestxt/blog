---
title: '搭建一整套服务器'
description: ''
date: '2022-08-16 15:17:46'
updateDate: '2022-08-16 15:17:46'
category: 技术学习
tags: []
---
## 硬件准备

主板：B310m
CPU：i5 8400F
内存：2 x 8G
硬盘：240 SSD，3T HDD
电源：额定功率 200w
机箱

## 服务器规划

由于使用的小米路由器，所以内网下所有设备的ip都是 192.168.31.* 。

### 主机

内网ip：192.168.31.50

1. hyper-v
2. SMB 文件服务


### 虚拟机 1：web 服务

内网ip：192.168.31.51
ssh 端口：2201

1. nginx
2. php、php-fpm、swoole
3. node.js


### 虚拟机 2：数据库服务

内网ip：192.168.31.52
ssh 端口：2202

1. mysql
内网端口：3306
外网端口：3000
用户名和密码：

2. redis
内网端口：6379
外网端口：3001
密码：

3. mongodb
内网端口：27017
外网端口：3002
用户名和密码：

4. nginx


### 虚拟机 3：运维服务

内网ip：192.168.31.53
ssh 端口：2203

1. gogs

内网端口：3000
外网端口：3003
外网访问地址：http://gogs.xtzero.me:3003

得建个 git 用户，git 用户密码得记。

2. jenkins
内网端口：8080
外网端口：3004
外网访问地址：http://jenkins.xtzero.me:3004

3. git
4. nginx
5. java 1.8
6. daemonize

### 虚拟机 4：文档、ddns、日志

内网ip：192.168.31.54
ssh 端口：2204

1. yapi

内网端口：3001
外网端口：3005
外网访问地址：http://yapi.xtzero.me:3005

2. ddns
3. nginx
4. nodejs
5. 日志服务（还没看）

### 虚拟机 5：邮件服务

内网ip：192.168.31.55
ssh 端口：2205

1. SMTP 邮件服务（还没看）

## 实施顺序

1. 主机安装 windows server
2. 主机安装 hyper-v
3. 主机安装 SMB服务
4. 主机安装向日葵
5. ddns
6. gogs
7. jenkins
8. mysql、redis
9. web 服务
10. 剩下的随便装了

## 具体实施过程

> 等 12 月服务器到期之前实际安装的时候再记录。
