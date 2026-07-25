// Toggle Sidebar Drawer Visibility
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('-ml-72');
}

// Toggle Collapsible Accordion Groups in Sidebar
function toggleAccordion(id) {
  const content = document.getElementById(id);
  const icon = document.getElementById('icon-' + id);
  if (content) {
    content.classList.toggle('hidden');
  }
  if (icon) {
    icon.classList.toggle('rotate-180');
  }
}

// Toggle Popover Overlays (Alerts, Accessibility)
function togglePop(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.toggle('hidden');
  }
}

// Switch Light / Dark Mode
function toggleDarkMode() {
  const html = document.documentElement;
  const themeIcon = document.getElementById('theme-icon');
  
  if (html.classList.contains('dark')) {
    html.classList.remove('dark');
    if (themeIcon) {
      themeIcon.className = 'fa-solid fa-sun text-amber-500 text-lg';
    }
  } else {
    html.classList.add('dark');
    if (themeIcon) {
      themeIcon.className = 'fa-solid fa-moon text-lg';
    }
  }
}

// Switch Active View Panels
function switchView(viewName) {
  // Hide all view panels
  document.querySelectorAll('.view-panel').forEach(panel => panel.classList.add('hidden'));

  // Show selected panel
  const target = document.getElementById('view-' + viewName);
  if (target) {
    target.classList.remove('hidden');
  }

  // Update Breadcrumb Text in Top Bar
  const breadcrumb = document.getElementById('header-breadcrumb');
  const titles = {
    'home': 'Home',
    'chat': 'Home / Ask India Groundwater',
    'simulation': 'Home / Policy Simulation',
    'admin': 'Home / Administration',
    'map': 'Home / Map View'
  };
  if (breadcrumb) {
    breadcrumb.innerHTML = `<span>${titles[viewName] || 'Dashboard'}</span>`;
  }
}

// Switch Administration Sub-tabs
function switchAdminTab(tabId) {
  document.querySelectorAll('.admin-tab').forEach(tab => tab.classList.add('hidden'));
  const activeTab = document.getElementById(tabId);
  if (activeTab) {
    activeTab.classList.remove('hidden');
  }

  // Highlight active tab button
  document.querySelectorAll('#view-admin button').forEach(btn => {
    btn.classList.remove('border-b-2', 'border-blue-600', 'text-blue-600', 'dark:text-blue-400');
    btn.classList.add('text-slate-500');
  });

  const activeBtn = document.getElementById('btn-' + tabId);
  if (activeBtn) {
    activeBtn.classList.add('border-b-2', 'border-blue-600', 'text-blue-600', 'dark:text-blue-400');
    activeBtn.classList.remove('text-slate-500');
  }
}

// Pre-fill prompt text into home input
function fillQuery(text) {
  const input = document.getElementById('home-input');
  if (input) {
    input.value = text;
  }
}

// Ensure initial view is loaded properly on launch
document.addEventListener('DOMContentLoaded', () => {
  switchView('home');
});