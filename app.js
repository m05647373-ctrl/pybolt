/**
 * PyBolt — 交互式 Python 学习平台 · 核心逻辑
 */

// ============================================================
// State
// ============================================================
let pyodide = null;
let editor = null;
let currentLessonId = 1;
let currentTaskIdx = 0;
let progress = {}; // { lessonId: { tasksDone: [true, false, ...] } }
let isRunning = false;

const STORAGE_KEY = 'pybolt_progress';

// ============================================================
// Init
// ============================================================
// Use window.onload to ensure all CDN scripts (Monaco, Pyodide) are loaded
window.addEventListener('load', async () => {
  loadProgress();
  buildSidebar();

  // Wait for Monaco to be ready
  if (typeof monaco === 'undefined') {
    console.warn('Monaco not loaded, retrying...');
    await new Promise(r => setTimeout(r, 2000));
  }
  initEditor();

  // Load last lesson or first
  const lastLesson = parseInt(localStorage.getItem('pybolt_lastLesson')) || 1;
  loadLesson(lastLesson);

  // Load Pyodide in background (don't block UI)
  initPyodide();
});

// ============================================================
// Pyodide
// ============================================================
async function initPyodide() {
  const statusEl = document.getElementById('pyodideStatus');
  try {
    pyodide = await loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/'
    });
    statusEl.innerHTML = '<span class="status-dot ready"></span> Python 引擎就绪';
    document.getElementById('runBtn').disabled = false;
  } catch (e) {
    statusEl.innerHTML = '<span class="status-dot error"></span> Python 引擎加载失败';
    console.error('Pyodide load error:', e);
  }
}

// ============================================================
// Monaco Editor
// ============================================================
function initEditor() {
  monaco.editor.defineTheme('pybolt', {
    base: 'vs',
    inherit: true,
    rules: [],
    colors: {
      'editor.background': '#f8fafc',
      'editor.lineHighlightBackground': '#f1f5f9'
    }
  });
  editor = monaco.editor.create(document.getElementById('editorContainer'), {
    value: '',
    language: 'python',
    theme: 'pybolt',
    fontSize: 14,
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    minimap: { enabled: false },
    lineNumbers: 'on',
    scrollBeyondLastLine: false,
    automaticLayout: true,
    tabSize: 4,
    wordWrap: 'on',
    padding: { top: 12 }
  });

  // Ctrl/Cmd+Enter to run
  editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
    runCode();
  });
}

// ============================================================
// Sidebar
// ============================================================
function buildSidebar() {
  const ul = document.getElementById('lessonList');
  ul.innerHTML = '';
  LESSONS.forEach(lesson => {
    const li = document.createElement('li');
    li.dataset.id = lesson.id;
    const isCompleted = isLessonCompleted(lesson.id);
    if (isCompleted) li.classList.add('completed');
    if (lesson.id === currentLessonId) li.classList.add('active');

    const icon = isCompleted ? '✓' : (lesson.id === currentLessonId ? '▸' : '○');
    li.innerHTML = `<span class="lesson-icon">${icon}</span><span class="lesson-label">${lesson.title}</span>`;
    li.onclick = () => loadLesson(lesson.id);
    ul.appendChild(li);
  });
}

function isLessonCompleted(lessonId) {
  const p = progress[lessonId];
  if (!p) return false;
  const lesson = LESSONS.find(l => l.id === lessonId);
  return lesson && p.tasksDone && p.tasksDone.filter(Boolean).length === lesson.tasks.length;
}

// ============================================================
// Load Lesson & Task
// ============================================================
function loadLesson(lessonId) {
  const lesson = LESSONS.find(l => l.id === lessonId);
  if (!lesson) return;
  currentLessonId = lessonId;
  localStorage.setItem('pybolt_lastLesson', lessonId);

  // Ensure progress entry
  if (!progress[lessonId]) {
    progress[lessonId] = { tasksDone: new Array(lesson.tasks.length).fill(false) };
  }

  // Theory
  document.getElementById('theoryContent').innerHTML = lesson.theory;

  // Find first incomplete task, or 0
  const firstIncomplete = progress[lessonId].tasksDone.findIndex(d => !d);
  currentTaskIdx = firstIncomplete >= 0 ? firstIncomplete : 0;

  loadTask();
  buildSidebar();
}

