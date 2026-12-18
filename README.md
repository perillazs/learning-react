# 基础
## HTML
HTML（HyperText Markup Language，超文本标记语言）是一种标记语言，它告诉 Web 浏览器如何组织你访问的网页。  
HTML 由一系列的元素组成，你使用这些元素来包围、包装或标记内容的不同部分，使其以某种方式显示或运作。  

HTML 存在于扩展名为 .html 的文本文件中，这种文件被称为 HTML 文档，或简称文档。  

### 基础语法
**元素**  
`<p>this is a content.</p>`
元素由三部分组成  
- 开始标签
- 内容
- 结束标签

**嵌套元素**  
`<p>我的名字是<strong>张三</strong></p>`
标签必须以它们相互嵌套或分离的方式打开和关闭  

**空元素**  
并非所有元素都遵循开始标签、内容和结束标签的模式。有些元素只包含一个标签，通常用于在文档中插入/嵌入某些东西。这类元素被称为空元素。  
`<img src="xxx/xxx.png" alt="小图标">`

**属性**  
元素也可以有属性(Attribute)  
`<p class="editor"></p>`  
属性包含关于元素的额外信息，这些信息不会出现在内容中。  

一个属性应该有：  
- 一个在它和元素名之间的空格。（对于拥有多个属性的元素，属性之间也应该用空格分隔。）
- 属性名，后跟一个等号。
- 一个属性值，用开始和结束的引号包裹。
  
**布尔属性**  
有时你会看到没有值的属性。这是完全可以接受的。这些被称为布尔属性。  
当一个布尔属性没有值，或有任何值（甚至像 "false"）时，该布尔属性总是被设置为 true。  
规范要求该属性的值要么是空字符串（包括属性没有明确指定值时），要么与属性的名称相同，但其他值的作用也一样。  
``` HTML
<!-- 下面三种写法效果相同，都是true -->
<input type="text" disabled="disabled" />
<input type="text" disabled="haha" />
<input type="text" disabled />

<!-- 下面disabled为false -->
<input type="text" />
```

**单引号还是双引号？**  
属性都是用双引号包裹的  
单引号和双引号效果相同  
要在相同类型的引号内使用引号（单引号或双引号），请使用字符引用。  
``` HTML
<a href="https://www.example.com" title="一个&quot;有趣&quot;的引用">一个指向示例的链接。</a>
```

**字符引用**  
在 HTML 中，字符 <、>、"、' 和 & 是特殊字符。  
它们是 HTML 语法本身的一部分。  
如果你想使用一个与号或小于号，而不是让它被解释为代码。  
你需要使用字符引用。  

|字面字符|字符引用等效项|
|:-|:-|
|< | `&lt;` |
|> | `&gt;` |
|" | `&quot;` |
|' | `&apos;` |
|& | `&amp;` |


**HTML 注释**  
HTML 有一种在代码中写注释的机制。  
浏览器会忽略注释，实际上使用户看不到注释。  
注释的目的是让你在代码中包含注释，以解释你的逻辑或编码。  

``` HTML
<p>我不在注释里</p>
<!-- <p>我在注释里</p> -->
```

### HTML头部
``` HTML
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <title>我的测试页面</title>
  </head>
  <body>
    <p>这是我的页面</p>
  </body>
</html>
```
HTML 头部包含 HTML `<head>` 元素的内容，与 `<body>` 元素内容不同，页面在浏览器加载后它的内容不会在浏览器中显示，它的作用是保存页面的一些元数据。  

之前已经讲过 `<title>` 元素，它可以为整个 HTML 文档添加标题。  

***元数据：`<meta>` 元素***  
元数据就是描述数据的数据，而 HTML 有一个“官方的”方式来为一个文档添加元数据——`<meta>` 元素。  

**指定文档中的字符编码**  
`<meta charset="utf-8" />`  
utf-8 是一个通用的字符集，它包含了任何人类语言中的大部分的字符，意味着该 web 页面可以显示任意的语言  

**添加作者和描述**  
许多 `<meta>` 元素包含了 name 和 content 属性：  
- name 指定了 meta 元素的类型；说明该元素包含了什么类型的信息。  
- content 指定了实际的元数据内容。  

``` HTML
<meta name="author" content="John Doe" />
<meta name="description" content="this is a content, this site is for xxx" />
```

指定一个包括与你的页面内容有关的关键词的描述是有用的，因为它有可能使你的页面在搜索引擎进行的相关搜索中出现得更多（这些行为在术语上被称为：搜索引擎优化 或 SEO）。  

**在你的站点增加自定义图标**  
favicon(favorites icon的缩写)  
页面添加网页图标的方式有：  
- 将其保存在与网站的索引页面相同的目录中，以 .ico 格式保存（大多数浏览器支持更通用的格式，如 .gif 或 .png）
- 将以下行添加到 HTML 的 `<head>` 块中以引用它：`<link rel="icon" href="favicon.ico" type="image/x-icon" />`  


**在 HTML 中应用 CSS 和 JavaScript**  
- `<link>` 元素经常位于文档的头部，它有 2 个属性，rel="stylesheet" 表明这是文档的样式表，而 href 包含了样式表文件的路径：  
`<link rel="stylesheet" href="my-css-file.css" />`  
- `<script>` 元素也应当放在文档的头部，并包含 src 属性来指向需要加载的 JavaScript 文件路径，同时最好加上 defer 以告诉浏览器在解析完成 HTML 后再加载 JavaScript。这样可以确保在加载脚本之前浏览器已经解析了所有的 HTML 内容。这样你就不会因为 JavaScript 试图访问页面上不存在的 HTML 元素而产生错误。  
`<script src="my-js-file.js" defer></script>`

**为文档设定主语言**  
为站点设定语言，这个可以通过添加 lang 属性到 HTML 开始的标签中来实现  
``` HTML
<html lang="zh-CN">
  …
</html>
```
你还可以将文档的分段设置为不同的语言。例如，我们可以把日语部分设置为日语，如下所示：  
``` HTML
<p>Japanese example: <span lang="ja">ご飯が熱い。</span>.</p>
```


### 标题和段落
HTML 的主要工作之一是赋予文本结构，使浏览器能够按照开发者的意图显示 HTML 文档。  

**标题和段落**  
每个段落通过 `<p>` 元素进行定义  
``` HTML
<h1>我是文章的标题</h1>
<p>我是一个段落，千真万确。</p>
```
一共有六种标题元素标签——h1、h2、h3、h4、h5 和 h6。  

**实现结构层级**  
最好只对每个页面使用一次 `<h1>`——这是顶级标题，所有其他标题位于层次结构中的下方。  
在现有的六个标题层次中，除非觉得有必要，否则应该争取每页使用不超过三个。  
有很多层次的文件（例如，深层次的标题层次）会变得笨重，难以浏览。如果可能的话，建议将内容分散到多个页面。  

**为什么我们需要结构化？**  
若没有元素给内容结构，浏览器不知道什么是标题，什么是段落。  

**为什么我们需要语义？**  
我们需要确保使用了正确的元素来给予内容正确的含义、作用以及外形。  




### 列表
在 Web 中，我们有三种类型的列表：无序列表、有序列表和描述列表。  

#### 无序列表
无序列表用于标记列表项目顺序无关紧要的列表——让我们以购物清单为例。
``` HTML
<ul>
  <li>豆浆</li>
  <li>油条</li>
  <li>豆汁</li>
  <li>焦圈</li>
</ul>
```
#### 有序列表
有序列表需要按照项目的顺序列出来——让我们以一组方向指示为例：  
``` HTML
<ol>
  <li>沿这条路走到头</li>
  <li>右转</li>
  <li>直行穿过第一个十字路口</li>
  <li>在第三个十字路口处左转</li>
  <li>继续走 300 米，学校就在你的右手边</li>
</ol>
```

#### 嵌套列表
将一个列表嵌入到另一个列表是完全可以的。  
``` HTML
<ol>
  <li>
    第一步，xxx
  </li>
  <li>
    第二部，xxx
  </li>
  <li>
    第三步，xxx
  </li>
  <li>
    第四步，xxx
    <ul>
      <li>如果A，xxx</li>
      <li>如果B，xxx</li>
    </ul>
  </li>
</ol>
```
#### 描述列表
描述列表的目的是标记一组项目及其相关描述，如术语和定义或问题和答案。  
描述列表使用与其他列表类型不同的包裹标签——`<dl>`；  
此外，每一项都用 `<dt>`（description term，描述术语）元素包裹。  
每个描述都用 `<dd>`（description definition，描述定义）元素包裹。 
``` HTML
<dl>
  <dt>内心独白</dt>
  <dd>描述内心独白xxxx</dd>
  <dt>语言独白</dt>
  <dd>描述语言独白xxxx</dd>
  <dt>旁白</dt>
  <dd>描述旁白xxxx。</dd>
</dl> 
``` 

#### 单个术语的多个描述
请注意，一个术语可以同时有多个描述，例如：
``` HTMl
<dl>
  <dt>旁白</dt>
  <dd>戏剧中xxx</dd>
  <dd>写作中，xxx。</dd>
</dl>
```







### 文本格式
#### 引用
**块引用**  
如果其他地方引用一个块级内容（一个段落、多个段落、一个列表等），你应该把它用 `<blockquote>` 元素包裹起来表示，并且在 cite 属性里用 URL 来指向引用的资源。  
``` HTML
<p>这是块引用：</p>
<blockquote
  cite="https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/blockquote">
  <p>
    <strong>HTML <code>&lt;blockquote&gt;</code> 元素</strong>（或<em
      >HTML 块级引用元素</em
    >）表示所附文本为扩展引用。
  </p>
</blockquote>
```
**行内引用**  
除了使用 `<q>` 元素以外，行内元素用同样的方式工作。  
``` HTML
<p>
  引用元素 <code>&lt;q&gt;</code> 是<q
    cite="https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/q"
    >用于不需要段落分隔的短引用。</q
  >
</p>
```

#### 缩写和首字母缩略词
#### 地址
#### 时间和日期
#### 上标和下标

### 构建文档
HTML 不仅能够定义网页的单独部分（例如“段落”或“图片”），还可以使用块级元素（例如“标题栏”、“导航菜单”、“主内容列”）来定义网站中的复合区域。本文将探讨如何规划基本的网站结构，并根据规划的结构来编写 HTML。  

#### 文档的基本组成部分
网页的外观多种多样，但是除了全屏视频或游戏，或艺术作品页面，或只是结构不当的页面以外，都倾向于使用类似的标准组件：  
- 页眉  
通常是一个横跨顶部的大条带，上面有一个大标题、徽标，或许还有一个标语。这通常在网站的各个页面上保持不变。  

- 导航栏  
指向网站各个主要区段的超链接。通常用菜单按钮、链接或标签页表示。类似于标题栏，导航栏通常应在所有网页之间保持一致，否则会让用户感到疑惑，甚至无所适从。许多 web 设计人员认为导航栏是页眉的一部分，而不是独立的组件，但这并不是一个必要条件；还有人认为，两者独立可以提供更好的无障碍性，因为屏幕阅读器可以更清晰地分辨二者。  

- 主内容  
中心的大部分区域是当前网页大多数的独有内容，例如视频、文章、地图、新闻等。这些内容是网站的一部分，且会因页面而异。  

- 侧边栏  
一些外围信息、链接、引用、广告等。通常与主内容相关（例如一个新闻页面上，侧边栏可能包含作者信息或相关文章链接），还可能存在其他的重复元素，如辅助导航系统。  

- 页脚  
横跨页面底部的条带，通常包含细小文字、版权声明或联系信息。它是放置常用信息（如页眉）的地方，但通常这些信息对网站本身并不重要。页脚有时也用于 SEO，提供快速访问热门内容的链接。  

#### 用于构建内容的 HTML  
我们需要尊重语义，使用正确的元素来完成正确的工作。  

HTML 代码中可根据功能来为区段添加标记。  
为了实现语义化标记，HTML 提供了明确这些区段的专用标签，例如：  
- 页眉：`<header>`
- 导航栏：`<nav>`
- 主内容：`<main>`。主内容中还可以有各子内容区段，可用 `<article>`、`<section>` 和 `<div>` 等元素表示。
- 侧边栏：`<aside>`。经常放置在 `<main>`中。
- 页脚：`<footer>`  

