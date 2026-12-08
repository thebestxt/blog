---
title: '命令模式'
slug: 'vanilla-patterns/command-pattern'
---

<!-- # Command Pattern -->

通过**命令模式**，我们可以将执行具体的任务的对象和调用该任务的对象解耦。

<!-- With the **Command Pattern**, we can decouple objects that execute a certain task from the object that calls the method. -->

假设我们有一个在线视频配送平台，用户可以下单、跟踪和取消订单。

<!-- Let’s say we have an online food delivery platform. Users can place, track, and cancel orders. -->

```javascript
class OrderManager() {
  constructor() {
    this.orders = []
  }

  placeOrder(order, id) {
    this.orders.push(id)
    // return `You have successfully ordered ${order} (${id})`;
    return `你已成功点单 ${order} (${id})`;
  }

  trackOrder(id) {
    // return `Your order ${id} will arrive in 20 minutes.`
    return `你的订单 ${id} 将在 20 分钟后送达。`
  }

  cancelOrder(id) {
    this.orders = this.orders.filter(order => order.id !== id)
    return `你已成功取消订单 ${id}`
    // return `You have canceled your order ${id}`
  }
}
```

在 `OrderManager` 类中，我们创建了 `placeOrder`、`trackOrder` 和 `cancelOrder` 方法。它们在 JavaScript 中完全可用，并且可以直接调用。

<!-- On the `OrderManager` class, we have access to the `placeOrder`, `trackOrder` and `cancelOrder` methods. It would be totally valid JavaScript to just use these methods directly! -->

```javascript
const manager = new OrderManager();

manager.placeOrder("Pad Thai", "1234");
manager.trackOrder("1234");
manager.cancelOrder("1234");
```

然而，在 `manager` 实例上直接调用方法也是有缺点的。例如后面我们可能会修改某些方法名，或者更改某一些方法的功能。

<!-- However, there are downsides to invoking the methods directly on the `manager` instance. It could happen that we decide to rename certain methods later on, or the functionality of the methods change. -->

假设我们想要把 `placeOrder` 重命名为 `addOrder`，这意味着我们在项目中的任何位置都不能再调用 `placeOrder`。这在大型的程序中将会变得非常棘手。所以我们需要将方法和 `manager` 对象解耦，为每个命令创建单独的命令函数。

<!-- Say that instead of calling it `placeOrder`, we now rename it to `addOrder`! This would mean that we would have to make sure that we don’t call the `placeOrder` method anywhere in our codebase, which could be very tricky in larger applications. Instead, we want to decouple the methods from the `manager` object, and create separate command functions for each command! -->

我们来重构 `OrderManager` 类。我们不再需要 `placeOrder`, `cancelOrder` 和 `trackOrder` 方法，取而代之的，我们只需要一个方法 `excute`。这个方法将会执行任何传入的命令。

<!-- Let’s refactor the `OrderManager` class: instead of having the `placeOrder`, `cancelOrder` and `trackOrder` methods, it will have one single method: `execute`. This method will execute any command it’s given. -->

任何命令都应该可以访问 `OrderManager` 下的 `order`，我们将把命令作为第一个参数传入 `excute` 方法。

<!-- Each command should have access to the `orders` of the manager, which we’ll pass as its first argument. -->

```javascript
class OrderManager {
  constructor() {
    this.orders = [];
  }

  execute(command, ...args) {
    return command.execute(this.orders, ...args);
  }
}
```

我们需要为订单管理器创建三个 `命令 Commands`：

<!-- We need to create three `Commands` for the order manager: -->

+ `PlaceOrderCommand`
+ `CancelOrderCommand`
+ `TrackOrderCommand`

```javascript
class Command {
  constructor(execute) {
    this.execute = execute;
  }
}

function PlaceOrderCommand(order, id) {
  return new Command((orders) => {
    orders.push(id);
    // return `You have successfully ordered ${order} (${id})`;
    return `你已经成功点单 ${order} (${id})`;
  });
}

function CancelOrderCommand(id) {
  return new Command((orders) => {
    orders = orders.filter((order) => order.id !== id);
    return `你成功取消了你的订单 ${id}`;
    // return `You have canceled your order ${id}`;
  });
}

function TrackOrderCommand(id) {
  return new Command(() => `你的订单 ${id} 将在 20 分钟内送达.`);
  // return new Command(() => `Your order ${id} will arrive in 20 minutes.`);
}
```

太棒了！这些方法不再直接与 `OrderManager` 实例耦合，而是变成了独立的、解耦的函数，我们可以通过 `OrderManager` 上的 `execute` 方法调用它们。

<!-- Perfect! Instead of having the methods directly coupled to the `OrderManager` instance, they’re now separate, decoupled functions that we can invoke through the `execute` method that’s available on the OrderManager. -->

<div class="embed-frame"><iframe src="https://codesandbox.io/embed/serene-sea-41ixg" title="Playground" loading="lazy" allowfullscreen></iframe></div>

## 优点

命令模式使得方法和调用方法的实例解耦。当执行的命令具有一定的生命周期，或者需要在队列中执行，抑或是在特定的时间执行，命令模式可以让你对其拥有更多的控制权。

<!-- The command pattern allows us to decouple methods from the object that executes the operation. It gives you more control if you’re dealing with commands that have a certain lifespan, or commands that should be queued and executed at specific times. -->

## Cons

命令模式的用例收到很大的限制，并且经常会给应用程序添加不必要的样板代码。


<!-- The use cases for the command pattern are quite limited, and often adds unnecessary boilerplate to an application. -->

## 引用

+ [命令设计模式 Command Design Pattern](https://sourcemaking.com/design_patterns/command) - SourceMaking
+ [命令模式 Command Pattern](https://refactoring.guru/design-patterns/command) - Refactoring Guru
+ [命令模式 Command Pattern](https://www.carloscaballero.io/design-patterns-command/) - Carlos Caballero
