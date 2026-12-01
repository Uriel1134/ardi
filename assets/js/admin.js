/**
 * ARDI DU PATRIMOINE - Script d'Administration
 * Gestion complète et autonome : Projets, Actualités, Messages / Devis et Paramètres
 */

document.addEventListener('DOMContentLoaded', () => {
  initAdminAuth();
});

let currentAdminTab = 'tab-dashboard';

// -------------------------------------------------------------
// 1. AUTHENTIFICATION & SESSIONS
// -------------------------------------------------------------
function initAdminAuth() {
  const loginOverlay = document.getElementById('adminLoginOverlay');
  const loginForm = document.getElementById('adminLoginForm');
  const logoutBtn = document.getElementById('adminLogoutBtn');

  const token = sessionStorage.getItem('ARDI_ADMIN_TOKEN');
  if (token) {
    if (loginOverlay) loginOverlay.style.display = 'none';
    loadAdminDashboard();
  } else {
    if (loginOverlay) loginOverlay.style.display = 'flex';
  }

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const user = document.getElementById('adminUsername').value.trim();
      const pass = document.getElementById('adminPassword').value.trim();
      const errorEl = document.getElementById('adminLoginError');

      if (user === 'admin' && pass === 'ardi2026!') {
        sessionStorage.setItem('ARDI_ADMIN_TOKEN', 'ardi_auth_' + Date.now());
        if (loginOverlay) loginOverlay.style.display = 'none';
        if (errorEl) errorEl.style.display = 'none';
        loadAdminDashboard();
      } else {
        if (errorEl) {
          errorEl.textContent = 'Identifiant ou mot de passe incorrect.';
          errorEl.style.display = 'block';
        }
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('ARDI_ADMIN_TOKEN');
      window.location.reload();
    });
  }
}

// -------------------------------------------------------------
// 2. NAVIGATION PAR ONGLETS DU DASHBOARD
// -------------------------------------------------------------
function loadAdminDashboard() {
  initTabNavigation();
  refreshDashboardStats();
  loadProjectsTable();
  loadNewsTable();
  loadMessagesTable();
  loadCompanySettings();
  initBackupTools();
}

function initTabNavigation() {
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  const tabPanes = document.querySelectorAll('.admin-tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.dataset.tab;
      const targetPane = document.getElementById(targetId);
      if (targetPane) targetPane.classList.add('active');
      currentAdminTab = targetId;

      if (targetId === 'tab-projects') loadProjectsTable();
      if (targetId === 'tab-news') loadNewsTable();
      if (targetId === 'tab-messages') loadMessagesTable();
      if (targetId === 'tab-dashboard') refreshDashboardStats();
    });
  });
}

// -------------------------------------------------------------
// 3. STATISTIQUES GLOBALES
// -------------------------------------------------------------
async function refreshDashboardStats() {
  const projects = await ArdiAPI.getProjects();
  const news = await ArdiAPI.getNews();
  const messages = await ArdiAPI.getMessages();

  document.getElementById('statTotalProjects').textContent = projects.length;
  document.getElementById('statRealisedProjects').textContent = projects.filter(p => p.status === 'Réalisé').length;
  document.getElementById('statOngoingProjects').textContent = projects.filter(p => p.status === 'En cours d\'exécution').length;
  document.getElementById('statNewMessages').textContent = messages.filter(m => m.status === 'Nouveau').length;
  document.getElementById('statTotalNews').textContent = news.length;

  // Remplir la liste des messages récents sur le dashboard
  const recentMsgList = document.getElementById('dashboardRecentMessages');
  if (recentMsgList) {
    const recent = messages.slice(0, 5);
    if (recent.length === 0) {
      recentMsgList.innerHTML = '<p style="color: #64748b; font-size: 0.9rem;">Aucun message reçu pour le moment.</p>';
    } else {
      recentMsgList.innerHTML = recent.map(m => `
        <div style="padding: 0.85rem; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong style="color: #0c3f5c; font-size: 0.925rem;">${m.name}</strong> 
            <span style="font-size: 0.8rem; color: #64748b;">(${m.company || 'Particulier'}) - ${m.service}</span>
            <div style="font-size: 0.825rem; color: #4B5A6B; margin-top: 0.2rem;">${m.subject}</div>
          </div>
          <div style="text-align: right;">
            <span class="status-chip status-${m.status.toLowerCase().replace(/\s+/g, '-')}">${m.status}</span>
            <div style="font-size: 0.75rem; color: #94a3b8; margin-top: 0.25rem;">${m.date}</div>
          </div>
        </div>
      `).join('');
    }
  }
}

// -------------------------------------------------------------
// 4. GESTION DES PROJETS (CRUD)
// -------------------------------------------------------------
let projectsCache = [];

