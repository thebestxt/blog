---
title: 'composer 使用阿里云源'
description: ''
date: '2019-08-07 17:24:31'
updateDate: '2019-08-07 17:24:31'
category: 技术学习
tags: []
---
## 所有项目都会使用该镜像地址：

```shell
composer config -g repo.packagist composer https://mirrors.aliyun.com/composer/
```

## 取消配置

```shell
composer config -g --unset repos.packagist
```

## 项目配置
```shell
composer config repo.packagist composer https://mirrors.aliyun.com/composer/
```

## 取消配置
```shell
composer config --unset repos.packagist
```

## 调试
```shell
composer -vvv require alibabacloud/sdk
```
