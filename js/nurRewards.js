// NūrON Garage Pro - NUR奖励系统

// NUR奖励规则（与mockData.js中的一致）
const NUR_REWARD_RULES = {
    COMPLETE_EQUIPMENT_SERVICE: 25,
    UPLOAD_WORK_ORDER: 10,
    SPARE_PART_VALIDATION: 5,
    CUSTOMER_5_STAR_REVIEW: 15,
    ON_TIME_DELIVERY: 8,
    CARBON_CREDIT_EARNED: 12,
    COMPLETE_TRAINING: 20,
    REFERRAL_BONUS: 50,
    MONTHLY_ACTIVITY: 100
};

// 奖励类型描述
const REWARD_DESCRIPTIONS = {
    en: {
        equipment_service: "Complete Equipment Service",
        work_order_upload: "Upload Work Order to Chain",
        parts_validation: "Validate Spare Part via NFC",
        customer_review: "Received 5-star Customer Review",
        on_time_delivery: "On-time Parts Delivery",
        carbon_credit: "Carbon Credit Earned",
        training: "Complete Training Module",
        referral: "Referral Bonus",
        monthly_activity: "Monthly Activity Bonus"
    },
    ar: {
        equipment_service: "إكمال خدمة المعدات",
        work_order_upload: "رفع أمر العمل إلى السلسلة",
        parts_validation: "التحقق من القطعة عبر NFC",
        customer_review: "تلقّى تقييم 5 نجوم من العميل",
        on_time_delivery: "توصيل القطع في الوقت المحدد",
        carbon_credit: "ربح رصيد كربون",
        training: "إكمال وحدة التدريب",
        referral: "مكافأة الإحالة",
        monthly_activity: "مكافأة النشاط الشهري"
    }
};

// 用户NUR钱包
class NURWallet {
    constructor(userId) {
        this.userId = userId;
        this.balance = 0;
        this.pendingRewards = [];
        this.transactionHistory = [];
        this.loadFromStorage();
    }
    
    // 从本地存储加载
    loadFromStorage() {
        const data = localStorage.getItem(`nur_wallet_${this.userId}`);
        if (data) {
            const parsed = JSON.parse(data);
            this.balance = parsed.balance || 0;
            this.pendingRewards = parsed.pendingRewards || [];
            this.transactionHistory = parsed.transactionHistory || [];
        }
    }
    
    // 保存到本地存储
    saveToStorage() {
        const data = {
            balance: this.balance,
            pendingRewards: this.pendingRewards,
            transactionHistory: this.transactionHistory,
            lastUpdated: new Date().toISOString()
        };
        localStorage.setItem(`nur_wallet_${this.userId}`, JSON.stringify(data));
    }
    