async function loadProjectsTable() {
  const tbody = document.getElementById('projectsTableBody');
  if (!tbody) return;

  projectsCache = await ArdiAPI.getProjects();
  renderProjectsTable(projectsCache);

  // Recherche dans les projets
  const searchInput = document.getElementById('adminProjectSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const filtered = projectsCache.filter(p => 
        (p.title || '').toLowerCase().includes(q) ||
        (p.location || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q)
      );
      renderProjectsTable(filtered);
    });
  }
}

function renderProjectsTable(projects) {
  const tbody = document.getElementById('projectsTableBody');
  if (!tbody) return;

  if (projects.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 2rem; color: #64748b;">Aucun projet trouvé.</td></tr>`;
    return;
  }

  tbody.innerHTML = projects.map(p => `
    <tr>
      <td>
        <img src="${p.coverImage || 'https://images.unsplash.com/photo-1541888946425-d0fbb1861564?auto=format&fit=crop&w=100&q=80'}" style="width: 55px; height: 40px; object-fit: cover; border-radius: 4px;">
      </td>
      <td>
        <strong style="color: #0c3f5c;">${p.title}</strong>
        <div style="font-size: 0.78rem; color: #64748b;">Maître d'ouvrage : ${p.client || 'N/A'}</div>
      </td>
      <td><span style="font-size: 0.85rem; font-weight: 500;">${p.category}</span></td>
      <td><span style="font-size: 0.85rem; color: #64748b;">📍 ${p.location || 'Bénin'}</span></td>
      <td><span class="status-chip status-${p.status.toLowerCase().replace(/[\s']/g, '-')}">${p.status}</span></td>
      <td>
        <div style="display: flex; gap: 0.5rem;">
          <button class="btn-action edit" onclick="editProjectModal('${p.id}')" title="Modifier">✏️</button>
          <button class="btn-action delete" onclick="deleteProjectAction('${p.id}')" title="Supprimer">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

window.openNewProjectModal = function() {
  document.getElementById('projectFormModalTitle').textContent = "Ajouter un nouveau projet";
  document.getElementById('editProjectId').value = '';
  document.getElementById('projFormTitle').value = '';
  document.getElementById('projFormCategory').value = 'Construction & Travaux';
  document.getElementById('projFormStatus').value = 'Réalisé';
  document.getElementById('projFormLocation').value = '';
  document.getElementById('projFormClient').value = '';
  document.getElementById('projFormCover').value = '';
  document.getElementById('projFormShortDesc').value = '';
  document.getElementById('projFormFullDesc').value = '';
  document.getElementById('projFormResults').value = '';

  document.getElementById('projectEditModal').classList.add('active');
};

window.editProjectModal = function(id) {
  const p = projectsCache.find(x => x.id === id);
  if (!p) return;

  document.getElementById('projectFormModalTitle').textContent = `Modifier le projet : ${p.title}`;
  document.getElementById('editProjectId').value = p.id;
  document.getElementById('projFormTitle').value = p.title;
  document.getElementById('projFormCategory').value = p.category;
  document.getElementById('projFormStatus').value = p.status;
  document.getElementById('projFormLocation').value = p.location || '';
  document.getElementById('projFormClient').value = p.client || '';
  document.getElementById('projFormCover').value = p.coverImage || '';
  document.getElementById('projFormShortDesc').value = p.shortDesc || '';
  document.getElementById('projFormFullDesc').value = p.fullDesc || '';
  document.getElementById('projFormResults').value = p.results || '';

  document.getElementById('projectEditModal').classList.add('active');
};

window.saveProjectForm = async function(e) {
  e.preventDefault();
  const id = document.getElementById('editProjectId').value;
  const existing = id ? projectsCache.find(x => x.id === id) : null;

  const projectData = {
    id: id || undefined,
    title: document.getElementById('projFormTitle').value.trim(),
    category: document.getElementById('projFormCategory').value,
    status: document.getElementById('projFormStatus').value,
    location: document.getElementById('projFormLocation').value.trim(),
    client: document.getElementById('projFormClient').value.trim(),
    coverImage: document.getElementById('projFormCover').value.trim() || 'https://images.unsplash.com/photo-1541888946425-d0fbb1861564?auto=format&fit=crop&w=900&q=80',
    shortDesc: document.getElementById('projFormShortDesc').value.trim(),
    fullDesc: document.getElementById('projFormFullDesc').value.trim(),
    results: document.getElementById('projFormResults').value.trim(),
    specs: existing ? existing.specs : [
      { label: "Durée", value: "Conforme aux délais" },
      { label: "Norme", value: "Eurocodes & BAEL" }
    ],
    gallery: existing ? existing.gallery : []
  };

  await ArdiAPI.saveProject(projectData);
  document.getElementById('projectEditModal').classList.remove('active');
  alert("Projet enregistré avec succès !");
  loadProjectsTable();
  refreshDashboardStats();
};

window.deleteProjectAction = async function(id) {
  if (confirm("Êtes-vous certain de vouloir supprimer définitivement ce projet ?")) {
    await ArdiAPI.deleteProject(id);
    loadProjectsTable();
    refreshDashboardStats();
  }
};

// -------------------------------------------------------------
// 5. GESTION DES ACTUALITES (CRUD)
// -------------------------------------------------------------
let newsCache = [];

async function loadNewsTable() {
  const tbody = document.getElementById('newsTableBody');
  if (!tbody) return;

  newsCache = await ArdiAPI.getNews();
  if (newsCache.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 2rem; color: #64748b;">Aucune actualité publiée.</td></tr>`;
    return;
  }

  tbody.innerHTML = newsCache.map(n => `
    <tr>
      <td><img src="${n.image || ''}" style="width: 55px; height: 40px; object-fit: cover; border-radius: 4px;"></td>
      <td>
        <strong style="color: #0c3f5c;">${n.title}</strong>
        <div style="font-size: 0.78rem; color: #64748b;">⏱️ ${n.readTime || '3 min'}</div>
      </td>
      <td><span style="font-size: 0.85rem;">${n.category}</span></td>
      <td><span style="font-size: 0.85rem; color: #64748b;">${n.date}</span></td>
      <td>
        <div style="display: flex; gap: 0.5rem;">
          <button class="btn-action edit" onclick="editNewsModal('${n.id}')" title="Modifier">✏️</button>
          <button class="btn-action delete" onclick="deleteNewsAction('${n.id}')" title="Supprimer">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

window.openNewNewsModal = function() {
  document.getElementById('newsFormModalTitle').textContent = "Publier une nouvelle actualité";
  document.getElementById('editNewsId').value = '';
  document.getElementById('newsFormTitle').value = '';
  document.getElementById('newsFormCategory').value = 'Conseils Techniques';
  document.getElementById('newsFormImage').value = '';
  document.getElementById('newsFormSummary').value = '';
  document.getElementById('newsFormContent').value = '';

  document.getElementById('newsEditModal').classList.add('active');
};

window.editNewsModal = function(id) {
  const n = newsCache.find(x => x.id === id);
  if (!n) return;

  document.getElementById('newsFormModalTitle').textContent = "Modifier l'actualité";
  document.getElementById('editNewsId').value = n.id;
  document.getElementById('newsFormTitle').value = n.title;
  document.getElementById('newsFormCategory').value = n.category;
  document.getElementById('newsFormImage').value = n.image || '';
  document.getElementById('newsFormSummary').value = n.summary;
  document.getElementById('newsFormContent').value = n.content || n.summary;

  document.getElementById('newsEditModal').classList.add('active');
};

window.saveNewsForm = async function(e) {
  e.preventDefault();
  const id = document.getElementById('editNewsId').value;
  const existing = id ? newsCache.find(x => x.id === id) : null;

  const newsData = {
    id: id || undefined,
    title: document.getElementById('newsFormTitle').value.trim(),
    category: document.getElementById('newsFormCategory').value,
    date: existing ? existing.date : new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }),
    readTime: "4 min",
    image: document.getElementById('newsFormImage').value.trim() || 'https://images.unsplash.com/photo-1541888946425-d0fbb1861564?auto=format&fit=crop&w=800&q=80',
    summary: document.getElementById('newsFormSummary').value.trim(),
    content: document.getElementById('newsFormContent').value.trim()
  };

  await ArdiAPI.saveNews(newsData);
  document.getElementById('newsEditModal').classList.remove('active');
  alert("Article enregistré avec succès !");
  loadNewsTable();
  refreshDashboardStats();
};

window.deleteNewsAction = async function(id) {
  if (confirm("Supprimer cette actualité ?")) {
    await ArdiAPI.deleteNews(id);
    loadNewsTable();
    refreshDashboardStats();
  }
};

// -------------------------------------------------------------
// 6. GESTION DES MESSAGES ET DEMANDES DE DEVIS
// -------------------------------------------------------------
async function loadMessagesTable() {
  const tbody = document.getElementById('messagesTableBody');
  if (!tbody) return;

  const messages = await ArdiAPI.getMessages();
  if (messages.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 2rem; color: #64748b;">Aucun message ou demande de devis reçue.</td></tr>`;
    return;
  }

  tbody.innerHTML = messages.map(m => `
    <tr>
      <td><span style="font-size: 0.8rem; color: #64748b;">${m.date}</span></td>
      <td>
        <strong style="color: #0c3f5c;">${m.name}</strong>
        <div style="font-size: 0.78rem; color: #64748b;">${m.company || 'Particulier'}</div>
      </td>
      <td>
        <div style="font-size: 0.85rem;"><a href="tel:${m.phone}">${m.phone}</a></div>
        <div style="font-size: 0.8rem; color: #64748b;"><a href="mailto:${m.email}">${m.email}</a></div>
      </td>
      <td><span style="font-size: 0.85rem; font-weight: 600; color: #0c3f5c;">${m.service}</span></td>
      <td>
        <div style="font-size: 0.85rem; font-weight: 600;">${m.subject}</div>
        <div style="font-size: 0.8rem; color: #4B5A6B; max-width: 280px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${m.message}</div>
        ${m.attachment ? `<div style="font-size: 0.75rem; color: #daaf08; margin-top: 0.2rem;">📎 Pièce jointe : ${m.attachment}</div>` : ''}
      </td>
      <td>
        <select class="status-select" onchange="changeMessageStatus('${m.id}', this.value)">
          <option value="Nouveau" ${m.status === 'Nouveau' ? 'selected' : ''}>Nouveau</option>
          <option value="En cours" ${m.status === 'En cours' ? 'selected' : ''}>En cours</option>
          <option value="Traité" ${m.status === 'Traité' ? 'selected' : ''}>Traité</option>
        </select>
      </td>
      <td>
        <div style="display: flex; gap: 0.4rem;">
          <a class="btn-action whatsapp" href="https://wa.me/${m.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Bonjour ${m.name}, ARDI DU PATRIMOINE fait suite à votre demande de devis concernant : ${m.subject}.`)}" target="_blank" title="Répondre sur WhatsApp">💬</a>
          <button class="btn-action delete" onclick="deleteMessageAction('${m.id}')" title="Supprimer">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

