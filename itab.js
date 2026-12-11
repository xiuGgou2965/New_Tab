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

// ===== 搜索框：回车跳转 =====
const inputEl = document.querySelector('#name');   // 输入框，值用 .value 读
const formEl = document.querySelector('.sercon');  // form 元素，监听 submit


formEl.addEventListener('submit', e => {
  e.preventDefault();  // 拦掉表单默认的刷新页面行为

  const q = inputEl.value.trim();
  if (!q) return;

  // encodeURIComponent 把中文/空格转成 URL 安全形式
  window.location.href = `https://www.bing.com/search?q=${encodeURIComponent(q)}`;
});