document.addEventListener('DOMContentLoaded', function() {
    // DOM元素
    const uploadArea = document.getElementById('uploadArea');
    const imageUpload = document.getElementById('imageUpload');
    const memeImage = document.getElementById('memeImage');
    const memeDisplay = document.getElementById('memeDisplay');
    const emotionInput = document.getElementById('emotionInput');
    const generateBtn = document.getElementById('generateBtn');
    const suggestionsList = document.getElementById('suggestionsList');
    const topText = document.getElementById('topText');
    const bottomText = document.getElementById('bottomText');
    const selectedText = document.getElementById('selectedText');
    const downloadBtn = document.getElementById('downloadBtn');
    const templateImages = document.querySelectorAll('.template-image');

    // 存储当前选中的图片和文案
    let currentImage = null;
    let currentText = '';

    // 模板图片数据
    const templateData = {
        dog: {
            name: "狗头",
            url: "dog.webp"
        },
        panda: {
            name: "熊猫头",
            url: "cat.jpg"
        },
        cat: {
            name: "猫头",
            url: "cat2.jpg"
        }
    };

    // 事件监听器
    uploadArea.addEventListener('click', () => imageUpload.click());
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('drop', handleDrop);
    imageUpload.addEventListener('change', handleImageUpload);
    generateBtn.addEventListener('click', generateMemeText);
    downloadBtn.addEventListener('click', downloadMeme);

    // 模板图片点击事件
    templateImages.forEach(img => {
        img.addEventListener('click', function() {
            const templateName = this.dataset.name;
            loadTemplate(templateName);
        });
    });

    // 拖拽事件处理
    function handleDragOver(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadArea.style.borderColor = '#667eea';
        uploadArea.style.backgroundColor = '#f0f4ff';
    }

    function handleDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadArea.style.borderColor = '#ccc';
        uploadArea.style.backgroundColor = '';
        
        const files = e.dataTransfer.files;
        if (files.length) {
            handleImage(files[0]);
        }
    }

    // 图片上传处理
    function handleImageUpload(e) {
        if (e.target.files.length) {
            handleImage(e.target.files[0]);
        }
    }

    // 处理图片
    function handleImage(file) {
        if (!file.type.match('image.*')) {
            alert('请选择图片文件！');
            return;
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            displayImage(e.target.result);
        };
        reader.readAsDataURL(file);
    }

    // 显示图片
    function displayImage(src) {
        memeImage.src = src;
        memeImage.style.display = 'block';
        memeDisplay.style.backgroundColor = 'transparent';
        currentImage = src;
    }

    // 加载模板
    function loadTemplate(templateName) {
        const template = templateData[templateName];
        if (template) {
            displayImage(template.url);
        }
    }

    // 生成表情包文案
    function generateMemeText() {
        const emotion = emotionInput.value.trim();
        if (!emotion) {
            alert('请输入情绪关键词！');
            return;
        }

        if (!currentImage) {
            alert('请先上传图片或选择模板！');
            return;
        }

        // 根据情绪关键词生成文案
        const texts = generateTexts(emotion);
        
        // 显示建议文案
        displaySuggestions(texts);
    }

    // 根据情绪关键词生成文案
    function generateTexts(emotion) {
        // 更多可爱的文案生成逻辑
        const memeTexts = {
            // 无语相关
            '无语': [
                '我竟无言以对，只能默默喝水',
                '这操作让我怀疑人生',
                '不是我不想说，是我说不出来',
                '此时无声胜有声',
                '我选择狗带',
                '还能不能好好玩耍了？',
                '我...你随意',
                '这届网友不行啊',
                '我读书少，你别骗我',
                '请告诉我，刚才发生了什么？',
                '大脑已死机，正在重启中...',
                '我需要冷静一下'
            ],
            // 狂喜相关
            '狂喜': [
                '高兴得快要飞起',
                '开心到模糊',
                '这快乐来的太突然',
                '今天也是充满希望的一天',
                '感动哭了，是真的哭了',
                '笑得像个200斤的孩子',
                '开心到劈叉',
                '高兴到转圈圈',
                '乐得冒泡了',
                '心情美美哒~',
                '开心到飞起★',
                '快乐到冒星星~',
                '笑出强大★★★',
                '高兴到发光啦~'
            ],
            // 摸鱼相关
            '摸鱼': [
                '工作五分钟，摸鱼两小时',
                '我不是在摸鱼，我是在养精蓄锐',
                '假装很忙，实际在思考人生',
                '上班不摸鱼，和咸鱼有什么区别',
                '摸鱼使我快乐，工作使我贫穷',
                '今日摸鱼，明日加班',
                '摸鱼是第一生产力',
                '工作诚可贵，摸鱼价更高',
                '一边摸鱼一边思考宇宙的奥秘',
                '摸鱼使我快乐★',
                '偷偷摸鱼中...',
                '表面上在工作，实际上在...'
            ],
            // 生气相关
            '生气': [
                '气得我想砸键盘',
                '怒火中烧ing',
                '别惹我，我脾气爆',
                '生气气(╯°□°)╯︵ ┻━┻',
                '怒气值已爆表',
                '我要炸了！',
                '气到变形★',
                '愤怒的小鸟都没我气',
                '怒火★'
            ],
            // 困倦相关
            '困': [
                '困得睁不开眼',
                '我想睡觉💤',
                '眼皮在打架',
                '困成一滩泥',
                '急需咖啡续命',
                '我的床在召唤我',
                '困困困zzz',
                '瞌睡虫附体~',
                '眼睛快闭上了~'
            ],
            // 默认文案
            'default': [
                '我不是胖，是毛茸茸的可爱',
                '今天的我，依然魅力无敌',
                '生活就像一盒巧克力，但我更喜欢吃糖',
                '别慌，问题不大',
                '一切皆有可能，除了不可能',
                '做人最重要的是开心',
                '稳住，我们能赢',
                '我太难了，真的太难了',
                '道理我都懂，但还是过不好这一生',
                '人生如戏，全靠演技',
                '躺平使我快乐',
                '我emo了',
                '内卷使我贫穷',
                '摆烂到底，快乐第一',
                '今天也是元气满满的一天呢',
                '生活嘛，就是要有点乐趣',
                '冲鸭★',
                '奥利给★',
                '加油鸭~',
                '冲冲冲✦',
                '元气满满♡',
                '今天也要加油鸭~'
            ]
        };

        // 根据关键词查找匹配文案
        let texts = [];
        for (const key in memeTexts) {
            if (emotion.includes(key)) {
                texts = texts.concat(memeTexts[key]);
            }
        }

        // 如果没有匹配的文案，使用默认文案
        if (texts.length === 0) {
            texts = memeTexts['default'];
        }

        // 添加一些随机的谐音梗和网络用语
        const additionalTexts = [
            `这${emotion}的感觉，就像喝了假酒`,
            `${emotion}到飞起，感觉自己萌萌哒`,
            `别问我为什么${emotion}，问就是懂的都懂`,
            `一入${emotion}深似海，从此节操是路人`,
            `报告老板，这里有个${emotion}的`,
            `听说${emotion}和熬夜更配哦`,
            `我${emotion}，我快乐，我${emotion}我快乐`,
            `人生如戏，全靠${emotion}`,
            `${emotion}使我快乐，快乐使我进步`,
            `不${emotion}不散，散了不${emotion}`,
            `${emotion}是第一生产力`,
            `听说${emotion}的人都很可爱`,
            `今天的${emotion}是送给自己的`,
            `${emotion}一下，烦恼拜拜`,
            `把${emotion}装进口袋`,
            `${emotion}小精灵上线啦~`
        ];

        // 合并文案并随机排序
        return shuffleArray(texts.concat(additionalTexts)).slice(0, 15);
    }

    // 数组随机排序
    function shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    // 显示建议文案
    function displaySuggestions(texts) {
        suggestionsList.innerHTML = '';
        texts.forEach(text => {
            const li = document.createElement('li');
            li.textContent = text;
            li.addEventListener('click', function() {
                selectText(text);
            });
            suggestionsList.appendChild(li);
        });
    }

    // 选择文案
    function selectText(text) {
        currentText = text;
        selectedText.textContent = text;
        
        // 简单判断将文案分为顶部和底部显示
        if (text.length > 12) {
            topText.textContent = text.substring(0, Math.ceil(text.length/2));
            bottomText.textContent = text.substring(Math.ceil(text.length/2));
        } else {
            topText.textContent = '';
            bottomText.textContent = text;
        }
    }

    // 下载表情包
    function downloadMeme() {
        if (!currentImage || !currentText) {
            alert('请先上传图片并选择文案！');
            return;
        }

        // 创建canvas来绘制图片和文字
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // 创建图片对象
        const img = new Image();
        // 为模板图片添加时间戳以避免缓存问题
        let imageUrl = currentImage;
        if (!imageUrl.startsWith('data:image')) {
            // 对于模板图片，使用完整的URL路径
            if (imageUrl === 'dog.webp' || imageUrl === 'cat.jpg' || imageUrl === 'cat2.jpg') {
                imageUrl = imageUrl + '?t=' + new Date().getTime();
            }
        }
        
        img.onload = function() {
            // 设置canvas尺寸
            canvas.width = img.width;
            canvas.height = img.height;
            
            // 绘制图片
            ctx.drawImage(img, 0, 0);
            
            // 设置文字样式（使用更圆润的字体）
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            
            // 绘制顶部文字
            if (topText.textContent) {
                drawText(ctx, topText.textContent, canvas.width/2, 20, canvas.width);
            }
            
            // 绘制底部文字
            ctx.textBaseline = 'bottom';
            if (bottomText.textContent) {
                drawText(ctx, bottomText.textContent, canvas.width/2, canvas.height - 20, canvas.width);
            }
            
            // 添加一些可爱的小装饰
            drawCuteDecorations(ctx, canvas.width, canvas.height);
            
            // 创建下载链接
            const link = document.createElement('a');
            // 使用选中的文案和当前时间命名文件
            const fileName = `${selectedText.textContent}_${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.png`;
            link.download = fileName;
            link.href = canvas.toDataURL('image/png');
            
            // 触发下载
            if (window.navigator.msSaveBlob) {
                // 兼容IE
                window.navigator.msSaveBlob(canvas.msToBlob(), link.download);
            } else {
                // 使用setTimeout确保图片完全加载后再触发下载
                setTimeout(() => {
                    link.click();
                }, 100);
            }
        };
        
        // 错误处理
        img.onerror = function() {
            console.error('图片加载失败:', imageUrl);
            alert('图片加载失败，请重试！可能的原因：\n1. 图片文件不存在\n2. 网络问题\n3. 浏览器安全限制');
        };
        
        img.src = imageUrl;
    }
    
    // 绘制文字（使用更圆润的字体，去除阴影效果）
    function drawText(ctx, text, x, y, maxWidth) {
        // 增大字体大小，使下载图片上的文字更清晰可见
        const fontSize = Math.min(maxWidth * 0.12, 80); // 增大字体大小参数
        
        // 使用更圆润的字体
        ctx.font = `bold ${fontSize}px "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", Arial, sans-serif`;
        
        // 设置文字填充颜色为白色，提高可读性
        ctx.fillStyle = 'white';
        
        // 绘制文字（去除阴影和渐变效果）
        ctx.fillText(text, x, y);
        
        // 添加简单的黑色描边以增强可读性
        ctx.lineWidth = fontSize * 0.05; // 根据字体大小调整描边宽度
        ctx.strokeStyle = 'black';
        ctx.strokeText(text, x, y);
    }
    
    // 绘制可爱装饰
    function drawCuteDecorations(ctx, width, height) {
        ctx.font = `${Math.min(width * 0.04, 30)}px Arial`;
        ctx.fillStyle = 'rgba(255, 182, 193, 0.7)'; // 粉色
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        
        // 在角落添加一些小装饰
        ctx.fillText('★', width * 0.1, height * 0.1);
        ctx.fillText('♥', width * 0.85, height * 0.15);
        ctx.fillText('✦', width * 0.15, height * 0.85);
        ctx.fillText('✧', width * 0.8, height * 0.8);
        
        ctx.fillStyle = 'rgba(135, 206, 250, 0.7)'; // 天蓝色
        ctx.fillText('☆', width * 0.2, height * 0.2);
        ctx.fillText('♡', width * 0.75, height * 0.25);
    }
});