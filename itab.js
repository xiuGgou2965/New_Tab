// 编写: xiuGgou2965 上次维护:2026-12-12

const timeEl = document.querySelector('.time');
const dateEl = document.querySelector('.date');
const ampmEl = document.querySelector('.ampm');   // 时间左边那个小盒子



const WEEK = ['日', '一', '二', '三', '四', '五', '六'];
const pad = n => (n < 10 ? '0' + n : '' + n);


function tick() {

  const d = new Date();

  // 24 小时转 12 小时
  const h24 = d.getHours();
  const h12 = h24 % 12 || 12;
  const ampm = h24 < 12 ? '上午' : '下午';

  ampmEl.textContent = ampm;   // 把上午/下午放进小盒子

  timeEl.textContent =
    `${pad(h12)}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;

  dateEl.textContent =
    `${d.getMonth() + 1}月${d.getDate()}日 星期${WEEK[d.getDay()]}`;
}

tick();
setInterval(tick, 1000);



// 壁纸
const BG_API = 'https://uapis.cn/api/v1/image/bing-daily?resolution=4K';
const bgImg = new Image();
bgImg.onload = () => {
  document.body.style.backgroundImage = `url("${BG_API}")`;
};

bgImg.onerror = () => console.warn('[iTab] 壁纸加载失败，改用本地背景');

bgImg.src = BG_API;




// 回车跳转
const inputEl = document.querySelector('#name');
const formEl = document.querySelector('.sercon');

// 搜索引擎：点左边的图标循环切换
const ENGINES = [
  { name: '必应', icon: './img/bing.png', url: 'https://www.bing.com/search?q=' },
  { name: '百度', icon: './img/baidu.png', url: 'https://www.baidu.com/s?wd=' },
  { name: '谷歌', icon: './img/google.png', url: 'https://www.google.com/search?q=' }
];
const engineEl = document.querySelector('#engine');
let engineIndex = (Number(localStorage.getItem('engine')) || 0) % ENGINES.length;

function showEngine() {
  const e = ENGINES[engineIndex];
  engineEl.src = e.icon;
  engineEl.title = '当前：' + e.name + '，点击切换';
}

engineEl.addEventListener('click', () => {
  engineIndex = (engineIndex + 1) % ENGINES.length;
  localStorage.setItem('engine', engineIndex);
  showEngine();
});

showEngine();

formEl.addEventListener('submit', e => {
  e.preventDefault();  // 拦掉表单默认的刷新页面行为

  const q = inputEl.value.trim();
  if (!q) return;

  // encodeURIComponent 把中文/空格转成 URL 安全形式
  window.location.href = ENGINES[engineIndex].url + encodeURIComponent(q);
});