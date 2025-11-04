// Render Members Function
function renderMembers() {
    const membersContainer = document.getElementById('members-grid');
    if (!membersContainer) return;

    membersContainer.innerHTML = '';

    membersData.members.forEach((member, index) => {
        const memberCard = document.createElement('div');
        memberCard.className = `bg-white rounded-lg shadow-lg p-6 member-card animate-slideUp`;
        memberCard.style.animationDelay = `${index * 0.1}s`;

        memberCard.innerHTML = `
            <div class="flex flex-col items-center text-center">
                <div class="relative mb-4">
                    <div class="w-24 h-24 bg-gradient-to-br ${member.avatarGradient} rounded-full flex items-center justify-center text-white text-3xl font-bold">
                        ${member.initials}
                    </div>
                    <span class="status-dot ${member.status === 'offline' ? 'offline' : ''}"></span>
                </div>
                <h3 class="text-xl font-heading mb-2">${member.name}</h3>
                <p class="text-gray-600 text-sm mb-4">${member.role}</p>
                <div class="flex gap-2 mb-4 flex-wrap justify-center">
                    ${member.skills.map(skill => `
                        <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">${skill}</span>
                    `).join('')}
                </div>
                <p class="text-gray-600 text-sm mb-4">${member.bio}</p>
                <div class="flex gap-4">
                    <a href="${member.github}" target="_blank" class="text-black hover:text-gray-600 transition-colors">
                        <i class="fab fa-github text-xl"></i>
                    </a>
                    <a href="${member.linkedin}" target="_blank" class="text-black hover:text-gray-600 transition-colors">
                        <i class="fab fa-linkedin text-xl"></i>
                    </a>
                    <a href="${member.instagram}" target="_blank" class="text-black hover:text-pink-500 transition-colors">
                        <i class="fab fa-instagram text-xl"></i>
                    </a>
                </div>
            </div>
        `;

        membersContainer.appendChild(memberCard);
    });
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderMembers);
} else {
    renderMembers();
}

