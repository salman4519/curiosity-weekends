// Render Achievements Function
function renderAchievements() {
    // Render Stats
    const statsContainer = document.getElementById('stats-grid');
    if (statsContainer) {
        statsContainer.innerHTML = '';
        achievementsData.stats.forEach((stat, index) => {
            const statCard = document.createElement('div');
            statCard.className = `bg-white rounded-lg shadow-lg p-6 text-center animate-slideUp`;
            statCard.style.animationDelay = `${index * 0.1}s`;
            
            statCard.innerHTML = `
                <div class="text-4xl font-heading text-black mb-2">${stat.value}</div>
                <div class="text-gray-600">${stat.label}</div>
            `;
            
            statsContainer.appendChild(statCard);
        });
    }

    // Render Recent Achievements
    const achievementsContainer = document.getElementById('achievements-grid');
    if (achievementsContainer) {
        achievementsContainer.innerHTML = '';
        achievementsData.recentAchievements.forEach((achievement, index) => {
            const achievementCard = document.createElement('div');
            achievementCard.className = `bg-gray-50 rounded-lg shadow-lg p-6 achievement-card animate-slideUp`;
            achievementCard.style.animationDelay = `${index * 0.1}s`;

            achievementCard.innerHTML = `
                <div class="flex items-start justify-between mb-4">
                    <div class="text-5xl text-black">
                        <i class="fas ${achievement.icon}"></i>
                    </div>
                    <span class="px-3 py-1 bg-black text-white rounded-full text-xs font-semibold">${achievement.year}</span>
                </div>
                <h3 class="text-2xl font-heading mb-3">${achievement.title}</h3>
                <p class="text-gray-600 mb-4">${achievement.description}</p>
                <div class="flex items-center text-sm text-gray-500">
                    <i class="fas fa-calendar mr-2"></i>
                    <span>${achievement.date}</span>
                </div>
            `;

            achievementsContainer.appendChild(achievementCard);
        });
    }

    // Render Milestones Timeline
    const timelineContainer = document.getElementById('timeline-container');
    if (timelineContainer) {
        timelineContainer.innerHTML = '';
        achievementsData.milestones.forEach((milestone, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = `flex items-start mb-8 animate-slideUp`;
            timelineItem.style.animationDelay = `${index * 0.1}s`;

            timelineItem.innerHTML = `
                <div class="flex-shrink-0 w-16 h-16 bg-black text-white rounded-full flex items-center justify-center font-heading text-xl">
                    ${milestone.year}
                </div>
                <div class="ml-6 flex-1">
                    <div class="bg-white rounded-lg shadow-lg p-6">
                        <h3 class="text-xl font-heading mb-2">${milestone.title}</h3>
                        <p class="text-gray-600">${milestone.description}</p>
                    </div>
                </div>
            `;

            timelineContainer.appendChild(timelineItem);
        });
    }
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderAchievements);
} else {
    renderAchievements();
}