window.changeMessageStatus = async function(id, newStatus) {
  await ArdiAPI.updateMessageStatus(id, newStatus);
  refreshDashboardStats();
};

window.deleteMessageAction = async function(id) {
  if (confirm("Supprimer ce message ?")) {
    await ArdiAPI.deleteMessage(id);
    loadMessagesTable();
    refreshDashboardStats();
  }
};

// -------------------------------------------------------------
// 7. PARAMETRES DE L'ENTREPRISE
// -------------------------------------------------------------
async function loadCompanySettings() {
  const company = await ArdiAPI.getCompany();
  if (!company) return;

  const nameEl = document.getElementById('settingsCompanyName');
  const sloganEl = document.getElementById('settingsCompanySlogan');
  const phone1El = document.getElementById('settingsCompanyPhone1');
  const phone2El = document.getElementById('settingsCompanyPhone2');
  const emailEl = document.getElementById('settingsCompanyEmail');
  const addrEl = document.getElementById('settingsCompanyAddress');

  if (nameEl) nameEl.value = company.name || '';
  if (sloganEl) sloganEl.value = company.slogan || '';
  if (phone1El) phone1El.value = (company.phones && company.phones[0]) || '';
  if (phone2El) phone2El.value = (company.phones && company.phones[1]) || '';
  if (emailEl) emailEl.value = company.email || '';
  if (addrEl) addrEl.value = company.address || '';
}

