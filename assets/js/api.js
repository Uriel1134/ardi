/**
 * ARDI DU PATRIMOINE - Client API Service
 * Supporte le mode hybride : API Node.js/SQLite si disponible, ou LocalStorage avec données initiales
 */

const ArdiAPI = (function() {
  const STORAGE_KEY = 'ARDI_PATRIMOINE_STORE_V1';
  let isBackendAvailable = null;

  async function checkBackend() {
    if (isBackendAvailable !== null) return isBackendAvailable;
    if (window.location.protocol === 'file:') {
      isBackendAvailable = false;
      return false;
    }
    try {
      const res = await fetch('/api/health', { signal: AbortSignal.timeout(1200) });
      isBackendAvailable = res.ok;
    } catch (e) {
      isBackendAvailable = false;
    }
    return isBackendAvailable;
  }

  function getLocalStore() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = JSON.parse(JSON.stringify(INITIAL_DATA));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(INITIAL_DATA));
    }
  }

  function setLocalStore(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  return {
    async isOnline() {
      return await checkBackend();
    },

    // --- PROJETS ---
    async getProjects() {
      if (await checkBackend()) {
        try {
          const res = await fetch('/api/projects');
          if (res.ok) return await res.json();
        } catch (e) { console.warn('Fallback local pour les projets'); }
      }
      return getLocalStore().projects || [];
    },

    async getProjectById(id) {
      const projects = await this.getProjects();
      return projects.find(p => p.id === id) || null;
    },

    async saveProject(project) {
      if (await checkBackend()) {
        try {
          const res = await fetch('/api/projects', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(project)
          });
          if (res.ok) return await res.json();
        } catch (e) { console.warn('Fallback local pour sauvegarde projet'); }
      }
      const store = getLocalStore();
      if (!project.id) {
        project.id = 'proj-' + Date.now();
        store.projects.unshift(project);
      } else {
        const index = store.projects.findIndex(p => p.id === project.id);
        if (index >= 0) {
          store.projects[index] = project;
        } else {
          store.projects.unshift(project);
        }
      }
      setLocalStore(store);
      return project;
    },

    async deleteProject(id) {
      if (await checkBackend()) {
        try {
          const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
          if (res.ok) return true;
        } catch (e) { console.warn('Fallback local pour suppression projet'); }
      }
      const store = getLocalStore();
      store.projects = store.projects.filter(p => p.id !== id);
      setLocalStore(store);
      return true;
    },

    // --- ACTUALITES ---
    async getNews() {
      if (await checkBackend()) {
        try {
          const res = await fetch('/api/news');
          if (res.ok) return await res.json();
        } catch (e) { console.warn('Fallback local pour les actualités'); }
      }
      return getLocalStore().news || [];
    },

    async saveNews(article) {
      if (await checkBackend()) {
        try {
          const res = await fetch('/api/news', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(article)
          });
          if (res.ok) return await res.json();
        } catch (e) { console.warn('Fallback local pour actualité'); }
      }
      const store = getLocalStore();
      if (!article.id) {
        article.id = 'news-' + Date.now();
        store.news.unshift(article);
      } else {
        const idx = store.news.findIndex(n => n.id === article.id);
        if (idx >= 0) store.news[idx] = article;
        else store.news.unshift(article);
      }
      setLocalStore(store);
      return article;
    },

    async deleteNews(id) {
      if (await checkBackend()) {
        try {
          const res = await fetch(`/api/news/${id}`, { method: 'DELETE' });
          if (res.ok) return true;
        } catch (e) { console.warn('Fallback local pour suppression news'); }
      }
      const store = getLocalStore();
      store.news = store.news.filter(n => n.id !== id);
      setLocalStore(store);
      return true;
    },

    // --- MESSAGES & DEVIS ---
    async getMessages() {
      if (await checkBackend()) {
        try {
          const res = await fetch('/api/messages');
          if (res.ok) return await res.json();
        } catch (e) { console.warn('Fallback local pour messages'); }
      }
      return getLocalStore().messages || [];
    },

    async sendMessage(messageData) {
      messageData.id = 'msg-' + Date.now();
      messageData.date = new Date().toLocaleString('fr-FR', {
        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
      messageData.status = 'Nouveau';

      if (await checkBackend()) {
        try {
          const res = await fetch('/api/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(messageData)
          });
          if (res.ok) return await res.json();
        } catch (e) { console.warn('Fallback local envoi message'); }
      }

      const store = getLocalStore();
      if (!store.messages) store.messages = [];
      store.messages.unshift(messageData);
      setLocalStore(store);
      return messageData;
    },

    async updateMessageStatus(id, newStatus) {
      if (await checkBackend()) {
        try {
          const res = await fetch(`/api/messages/${id}/status`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
          });
          if (res.ok) return await res.json();
        } catch (e) { console.warn('Fallback local statut message'); }
      }
      const store = getLocalStore();
      const msg = (store.messages || []).find(m => m.id === id);
      if (msg) {
        msg.status = newStatus;
        setLocalStore(store);
      }
      return msg;
    },

    async deleteMessage(id) {
      const store = getLocalStore();
      store.messages = (store.messages || []).filter(m => m.id !== id);
      setLocalStore(store);
      return true;
    },

    // --- PARAMETRES & INFORMATIONS ENTREPRISE ---
    async getCompany() {
      if (await checkBackend()) {
        try {
          const res = await fetch('/api/company');
          if (res.ok) return await res.json();
        } catch (e) { console.warn('Fallback local paramètres entreprise'); }
      }
      return getLocalStore().company || INITIAL_DATA.company;
    },

    async updateCompany(data) {
      const store = getLocalStore();
      store.company = Object.assign({}, store.company, data);
      setLocalStore(store);
      return store.company;
    },

    // --- SERVICES & EQUIPE ---
    async getServices() {
      return getLocalStore().services || INITIAL_DATA.services;
    },

    async getTeam() {
      return getLocalStore().team || INITIAL_DATA.team;
    },

    // --- EXPORT / IMPORT / RESET ---
    exportFullDatabase() {
      const store = getLocalStore();
      const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ardi_patrimoine_backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    },

    importFullDatabase(jsonData) {
      try {
        const parsed = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
        if (!parsed.company || !parsed.projects) throw new Error("Format JSON non valide");
        setLocalStore(parsed);
        return true;
      } catch (e) {
        console.error("Erreur import :", e);
        return false;
      }
    },

    resetToFactory() {
      localStorage.removeItem(STORAGE_KEY);
      return getLocalStore();
    }
  };
})();

// Export si environnement Node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ArdiAPI };
}
