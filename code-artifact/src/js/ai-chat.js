// ================= AI CHAT SERVICE =================
function askPresetQuestion(text) {
  document.getElementById('user-input').value = text;
  sendMessage();
}

function makeSystemPromptWithLiveState() {
  return `You are "小智" (Xiao Zhi), the AI Assistant for ZHI XIN LAB (智芯实验室) Academic, Projects & Achievements Center.
  Here is the absolute LIVE state of the laboratory achievements and core active projects:
  - Total achievements: 1,356
  - 310 Lab devices:
    * 3D Printer (310-printer): ${deviceTwinState['310-printer'].status}
    * Robot (310-robot): ${deviceTwinState['310-robot'].status}
    * Camera (310-camera): ${deviceTwinState['310-camera'].status}
  - 913 Meeting room:
    * Screen (913-screen): ${deviceTwinState['913-screen'].status}
    * Terminal (913-terminal): ${deviceTwinState['913-terminal'].status}
  - Projects Database (当前核心科研项目数据):
    1. "面向多模态协同管理的智能实验室系统研发" (负责人: 秦振凯 教授, 国家级课题, 经费: 240.0万, 进度: 75%)
    2. "基于边缘计算的工业级3D打印协同制造系统" (负责人: 李浩 副教授, 横向课题, 经费: 85.0万, 进度: 60%)
    3. "多协作机器人安全感知与避障决策控制平台" (负责人: 王欣宇 博士, 省部级项目, 经费: 50.0万, 进度: 40%)
    4. "高灵敏多源环境监测安全物联网平台" (负责人: 赵明超 工程师, 自研课题, 经费: 15.0万, 已结题)
    5. "学术大数据跨域挖掘与知识图谱生成平台" (负责人: 陈建华 教授, 省部级项目, 经费: 45.0万, 已结题)
  Ensure your answer is 100% accurate to this live status. Respond in Chinese, professional, and ultra-concise (within 2-3 sentences).`;
}

let chatMemory = [];

async function sendMessage() {
  const input = document.getElementById('user-input');
  const text = input.value.trim();
  if (!text) return;

  appendMessage('user', text);
  input.value = '';

  const loadingId = appendMessage('bot', `<div class="flex gap-1 items-center py-1"><span class="animate-bounce">●</span><span class="animate-bounce" style="animation-delay: 0.15s">●</span><span class="animate-bounce" style="animation-delay: 0.3s">●</span></div>`);
  chatMemory.push({ role: "user", parts: [{ text: text }] });

  let reply = '';
  if (apiKey && apiKey.trim() !== "") {
    try {
      reply = await callGeminiWithLiveContext();
    } catch (err) {
      reply = getLocalTwinResponse(text);
    }
  } else {
    await new Promise(res => setTimeout(res, 600));
    reply = getLocalTwinResponse(text);
  }

  removeMessage(loadingId);
  appendMessage('bot', reply);
  chatMemory.push({ role: "model", parts: [{ text: reply }] });
}

async function callGeminiWithLiveContext() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
  const payload = {
    contents: chatMemory,
    systemInstruction: { parts: [{ text: makeSystemPromptWithLiveState() }] }
  };

  let backoff = 1000;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || "未获取到合法返回。";
      }
    } catch (e) {
      // pass to next backoff
    }
    await new Promise(r => setTimeout(r, backoff));
    backoff *= 2;
  }
  throw new Error("API call failed after retries.");
}

