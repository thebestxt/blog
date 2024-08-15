# 变量

## 变量

变量默认不可变，添加 `mut` 使其可变。

```rust
let x = 1;
let mut y = 123;
```

## 常量

常量永远不可变。

```rust
const LIGHT_SPEED = 300000000;
```

## 隐藏
<<< ./code/src/main.rs#shadowing

```shell
$ cargo run 

x in scope: 12
outer x : 6
```