    // 添加奖励
    addReward(type, amount, description = '', metadata = {}) {
        const reward = {
            id: `REW_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            type: type,
            amount: amount,
            description: description || this.getRewardDescription(type),
            timestamp: new Date().toISOString(),
            metadata: metadata,
            status: 'pending',
            transactionHash: null
        };
        
        this.pendingRewards.push(reward);
        this.saveToStorage();
        
        // 触发UI更新
        this.notifyRewardAdded(reward);
        
        return reward;
    }
    
    // 领取奖励
    claimReward(rewardId) {
        const index = this.pendingRewards.findIndex(r => r.id === rewardId);
        if (index === -1) return null;
        
        const reward = this.pendingRewards[index];
        reward.status = 'claimed';
        reward.claimedAt = new Date().toISOString();
        reward.transactionHash = `0x${Math.random().toString(36).substr(2, 16)}${Math.random().toString(36).substr(2, 16)}`;
        
        // 添加到余额
        this.balance += reward.amount;
        
        // 添加到交易历史
        this.transactionHistory.unshift({
            type: 'reward_claim',
            amount: reward.amount,
            timestamp: reward.claimedAt,
            description: reward.description,
            transactionHash: reward.transactionHash
        });
        
        // 移除待处理
        this.pendingRewards.splice(index, 1);
        this.saveToStorage();
        
        // 触发UI更新
        this.notifyRewardClaimed(reward);
        
        return reward;
    }
    
    // 批量领取所有奖励
    claimAllRewards() {
        const claimed = [];
        const pendingCopy = [...this.pendingRewards];
        
        pendingCopy.forEach(reward => {
            const claimedReward = this.claimReward(reward.id);
            if (claimedReward) claimed.push(claimedReward);
        });
        
        return claimed;
    }
    
    // 获取奖励描述
    getRewardDescription(type) {
        const lang = window.currentLanguage || 'en';
        return REWARD_DESCRIPTIONS[lang][type] || type;
    }
    
    // 获取统计数据
    getStats() {
        const totalEarned = this.transactionHistory
            .filter(tx => tx.type === 'reward_claim')
            .reduce((sum, tx) => sum + tx.amount, 0);
        
        const monthlyEarned = this.transactionHistory
            .filter(tx => {
                if (tx.type !== 'reward_claim') return false;
                const txDate = new Date(tx.timestamp);
                const now = new Date();
                return txDate.getMonth() === now.getMonth() && 
                       txDate.getFullYear() === now.getFullYear();
            })
            .reduce((sum, tx) => sum + tx.amount, 0);
        
        return {
            balance: this.balance,
            pendingCount: this.pendingRewards.length,
            pendingAmount: this.pendingRewards.reduce((sum, r) => sum + r.amount, 0),
            totalEarned: totalEarned,
            monthlyEarned: monthlyEarned,
            transactionCount: this.transactionHistory.length
        };
    }
    
    // 获取奖励历史
    getRewardHistory(limit = 10) {
        return this.transactionHistory.slice(0, limit);
    }
    
    // 获取按类型统计
    getRewardsByType() {
        const stats = {};
        this.transactionHistory.forEach(tx => {
            if (tx.type === 'reward_claim') {
                const type = tx.description.split(':')[0] || 'other';
                stats[type] = (stats[type] || 0) + tx.amount;
            }
        });
        return stats;
    }
    
    // 通知UI奖励添加
    notifyRewardAdded(reward) {
        const event = new CustomEvent('nurRewardAdded', {
            detail: { reward, wallet: this }
        });
        document.dispatchEvent(event);
        
        // 显示通知
        this.showNotification('reward_added', reward);
    }
    
    // 通知UI奖励领取
    notifyRewardClaimed(reward) {
        const event = new CustomEvent('nurRewardClaimed', {
            detail: { reward, wallet: this }
        });
        document.dispatchEvent(event);
        
        // 显示通知
        this.showNotification('reward_claimed', reward);
    }
    
    // 显示通知
    showNotification(type, reward) {
        const lang = window.currentLanguage || 'en';
        let message = '';
        
        switch(type) {
            case 'reward_added':
                message = lang === 'ar' 
                    ? `🎉 حصلت على ${reward.amount} NUR! ${reward.description}`
                    : `🎉 Earned ${reward.amount} NUR! ${reward.description}`;
                break;
            case 'reward_claimed':
                message = lang === 'ar'
                    ? `✅ تمت المطالبة بـ ${reward.amount} NUR`
                    : `✅ Claimed ${reward.amount} NUR`;
                break;
        }
        
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = 'nur-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'reward_added' ? '🎉' : '✅'}</span>
                <span class="notification-text">${message}</span>
            </div>
        `;
        
        // 添加样式
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #d4af37, #e6c158);
            color: #2c3e50;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        // 自动移除
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// NUR奖励管理器
class NURRewardManager {
    constructor() {
        this.wallets = new Map();
        this.initialize();
    }
    
    // 初始化
    initialize() {
        // 监听用户切换
        document.addEventListener('userChanged', (e) => {
            this.setCurrentUser(e.detail.userId);
        });
        
        // 监听应用事件
        this.setupEventListeners();
        
        console.log('NUR Reward Manager initialized');
    }
    
    // 设置事件监听器
    setupEventListeners() {
        // 监听工单完成
        document.addEventListener('workOrderCompleted', (e) => {
            this.awardForWorkOrder(e.detail.orderId);
        });
        
        // 监听设备服务完成
        document.addEventListener('equipmentServiceCompleted', (e) => {
            this.awardForEquipmentService(e.detail.equipmentId);
        });
        
        // 监听备件验真
        document.addEventListener('partValidated', (e) => {
            this.awardForPartValidation(e.detail.partId);
        });
        
        // 监听客户评价
        document.addEventListener('customerReviewSubmitted', (e) => {
            if (e.detail.rating === 5) {
                this.awardForFiveStarReview(e.detail.orderId);
            }
        });
    }
    
    // 设置当前用户
    setCurrentUser(userId) {
        if (!this.wallets.has(userId)) {
            this.wallets.set(userId, new NURWallet(userId));
        }
        this.currentUserId = userId;
    }
    
    // 获取当前钱包
    getCurrentWallet() {
        if (!this.currentUserId) return null;
        return this.wallets.get(this.currentUserId);
    }
    
    // 为工单添加奖励
    awardForWorkOrder(orderId) {
        const wallet = this.getCurrentWallet();
        if (!wallet) return;
        
        const reward = wallet.addReward(
            'work_order_upload',
            NUR_REWARD_RULES.UPLOAD_WORK_ORDER,
            '',
            { orderId }
        );
        
        return reward;
    }
    
    // 为设备服务添加奖励
    awardForEquipmentService(equipmentId) {
        const wallet = this.getCurrentWallet();
        if (!wallet) return;
        
        const reward = wallet.addReward(
            'equipment_service',
            NUR_REWARD_RULES.COMPLETE_EQUIPMENT_SERVICE,
            '',
            { equipmentId }
        );
        
        return reward;
    }
    
    // 为备件验真添加奖励
    awardForPartValidation(partId) {
        const wallet = this.getCurrentWallet();
        if (!wallet) return;
        
        const reward = wallet.addReward(
            'parts_validation',
            NUR_REWARD_RULES.SPARE_PART_VALIDATION,
            '',
            { partId }
        );
        
        return reward;
    }
    
    // 为五星评价添加奖励
    awardForFiveStarReview(orderId) {
        const wallet = this.getCurrentWallet();
        if (!wallet) return;
        
        const reward = wallet.addReward(
            'customer_review',
            NUR_REWARD_RULES.CUSTOMER_5_STAR_REVIEW,
            '',
            { orderId }
        );
        
        return reward;
    }
    
    // 为按时交付添加奖励
    awardForOnTimeDelivery(orderId) {
        const wallet = this.getCurrentWallet();
        if (!wallet) return;
        
        const reward = wallet.addReward(
            'on_time_delivery',
            NUR_REWARD_RULES.ON_TIME_DELIVERY,
            '',
            { orderId }
        );
        
        return reward;
    }
    
    // 为碳积分添加奖励
    awardForCarbonCredit(amount, source) {
        const wallet = this.getCurrentWallet();
        if (!wallet) return;
        
        const reward = wallet.addReward(
            'carbon_credit',
            NUR_REWARD_RULES.CARBON_CREDIT_EARNED * amount,
            `Carbon Credit: ${source}`,
            { amount, source }
        );
        
        return reward;
    }
    
    // 手动添加奖励（管理员功能）
    awardManual(userId, type, amount, description) {
        if (!this.wallets.has(userId)) {
            this.wallets.set(userId, new NURWallet(userId));
        }
        
        const wallet = this.wallets.get(userId);
        const reward = wallet.addReward(type, amount, description);
        
        return reward;
    }
    
    // 获取排行榜
    getLeaderboard(limit = 10) {
        const entries = [];
        
        this.wallets.forEach((wallet, userId) => {
            const stats = wallet.getStats();
            entries.push({
                userId,
                balance: wallet.balance,
                totalEarned: stats.totalEarned,
                pendingAmount: stats.pendingAmount
            });
        });
        
        // 按余额排序
        entries.sort((a, b) => b.balance - a.balance);
        
        return entries.slice(0, limit);
    }
    
    // 更新UI显示
    updateUI() {
        const wallet = this.getCurrentWallet();
        if (!wallet) return;
        
        // 更新余额显示
        const balanceElements = document.querySelectorAll('.nur-balance, .credits-badge');
        balanceElements.forEach(el => {
            if (el.classList.contains('credits-badge')) {
                el.textContent = `NUR: ${wallet.balance.toLocaleString()}`;
            } else {
                el.textContent = wallet.balance.toLocaleString();
            }
        });
        
        // 更新统计数据
        const stats = wallet.getStats();
        const statsElements = {
            'pending-rewards-count': stats.pendingCount,
            'pending-rewards-amount': stats.pendingAmount,
            'total-earned': stats.totalEarned,
            'monthly-earned': stats.monthlyEarned
        };
        
        Object.entries(statsElements).forEach(([className, value]) => {
            const elements = document.querySelectorAll(`.${className}`);
            elements.forEach(el => {
                el.textContent = value.toLocaleString();
            });
        });
        
        // 更新奖励历史列表
        this.updateRewardHistoryUI();
    }
    
    // 更新奖励历史UI
    updateRewardHistoryUI() {
        const wallet = this.getCurrentWallet();
        if (!wallet) return;
        
        const history = wallet.getRewardHistory(5);
        const container = document.getElementById('rewardHistoryList');
        if (!container) return;
        
        container.innerHTML = '';
        
        history.forEach(tx => {
            const item = document.createElement('div');
            item.className = 'reward-history-item';
            item.innerHTML = `
                <div class="reward-history-type">${tx.description}</div>
                <div class="reward-history-amount">+${tx.amount} NUR</div>
                <div class="reward-history-time">${window.formatDate ? window.formatDate(tx.timestamp) : tx.timestamp}</div>
            `;
            container.appendChild(item);
        });
    }
}

// 初始化NUR奖励系统
function initNURRewards() {
    // 创建全局管理器
    window.nurRewardManager = new NURRewardManager();
    
    // 设置当前用户（从模拟数据）
    if (window.mockData) {
        const currentUser = window.getMockData.getCurrentUser();
        if (currentUser) {
            window.nurRewardManager.setCurrentUser(currentUser.id);
        }
    }
    
    // 添加CSS动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .reward-history-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px;
            background: #f8f9fa;
            border-radius: 8px;
            margin-bottom: 8px;
        }
        
        .reward-history-type {
            flex: 1;
            font-weight: 500;
        }
        
        .reward-history-amount {
            color: #d4af37;
            font-weight: bold;
            margin: 0 12px;
        }
        
        .reward-history-time {
            color: #7f8c8d;
            font-size: 0.9rem;
        }
        
        .nur-stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
            margin: 20px 0;
        }
        
        .nur-stat-card {
            background: white;
            border-radius: 12px;
            padding: 20px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            text-align: center;
        }
        
        .nur-stat-value {
            font-size: 2rem;
            font-weight: bold;
            color: #d4af37;
            margin: 10px 0;
        }
        
        .nur-stat-label {
            color: #7f8c8d;
            font-size: 0.9rem;
        }
    `;
    document.head.appendChild(style);
    
    console.log('NUR Reward System initialized');
}

// 在DOM加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNURRewards);
} else {
    initNURRewards();
}

// 导出到全局作用域
if (typeof window !== 'undefined') {
    window.NUR_REWARD_RULES = NUR_REWARD_RULES;
    window.REWARD_DESCRIPTIONS = REWARD_DESCRIPTIONS;
    window.NURWallet = NURWallet;
    window.NURRewardManager = NURRewardManager;
    window.initNURRewards = initNURRewards;
}