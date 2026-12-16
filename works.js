async function loadWorks() {

    // 1. 请求 JSON 文件
    const response = await fetch("data/works.json");

    // 2. 将 JSON 转换为 JavaScript 数组
    const works = await response.json();

    // 3. 获取 HTML 中的作品列表容器
    const worksList = document.getElementById("works-list");

    // 4. 遍历每一首作品
    for (const work of works) {

        // 5. 创建 article 元素
        const article = document.createElement("article");

        // 6. 设置 CSS 类名
        article.className = "work-item";

        // 7. 创建作品标题 相当于在内存中创建了一个html的yuansu
        const title = document.createElement("h2");

        title.textContent = work.title + " — " + work.title_en;

        // 8. 创建作品编制
        const instrumentation = document.createElement("p");

        instrumentation.textContent = work.instrumentation;

        // 9. 创建作品日期
        const date = document.createElement("p");

        date.textContent = work.date;

        // 创建乐谱按钮容器
        const workLinks = document.createElement("div");

        // 设置 CSS 类名
        workLinks.className = "work-links";

        // 创建乐谱预览链接
        const scorePreview = document.createElement("a");

        // 从 JSON 中获取乐谱路径
        scorePreview.href = work.score;

        // 设置按钮显示的文字
        scorePreview.textContent = "View Score";

        // 在新的浏览器标签页打开
        scorePreview.target = "_blank";

        // 防止新页面访问原页面的 window.opener//最好是写
        scorePreview.rel = "noopener noreferrer";



        // 创建 audio 音频元素
        const audio = document.createElement("audio");

        // 显示播放器控制按钮
        audio.controls = true;

        // 从 JSON 中获取音频文件路径
        audio.src = work.audio;

        // 不提前加载音频文件
        audio.preload = "none";

        // 10. 将元素添加到 article
        article.appendChild(title);
        article.appendChild(instrumentation);
        article.appendChild(date);
        article.appendChild(audio);
        // 将预览按钮添加到按钮容器
        article.appendChild(workLinks)

        workLinks.appendChild(scorePreview);
        // 11. 将 article 添加到作品列表
        worksList.appendChild(article);
    }
}

// 调用函数
loadWorks();