window.saveCompanySettings = async function(e) {
  e.preventDefault();
  const phone1 = document.getElementById('settingsCompanyPhone1').value.trim();
  const phone2 = document.getElementById('settingsCompanyPhone2').value.trim();

  const data = {
    name: document.getElementById('settingsCompanyName').value.trim(),
    slogan: document.getElementById('settingsCompanySlogan').value.trim(),
    phones: [phone1, phone2].filter(Boolean),
    whatsapp: phone1.replace(/[^0-9]/g, ''),
    email: document.getElementById('settingsCompanyEmail').value.trim(),
    address: document.getElementById('settingsCompanyAddress').value.trim()
  };

  await ArdiAPI.updateCompany(data);
  alert("Paramètres d'entreprise mis à jour avec succès !");
};

// -------------------------------------------------------------
// 8. OUTILS DE SAUVEGARDE & RESTAURATION
// -------------------------------------------------------------
function initBackupTools() {
  const exportBtn = document.getElementById('exportBackupBtn');
  const importInput = document.getElementById('importBackupInput');
  const resetBtn = document.getElementById('resetFactoryBtn');

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      ArdiAPI.exportFullDatabase();
    });
  }

  if (importInput) {
    importInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const ok = ArdiAPI.importFullDatabase(event.target.result);
        if (ok) {
          alert("Base de données restaurée avec succès !");
          window.location.reload();
        } else {
          alert("Erreur lors de la lecture du fichier JSON.");
        }
      };
      reader.readAsText(file);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm("ATTENTION : Cela réinitialisera toutes les données modifiées aux valeurs d'origine. Continuer ?")) {
        ArdiAPI.resetToFactory();
        window.location.reload();
      }
    });
  }
}
