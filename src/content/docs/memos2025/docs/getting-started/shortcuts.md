---
title: '捷径'
slug: 'memos2025/docs/getting-started/shortcuts'
---

<!-- ---
title: Shortcuts
--- -->

**捷径** 提供了一种简单灵活的定义 Memos 的查询条件的方式。通过捷径，你可以将复杂的查询条件封装为可重复使用的查询格式。这很便于快速使用标签、可见性、创建日期等属性快速查询记录。

<!-- **Shortcuts** allow you to define and apply filtering conditions for querying memos in a simple and flexible way. By using a shortcut, you can encapsulate complex filtering logic into a reusable query format. This is useful for quickly filtering memos based on common attributes like tags, visibility, creation date, and more. -->

在这篇文档中，我们将会聚焦于 **如何编写过滤条件**，并为不同的用例举例。
<!-- In this document, we'll focus on **how to write the filter** and provide examples for different use cases. -->


## 如何编写过滤器
<!-- ## How to Write a Filter? -->

捷径中的 `filter` 字段是你定义的筛选条件，并且只有当记录全部满足条件时才会被选中。`filter` 使用 [CEL（通用表达式语言）](https://github.com/google/cel-spec) 语法来组合各种运算符和查询条件。
<!-- The `filter` field in a Shortcut is where you define the conditions that memos must meet to be selected. It uses the [CEL(Common Expression Language)](https://github.com/google/cel-spec) syntax to combine various operators and factors. -->

### 过滤器中的关键组成部分
<!-- ### Key Components of a Filter -->

1. **查询条件**：这些是你想要过滤的备忘录的字段或属性。
<!-- 1. **Factors**: These are the fields or attributes of a memo that you want to filter by. -->

2. **运算符**：定义了如何比对过滤条件（例如等于、不等于、大于）。
<!-- 2. **Operators**: These define how the filtering condition should be evaluated (e.g., equals, not equals, greater than). -->
3. **逻辑运算符**：允许你使用逻辑运算（AND、OR、NOT）将多个条件组合在一起。
<!-- 3. **Logical Operators**: These allow you to combine multiple conditions together using logical AND, OR, or NOT. -->

### 查询条件和支持的运算符
<!-- ### Factors and Supported Operators -->

| **查询条件**        | **支持的运算符**          |
| ----------------- | -------------------------------- |
| **`tag`**         | `in`                             |
| **`visibility`**  | `==`, `!=`, `in`                 |
| **`content`**     | `contains`, `==`, `!=`,          |
| **`create_time`** | `==`, `!=`, `<`, `>`, `<=`, `>=` |
| **`update_time`** | `==`, `!=`, `<`, `>`, `<=`, `>=` |

<!-- | **Factor**        | **Supported Operators**          |
| ----------------- | -------------------------------- |
| **`tag`**         | `in`                             |
| **`visibility`**  | `==`, `!=`, `in`                 |
| **`content`**     | `contains`, `==`, `!=`,          |
| **`create_time`** | `==`, `!=`, `<`, `>`, `<=`, `>=` |
| **`update_time`** | `==`, `!=`, `<`, `>`, `<=`, `>=` | -->

#### 支持的查询条件
<!-- #### Supported Factors -->

1. **`tag`**：分配给记录的标签列表（例如 `tag in ["标签1", "标签2"]`）。
<!-- 1. **`tag`**: A list of tags assigned to a memo (e.g., `tag in ["tag1", "tag2"]`). -->
2. **`visibility`**：记录的可见性（例如 `visibility in ["PUBLIC"]`）。
<!-- 2. **`visibility`**: The visibility of the memo (e.g., `visibility in ["PUBLIC"]`). -->
3. **`content`**：记录的内容（例如 `content.contains("笔记")`）。
<!-- 3. **`content`**: The content of the memo (e.g., `content.contains("memos")`). -->
4. **`create_time`**：创建记录的时间戳（例如 `create_time == "2023-01-01T00:00:00Z"`）。
<!-- 4. **`create_time`**: The creation timestamp of the memo (e.g., `create_time == "2023-01-01T00:00:00Z"`). -->
5. **`update_time`**: 更新记录的时间戳 (例如 `update_time > "2023-01-01T00:00:00Z"`)。
<!-- 5. **`update_time`**: The update timestamp of the memo (e.g., `update_time > "2023-01-01T00:00:00Z"`). -->

#### 支持的运算符
<!-- #### Supported Operators -->

1. **比较运算符**
<!-- 1. **Comparison Operators** -->

- `==`: 等于 (例如 `create_time == "2023-01-01T00:00:00Z"`)。
<!-- - `==`: Equal to (e.g., `create_time == "2023-01-01T00:00:00Z"`). -->
- `!=`: 不等于 (例如 `visibility != "PRIVATE"`)。
<!-- - `!=`: Not equal to (e.g., `visibility != "PRIVATE"`). -->
- `<`: 小于 (例如 `create_time < "2023-01-01T00:00:00Z"`)。
<!-- - `<`: Less than (e.g., `create_time < "2023-01-01T00:00:00Z"`). -->
- `>`: 大于 (例如 `update_time > "2023-01-01T00:00:00Z"`)。
<!-- - `>`: Greater than (e.g., `update_time > "2023-01-01T00:00:00Z"`). -->
- `<=`: 小于等于 (例如 `create_time <= "2023-01-01T00:00:00Z"`)。
<!-- - `<=`: Less than or equal to (e.g., `create_time <= "2023-01-01T00:00:00Z"`). -->
- `>=`: 大于等于 (例如 `update_time >= "2023-01-01T00:00:00Z"`)。
<!-- - `>=`: Greater than or equal to (e.g., `update_time >= "2023-01-01T00:00:00Z"`). -->

2. **集合运算符**
<!-- 2. **Set Operators** -->

    
- `in`: 用于检查一个元素是否属于一个集合 (例如 `tag in ["标签1", "标签2"]`)。
   <!-- - `in`: Used to check if a value is part of a set (e.g., `tag in ["tag1", "tag2"]`). -->

3. **字符串运算**
<!-- 3. **String Operators** -->

- `contains`: 用于检查一个字符串中是否包含给定子串 (例如 `content.contains("日记")`)。
   <!-- - `contains`: Used to check if a string contains a given substring (e.g., `content.contains("memos")`). -->

4. **逻辑运算符**
<!-- 4. **Logical Operators** -->
- `&&`: 逻辑与，用于组合多个条件 (例如 `tag in ["tag1", "tag2"] && visibility == "PUBLIC"`)。
<!-- - `&&`: Logical AND, used to combine multiple conditions (e.g., `tag in ["tag1", "tag2"] && visibility == "PUBLIC"`). -->
- `||`: 逻辑或，用于组合多个条件，其中任意条件为真都将满足此查询 (例如 `tag in ["标签1", "标签2"] || visibility == "PRIVATE"`)。
<!-- - `||`: Logical OR, used to combine multiple conditions where any condition being true will satisfy the query (e.g., `tag in ["tag1", "tag2"] || visibility == "PRIVATE"`). -->
- `!`: 逻辑非，用于给查询条件取反 (例如 `!content.contains("日记")`)。
<!-- - `!`: Logical NOT, used to negate a condition (e.g., `!content.contains("memos")`). -->

### 编写过滤器
<!-- ### Writing Filters -->

下面是一些示例，展示了如何使用不同的运算符和条件来编写过滤器：
<!-- Here are some examples to demonstrate how to write filters using different operators and conditions: -->

#### 1. 简单的标签过滤
<!-- #### 1. Simple Filter by Tag -->

这个过滤器选中了包含标签 `标签1` 或 `标签2` 的记录。
<!-- This filter selects memos that have the tag `tag1` or `tag2`. -->

```
tag in ["标签1", "标签2"]
```

#### 2. 通过标签和可见性过滤
<!-- #### 2. Filter by Tag and Visibility -->

这个过滤器选中了具有标签 `标签1` 或 `标签2`的，**同时** 可见性设置为 `PUBLIC` 的记录。
<!-- This filter selects memos that have the tag `tag1` or `tag2` **and** have visibility set to `PUBLIC`. -->

```
tag in ["标签1", "标签2"] && visibility == "PUBLIC"
```

#### 3. 使用 OR 进行多标签过滤
<!-- #### 3. Filter by Multiple Tags with OR Condition -->

这个过滤器选中了具有 `标签1` 或 `标签2` 或 `标签3` 或 `标签4` 的记录。
<!-- This filter selects memos that have either `tag1`, `tag2`, `tag3`, or `tag4`. -->

```
tag in ["标签1", "标签2"] || tag in ["标签3", "标签4"]
```

#### 4. 使用 AND 和 OR 组合复杂的条件
<!-- #### 4. Combining AND and OR for Complex Conditions -->

这个过滤器选中了满足如下条件的记录：
<!-- This filter selects memos that: -->

- 有 `标签1` 或 `标签2` 标签。
<!-- - Have either `tag1` or `tag2`. -->
- **并且** 创建时间早于 `2023-01-01`。
<!-- - **And** have a creation time before `2023-01-01`. -->
- **或者** 可见性是 `PRIVARE`。
<!-- - **Or** have a visibility of `PRIVATE`. -->

```
(tag in ["标签1", "标签2"] && create_time < "2023-01-01T00:00:00Z") || visibility == "PRIVATE"
```

#### 5. Filter by Date Range

This filter selects memos that were created **after** `2023-01-01` and **before** `2023-12-31`.

```
create_time > "2023-01-01T00:00:00Z" && create_time < "2023-12-31T23:59:59Z"
```

#### 6. 使用逻辑非筛选内容和标签
<!-- #### 6. Filter by Content and Tags with NOT -->

这个过滤器选中了内容中**不**包含单词 `日记`，**并且**可见性是 `PUBLIC` 的记录。
<!-- This filter selects memos that **do not** contain the word `memos` in their content **and** have a visibility of `PUBLIC`. -->

```
!content.contains("日记") && visibility == "PUBLIC"
```

#### 7. 使用多条逻辑运算筛选
<!-- #### 7. Filter Using Multiple Logical Operators -->

这个过滤器选中了满足如下条件的记录：
<!-- This filter selects memos that: -->

- 标签中包含 `标签1` 或 `标签2`。
<!-- - Have either `tag1` or `tag2` as their tag. -->
- **并且** 创建时间早于 `2023-01-01`。
<!-- - **And** have a creation time before `2023-01-01`. -->
- **并且** 内容中包含 `日记`。
<!-- - **And** their content contains the word `memos`. -->

```
(tag in ["标签1", "标签2"] && create_time < "2023-01-01T00:00:00Z") && content.contains("日记")
```

#### 8. 使用带有时间的条件进行筛选
<!-- #### 8. Filter with Time Comparisons -->

这个过滤器选中了满足如下条件的记录：
<!-- This filter selects memos that: -->

- 在 `2023-01-01` 之后**更新过**。
<!-- - Have been **updated** after `2023-01-01`. -->
- **或者** 在 `2023-01-01` 之前**创建**。
<!-- - **Or** were **created** before `2023-01-01`. -->

```
update_time > "2023-01-01T00:00:00Z" || create_time < "2023-01-01T00:00:00Z"
```

#### 9. 使用标签和可见性过滤（多个标签）
<!-- #### 9. Filter by Tags and Visibility (Multiple Tags) -->

这个过滤器选中了标签中具有 `标签1`、`标签2`、`标签3` 其中之一、并且可见性设置为 `PUBLIC` 或 `PRIVATE` 的记录。
<!-- This filter selects memos that have any of the tags `tag1`, `tag2`, or `tag3`, and have visibility set to either `PUBLIC` or `PRIVATE`. -->

```
tag in ["标签1", "标签2", "标签3"] && visibility in ["PUBLIC", "PRIVATE"]
```

### 过滤器语法总结
<!-- ### Summary of Filter Syntax -->

1. **比较**：`字段 运算符 值`（例如 `create_time == "2023-01-01T00:00:00Z"`）。
<!-- 1. **Comparison**: `field operator value` (e.g., `create_time == "2023-01-01T00:00:00Z"`). -->
2. **逻辑 与**：`条件1 && 条件2` (例如 `tag in ["标签1", "标签2"] && visibility == "PUBLIC"`).
<!-- 2. **Logical AND**: `condition1 && condition2` (e.g., `tag in ["tag1", "tag2"] && visibility == "PUBLIC"`). -->
3. **逻辑 或**：`条件1 || 条件2` （例如 `tag in ["标签1", "标签2"] || visibility == "PRIVATE"`）。
<!-- 3. **Logical OR**: `condition1 || condition2` (e.g., `tag in ["tag1", "tag2"] || visibility == "PRIVATE"`). -->
4. **逻辑 非**：`!条件`（例如 `!content.contains("日记")`）。
<!-- 4. **Negation**: `!condition` (e.g., `!content.contains("memos")`). -->
5. **集合判断**：`字段 in [值1, 值2]`（例如 `tag in ["标签1", "标签2"]`）。
<!-- 5. **In Sets**: `field in [value1, value2]` (e.g., `tag in ["tag1", "tag2"]`). -->
6. **字符串匹配**：`字段.contains("子串")`（例如 `content.contains("日记")`）。
<!-- 6. **String Matching**: `field.contains("substring")` (e.g., `content.contains("memos")`). -->

### 总结
<!-- ### Conclusion -->

捷径中的 **filter** 字段允许你定义灵活且强大的查询条件来查询你的记录。通过将查询条件、运算符、逻辑表达式组合在一起，你可以制作出精确的符合你的需求的复杂过滤器。使用 `&&`、`||` 和 `!` 等逻辑运算符来构建复合查询条件，并利用比较、集合和字符串运算符进行更细粒度的过滤。
<!-- The **filter** field in a Shortcut allows you to define flexible and powerful conditions to query your memos. By combining factors, operators, and logical expressions, you can craft complex filters that precisely meet your needs. Use logical operators like `&&`, `||`, and `!` to build compound conditions, and take advantage of comparison, set, and string operators for fine-grained filtering. -->
