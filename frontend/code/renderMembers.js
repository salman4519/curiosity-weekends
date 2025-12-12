/* global membersData */
(function(global) {
    const gradientPalette = [
        'from-black to-gray-700',
        'from-blue-500 to-cyan-500',
        'from-indigo-500 to-purple-500',
        'from-emerald-500 to-teal-500',
        'from-slate-600 to-slate-800',
        'from-amber-500 to-orange-500',
        'from-rose-500 to-pink-500'
    ];

    let apiMembers = [];
    let isFetching = false;

    function escapeHtml(str = '') {
        return String(str).replace(/[&<>'"]/g, (char) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[char] || char));
    }

    function deriveInitials(name = '') {
        const parts = String(name).trim().split(/\s+/).filter(Boolean);
        if (!parts.length) return 'CW';
        return parts.slice(0, 2).map(part => part.charAt(0).toUpperCase()).join('') || 'CW';
    }

    function pickGradient(seed = '') {
        let hash = 0;
        const str = String(seed || 'gradient');
        for (let i = 0; i < str.length; i += 1) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }
        const index = Math.abs(hash) % gradientPalette.length;
        return gradientPalette[index];
    }

    function normaliseSkills(skills) {
        if (!skills) return [];
        if (Array.isArray(skills)) {
            return skills.map(skill => String(skill).trim()).filter(Boolean);
        }
        return String(skills)
            .split(',')
            .map(skill => skill.trim())
            .filter(Boolean);
    }

    function normaliseLinks(member = {}) {
        const links = member.links || {};
        return {
            github: links.github || member.github || '',
            linkedin: links.linkedin || member.linkedin || '',
            instagram: links.instagram || member.instagram || '',
            website: links.website || member.website || ''
        };
    }

    function mapMemberData(member, index = 0) {
        const name = member.name || member.fullName || `Member ${index + 1}`;
        const initials = member.initials || deriveInitials(name);
        const role = member.role || 'Community Member';
        const project = member.projectOrFocusArea || member.project || '';
        const bio = member.bio || '';
        const skills = normaliseSkills(member.skills);
        const status = member.status || 'active';
        const avatarGradient = member.avatarGradient || pickGradient(name);
        const avatarUrl = member.avatarUrl || (member.photoUrl || '');
        const email = member.email || '';
        const links = normaliseLinks(member);

        return {
            id: member.id || member._id || `member-${index}`,
            name,
            initials,
            role,
            projectOrFocusArea: project,
            bio,
            skills,
            status,
            avatarGradient,
            avatarUrl,
            email,
            links
        };
    }

    function createLinkIcons(member) {
        const icons = [
            { key: 'github', icon: 'fab fa-github', color: 'hover:text-gray-700', label: 'GitHub' },
            { key: 'linkedin', icon: 'fab fa-linkedin', color: 'hover:text-blue-600', label: 'LinkedIn' },
            { key: 'instagram', icon: 'fab fa-instagram', color: 'hover:text-pink-500', label: 'Instagram' },
            { key: 'website', icon: 'fas fa-globe', color: 'hover:text-gray-700', label: 'Website' }
        ];

        return icons
            .filter(item => member.links[item.key])
            .map(item => `
                <a href="${escapeHtml(member.links[item.key])}" target="_blank" rel="noopener noreferrer"
                   class="text-black ${item.color} transition-colors" title="${item.label}">
                    <i class="${item.icon} text-xl"></i>
                </a>
            `).join('');
    }

    function getFallbackMembers() {
        if (!Array.isArray(global.membersData?.members)) {
            return [];
        }
        return global.membersData.members.map(mapMemberData);
    }

    function getMembersToRender() {
        if (apiMembers.length) {
            return apiMembers;
        }
        return getFallbackMembers();
    }

    function renderMembers() {
        const membersContainer = global.document?.getElementById('members-grid');
        if (!membersContainer) return;

        const members = getMembersToRender();
        membersContainer.innerHTML = '';

        members.forEach((member, index) => {
            const memberCard = document.createElement('div');
            memberCard.className = 'bg-white rounded-lg shadow-lg p-6 member-card animate-slideUp';
            memberCard.style.animationDelay = `${index * 0.08}s`;

            const hasAvatarImage = Boolean(member.avatarUrl);
            const avatarClass = hasAvatarImage
                ? 'bg-gray-200'
                : `bg-gradient-to-br ${member.avatarGradient}`;
            const avatarStyle = hasAvatarImage
                ? `style="background-image:url('${escapeHtml(member.avatarUrl)}'); background-size:cover; background-position:center;"`
                : '';
            const projectBadge = member.projectOrFocusArea
                ? `<span class="px-3 py-1 bg-black/5 text-black rounded-full text-xs uppercase tracking-widest mb-3">${escapeHtml(member.projectOrFocusArea)}</span>`
                : '';
            const skillsContent = member.skills.length
                ? member.skills.map(skill => `
                    <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">${escapeHtml(skill)}</span>
                  `).join('')
                : `<span class="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-xs">Add your skills</span>`;
            const linkIcons = createLinkIcons(member);

            memberCard.innerHTML = `
                <div class="flex flex-col items-center text-center">
                    <div class="relative mb-4">
                        <div class="w-24 h-24 ${avatarClass} rounded-full flex items-center justify-center text-white text-3xl font-bold border border-white shadow-lg" ${avatarStyle}>
                            ${hasAvatarImage ? '' : escapeHtml(member.initials)}
                        </div>
                        <span class="status-dot ${member.status === 'offline' ? 'offline' : ''}"></span>
                    </div>
                    <h3 class="text-xl font-heading mb-1">${escapeHtml(member.name)}</h3>
                    <p class="text-gray-600 text-sm mb-3">${escapeHtml(member.role)}</p>
                    ${projectBadge}
                    <div class="flex gap-2 mb-4 flex-wrap justify-center">
                        ${skillsContent}
                    </div>
                    ${member.bio ? `<p class="text-gray-600 text-sm mb-4 leading-relaxed">${escapeHtml(member.bio)}</p>` : ''}
                    ${linkIcons ? `<div class="flex gap-4">${linkIcons}</div>` : ''}
                </div>
            `;

            membersContainer.appendChild(memberCard);
        });
    }

    async function fetchMembersFromApi() {
        if (isFetching) return;
        const apiBase = global.API_BASE_URL || '';
        if (!apiBase) {
            return;
        }

        isFetching = true;
        try {
            const response = await fetch(`${apiBase.replace(/\/$/, '')}/users`);
            const payload = await response.json().catch(() => null);
            if (response.ok && Array.isArray(payload?.data)) {
                apiMembers = payload.data.map(user => mapMemberData({
                     ...user,
                     id: user.googleId, // Use googleId as id for backend users
                     name: user.name,
                     email: user.email,
                     avatarUrl: user.avatarUrl,
                     role: user.role,
                     projectOrFocusArea: user.projectOrFocusArea,
                     bio: user.bio,
                     skills: user.skills,
                     links: user.links,
                     status: user.isCheckedIn ? 'active' : 'offline'
                 }));
            } else {
                console.warn('[Members] Unexpected response when fetching users:', payload);
            }
        } catch (error) {
            console.warn('[Members] Failed to fetch users:', error);
        } finally {
            isFetching = false;
        }
    }

    async function loadMembers() {
        await fetchMembersFromApi();
        renderMembers();
    }

    global.renderMembers = renderMembers;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadMembers);
    } else {
        loadMembers();
    }

    global.addEventListener('cw-profile-change', loadMembers);
    global.addEventListener('storage', loadMembers);
})(typeof window !== 'undefined' ? window : this);
