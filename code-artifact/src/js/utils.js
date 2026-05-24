// ================= DYNAMIC TIME =================
function initTime() {
  const liveTime = document.getElementById('live-time');
  const liveDate = document.getElementById('live-date');
  const weeks = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

  function update() {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    const secs = String(now.getSeconds()).padStart(2, '0');
    liveTime.textContent = `${hrs}:${mins}:${secs}`;

    const yr = now.getFullYear();
    const mo = String(now.getMonth() + 1).padStart(2, '0');
    const dy = String(now.getDate()).padStart(2, '0');
    const wk = weeks[now.getDay()];
    liveDate.textContent = `${yr}-${mo}-${dy} ${wk}`;
  }
  setInterval(update, 1000);
  update();
}

function simulateNetworkFluctuation() {
  setInterval(() => {
    const pingText = document.getElementById('ping-text');
    if (pingText) {
      const ms = Math.floor(Math.random() * 5) + 10;
      pingText.textContent = `${ms}ms (网络良好)`;
    }
  }, 4000);
}

function alertModal(msg) {
  const modal = document.getElementById('alert-modal');
  const msgElem = document.getElementById('alert-message');
  msgElem.textContent = msg;
  modal.classList.remove('opacity-0', 'pointer-events-none');
}

function closeModal() {
  const modal = document.getElementById('alert-modal');
  modal.classList.add('opacity-0', 'pointer-events-none');
}