#### HTML 布局元素细节  
- `<main>` 存放本页面独有的内容。每个页面上只能用一次 `<main>`，且直接位于 `<body>` 中。最好不要把它嵌套进其他元素。
- `<article>` 包围的内容即一篇文章，与页面其他部分无关（比如一篇博文）。
- `<section>` 与 `<article>` 类似，但 `<section>` 更适用于组织页面使其按功能（比如迷你地图、一组文章标题和摘要）分块。
  一般的最佳用法是：以标题作为开头；  
  也可以把一篇 `<article>` 分成若干部分并分别置于不同的 `<section>`   
  也可以把一个区段 `<section>` 分成若干部分并分别置于不同的 `<article>` 中，取决于上下文。  
- `<aside>` 包含的内容与主要内容没有直接关系，但可以提供与主要内容间接相关的附加信息（术语条目、作者简介、相关链接，等等）。
- `<header>` 是简介形式的内容。如果它是 `<body>` 的子元素，那么就是网站的全局页眉。如果它是 `<article>` 或`<section>` 的子元素，那么它是这些部分特有的页眉（此 `<header>` 非彼标题）。
- `<nav>` 包含页面主导航功能。其中不应包含二级链接等内容。  
- `<footer>` 包含了页面的页脚部分。


#### 无语义包装器
对于一些要组织的项目或要包装的内容，现有的语义元素均不能很好对应。  
有时候你可能只想将一组元素组合在一起，用 CSS 或 JavaScript 将它们作为一个整体加以影响。  
HTML提供了`<div>`和`<span>`元素应对  

`<span>` 是一个行级无语义元素，最好只用于无法找到更好的语义元素来包含内容时，或者不想增加特定的含义时。  
`<div>` 是一个块级无语义元素，应仅用于找不到更好的块级元素时，或者不想增加特定的意义时。  

#### 换行与水平分割线
`<br>`：换行元素
`<br>` 可在段落中进行换行；`<br>` 是唯一能够生成多个短行结构（例如邮寄地址或诗歌）的元素。  

`<hr>`：主题性中断元素
`<hr>` 元素在文档中生成一条水平分割线，表示文本中主题的变化（例如话题或场景的改变）。一般就是一条水平的直线。  









### 超链接
#### 什么是超链接？
超链接使我们能够将我们的文档链接到任何其他文档（或其他资源），也可以链接到文档的指定部分  
点击（或激活）超链接将使网络浏览器转到另一个网址（URL）  
URL 可以指向 HTML 文件、文本文件、图像、文本文档、视频和音频文件以及可以在网络上保存的任何其他内容。  

#### 链接的解析
通过将文本或其他内容包裹在 `<a>` 元素内，并给它一个包含网址的 href 属性（也称为超文本引用或目标，它将包含一个网址）来创建一个基本链接。  
``` HTML
<p>
  我创建了一个指向
  <a href="https://www.mozilla.org/zh-CN/">Mozilla 主页</a>的链接。
</p>
```

**块级链接**  
任何内容，甚至块级元素都可以作为链接出现。如果想让标题元素变为链接，就把它包裹在锚点元素（`<a>`）内  

**图片链接**  
如果有需要作为链接的图片，使用 `<a>` 元素来包裹要引用图片的 `<img>` 元素  

**使用 title 属性添加支持信息**  
`<a href="xxxx" title="hello"></a>`






### 视频和音频
### 表格
### 表单
### 按钮

## 层叠样式表CSS

### CSS选择器
### 伪类&伪元素

**伪类**  
选择处于特定状态或位置的元素  
:hover


::before

### 盒模型
box-sizing

在 React 中，核心思路是将页面拆分为独立的布局组件，并用 Grid 搭建整体宏观骨架（二维），用 Flexbox 处理局部组件对齐（一维）。

什么时候用 Grid，什么时候用 Flexbox？

|布局方案|核心维度|最适合的场景|
|:--:|:---:|:--------:|
|CSS Grid 	|二维（同时控制行和列）|	整个页面的大框架（顶栏+侧边栏+内容区）、自适应商品/文章卡片网格|
|Flexbox	|一维（只控制水平或垂直单行）|	导航栏内部元素对齐、卡片内部排版、按钮组、水平垂直居中|



React 写布局的 3 个实用技巧

1. 多用 gap 代替 margin：无论是 Flex 还是 Grid，用 gap: 16px 控制子元素间距，都不会在首尾产生多余边距，方便封装成通用 React 组件。
2. 善用 auto-fit + minmax：在展示商品、文章或数据卡片时，用这组属性不用写媒体查询（@media）就能自动适配电脑和手机屏幕。
3. 布局与组件分离：实际项目中，可以把 Header、Sidebar 拆成独立组件文件，外层只留一个 <Layout> 组件包裹 {children}，所有子页面就能直接复用同一套框架。

### 层叠、优先级和继承

### 值和单位
%、px、em、rem
vw、vh
### 背景和边框

### 样式化表格

### CSS排版
#### 浮动
#### 定位
#### 弹性盒子
#### 网格
#### 响应式设计

### 常见问题
## JavaScript

## TypeScript



# Vite

# Ant Design


# React
learning react daily

React 是一个用于构建用户界面的 JavaScript 库。  

从零开始构建 React 应用  
``` SHELL
npm create vite@latest my-app -- --template react-ts
```

## JSX
JSX = JavaScript XML  
它允许我们在 JavaScript 中编写类似 HTML 的结构。  
注意：JSX 并不是浏览器原生支持的语法，通常需要通过 Vite 等构建工具转换成 JavaScript。  
``` JSX
function App() {
  const name = 'Jerry';
  const age = 30;

  return (
    <div>
      <h1>你好，{name}</h1>
      <p>年龄：{age}</p>
      <p>明年：{age + 1}</p>
    </div>
  );
}
```

**JSX 和 HTML 的区别**  
JSX 接近 JS 规范，多用驼峰命名（如 className 代替 class，htmlFor 代替 for，onClick 代替 onclick）  
HTML 属性名通常全小写或用短横线连接。  
JSX 中所有标签都必须闭合，单标签也需自闭合（如 `<img />`、`<br />`）  
HTML 中部分标签（如 `<img>`、`<input>`）可不写斜杠。  
JSX 表达式或组件返回时只能有一个顶层父元素（可用 `<div>` 或空标签 <>...</> 包裹）  
HTML 文档中可以有多个并列的顶级元素。


## 组件Component
可以把组件理解为一个可复用的 JavaScript 函数，用来描述一部分 UI。  
React 组件名称必须以大写字母开头。  
``` JSX
// 使用 <Header /> 就可以调用组件。
function Header() {
  return <h1>商品管理系统</h1>;
}

function App() {
  return (
    <div>
      <Header />
      <p>这里是商品列表</p>
    </div>
  );
}
```

### Props
Props 是父组件向子组件传递数据的方式。  
可以把它理解成 Node.js 函数的参数。  
**Props 是只读的，子组件不应该直接修改父组件传递过来的 Props**

``` JSX
function UserInfo(props) {
  return <h2>你好，{props.name}</h2>;
}

function App() {
  return (
    <UserInfo name="Jerry" />
  );
}
```

也可以使用解构：  
``` JSX
function UserInfo({ name, age }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{age}</p>
    </div>
  );
}

function App() {
  return (
    <UserInfo name="Jerry" age={30} />
  );
}
```

使用map函数来循环渲染数据  
``` JSX
function ProductList() {
  const products = [
    { id: 1, name: 'iPhone', price: 5999 },
    { id: 2, name: 'MacBook', price: 14999 },
    { id: 3, name: 'iPad', price: 3999 }
  ];

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          {product.name} - ¥{product.price}
        </li>
      ))}
    </ul>
  );
}
```
这里有一个新知识：key。  
React 需要通过 key 识别列表中的每个元素，以便在列表增删、排序时正确协调更新。  
通常使用数据库返回的唯一 ID。  
不要随意使用数组下标作为 key，特别是列表可能发生增删或排序时。  

## 虚拟DOM

真实DOM：  
浏览器会将 HTML 解析成 DOM 树  
浏览器会创建对应的 DOM 节点。  
如果 JavaScript 修改 DOM，浏览器可能需要进行样式计算、布局和绘制。  
React 引入了虚拟 DOM 的概念。  
**虚拟 DOM 本质上是用 JavaScript 对象描述 UI 结构**  

### React 如何更新页面？
![react更新页面](./mdfiles/react-rerender.png)
这里需要区分两个概念：  
- Render 阶段：计算新的 UI，协调更新。  
- Commit 阶段：把需要的变化应用到真实 DOM。  
React 不会每次都把整个页面的 DOM 删除重建，而是尽可能只提交必要的 DOM 变更。  

### 虚拟 DOM 一定比直接操作 DOM 快吗？
不一定。  
虚拟 DOM 并不是天然比直接操作 DOM 快。  

它的主要价值在于：  
1. 让开发者不必手动管理复杂的 DOM 更新。  
2. 通过协调机制计算 UI 更新。  
3. 让 UI 开发更加声明式、可预测。  
4. 便于 React 管理组件树和更新过程。  
实际性能还取决于组件结构、更新频率、计算开销和 DOM 操作等因素。  



## 例子
一个普通的商品管理组件
``` JSX

function ProductItem({ product }) { // 此处{product}是解构赋值
  return (
    <div>
      <span>{product.name}</span>
      <span> ¥{product.price}</span>
    </div>
  );
}

function ProductList() {
  const products = [
    { id: 1, name: 'iPhone', price: 5999 },
    { id: 2, name: 'MacBook', price: 14999 },
    { id: 3, name: 'iPad', price: 3999 }
  ];

  return (
    <div>
      <h2>商品管理</h2>

      {products.map(product => (
        <ProductItem
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>后台管理系统</h1>
      <ProductList />
    </div>
  );
}

export default App;

```


``` JSX
function UserInfo ({name, age}) {
  return (
    <div>
       <p>用户名：{name}</p>
       <p>年龄：{age}</p>
       <p>{age >= 18 ? '' : '未'}成年用户</p>
    </div>
  )
}
function App() {
  return (
    <div>
      <h2>用户信息</h2>
      <UserInfo name='John' age={15}/>
      <UserInfo name='Sam' age={25}/>
    </div>
  )
}

export default App;
```

## State和useState

State 就是组件内部的状态数据。  


普通 JavaScript 变量发生变化，并不会自动通知 React 更新页面。  
把 React 理解成一个数据驱动 UI 的框架：  
- 数据发生变化。  
- React 需要知道数据发生了变化。  
- React 重新计算 UI。  
- 更新必要的 DOM。  
普通变量没有提供这种通知机制。  

这就是 State 存在的意义。  

场景：  
- 用户是否登录。  
- 当前点击次数。  
- 商品数量。  
- 弹窗是否打开。  
- 当前选中的 Tab。  
- 表格当前页码。  


### useState
React 提供了 useState Hook 来管理组件状态。  

基本语法：`const [state, setState] = useState(initialValue);`  

- state: 当前状态值  
- setState: 更新状态的函数  
- initialValue: 初始值  

示例：  
``` JSX
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  function add() {
    setCount(count + 1);
  }

  return (
    <button onClick={add}>
      点击次数：{count}
    </button>
  );
}

export default App;
```

注意：不是你自己重新调用了 App()，而是 React 负责重新执行组件函数。  

#### 为什么是{add}
为什么JSX里的`<button onClick={add}></button>`和普通HTML的`<button onclick="add()"></button>`不一样，一个是`{add}`一个是`"add()"`？  
普通 HTML 属性接收的是“字符串（延迟解析）”，而 React 的 JSX 大括号 {} 接收的是“真实的 JavaScript 表达式（立即求值）”。  
可以把 JSX 的 {} 简单理解为：花括号里面就是普通的 JS 运行环境，平时 JS 代码怎么执行，大括号里就怎么立刻执行。  


|维度|	普通 HTML (onclick="...")|	React JSX (onClick={...})|
|:-|:-|:-|
|包裹符号	|双引号 ""|	花括号 {}|
|传入的数据类型|	一段纯文本字符串 ("setCount()")|	一段实时运行的 JS 代码
渲染时的动作|	浏览器把这段字符串原封不动存进 DOM 按钮的 onclick 属性里，不运行|	React（经过 Babel/Vite 编译）在创建按钮虚拟 DOM 时，立刻计算 {} 里的表达式结果|
|什么时候执行？|	等用户真正点击按钮时，浏览器才把字符串拿出来当代码 eval 执行|	如果写了 setCount(1)，渲染当下就执行了，然后把它的返回值（undefined）塞给 onClick


