/**
 * PyBolt — 进阶课程 (Lesson 11-20)
 */
LESSONS.push(
  {
    id: 11, title: "Python Lesson 11: 元组与集合",
    theory: `<h2>Python Lesson 11: 元组与集合</h2>
<h3>元组 (Tuple)</h3>
<p><strong>元组</strong>用圆括号 <code>()</code> 表示，与列表类似但<strong>不可修改</strong>（immutable）：</p>
<pre><code>point = (3, 5)
colors = ("red", "green", "blue")
print(point[0])    # 3
print(len(colors)) # 3</code></pre>
<p>元组常用于函数返回多个值：</p>
<pre><code>def get_range(nums):
    return min(nums), max(nums)

lo, hi = get_range([3, 1, 4, 1, 5])
print(lo, hi)  # 1 5</code></pre>
<h3>集合 (Set)</h3>
<p><strong>集合</strong>用花括号 <code>{}</code> 表示，元素<strong>无序且不重复</strong>：</p>
<pre><code>s = {1, 2, 3, 2, 1}
print(s)  # {1, 2, 3}
s.add(4); s.discard(1)
print(s)  # {2, 3, 4}</code></pre>
<h3>集合运算</h3>
<pre><code>a = {1, 2, 3}; b = {2, 3, 4}
print(a &amp; b)  # {2, 3} 交集
print(a | b)  # {1,2,3,4} 并集
print(a - b)  # {1} 差集</code></pre>`,
    tasks: [
      { id:"11.1", description:'创建元组 <code>t = (10, 20, 30)</code>，打印第二个元素', initialCode:'# 创建元组并访问元素\n', validate:{type:"output",expected:"20"}, answer:`t = (10, 20, 30)
print(t[1])` },
      { id:"11.2", description:'用集合去重：<code>[1, 2, 2, 3, 3, 3]</code>，转为集合再转回排序列表，打印结果', initialCode:'nums = [1, 2, 2, 3, 3, 3]\n# 去重并排序\n', validate:{type:"output",expected:"[1, 2, 3]"}, answer:`nums = [1, 2, 2, 3, 3, 3]
print(sorted(set(nums)))` },
      { id:"11.3", description:'集合 <code>a={1,2,3,4}</code> 和 <code>b={3,4,5,6}</code>，打印交集（用 sorted 转为列表）', initialCode:'a = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\n# 打印交集\n', validate:{type:"output",expected:"[3, 4]"}, answer:`a = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\nprint(sorted(a & b))` }
    ]
  },

  {
    id: 12, title: "Python Lesson 12: 函数进阶 (lambda/map/filter)",
    theory: `<h2>Python Lesson 12: 函数进阶</h2>
<h3>Lambda 匿名函数</h3>
<p><code>lambda</code> 创建简单的单行函数：</p>
<pre><code>square = lambda x: x ** 2
print(square(5))  # 25

add = lambda a, b: a + b
print(add(3, 4))  # 7</code></pre>
<h3>map() — 批量变换</h3>
<pre><code>nums = [1, 2, 3, 4]
doubled = list(map(lambda x: x * 2, nums))
print(doubled)  # [2, 4, 6, 8]</code></pre>
<h3>filter() — 筛选元素</h3>
<pre><code>nums = [1, 2, 3, 4, 5, 6]
evens = list(filter(lambda x: x % 2 == 0, nums))
print(evens)  # [2, 4, 6]</code></pre>
<h3>sorted() 自定义排序</h3>
<pre><code>words = ["banana", "apple", "cherry"]
by_len = sorted(words, key=lambda w: len(w))
print(by_len)  # ['apple', 'banana', 'cherry']</code></pre>`,
    tasks: [
      { id:"12.1", description:'用 <code>lambda</code> 创建 <code>triple</code>，返回参数的 3 倍，打印 <code>triple(7)</code>', initialCode:'# 用 lambda 定义 triple\n', validate:{type:"output",expected:"21"}, answer:`triple = lambda x: x * 3
print(triple(7))` },
      { id:"12.2", description:'用 <code>map()</code> 将 <code>[1,2,3,4,5]</code> 每个元素平方，打印结果列表', initialCode:'nums = [1, 2, 3, 4, 5]\n# 使用 map\n', validate:{type:"output",expected:"[1, 4, 9, 16, 25]"}, answer:`nums = [1, 2, 3, 4, 5]
print(list(map(lambda x: x ** 2, nums)))` },
      { id:"12.3", description:'用 <code>filter()</code> 从 <code>[10,15,20,25,30]</code> 筛选大于 18 的数', initialCode:'nums = [10, 15, 20, 25, 30]\n# 使用 filter\n', validate:{type:"output",expected:"[20, 25, 30]"}, answer:`nums = [10, 15, 20, 25, 30]
print(list(filter(lambda x: x > 18, nums)))` }
    ]
  },

  {
    id: 13, title: "Python Lesson 13: 列表推导式",
    theory: `<h2>Python Lesson 13: 列表推导式</h2>
<p><strong>列表推导式</strong>是 Python 最强大的语法糖之一：</p>
<pre><code>squares = [x**2 for x in range(5)]
print(squares)  # [0, 1, 4, 9, 16]</code></pre>
<h3>带条件过滤</h3>
<pre><code>even_sq = [x**2 for x in range(10) if x % 2 == 0]
print(even_sq)  # [0, 4, 16, 36, 64]</code></pre>
<h3>字符串处理</h3>
<pre><code>words = ["hello", "world"]
upper = [w.upper() for w in words]
print(upper)  # ['HELLO', 'WORLD']</code></pre>
<h3>嵌套推导式</h3>
<pre><code>matrix = [[1, 2], [3, 4], [5, 6]]
flat = [x for row in matrix for x in row]
print(flat)  # [1, 2, 3, 4, 5, 6]</code></pre>`,
    tasks: [
      { id:"13.1", description:'用列表推导式生成 1 到 10 的立方列表，打印结果', initialCode:'# [x**3 for x in ...]\n', validate:{type:"output",expected:"[1, 8, 27, 64, 125, 216, 343, 512, 729, 1000]"}, answer:`print([x**3 for x in range(1, 11)])` },
      { id:"13.2", description:'从 <code>["apple","Banana","cherry","Date"]</code> 筛选小写开头的单词', initialCode:'words = ["apple", "Banana", "cherry", "Date"]\n# 筛选小写开头\n', validate:{type:"output",expected:"[\'apple\', \'cherry\']"}, answer:`words = ["apple", "Banana", "cherry", "Date"]
print([w for w in words if w[0].islower()])` },
      { id:"13.3", description:'展平二维列表 <code>[[1,2,3],[4,5],[6]]</code>', initialCode:'matrix = [[1,2,3],[4,5],[6]]\n# 嵌套推导式展平\n', validate:{type:"output",expected:"[1, 2, 3, 4, 5, 6]"}, answer:`matrix = [[1,2,3],[4,5],[6]]
print([x for row in matrix for x in row])` }
    ]
  },

  {
    id: 14, title: "Python Lesson 14: 类与对象",
    theory: `<h2>Python Lesson 14: 类与对象</h2>
<p><strong>类</strong>（class）是创建对象的蓝图，Python 中一切皆对象：</p>
<pre><code>class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    def bark(self):
        return f"{self.name} says: Woof!"

dog = Dog("Buddy", 3)
print(dog.name)    # Buddy
print(dog.bark())  # Buddy says: Woof!</code></pre>
<h3>__init__ 构造方法</h3>
<p><code>__init__</code> 在创建对象时自动调用，<code>self</code> 代表对象自身。</p>
<h3>方法与属性</h3>
<pre><code>class Counter:
    def __init__(self):
        self.count = 0
    def increment(self):
        self.count += 1
    def get_count(self):
        return self.count

c = Counter()
c.increment(); c.increment()
print(c.get_count())  # 2</code></pre>
<h3>__str__ 方法</h3>
<pre><code>class Point:
    def __init__(self, x, y):
        self.x = x; self.y = y
    def __str__(self):
        return f"({self.x}, {self.y})"
print(Point(3, 5))  # (3, 5)</code></pre>`,
    tasks: [
      { id:"14.1", description:'定义类 <code>Person</code>，有 <code>name</code> 和 <code>age</code>，创建 <code>Person("Alice", 30)</code>，打印 name', initialCode:'# 定义 Person 类\n', validate:{type:"output",expected:"Alice"}, answer:`class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

p = Person("Alice", 30)
print(p.name)` },
      { id:"14.2", description:'定义 <code>Rectangle</code>，有 width/height，方法 <code>area()</code>。创建 <code>Rectangle(4,5)</code>，打印面积', initialCode:'# 定义 Rectangle 类\n', validate:{type:"output",expected:"20"}, answer:`class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height
    def area(self):
        return self.width * self.height

r = Rectangle(4, 5)
print(r.area())` },
      { id:"14.3", description:'定义 <code>BankAccount</code>，初始余额 0，有 deposit(amt) 和 get_balance()。存入 100 再存 50，打印余额', initialCode:'# 定义 BankAccount 类\n', validate:{type:"output",expected:"150"}, answer:`class BankAccount:
    def __init__(self):
        self.balance = 0
    def deposit(self, amt):
        self.balance += amt
    def get_balance(self):
        return self.balance

acc = BankAccount()
acc.deposit(100)
acc.deposit(50)
print(acc.get_balance())` }
    ]
  },

  {
    id: 15, title: "Python Lesson 15: 继承与多态",
    theory: `<h2>Python Lesson 15: 继承与多态</h2>
<h3>继承</h3>
<p>子类可以<strong>继承</strong>父类的属性和方法，并添加或覆盖：</p>
<pre><code>class Animal:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return "..."

class Cat(Animal):
    def speak(self):
        return f"{self.name}: Meow!"

class Dog(Animal):
    def speak(self):
        return f"{self.name}: Woof!"

cat = Cat("Kitty")
print(cat.speak())  # Kitty: Meow!</code></pre>
<h3>super() 调用父类</h3>
<pre><code>class Student(Person):
    def __init__(self, name, age, grade):
        super().__init__(name, age)
        self.grade = grade</code></pre>
<h3>多态</h3>
<p>不同类的对象可以用相同的接口调用：</p>
<pre><code>for a in [Cat("Kitty"), Dog("Buddy")]:
    print(a.speak())</code></pre>
<h3>isinstance()</h3>
<pre><code>print(isinstance(cat, Cat))    # True
print(isinstance(cat, Animal)) # True</code></pre>`,
    tasks: [
      { id:"15.1", description:'定义 <code>Shape</code>(有 name)，子类 <code>Circle</code> 加 radius。创建 <code>Circle("circle", 5)</code>，打印 name', initialCode:'# 定义 Shape 和 Circle\n', validate:{type:"output",expected:"circle"}, answer:`class Shape:
    def __init__(self, name):
        self.name = name

class Circle(Shape):
    def __init__(self, name, radius):
        super().__init__(name)
        self.radius = radius

c = Circle("circle", 5)
print(c.name)` },
      { id:"15.2", description:'定义 Animal(speak返回"..."), Cat.speak返回"Meow", Dog.speak返回"Woof"。分别打印', initialCode:'# 定义 Animal, Cat, Dog\n', validate:{type:"output",expected:"Meow\nWoof"}, answer:`class Animal:
    def speak(self):
        return "..."

class Cat(Animal):
    def speak(self):
        return "Meow"

class Dog(Animal):
    def speak(self):
        return "Woof"

print(Cat().speak())
print(Dog().speak())` },
      { id:"15.3", description:'用 <code>isinstance()</code> 检查 <code>True</code> 是否是 int 类型，打印结果', initialCode:'# isinstance 检查\n', validate:{type:"output",expected:"True"}, answer:`print(isinstance(True, int))` }
    ]
  },

  {
    id: 16, title: "Python Lesson 16: 异常处理 (try/except)",
    theory: `<h2>Python Lesson 16: 异常处理</h2>
<p><code>try/except</code> 可以捕获并处理异常，防止程序崩溃：</p>
<pre><code>try:
    result = 10 / 0
except ZeroDivisionError:
    print("不能除以零！")</code></pre>
<h3>捕获多种异常</h3>
<pre><code>try:
    x = int("abc")
except ValueError:
    print("无法转换")
except TypeError:
    print("类型错误")</code></pre>
<h3>finally — 始终执行</h3>
<pre><code>try:
    f = open("test.txt")
except FileNotFoundError:
    print("文件不存在")
finally:
    print("清理完毕")</code></pre>
<h3>raise — 主动抛出</h3>
<pre><code>def set_age(age):
    if age &lt; 0:
        raise ValueError("年龄不能为负数")
    return age</code></pre>`,
    tasks: [
      { id:"16.1", description:'用 try/except 捕获 <code>10 / 0</code> 的 ZeroDivisionError，打印 <code>error caught</code>', initialCode:'# 捕获除零错误\n', validate:{type:"output",expected:"error caught"}, answer:`try:
    10 / 0
except ZeroDivisionError:
    print("error caught")` },
      { id:"16.2", description:'尝试将 <code>"hello"</code> 转为整数，捕获 ValueError，打印 <code>invalid number</code>', initialCode:'# 捕获值错误\n', validate:{type:"output",expected:"invalid number"}, answer:`try:
    int("hello")
except ValueError:
    print("invalid number")` },
      { id:"16.3", description:'写函数 <code>safe_divide(a,b)</code>：正常返回 a/b，除零时返回 <code>"cannot divide by zero"</code>。打印 safe_divide(10,0)', initialCode:'def safe_divide(a, b):\n    pass\n\nprint(safe_divide(10, 0))\n', validate:{type:"output",expected:"cannot divide by zero"}, answer:`def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "cannot divide by zero"

print(safe_divide(10, 0))` }
    ]
  },

  {
    id: 17, title: "Python Lesson 17: 文件操作",
    theory: `<h2>Python Lesson 17: 文件操作</h2>
<p>Python 用 <code>open()</code> 读写文件。在 PyBolt 中，文件操作使用浏览器虚拟文件系统（代码完全可用）。</p>
<h3>写入文件</h3>
<pre><code>with open("hello.txt", "w") as f:
    f.write("Hello, World!\n")
    f.write("Python is great!")</code></pre>
<h3>读取文件</h3>
<pre><code>with open("hello.txt", "r") as f:
    content = f.read()
    print(content)</code></pre>
<h3>逐行读取</h3>
<pre><code>with open("data.txt", "r") as f:
    for line in f:
        print(line.strip())</code></pre>
<h3>with 语句</h3>
<p><code>with</code> 会自动关闭文件，推荐始终使用。</p>`,
    tasks: [
      { id:"17.1", description:'写入 <code>"PyBolt"</code> 到 test.txt，然后读取并打印内容', initialCode:'# 写入文件再读取\n', validate:{type:"output",expected:"PyBolt"}, answer:`with open("test.txt", "w") as f:
    f.write("PyBolt")
with open("test.txt", "r") as f:
    print(f.read())` },
      { id:"17.2", description:'写入三行 line1/line2/line3 到 data.txt（每行一个\n），读取并打印总行数', initialCode:'# 写入三行，读取行数\n', validate:{type:"output",expected:"3"}, answer:`with open("data.txt", "w") as f:
    f.write("line1\nline2\nline3\n")
with open("data.txt", "r") as f:
    print(len(f.readlines()))` },
      { id:"17.3", description:'写入 <code>"apple,banana,cherry"</code> 到 fruits.txt，读取后用逗号分割，打印列表', initialCode:'# 写入、读取并分割\n', validate:{type:"output",expected:"[\'apple\', \'banana\', \'cherry\']"}, answer:`with open("fruits.txt", "w") as f:
    f.write("apple,banana,cherry")
with open("fruits.txt", "r") as f:
    print(f.read().split(","))` }
    ]
  },

  {
    id: 18, title: "Python Lesson 18: 模块与内置函数",
    theory: `<h2>Python Lesson 18: 模块与内置函数</h2><h3>import 导入模块</h3><p>Python 拥有丰富的标准库：</p><pre><code>import math
print(math.pi)       # 3.141592653589793
print(math.sqrt(16)) # 4.0

from math import ceil, floor
print(ceil(3.2))   # 4
print(floor(3.8))  # 3</code></pre><h3>常用内置函数</h3><pre><code>print(abs(-5))           # 5
print(round(3.14159, 2)) # 3.14
print(max(3, 7, 2))      # 7
print(min(3, 7, 2))      # 2
print(sum([1, 2, 3]))    # 6</code></pre><h3>enumerate 与 zip</h3><pre><code>for i, v in enumerate(["a", "b", "c"]):
    print(f"{i}: {v}")
# 0: a  1: b  2: c

for name, age in zip(["Alice","Bob"], [25, 30]):
    print(f"{name} is {age}")</code></pre>`,
    tasks: [
      { id:"18.1", description:'导入 <code>math</code> 模块，打印 <code>math.sqrt(144)</code>', initialCode:'# 导入 math\n', validate:{type:"output",expected:"12.0"}, answer:`import math
print(math.sqrt(144))` },
      { id:"18.2", description:'用 <code>round()</code> 将 <code>3.14159</code> 保留 2 位小数，打印结果', initialCode:'# 使用 round()\n', validate:{type:"output",expected:"3.14"}, answer:`print(round(3.14159, 2))` },
      { id:"18.3", description:'用 <code>enumerate()</code> 遍历 <code>["x","y","z"]</code>，打印 <code>0: x</code> 格式', initialCode:'# 使用 enumerate\n', validate:{type:"output",expected:"0: x\n1: y\n2: z"}, answer:`for i, v in enumerate(["x", "y", "z"]):
    print(f"{i}: {v}")` }
    ]
  },

  {
    id: 19, title: "Python Lesson 19: 字符串进阶",
    theory: `<h2>Python Lesson 19: 字符串进阶</h2><h3>f-string 格式化</h3><p>Python 3.6+ 推荐使用 <strong>f-string</strong>：</p><pre><code>name = "Alice"
age = 25
print(f"My name is {name}, age {age}")

pi = 3.14159
print(f"Pi is {pi:.2f}")  # Pi is 3.14</code></pre><h3>常用字符串方法</h3><pre><code>s = "  Hello, World!  "
print(s.strip())      # Hello, World!
print(s.lower())      # hello, world!
print(s.replace("World", "Python"))

text = "a,b,c"
parts = text.split(",")
print(parts)  # ['a', 'b', 'c']
print("-".join(parts))  # a-b-c</code></pre><h3>字符串判断</h3><pre><code>print("123".isdigit())    # True
print("abc".isalpha())    # True
print("hello".startswith("he"))  # True</code></pre>`,
    tasks: [
      { id:"19.1", description:'变量 <code>name="Python"</code>, <code>year=1991</code>，用 f-string 打印 <code>Python was created in 1991</code>', initialCode:'name = "Python"\nyear = 1991\n# f-string\n', validate:{type:"output",expected:"Python was created in 1991"}, answer:`name = "Python"
year = 1991
print(f"{name} was created in {year}")` },
      { id:"19.2", description:'字符串 <code>"hello-world-python"</code>，用 split 分割后用空格 join，打印结果', initialCode:'s = "hello-world-python"\n# split 再 join\n', validate:{type:"output",expected:"hello world python"}, answer:`s = "hello-world-python"
print(" ".join(s.split("-")))` },
      { id:"19.3", description:'统计 <code>"banana"</code> 中字母 <code>"a"</code> 出现的次数', initialCode:'# 使用 count()\n', validate:{type:"output",expected:"3"}, answer:`print("banana".count("a"))` }
    ]
  },

  {
    id: 20, title: "Python Lesson 20: 综合练习",
    theory: `<h2>Python Lesson 20: 综合练习</h2><p>恭喜你来到最后一课！综合运用前面学到的知识。</p><h3>回顾核心知识</h3><ul><li><strong>数据类型</strong>：int, float, str, bool, list, tuple, set, dict</li><li><strong>控制流</strong>：if/elif/else, for, while</li><li><strong>函数</strong>：def, lambda, map, filter</li><li><strong>面向对象</strong>：class, __init__, 继承, super()</li><li><strong>异常处理</strong>：try/except/finally</li><li><strong>文件操作</strong>：open, read, write, with</li></ul><h3>综合技巧</h3><pre><code># 字典推导式
squares = {x: x**2 for x in range(5)}
print(squares)  # {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}

# 三元表达式
x = 10
label = "big" if x > 5 else "small"
print(label)  # big

# 解包
a, *rest = [1, 2, 3, 4]
print(a, rest)  # 1 [2, 3, 4]</code></pre>`,
    tasks: [
      { id:"20.1", description:'用字典推导式生成 <code>{1:1, 2:4, 3:9, 4:16, 5:25}</code>', initialCode:'# 字典推导式\n', validate:{type:"output",expected:"{1: 1, 2: 4, 3: 9, 4: 16, 5: 25}"}, answer:`print({x: x**2 for x in range(1, 6)})` },
      { id:"20.2", description:'定义 <code>word_count(s)</code> 返回单词数。打印 <code>word_count("I love Python programming")</code>', initialCode:'def word_count(s):\n    pass\n\nprint(word_count("I love Python programming"))\n', validate:{type:"output",expected:"4"}, answer:`def word_count(s):
    return len(s.split())

print(word_count("I love Python programming"))` },
      { id:"20.3", description:'定义类 <code>Student</code>，属性 name 和 scores(列表)，方法 average()。创建 Student("Tom",[80,90,100])，打印平均分', initialCode:'# 定义 Student 类\n', validate:{type:"output",expected:"90.0"}, answer:`class Student:
    def __init__(self, name, scores):
        self.name = name
        self.scores = scores
    def average(self):
        return sum(self.scores) / len(self.scores)

s = Student("Tom", [80, 90, 100])
print(s.average())` }
    ]
  }

);

