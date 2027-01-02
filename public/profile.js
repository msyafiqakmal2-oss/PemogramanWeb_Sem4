(function () {
  const userData = (() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) return JSON.parse(raw);
    } catch {}
    // Fallback jika localStorage 'user' belum tersimpan
    return { username: 'admin', name: 'Administrator', role: 'Admin BusGo' };
  })();

  const profileKey = `busgo_profile_${userData.username || 'guest'}`;
  const savedProfile = (() => {
    try {
      return JSON.parse(localStorage.getItem(profileKey)) || {};
    } catch {
      return {};
    }
  })();

  const profile = {
    name: savedProfile.name || userData.name || userData.username || 'Pengguna',
    username: userData.username || 'admin',
    role: savedProfile.role || (userData.username === 'admin' ? 'Administrator' : 'Member BusGo'),
    email: savedProfile.email || `${userData.username || 'admin'}@busgo.id`,
    phone: savedProfile.phone || '081234567890',
    org: savedProfile.org || 'UNIDA Gontor / Umum',
    notifEmail: savedProfile.notifEmail !== false,
    notifWa: savedProfile.notifWa !== false
  };

  const getInitials = (name) =>
    String(name)
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('') || 'BG';

  function saveProfile(next) {
    Object.assign(profile, next);
    localStorage.setItem(profileKey, JSON.stringify(profile));
    document.querySelectorAll('.bg-prof-name').forEach((el) => (el.textContent = profile.name));
    document.querySelectorAll('.bg-prof-initials').forEach((el) => (el.textContent = getInitials(profile.name)));
    document.querySelectorAll('.bg-prof-role').forEach((el) => (el.textContent = profile.role));
    document.querySelectorAll('.bg-prof-email').forEach((el) => (el.textContent = profile.email));
  }

  function doLogout() {
    if (confirm('Yakin ingin keluar dari akun BusGo?')) {
      ['token', 'busgo_token', 'authToken', 'accessToken', 'user'].forEach((k) => localStorage.removeItem(k));
      window.location.href = 'login.html';
    }
  }

  function injectProfileWidget() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (!logoutBtn) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'relative';
    wrapper.innerHTML = `
      <button type="button" id="profileMenuBtn"
        class="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full border border-slate-200 bg-white hover:bg-slate-50 transition shadow-sm">
        <div class="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-indigo-800 text-white text-xs font-extrabold flex items-center justify-center bg-prof-initials">
          ${getInitials(profile.name)}
        </div>
        <div class="hidden sm:block text-left leading-tight">
          <p class="text-xs font-bold text-slate-800 bg-prof-name">${profile.name}</p>
          <p class="text-[10px] text-slate-500">@${profile.username}</p>
        </div>
        <span class="text-slate-400 text-[10px]">▾</span>
      </button>

      <!-- Dropdown -->
      <div id="profileDropdown"
        class="hidden absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
        <div class="p-4 bg-gradient-to-r from-indigo-900 to-indigo-700 text-white flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-white/20 text-white font-extrabold text-sm flex items-center justify-center bg-prof-initials">
            ${getInitials(profile.name)}
          </div>
          <div class="min-w-0">
            <p class="text-sm font-bold truncate bg-prof-name">${profile.name}</p>
            <p class="text-[11px] text-indigo-200 truncate bg-prof-email">${profile.email}</p>
            <span class="inline-block mt-1 text-[10px] bg-emerald-400/20 text-emerald-200 px-2 py-0.5 rounded-full font-semibold">
              ● Online
            </span>
          </div>
        </div>

        <div class="p-2 text-sm text-slate-700 space-y-0.5">
          <button type="button" onclick="window.__openProfileModal('profile')"
            class="w-full text-left px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700 font-medium flex items-center gap-2.5 transition">
            <span>👤</span> Profil Saya
          </button>
          <a href="riwayat.html"
            class="w-full text-left px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700 font-medium flex items-center gap-2.5 transition">
            <span>🧾</span> Riwayat & Sampah
          </a>
          <button type="button" onclick="window.__openProfileModal('security')"
            class="w-full text-left px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700 font-medium flex items-center gap-2.5 transition">
            <span>⚙️</span> Pengaturan & Keamanan
          </button>
          <hr class="my-1 border-slate-100" />
          <button type="button" id="dropdownLogoutBtn"
            class="w-full text-left px-3 py-2 rounded-xl hover:bg-rose-50 text-rose-600 font-semibold flex items-center gap-2.5 transition">
            <span>🚪</span> Logout
          </button>
        </div>
      </div>
    `;

    logoutBtn.replaceWith(wrapper);

    const btn = document.getElementById('profileMenuBtn');
    const dd = document.getElementById('profileDropdown');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      dd.classList.toggle('hidden');
    });
    document.addEventListener('click', () => dd.classList.add('hidden'));
    dd.addEventListener('click', (e) => e.stopPropagation());
    document.getElementById('dropdownLogoutBtn').addEventListener('click', doLogout);
  }

  function injectProfileModal() {
    const modal = document.createElement('div');
    modal.id = 'profileModal';
    modal.className = 'fixed inset-0 z-50 hidden bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4';
    modal.innerHTML = `
      <div class="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">
        <!-- Header -->
        <div class="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white p-6 flex items-center justify-between">
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 rounded-2xl bg-white/15 border border-white/20 text-xl font-extrabold flex items-center justify-center bg-prof-initials">
              ${getInitials(profile.name)}
            </div>
            <div>
              <h3 class="text-lg font-extrabold bg-prof-name">${profile.name}</h3>
              <p class="text-xs text-indigo-200">@${profile.username} • <span class="bg-prof-role">${profile.role}</span></p>
            </div>
          </div>
          <button type="button" onclick="document.getElementById('profileModal').classList.add('hidden')"
            class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white font-bold">✕</button>
        </div>

        <!-- Tabs -->
        <div class="flex border-b border-slate-200 bg-slate-50 px-6 gap-6 text-xs font-bold">
          <button type="button" onclick="window.__switchProfileTab('profile')" data-ptab="profile"
            class="ptab-btn py-3 border-b-2 border-indigo-600 text-indigo-600">Profil Saya</button>
          <button type="button" onclick="window.__switchProfileTab('security')" data-ptab="security"
            class="ptab-btn py-3 border-b-2 border-transparent text-slate-500 hover:text-slate-800">Pengaturan & Keamanan</button>
        </div>

        <!-- Tab: Profil Saya -->
        <form id="profileEditForm" data-pcontent="profile" class="p-6 space-y-4 text-sm">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Nama Lengkap</label>
              <input id="profInputName" type="text" required value="${profile.name}"
                class="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Username</label>
              <input type="text" disabled value="@${profile.username}"
                class="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-100 text-slate-500 cursor-not-allowed" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Email</label>
              <input id="profInputEmail" type="email" value="${profile.email}"
                class="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">No. HP / WhatsApp</label>
              <input id="profInputPhone" type="tel" value="${profile.phone}"
                class="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Instansi / Alamat</label>
            <input id="profInputOrg" type="text" value="${profile.org}"
              class="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          <p id="profSaveMsg" class="text-xs font-semibold text-emerald-600 min-h-[16px]"></p>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" onclick="document.getElementById('profileModal').classList.add('hidden')"
              class="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-600">Tutup</button>
            <button type="submit"
              class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition">
              Simpan Perubahan
            </button>
          </div>
        </form>

        <!-- Tab: Pengaturan & Keamanan -->
        <div data-pcontent="security" class="hidden p-6 space-y-4 text-sm">
          <div class="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
            <p class="text-xs font-bold text-slate-700 uppercase tracking-wider">Preferensi Notifikasi</p>
            <label class="flex items-center justify-between cursor-pointer">
              <span class="text-slate-700">Notifikasi Email Pemesanan</span>
              <input id="profNotifEmail" type="checkbox" ${profile.notifEmail ? 'checked' : ''} class="w-4 h-4 accent-indigo-600" />
            </label>
            <label class="flex items-center justify-between cursor-pointer">
              <span class="text-slate-700">Notifikasi WhatsApp Konfirmasi</span>
              <input id="profNotifWa" type="checkbox" ${profile.notifWa ? 'checked' : ''} class="w-4 h-4 accent-indigo-600" />
            </label>
          </div>

          <div class="bg-indigo-50 rounded-2xl p-4 border border-indigo-100 text-xs text-indigo-800 space-y-1">
            <p class="font-bold">Status Sesi Aktif</p>
            <p>Login sebagai <strong>@${profile.username}</strong> • Role: <strong>${profile.role}</strong></p>
          </div>

          <div class="flex justify-between items-center pt-2">
            <button type="button" id="modalLogoutBtn"
              class="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition">
              🚪 Keluar dari Akun
            </button>
            <button type="button" onclick="document.getElementById('profileModal').classList.add('hidden')"
              class="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-600">Tutup</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target.id === 'profileModal') modal.classList.add('hidden');
    });

    document.getElementById('profileEditForm').addEventListener('submit', (e) => {
      e.preventDefault();
      saveProfile({
        name: document.getElementById('profInputName').value.trim(),
        email: document.getElementById('profInputEmail').value.trim(),
        phone: document.getElementById('profInputPhone').value.trim(),
        org: document.getElementById('profInputOrg').value.trim()
      });
      const msg = document.getElementById('profSaveMsg');
      msg.textContent = '✓ Perubahan profil berhasil disimpan!';
      setTimeout(() => (msg.textContent = ''), 3000);
    });

    document.getElementById('profNotifEmail').addEventListener('change', (e) => saveProfile({ notifEmail: e.target.checked }));
    document.getElementById('profNotifWa').addEventListener('change', (e) => saveProfile({ notifWa: e.target.checked }));
    document.getElementById('modalLogoutBtn').addEventListener('click', doLogout);
  }

  window.__switchProfileTab = function (tab) {
    document.querySelectorAll('.ptab-btn').forEach((btn) => {
      const active = btn.dataset.ptab === tab;
      btn.className = active
        ? 'ptab-btn py-3 border-b-2 border-indigo-600 text-indigo-600'
        : 'ptab-btn py-3 border-b-2 border-transparent text-slate-500 hover:text-slate-800';
    });
    document.querySelectorAll('[data-pcontent]').forEach((el) => {
      el.classList.toggle('hidden', el.dataset.pcontent !== tab);
    });
  };

  window.__openProfileModal = function (tab = 'profile') {
    document.getElementById('profileDropdown')?.classList.add('hidden');
    window.__switchProfileTab(tab);
    document.getElementById('profileModal')?.classList.remove('hidden');
  };

  document.addEventListener('DOMContentLoaded', () => {
    injectProfileWidget();
    injectProfileModal();
  });
})();