#### 更新函数什么时候执行

``` JSX
const [count, setCount] = useState(0);
```

setCount 在首次加载时不会自动执行，它只会在你主动调用它（如点击按钮、接口返回数据后）时才执行。    
const [count, setCount] = useState(0) 这行代码在首次加载时做的事情仅仅是解构赋值：  
• count：拿到初始值 0。
• setCount：拿到 React 分配给这个状态的更新器函数引用（一把遥控器），此时只是把遥控器交到你手里，并没有按下按钮。  

#### 初始化惰性加载  
如果你的初始值需要读取 localStorage 或遍历大数组：  
``` JSX
// ❌ 错误写法：每次页面有任何风吹草动重新渲染，都会去读一遍硬盘
const [data, setData] = useState(JSON.parse(localStorage.getItem('user')));

// ✅ 正确写法（惰性初始化）：只在首次加载时自动执行一次
const [data, setData] = useState(() => {
  return JSON.parse(localStorage.getItem('user')) || {};
});
```
(注：在开发环境下，因为 src/main.jsx 默认开启了 <StrictMode> 严格模式，React 会故意把你的组件和 useState 初始化函数多执行一次（共两次），用来帮你检测代码是否有副作用；打包上线后的生产环境只会执行一次。)  




#### 为什么 useState 返回数组？
``` JSX
const [count, setCount] = useState(0);
```
为什么是数组解构？  
因为 useState() 返回一个包含两个元素的数组  
这其实就是 JavaScript 的数组解构赋值。  
你可以把它理解为 React 提供了一个状态管理接口。  

### state更新注意事项
1. setState 不会立即改变当前变量  
  因为 setCount() 是请求 React 更新状态，而不是直接修改当前这次函数执行中的 count 变量。  
  当前这次渲染中的 count 仍然是 0。  
  下一次组件重新执行时，才会得到新的状态值 1。  
2. 连续调用 setState 会发生什么？  
   ``` JSX
   function add() {
     setCount(count + 1);
     setCount(count + 1);
     setCount(count + 1);
   }
   ```
   只增加 1，而不是 3。  
   最终结果都是 1。  
   因为这三次调用读取的都是当前这次渲染中的 count，而不是前一次更新后的值。  
3. 如何正确连续更新？  
   使用**函数式更新**：  
   ``` JSX
   function add() {
     setCount(prev => prev + 1);
     setCount(prev => prev + 1);
     setCount(prev => prev + 1);
   }
   ```

当新状态依赖旧状态时，建议使用**函数式更新**  

### state不可变性
修改同一个对象时，React可能会跳过这次更新，需要新建对象才可  
React 使用 Object.is 等机制判断新旧状态是否相同，如果引用没有变化，可能直接跳过这次更新。  
``` JSX
// 修改对象
const [user, setUser] = useState({
  name: 'Jerry',
  age: 30
});
// 错误写法
user.age = 31;
setUser(user);
// 正确写法
setUser({
  ...user,
  age: 31
})

// 数组修改
// 错误写法
products.push(newProduct);
setProducts(products);
// 正确写法
setProduces([...products, newProduct])

// 修改元素
// 错误写法
setProducts(prev =>
  prev.filter(item => item.id !== 2)
);
// 正确写法
setProducts(prev =>
  prev.map(item =>
    item.id === 2
      ? { ...item, price: 999 }
      : item
  )
);

```

### 练习

#### 练习题1
请你自己写一个 React 组件 Cart，要求：
1. 使用 useState 初始化商品数量为 1。
2. 显示商品数量。
3. 点击「增加」按钮，数量加 1。
4. 点击「减少」按钮，数量减 1。
5. 数量不能小于 1。
6. 显示商品总价，假设单价为 100 元。

``` JSX
import { useState } from 'react';

function App() {
  const price = 100
  const [count, setCount] = useState(1);
  const [total, setTotal] = useState(count * price);

  function add() {
    setCount(count + 1);
    setTotal((count + 1) * price)
  }
  function cut() {
    if (count === 1) {
      return false
    }
    setCount(count - 1);
    setTotal((count - 1) * price)
  }

  return (
    <div>
       <p>商品数量 {count}</p>
       <p>商品单价 {price}</p>
       <p>商品总价 {total}</p>
       <button onClick={add}>增加</button>
       <button onClick={cut}>减少</button>
    </div>
  );
}

export default App;
```

标准答案
``` JSX
import { useState } from 'react';

function App() {
  const price = 100;
  const [count, setCount] = useState(1);

  // 派生数据：直接计算
  const total = count * price;

  function add() {
    setCount(prev => prev + 1);
  }

  function cut() {
    setCount(prev => Math.max(1, prev - 1));
  }

  return (
    <div>
      <p>商品数量：{count}</p>
      <p>商品单价：{price}</p>
      <p>商品总价：{total}</p>

      <button onClick={add}>增加</button>
      <button onClick={cut}>减少</button>
    </div>
  );
}

export default App;
```

**State 存储真正需要独立维护的数据，其他能够计算出来的数据，直接通过表达式计算。**  
这样可以减少状态数量，避免数据不一致。  


#### 练习题2
现在把购物车稍微升级一下：

要求：
1. 商品单价 100 元。
2. 初始数量为 1。
3. 数量最多为 10，最少为 1。
4. 数量大于等于 5 时，打 9 折。
5. 显示原价、折后价格和优惠金额。
6. 所有价格都通过 count 计算，不允许额外使用 useState 保存价格。

``` JSX
import { useState } from 'react'
function App() {
  const price = 100
  const [count, setCount] = useState(1)
  const total = price * count
  const discount = count >= 5 ? total * 0.9 : total
  const disamount = total - discount
  function add() {
    setCount(prev => Math.min(10, prev + 1))
  }
  function cut() {
    setCount(prev => Math.max(1, prev - 1))
  }
  return (
    <div>
      <p>商品数量：{count}</p>
      <p>商品单价：{price}</p>
      <p>商品总价：{total}</p>
      <p>优惠价格：{disamount}</p>
      <p>折后价格：{discount}</p>

      <button onClick={add}>增加</button>
      <button onClick={cut}>减少</button>
    </div>
  )
}
export default App
```

## useEffect 和副作用（Side Effect）  

实际项目中经常需要做其他事情：  
1. 请求后端接口，获取用户数据。  
2. 设置定时器。  
3. 监听浏览器窗口大小变化。  
4. 订阅 WebSocket 消息。  
5. 操作浏览器的一些外部 API。  
这些操作都涉及组件渲染之外的外部系统，我们通常称之为副作用（Side Effect）。  

**为什么需要 useEffect？**  
假设我们希望组件加载时调用 NestJS 后端接口：  
``` JS
function App() {
  fetch('/api/users')

  return <div>用户列表</div>
}
```
上面例子里 React 组件每次重新渲染，函数都会重新执行。
例如：
- 第一次渲染：请求一次接口。
- State 更新：组件重新渲染，再请求一次。
- Props 变化：组件重新渲染，又请求一次。
这会造成不必要的重复请求。  

因此，我们需要一个机制来控制副作用的执行时机。  
这就是 useEffect 的用途之一。  

### useEffect 基本语法  

``` JSX
import { useEffect } from 'react'

useEffect(() => {
  // 执行副作用

  return () => {
    // 清理副作用（可选）
  }
}, [依赖项])
```

最重要的是第二个参数：依赖数组。  
它决定 Effect 什么时候重新执行。  
1. 不传依赖数组  
   ``` JSX
   useEffect(() => {
     console.log('Effect 执行')
   })
   ```
   每次提交更新后执行  
   包括首次挂载，以及后续每次组件更新。  
2. 传入空数组  
   ``` JSX
   useEffect(() => {
     console.log('Effect 执行')
   }, [])
   ```
   只在挂载时执行一次（正常生产环境语义）  
   适合：
   - 初始化数据请求。
   - 建立 WebSocket 连接。
   - 初始化第三方组件。  
   
   注意：React StrictMode 在开发环境可能额外执行一次 Effect 的建立和清理，用于帮助发现问题。
3. 传入指定依赖  
   ``` JSX
   const [count, setCount] = useState(0)
   useEffect(() => {
     console.log('count 发生变化')
   }, [count])
   ```
   当 count 发生变化并完成提交后，Effect 会重新执行。  
   首次挂载时也会执行一次。  
   需注意：执行`setCount(1)`时，当前useEffect会执行，但如果是执行`setCount(0)`，当前useEffect不会执行，**因为 React 使用 Object.is 比较前后依赖值，发现新旧值相同，就不会因为这个依赖触发 Effect**。  

### 结合state理解  
``` JSX
import { useState, useEffect } from 'react'

function App() {
  const [count, setCount] = useState(1)

  useEffect(() => {
    console.log('Effect 执行，当前 count:', count)
  }, [count])

  return (
    <div>
      <h2>当前数量：{count}</h2>

      <button onClick={() => setCount(prev => prev + 1)}>
        +1
      </button>
    </div>
  )
}
export default App
```
打开浏览器开发者工具（F12），查看 Console。

你会发现：
1. 页面首次加载，打印一次。
2. 点击按钮，count 发生变化。
3. React 重新渲染组件。
4. DOM 更新完成后，Effect 执行。  

这里有一个重要区别：  
组件函数执行 ≠ useEffect 执行。  
组件函数可能执行很多次，但 Effect 是否重新执行取决于依赖项。  


### Cleanup 清理函数
``` JSX
useEffect(() => {
  const timer = setInterval(() => {
    console.log('每秒执行一次')
  }, 1000)

  // return的箭头函数就是Cleanup清理函数
  return () => {
    clearInterval(timer)
  }
}, [])
```
假设你在组件中设置了一个定时器，  
如果没有Cleanup清理函数，即使组件销毁了，定时器还是会继续执行，  
因为定时器是浏览器提供的外部资源，React不会自动清理，  
这可能导致内存泄漏或不必要的后台操作。  
因此需要Cleanup

Cleanup 什么时候执行？  
主要有两种情况：  
1. 组件卸载时：清理资源。  
2. Effect 即将因为依赖变化重新执行时：先清理上一次 Effect，再执行新 Effect。  


#### cleanup闭包
``` JSX
const [count, setCount] = useState(0)
useEffect(() => {
  console.log('建立连接:', count)

  return () => {
    console.log('清理连接:', count)
  }
}, [count])
```
初次渲染时，会打印 建立连接:0  
setCount触发时，会打印 建立连接:1 清理连接:0  
setCount再次触发时，会打印 建立连接:2 清理连接:1  

为什么打印的两个count不一样？  
因为第一次渲染的cleanup清理函数存的count就是0，他一直保存着上一次渲染中的变量  
这也是 JavaScript 闭包在 React 中非常重要的应用。  

类似Node.js函数  
``` JS
function createHandler(count) {
  return function handler() {
    console.log(count)
  }
}
const handler = createHandler(10)
```
即使外部代码出现了其他count值，handler 仍然捕获创建时的 count = 10。  
React 的 Effect 和 Cleanup 也是类似的机制。  

### useEffect + Fetch 请求后端 API

``` JS
import { useState, useEffect } from 'react'

function App() {
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [users, setUsers] = useState([])

  function getUsers() {
    console.log('触发获取用户请求...')
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => {
      console.log(response)
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    })
    .then(data => {
      setUsers(data)
    })
    .finally(() => {
      setLoading(false)
    })
    .catch(error => {
      console.error('Error fetching users:', error)
      setError(error)
      setLoading(false)
    })
  }
  useEffect(() => {
    console.log('初次获取用户')
    getUsers()
  }, [])

  return (
    <div>
      {loading && <p>加载中...</p>}
      {error && <p>加载失败：{error.message}</p>}
      共有{users.length}条数据
      <ul>
        {users.map(product => (
          <li key={product.id}>
            姓名：{product.name} 邮箱：{product.email} 电话：{product.phone}
          </li>
        ))}
      </ul>
      <button onClick={getUsers} disabled={loading}>
        刷新
      </button>
    </div>
  )
}
export default App
```
问题？
1. 如果刷新请求失败，原来已经显示的用户列表应该保留还是清空？为什么？
2. 点击刷新时，如果请求还没完成，用户再次点击刷新，会发生什么？
3. fetch 请求返回 HTTP 404 时，会进入 .catch() 吗？为什么？