LESSONS.push(
  {
    id: 21, title: "Python Lesson 21: \u88c5\u9970\u5668\u57fa\u7840",
    theory: `<h2>Python Lesson 21: 装饰器基础</h2><p><strong>装饰器</strong>（Decorator）是 Python 的高级特性，本质上是一个接受函数作为参数并返回新函数的<strong>高阶函数</strong>。</p><h3>为什么需要装饰器？</h3><p>假设你想在函数执行前后打印日志，最直接的做法是修改函数本身——但如果有 100 个函数都要加日志呢？装饰器可以在<strong>不修改原函数</strong>的前提下增强功能。</p><h3>基本原理</h3><pre><code>def my_decorator(func):
    def wrapper():
        print("Before")
        func()
        print("After")
    return wrapper

def say_hello():
    print("Hello!")

say_hello = my_decorator(say_hello)
say_hello()
# Before
# Hello!
# After</code></pre><h3>@ 语法糖</h3><p>Python 提供了 <code>@</code> 语法糖，等价于上面的手动赋值：</p><pre><code>@my_decorator
def say_hello():
    print("Hello!")

# 等价于 say_hello = my_decorator(say_hello)</code></pre><h3>带参数的被装饰函数</h3><p>用 <code>*args, **kwargs</code> 让 wrapper 接受任意参数：</p><pre><code>def log(func):
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}")
        return func(*args, **kwargs)
    return wrapper

@log
def add(a, b):
    return a + b

print(add(3, 5))
# Calling add
# 8</code></pre>`,
    tasks: [
      { id:"21.1", description:'定义装饰器 <code>shout</code>，让被装饰函数的返回值变为大写。装饰函数 <code>greet()</code> 返回 <code>"hello"</code>，打印 <code>greet()</code>', initialCode:`def shout(func):
    pass  # 完成装饰器

@shout
def greet():
    return "hello"

print(greet())
`, validate:{type:"output",expected:"HELLO"}, answer:`def shout(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs).upper()
    return wrapper

@shout
def greet():
    return "hello"

print(greet())` },
      { id:"21.2", description:'定义装饰器 <code>repeat</code>，让被装饰函数执行两次。装饰 <code>say_hi()</code>（打印 <code>Hi</code>），调用一次 <code>say_hi()</code>', initialCode:`# 定义 repeat 装饰器
`, validate:{type:"output",expected:"Hi\nHi"}, answer:`def repeat(func):
    def wrapper(*args, **kwargs):
        func(*args, **kwargs)
        func(*args, **kwargs)
    return wrapper

@repeat
def say_hi():
    print("Hi")

say_hi()` },
      { id:"21.3", description:'定义装饰器 <code>log</code>，在函数执行前打印 <code>start</code>，执行后打印 <code>end</code>。装饰函数 <code>work()</code>（打印 <code>working</code>），调用它', initialCode:`# 定义 log 装饰器
`, validate:{type:"output",expected:"start\nworking\nend"}, answer:`def log(func):
    def wrapper(*args, **kwargs):
        print("start")
        func(*args, **kwargs)
        print("end")
    return wrapper

@log
def work():
    print("working")

work()` },
    ]
  },
  {
    id: 22, title: "Python Lesson 22: \u88c5\u9970\u5668\u8fdb\u9636",
    theory: `<h2>Python Lesson 22: 装饰器进阶</h2><h3>带参数的装饰器</h3><p>如果装饰器本身需要参数，需要再套一层函数：</p><pre><code>def repeat(n):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(n):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def say(msg):
    print(msg)

say("Hey")  # 打印 3 次 Hey</code></pre><h3>多个装饰器叠加</h3><p>装饰器可以叠加，<strong>从下往上</strong>依次包裹：</p><pre><code>@decorator_a
@decorator_b
def func():
    pass
# 等价于 func = decorator_a(decorator_b(func))</code></pre><h3>functools.wraps 保留元信息</h3><p>装饰后函数名会变成 wrapper，用 <code>functools.wraps</code> 保留原函数信息：</p><pre><code>import functools

def my_dec(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@my_dec
def hello():
    pass

print(hello.__name__)  # hello（而非 wrapper）</code></pre><h3>常用内置装饰器</h3><pre><code>class MyClass:
    @staticmethod
    def greet():
        return "Hello"

    @classmethod
    def create(cls):
        return cls()

    @property
    def name(self):
        return self._name</code></pre>`,
    tasks: [
      { id:"22.1", description:'定义带参数装饰器 <code>repeat(n)</code>，让函数执行 n 次。用 <code>@repeat(3)</code> 装饰 <code>ping()</code>（打印 <code>ping</code>），调用它', initialCode:`# 定义带参数的 repeat(n) 装饰器
`, validate:{type:"output",expected:"ping\nping\nping"}, answer:`def repeat(n):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(n):
                func(*args, **kwargs)
        return wrapper
    return decorator

@repeat(3)
def say():
    print("Go")

say()` },
      { id:"22.2", description:'用 <code>functools.wraps</code> 写装饰器 <code>my_dec</code>（不改变功能），装饰 <code>hello()</code>，打印 <code>hello.__name__</code>', initialCode:`import functools

# 定义装饰器 my_dec
`, validate:{type:"output",expected:"hello"}, answer:`import functools

def log(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@log
def hello():
    """Say hello"""
    return "hi"

print(hello.__name__)` },
      { id:"22.3", description:'定义类 <code>Timer</code>，用 <code>@property</code> 让 <code>seconds</code> 属性返回 <code>self._seconds</code>。创建实例（_seconds=60），打印 <code>t.seconds</code>', initialCode:`# 定义 Timer 类，使用 @property
`, validate:{type:"output",expected:"60"}, answer:`class Circle:
    def __init__(self, radius):
        self._radius = radius

    @property
    def area(self):
        return 3.14159 * self._radius ** 2

c = Circle(5)
print(round(c.area, 2))` },
    ]
  },
  {
    id: 23, title: "Python Lesson 23: \u751f\u6210\u5668\u4e0e\u8fed\u4ee3\u5668",
    theory: `<h2>Python Lesson 23: 生成器与迭代器</h2><h3>什么是生成器？</h3><p><strong>生成器</strong>（Generator）是一种特殊的迭代器，用 <code>yield</code> 关键字代替 <code>return</code>。它<strong>惰性求值</strong>——不会一次性生成所有值，而是每次调用时产出一个值：</p><pre><code>def count_up(n):
    i = 1
    while i <= n:
        yield i
        i += 1

for x in count_up(3):
    print(x)
# 1
# 2
# 3</code></pre><h3>yield vs return</h3><p><code>return</code> 终止函数并返回值；<code>yield</code> 暂停函数并产出值，下次调用时从暂停处继续。</p><pre><code>def gen():
    yield "A"
    yield "B"
    yield "C"

g = gen()
print(next(g))  # A
print(next(g))  # B</code></pre><h3>生成器表达式</h3><p>类似列表推导式，但用圆括号，生成的是生成器对象：</p><pre><code>squares = (x**2 for x in range(5))
print(list(squares))  # [0, 1, 4, 9, 16]

# 惰性求值：适合处理大数据
total = sum(x**2 for x in range(1000000))</code></pre><h3>yield from</h3><p><code>yield from</code> 可以委托给另一个生成器：</p><pre><code>def chain(a, b):
    yield from a
    yield from b

print(list(chain([1,2], [3,4])))  # [1, 2, 3, 4]</code></pre><h3>实际应用：无限序列</h3><pre><code>def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

fib = fibonacci()
first_10 = [next(fib) for _ in range(10)]
print(first_10)
# [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]</code></pre>`,
    tasks: [
      { id:"23.1", description:'定义生成器 <code>countdown(n)</code>，从 n 倒数到 1。用 for 循环打印 <code>countdown(3)</code> 的每个值', initialCode:`# 定义 countdown 生成器
`, validate:{type:"output",expected:"3\n2\n1"}, answer:`def countdown(n):
    while n >= 1:
        yield n
        n -= 1

for x in countdown(3):
    print(x)` },
      { id:"23.2", description:'用生成器表达式计算 1 到 10 所有偶数的平方和，打印结果', initialCode:`# 生成器表达式 + sum()
`, validate:{type:"output",expected:"220"}, answer:`print(sum(x**2 for x in range(1, 11) if x % 2 == 0))` },
      { id:"23.3", description:'定义斐波那契生成器 <code>fib()</code>，取前 8 个数打印为列表', initialCode:`# 定义 fib 生成器
`, validate:{type:"output",expected:"[0, 1, 1, 2, 3, 5, 8, 13]"}, answer:`def fib():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

g = fib()
print([next(g) for _ in range(8)])` },
    ]
  }
);
