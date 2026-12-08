---
title: '工厂模式'
slug: 'vanilla-patterns/factory-pattern'
---

<!-- # Factory Pattern -->

使用工厂模式，我们可以通过 **工厂方法** 来创建对象。一个工厂方法可以在不使用 `new` 关键字的情况下，返回一个新的对象。

<!-- With the factory pattern we can use **factory functions** in order to create new objects. A function is a factory function when it returns a new object without the use of the `new` keyword! -->

假设我们的应用需要很多用户，我们可以创建很多带有 `firstName`、`lastName` 和 `email` 属性的用户对象。工厂函数还会向新创建的对象添加 `fullName` 方法，该属性返回 `firstName` 和 `lastName`。

<!-- Say that we need many users for our application. We can create new users with a `firstName`, `lastName`, and `email` property. The factory function adds a `fullName` property to the newly created object as well, which returns the `firstName` and the `lastName`. -->

```javascript
const createUser = ({ firstName, lastName, email }) => ({
  firstName,
  lastName,
  email,
  fullName() {
    return `${this.firstName} ${this.lastName}`;
  },
});
```

很棒！我们现在可以通过调用 `createUser` 方法来创建多个用户了。

<!-- Perfect! We can now easily create multiple users by invoking the createUser function. -->

<div class="embed-frame"><iframe src="https://codesandbox.io/embed/divine-glade-8s5cv" title="Playground" loading="lazy" allowfullscreen></iframe></div>

工厂模式在创建复杂且可配置的对象时非常有用。我们经常会遇到这种情况：对象中的 key 和 value 都依赖于环境配置。通过工厂模式，我们可以轻松创建包含自定义 key-value 的对象。

<!-- The factory pattern can be useful if we’re creating relatively complex and configurable objects. It could happen that the values of the keys and values are dependent on a certain environment or configuration. With the factory pattern, we can easily create new objects that contain the custom keys and values! -->

```javascript
const createObjectFromArray = ([key, value]) => ({
  [key]: value,
});

createObjectFromArray(["name", "John"]); // { name: "John" }
```

<!-- ## Pros -->
## 优点

当我们需要创建很多具有相同属性的对象时，工厂模式会非常有用。一个工厂方法可以基于当前环境或者是用户自定义的配置来创建一个自定义的对象。

<!-- The factory pattern is useful when we have to create multiple smaller objects that share the same properties. A factory function can easily return a custom object depending on the current environment, or user-specific configuration. -->

## 缺点

在 JavaScript 中，工厂模式只不过是一个不用 `new` 即可返回对象的函数。[ES6 箭头函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions#Arrow_functions) 允许我们创建一个小的工厂函数，每次都可以隐式返回一个对象。

<!-- In JavaScript, the factory pattern isn’t much more than a function that returns an object without using the `new` keyword. [ES6 arrow functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions#Arrow_functions) allow us to create small factory functions that implicitly return an object each time. -->

然而，在许多情况下，每次创建新实例（而不是创建新对象）可能更节省内存。

<!-- However, in many cases it may be more memory efficient to create new instances instead of new objects each time. -->

```javascript
class User {
  constructor(firstName, lastName, email) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
  }

  fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
}

const user1 = new User({
  firstName: "John",
  lastName: "Doe",
  email: "john@doe.com",
});

const user2 = new User({
  firstName: "Jane",
  lastName: "Doe",
  email: "jane@doe.com",
});
```

## 引用
<!-- ## References -->
<!-- + [JavaScript Factory Functions with ES6+](https://medium.com/javascript-scene/javascript-factory-functions-with-es6-4d224591a8b1) - Eric Elliott -->
+ [JavaScript ES6+ 工厂函数](https://medium.com/javascript-scene/javascript-factory-functions-with-es6-4d224591a8b1) - Eric Elliott