答案：
就几个小地方改动，不用review了
1. 保留吧，提示刷新失败让用户知道就行，把数据清空用户还以为数据出问题了
2. 会再次请求接口，应该需要阻止这种操作
3. 不会

**Fetch 遇到 HTTP 错误状态码不会自动 reject，需要通过 response.ok 主动判断并抛出异常。**



## useRef
这一课先学习两个核心用途：
1. 操作 DOM 元素：例如获取输入框、自动聚焦、滚动到指定位置。
2. 保存跨渲染的数据：修改 ref.current 不会触发组件重新渲染。


### useRef基本用法
``` JSX
const [count, setCount] = useState(0)
setCount(count + 1) // state变更会触发组件重新渲染
const countRef = useRef(0)
countRef.current++ //与state不同，此操作不会触发组件重新渲染
```

`const countRef = useRef(0)` 会创建一个ref对象
``` JS
{
  current: 0
}
```
后续组件重新渲染时，React 会继续提供同一个 ref 对象，而不是重新创建一个。  


###	useRef 与 useState 的区别

|对比	|useState	|useRef|
|:-|:-|:-|
|保存数据	|是	|是|
|修改后触发渲染	|是	|否|
|跨渲染保留数据	|是	|是|
|访问方式	|直接使用变量	|.current|

把 useState 理解为 React 管理的状态  
把 useRef 理解为组件生命周期内持续存在的一个可变容器  


###	useRef 获取 DOM 元素
这是 useRef 最常见的用途之一。  
例如，页面加载后自动让输入框获得焦点：  
``` JSX
import { useRef, useEffect } from 'react'

function App() {
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current.focus()
  }, [])

  return (
    <div>
      <input ref={inputRef} placeholder="请输入用户名" />
    </div>
  )
}

export default App
```
这里发生了什么？  
1. useRef(null) 创建一个 ref 对象。  
2. JSX 中的 ref={inputRef} 将它关联到 input DOM 元素。  
3. DOM 挂载完成后，React 将 DOM 元素赋值给 inputRef.current。  
4. useEffect 执行，调用 focus()，输入框自动获得焦点。  

注意：ref 属性不是普通的自定义属性，而是 React 提供的特殊机制。  

#### useRef练习
练习 A：

实现一个输入框：
- 页面加载后自动聚焦。
- 点击按钮，获取输入框当前的值。
- 使用 console.log 输出输入内容。
要求：使用 useRef，不要使用 useState 保存输入框的值。

``` JSX
import { useRef, useEffect } from 'react'

function App() {
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current.focus()
  }, [])

  function getInputVal() {
    console.log(inputRef.current.value)
  }

  return (
    <div>
      <input ref={inputRef} placeholder="请输入用户名" />
      <button onClick={getInputVal}>获取输入框的值</button>
    </div>
  )
}

export default App
```

练习 B：思考题

假设有下面这段代码：
``` JSX
const countRef = useRef(0)

function add() {
  countRef.current++
}
```

1. 连续点击按钮 5 次，countRef.current 是多少？
2. 为什么页面不会自动显示 5？
3. 如果组件因为其他 State 变化而重新渲染，countRef.current 会重新变成 0 吗？

B的答案：
1. 5
2. 因为useRef不会自动重新渲染
3. 不会，其他渲染不影响useRef的值

###	useRef 保存定时器、请求 ID 等数据

``` JSX
const timerRef = useRef(null)

function start() {
  timerRef.current = setInterval(() => {
    console.log('定时器执行')
  }, 1000)
}

function stop() {
  clearInterval(timerRef.current)
}
```


###	实战练习与 Code Review
实现一个简单的计时器：
- 点击开始，每秒增加 1。
- 点击停止，停止计时。
- 点击重置，计时归零并停止。
- 不允许重复启动多个定时器。  

``` JSX
import { useRef, useState, useEffect } from 'react'

function App() {
  const timerRef = useRef(null)
  const [seconds, setSeconds] = useState(0)
  
  useEffect(() => {
    return () => {
      clearInterval(timerRef.current)
    }
  }, [])
  
  function start() {
    if (timerRef.current !== null) return
    timerRef.current = setInterval(() => {
      setSeconds(prev => prev + 1)
    }, 1000)
  }
  function stop() {
    clearInterval(timerRef.current)
    timerRef.current = null
  }
  function reset() {
    stop()
    setSeconds(0)
  }
  return (
    <div>
      <p>计时器：{seconds} 秒 </p>
      <button onClick={start}>开始</button>
      <button onClick={stop}>停止</button>
      <button onClick={reset}>重置</button>
    </div>
  )
}

export default App
```

思考题
1. 为什么 setInterval 的回调中推荐使用 setCount(prev => prev + 1)，而不是 setCount(count + 1)？
2. 如果把 timerRef 改成普通变量 let timer = null，会出现什么问题？
3. 如果把 timerRef 改成 useState 保存，能不能实现？有没有必要？


答案  
1. 计数是把之前的数加1，prev + 1 更符合逻辑。React 会根据最新的 State 计算下一次值，不容易遇到闭包中的旧值问题。  
2. 每次组件重新执行时，都会重新创建这个局部变量，并初始化为 null。但要注意：原来的定时器并不会因此自动停止！  
3. 可以，但没必要
   - 定时器 ID 不需要展示到页面上。
   - 修改 timer 会触发组件重新渲染，产生不必要的渲染。


总结，记住一个原则：  
- 数据变化需要更新 UI → useState  
- 数据需要保存，但变化不需要更新 UI → useRef  


###	面试题

``` JSX
function App() {
  const countRef = useRef(0)
  const [count, setCount] = useState(0)

  function handleClick() {
    countRef.current++
    setCount(count + 1)
    console.log(countRef.current, count)
  }

  return (
    <button onClick={handleClick}>
      点击
    </button>
  )
}
```
问题：连续点击按钮两次，每次控制台分别输出什么？  

我的答案：1,1和2,1

标准答案：1, 0 和 2, 1

第一次点击时，setCount 触发更新，但不会立即改变当前这次渲染中的 count，所以打印的仍然是 0。  
第二次点击时，组件已经重新渲染，新的事件处理函数捕获了 count = 1，所以打印 1  

|知识点	|结果|
|:-|:-|
|useRef	|**修改后立即可以读取新值**|
|useState	|**setState 不会改变当前闭包中的变量**|
|重新渲染	|新一轮渲染会创建新的事件处理函数和闭包|


## useMemo 和 useCallback

### 为什么需要useMemo
useMemo 可以缓存计算结果，只有依赖项发生变化时才重新计算。  
用法  
- 跳过代价昂贵的重新计算
- 跳过组件的重新渲染
- 防止过于频繁地触发 Effect
- 记忆另一个 Hook 的依赖
- 记忆一个函数


基本语法
``` JSX
const result = useMemo(() => {
  return 计算结果
}, [依赖项])
```

![useMemo的执行机制](./mdfiles/react-useMemo.png)

### useMemo 的实际应用

假设有一个商品列表，需要根据搜索关键词过滤商品：  
``` JSX
const filteredProducts = useMemo(() => {
  return products.filter(product =>
    product.name.includes(keyword)
  )
}, [products, keyword])
```
只有 products 或 keyword 发生变化时，才重新过滤。  
如果 products 在组件内定义，则每次组件重新渲染，都会创建一个新的对象，虽然内容相同，但是引用不同，React 使用 Object.is 比较依赖项，每次都认为发生了变化，每次都会重新计算。  
不过要注意：useMemo 并不是所有计算都必须使用。  
``` JSX
const total = price * count
```
这种简单计算直接写就可以，没有必要使用 useMemo。  
另外，useMemo 是性能优化工具，不应该依赖它来保证程序的正确性。React 也可能在特定情况下丢弃缓存。  


#### useMemo练习

``` JSX
const products = [
  { id: 1, name: 'iPhone', price: 6000 },
  { id: 2, name: 'MacBook', price: 12000 },
  { id: 3, name: 'iPad', price: 4000 }
]
```
要求：  
1. 使用 useState 保存搜索关键词 keyword。  
2. 使用 useState 保存一个计数器 count。  
3. 使用 useMemo 根据 keyword 过滤商品名称。  
4. 输入框输入关键词时，显示匹配的商品。  
5. 点击计数器按钮时，过滤计算不应该重新执行。  
6. 使用 console.log('执行过滤') 验证计算执行次数。  

``` JSX
import { useRef, useMemo, useState, useEffect } from 'react'

const products = [
  { id: 1, name: 'iPhone', price: 6000 },
  { id: 2, name: 'MacBook', price: 12000 },
  { id: 3, name: 'iPad', price: 4000 }
]

function App() {
  const [count, setCount] = useState(0)
  const [keyword, setKeyword] = useState('')
  
  const list = useMemo(() => {
    console.log('执行过滤')
    return products.filter(product => product.name.includes(keyword))
  }, [keyword])
  
  return (
    <div>
      <p><button onClick={() => setCount(count + 1)}>计数</button> {count} </p>
      <input type="text" value={keyword} onChange={e => setKeyword(e.target.value)} />
      <ul>
        {list.map(product => (
          <li key={product.id}>
            {product.name} - {product.price}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
```
思考题
1. 为什么 keyword 需要放在 useMemo 的依赖数组中？  
2. 如果把 products 定义在组件内部，依赖数组写 [products, keyword]，会出现什么问题？  
3. 如果只是 price * count 这种简单计算，有必要使用 useMemo 吗？  

答案  
1. 因为keyword变化时需要触发过滤  
2. produts变更也会触发重新过滤  
3. 没必要，直接const定义一个变量就行  

标准答案  
1. 因为 keyword 变化后，过滤结果可能发生变化，需要重新计算。  
2. 每次组件重新渲染，都会创建一个新的数组对象。  
   即使数组内容完全相同，引用也不同。  
   因此 React 使用 Object.is 比较时，会认为依赖发生了变化，导致每次渲染都重新过滤。
3. 直接计算即可，不需要使用 useMemo。  

|Hook	|主要用途	|是否适合调用 setState|
|:-|:-|:-|
|useState	|保存组件状态	|是|
|useRef	|保存跨渲染的可变数据	|不会自动触发更新|
|useMemo	|缓存计算结果	|不应该|
|useEffect	|执行副作用	|可以|

### useCallback
useCallback 和 useMemo 非常相似，但缓存的对象不同：
- useMemo：缓存计算结果。
- useCallback：缓存函数引用。

基本语法：  
``` JSX
const handleClick = useCallback(() => {
  console.log('点击了按钮')
}, [])
```
它的依赖数组和 useMemo 类似：  
- 首次渲染：创建函数并缓存。  
- 后续渲染：依赖没有变化，复用原来的函数。  
- 依赖发生变化：创建新的函数并更新缓存。  

#### useCallback 的依赖问题
``` JSX
const handleClick = useCallback(() => {
  console.log(count)
}, [count])
```
为什么这里需要 `[count]`？  
因为函数内部引用了 count。  
如果不把 count 放进依赖数组，函数可能一直读取旧的 count，这就是之前学习过的闭包问题。  

**useCallback 缓存函数，但不会自动让函数内部读取的 State 始终保持最新。**  

### React.memo：避免不必要的子组件渲染
用法：  
``` JSX
import { memo } from 'react'

const Child = memo(function Child({ onClick }) {
  console.log('Child 组件渲染')

  return <button onClick={onClick}>子组件按钮</button>
})
```

### 三个工具的关系  
- useCallback  
缓存函数引用，避免每次渲染都创建新的函数引用。

- React.memo  
对比 Props，减少子组件不必要的重新渲染。

- useMemo  
缓存计算结果，避免不必要的重复计算。


useMemo 和 useCallback 实际上有很密切的关系。  
``` JSX
const fn = useCallback(() => {
  console.log('hello')
}, [])

const fn = useMemo(() => {
  return () => {
    console.log('hello')
  }
}, [])
```
两者都是缓存，只不过：  
- useMemo 缓存函数执行后的返回值。  
- useCallback 缓存函数本身。  

#### 注意事项
不要为了优化而给所有函数都加 useCallback。  

通常在这些场景更有价值：  
1. 函数作为 Props 传给使用 React.memo 的子组件。  
2. 函数作为其他 Hook 的依赖项。  
3. 确实存在性能问题，需要避免重复创建函数引用。  
简单的事件处理函数通常直接定义即可。  

#### 练习：父子组件渲染优化
请在本地实现下面的功能：

