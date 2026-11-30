

/* =====================================================================
   HOOK PARA EXTENSIONES
   ===================================================================== */
window.TUI = {
  State, BUILDERS, Leaderboard, Achievements, Notifications, Share, Backup, Kiosk,
  Calc, Modal, cssVar, escapeHtml, toast, playBeep, playNote,
  createWindow, closeWindow, bringToFront, retileWindows, updateDockState,
  playKeySound, genPassword
};

window.ShellCommands = window.ShellCommands || {};

// Helper para que extensiones registren items en el dock menu
window.TUI.registerDockItem = (icon, label, id, divider = false) => {
  const menu = document.getElementById('dockMenu');
  if (!menu) return;
  if (divider) {
    const div = document.createElement('div');
    div.className = 'dock-menu-divider';
    menu.appendChild(div);
  }
  const btn = document.createElement('button');
  btn.className = 'dock-menu-item';
  btn.dataset.open = id;
  btn.innerHTML = `<span class="mi-icon">${icon}</span><span>${label}</span>`;
  btn.onclick = (e) => {
    e.stopPropagation();
    playBeep(700, 0.05);
    if (State.windows[id]) bringToFront(id);
    else if (BUILDERS[id]) BUILDERS[id]();
    closeDockMenu();
  };
  menu.appendChild(btn);
};

// Helper para registrar comandos de shell desde extensiones
window.TUI.registerCommand = (name, desc, run) => {
  window.ShellCommands[name] = { desc, run };
};

// Helper para registrar apps nuevas desde extensiones
window.TUI.registerApp = (id, builder) => {
  BUILDERS[id] = builder;
};

init();
