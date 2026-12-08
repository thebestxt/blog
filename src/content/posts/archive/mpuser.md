---
title: '小程序开发的用户认证机制'
description: ''
date: '2018-05-23 15:17:46'
updateDate: '2018-05-23 15:17:46'
category: 技术学习
tags: []
---
[原文](https://mp.weixin.qq.com/s/U5Cs8WFAm-N6t0GqsyuCgg)

小程序的认证机制是，用户登录的时候会获取到一个临时登录凭证“Code”，开发者需要使用这个code在后端发包获取openid和session_key。对于我本次开发的需求，只需要openid就够了。


实施方案：

在app.js中加入登录入口(wx.login)，取到Code后发给后端获取openid。检查是否已经填写用户信息（昵称、头像、签名），如果已经填写过，则欢迎用户进入小程序；如果没有填写过，提醒用户填写。


小程序的前端代码

![1](/uploads/archive/mpuser/2fbde99b0e7f73efe506ff3e7538c69c.png)

每次登陆的话，都会产生一个session_key，本来准备使用这个当token用，但是小程序文档中提到，不应该将session_key下发到小程序。万一哪天这个key变成了重要的东西，我又得重新写登陆模块。于是，我搞了一个自己的token。


![3](/uploads/archive/mpuser/f71481f1cdafdbaf985c2317110111fa.png)
![2](/uploads/archive/mpuser/f6fd8c28a19e9ec7fc5f00cf589fe588.png)


于是，每次进入小程序就会有登陆成功的提示了。

![4](/uploads/archive/mpuser/6d4a3b40b96c2b18470f7bae567f25c0.png)

![5](/uploads/archive/mpuser/11935261a46d6e4a56421e386dcfeddd.png)