父组件 App：
1. 有一个 count，点击按钮加 1。
2. 有一个 name，点击按钮修改名字。
3. 定义一个 handleClick 函数，传给 Child。
子组件 Child：
1. 接收 onClick 和 name 两个 Props。
2. 使用 React.memo 包裹。
3. 点击按钮执行 onClick。
4. 控制台输出 Child 组件渲染。
优化要求：
- 使用 useCallback 缓存 handleClick。
- 点击 count 按钮时，Child 不应该重新渲染。
- 点击 name 按钮时，Child 应该重新渲染，因为 name 发生了变化。

``` JSX
import { memo, useState, useCallback } from 'react'

const Child = memo(function Child({ onClick }) {
  console.log('Child 组件渲染')
  return <button onClick={onClick}>子组件按钮</button>
})

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('Tom')

  const handleClick = useCallback(() => {
    console.log('点击了子组件按钮')
  }, [])

  return (
    <div>
      <p>Count：{count}</p>
      <p>Name：{name}</p>
      <button onClick={() => setCount(count + 1)}>
        count + 1
      </button>
      <button onClick={() => setName('Jerry')}>
        修改名字
      </button>
      <Child name={name} onClick={handleClick} />
    </div>
  )
}

export default App
```

思考题
1. 只使用 useCallback，不使用 React.memo，Child 能避免重新渲染吗？
2. 使用 React.memo，但不使用 useCallback，Child 能避免重新渲染吗？为什么？
3. 如果 handleClick 内部需要读取 count，依赖数组应该怎么写？

我的回答：
1. 不能
2. 能
3. const handleClick = useCallback(() => {
    console.log(count)
  }, [count])

标准答案：
1. Child 默认会跟随父组件重新渲染，useCallback 只负责稳定函数引用，不负责阻止子组件渲染。  
2. 因为每次 App 渲染都会创建新的 handleClick，导致 Props 浅比较不相等，memo 无法跳过渲染。  
3. count 变化时，React 会创建新的函数引用，确保函数读取最新的 count。  
   ``` JSX
   const handleClick = useCallback(() => {
     console.log(count)
   }, [count])
   ```


## Context 和组件通信  
父组件可以通过 Props 把数据传给子组件。但如果组件层级比较深，就会出现一个问题：中间组件明明不需要数据，却必须负责一层层传递。  
这就是 Props Drilling（属性逐层传递）。  

### Props Drilling 是什么？
假设组件结构如下  
![propsDrilling](./mdfiles/react-props-drilling.png)

Layout 和 Header 根本不需要使用 user，却不得不接收并继续传递。  
组件层级越深，代码就越繁琐。  

### Context
Context 可以理解为 React 提供的一种跨组件层级共享数据的机制。  
它允许某个父组件提供数据，后代组件直接读取，不必经过中间组件逐层传递。  
基本使用分为三个步骤：  
1. 创建 Context  
2. 使用 Provider 提供数据
3. 后代组件通过 useContext 获取数据

``` JSX
// 1. 创建 Context  
import { createContext } from 'react'
export const UserContext = createContext(null)

// 2. 使用 Provider 提供数据
import { UserContext } from './UserContext'
function App() {
  const user = { name: 'Tom', age: 25 }
  return (
    <UserContext.Provider value={user}>
      <Layout />
    </UserContext.Provider>
  )
}

// 3. 后代组件通过 useContext 获取数据
import { useContext } from 'react'
import { UserContext } from './UserContext'
function UserInfo() {
  const user = useContext(UserContext)
  return <div>{user.name}</div>
}
```

因为它们处于 UserContext.Provider 的后代组件树中，因此不需要Props。  
Context 可以让后代组件直接读取 Provider 提供的数据，不需要中间组件参与传递。  
这样，UserInfo 就能直接拿到 App 提供的 user，不需要 Layout 和 Header 传递 Props。  

|对比	|Props	|Context|
|:-|:-|:-|
|数据传递	|逐层传递	|跨层级读取|
|适合场景	|父子组件通信	|多层组件共享数据|
|数据来源	|父组件	|Context Provider|
|数据更新	|父组件更新 |Props	Provider 的 value 更新|

注意：Context 不是用来替代所有 Props 的。普通父子组件通信，依然优先使用 Props。


**useContext 到底做了什么**  
`const user = useContext(UserContext)` 向 React 查询当前组件树中最近的 UserContext.Provider，获取它的 value。  
如果没有匹配的 Provider，就会使用 createContext(null) 中设置的默认值。  

**Provider 的 value 更新会怎样？**  
``` JSX
const [user, setUser] = useState({
  name: 'Jerry',
  role: 'Backend Developer'
})
```
当调用 setUser 更新用户对象时，使用该 Context 的后代组件会收到新的值并重新渲染。  
注意：Context 的 value 如果是对象，React 使用 Object.is 比较前后值。更新时应该创建新对象，而不是直接修改原对象。  



#### 实际应用场景
Context 常见用途：  
- 用户登录信息（UserContext）  
- 主题切换（ThemeContext）  
- 多语言配置（LanguageContext）  
- 权限信息（AuthContext）  
不过，Context 不适合滥用。频繁变化的大量业务状态，可以考虑 Zustand 等状态管理工具。  


#### 练习Context
请在 App.jsx 中实现下面的需求：  
1. 创建一个 UserContext。  
2. App 中定义用户对象 { name: 'Jerry', role: 'Backend Developer' }。  
3. 使用 Provider 将用户对象提供给 Layout。  
4. Layout 渲染 Header，但不传递任何 user Props。  
5. Header 渲染 UserInfo，同样不传递 user Props。  
6. UserInfo 使用 useContext 获取用户信息并展示。  
你可以直接在一个 App.jsx 文件里完成，不必拆分文件。  

``` JSX
import { useContext, createContext } from 'react'
const UserContext = createContext(null)

function Layout() {
  return (
    <Header />
  )
}
function Header() {
  return (
    <UserInfo />
  )
}
function UserInfo() {
  const user = useContext(UserContext)
  return (
    <div>
      <p>姓名：{user.name}</p>
      <p>角色：{user.role}</p>
    </div>
  )
}
function App() {
  const user = { name: 'Jerry', role: 'Backend Developer' }

  return (
    <UserContext.Provider value={user}>
    <Layout />
    </UserContext.Provider>
  )
}

export default App
```

Context 更新可以穿透 React.memo。  
当 UserContext.Provider 的 value 发生变化时：  
1. React 检测到 Context value 变化。  
2. React 找到订阅了这个 Context 的消费者。  
3. 即使消费者使用了 React.memo，也会重新渲染。  


#### Context面试题
不用写代码，回答三个问题：
1. Context 和 Props 有什么区别？什么场景下应该使用 Context？
2. 如果 Layout 不在 UserContext.Provider 的范围内，useContext(UserContext) 会拿到什么？
3. 如果 App 中 user 对象的内容变了，但对象引用没有变，Context 消费组件一定会重新渲染吗？

我的答案：  
1. Props是父组件向子组件传递数据，Context是祖先组件向后代组件传递数据，用于跨多组件的情况  
2. 会拿到最初定义的值  
3. 不会更新，Object.is判断的是对象引用没变，因此不重新渲染

标准答案：  
1. Props 适合明确的父子组件通信；Context 适合跨多层级共享数据，避免 Props Drilling。
2. 如果找不到对应的 Provider，就会使用 createContext(null) 设置的默认值，也就是 null。
3. React 使用 Object.is 比较 Context 前后的 value。如果对象引用没变，即使内部属性被修改，也不会因为 Context 的 value 变化而触发消费者更新。

#### Context 的性能问题


## 自定义 Hooks（Custom Hooks）

把组件中可复用的 Hooks 逻辑抽取成一个独立函数，让多个组件共享这套逻辑。  
有两个重要规则：  
1. 名称必须以 use 开头，例如 useUsers、useFetch。  
2. 可以在内部使用其他 Hooks，例如 useState、useEffect、useRef。  
例如，把获取用户数据的请求逻辑抽取出来：  

``` JSX
function useUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function getUsers() {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      )

      if (!response.ok) {
        throw new Error(`HTTP 错误：${response.status}`)
      }

      const data = await response.json()
      setUsers(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getUsers()
  }, [])

  return { users, loading, error, getUsers }
}
```

这相当于把 Hook 内部的状态和方法暴露给调用者。  

### Hooks组件如何使用
组件不再需要关心请求细节：  
``` JSX
function UserList() {
  const { users, loading, error, getUsers } = useUsers()

  if (loading) return <p>加载中...</p>
  if (error) return <p>{error}</p>

  return (
    <div>
      <button onClick={getUsers}>刷新</button>

      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  )
}
```

自定义 Hook 共享的是逻辑，不是 State 实例。  
``` JSX
function useCounter() {
  const [count, setCount] = useState(0)

  function increment() {
    setCount(prev => prev + 1)
  }

  return { count, increment }
}

// 两个组件分别调用
function A() {
  const { count, increment } = useCounter()
}

function B() {
  const { count, increment } = useCounter()
}
```

A 和 B 拥有各自独立的 count。
这与 Context 不一样：
- 自定义 Hook：复用逻辑，每次调用有独立状态。
- Context：多个后代组件读取同一个 Provider 提供的数据。

**每次调用自定义 Hook，都会创建一套独立的 Hook 状态。**  

React Hooks 必须遵守调用规则：  
- 只能在 React 函数组件中调用。  
- 只能在自定义 Hook 中调用。  
- 不能在普通函数、条件语句、循环中随意调用。  

自定义 Hook 内部能不能使用其他 Hooks？  
可以，包括：  
- useState  
- useEffect  
- useRef  
- useMemo  
- useCallback  
- 其他自定义 Hooks  

但必须遵守 Hooks 的调用规则。  

#### 练习
请实现一个自定义 Hook：useCounter。  

要求：  
1. 初始 count 为 0。  
2. 提供 increment，每次加 1。  
3. 提供 decrement，每次减 1。  
4. 提供 reset，恢复为 0。  
5. App 组件通过 useCounter 使用这些功能。  
6. 页面显示 count，并提供三个按钮。  

可以直接在 App.jsx 中完成。  
提示： 自定义 Hook 只是一个普通 JavaScript 函数，只不过它遵循 Hooks 的规则，可以使用 React Hooks。  
``` JSX
import { useState } from 'react'
function useCounter() {
  const [count, setCount] = useState(0)
  function increment() {
    setCount(prev => prev + 1)
  }
  function decrement() {
    setCount(prev => prev - 1)
  }
  function reset() {
    setCount(0)
  }
  return { count, increment, decrement, reset }
}
function App() {
  const { count, increment, decrement, reset } = useCounter()
  return (
    <div>
      <h1>计数器</h1>
      <p>当前计数：{count}</p>
      <button onClick={increment}>增加</button>
      <button onClick={decrement}>减少</button>
      <button onClick={reset}>重置</button>
    </div>
  )
}

export default App
```

### 实际开发中的 useFetch
之前写过获取用户的 fetch 请求。  
现在可以把它抽取成自定义 Hook，让多个组件复用请求逻辑。  
``` JSX
function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function request() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(url)

        if (!response.ok) {
          throw new Error(`HTTP 错误：${response.status}`)
        }

        const result = await response.json()
        setData(result)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    request()
  }, [url])

  return { data, loading, error }
}
```
调用方式如下  
``` JSX
function UserList() {
  const {
    data: users,
    loading,
    error
  } = useFetch('https://jsonplaceholder.typicode.com/users')

  if (loading) return <p>加载中...</p>
  if (error) return <p>{error}</p>

  return users.map(user => (
    <p key={user.id}>{user.name}</p>
  ))
}
```

**当 url 变化时，会重新发起请求。**  
这和之前学过的 useEffect 依赖机制是一样的。  
注意： 这是教学版 useFetch，**实际项目还需要考虑请求取消、竞态问题、刷新、缓存等。**  

#### 请求竞态（Race Condition）
上面的例子还有个需要改进的问题：请求竞态（Race Condition）。  
例如，在同一个组件的同一个useFetch里：  
1. 请求 /api/users，耗时 3 秒。  
2. 用户切换到 /api/posts，新请求耗时 1 秒。  
3. /api/posts 先返回，显示文章数据。  
4. /api/users 后返回，反而覆盖了文章数据。  

这就导致旧请求覆盖新请求。  
实际开发中可以使用 AbortController 取消旧请求。  

需注意：  
- 不同组件实例调用 Hook：State 独立。  
- 同一组件实例中，Hook 因依赖变化多次请求：共享同一份 State。  