function loadTask() {
  const lesson = LESSONS.find(l => l.id === currentLessonId);
  if (!lesson) return;
  const task = lesson.tasks[currentTaskIdx];
  if (!task) return;

  // Task header
  document.getElementById('taskTitle').textContent =
    `练习 ${currentTaskIdx + 1} / ${lesson.tasks.length}`;

  // Task indicator dots
  const indicator = document.getElementById('taskIndicator');
  indicator.innerHTML = '';
  lesson.tasks.forEach((t, i) => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    if (i === currentTaskIdx) dot.classList.add('active');
    if (progress[currentLessonId]?.tasksDone[i]) dot.classList.add('completed');
    dot.onclick = () => { currentTaskIdx = i; loadTask(); };
    indicator.appendChild(dot);
  });

  // Description
  document.getElementById('taskDescription').innerHTML = task.description;

  // Editor
  if (editor) {
    editor.setValue(task.initialCode);
    editor.focus();
  }

  // Reset UI
  document.getElementById('outputContent').textContent = '';
  document.getElementById('feedback').className = 'hidden';
  document.getElementById('nextTaskBtn').style.display = 'none';
  document.getElementById('nextLessonBtn').style.display = 'none';

  // Answer section
  const answerBox = document.getElementById('answerBox');
  const answerCode = document.getElementById('answerCode');
  const showAnswerBtn = document.getElementById('showAnswerBtn');
  if (answerBox && answerCode && showAnswerBtn) {
    answerBox.style.display = 'none';
    answerCode.textContent = '';
    showAnswerBtn.textContent = '💡 查看参考答案';
    showAnswerBtn.style.display = task.answer ? 'inline-flex' : 'none';
    showAnswerBtn.dataset.visible = 'false';
  }
}

// ============================================================
// Run & Validate
// ============================================================
async function runCode() {
  if (!pyodide || isRunning) return;
  isRunning = true;

  const runBtn = document.getElementById('runBtn');
  runBtn.innerHTML = '<span class="btn-icon">⏳</span> 运行中…';
  runBtn.disabled = true;

  const code = editor.getValue();
  const outputEl = document.getElementById('outputContent');
  const feedbackEl = document.getElementById('feedback');
  outputEl.textContent = '';
  feedbackEl.className = 'hidden';

  try {
    // Capture stdout
    pyodide.runPython(`
import sys, io
_pybolt_out = io.StringIO()
sys.stdout = _pybolt_out
sys.stderr = _pybolt_out
`);

    // Run user code with timeout protection
    try {
      pyodide.runPython(code);
    } catch (pyErr) {
      // Python error — show it
      const errMsg = pyErr.message || String(pyErr);
      // Extract just the Python traceback
      const match = errMsg.match(/PythonError:?\s*([\s\S]*)/);
      const cleanErr = match ? match[1].trim() : errMsg;
      outputEl.textContent = cleanErr;
      feedbackEl.className = 'error';
      feedbackEl.innerHTML = '❌ 代码运行出错，请检查后重试';
      resetRunBtn();
      return;
    }

    const output = pyodide.runPython('_pybolt_out.getvalue()');
    pyodide.runPython('sys.stdout = sys.__stdout__; sys.stderr = sys.__stderr__');

    const trimmedOutput = output.replace(/\n$/, '');
    outputEl.textContent = trimmedOutput;

    // Validate
    const lesson = LESSONS.find(l => l.id === currentLessonId);
    const task = lesson.tasks[currentTaskIdx];
    const expected = task.validate.expected;
    const passed = trimmedOutput === expected;

    if (passed) {
      feedbackEl.className = 'success';
      feedbackEl.innerHTML = '✅ 正确！太棒了！';

      // Mark task done
      if (!progress[currentLessonId]) {
        progress[currentLessonId] = { tasksDone: new Array(lesson.tasks.length).fill(false) };
      }
      progress[currentLessonId].tasksDone[currentTaskIdx] = true;
      saveProgress();

      // Show next button
      const allDone = progress[currentLessonId].tasksDone.every(Boolean);
      if (allDone) {
        // All tasks done — show next lesson button
        const nextLesson = LESSONS.find(l => l.id === currentLessonId + 1);
        if (nextLesson) {
          document.getElementById('nextLessonBtn').style.display = 'flex';
        } else {
          feedbackEl.innerHTML = '🎉 恭喜！你已完成全部课程！';
        }
      } else {
        // More tasks — show next task button
        document.getElementById('nextTaskBtn').style.display = 'flex';
      }

      // Update dots
      const dots = document.querySelectorAll('#taskIndicator .dot');
      if (dots[currentTaskIdx]) dots[currentTaskIdx].classList.add('completed');
      buildSidebar();
    } else {
      feedbackEl.className = 'error';
      feedbackEl.innerHTML = `❌ 输出不匹配<br>
        <span style="font-size:13px">
          期望输出：<code style="color:#166534">${escapeHtml(expected)}</code><br>
          实际输出：<code style="color:#991b1b">${escapeHtml(trimmedOutput)}</code>
        </span>`;
    }
  } catch (e) {
    outputEl.textContent = String(e);
    feedbackEl.className = 'error';
    feedbackEl.innerHTML = '❌ 运行出错';
  }

  resetRunBtn();
}

