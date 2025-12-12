(function(global) {
  const STORAGE_KEY = 'cw_profile';
  const LOGIN_EVENT = 'cw-profile-change';

  let firebaseAuth = null;
  let firebaseInitialised = false;
  let syncTimeoutId = null;
  let lastSyncPayload = null;

  function normaliseSkills(value) {
    if (Array.isArray(value)) {
      return value.map((skill) => String(skill).trim()).filter(Boolean);
    }
    return String(value || '')
      .split(',')
      .map((skill) => skill.trim())
      .filter(Boolean);
  }

  function normaliseLinks(value) {
    const defaults = {
      github: '',
      linkedin: '',
      instagram: '',
      website: ''
    };

    if (!value || typeof value !== 'object') {
      return defaults;
    }

    return Object.keys(defaults).reduce((acc, key) => {
      acc[key] = value[key] ? String(value[key]).trim() : '';
      return acc;
    }, defaults);
  }

  function parseProfile(raw) {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        parsed.skills = normaliseSkills(parsed.skills);
        parsed.links = normaliseLinks(parsed.links || parsed);
        return parsed;
      }
    } catch (error) {
      console.warn('[CWAuth] Failed to parse stored profile:', error);
    }
    return null;
  }

  function getStoredProfile() {
    const raw = global.localStorage?.getItem(STORAGE_KEY);
    return parseProfile(raw);
  }

  function scheduleSync(profile) {
    if (!profile) {
      lastSyncPayload = null;
      if (syncTimeoutId) {
        global.clearTimeout(syncTimeoutId);
        syncTimeoutId = null;
      }
      return;
    }
    const apiBase = global.API_BASE_URL || '';
    if (!apiBase || (!profile.googleId && !profile.uid)) {
      return;
    }

    lastSyncPayload = profile;
    if (syncTimeoutId) {
      global.clearTimeout(syncTimeoutId);
    }
    syncTimeoutId = global.setTimeout(async () => {
      syncTimeoutId = null;
      if (!lastSyncPayload) return;
      try {
        await syncProfileWithServer(lastSyncPayload);
      } catch (error) {
        console.warn('[CWAuth] Profile sync failed:', error);
      }
    }, 300);
  }

  async function syncProfileWithServer(profile) {
    const apiBase = global.API_BASE_URL || '';
    if (!apiBase || (!profile.googleId && !profile.uid)) return;

    const payload = {
      googleId: profile.googleId || profile.uid,
      name: profile.name,
      email: profile.email,
      avatarUrl: profile.avatarUrl,
      role: profile.role,
      projectOrFocusArea: profile.projectOrFocusArea,
      bio: profile.bio,
      skills: Array.isArray(profile.skills) ? profile.skills : normaliseSkills(profile.skills),
      links: normaliseLinks(profile.links || profile)
    };

    try {
      const response = await fetch(`${apiBase.replace(/\/$/, '')}/users/sync`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `Sync failed with status ${response.status}`);
      }
    } catch (error) {
      console.warn('[CWAuth] Unable to sync profile with server:', error.message || error);
      throw error;
    }
  }

  function saveProfile(profile, options = {}) {
    if (!profile || typeof profile !== 'object') return null;
    const existing = getStoredProfile() || {};
    const mergedLinks = normaliseLinks(profile.links || existing.links || existing);
    const merged = {
      uid: profile.uid || existing.uid || profile.googleId || existing.googleId || '',
      googleId: profile.googleId || existing.googleId || profile.uid || existing.uid || '',
      ...existing,
      ...profile,
      skills: normaliseSkills(profile.skills ?? existing.skills ?? []),
      links: mergedLinks,
      github: mergedLinks.github,
      linkedin: mergedLinks.linkedin,
      instagram: mergedLinks.instagram,
      website: mergedLinks.website
    };

    global.localStorage?.setItem(STORAGE_KEY, JSON.stringify(merged));
    if (!options.silent) {
      global.dispatchEvent(new CustomEvent(LOGIN_EVENT));
    }
    scheduleSync(merged);
    return merged;
  }

  function clearProfile(options = {}) {
    global.localStorage?.removeItem(STORAGE_KEY);
    if (!options.silent) {
      global.dispatchEvent(new CustomEvent(LOGIN_EVENT));
    }
  }

  function clearFirebaseStorage() {
    const stores = [global.localStorage, global.sessionStorage];
    stores.forEach((storage) => {
      if (!storage) return;
      const keysToRemove = [];
      for (let i = 0; i < storage.length; i += 1) {
        const key = storage.key(i);
        if (!key) continue;
        const lowerKey = key.toLowerCase();
        if (lowerKey.startsWith('firebase:') || lowerKey.includes('firebaseauth') || lowerKey.includes('firebaseui')) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((key) => storage.removeItem(key));
    });
  }

  function deriveInitials(name) {
    if (!name || typeof name !== 'string') return 'CW';
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'CW';
    return parts
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('') || 'CW';
  }

  function applyAvatar(profile, avatarEl) {
    if (!avatarEl) return;
    avatarEl.style.removeProperty('background-image');
    avatarEl.innerHTML = '<i class="fas fa-user"></i>';

    if (profile?.avatarUrl) {
      avatarEl.style.backgroundImage = `url('${profile.avatarUrl}')`;
      avatarEl.style.backgroundSize = 'cover';
      avatarEl.style.backgroundPosition = 'center';
      avatarEl.innerHTML = '';
    } else if (profile?.name) {
      avatarEl.textContent = deriveInitials(profile.name);
    }
  }

  function getLoginElements() {
    return {
      loginButton: global.document?.getElementById('login-button'),
      profileLink: global.document?.getElementById('profile-link'),
      profileAvatar: global.document?.getElementById('profile-avatar'),
      mobileLoginButton: global.document?.getElementById('mobile-login-button'),
      mobileProfileLink: global.document?.getElementById('mobile-profile-link'),
      labStatusSubmitButton: global.document?.getElementById('lab-status-submit')
    };
  }

  function bindLogoutButtons() {
    const logoutButtons = global.document?.querySelectorAll('[data-action="cw-logout"], #logout-button');
    logoutButtons?.forEach((button) => {
      if (button.dataset.boundLogout === 'true') return;
      button.addEventListener('click', (event) => {
        event.preventDefault();
        signOut();
      });
      button.dataset.boundLogout = 'true';
    });
  }

  function updateAuthUI() {
    const profile = getStoredProfile();
    const isLoggedIn = !!profile;
    const { loginButton, profileLink, profileAvatar, mobileLoginButton, mobileProfileLink, labStatusSubmitButton } = getLoginElements();

    if (loginButton) {
      loginButton.classList.toggle('hidden', isLoggedIn);
    }

    if (profileLink) {
      profileLink.classList.toggle('hidden', !isLoggedIn);
      if (profile) {
        profileLink.setAttribute('title', profile.name ? `${profile.name} — Profile` : 'Profile');
      }
    }

    if (mobileLoginButton) {
      mobileLoginButton.classList.toggle('hidden', isLoggedIn);
    }

    if (mobileProfileLink) {
      mobileProfileLink.classList.toggle('hidden', !isLoggedIn);
      if (profile) {
        let labelEl = mobileProfileLink.querySelector('.mobile-profile-label');
        if (!labelEl) {
          labelEl = global.document.createElement('span');
          labelEl.className = 'mobile-profile-label';
          mobileProfileLink.append(labelEl);
        }
        labelEl.textContent = profile.name ? `Profile (${profile.name})` : 'Profile';
      }
    }

    if (labStatusSubmitButton) {
      labStatusSubmitButton.classList.toggle('hidden', !isLoggedIn);
    }

    applyAvatar(profile, profileAvatar);
    bindLogoutButtons();
  }

  function attachAuthHandlers() {
    const { loginButton, mobileLoginButton } = getLoginElements();

    if (loginButton && !loginButton.dataset.boundAuth) {
      loginButton.addEventListener('click', (event) => {
        event.preventDefault();
        signInWithGoogle();
      });
      loginButton.dataset.boundAuth = 'true';
    }

    if (mobileLoginButton && !mobileLoginButton.dataset.boundAuth) {
      mobileLoginButton.addEventListener('click', (event) => {
        event.preventDefault();
        signInWithGoogle();
      });
      mobileLoginButton.dataset.boundAuth = 'true';
    }

    bindLogoutButtons();
  }

  function initFirebase() {
    if (firebaseInitialised) return;

    const config = global.__FIREBASE_CONFIG__;
    if (!config || !config.apiKey || config.apiKey === 'YOUR_API_KEY') {
      console.warn('[CWAuth] Firebase config not provided. Google login disabled.');
      return;
    }

    if (!global.firebase || !global.firebase.initializeApp) {
      console.warn('[CWAuth] Firebase SDK not loaded. Include firebase-app-compat.js and firebase-auth-compat.js.');
      return;
    }

    if (!global.firebase.apps?.length) {
      global.firebase.initializeApp(config);
    }
    firebaseAuth = global.firebase.auth();

    try {
      firebaseAuth.setPersistence(global.firebase.auth.Auth.Persistence.LOCAL);
    } catch (error) {
      console.warn('[CWAuth] Unable to set auth persistence:', error);
    }

    firebaseAuth.onAuthStateChanged(async (user) => {
      if (user) {
        const existing = getStoredProfile() || {};
        const merged = saveProfile({
          uid: user.uid,
          googleId: user.providerData?.[0]?.uid || user.uid,
          name: user.displayName || existing.name || '',
          email: user.email || existing.email || '',
          avatarUrl: user.photoURL || existing.avatarUrl || '',
          role: existing.role || '',
          projectOrFocusArea: existing.projectOrFocusArea || '',
          bio: existing.bio || '',
          skills: existing.skills || [],
          links: normaliseLinks(existing.links || existing)
        }, { silent: true });
        applyAvatar(merged, getLoginElements().profileAvatar);
        scheduleSync(merged);
      } else {
        clearProfile({ silent: true });
      }
      updateAuthUI();
    });

    firebaseInitialised = true;
  }

  function signInWithGoogle() {
    initFirebase();
    if (!firebaseAuth) {
      alert('Google login is not configured yet. Please add your Firebase config in frontend/config/env.js');
      return;
    }
    const provider = new global.firebase.auth.GoogleAuthProvider();
    provider.addScope('profile');
    provider.addScope('email');
    firebaseAuth.signInWithPopup(provider).catch((error) => {
      console.error('[CWAuth] Google sign-in failed:', error);
      alert('Unable to sign in with Google at the moment. Please try again.');
    });
  }

  function signOut() {
    const performLocalClear = () => {
      scheduleSync(null);
      clearFirebaseStorage();
      clearProfile();
      updateAuthUI();
    };

    if (firebaseAuth) {
      firebaseAuth
        .signOut()
        .catch((error) => {
          console.warn('[CWAuth] Sign-out warning:', error);
        })
        .finally(performLocalClear);
    } else {
      performLocalClear();
    }
  }

  global.addEventListener('DOMContentLoaded', () => {
    initFirebase();
    attachAuthHandlers();
    updateAuthUI();
  });

  global.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      updateAuthUI();
    }
  });

  global.addEventListener(LOGIN_EVENT, updateAuthUI);

  global.CWAuth = Object.assign(global.CWAuth || {}, {
    getProfile: getStoredProfile,
    saveProfile: (profile) => saveProfile(profile, { silent: false }),
    clearProfile: () => {
      clearProfile();
      updateAuthUI();
    },
    updateAuthUI,
    deriveInitials,
    signInWithGoogle,
    signOut,
    syncProfile: scheduleSync,
    syncProfileNow: syncProfileWithServer,
    bindLogoutButtons
  });
})(typeof window !== 'undefined' ? window : globalThis);