后者就是**请求竞态问题的根源**。  

虽然每次渲染都会执行 useFetch，但这里的 useState 并不是每次都创建一个新的 State。  
**同一个组件实例中，同一个 Hook 位置对应的是同一份 State。**  
因此两次请求最终都会调用同一个 setData，后返回的请求就可能覆盖先返回的请求。  

### 使用 AbortController 取消请求
AbortController 是浏览器提供的 Web API，可以主动取消正在进行的 fetch 请求。  
基本用法：  
``` JSX
const controller = new AbortController()

fetch('/api/users', {
  signal: controller.signal
})

// 取消请求
controller.abort()
```
这里有两个关键点：  
- controller.signal：把取消信号传递给 fetch。  
- controller.abort()：发出取消请求的信号。  

在 useFetch 中使用，把它和之前学过的 cleanup 结合起来：  
``` JSX
function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function request() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(url, {
          signal: controller.signal
        })

        if (!response.ok) {
          throw new Error(`HTTP 错误：${response.status}`)
        }

        const result = await response.json()
        setData(result)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    request()

    return () => {
      controller.abort()
    }
  }, [url])

  return { data, loading, error }
}
```

重点理解 cleanup  
``` JSX
return () => {
  controller.abort()
}
```
当 url 发生变化时，React 会：  
1. 执行上一次 Effect 的 cleanup。  
2. 取消上一次尚未完成的请求。  
3. 执行新 Effect。  
4. 发起新 URL 的请求。  

这样旧请求就不会再正常返回数据并覆盖新请求的结果。  

另外 finally 里也做了判断，防止旧请求被取消后，把新请求的 loading 状态提前关闭。  
``` JSX
if (!controller.signal.aborted) {
  setLoading(false)
}
```

AbortController 解决了请求取消问题，但要注意：  
- 它不能保证所有异步任务都自动取消。  
- 如果旧请求已经完成，或者已经进入其他不可取消的异步处理阶段，仍然需要考虑结果是否过期。  
- 实际项目还可能需要处理组件卸载、请求缓存、重复请求等问题。  

对于我们目前的教学版，先掌握 AbortController 和 cleanup 的配合即可。  


React Hooks的核心：  
虽然 useFetch 每次渲染都会重新执行，但：  
- useState 对应的状态在同一个组件实例中持续保留。  
- useEffect 根据依赖决定是否重新执行。  
- 每次 Effect 执行都会创建独立的 controller。  
- cleanup 闭包持有各自的 controller，不会相互混淆。  

``` JSX
function useFetch(url) {
  const [data, setData] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    // 每次 Effect 都有自己的 controller

    return () => controller.abort()
  }, [url])
}
```

问答：  
假设 URL 从 A 变成 B：  
1. 旧 Effect 的 cleanup 会取消 A 请求，那么 A 请求的 catch 会执行吗？  
2. A 请求的 finally 会执行吗？  
3. A 请求的 finally 会不会把 B 请求的 loading 设置成 false？  

答案：  
1. 会。controller.abort() 会使正在进行的 fetch Promise reject，错误名称通常是 AbortError，因此进入 catch。
2. 会。Promise 无论 fulfilled 还是 rejected，都会执行 finally（前提是 Promise 链正常结束）。  
3. A 请求对应的 controller 已经执行了 abort()，因此 `controller.signal.aborted === true`，条件不成立，不会执行 setLoading(false)。  
   而 B 请求有自己的 controller，不受 A 的 controller 影响。

## TypeScript + React

TypeScript（简称 TS）是 JavaScript 的超集。  
- JavaScript：变量可以在运行时存储不同类型的数据。  
- TypeScript：在 JavaScript 基础上增加静态类型检查。  
- TypeScript 最终会编译成 JavaScript 执行。  

注意：TypeScript 的类型检查主要发生在开发和编译阶段，类型本身通常不会保留到运行时。  

### 基础类型

|类型	|含义	|示例|
|:-|:-|:-|
|string	|字符串	|'Tom'|
|number	|数字	|25|
|boolean	|布尔值	|true|
|null	|空值	|null|
|undefined	|未定义	|undefined|
|any	|任意类型	|不推荐滥用|
|unknown	|未知类型	|比 any 更安全|
|void	|无返回值	|函数返回类型|
|never	|不可能出现的值	|永不正常返回的函数|

示例：  
``` TS
let username: string = 'Tom'
let age: number = 25
let isAdmin: boolean = false

function sayHello(name: string): void {
  console.log(`Hello ${name}`)
}
```

**any 和 unknown 的区别**  
any 会绕过类型检查。  
unkown 必须先缩小类型范围，才能安全使用。  
实际开发建议：尽量避免 any，优先使用明确类型或 unknown。  

### 数组和对象类型

``` TS
// 数组类型
let names: string[] = ['Tom', 'Jerry']
let ages: number[] = [18, 25, 30]
// 泛型写法
let names: Array<string> = ['Tom', 'Jerry']

// 对象类型
let user: {
  name: string
  age: number
  isAdmin: boolean
} = {
  name: 'Jerry',
  age: 25,
  isAdmin: false
}
```
这里的对象类型描述了对象必须具有哪些属性，以及属性对应的类型。  

### type 和 interface
``` TS
// 使用 type
type User = {
  name: string
  age: number
}
const user: User = {
  name: 'Jerry',
  age: 25
}

// 使用 interface
interface User {
  name: string
  age: number
}
const user: User = {
  name: 'Jerry',
  age: 25
}
```

两者都可以描述对象结构。区别在于：  
|对比	|type	|interface|
|:-|:-|:-|
|描述对象	|可以	|可以|
|联合类型	|支持	|不直接支持|
|交叉类型	|支持 |&	通过 extends 等方式组合|
|声明合并	|不支持	|支持|

例如:  
``` TS
type Status = 'success' | 'error' | 'loading'
```
这就是联合类型，interface 不能直接这样定义。  
实际项目中，两者都很常用，不必过度纠结选哪个。  

#### 练习
任务一：定义 User 类型
使用 interface 定义 User，包含：
- id：number
- name：string
- age：number
- email：string
- isAdmin：boolean

任务二：定义函数
编写 getUserInfo 函数：
- 参数接收一个 User 对象。
- 返回类型为 string。
- 返回格式：Jerry (25) - 管理员。
如果 isAdmin 为 false，则显示 普通用户。

任务三：定义联合类型
定义一个 Status 类型，只允许三个值：
- success
- error
- loading
编写一个 getStatusMessage 函数，接收 Status 类型参数并返回对应的中文提示。

``` TS
interface User {
  id: number
  name: string
  age: number
  email: string
  isAdmin: boolean
}

function getUserInfo(user: User): string {
  return `${user.name} (${user.age}) - ${user.isAdmin === true ? '管理员' : '普通用户'}`
}

type Status = 'success' | 'error' | 'loading'
function getStatusMessage(str: Status): string {
  if (str === 'success')
    return '成功'
  else if (str === 'error')
    return '失败'
  else if (str === 'loading')
    return '加载中'
}
```

### 可选属性和只读属性
这是定义 React Props 和后端 DTO 时经常使用的功能。  
``` TS
interface User {
  id: number
  name: string
  age?: number
  readonly email: string
}
```
- age?：可选属性，可以不传。  
- readonly email：只读属性，初始化后不能通过该类型直接修改。  


### 联合类型（Union Types）与类型缩小（Type Narrowing）

#### 联合类型（Union Types）
联合类型允许一个变量拥有多种可能的类型，使用 | 表示。  
这和 JavaScript 不同：JS 变量可以随时赋予不同类型的值，而 TS 会限制允许的类型范围。  
``` TS
let id: string | number
id = 100       // 正确
id = '100'     // 正确
id = true      // 报错

type Status = 'success' | 'error' | 'loading'
let status: Status = 'success'
status = 'error'   // 正确
status = 'pending' // 报错
```

#### 类型缩小（Type Narrowing）
联合类型有个问题：当变量可能是多种类型时，TS 不允许你随意调用某一种类型专属的方法。  
``` TS
function printId(id: string | number) {
  console.log(id.toUpperCase()) // 报错
}
```
因为 id 可能是 number，而 number 没有 toUpperCase() 方法。  
我们可以通过判断来缩小类型范围：  

``` TS
function printId(id: string | number) {
  if (typeof id === 'string') {
    console.log(id.toUpperCase())
  } else {
    console.log(id.toFixed(2))
  }
}
```
- typeof id === 'string'：TS 知道此时 id 是 string。
- else：TS 知道此时 id 是 number。

这就是类型缩小。  


#### 练习
定义一个 ApiResponse 类型：
- code：number
- message：string
- data：可以是 string，也可以是 number
然后编写 getData 函数，接收 ApiResponse，判断 data 的类型：
- 如果是 string，返回大写字符串。
- 如果是 number，返回它乘以 2 的结果。

type ApiResponse {
  code: number
  message: string
  data: string | number
}
function getData(apiRes: ApiResponse) : string | number {
  if (typeof apiRes.data === 'string') {
    return apiRes.data.toUpperCase()
  } else {
    return apiRes.data * 2
  }
}


### Props 的 TypeScript 类型定义
JavaScript版本：  
``` JSX
function UserInfo({ name, age }) {
  return <div>{name} - {age}</div>
}
```
TypeScript版本：  
```JSX
interface UserInfoProps {
  name: string
  age: number
}

function UserInfo({ name, age }: UserInfoProps) {
  return <div>{name} - {age}</div>
}
```

其中 `{ name, age }: UserInfoProps` 表示对解构出来的 Props 对象进行类型约束。  

#### 如何定义 Props 类型。
``` JSX
function Product({
  name,
  price,
  inStock
}: {
  name: string
  price: number
  inStock: boolean
}) {
  return (
    <div>
      <h2>{name}</h2>
      <p>价格：{price}</p>
      <p>{inStock ? '有货' : '缺货'}</p>
    </div>
  )
}
```

#### 可选 Props 和默认值。
``` JSX
interface User {
  name: string
  age?: number
  gender?: string
}

function UserInfo({ name, age = 18, gender }: User) {
  return (
    <div>
      <p>{name}</p>
      <p>{age}</p>
      <p>{gender}</p>
    </div>
  )
}
```
#### 函数类型 Props（父子组件通信）
这是 React 中非常常见的场景：父组件把函数传给子组件，让子组件通知父组件发生了某个事件。  

``` JSX
interface ChildProps {
  onClick: () => void
}

function Child({ onClick }: ChildProps) {
  return <button onClick={onClick}>点击</button>
}
```
这里 `onClick: () => void` 表示 onClick 是一个函数：  
- 不接收参数。  
- 没有需要调用方使用的返回值。  

练习：  
定义一个 ChildProps：  
- name：string。  
- onAdd：接收一个 number 参数，返回 void。  
然后编写 Child 组件，点击按钮时调用 onAdd(10)。  

``` JSX
interface ChildProps {
  name: string
  onAdd: (num: number) => void
}
function Child({name, onAdd}: ChildProps) {
  return <button name={name} onClick={() => onAdd(10)}>点击</button>
}
```

#### 父子组件完整示例
``` TS
function App() {
  function handleAdd(num: number) {
    console.log('收到数字：', num)
  }

  return <Child name="商品" onAdd={handleAdd} />
}
```

这里体现了 React 中常见的通信方式：  
- 父组件通过 Props 把函数传给子组件。  
- 子组件调用函数，把数据传回父组件。  
- TypeScript 负责检查参数类型是否匹配。  

需注意：  
**onAdd={handleAdd} 是把函数本身传给 Child，并没有立即调用它，所以不需要传递参数。**  
等 Child 内部执行：
``` JSX
<button onClick={() => onAdd(10)}>
  {name} 点击
</button>
```
点击按钮时才真正调用 onAdd(10)，此时 10 就传递给了 handleAdd(num)。  
- handleAdd：函数引用。  
- handleAdd()：调用函数。  
- onAdd={handleAdd}：传递函数。  
- onAdd={() => handleAdd(10)}：传递一个包装函数，点击时调用。  



#### ReactNode 和 children 类型
React 中，组件标签内部的内容会自动传递给组件的 children 属性。  
``` JSX
<Card>
  <h2>商品标题</h2>
  <p>商品描述</p>
</Card>

// 相当于
<Card children={
  <>
    <h2>商品标题</h2>
    <p>商品描述</p>
  </>
} />
```
组件可以通过 children 接收这些内容。  

