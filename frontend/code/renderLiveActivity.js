// Helper function to get activity color classes
function getActivityColorClass(color) {
    const colorMap = {
        'blue': 'bg-blue-100 text-blue-700',
        'purple': 'bg-purple-100 text-purple-700',
        'indigo': 'bg-indigo-100 text-indigo-700',
        'pink': 'bg-pink-100 text-pink-700',
        'cyan': 'bg-cyan-100 text-cyan-700'
    };
    return colorMap[color] || 'bg-gray-100 text-gray-700';
}

// Render Live Activity Function
function renderLiveActivity() {
    // Render Stats
    const statsContainer = document.getElementById('live-stats-grid');
    if (statsContainer) {
        statsContainer.innerHTML = '';
        liveActivityData.stats.forEach((stat, index) => {
            const statCard = document.createElement('div');
            statCard.className = `bg-white rounded-lg shadow-lg p-4 text-center animate-slideUp`;
            statCard.style.animationDelay = `${index * 0.1}s`;
            
            const valueElement = stat.label === 'Active Now' 
                ? `<div class="text-3xl font-heading text-black mb-1" id="active-count">${stat.value}</div>`
                : `<div class="text-3xl font-heading text-black mb-1">${stat.value}</div>`;
            
            statCard.innerHTML = `
                ${valueElement}
                <div class="text-gray-600 text-sm">${stat.label}</div>
            `;
            
            statsContainer.appendChild(statCard);
        });
    }

    // Render Active Members
    const activeMembersContainer = document.getElementById('active-members-grid');
    if (activeMembersContainer) {
        activeMembersContainer.innerHTML = '';
        liveActivityData.activeMembers.forEach((member, index) => {
            const memberCard = document.createElement('div');
            memberCard.className = `bg-gray-50 rounded-lg shadow-lg p-6 activity-card animate-slideUp border-l-4 border-green-500`;
            memberCard.style.animationDelay = `${index * 0.1}s`;

            memberCard.innerHTML = `
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center">
                        <div class="relative mr-4">
                            <div class="w-14 h-14 bg-gradient-to-br ${member.avatarGradient} rounded-full flex items-center justify-center text-white text-lg font-bold">
                                ${member.initials}
                            </div>
                            <span class="status-dot"></span>
                        </div>
                        <div>
                            <h3 class="font-heading text-xl">${member.name}</h3>
                            <p class="text-gray-600 text-sm">${member.role}</p>
                        </div>
                    </div>
                </div>
                <div class="mb-3">
                    <p class="text-sm text-gray-600 mb-2">
                        <i class="fas fa-project-diagram mr-2 text-black"></i>
                        Working on: ${member.project}
                    </p>
                    <p class="text-xs text-gray-500">
                        <i class="far fa-clock mr-2"></i>
                        Active for ${member.activeDuration}
                    </p>
                </div>
                <div class="flex gap-2">
                    <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">Active</span>
                    <span class="px-3 py-1 ${getActivityColorClass(member.activityColor)} rounded-full text-xs">${member.activityType}</span>
                </div>
            `;

            activeMembersContainer.appendChild(memberCard);
        });
    }

    // Render Recent Activities
    const activitiesContainer = document.getElementById('activities-container');
    if (activitiesContainer) {
        activitiesContainer.innerHTML = '';
        liveActivityData.recentActivities.forEach((activity, index) => {
            const activityCard = document.createElement('div');
            activityCard.className = `bg-white rounded-lg shadow-lg p-6 activity-card animate-slideUp`;
            activityCard.style.animationDelay = `${index * 0.1}s`;

            activityCard.innerHTML = `
                <div class="flex items-start">
                    <div class="w-12 h-12 bg-gradient-to-br ${activity.avatarGradient} rounded-full flex items-center justify-center text-white font-bold mr-4">
                        ${activity.initials}
                    </div>
                    <div class="flex-1">
                        <p class="text-gray-800">
                            <span class="font-semibold">${activity.memberName}</span> ${activity.action}
                        </p>
                        <p class="text-gray-500 text-sm mt-1">
                            <i class="far fa-clock mr-2"></i>
                            ${activity.timeAgo}
                        </p>
                    </div>
                </div>
            `;

            activitiesContainer.appendChild(activityCard);
        });
    }
}

// Simulate real-time updates
function updateLiveStats() {
    const activeCountElement = document.getElementById('active-count');
    if (activeCountElement) {
        const currentCount = parseInt(activeCountElement.textContent) || liveActivityData.stats[0].value;
        const variation = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
        const newCount = Math.max(8, Math.min(15, currentCount + variation));
        activeCountElement.textContent = newCount;
    }
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        renderLiveActivity();
        // Update stats every 10 seconds
        setInterval(updateLiveStats, 10000);
    });
} else {
    renderLiveActivity();
    setInterval(updateLiveStats, 10000);
}

