/**
 * PyBolt — 交互式 Python 学习平台 · 课程数据
 */
const LESSONS = [
  {
    id: 1, title: "Python Lesson 1: Hello World",
    theory: `<h2>Python Lesson 1: Hello World</h2>
<p>欢迎来到 <strong>PyBolt</strong>！在这里，你将通过浏览器直接运行 Python 代码，零配置、即学即练。</p>
<p>Python 中最基础的操作就是 <strong>输出</strong>——把信息打印到屏幕上。我们使用 <code>print()</code> 函数：</p>
<pre><code>print("Hello, World!")</code></pre>
<p><code>print()</code> 会将括号内的内容输出。字符串需要用引号包裹。你还可以在一行中打印多个值，用逗号分隔：</p>
<pre><code>print("我叫", "PyBolt")  # 输出: 我叫 PyBolt</code></pre>`,
    tasks: [
      { id:"1.1", description:'使用 <code>print()</code> 输出 <code>Hello Python</code>', initialCode:'# 在下方输入你的代码\n', validate:{type:"output",expected:"Hello Python"}, answer:`print("Hello Python")` },
      { id:"1.2", description:'使用 <code>print()</code> 分别输出 <code>Python</code> 和 <code>is fun</code>（两行输出）', initialCode:'# 输出两行内容\n', validate:{type:"output",expected:"Python\nis fun"}, answer:`print("Python")
print("is fun")` },
      { id:"1.3", description:'使用 <code>print()</code> 输出 <code>I love coding</code>，要求用逗号分隔三个单词', initialCode:'# 提示：print() 可以接受多个参数\n', validate:{type:"output",expected:"I love coding"}, answer:`print("I", "love", "coding")` }
    ]
  },
  {
    id: 2, title: "Python Lesson 2: 变量与赋值",
    theory: `<h2>Python Lesson 2: 变量与赋值</h2>
<p><strong>变量</strong>就像一个盒子，你可以把数据放进去，之后通过名字取出来使用。用 <code>=</code> 号来赋值：</p>
<pre><code>name = "Alice"
age = 25
print(name)  # 输出: Alice
print(age)   # 输出: 25</code></pre>
<p>变量名规则：只能包含字母、数字和下划线 <code>_</code>，不能以数字开头，区分大小写。</p>
<p>变量可以随时被重新赋值：</p>
<pre><code>x = 10
x = 20
print(x)  # 输出: 20</code></pre>`,
    tasks: [
      { id:"2.1", description:'创建变量 <code>greeting</code>，赋值为 <code>"Hello PyBolt"</code>，然后打印它', initialCode:'# 创建变量并打印\n', validate:{type:"output",expected:"Hello PyBolt"}, answer:`greeting = "Hello PyBolt"
print(greeting)` },
      { id:"2.2", description:'创建 <code>a = 5</code> 和 <code>b = 3</code>，打印它们的和', initialCode:'a = 5\nb = 3\n# 打印 a + b 的结果\n', validate:{type:"output",expected:"8"}, answer:`a = 5
b = 3
print(a + b)` },
      { id:"2.3", description:'创建 <code>name = "Python"</code>，<code>version = 3</code>，打印 <code>Python 3</code>', initialCode:'# 提示：print() 可以接受多个参数\n', validate:{type:"output",expected:"Python 3"}, answer:`name = "Python"
version = 3
print(name, version)` }
    ]
  },
  {
    id: 3, title: "Python Lesson 3: 数据类型",
    theory: `<h2>Python Lesson 3: 数据类型</h2>
<p>Python 中每个值都有一个<strong>类型</strong>。最常用的基本类型有：</p>
<table><tr><th>类型</th><th>说明</th><th>示例</th></tr>
<tr><td><code>int</code></td><td>整数</td><td><code>42</code></td></tr>
<tr><td><code>float</code></td><td>浮点数</td><td><code>3.14</code></td></tr>
<tr><td><code>str</code></td><td>字符串</td><td><code>"hello"</code></td></tr>
<tr><td><code>bool</code></td><td>布尔值</td><td><code>True</code></td></tr></table>
<p>使用 <code>type()</code> 查看类型：</p>
<pre><code>print(type(42))    # &lt;class 'int'&gt;
print(type(3.14))  # &lt;class 'float'&gt;</code></pre>
<p>类型转换：</p>
<pre><code>x = int("10")   # 字符串 → 整数
y = str(42)      # 整数 → 字符串
z = float(5)     # 整数 → 浮点数</code></pre>`,
    tasks: [
      { id:"3.1", description:'打印 <code>type(3.14)</code> 的结果', initialCode:'# 查看 3.14 的类型\n', validate:{type:"output",expected:"<class 'float'>"}, answer:`print(type(3.14))` },
      { id:"3.2", description:'将字符串 <code>"100"</code> 转换为整数并打印', initialCode:'# 使用 int() 转换\n', validate:{type:"output",expected:"100"}, answer:`print(int("100"))` },
      { id:"3.3", description:'计算 <code>int("7") + float("3.5")</code> 并打印结果', initialCode:'# 类型转换后相加\n', validate:{type:"output",expected:"10.5"}, answer:`print(int("7") + float("3.5"))` }
    ]
  },
  {
    id: 4, title: "Python Lesson 4: 字符串操作",
    theory: `<h2>Python Lesson 4: 字符串操作</h2>
<h3>拼接与重复</h3>
<pre><code>print("Hello" + " " + "World")  # Hello World
print("Ha" * 3)                  # HaHaHa</code></pre>
<h3>字符串方法</h3>
<pre><code>msg = "hello python"
print(msg.upper())    # HELLO PYTHON
print(msg.title())    # Hello Python</code></pre>
<h3>f-string 格式化（推荐）</h3>
<pre><code>name = "Alice"
age = 25
print(f"{name} is {age} years old")</code></pre>
<h3>索引与切片</h3>
<pre><code>s = "Python"
print(s[0])    # P
print(s[-1])   # n
print(s[0:3])  # Pyt
print(len(s))  # 6</code></pre>`,
    tasks: [
      { id:"4.1", description:'用 <code>+</code> 拼接 <code>"Py"</code> 和 <code>"Bolt"</code>，打印结果', initialCode:'# 字符串拼接\n', validate:{type:"output",expected:"PyBolt"}, answer:`print("Py" + "Bolt")` },
      { id:"4.2", description:'用 f-string 将 <code>language="Python"</code> 和 <code>year=1991</code> 输出为 <code>Python was created in 1991</code>', initialCode:'language = "Python"\nyear = 1991\n# 使用 f-string 打印\n', validate:{type:"output",expected:"Python was created in 1991"}, answer:`language = "Python"
year = 1991
print(f"{language} was created in {year}")` },
      { id:"4.3", description:'打印 <code>"hello world"</code> 转为大写后的结果', initialCode:'# 使用 .upper() 方法\n', validate:{type:"output",expected:"HELLO WORLD"}, answer:`print("hello world".upper())` }
    ]
  },
  {
    id: 5, title: "Python Lesson 5: 列表 (List)",
    theory: `<h2>Python Lesson 5: 列表 (List)</h2>
<p><strong>列表</strong>用方括号 <code>[]</code> 表示，可以存放任意类型的元素：</p>
<pre><code>fruits = ["apple", "banana", "cherry"]
numbers = [1, 2, 3, 4, 5]</code></pre>
<h3>访问元素</h3>
<pre><code>print(fruits[0])   # apple
print(fruits[-1])  # cherry</code></pre>
<h3>修改列表</h3>
<pre><code>fruits.append("cherry")   # 末尾添加
fruits.remove("banana")   # 删除指定元素</code></pre>
<h3>常用操作</h3>
<pre><code>nums = [3, 1, 4, 1, 5]
print(len(nums))     # 5
print(sorted(nums))  # [1, 1, 3, 4, 5]
print(sum(nums))     # 14</code></pre>`,
    tasks: [
      { id:"5.1", description:'创建列表 <code>colors = ["red", "green", "blue"]</code>，打印第二个元素', initialCode:'# 创建列表并访问元素\n', validate:{type:"output",expected:"green"}, answer:`colors = ["red", "green", "blue"]
print(colors[1])` },
      { id:"5.2", description:'创建列表 <code>[10, 20, 30, 40, 50]</code>，打印列表的长度', initialCode:'# 使用 len() 函数\n', validate:{type:"output",expected:"5"}, answer:`nums = [10, 20, 30, 40, 50]
print(len(nums))` },
      { id:"5.3", description:'创建 <code>nums = [4, 2, 7, 1, 9]</code>，打印排序后的列表', initialCode:'nums = [4, 2, 7, 1, 9]\n# 打印排序后的结果\n', validate:{type:"output",expected:"[1, 2, 4, 7, 9]"}, answer:`nums = [4, 2, 7, 1, 9]
print(sorted(nums))` }
    ]
  },
  {
    id: 6, title: "Python Lesson 6: 条件语句 (if/elif/else)",
    theory: `<h2>Python Lesson 6: 条件语句</h2>
<p>条件语句让程序根据不同情况执行不同的代码。Python 使用 <code>if</code>、<code>elif</code>、<code>else</code> 关键字：</p>
<pre><code>age = 18
if age >= 18:
    print("成年人")
else:
    print("未成年人")</code></pre>
<p><strong>注意缩进！</strong>Python 用缩进（通常 4 个空格）来表示代码块。</p>
<h3>比较运算符</h3>
<table><tr><th>运算符</th><th>含义</th></tr>
<tr><td><code>==</code></td><td>等于</td></tr>
<tr><td><code>!=</code></td><td>不等于</td></tr>
<tr><td><code>&gt;</code> <code>&lt;</code></td><td>大于 / 小于</td></tr>
<tr><td><code>&gt;=</code> <code>&lt;=</code></td><td>大于等于 / 小于等于</td></tr></table>
<h3>多条件判断</h3>
<pre><code>score = 85
if score >= 90:
    print("优秀")
elif score >= 80:
    print("良好")
elif score >= 60:
    print("及格")
else:
    print("不及格")</code></pre>`,
    tasks: [
      { id:"6.1", description:'变量 <code>x = 15</code>，如果 x 大于 10 则打印 <code>big</code>，否则打印 <code>small</code>', initialCode:'x = 15\n# 写出条件判断\n', validate:{type:"output",expected:"big"}, answer:`x = 15
if x > 10:
    print("big")
else:
    print("small")` },
      { id:"6.2", description:'变量 <code>score = 75</code>，根据分数打印等级：>=90 打印 <code>A</code>，>=80 打印 <code>B</code>，>=70 打印 <code>C</code>，否则打印 <code>D</code>', initialCode:'score = 75\n# 使用 if/elif/else\n', validate:{type:"output",expected:"C"}, answer:`score = 75
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
elif score >= 70:
    print("C")
else:
    print("D")` },
      { id:"6.3", description:'变量 <code>n = 7</code>，判断奇偶：奇数打印 <code>odd</code>，偶数打印 <code>even</code>', initialCode:'n = 7\n# 提示：使用 % 取余运算符\n', validate:{type:"output",expected:"odd"}, answer:`n = 7
if n % 2 == 1:
    print("odd")
else:
    print("even")` }
    ]
  },
  {
    id: 7, title: "Python Lesson 7: for 循环",
    theory: `<h2>Python Lesson 7: for 循环</h2>
<p><code>for</code> 循环用于遍历一个序列中的每个元素：</p>
<pre><code>fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)</code></pre>
<h3>range() 函数</h3>
<p><code>range()</code> 生成一个数字序列，常与 <code>for</code> 搭配使用：</p>
<pre><code>for i in range(5):        # 0, 1, 2, 3, 4
    print(i)
for i in range(2, 6):     # 2, 3, 4, 5
    print(i)
for i in range(0, 10, 2): # 0, 2, 4, 6, 8
    print(i)</code></pre>
<h3>循环中的累加</h3>
<pre><code>total = 0
for i in range(1, 6):
    total += i
print(total)  # 15</code></pre>`,
    tasks: [
      { id:"7.1", description:'使用 <code>for</code> 循环打印 0 到 4 的数字，每行一个', initialCode:'# 使用 range()\n', validate:{type:"output",expected:"0\n1\n2\n3\n4"}, answer:`for i in range(5):
    print(i)` },
      { id:"7.2", description:'计算 1 到 10 的和，打印结果', initialCode:'total = 0\n# 用 for 循环累加\n', validate:{type:"output",expected:"55"}, answer:`total = 0
for i in range(1, 11):
    total += i
print(total)` },
      { id:"7.3", description:'遍历列表 <code>["a", "b", "c"]</code>，把每个元素转为大写后打印', initialCode:'letters = ["a", "b", "c"]\n# 遍历并打印大写\n', validate:{type:"output",expected:"A\nB\nC"}, answer:`letters = ["a", "b", "c"]
for l in letters:
    print(l.upper())` }
    ]
  },
  {
    id: 8, title: "Python Lesson 8: while 循环与 break/continue",
    theory: `<h2>Python Lesson 8: while 循环</h2>
<p><code>while</code> 循环在条件为 <code>True</code> 时持续执行：</p>
<pre><code>count = 0
while count < 3:
    print(count)
    count += 1</code></pre>
<p><strong>注意：</strong>一定要确保循环条件最终会变为 <code>False</code>，否则会进入死循环！</p>
<h3>break 与 continue</h3>
<p><code>break</code> 立即退出循环：</p>
<pre><code>for i in range(10):
    if i == 5:
        break
    print(i)
# 输出: 0, 1, 2, 3, 4</code></pre>
<p><code>continue</code> 跳过本次迭代：</p>
<pre><code>for i in range(5):
    if i == 2:
        continue
    print(i)
# 输出: 0, 1, 3, 4</code></pre>`,
    tasks: [
      { id:"8.1", description:'用 <code>while</code> 循环打印 1 到 5 的数字，每行一个', initialCode:'# 使用 while 循环\n', validate:{type:"output",expected:"1\n2\n3\n4\n5"}, answer:`i = 1
while i <= 5:
    print(i)
    i += 1` },
      { id:"8.2", description:'用 <code>for</code> + <code>break</code>，遍历 <code>range(10)</code>，遇到 3 时停止，打印 3 之前的数字', initialCode:'# 使用 break\n', validate:{type:"output",expected:"0\n1\n2"}, answer:`for i in range(10):
    if i == 3:
        break
    print(i)` },
      { id:"8.3", description:'用 <code>for</code> + <code>continue</code>，打印 0-6 中所有偶数', initialCode:'# 跳过奇数\n', validate:{type:"output",expected:"0\n2\n4\n6"}, answer:`for i in range(7):
    if i % 2 != 0:
        continue
    print(i)` }
    ]
  },
  {
    id: 9, title: "Python Lesson 9: 函数 (def)",
    theory: `<h2>Python Lesson 9: 函数</h2>
<p><strong>函数</strong>是一段可重复使用的代码块。用 <code>def</code> 关键字定义：</p>
<pre><code>def greet(name):
    print(f"Hello, {name}!")

greet("Alice")  # Hello, Alice!</code></pre>
<h3>返回值</h3>
<p>函数可以用 <code>return</code> 返回结果：</p>
<pre><code>def add(a, b):
    return a + b

result = add(3, 5)
print(result)  # 8</code></pre>
<h3>默认参数</h3>
<pre><code>def power(base, exp=2):
    return base ** exp

print(power(3))     # 9
print(power(3, 3))  # 27</code></pre>`,
    tasks: [
      { id:"9.1", description:'定义函数 <code>square(n)</code> 返回 n 的平方，打印 <code>square(7)</code> 的结果', initialCode:'# 定义函数\ndef square(n):\n    pass  # 替换这行\n\nprint(square(7))\n', validate:{type:"output",expected:"49"}, answer:`def square(n):
    return n ** 2

print(square(7))` },
      { id:"9.2", description:'定义函数 <code>is_even(n)</code>，偶数返回 <code>True</code>，奇数返回 <code>False</code>。打印 <code>is_even(4)</code>', initialCode:'def is_even(n):\n    pass  # 替换这行\n\nprint(is_even(4))\n', validate:{type:"output",expected:"True"}, answer:`def is_even(n):
    return n % 2 == 0

print(is_even(4))` },
      { id:"9.3", description:'定义函数 <code>fizzbuzz(n)</code>：能被3和5整除返回 <code>"FizzBuzz"</code>，被3整除返回 <code>"Fizz"</code>，被5整除返回 <code>"Buzz"</code>，否则返回数字本身。打印 <code>fizzbuzz(15)</code>', initialCode:'def fizzbuzz(n):\n    pass  # 完成这个函数\n\nprint(fizzbuzz(15))\n', validate:{type:"output",expected:"FizzBuzz"}, answer:`def fizzbuzz(n):
    if n % 15 == 0:
        return "FizzBuzz"
    elif n % 3 == 0:
        return "Fizz"
    elif n % 5 == 0:
        return "Buzz"
    else:
        return n

print(fizzbuzz(15))` }
    ]
  },
  {
    id: 10, title: "Python Lesson 10: 字典 (Dict)",
    theory: `<h2>Python Lesson 10: 字典 (Dict)</h2>
<p><strong>字典</strong>用花括号 <code>{}</code> 表示，存储<strong>键值对</strong>（key-value pairs）：</p>
<pre><code>person = {
    "name": "Alice",
    "age": 25,
    "city": "Beijing"
}
print(person["name"])  # Alice</code></pre>
<h3>修改字典</h3>
<pre><code>person["age"] = 26          # 修改值
person["job"] = "engineer"  # 添加新键值对
del person["city"]          # 删除键值对</code></pre>
<h3>遍历字典</h3>
<pre><code>scores = {"math": 90, "english": 85}
for key, value in scores.items():
    print(f"{key}: {value}")</code></pre>
<h3>常用方法</h3>
<pre><code>d = {"a": 1, "b": 2}
print(d.keys())      # dict_keys(['a', 'b'])
print(d.get("c", 0)) # 0（键不存在时返回默认值）</code></pre>`,
    tasks: [
      { id:"10.1", description:'创建字典 <code>fruit = {"name": "apple", "color": "red"}</code>，打印 <code>color</code> 的值', initialCode:'# 创建字典并访问值\n', validate:{type:"output",expected:"red"}, answer:`fruit = {"name": "apple", "color": "red"}\nprint(fruit["color"])` },
      { id:"10.2", description:'创建字典 <code>scores = {"math": 90, "english": 85, "science": 92}</code>，遍历并打印每个科目及分数，格式为 <code>math: 90</code>', initialCode:'scores = {"math": 90, "english": 85, "science": 92}\n# 遍历并打印\n', validate:{type:"output",expected:"math: 90\nenglish: 85\nscience: 92"}, answer:`scores = {"math": 90, "english": 85, "science": 92}\nfor key, value in scores.items():\n    print(f"{key}: {value}")` },
      { id:"10.3", description:'给字典 <code>d = {"x": 1}</code> 添加键 <code>"y"</code> 值为 <code>2</code>，然后打印整个字典', initialCode:'d = {"x": 1}\n# 添加新键值对并打印\n', validate:{type:"output",expected:"{'x': 1, 'y': 2}"}, answer:`d = {"x": 1}\nd["y"] = 2\nprint(d)` }
    ]
  }
];