React 提供了 ReactNode 类型，可以表示大多数合法的 React 渲染内容，包括：  
- 字符串、数字。  
- JSX 元素。  
- 多个 JSX 元素。  
- null、undefined。  
- 数组等。  

示例：  
``` JSX
import type { ReactNode } from 'react'

interface CardProps {
  title: string
  children: ReactNode
}

function Card({ title, children }: CardProps) {
  return (
    <div>
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  )
}
```

调用：  
``` JSX
function App() {
  return (
    <Card title="商品信息">
      <p>商品名称：iPhone</p>
      <p>商品价格：5999</p>
    </Card>
  )
}
```
这里的 ReactNode 就是为了允许 Card 接收不同类型的 JSX 内容。  

#### ReactNode 和 JSX.Element 有什么区别？
简单理解：
- ReactNode	更宽泛，表示可以被 React 渲染的内容
- JSX.Element	通常表示一个 JSX 元素

例如：  
``` JSX
const a: ReactNode = 'Hello'       // 正确
const b: ReactNode = 123           // 正确
const c: ReactNode = <div>Hello</div> // 正确
```
而 JSX.Element 通常用于要求一个具体 JSX 元素的场景。  
实际开发中，定义 children 通常优先使用 ReactNode。  

#### 练习
请你完成下面的组件：

要求：  
- title：必填，string。  
- children：必填，ReactNode。  
- footer：可选，ReactNode。  
- 如果传入 footer，就显示在卡片底部。  

组件结构：
``` JSX
<Card title="用户信息" footer={<button>提交</button>}>
  <p>用户名：Tom</p>
</Card>
```
请写出 CardProps 和 Card 组件。  

``` JSX
import type { ReactNode } from 'react'

interface CardProps {
  title: string
  children: ReactNode
  footer?: ReactNode
}

function Card({ title, children, footer }: CardProps) {
  return (
    <div>
      <h2>{title}</h2>
      <div>{children}</div>
      {footer && <div>{footer}</div>}
    </div>
  )
}

function App() {
  return (
    <Card title="用户信息" footer={<button>提交</button>}>
      <p>用户名：Tom</p>
    </Card>
  )
}

export default App
```

#### 把 jsx 的react项目变成 tsx 的react项目

`npm install -D typescript @types/react @types/react-dom`  
把 `App.jsx` 和 `main.jsx` 改成 `App.tsx` 和 `main.tsx`
在 `package.json` 的 `scripts` 栏下添加一行 `"preview": "vite preview",`
![main文件修改](./mdfiles/react-main-jsx2tsx.png)

处理 `import ./index.css` 报错
在 src 目录下添加文件 vite-env.d.ts
``` TS
/// <reference types="vite/client" />
```
Vite 会提供 CSS 等资源的类型声明。

处理 `document.getElementById('root')` 报错  
``` TSX
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// 添加 vite-env.d.ts 文件。 
// Vite 会提供 CSS 等资源的类型声明。
import './index.css'
import App from './App'

// 这样 TypeScript 就能通过判断确定 rootElement 不为 null。
const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('找不到 root 元素')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

#### TypeScript + React 综合练习
要求实现一个用户卡片组件。

Props 类型要求：
|属性	|类型	|要求|
|:-|:-|:-|
|id	|number	|必填|
|name	|string	|必填|
|age	|number	|可选，默认 18|
|onDelete	|(id: number) => void	|必填|
|children	|ReactNode	|必填|

组件功能：
1. 显示用户姓名和年龄。
2. 显示 children 内容。
3. 点击删除按钮，调用 onDelete，传入当前用户的 id。

参考调用方式  
``` TSX
function App() {
  function handleDelete(id: number) {
    console.log('删除用户：', id)
  }

  return (
    <UserCard
      id={1001}
      name="Tom"
      onDelete={handleDelete}
    >
      <p>这是用户的详细信息</p>
    </UserCard>
  )
}
```
在 App.tsx 中完成：  
- 定义 UserCardProps interface。  
- 编写 UserCard 组件。  
- 编写 App 父组件。  

这道题会综合考查可选属性、默认值、函数类型 Props、ReactNode 和父子组件通信。  

``` TSX
import type { ReactNode } from 'react'

interface UserCardProps {
  id: number
  name: string
  age?: number
  onDelete: (id: number) => void
  children: ReactNode
}

function UserCard({ id, name, age = 18, onDelete, children }: UserCardProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>年龄：{age}</p>
      <div>{children}</div>
      <button onClick={() => onDelete(id)}>删除</button>
    </div>
  )
}

function App() {
  function handleDelete(id: number) {
    console.log('删除用户：', id)
  }

  return (
    <UserCard
      id={1001}
      name="Tom"
      onDelete={handleDelete}
    >
      <p>这是用户的详细信息</p>
    </UserCard>
  )
}

export default App
```

### React + TypeScript 进阶
Props 基础已经掌握，接下来我建议学习以下内容：  
1. useState 的 TypeScript 类型定义：包括泛型、联合类型、对象 State。  
2. useRef 的 TypeScript 类型定义。  
3. useEffect 和自定义 Hook 的类型定义。  
4. React 表单事件类型（ChangeEvent、FormEvent）。  
5. React 常见类型与泛型实战。  

#### useState 与泛型
``` TSX
const [count, setCount] = useState(0)
```
此时 TypeScript 会推断：  
``` TSX
count: number
setCount: React.Dispatch<React.SetStateAction<number>>
```
此时
``` TSX
setCount(10)       // 正确
setCount('hello')  // 报错
```

**但有些场景需要手动指定泛型。**  
比如：  
``` TSX
const [user, setUser] = useState(null)
```
TypeScript 可能将 user 推断为 null，导致后续无法正常设置用户对象。  
这时就需要泛型：  

``` TSX
interface User {
  name: string
  age: number
}

const [user, setUser] = useState<User | null>(null)
```
这里的 <User | null> 就是泛型参数，表示 State 可以是 User 对象，也可以是 null。  


定义一个 users State：
- 初始值为空数组。
- 数组元素必须包含 id: number、name: string。
- 能够正常执行 setUsers([{ id: 1, name: 'Tom' }])。
请写出 interface 和 useState 代码。

``` TSX
interface User {
  id: number
  name: string
}
const [users, setUsers] = useState<User>([])
```
useState<User[]>([])：定义 React State 的数据类型，同时约束更新操作。  

#### 对象 State 和联合类型
实际开发中，State 经常不是简单数组，而是对象。  

例如用户信息可能有两种状态：  
- 尚未获取：null  
- 已获取：User 对象  

``` TSX
interface User {
  id: number
  name: string
}

// 你的代码
```

要求：  
1. 定义 user State，初始值为 null。  
2. State 允许存放 User 对象或 null。  
3. 编写一段代码，将用户设置为 { id: 1, name: 'Tom' }。  
4. 使用条件渲染显示用户名；没有用户时显示 暂无用户。  

``` TSX
function App() {
  const [user, setUser] = useState<User | null>(null)
  return (
    <div>
      <button onClick={() => setUser({ id: 1, name: 'Tom' })}>设置用户</button>
      { user ? <p>{user.name}</p> : <p>未设置用户</p> }
    </div>
  )
}
```
三个知识点都正确：
1. User | null：State 可以是 User 对象或 null。
2. setUser({...})：传入符合 User 结构的对象。
3. {user && ...}：通过条件渲染判断用户是否存在。

**TypeScript 能够理解 JSX 中的条件判断，并自动缩小类型。**  

#### 异步请求中的 useState 类型

``` TSX
interface User {
  id: number
  name: string
}

function App() {
  // 定义 users
 const [users, setUsers] = useState<User[]>([])
  // 定义 loading
  const [loading, setLoading] = useState<boolean>(true)
  // 定义 error
  const [error, setError] = useState<string>('')

  async function getUsers() {
    const response = await fetch('/api/users')
    const data = await response.json()

    // 更新 users
     setUsers(data)
  }

  return <div>...</div>
}
```

基础类型可以省略泛型  
``` TSX
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')
```
它们分别会推断为 boolean 和 string。  
但 User[] 这种初始值为空数组的情况，建议明确指定泛型：  

setUsers(data) 有一个前提 data 必须是 User[] 类型。  

不过这里要注意：response.json() 默认返回 any，TypeScript 不会自动验证服务器返回的数据是否真的符合 User 结构。后续我们会学习如何处理 API 数据类型安全问题。  

#### useState 的联合类型
实际开发中，我们有时需要限制 State 只能取几个固定值。  
例如请求状态：  
``` TSX
type Status = 'idle' | 'loading' | 'success' | 'error'
```
请完成：  
1. 定义一个 status State，初始值为 'idle'。  
2. 让它只能接受上面四种字符串。  
3. 尝试设置为 'success'。  
4. 思考：如果设置为 'pending'，TypeScript 会不会报错？  

``` TSX
type Status = 'idle' | 'loading' | 'success' | 'error'
  const [status, setStatus] = useState<Status>('idle')
      <button onClick={() => setStatus('loading')}>修改状态</button>
```


#### useRef 的 TypeScript 类型定义
``` JSX
const inputRef = useRef(null)

useEffect(() => {
  inputRef.current.focus()
}, [])
```
上述 JavaScript 代码改成 TypeScript 后，应该怎么定义？  
提示：输入框对应的 DOM 类型是 HTMLInputElement。  
先尝试写出 inputRef 的类型定义，以及获取焦点的代码。  

``` TSX
const inputRef = useRef<HTMLInputElement | null>(null)
useEffect(() => {
  // inputRef对象始终存在，不能直接用 inputRef 来判断
  if (inputRef.current) inputRef.current.focus()
}, [])
```

完整示例：  
``` TSX
import { useRef, useEffect } from 'react'

function App() {
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  return <input ref={inputRef} placeholder="请输入用户名" />
}
```

#### useRef 保存普通数据
除了 DOM，useRef 还可以保存普通数据，例如定时器 ID。  
``` TSX
const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
```
要求：  
1. 点击启动按钮，创建一个定时器，每秒打印一次 Hello。  
2. 点击停止按钮，清除定时器。  
3. 避免重复启动定时器。  

提示：你之前已经用 JavaScript 实现过这个计时器，这次只需要关注 TypeScript 类型定义和 ref 的使用。  

``` TSX
const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

function startTimer() {
  if (timerRef.current !== null) return

  timerRef.current = setInterval(() => {
    console.log('hello')
  }, 1000)
}

function stopTimer() {
  if (timerRef.current !== null) {
    clearInterval(timerRef.current)
    timerRef.current = null
  }
}
```
`timerRef.current = null` 必须加上，否则定时器虽然已经停止，但 ref 仍然保存着旧 ID，再次点击启动时会被误认为定时器仍在运行。

**ReturnType 是什么？**  
它是 TypeScript 提供的工具类型，用来获取某个函数的返回值类型。  
例如  
``` TSX
type TimerId = ReturnType<typeof setInterval>
```
相当于自动提取 setInterval() 返回值的类型。  
这样不用纠结浏览器和 Node.js 环境下定时器 ID 类型的差异。  

#### useEffect 的 TypeScript 类型
``` TSX
useEffect(() => {
  const timer = setInterval(() => {
    console.log('hello')
  }, 1000)

  return () => clearInterval(timer)
}, [])
```
这段代码在 TypeScript 中需要额外定义 Effect 的返回值类型吗？  
答案：不需要，原因不只是没有变量接收返回值，而是 React 的 useEffect 已经定义好了回调函数的类型，TypeScript 会自动推断。  
这里：  
- useEffect 的回调可以不返回内容（void）。  
- 也可以返回一个 cleanup 函数。  
- React 的类型定义已经处理了这些类型，不需要你手动声明。  

虽然 cleanup 函数不需要定义类型，但不能直接让 Effect 返回一个 Promise：  
``` TSX
// 错误
useEffect(async () => {
  await fetch('/api/users')
}, [])
```
因为 async 函数必然返回 Promise，而 useEffect 不接受 Promise 作为返回值。  

#### useEffect 异步请求的类型定义

现在给刚才的请求增加三个功能：
1. 增加 loading 状态，初始值为 true。
2. 增加 error 状态，类型为 string。
3. 请求失败时保存错误信息，请求结束后关闭 loading。
要求：
- 使用 try/catch/finally。
- HTTP 状态码不是 2xx 时也应该视为请求失败。
- 不要在请求失败时清空已有的 products。

在 TypeScript 的严格模式下，catch 捕获的变量默认是 unknown，不能直接访问它的属性。  
如果想获取具体错误信息，可以这样写：  
``` TSX
catch (error) {
  if (error instanceof Error) {
    setError(error.message)
  } else {
    setError('未知错误')
  }
}
```

``` TSX
import { useEffect, useState } from 'react'