function getLocalTwinResponse(query) {
  const lower = query.toLowerCase();
  
  // Project achievements-specific queries
  if (lower.includes('项目') || lower.includes('协同管理') || lower.includes('多模态')) {
    if (lower.includes('经费') || lower.includes('负责人') || lower.includes('秦振凯')) {
      const proj = projectsDatabase[0];
      return `“${proj.name}”项目由**${proj.leader}**负责，属于国家级课题。该项目的总立项研发经费为**${proj.budget}**，当前总体开发进度为**${proj.progress}%**。`;
    }
    if (lower.includes('李浩') || lower.includes('3d') || lower.includes('协同制造')) {
      const proj = projectsDatabase[1];
      return `“${proj.name}”由负责人**${proj.leader}**主导研发，属于横向合作课题。该项目立项经费为**${proj.budget}**，当前进度处于**${proj.progress}%**。`;
    }
    return `实验室目前正在开展多项关键科研攻坚。包括秦振凯教授主持的“多模态协同管理”国家级项目（240.0万），李浩副教授主导的“边缘协同3D打印”横向项目（85.0万），以及王欣宇博士负责的“机器人自主避障”省部级项目（50.0万）。`;
  }

  if (lower.includes('3d') || lower.includes('打印')) {
    const printer = deviceTwinState['310-printer'];
    if (printer.status === '使用中') {
      return `目前3D打印机正处于**使用中**状态（位于310实验室），正在执行高分子材料工件的制造。该硬度实测技术属于李浩副教授负责的协同制造横向课题（85万预算，当前进度60%）。`;
    } else {
      return `当前3D打印机处于**${printer.status}**状态，暂无打印任务，您可以立即申请使用。`;
    }
  }
  if (lower.includes('913')) {
    const screen = deviceTwinState['913-screen'];
    if (screen.status === '空闲') {
      return `913会议室目前处于**空闲**状态，内部的智能大屏和高保真拾音终端都已就绪，您可以随时通过中枢进行会议申请。`;
    } else {
      return `913会议室当前处于**使用中**或非空闲状态，建议您考虑预约当前空闲的会议室或稍后再试。`;
    }
  }
  if (lower.includes('成果') || lower.includes('最新')) {
    return `本周智芯实验室成果瞩目：学术论文累计发表达**468**篇（最新《多模态环境协同管理》已录入 IEEE TII），拥有 362 项国家专利和软著登记。`;
  }
  return `您好！我是小智，我已经与智芯孪生系统无缝连接。您可以问我关于“3D打印机状态”、“913会议室是否空闲”或“最新的学术论文进展”。`;
}

let messageIdx = 0;
function appendMessage(sender, content) {
  const hist = document.getElementById('chat-history');
  if (!hist) return;
  const id = 'chat-msg-' + (++messageIdx);

  const wrapper = document.createElement('div');
  wrapper.id = id;
  wrapper.className = `flex gap-2 items-start ${sender === 'user' ? 'justify-end' : ''}`;

  let iconHtml = '';
  if (sender === 'bot') {
    iconHtml = `
      <div class="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-[10px] text-cyan-300 flex-shrink-0">
        <i class="fa-solid fa-robot"></i>
      </div>
    `;
  } else {
    iconHtml = `
      <div class="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-[10px] text-blue-300 flex-shrink-0 order-2">
        <i class="fa-solid fa-user font-cyber"></i>
      </div>
    `;
  }

  const bubble = `
    <div class="p-2.5 rounded-lg text-[11px] leading-relaxed max-w-[85%] ${sender === 'bot' ? 'bg-cyan-950/45 border border-cyan-500/10 text-slate-200' : 'bg-cyan-500/20 border border-cyan-400/30 text-cyan-100'}">
      ${content}
    </div>
  `;

  wrapper.innerHTML = sender === 'bot' ? iconHtml + bubble : bubble + iconHtml;
  hist.appendChild(wrapper);
  hist.scrollTop = hist.scrollHeight;
  return id;
}

function focusAIChat() {
  // Ensure we are on a tab that shows the footer (overview is best)
  const overviewContainer = document.getElementById('overview-container');
  if (overviewContainer && overviewContainer.classList.contains('hidden')) {
    switchTab('overview');
  }
  // Wait a tick for DOM to settle, then scroll
  setTimeout(() => {
    const aiPanel = document.getElementById('ai-panel');
    if (aiPanel) {
      aiPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      aiPanel.style.boxShadow = '0 0 30px rgba(0,240,255,0.5), inset 0 0 20px rgba(0,240,255,0.1)';
      setTimeout(() => { aiPanel.style.boxShadow = ''; }, 2500);
    }
    const input = document.getElementById('user-input');
    if (input) setTimeout(() => input.focus(), 500);
  }, 150);
}

function removeMessage(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}