function resetRunBtn() {
  isRunning = false;
  const runBtn = document.getElementById('runBtn');
  runBtn.innerHTML = '<span class="btn-icon">▶</span> 运行 / 验证';
  runBtn.disabled = !pyodide;
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ============================================================
// Navigation
// ============================================================
function nextTask() {
  const lesson = LESSONS.find(l => l.id === currentLessonId);
  if (!lesson) return;
  // Find next incomplete task
  for (let i = currentTaskIdx + 1; i < lesson.tasks.length; i++) {
    if (!progress[currentLessonId]?.tasksDone[i]) {
      currentTaskIdx = i;
      loadTask();
      return;
    }
  }
  // All done, go to first incomplete or stay
  currentTaskIdx = Math.min(currentTaskIdx + 1, lesson.tasks.length - 1);
  loadTask();
}

function nextLesson() {
  const next = LESSONS.find(l => l.id === currentLessonId + 1);
  if (next) loadLesson(next.id);
}

function resetCode() {
  const lesson = LESSONS.find(l => l.id === currentLessonId);
  if (!lesson) return;
  const task = lesson.tasks[currentTaskIdx];
  if (task && editor) {
    editor.setValue(task.initialCode);
  }
  document.getElementById('outputContent').textContent = '';
  document.getElementById('feedback').className = 'hidden';
  document.getElementById('nextTaskBtn').style.display = 'none';
  document.getElementById('nextLessonBtn').style.display = 'none';
}

// ============================================================
// Progress (LocalStorage)
// ============================================================
function loadProgress() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) progress = JSON.parse(data);
  } catch (e) {
    progress = {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {}
}

function resetProgress() {
  if (!confirm('确定要重置所有学习进度吗？此操作不可撤销。')) return;
  progress = {};
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem('pybolt_lastLesson');
  currentLessonId = 1;
  currentTaskIdx = 0;
  buildSidebar();
  loadLesson(1);
}


// ============================================================
// Answer Toggle
// ============================================================
function toggleAnswer() {
  const lesson = LESSONS.find(l => l.id === currentLessonId);
  if (!lesson) return;
  const task = lesson.tasks[currentTaskIdx];
  if (!task || !task.answer) return;

  const answerBox = document.getElementById('answerBox');
  const answerCode = document.getElementById('answerCode');
  const btn = document.getElementById('showAnswerBtn');
  const isVisible = btn.dataset.visible === 'true';

  if (isVisible) {
    answerBox.style.display = 'none';
    btn.textContent = '💡 查看参考答案';
    btn.dataset.visible = 'false';
  } else {
    answerCode.textContent = task.answer;
    answerBox.style.display = 'block';
    btn.textContent = '🙈 隐藏答案';
    btn.dataset.visible = 'true';
  }
}

function copyAnswer() {
  const code = document.getElementById('answerCode').textContent;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(code);
  }
  const btn = event.target;
  const orig = btn.textContent;
  btn.textContent = '✅ 已复制';
  setTimeout(() => btn.textContent = orig, 1500);
}