interface Product {
  id: number
  name: string
  price: number
}

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    async function getProducts() {
      setLoading(true)
      setError('')
      try {
        const resp = await fetch('/api/products')
        if (!resp.ok || !resp.status.toString().startsWith('2')) {
          throw new Error(`HTTP error! status: ${resp.status}`)
        }
        const data: Product[] = await resp.json()
        setProducts(data)
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message)
        } else {
          setError('未知错误')
        }
      } finally {
        setLoading(false)
      }
    }
    getProducts()
  }, [])

  return (
    <div>
      {loading && <p>加载中...</p>}
      {error && <p>{error}</p>}
      { products.map((product) => (
        <p key={product.id}>{product.name}: ${product.price.toFixed(2)}</p>
      )) }
    </div>
  )
}

export default App
```

#### React 事件类型
``` TSX
function App() {
  const [name, setName] = useState('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setName(e.target.value)
  }

  return <input value={name} onChange={handleChange} />
}
```
为什么这里使用 HTMLInputElement，而不是 HTMLElement？它们有什么区别？  
注意：HTMLElement 也可以监听 change 事件，并不是只有 HTMLInputElement 才有。  
答案：这里使用 HTMLInputElement，TypeScript 就知道 e.target 有 value 属性，并能提供对应的类型检查和代码提示。  
如果使用 HTMLElement，就无法直接访问 value，因为普通 HTML 元素不一定有这个属性。  

React + TypeScript 中常见的事件类型：
|场景	|类型|
|:-|:-|
|input 输入变化	| `ChangeEvent<HTMLInputElement>`|
|textarea 输入变化	| `ChangeEvent<HTMLTextAreaElement>`|
|select 选择变化	| `ChangeEvent<HTMLSelectElement>`|
|form 表单提交	| `FormEvent<HTMLFormElement>`|
|button 点击	| `MouseEvent<HTMLButtonElement>`|

``` TSX
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

function App() {
  const [name, setName] = useState('')

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setName(e.target.value)
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    console.log('提交用户名:', name)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={handleChange} />
      <button type="submit">提交</button>
    </form>
  )
}

export default App
```
注意两个细节：  
- e.preventDefault()：阻止表单默认提交行为，避免浏览器刷新页面。  
- import type：只导入类型，不会产生运行时导入。  

思考1： 为什么输入框已经显示了用户输入的内容，还需要调用 setName()？  
- value={name}：告诉 React，输入框显示的值由 name State 决定。  
- onChange：用户输入时触发事件，读取输入框的新值。  
- setName(e.target.value)：更新 State，触发组件重新渲染。  

整个过程如图示：  
![input框渲染过程](./mdfiles/react-input-state-onchange.png)  
如果不调用 setName() ，用户无法正常输入。  

**核心理解：受控组件的数据源是 React State，而不是 DOM 自己维护的值。**  

思考2： 如果我们把 value={name} 删除，只保留 onChange，用户还能正常输入吗？此时它属于受控组件还是非受控组件？  
删除 value={name} 后，输入框的值由 DOM 自己维护，而不是由 React State 控制，这就是**非受控组件（Uncontrolled Component）**。  

对比如下  
|对比	|受控组件	|非受控组件|
|:-|:-|:-|
|数据由谁管理	|React State	|DOM|
|获取输入值	|State	|ref 或 FormData|
|输入时是否更新 State	|通常需要	|不需要|
|是否方便实时校验	|是	|相对不方便|

非受控组件例子：  
``` TSX
import { useRef } from 'react'

function App() {
  const nameRef = useRef<HTMLInputElement>(null)

  function handleSubmit() {
    console.log(nameRef.current?.value)
  }

  return (
    <>
      <input ref={nameRef} />
      <button onClick={handleSubmit}>提交</button>
    </>
  )
}
```
这里不需要 useState，提交时通过 ref 读取 DOM 中的值。  
实际开发建议：  
- 登录、注册、搜索等需要实时处理输入值的场景，通常使用受控组件。  
- 简单表单、只在提交时读取数据的场景，可以考虑非受控组件。  


#### 表单练习 
请你自己写一个简单的登录表单：  
1. 用户名和密码两个 State。  
2. 两个输入框分别绑定 onChange。  
3. 提交表单时阻止默认行为。  
4. 在控制台输出用户名和密码。  
要求：正确使用 TypeScript 事件类型。  

``` TSX

import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

function App() {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')

  function handleNameChange(e: ChangeEvent<HTMLInputElement>) {
    console.log('用户名输入框的值:', e.target.value)
    setName(e.target.value)
  }

  function handlePasswordChange(e: ChangeEvent<HTMLInputElement>) {
    console.log('密码输入框的值:', e.target.value)
    setPassword(e.target.value)
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    console.log('提交用户名:', name)
    console.log('提交密码:', password)
  }

  return (
    <form onSubmit={handleSubmit}>
      <p>用户名: <input value={name} onChange={handleNameChange} /></p>
      <p>密码: <input type="password" value={password} onChange={handlePasswordChange} /></p>
      <button type="submit">提交</button>
    </form>
  )
}

export default App
```

#### 综合练习：用户管理组件
实现一个简单的用户管理页面。

功能要求：
1. 定义 User 接口，包含 id、name、age。
2. 使用 useState 保存用户列表，初始值为空数组。
3. 使用 useState 保存输入框中的用户名。
4. 输入框使用受控组件。
5. 点击添加按钮，将新用户添加到列表。
6. 点击删除按钮，删除对应用户。
7. 使用 TypeScript 定义事件类型。

额外要求
- 新用户的 id 可以使用 Date.now()。
- 新用户年龄统一设置为 18。
- 用户名为空时不允许添加。
- 删除用户时使用 State 函数式更新。
- 列表使用 map 渲染，不能直接修改原数组。
提示
你可能会用到：
``` TSX
type User = {
  id: number
  name: string
  age: number
}

const [users, setUsers] = useState<User[]>([])
```

``` TSX

import { useState } from 'react'
import type { ChangeEvent, SubmitEvent  } from 'react'

interface User {
  id: number
  name: string
  age: number
}
function App() {
  const [users, setUsers] = useState<User[]>([])
  const [name, setName] = useState('')

  function handleNameChange(e: ChangeEvent<HTMLInputElement>) {
    console.log('用户名输入框的值:', e.target.value)
    setName(e.target.value)
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    console.log('提交用户名:', name)
    if (!name.trim()) return
    const newUser: User = {
      name: name.trim(),
      age: 18,
      id: Date.now(),
    }
    setUsers(prev => [...prev, newUser])
    setName('')
  }

  function handleDelete(userId: number) {
    console.log('删除用户的 id:', userId)
    setUsers(prev => prev.filter(user => user.id !== userId))
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <p>用户名: <input value={name} onChange={handleNameChange} /></p>
        <button type="submit">提交</button>
      </form>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} （{user.age}岁）  
            <button onClick={() => handleDelete(user.id)}>删除</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App
```

|React 事件	|TypeScript 类型|
|:-|:-|
|input 的 onChange	|ChangeEvent<HTMLInputElement>|
|textarea 的 onChange	|ChangeEvent<HTMLTextAreaElement>|
|select 的 onChange	|ChangeEvent<HTMLSelectElement>|
|form 的 onSubmit	|SubmitEvent<HTMLFormElement>|
|button 的 onClick	|MouseEvent<HTMLButtonElement>|


## React Router

### 为什么需要前端路由？
先想象一个用户管理系统，有这些页面：  
- /：首页  
- /users：用户列表  
- /users/1001：用户详情  
- /login：登录页面  
如果没有前端路由，我们可能需要通过条件判断决定显示哪个组件  
页面多了以后，这种方式就很难维护。  
React Router 就是用来管理这些页面与 URL 之间的映射关系的。  

### 前端路由和后端路由的区别
|对比	|后端路由	|前端路由|
|:-|:-|:-|
|运行位置	|Node.js 服务端	|浏览器|
|主要作用	|匹配 API 请求	|匹配页面 URL|
|典型例子	|GET /api/users	|/users|
|返回内容	|JSON 数据	|React 组件页面|

代码例子：  
``` TS
// NestJS 后端路由
@Get('/users')
findAll() {
  return this.usersService.findAll()
}

// React 前端路由
<Route path="/users" element={<UserList />} />
```
注意：前端访问 /users 并不意味着一定向后端请求 /users，它首先是浏览器中的页面地址。  

### 安装 React Router
在项目终端执行： `npm install react-router`
创建三个组件：  
``` TSX

// Home.tsx
export default function Home() {
  return <h1>首页</h1>
}

// Users.tsx
export default function Users() {
  return <h1>用户列表</h1>
}

// Login.tsx
export default function Login() {
  return <h1>登录页面</h1>
}
```
修改 App.tsx：  
``` TSX
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './Home'
import Users from './Users'
import Login from './Login'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
```

这里有三个重要组件：  
|组件	|作用|
|:-|:-|
|BrowserRouter	|提供浏览器路由环境|
|Routes	|管理一组路由|
|Route	|定义 URL 与组件的映射关系|

原理： 当浏览器 URL 发生变化时，React Router 匹配对应的 Route，渲染它的 element，而不是重新加载整个 HTML 页面。  

#### 练习
假设你正在开发一个后台管理系统，需要增加以下路由：
|URL	|页面组件|
|:-|:-|
|/	|Home|
|/users	|Users|
|/products	|Products|
|/orders	|Orders|

请你完成：
1. 创建 Products 和 Orders 两个组件。
2. 在 App.tsx 中配置四个路由。
3. 不需要实现导航菜单，先把路由配置好。

``` TSX
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Home'
import Users from './Users'
import Orders from './Orders'
import Products from './Products'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
```

### Link 和 NavLink
现在你可以通过浏览器地址栏访问不同页面，但实际项目需要导航菜单。  
React Router 提供两个常用组件：  
- Link：实现页面跳转。  
- NavLink：实现页面跳转，并能识别当前激活的路由，适合导航菜单。  

#### 为什么不用`<a>`标签
普通HTML：  
``` HTML
<a href="/users">用户管理</a>
```
点击后浏览器通常会向服务器发起新的页面请求，重新加载页面。  

React Router 的 Link：  
``` TSX
<Link to="/users">用户管理</Link>
```
它通过浏览器 History API 更新 URL，并由 React Router 切换组件，通常不会重新加载整个页面。  

#### Link 的使用
``` TSX
import { Link } from 'react-router'

function Home() {
  return (
    <div>
      <h1>首页</h1>
      <Link to="/users">进入用户管理</Link>
    </div>
  )
}
```
to 指定目标路由。  

#### NavLink 的使用
NavLink 比 Link 多一个功能：自动判断当前链接是否处于激活状态。  
``` TSX
import { NavLink } from 'react-router'

function Navigation() {
  return (
    <nav>
      <NavLink to="/">首页</NavLink>
      <NavLink to="/users">用户管理</NavLink>
      <NavLink to="/products">商品管理</NavLink>
      <NavLink to="/orders">订单管理</NavLink>
    </nav>
  )
}
```

可以通过 className 回调设置激活样式：  
``` TSX
<NavLink
  to="/users"
  className={({ isActive }) => isActive ? 'active' : ''}
>
  用户管理
</NavLink>
```
其中：  
- isActive：当前 URL 是否匹配这个导航链接。  
- active：你自己定义的 CSS 类名。  


#### Link 和 NavLink 的区别
|对比	|Link	|NavLink|
|:-|:-|:-|
|页面跳转	|支持	|支持|
|自动判断激活状态	|不支持	|支持|
|适合场景	|普通跳转	|导航菜单|

实际项目中，侧边栏菜单通常使用 NavLink，普通详情跳转通常使用 Link。  


#### 练习
在你之前的用户管理系统中增加导航菜单。

要求：
1. 创建 Navigation.tsx。
2. 使用 NavLink 创建首页、用户管理、商品管理、订单管理四个菜单。
3. 当前页面对应的菜单显示蓝色文字。
4. 将导航组件放在 App.tsx 的 Routes 前面。
参考结构：

