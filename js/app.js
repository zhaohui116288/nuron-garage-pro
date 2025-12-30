 // NūrON Garage Pro - 主应用程序逻辑

class NURApp {
    constructor() {
        this.currentView = 'dashboard';
        this.initialized = false;
        this.nurSystemReady = false;
        this.init();
    }
    
    async init() {
        console.log('NūrON Garage Pro - 应用程序初始化');
        
        try {
            // 等待DOM加载
            await this.waitForDOM();
            
            // 等待语言系统初始化
            await this.waitForLanguageSystem();
            
            // 初始化所有模块
            this.initViews();
            this.initEventListeners();
            this.loadMockData();
            this.initNURDemo();
            this.initPWA();
            
            // 初始渲染
            this.renderDashboard();
            
            this.initialized = true;
            console.log('应用程序初始化完成');
            
            // 显示欢迎消息
            this.showWelcomeMessage();
            
        } catch (error) {
            console.error('应用程序初始化失败:', error);
            this.showErrorMessage('应用程序初始化失败，请刷新页面重试');
        }
    }
    
    waitForDOM() {
        return new Promise(resolve => {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', resolve);
            } else {
                resolve();
            }
        });
    }
    
    waitForLanguageSystem() {
        return new Promise(resolve => {
            // 检查语言系统是否已加载
            const checkLanguageSystem = () => {
                if (window.translations && window.initLanguage) {
                    resolve();
                } else {
                    setTimeout(checkLanguageSystem, 100);
                }
            };
            checkLanguageSystem();
        });
    }
    
    initViews() {
        // 初始化视图切换
        this.views = {
            dashboard: document.getElementById('dashboardView'),
            workOrders: document.getElementById('workOrdersView'),
            supplyChain: document.getElementById('supplyChainView'),
            leasing: document.getElementById('leasingView'),
            payments: document.getElementById('paymentsView'),
            nodes: document.getElementById('nodesView')
        };
        
        // 初始化导航按钮
        this.navButtons = document.querySelectorAll('.nav-btn');
        
        console.log('视图初始化完成');
    }
    
    initEventListeners() {
        console.log('初始化事件监听器...');
        
        // 导航切换
        this.navButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.currentTarget.dataset.view;
                this.switchView(view);
            });
        });
        
        // 语言切换器
        const enBtn = document.getElementById('lang-en');
        const arBtn = document.getElementById('lang-ar');
        const zhBtn = document.getElementById('lang-zh');
        
        if (enBtn) enBtn.addEventListener('click', () => {
            if (window.setLanguage) window.setLanguage('en');
            this.onLanguageChanged();
        });
        if (arBtn) arBtn.addEventListener('click', () => {
            if (window.setLanguage) window.setLanguage('ar');
            this.onLanguageChanged();
        });
        if (zhBtn) zhBtn.addEventListener('click', () => {
            if (window.setLanguage) window.setLanguage('zh');
            this.onLanguageChanged();
        });
        
        // FAB按钮
        const fab = document.getElementById('mainFab');
        if (fab) {
            fab.addEventListener('click', () => this.showQuickActions());
        }
        
        // 扫描VIN按钮
        const scanBtn = document.getElementById('scanVinBtn');
        if (scanBtn) {
            scanBtn.addEventListener('click', () => this.scanVINDemo());
        }
        
        // 新建工单按钮（在工单管理页面）
        const newOrderBtn = document.getElementById('newWorkOrderBtn');
        if (newOrderBtn) {
            newOrderBtn.addEventListener('click', () => this.showNewOrderModal());
        }
        
        // 安装应用按钮
        const installBtn = document.getElementById('installApp');
        if (installBtn) {
            installBtn.addEventListener('click', () => this.installPWA());
        }
        
        // 稍后按钮
        const cancelInstall = document.getElementById('cancelInstall');
        if (cancelInstall) {
            cancelInstall.addEventListener('click', () => {
                document.getElementById('installPrompt').classList.remove('show');
            });
        }
        
        // 监听语言变化
        document.addEventListener('languageChanged', () => {
            this.onLanguageChanged();
        });
        
        console.log('事件监听器初始化完成');
    }
    
    onLanguageChanged() {
        // 重新渲染当前视图
        this.refreshCurrentView();
        
        // 更新NUR系统
        if (this.nurSystemReady) {
            this.updateNURStats();
            this.updateRewardsList();
        }
    }
    
    refreshCurrentView() {
        switch(this.currentView) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'workOrders':
                this.renderWorkOrders();
                break;
            case 'supplyChain':
                this.renderSupplyChain();
                break;
            case 'leasing':
                this.renderLeasing();
                break;
            case 'payments':
                this.renderPayments();
                break;
            case 'nodes':
                this.renderNodes();
                break;
        }
    }
    
    switchView(viewName) {
        if (!this.views[viewName]) {
            console.error('视图不存在:', viewName);
            return;
        }
        
        console.log('切换到视图:', viewName);
        
        // 更新导航按钮
        this.navButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === viewName);
        });
        
        // 切换视图
        Object.values(this.views).forEach(view => {
            if (view) view.classList.remove('active');
        });
        
        this.views[viewName].classList.add('active');
        this.currentView = viewName;
        
        // 渲染对应视图
        switch(viewName) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'workOrders':
                this.renderWorkOrders();
                break;
            case 'supplyChain':
                this.renderSupplyChain();
                break;
            case 'leasing':
                this.renderLeasing();
                break;
            case 'payments':
                this.renderPayments();
                break;
            case 'nodes':
                this.renderNodes();
                break;
        }
    }
    
    loadMockData() {
        // 加载模拟数据
        if (window.mockData && window.getMockData) {
            console.log('模拟数据已加载:', window.mockData.workOrders.length + '个工单');
        } else {
            console.warn('模拟数据未加载');
            this.showWarningMessage('演示数据加载中...');
        }
    }
    
    // ==================== NUR奖励系统演示 ====================
    initNURDemo() {
        console.log('初始化NUR奖励演示系统');
        
        try {
            // 确保NUR系统已初始化
            if (!this.ensureNURSystemInitialized()) {
                console.warn('NUR系统初始化失败，将在需要时重试');
                return;
            }
            
            // 创建演示按钮
            this.createNURDemoUI();
            
            // 监听奖励事件
            document.addEventListener('nurRewardAdded', (e) => {
                console.log('🎉 NUR奖励添加:', e.detail.reward);
                this.showNURNotification(e.detail.reward);
                this.updateNURStats();
            });
            
            document.addEventListener('nurRewardClaimed', (e) => {
                console.log('✅ NUR奖励领取:', e.detail.reward);
                this.updateNURStats();
            });
            
            // 初始更新
            this.updateNURStats();
            this.updateRewardsList();
            
            this.nurSystemReady = true;
            console.log('NUR演示系统初始化完成');
            
        } catch (error) {
            console.error('NUR演示系统初始化失败:', error);
            this.showErrorMessage('NUR奖励系统初始化失败');
        }
    }
    
    ensureNURSystemInitialized() {
        if (window.nurRewardManager) {
            return true;
        }
        
        console.log('NUR奖励系统未初始化，正在初始化...');
        
        // 如果window.initNURRewards存在，调用它
        if (typeof window.initNURRewards === 'function') {
            try {
                window.initNURRewards();
            } catch (error) {
                console.error('调用initNURRewards失败:', error);
            }
        }
        
        // 如果还没有，尝试手动初始化
        if (!window.nurRewardManager && window.NURRewardManager) {
            try {
                window.nurRewardManager = new window.NURRewardManager();
                console.log('手动创建NUR奖励管理器成功');
                
                // 设置当前用户
                if (window.mockData && window.getMockData) {
                    const currentUser = window.getMockData.getCurrentUser();
                    if (currentUser) {
                        window.nurRewardManager.setCurrentUser(currentUser.id);
                        console.log('设置当前用户:', currentUser.id);
                    }
                }
            } catch (error) {
                console.error('手动初始化NUR系统失败:', error);
                return false;
            }
        }
        
        if (!window.nurRewardManager) {
            console.error('NUR奖励系统初始化失败');
            return false;
        }
        
        return true;
    }
    
    createNURDemoUI() {
        // 在仪表板添加NUR演示控制台
        const dashboard = document.getElementById('dashboardView');
        if (!dashboard) {
            console.error('找不到仪表板容器');
            return;
        }
        
        // 检查是否已经存在演示面板
        if (document.querySelector('.nur-demo-panel')) {
            console.log('NUR演示面板已存在，跳过创建');
            return;
        }
        
        const nurDemoHTML = `
            <div class="section-card nur-demo-panel">
                <div class="section-header">
                    <h3 data-i18n="nur_demo">NUR奖励系统演示</h3>
                </div>
                <div class="nur-demo-controls">
                    <div class="demo-buttons">
                        <button class="btn-primary nur-demo-btn" data-action="completeWorkOrder">
                            <i class="fas fa-wrench"></i>
                            <span data-i18n="demo_complete_order">完成工单 (+10 NUR)</span>
                        </button>
                        <button class="btn-primary nur-demo-btn" data-action="equipmentService">
                            <i class="fas fa-tools"></i>
                            <span data-i18n="demo_equipment_service">设备服务 (+25 NUR)</span>
                        </button>
                        <button class="btn-primary nur-demo-btn" data-action="validatePart">
                            <i class="fas fa-mobile-alt"></i>
                            <span data-i18n="demo_validate_part">验真备件 (+5 NUR)</span>
                        </button>
                        <button class="btn-primary nur-demo-btn" data-action="fiveStarReview">
                            <i class="fas fa-star"></i>
                            <span data-i18n="demo_five_star">五星评价 (+15 NUR)</span>
                        </button>
                        <button class="btn-primary nur-demo-btn" data-action="claimAll">
                            <i class="fas fa-coins"></i>
                            <span data-i18n="demo_claim_all">领取所有奖励</span>
                        </button>
                    </div>
                    
                    <div class="nur-stats-grid">
                        <div class="nur-stat-card">
                            <div class="nur-stat-label" data-i18n="nur_balance">NUR余额</div>
                            <div class="nur-stat-value" id="nurBalance">0</div>
                        </div>
                        <div class="nur-stat-card">
                            <div class="nur-stat-label" data-i18n="pending_rewards">待领取奖励</div>
                            <div class="nur-stat-value" id="pendingRewards">0</div>
                        </div>
                        <div class="nur-stat-card">
                            <div class="nur-stat-label" data-i18n="total_earned_demo">累计获得</div>
                            <div class="nur-stat-value" id="totalEarned">0</div>
                        </div>
                        <div class="nur-stat-card">
                            <div class="nur-stat-label" data-i18n="monthly_earned">本月获得</div>
                            <div class="nur-stat-value" id="monthlyEarned">0</div>
                        </div>
                    </div>
                    
                    <div class="recent-rewards">
                        <h4 data-i18n="recent_rewards">最近奖励</h4>
                        <div class="rewards-list" id="rewardsList">
                            <div class="empty-rewards">暂无奖励记录</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // 添加到仪表板
        dashboard.insertAdjacentHTML('beforeend', nurDemoHTML);
        
        // 添加演示按钮事件
        setTimeout(() => {
            const demoButtons = document.querySelectorAll('.nur-demo-btn');
            demoButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const action = e.currentTarget.dataset.action;
                    this.handleNURDemoAction(action);
                });
            });
            
            // 翻译新添加的元素
            if (window.translatePage) {
                window.translatePage();
            }
        }, 100);
        
        console.log('NUR演示面板创建完成');
    }
    
    handleNURDemoAction(action) {
        console.log('处理NUR演示动作:', action);
        
        // 确保NUR系统已初始化
        if (!this.ensureNURSystemInitialized()) {
            const lang = window.currentLanguage || 'en';
            const messages = {
                en: "NUR reward system is not initialized. Please refresh the page.",
                ar: "نظام مكافآت NUR غير مهيأ. يرجى تحديث الصفحة.",
                zh: "NUR奖励系统未初始化，请刷新页面重试。"
            };
            this.showErrorMessage(messages[lang] || messages.en);
            return;
        }
        
        const manager = window.nurRewardManager;
        if (!manager) {
            this.showErrorMessage('NUR reward manager not found');
            return;
        }
        
        const wallet = manager.getCurrentWallet();
        if (!wallet) {
            this.showErrorMessage('User wallet not found');
            return;
        }
        
        // 根据当前语言显示消息
        const lang = window.currentLanguage || 'en';
        const messages = {
            en: {
                completeWorkOrder: 'Work order completed! Earned +10 NUR reward',
                equipmentService: 'Equipment service completed! Earned +25 NUR reward',
                validatePart: 'Part validated! Earned +5 NUR reward',
                fiveStarReview: 'Received 5-star review! Earned +15 NUR reward',
                claimAll: (count, amount) => `Successfully claimed ${count} rewards, total ${amount} NUR`
            },
            ar: {
                completeWorkOrder: 'تم إكمال أمر العمل! ربحت +10 NUR',
                equipmentService: 'تمت خدمة المعدات! ربحت +25 NUR',
                validatePart: 'تم التحقق من القطعة! ربحت +5 NUR',
                fiveStarReview: 'تلقيت تقييم 5 نجوم! ربحت +15 NUR',
                claimAll: (count, amount) => `تمت المطالبة بـ ${count} مكافآت، إجمالي ${amount} NUR`
            },
            zh: {
                completeWorkOrder: '工单完成！获得 +10 NUR 奖励',
                equipmentService: '设备服务完成！获得 +25 NUR 奖励',
                validatePart: '备件验真成功！获得 +5 NUR 奖励',
                fiveStarReview: '收到五星评价！获得 +15 NUR 奖励',
                claimAll: (count, amount) => `成功领取 ${count} 个奖励，总计 ${amount} NUR`
            }
        };
        
        const msg = messages[lang] || messages.en;
        
        try {
            switch(action) {
                case 'completeWorkOrder':
                    const orderId = `WO${Date.now()}`;
                    const workOrderReward = wallet.addReward(
                        'work_order_upload',
                        window.NUR_REWARD_RULES ? window.NUR_REWARD_RULES.UPLOAD_WORK_ORDER : 10,
                        lang === 'zh' ? '完成维修工单' : 
                        lang === 'ar' ? 'إكمال أمر العمل' : 'Complete work order',
                        { orderId }
                    );
                    console.log('工单完成奖励:', workOrderReward);
                    this.showSuccessMessage(msg.completeWorkOrder);
                    break;
                    
                case 'equipmentService':
                    const equipmentReward = wallet.addReward(
                        'equipment_service',
                        window.NUR_REWARD_RULES ? window.NUR_REWARD_RULES.COMPLETE_EQUIPMENT_SERVICE : 25,
                        lang === 'zh' ? '完成EV诊断仪维护' :
                        lang === 'ar' ? 'إكمال صيانة مشخّص EV' : 'Complete EV diagnostic maintenance',
                        { equipmentId: 'EQP001' }
                    );
                    console.log('设备服务奖励:', equipmentReward);
                    this.showSuccessMessage(msg.equipmentService);
                    break;
                    
                case 'validatePart':
                    const partReward = wallet.addReward(
                        'parts_validation',
                        window.NUR_REWARD_RULES ? window.NUR_REWARD_RULES.SPARE_PART_VALIDATION : 5,
                        lang === 'zh' ? 'NFC验证特斯拉充电模块' :
                        lang === 'ar' ? 'التحقق من وحدة شحن تسلا بـ NFC' : 'NFC validate Tesla charging module',
                        { partId: 'PART001' }
                    );
                    console.log('备件验真奖励:', partReward);
                    this.showSuccessMessage(msg.validatePart);
                    break;
                    
                case 'fiveStarReview':
                    const reviewReward = wallet.addReward(
                        'customer_review',
                        window.NUR_REWARD_RULES ? window.NUR_REWARD_RULES.CUSTOMER_5_STAR_REVIEW : 15,
                        lang === 'zh' ? '收到客户五星评价' :
                        lang === 'ar' ? 'تلقى تقييم 5 نجوم من العميل' : 'Received customer 5-star review',
                        { orderId: 'WO2024003' }
                    );
                    console.log('五星评价奖励:', reviewReward);
                    this.showSuccessMessage(msg.fiveStarReview);
                    break;
                    
                case 'claimAll':
                    const claimed = wallet.claimAllRewards();
                    console.log('领取所有奖励:', claimed);
                    this.showSuccessMessage(msg.claimAll(claimed.length, claimed.reduce((sum, r) => sum + r.amount, 0)));
                    break;
                    
                default:
                    console.warn('未知的演示动作:', action);
                    return;
            }
            
            // 更新UI
            this.updateNURStats();
            this.updateRewardsList();
            
        } catch (error) {
            console.error('处理NUR演示动作失败:', error);
            this.showErrorMessage('操作失败: ' + error.message);
        }
    }
    
    updateNURStats() {
        const manager = window.nurRewardManager;
        if (!manager) {
            console.warn('NUR管理器不存在，无法更新统计');
            return;
        }
        
        const wallet = manager.getCurrentWallet();
        if (!wallet) {
            console.warn('用户钱包不存在，无法更新统计');
            return;
        }
        
        const stats = wallet.getStats ? wallet.getStats() : {
            balance: 1250,
            pendingCount: 3,
            pendingAmount: 50,
            totalEarned: 2540,
            monthlyEarned: 850,
            transactionCount: 15
        };
        
        // 更新统计显示
        const balanceEl = document.getElementById('nurBalance');
        const pendingEl = document.getElementById('pendingRewards');
        const totalEl = document.getElementById('totalEarned');
        const monthlyEl = document.getElementById('monthlyEarned');
        
        if (balanceEl) balanceEl.textContent = stats.balance.toLocaleString();
        if (pendingEl) pendingEl.textContent = stats.pendingAmount.toLocaleString();
        if (totalEl) totalEl.textContent = stats.totalEarned.toLocaleString();
        if (monthlyEl) monthlyEl.textContent = stats.monthlyEarned.toLocaleString();
        
        // 更新用户界面的NUR徽章
        const badge = document.querySelector('.credits-badge');
        if (badge) {
            badge.innerHTML = `<i class="fas fa-coins"></i> NUR: ${stats.balance.toLocaleString()}`;
        }
        
        console.log('NUR统计已更新');
    }
    
    updateRewardsList() {
        const manager = window.nurRewardManager;
        if (!manager) return;
        
        const wallet = manager.getCurrentWallet();
        if (!wallet) return;
        
        const rewardsList = document.getElementById('rewardsList');
        if (!rewardsList) return;
        
        // 获取最近的奖励
        let allRewards = [];
        
        if (wallet.pendingRewards && wallet.transactionHistory) {
            allRewards = [
                ...wallet.pendingRewards.map(r => ({...r, status: 'pending'})),
                ...wallet.transactionHistory
                    .filter(tx => tx.type === 'reward_claim')
                    .map(tx => ({
                        ...tx,
                        status: 'claimed',
                        amount: tx.amount,
                        description: tx.description
                    }))
            ].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
             .slice(0, 5);
        } else {
            // 使用模拟数据
            allRewards = [
                {
                    id: 'REW001',
                    description: '完成工单 WO2024001',
                    amount: 10,
                    timestamp: new Date(Date.now() - 3600000).toISOString(),
                    status: 'claimed'
                },
                {
                    id: 'REW002',
                    description: '设备维护服务',
                    amount: 25,
                    timestamp: new Date(Date.now() - 7200000).toISOString(),
                    status: 'claimed'
                },
                {
                    id: 'REW003',
                    description: '备件验真',
                    amount: 5,
                    timestamp: new Date(Date.now() - 10800000).toISOString(),
                    status: 'pending'
                }
            ];
        }
        
        if (allRewards.length === 0) {
            rewardsList.innerHTML = '<div class="empty-rewards">暂无奖励记录</div>';
            return;
        }
        
        rewardsList.innerHTML = '';
        
        allRewards.forEach(reward => {
            const item = document.createElement('div');
            item.className = `reward-item ${reward.status}`;
            
            const icon = reward.status === 'pending' ? 
                '<i class="fas fa-clock"></i>' : 
                '<i class="fas fa-check-circle"></i>';
            
            const statusText = reward.status === 'pending' ? 
                (window.currentLanguage === 'zh' ? '待领取' : 
                 window.currentLanguage === 'ar' ? 'معلق' : 'Pending') : 
                (window.currentLanguage === 'zh' ? '已领取' : 
                 window.currentLanguage === 'ar' ? 'محصل' : 'Claimed');
            
            const amountColor = reward.status === 'pending' ? '#f39c12' : '#27ae60';
            
            item.innerHTML = `
                <div class="reward-item-content">
                    <div class="reward-icon">${icon}</div>
                    <div class="reward-details">
                        <div class="reward-description">${reward.description}</div>
                        <div class="reward-meta">
                            <span class="reward-time">${this.formatTime(reward.timestamp)}</span>
                            <span class="reward-status">${statusText}</span>
                        </div>
                    </div>
                    <div class="reward-amount" style="color: ${amountColor}">
                        <i class="fas fa-coins"></i> +${reward.amount} NUR
                    </div>
                </div>
            `;
            
            // 点击待领取奖励可以立即领取
            if (reward.status === 'pending' && reward.id && wallet.claimReward) {
                item.style.cursor = 'pointer';
                item.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const claimed = wallet.claimReward(reward.id);
                    if (claimed) {
                        this.updateRewardsList();
                        this.updateNURStats();
                    }
                });
            }
            
            rewardsList.appendChild(item);
        });
        
        console.log('奖励列表已更新，显示', allRewards.length, '个奖励');
    }
    
    showNURNotification(reward) {
        // 创建通知
        const notification = document.createElement('div');
        notification.className = 'nur-notification-demo';
        
        const lang = window.currentLanguage || 'en';
        const title = lang === 'zh' ? '获得NUR奖励！' : 
                     lang === 'ar' ? 'حصلت على مكافأة NUR!' : 'Earned NUR Reward!';
        
        notification.innerHTML = `
            <div class="notification-header">
                <span class="notification-icon"><i class="fas fa-award"></i></span>
                <span class="notification-title">${title}</span>
            </div>
            <div class="notification-body">
                <p>${reward.description}</p>
                <p class="reward-amount-notif"><i class="fas fa-coins"></i> +${reward.amount} NUR</p>
            </div>
            <button class="notification-action">${lang === 'zh' ? '知道了' : lang === 'ar' ? 'حسناً' : 'Got it'}</button>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 12px;
            padding: 16px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.15);
            z-index: 10000;
            max-width: 300px;
            animation: slideInRight 0.3s ease;
            border-top: 4px solid #d4af37;
        `;
        
        document.body.appendChild(notification);
        
        // 添加关闭事件
        const closeBtn = notification.querySelector('.notification-action');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                if (notification.parentNode) {
                    notification.style.animation = 'slideOutRight 0.3s ease';
                    setTimeout(() => {
                        if (notification.parentNode) {
                            notification.parentNode.removeChild(notification);
                        }
                    }, 300);
                }
            });
        }
        
        // 自动移除
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }
        }, 5000);
        
        // 添加动画样式（如果不存在）
        if (!document.querySelector('#notification-animations')) {
            const style = document.createElement('style');
            style.id = 'notification-animations';
            style.textContent = `
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @keyframes slideOutRight {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
                
                .notification-header {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 12px;
                }
                
                .notification-icon {
                    font-size: 1.5rem;
                    color: #d4af37;
                }
                
                .notification-title {
                    font-weight: bold;
                    color: #2c3e50;
                }
                
                .notification-body p {
                    margin: 4px 0;
                    color: #7f8c8d;
                }
                
                .reward-amount-notif {
                    color: #d4af37;
                    font-weight: bold;
                    font-size: 1.2rem;
                }
                
                .notification-action {
                    width: 100%;
                    margin-top: 12px;
                    padding: 8px;
                    background: #1a5d1a;
                    color: white;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: 500;
                }
                
                .notification-action:hover {
                    background: #2e8b2e;
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // ==================== 工单创建演示 ====================
    showNewOrderModal() {
        const lang = window.currentLanguage || 'en';
        const title = lang === 'zh' ? '新建维修工单 - 备件选择演示' : 
                     lang === 'ar' ? 'أمر عمل إصلاح جديد - تجربة اختيار قطع الغيار' : 
                     'New Repair Work Order - Parts Selection Demo';
        
        // 车辆数据已预填
        const vehicleBrand = 'Tesla';
        const vehicleModel = 'Model Y';
        const vehicleVin = '5YJYGDEE5PF123456';
        const licensePlate = 'DXB-2024';
        const customerName = 'Ahmed Hassan';
        const customerPhone = '+971501234567';
        const issueDescription = lang === 'zh' ? '快充故障，充电速度缓慢' :
                               lang === 'ar' ? 'فشل الشحن السريع، بطء سرعة الشحن' :
                               'Fast charging failure, slow charging speed';
        
        // 备件选项
        const spareParts = [
            { id: 'PART001', name: lang === 'zh' ? '特斯拉充电控制器模块' : lang === 'ar' ? 'وحدة تحكم شحن تسلا' : 'Tesla Charging Controller', price: 1850 },
            { id: 'PART002', name: lang === 'zh' ? '高压线束' : lang === 'ar' ? 'حزمة كابلات الجهد العالي' : 'High Voltage Cable Harness', price: 850 },
            { id: 'PART003', name: lang === 'zh' ? '12V辅助电池' : lang === 'ar' ? 'بطارية مساعدة 12V' : '12V Auxiliary Battery', price: 450 },
            { id: 'PART004', name: lang === 'zh' ? '电池冷却液' : lang === 'ar' ? 'سائل تبريد البطارية' : 'Battery Coolant', price: 120 },
            { id: 'PART005', name: lang === 'zh' ? '充电端口' : lang === 'ar' ? 'منفذ الشحن' : 'Charging Port', price: 950 }
        ];
        
        let sparePartsOptions = '';
        spareParts.forEach(part => {
            sparePartsOptions += `
                <option value="${part.id}">${part.name} - ${part.price.toLocaleString()} AED</option>
            `;
        });
        
        const modalContent = `
            <div class="demo-info">
                <h4><i class="fas fa-info-circle"></i> ${lang === 'zh' ? '预填工单信息' : lang === 'ar' ? 'معلومات أمر العمل المسبقة' : 'Pre-filled Work Order Info'}</h4>
                <div class="info-row">
                    <span class="info-label"><i class="fas fa-car"></i> ${lang === 'zh' ? '车辆' : lang === 'ar' ? 'السيارة' : 'Vehicle'}:</span>
                    <span class="info-value">${vehicleBrand} ${vehicleModel} (${licensePlate})</span>
                </div>
                <div class="info-row">
                    <span class="info-label"><i class="fas fa-user"></i> ${lang === 'zh' ? '客户' : lang === 'ar' ? 'العميل' : 'Customer'}:</span>
                    <span class="info-value">${customerName}</span>
                </div>
                <div class="info-row">
                    <span class="info-label"><i class="fas fa-exclamation-triangle"></i> ${lang === 'zh' ? '问题' : lang === 'ar' ? 'المشكلة' : 'Issue'}:</span>
                    <span class="info-value">${issueDescription}</span>
                </div>
            </div>
            
            <div class="parts-demo">
                <h4><i class="fas fa-cogs"></i> ${lang === 'zh' ? '选择需要更换的备件' : lang === 'ar' ? 'اختر قطع الغيار التي تحتاج إلى استبدال' : 'Select Spare Parts to Replace'}</h4>
                
                <div class="part-item">
                    <select class="part-select" id="part1Select">
                        <option value="">${lang === 'zh' ? '-- 选择备件 --' : lang === 'ar' ? '-- اختر قطعة الغيار --' : '-- Select Part --'}</option>
                        ${sparePartsOptions}
                    </select>
                    <input type="number" class="quantity-input" id="part1Qty" value="1" min="1" max="10">
                </div>
                
                <button id="addMorePartsBtn" style="
                    background: transparent;
                    color: #1a5d1a;
                    border: 2px dashed #1a5d1a;
                    padding: 8px 15px;
                    border-radius: 6px;
                    cursor: pointer;
                    margin-top: 10px;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    width: 100%;
                    justify-content: center;
                ">
                    <i class="fas fa-plus"></i>
                    <span>${lang === 'zh' ? '添加更多备件' : lang === 'ar' ? 'إضافة المزيد من القطع' : 'Add More Parts'}</span>
                </button>
            </div>
            
            <div class="parts-summary">
                <h4 style="margin-top:0;"><i class="fas fa-calculator"></i> ${lang === 'zh' ? '费用估算' : lang === 'ar' ? 'تقدير التكلفة' : 'Cost Estimate'}</h4>
                
                <div id="selectedPartsList">
                    <div style="color:#7f8c8d; text-align:center; padding:20px;">
                        <i class="fas fa-box-open" style="font-size:2rem; margin-bottom:10px; display:block;"></i>
                        ${lang === 'zh' ? '尚未选择备件' : lang === 'ar' ? 'لم يتم اختيار قطع الغيار بعد' : 'No parts selected yet'}
                    </div>
                </div>
                
                <div class="cost-breakdown">
                    <div class="cost-row">
                        <span><i class="fas fa-user-hard-hat"></i> ${lang === 'zh' ? '人工费用' : lang === 'ar' ? 'تكلفة العمالة' : 'Labor Cost'}:</span>
                        <span id="laborCost">300 AED</span>
                    </div>
                    <div class="cost-row">
                        <span><i class="fas fa-cog"></i> ${lang === 'zh' ? '备件费用' : lang === 'ar' ? 'تكلفة القطع' : 'Parts Cost'}:</span>
                        <span id="partsCost">0 AED</span>
                    </div>
                    <div class="total-cost">
                        <span><i class="fas fa-file-invoice-dollar"></i> ${lang === 'zh' ? '预估总计' : lang === 'ar' ? 'الإجمالي المتوقع' : 'Estimated Total'}:</span>
                        <span id="totalCost">300 AED</span>
                    </div>
                </div>
            </div>
            
            <div id="workOrderPreview" style="display:none; margin-top:20px; padding:15px; background:#f5f1e6; border-radius:8px;">
                <h4 style="color:#1a5d1a;"><i class="fas fa-eye"></i> ${lang === 'zh' ? '工单预览' : lang === 'ar' ? 'معاينة أمر العمل' : 'Work Order Preview'}</h4>
                <div id="previewContent"></div>
            </div>
        `;
        
        this.showModal(title, modalContent, [
            {
                text: lang === 'zh' ? '取消' : lang === 'ar' ? 'إلغاء' : 'Cancel',
                action: 'close'
            },
            {
                text: lang === 'zh' ? '生成工单' : lang === 'ar' ? 'إنشاء أمر العمل' : 'Create Work Order',
                action: () => {
                    this.generateWorkOrderFromDemo(spareParts);
                    this.closeModal();
                },
                primary: true
            }
        ]);
        
        // 初始化模态框交互
        setTimeout(() => this.initWorkOrderModal(spareParts, lang), 100);
    }
    
    initWorkOrderModal(spareParts, lang) {
        // 为备件选择框添加事件
        const partSelect = document.getElementById('part1Select');
        const partQty = document.getElementById('part1Qty');
        const addMoreBtn = document.getElementById('addMorePartsBtn');
        
        if (partSelect) {
            partSelect.addEventListener('change', () => this.updateWorkOrderSummary(spareParts, lang));
        }
        
        if (partQty) {
            partQty.addEventListener('input', () => this.updateWorkOrderSummary(spareParts, lang));
        }
        
        if (addMoreBtn) {
            addMoreBtn.addEventListener('click', () => this.addMoreParts(spareParts, lang));
        }
        
        // 初始更新
        this.updateWorkOrderSummary(spareParts, lang);
    }
    
    updateWorkOrderSummary(spareParts, lang) {
        const selectedParts = [];
        let totalPartsCost = 0;
        
        // 查找所有选择的备件
        const selects = document.querySelectorAll('.part-select');
        selects.forEach((select, index) => {
            if (select.value) {
                const part = spareParts.find(p => p.id === select.value);
                const qtyInput = document.getElementById(`part${index + 1}Qty`);
                const quantity = qtyInput ? parseInt(qtyInput.value) || 1 : 1;
                
                if (part) {
                    const partCost = part.price * quantity;
                    totalPartsCost += partCost;
                    
                    selectedParts.push({
                        name: part.name,
                        quantity: quantity,
                        price: part.price,
                        total: partCost
                    });
                }
            }
        });
        
        // 更新费用显示
        const laborCost = 300;
        const totalCost = laborCost + totalPartsCost;
        
        const laborCostEl = document.getElementById('laborCost');
        const partsCostEl = document.getElementById('partsCost');
        const totalCostEl = document.getElementById('totalCost');
        const partsListEl = document.getElementById('selectedPartsList');
        
        if (laborCostEl) laborCostEl.textContent = laborCost.toLocaleString() + ' AED';
        if (partsCostEl) partsCostEl.textContent = totalPartsCost.toLocaleString() + ' AED';
        if (totalCostEl) totalCostEl.textContent = totalCost.toLocaleString() + ' AED';
        
        // 更新选择的备件列表
        if (partsListEl) {
            if (selectedParts.length > 0) {
                let html = '';
                selectedParts.forEach(part => {
                    html += `
                        <div class="cost-row" style="margin-bottom:8px; padding:8px; background:#f8f9fa; border-radius:6px;">
                            <span><i class="fas fa-cog"></i> ${part.name} ×${part.quantity}</span>
                            <span style="font-weight:bold;">${part.total.toLocaleString()} AED</span>
                        </div>
                    `;
                });
                partsListEl.innerHTML = html;
                
                // 显示工单预览
                this.showWorkOrderPreview(selectedParts, totalCost, lang);
            } else {
                partsListEl.innerHTML = `
                    <div style="color:#7f8c8d; text-align:center; padding:20px;">
                        <i class="fas fa-box-open" style="font-size:2rem; margin-bottom:10px; display:block;"></i>
                        ${lang === 'zh' ? '尚未选择备件' : lang === 'ar' ? 'لم يتم اختيار قطع الغيار بعد' : 'No parts selected yet'}
                    </div>
                `;
                const preview = document.getElementById('workOrderPreview');
                if (preview) preview.style.display = 'none';
            }
        }
    }
    
    addMoreParts(spareParts, lang) {
        const partsContainer = document.querySelector('.parts-demo');
        if (!partsContainer) return;
        
        const partCount = document.querySelectorAll('.part-item').length;
        const nextIndex = partCount + 1;
        
        // 创建备件选项
        let options = '<option value="">' + (lang === 'zh' ? '-- 选择备件 --' : lang === 'ar' ? '-- اختر قطعة الغيار --' : '-- Select Part --') + '</option>';
        spareParts.forEach(part => {
            options += `<option value="${part.id}">${part.name} - ${part.price.toLocaleString()} AED</option>`;
        });
        
        const newPart = document.createElement('div');
        newPart.className = 'part-item';
        newPart.innerHTML = `
            <select class="part-select" id="part${nextIndex}Select">
                ${options}
            </select>
            <input type="number" class="quantity-input" id="part${nextIndex}Qty" value="1" min="1" max="10">
            <button class="remove-part-btn" style="
                background: #e74c3c;
                color: white;
                border: none;
                border-radius: 4px;
                width: 30px;
                height: 30px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
            "><i class="fas fa-times"></i></button>
        `;
        
        // 在"添加更多"按钮前插入
        const addButton = document.getElementById('addMorePartsBtn');
        if (addButton) {
            partsContainer.insertBefore(newPart, addButton);
        }
        
        // 为新元素添加事件
        const newSelect = document.getElementById(`part${nextIndex}Select`);
        const newQty = document.getElementById(`part${nextIndex}Qty`);
        const removeBtn = newPart.querySelector('.remove-part-btn');
        
        if (newSelect) {
            newSelect.addEventListener('change', () => this.updateWorkOrderSummary(spareParts, lang));
        }
        
        if (newQty) {
            newQty.addEventListener('input', () => this.updateWorkOrderSummary(spareParts, lang));
        }
        
        if (removeBtn) {
            removeBtn.addEventListener('click', (e) => {
                const partItem = e.target.closest('.part-item');
                if (partItem && document.querySelectorAll('.part-item').length > 1) {
                    partItem.remove();
                    this.updateWorkOrderSummary(spareParts, lang);
                }
            });
        }
        
        this.updateWorkOrderSummary(spareParts, lang);
    }
    
    showWorkOrderPreview(selectedParts, totalCost, lang) {
        const preview = document.getElementById('workOrderPreview');
        const content = document.getElementById('previewContent');
        
        if (!preview || !content) return;
        
        let partsList = '';
        selectedParts.forEach(part => {
            partsList += `<li><i class="fas fa-check"></i> ${part.name} ×${part.quantity} - <strong>${part.total.toLocaleString()} AED</strong></li>`;
        });
        
        const html = `
            <div style="line-height:1.6;">
                <div><strong><i class="fas fa-hashtag"></i> ${lang === 'zh' ? '工单号' : lang === 'ar' ? 'رقم أمر العمل' : 'Work Order ID'}:</strong> WO${new Date().getTime().toString().slice(-6)}</div>
                <div><strong><i class="fas fa-car"></i> ${lang === 'zh' ? '车辆' : lang === 'ar' ? 'السيارة' : 'Vehicle'}:</strong> Tesla Model Y (DXB-2024)</div>
                <div><strong><i class="fas fa-user"></i> ${lang === 'zh' ? '客户' : lang === 'ar' ? 'العميل' : 'Customer'}:</strong> Ahmed Hassan</div>
                <div><strong><i class="fas fa-exclamation-triangle"></i> ${lang === 'zh' ? '问题' : lang === 'ar' ? 'المشكلة' : 'Issue'}:</strong> ${lang === 'zh' ? '快充故障' : lang === 'ar' ? 'فشل الشحن السريع' : 'Fast charging failure'}</div>
                <div><strong><i class="fas fa-cogs"></i> ${lang === 'zh' ? '更换备件' : lang === 'ar' ? 'قطع الغيار المستبدلة' : 'Replaced Parts'}:</strong></div>
                <ul style="margin:5px 0 10px 20px; color:#2c3e50;">
                    ${partsList}
                </ul>
                <div style="font-weight:bold; color:#1a5d1a; font-size:1.1rem; padding:10px; background:white; border-radius:6px; border-left:4px solid #d4af37;">
                    <i class="fas fa-file-invoice-dollar"></i> ${lang === 'zh' ? '预估总费用' : lang === 'ar' ? 'التكلفة الإجمالية المتوقعة' : 'Estimated Total Cost'}: <span style="font-size:1.2rem;">${totalCost.toLocaleString()} AED</span>
                </div>
                <div style="margin-top:10px; color:#d4af37; font-weight:bold; padding:8px; background:#fff8e1; border-radius:6px; border-left:3px solid #d4af37;">
                    <i class="fas fa-bolt"></i> ⚡ ${lang === 'zh' ? '完成工单可获得 +10 NUR 奖励' : lang === 'ar' ? 'إكمال أمر العمل يكسب +10 NUR' : 'Complete work order to earn +10 NUR'}
                </div>
            </div>
        `;
        
        content.innerHTML = html;
        preview.style.display = 'block';
    }
    
    generateWorkOrderFromDemo(spareParts) {
        const lang = window.currentLanguage || 'en';
        
        // 获取选择的备件
        const selects = document.querySelectorAll('.part-select');
        const selectedParts = [];
        
        selects.forEach((select, index) => {
            if (select.value) {
                const part = spareParts.find(p => p.id === select.value);
                const qtyInput = document.getElementById(`part${index + 1}Qty`);
                const quantity = qtyInput ? parseInt(qtyInput.value) || 1 : 1;
                
                if (part) {
                    selectedParts.push({
                        id: part.id,
                        name: part.name,
                        quantity: quantity,
                        price: part.price
                    });
                }
            }
        });
        
        if (selectedParts.length === 0) {
            const msg = lang === 'zh' ? '请至少选择一个备件' :
                        lang === 'ar' ? 'يرجى اختيار قطعة غيار واحدة على الأقل' :
                        'Please select at least one part';
            this.showErrorMessage(msg);
            return;
        }
        
        // 创建工单
        const workOrderId = 'WO' + new Date().getTime().toString().slice(-6);
        const totalParts = selectedParts.length;
        
        // 显示成功消息
        const successMsg = lang === 'zh' ? 
            `✅ 工单创建成功！\n\n工单号: ${workOrderId}\n车辆: Tesla Model Y (DXB-2024)\n客户: Ahmed Hassan\n更换备件: ${totalParts} 个\n\n获得 +10 NUR 奖励！` :
            lang === 'ar' ?
            `✅ تم إنشاء أمر العمل بنجاح!\n\nرقم أمر العمل: ${workOrderId}\nالسيارة: Tesla Model Y (DXB-2024)\nالعميل: أحمد حسن\nقطع الغيار: ${totalParts} قطع\n\nربحت +10 NUR!` :
            `✅ Work order created successfully!\n\nWork Order ID: ${workOrderId}\nVehicle: Tesla Model Y (DXB-2024)\nCustomer: Ahmed Hassan\nReplaced Parts: ${totalParts}\n\nEarned +10 NUR!`;
        
        this.showSuccessMessage(successMsg);
        
        // 添加NUR奖励
        if (this.ensureNURSystemInitialized()) {
            const manager = window.nurRewardManager;
            const wallet = manager?.getCurrentWallet();
            
            if (wallet && wallet.addReward) {
                const rewardDesc = lang === 'zh' ? `创建工单 ${workOrderId}，更换 ${totalParts} 个备件` :
                                 lang === 'ar' ? `إنشاء أمر العمل ${workOrderId}، استبدال ${totalParts} قطع` :
                                 `Created work order ${workOrderId}, replaced ${totalParts} parts`;
                
                wallet.addReward(
                    'work_order_upload',
                    window.NUR_REWARD_RULES ? window.NUR_REWARD_RULES.UPLOAD_WORK_ORDER : 10,
                    rewardDesc
                );
                
                // 如果有备件，添加额外奖励
                if (totalParts > 0) {
                    setTimeout(() => {
                        wallet.addReward(
                            'parts_validation',
                            window.NUR_REWARD_RULES ? window.NUR_REWARD_RULES.SPARE_PART_VALIDATION * totalParts : 5 * totalParts,
                            lang === 'zh' ? `为工单 ${workOrderId} 选择备件` :
                            lang === 'ar' ? `اختيار قطع الغيار لأمر العمل ${workOrderId}` :
                            `Selected parts for work order ${workOrderId}`
                        );
                        
                        this.updateNURStats();
                        this.updateRewardsList();
                    }, 500);
                }
                
                this.updateNURStats();
                this.updateRewardsList();
            }
        }
        
        // 刷新最近工单列表
        setTimeout(() => {
            this.renderRecentOrders();
        }, 1000);
    }
    
    // ==================== 仪表板视图 ====================
    renderDashboard() {
        console.log('渲染仪表板');
        
        this.renderRecentOrders();
        this.updateNURStats();
        this.updateRewardsList();
        
        // 确保NUR演示面板存在
        if (!document.querySelector('.nur-demo-panel')) {
            setTimeout(() => {
                this.createNURDemoUI();
            }, 500);
        }
    }
    
    renderRecentOrders() {
        const container = document.getElementById('recentOrdersList');
        if (!container) {
            console.warn('找不到最近工单容器');
            return;
        }
        
        if (!window.getMockData) {
            container.innerHTML = '<div class="loading">加载中...</div>';
            return;
        }
        
        const lang = window.currentLanguage || 'en';
        let orders = [];
        
        try {
            orders = window.getMockData.getRecentWorkOrders ? 
                window.getMockData.getRecentWorkOrders(3, lang) : 
                [];
        } catch (error) {
            console.error('获取最近工单失败:', error);
            orders = [];
        }
        
        container.innerHTML = '';
        
        if (orders.length === 0) {
            container.innerHTML = '<div class="empty-state">暂无工单</div>';
            return;
        }
        
        orders.forEach(order => {
            const orderElement = this.createOrderCard(order, lang);
            container.appendChild(orderElement);
        });
        
        console.log('最近工单已渲染:', orders.length, '个工单');
    }
    
    createOrderCard(order, lang = 'en') {
        const div = document.createElement('div');
        div.className = 'order-item';
        
        // 获取本地化数据
        let localizedOrder = order;
        if (window.getLocalizedOrderData) {
            localizedOrder = window.getLocalizedOrderData(order, lang);
        }
        
        // 状态翻译
        const statusMap = {
            'in_progress': { en: 'In Progress', ar: 'قيد التنفيذ', zh: '进行中' },
            'pending_payment': { en: 'Pending Payment', ar: 'في انتظار الدفع', zh: '待支付' },
            'completed': { en: 'Completed', ar: 'مكتمل', zh: '已完成' },
            'pending': { en: 'Pending', ar: 'معلق', zh: '待处理' },
            'waiting_parts': { en: 'Waiting Parts', ar: 'في انتظار القطع', zh: '等待备件' },
            'cancelled': { en: 'Cancelled', ar: 'ملغى', zh: '已取消' }
        };
        
        const statusText = statusMap[order.status]?.[lang] || order.status;
        const statusClass = 'status-' + order.status;
        
        // 获取翻译文本
        const customerText = window.getTranslation ? window.getTranslation('customer') || 'Customer' : 'Customer';
        const issueText = window.getTranslation ? window.getTranslation('issue') || 'Issue' : 'Issue';
        const costText = window.getTranslation ? window.getTranslation('estimated_cost') || 'Cost' : 'Cost';
        
        div.innerHTML = `
            <div class="order-header">
                <div class="order-vehicle">
                    <strong><i class="fas fa-car"></i> ${localizedOrder.vehicle?.brand || ''} ${localizedOrder.vehicle?.model || ''}</strong>
                    <small><i class="fas fa-id-card"></i> ${localizedOrder.vehicle?.licensePlate || ''}</small>
                </div>
                <div class="order-status ${statusClass}">${statusText}</div>
            </div>
            <div class="order-details">
                <div class="detail-item">
                    <span><i class="fas fa-user"></i> ${customerText}:</span>
                    <span class="detail-value">${localizedOrder.customerName || ''}</span>
                </div>
                <div class="detail-item">
                    <span><i class="fas fa-exclamation-triangle"></i> ${issueText}:</span>
                    <span class="detail-value">${typeof localizedOrder.issue === 'object' ? localizedOrder.issue[lang] || localizedOrder.issue.en : localizedOrder.issue}</span>
                </div>
                <div class="detail-item">
                    <span><i class="fas fa-money-bill-wave"></i> ${costText}:</span>
                    <span class="detail-value">${order.cost?.total || 0} ${order.cost?.currency || 'AED'}</span>
                </div>
                <div class="detail-item">
                    <span><i class="fas fa-coins"></i> NUR:</span>
                    <span class="detail-value" style="color: #d4af37; font-weight:bold;">+${order.nurReward || 0} NUR</span>
                </div>
            </div>
        `;
        
        return div;
    }
    
    // ==================== 其他视图 ====================
    renderWorkOrders() {
        const view = this.views.workOrders;
        if (!view) return;
        
        const lang = window.currentLanguage || 'en';
        const title = window.getTranslation ? window.getTranslation('workorders_title') || 'Work Orders' : 'Work Orders';
        const scanBtn = window.getTranslation ? window.getTranslation('btn_scan_vin') || 'Scan VIN' : 'Scan VIN';
        const newOrderBtn = window.getTranslation ? window.getTranslation('btn_new_order') || 'New Order' : 'New Order';
        
        view.innerHTML = `
            <div class="view-header">
                <h2><i class="fas fa-clipboard-list"></i> ${title}</h2>
                <div class="view-actions">
                    <button class="btn-outline" id="scanVinBtn">
                        <i class="fas fa-camera"></i>
                        <span>${scanBtn}</span>
                    </button>
                    <button class="btn-primary" id="newWorkOrderBtn">
                        <i class="fas fa-plus"></i>
                        <span>${newOrderBtn}</span>
                    </button>
                </div>
            </div>
            <div class="section-card">
                <h3><i class="fas fa-list"></i> ${lang === 'zh' ? '工单列表' : lang === 'ar' ? 'قائمة أوامر العمل' : 'Work Orders List'}</h3>
                <p>${lang === 'zh' ? '点击上方按钮创建新工单或扫描VIN码' : 
                    lang === 'ar' ? 'انقر على الأزرار أعلاه لإنشاء أمر عمل جديد أو مسح VIN' : 
                    'Click buttons above to create new work order or scan VIN'}</p>
                <div class="work-order-preview">
                    <div class="preview-item">
                        <strong><i class="fas fa-car"></i> Tesla Model Y</strong> - ${lang === 'zh' ? '进行中' : lang === 'ar' ? 'قيد التنفيذ' : 'In Progress'}
                    </div>
                    <div class="preview-item">
                        <strong><i class="fas fa-car"></i> BMW i4</strong> - ${lang === 'zh' ? '待支付' : lang === 'ar' ? 'في انتظار الدفع' : 'Pending Payment'}
                    </div>
                    <div class="preview-item">
                        <strong><i class="fas fa-car"></i> Nissan Leaf</strong> - ${lang === 'zh' ? '已完成' : lang === 'ar' ? 'مكتمل' : 'Completed'}
                    </div>
                </div>
            </div>
        `;
        
        // 重新绑定事件
        setTimeout(() => {
            const scanBtn = document.getElementById('scanVinBtn');
            const newOrderBtn = document.getElementById('newWorkOrderBtn');
            
            if (scanBtn) scanBtn.addEventListener('click', () => this.scanVINDemo());
            if (newOrderBtn) newOrderBtn.addEventListener('click', () => this.showNewOrderModal());
        }, 100);
    }
    
    renderSupplyChain() {
        const view = this.views.supplyChain;
        if (!view) return;
        
        const lang = window.currentLanguage || 'en';
        const title = window.getTranslation ? window.getTranslation('supply_chain') || 'Supply Chain' : 'Supply Chain';
        
        view.innerHTML = `
            <div class="view-header">
                <h2><i class="fas fa-truck-loading"></i> ${title}</h2>
            </div>
            <div class="section-card">
                <h3><i class="fas fa-vr-cardboard"></i> ${lang === 'zh' ? 'AR备件查看演示' : lang === 'ar' ? 'تجربة عرض قطع الغيار بـ AR' : 'AR Parts View Demo'}</h3>
                <p>${lang === 'zh' ? '点击下方按钮体验AR查看备件功能' : 
                    lang === 'ar' ? 'انقر على الزر أدناه لتجربة عرض قطع الغيار بـ AR' : 
                    'Click button below to experience AR parts view'}</p>
                <button class="btn-primary" id="arViewBtn">
                    <i class="fas fa-eye"></i>
                    <span>${lang === 'zh' ? 'AR查看特斯拉充电模块' : 
                           lang === 'ar' ? 'عرض وحدة شحن تسلا بـ AR' : 
                           'AR View Tesla Charging Module'}</span>
                </button>
                <div class="ar-preview" id="arPreview" style="display:none; margin-top:20px; padding:20px; background:#f8f9fa; border-radius:8px;">
                    <div class="ar-model">
                        <div class="model-placeholder" style="text-align:center; padding:40px; background:#e9ecef; border-radius:8px;">
                            <div style="font-size:3rem;"><i class="fas fa-battery-full"></i></div>
                            <p style="margin-top:10px;">${lang === 'zh' ? '3D模型加载中...' : 
                                                      lang === 'ar' ? 'جاري تحميل النموذج ثلاثي الأبعاد...' : 
                                                      '3D Model Loading...'}</p>
                        </div>
                    </div>
                    <p style="text-align:center; margin-top:15px;">
                        <i class="fas fa-qrcode"></i> 
                        ${lang === 'zh' ? '使用手机摄像头扫描二维码查看AR模型' : 
                         lang === 'ar' ? 'استخدم كاميرا الهاتف لمسح رمز QR لعرض النموذج بـ AR' : 
                         'Use phone camera to scan QR code for AR model'}
                    </p>
                </div>
            </div>
        `;
        
        // 添加AR演示
        setTimeout(() => {
            const arBtn = document.getElementById('arViewBtn');
            if (arBtn) {
                arBtn.addEventListener('click', () => {
                    const preview = document.getElementById('arPreview');
                    if (preview) {
                        preview.style.display = 'block';
                        const msg = lang === 'zh' ? '演示：AR查看功能已激活\n在移动设备上可看到3D模型' :
                                    lang === 'ar' ? 'تجربة: تم تفعيل وظيفة العرض بـ AR\nيمكن رؤية النموذج ثلاثي الأبعاد على الأجهزة المحمولة' :
                                    'Demo: AR view function activated\n3D model visible on mobile devices';
                        this.showSuccessMessage(msg);
                    }
                });
            }
        }, 100);
    }
    
    renderLeasing() {
        const view = this.views.leasing;
        if (!view) return;
        
        const lang = window.currentLanguage || 'en';
        const title = window.getTranslation ? window.getTranslation('islamic_leasing') || 'Islamic Leasing' : 'Islamic Leasing';
        
        view.innerHTML = `
            <div class="view-header">
                <h2><i class="fas fa-handshake"></i> ${title}</h2>
            </div>
            <div class="section-card">
                <h3><i class="fas fa-tools"></i> ${lang === 'zh' ? '租赁设备管理' : lang === 'ar' ? 'إدارة المعدات المؤجرة' : 'Leased Equipment Management'}</h3>
                <p>${lang === 'zh' ? '查看和管理您的租赁设备' : 
                    lang === 'ar' ? 'عرض وإدارة المعدات المؤجرة الخاصة بك' : 
                    'View and manage your leased equipment'}</p>
                <button class="btn-primary" id="viewSukukBtn">
                    <i class="fas fa-chart-line"></i>
                    <span>${lang === 'zh' ? '查看Sukuk资产包' : 
                           lang === 'ar' ? 'عرض حزمة أصول الصكوك' : 
                           'View Sukuk Asset Package'}</span>
                </button>
                <div class="leasing-info" style="margin-top:20px;">
                    <h4><i class="fas fa-clipboard-check"></i> ${lang === 'zh' ? '当前租赁设备:' : lang === 'ar' ? 'المعدات المؤجرة الحالية:' : 'Current Leased Equipment:'}</h4>
                    <ul style="margin-top:10px; padding-left:20px;">
                        <li><i class="fas fa-diagnoses"></i> EV诊断仪 NODE BOX Pro - ${lang === 'zh' ? '月租' : lang === 'ar' ? 'إيجار شهري' : 'Monthly'}: 1,200 AED</li>
                        <li><i class="fas fa-battery-full"></i> 电池测试工作站 - ${lang === 'zh' ? '月租' : lang === 'ar' ? 'إيجار شهري' : 'Monthly'}: 850 AED</li>
                        <li><i class="fas fa-toolbox"></i> 高压安全工具套件 - ${lang === 'zh' ? '月租' : lang === 'ar' ? 'إيجار شهري' : 'Monthly'}: 450 AED</li>
                    </ul>
                </div>
            </div>
        `;
        
        setTimeout(() => {
            const sukukBtn = document.getElementById('viewSukukBtn');
            if (sukukBtn) {
                sukukBtn.addEventListener('click', () => {
                    const msg = lang === 'zh' ? '查看Sukuk伊斯兰债券资产包详情' :
                                lang === 'ar' ? 'عرض تفاصيل حزمة أصول صكوك الإسلامية' :
                                'Viewing Sukuk Islamic bond asset package details';
                    this.showSuccessMessage(msg);
                });
            }
        }, 100);
    }
    
    renderPayments() {
        const view = this.views.payments;
        if (!view) return;
        
        const lang = window.currentLanguage || 'en';
        const title = window.getTranslation ? window.getTranslation('payments') || 'Payments' : 'Payments';
        
        view.innerHTML = `
            <div class="view-header">
                <h2><i class="fas fa-money-check-alt"></i> ${title}</h2>
            </div>
            <div class="section-card">
                <h3><i class="fas fa-code-branch"></i> ${lang === 'zh' ? '智能分账演示' : lang === 'ar' ? 'تجربة التوزيع الذكي' : 'Smart Split Demo'}</h3>
                <div class="payment-demo">
                    <div class="payment-amount">
                        <h4><i class="fas fa-shopping-cart"></i> ${lang === 'zh' ? '模拟支付：1,250 AED' : 
                             lang === 'ar' ? 'محاكاة الدفع: 1,250 درهم' : 
                             'Simulated Payment: 1,250 AED'}</h4>
                        <button class="btn-primary" id="simulatePayment">
                            <i class="fas fa-credit-card"></i>
                            <span>${lang === 'zh' ? '模拟客户支付' : 
                                   lang === 'ar' ? 'محاكاة دفع العميل' : 
                                   'Simulate Customer Payment'}</span>
                        </button>
                    </div>
                    <div class="payment-split" style="margin-top:20px;">
                        <h4><i class="fas fa-share-alt"></i> ${lang === 'zh' ? '智能分账：' : lang === 'ar' ? 'التوزيع الذكي:' : 'Smart Split:'}</h4>
                        <ul style="margin-top:10px; padding-left:20px;">
                            <li><i class="fas fa-warehouse"></i> ${lang === 'zh' ? '维修厂分成：1,125 AED (90%)' : 
                                 lang === 'ar' ? 'حصصة الورشة: 1,125 درهم (90%)' : 
                                 'Garage Share: 1,125 AED (90%)'}</li>
                            <li><i class="fas fa-layer-group"></i> ${lang === 'zh' ? '平台分成：62.5 AED (5%)' : 
                                 lang === 'ar' ? 'حصصة المنصة: 62.5 درهم (5%)' : 
                                 'Platform Share: 62.5 AED (5%)'}</li>
                            <li><i class="fas fa-network-wired"></i> ${lang === 'zh' ? '酋长节点分成：62.5 AED (5%)' : 
                                 lang === 'ar' ? 'حصصة العقدة الرئيسية: 62.5 درهم (5%)' : 
                                 'Node Share: 62.5 AED (5%)'}</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
        
        setTimeout(() => {
            const payBtn = document.getElementById('simulatePayment');
            if (payBtn) {
                payBtn.addEventListener('click', () => {
                    const msg = lang === 'zh' ? '支付成功！\n智能合约已自动分账到各方钱包。\n链上交易哈希：0x1234...5678' :
                                lang === 'ar' ? 'تم الدفع بنجاح!\nالعقد الذكي قام بالتوزيع التلقائي على المحافظ.\nمعاملة الهاش: 0x1234...5678' :
                                'Payment successful!\nSmart contract auto-split to wallets.\nChain TX Hash: 0x1234...5678';
                    alert(msg);
                });
            }
        }, 100);
    }
    
    renderNodes() {
        const view = this.views.nodes;
        if (!view) return;
        
        const lang = window.currentLanguage || 'en';
        const title = window.getTranslation ? window.getTranslation('chief_nodes') || 'Chief Nodes' : 'Chief Nodes';
        
        view.innerHTML = `
            <div class="view-header">
                <h2><i class="fas fa-network-wired"></i> ${title}</h2>
            </div>
            <div class="section-card">
                <h3><i class="fas fa-desktop"></i> ${lang === 'zh' ? '节点控制台演示' : lang === 'ar' ? 'تجربة وحدة تحكم العقد' : 'Node Console Demo'}</h3>
                <p>${lang === 'zh' ? '查看区域维修厂分布和节点状态' : 
                    lang === 'ar' ? 'عرض توزيع الورش الإقليمية وحالة العقد' : 
                    'View regional garage distribution and node status'}</p>
                <button class="btn-primary" id="viewMapBtn">
                    <i class="fas fa-map-marked-alt"></i>
                    <span>${lang === 'zh' ? '查看区域地图' : 
                           lang === 'ar' ? 'عرض الخريطة الإقليمية' : 
                           'View Regional Map'}</span>
                </button>
                <div class="node-stats" style="margin-top:20px;">
                    <h4><i class="fas fa-chart-bar"></i> ${lang === 'zh' ? '节点统计：' : lang === 'ar' ? 'إحصائيات العقدة:' : 'Node Statistics:'}</h4>
                    <ul style="margin-top:10px; padding-left:20px;">
                        <li><i class="fas fa-warehouse"></i> ${lang === 'zh' ? '管辖维修厂：12家' : 
                             lang === 'ar' ? 'الورش الخاضعة للإشراف: 12' : 
                             'Supervised Garages: 12'}</li>
                        <li><i class="fas fa-money-bill-wave"></i> ${lang === 'zh' ? '本月总收入：125,000 AED' : 
                             lang === 'ar' ? 'إجمالي الإيرادات الشهرية: 125,000 درهم' : 
                             'Monthly Revenue: 125,000 AED'}</li>
                        <li><i class="fas fa-hand-holding-usd"></i> ${lang === 'zh' ? '节点分成：6,250 AED' : 
                             lang === 'ar' ? 'حصصة العقدة: 6,250 درهم' : 
                             'Node Share: 6,250 AED'}</li>
                        <li><i class="fas fa-star"></i> ${lang === 'zh' ? '节点评级：★★★★★' : 
                             lang === 'ar' ? 'تقييم العقدة: ★★★★★' : 
                             'Node Rating: ★★★★★'}</li>
                    </ul>
                </div>
            </div>
        `;
        
        setTimeout(() => {
            const mapBtn = document.getElementById('viewMapBtn');
            if (mapBtn) {
                mapBtn.addEventListener('click', () => {
                    const msg = lang === 'zh' ? '显示迪拜区域维修厂分布地图' :
                                lang === 'ar' ? 'عرض خريطة توزيع ورش دبي' :
                                'Displaying Dubai regional garage distribution map';
                    this.showSuccessMessage(msg);
                });
            }
        }, 100);
    }
    
    // ==================== 演示功能 ====================
    scanVINDemo() {
        const lang = window.currentLanguage || 'en';
        const msg = lang === 'zh' ? '演示功能：扫描VIN码\n模拟NFC扫描和备件验真...' :
                    lang === 'ar' ? 'وظيفة تجريبية: مسح رمز VIN\nمحاكاة المسح بـ NFC والتحقق من قطع الغيار...' :
                    'Demo: Scan VIN code\nSimulating NFC scan and part validation...';
        
        alert(msg);
        
        // 模拟备件验真奖励
        if (this.ensureNURSystemInitialized()) {
            const manager = window.nurRewardManager;
            const wallet = manager.getCurrentWallet();
            
            if (wallet) {
                // 添加备件验真奖励
                const reward = wallet.addReward(
                    'parts_validation',
                    window.NUR_REWARD_RULES ? window.NUR_REWARD_RULES.SPARE_PART_VALIDATION : 5,
                    lang === 'zh' ? 'NFC扫描验证特斯拉电池模块' :
                    lang === 'ar' ? 'مسح NFC للتحقق من وحدة بطارية تسلا' : 'NFC scan validate Tesla battery module'
                );
                
                // 刷新显示
                this.updateNURStats();
                this.updateRewardsList();
                
                // 显示成功消息
                const successMsg = lang === 'zh' ? '备件验真成功！获得 +5 NUR 奖励' :
                                  lang === 'ar' ? 'تم التحقق من القطعة بنجاح! ربحت +5 NUR' :
                                  'Part validation successful! Earned +5 NUR';
                this.showSuccessMessage(successMsg);
            }
        }
    }
    
    showQuickActions() {
        const lang = window.currentLanguage || 'en';
        const actions = [
            { icon: '<i class="fas fa-wrench"></i>', text: lang === 'zh' ? '快速创建工单' : lang === 'ar' ? 'إنشاء أمر عمل سريع' : 'Quick Create Order', action: 'createOrder' },
            { icon: '<i class="fas fa-mobile-alt"></i>', text: lang === 'zh' ? '扫描备件' : lang === 'ar' ? 'مسح قطعة غيار' : 'Scan Part', action: 'scanPart' },
            { icon: '<i class="fas fa-coins"></i>', text: lang === 'zh' ? '查看收益' : lang === 'ar' ? 'عرض الأرباح' : 'View Earnings', action: 'viewEarnings' },
            { icon: '<i class="fas fa-tools"></i>', text: lang === 'zh' ? '设备服务' : lang === 'ar' ? 'خدمة المعدات' : 'Equipment Service', action: 'equipmentService' }
        ];
        
        // 创建浮动菜单
        const menu = document.createElement('div');
        menu.className = 'quick-actions-menu';
        menu.style.cssText = `
            position: fixed;
            bottom: 80px;
            right: 20px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.15);
            z-index: 1000;
            padding: 12px;
            min-width: 200px;
            animation: fadeIn 0.2s ease;
        `;
        
        actions.forEach(action => {
            const btn = document.createElement('button');
            btn.className = 'quick-action-btn';
            btn.style.cssText = `
                display: flex;
                align-items: center;
                gap: 10px;
                width: 100%;
                padding: 12px;
                border: none;
                background: none;
                cursor: pointer;
                border-radius: 6px;
                transition: background 0.2s;
                text-align: left;
            `;
            btn.innerHTML = `
                <span class="action-icon" style="font-size:1.2rem; color:#1a5d1a;">${action.icon}</span>
                <span class="action-text">${action.text}</span>
            `;
            btn.addEventListener('mouseenter', () => {
                btn.style.background = '#f8f9fa';
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.background = 'none';
            });
            btn.addEventListener('click', () => {
                this.handleQuickAction(action.action);
                document.body.removeChild(menu);
                if (overlay.parentNode) {
                    document.body.removeChild(overlay);
                }
            });
            menu.appendChild(btn);
        });
        
        // 添加关闭背景点击
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 999;
            background: rgba(0,0,0,0.1);
        `;
        overlay.addEventListener('click', () => {
            if (overlay.parentNode) {
                document.body.removeChild(overlay);
            }
            if (menu.parentNode) {
                document.body.removeChild(menu);
            }
        });
        
        document.body.appendChild(overlay);
        document.body.appendChild(menu);
        
        // 添加动画
        if (!document.querySelector('#fade-in-animation')) {
            const style = document.createElement('style');
            style.id = 'fade-in-animation';
            style.textContent = `
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    handleQuickAction(action) {
        switch(action) {
            case 'createOrder':
                this.showNewOrderModal();
                break;
            case 'scanPart':
                this.scanVINDemo();
                break;
            case 'viewEarnings':
                this.switchView('payments');
                break;
            case 'equipmentService':
                // 模拟设备服务奖励
                if (this.ensureNURSystemInitialized()) {
                    const manager = window.nurRewardManager;
                    const wallet = manager.getCurrentWallet();
                    
                    if (wallet) {
                        const lang = window.currentLanguage || 'en';
                        const reward = wallet.addReward(
                            'equipment_service',
                            window.NUR_REWARD_RULES ? window.NUR_REWARD_RULES.COMPLETE_EQUIPMENT_SERVICE : 25,
                            lang === 'zh' ? '完成快速设备维护' :
                            lang === 'ar' ? 'إكمال صيانة المعدات السريعة' : 'Complete quick equipment maintenance'
                        );
                        
                        this.updateNURStats();
                        this.updateRewardsList();
                        
                        const msg = lang === 'zh' ? '设备服务完成！获得 +25 NUR 奖励' :
                                    lang === 'ar' ? 'تمت خدمة المعدات! ربحت +25 NUR' :
                                    'Equipment service completed! Earned +25 NUR';
                        this.showSuccessMessage(msg);
                    }
                }
                break;
        }
    }
    
    // ==================== 模态框系统 ====================
    showModal(title, content, buttons = []) {
        // 移除现有模态框
        const existingModal = document.querySelector('.modal');
        if (existingModal) {
            document.body.removeChild(existingModal);
        }
        
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        `;
        
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';
        modalContent.style.cssText = `
            background: white;
            border-radius: 12px;
            padding: 24px;
            max-width: 500px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        `;
        
        modalContent.innerHTML = `
            <div class="modal-header" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                <h3 class="modal-title" style="font-size:1.3rem; font-weight:600; color:#2c3e50;"><i class="fas fa-file-alt"></i> ${title}</h3>
                <button class="modal-close" style="background:none; border:none; font-size:1.5rem; cursor:pointer; color:#7f8c8d;"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body">${content}</div>
            ${buttons.length > 0 ? `
                <div class="modal-footer" style="margin-top:24px; display:flex; gap:12px; justify-content:flex-end;">
                    ${buttons.map(btn => `
                        <button class="${btn.primary ? 'btn-primary' : 'btn-outline'}" 
                                style="padding:10px 20px; display:flex; align-items:center; gap:8px;"
                                data-action="${btn.action || ''}">
                            ${btn.text}
                        </button>
                    `).join('')}
                </div>
            ` : ''}
        `;
        
        modal.appendChild(modalContent);
        document.body.appendChild(modal);
        
        // 关闭按钮事件
        const closeBtn = modalContent.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeModal());
        }
        
        // 按钮事件
        const actionButtons = modalContent.querySelectorAll('[data-action]');
        actionButtons.forEach(btn => {
            const action = btn.dataset.action;
            if (action === 'close') {
                btn.addEventListener('click', () => this.closeModal());
            } else {
                // 查找对应的按钮配置
                const buttonConfig = buttons.find(b => b.action === action);
                if (buttonConfig && typeof buttonConfig.action === 'function') {
                    btn.addEventListener('click', () => {
                        buttonConfig.action();
                    });
                }
            }
        });
        
        // 点击背景关闭
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });
    }
    
    closeModal() {
        const modal = document.querySelector('.modal');
        if (modal) {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                if (modal.parentNode) {
                    modal.parentNode.removeChild(modal);
                }
            }, 300);
        }
    }
    
    // ==================== 消息系统 ====================
    showSuccessMessage(text) {
        this.showMessage(text, 'success');
    }
    
    showErrorMessage(text) {
        this.showMessage(text, 'error');
    }
    
    showWarningMessage(text) {
        this.showMessage(text, 'warning');
    }
    
    showMessage(text, type = 'info') {
        // 移除现有消息
        const existingMsg = document.querySelector('.app-message');
        if (existingMsg) {
            document.body.removeChild(existingMsg);
        }
        
        const colors = {
            success: '#27ae60',
            error: '#e74c3c',
            warning: '#f39c12',
            info: '#3498db'
        };
        
        const icons = {
            success: '<i class="fas fa-check-circle"></i>',
            error: '<i class="fas fa-exclamation-circle"></i>',
            warning: '<i class="fas fa-exclamation-triangle"></i>',
            info: '<i class="fas fa-info-circle"></i>'
        };
        
        const msg = document.createElement('div');
        msg.className = `app-message ${type}`;
        msg.innerHTML = `
            <span class="message-icon">${icons[type]}</span>
            <span class="message-text">${text}</span>
        `;
        
        msg.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: ${colors[type]};
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            animation: slideDown 0.3s ease;
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 500;
            max-width: 90%;
            word-break: break-word;
        `;
        
        document.body.appendChild(msg);
        
        // 自动移除
        setTimeout(() => {
            if (msg.parentNode) {
                msg.style.animation = 'slideUp 0.3s ease';
                setTimeout(() => {
                    if (msg.parentNode) {
                        msg.parentNode.removeChild(msg);
                    }
                }, 300);
            }
        }, 3000);
        
        // 添加动画
        if (!document.querySelector('#message-animations')) {
            const style = document.createElement('style');
            style.id = 'message-animations';
            style.textContent = `
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translate(-50%, -20px);
                    }
                    to {
                        opacity: 1;
                        transform: translate(-50%, 0);
                    }
                }
                
                @keyframes slideUp {
                    from {
                        opacity: 1;
                        transform: translate(-50%, 0);
                    }
                    to {
                        opacity: 0;
                        transform: translate(-50%, -20px);
                    }
                }
                
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    showWelcomeMessage() {
        const lang = window.currentLanguage || 'en';
        const messages = {
            en: 'Welcome to NūrON Garage Pro Demo!',
            ar: 'أهلاً بك في تجربة نورون جارج برو!',
            zh: '欢迎使用NūrON车库专业版演示！'
        };
        
        setTimeout(() => {
            this.showSuccessMessage(messages[lang] || messages.en);
        }, 1000);
    }
    
    // ==================== PWA功能 ====================
    initPWA() {
        // 检测是否可安装
        let deferredPrompt;
        
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            window.deferredPrompt = e;
            
            // 显示安装提示
            const prompt = document.getElementById('installPrompt');
            if (prompt) {
                setTimeout(() => {
                    prompt.classList.add('show');
                }, 3000);
            }
        });
        
        // 监听应用安装
        window.addEventListener('appinstalled', () => {
            console.log('PWA已安装');
            const prompt = document.getElementById('installPrompt');
            if (prompt) {
                prompt.classList.remove('show');
            }
            
            const lang = window.currentLanguage || 'en';
            const msg = lang === 'zh' ? '应用安装成功！' :
                        lang === 'ar' ? 'تم تثبيت التطبيق بنجاح!' :
                        'App installed successfully!';
            this.showSuccessMessage(msg);
        });
    }
    
    installPWA() {
        if (window.deferredPrompt) {
            window.deferredPrompt.prompt();
            window.deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('用户接受了安装');
                }
                window.deferredPrompt = null;
            });
        } else {
            const lang = window.currentLanguage || 'en';
            const msg = lang === 'zh' ? '您的浏览器不支持PWA安装' :
                        lang === 'ar' ? 'متصفحك لا يدعم تثبيت PWA' :
                        'Your browser does not support PWA installation';
            this.showErrorMessage(msg);
        }
    }
    
    // ==================== 工具函数 ====================
    formatTime(timestamp) {
        if (!timestamp) return '';
        
        try {
            const date = new Date(timestamp);
            const now = new Date();
            const diff = now - date;
            
            if (isNaN(diff)) return timestamp;
            
            const lang = window.currentLanguage || 'en';
            
            if (diff < 60000) {
                return lang === 'zh' ? '刚刚' : lang === 'ar' ? 'الآن' : 'Just now';
            }
            if (diff < 3600000) {
                const minutes = Math.floor(diff / 60000);
                return lang === 'zh' ? `${minutes}分钟前` : 
                       lang === 'ar' ? `قبل ${minutes} دقيقة` : 
                       `${minutes} minutes ago`;
            }
            if (diff < 86400000) {
                const hours = Math.floor(diff / 3600000);
                return lang === 'zh' ? `${hours}小时前` : 
                       lang === 'ar' ? `قبل ${hours} ساعة` : 
                       `${hours} hours ago`;
            }
            if (diff < 604800000) {
                const days = Math.floor(diff / 86400000);
                return lang === 'zh' ? `${days}天前` : 
                       lang === 'ar' ? `قبل ${days} يوم` : 
                       `${days} days ago`;
            }
            
            // 格式化日期
            const options = { 
                month: 'short', 
                day: 'numeric' 
            };
            return date.toLocaleDateString(lang === 'zh' ? 'zh-CN' : 
                                          lang === 'ar' ? 'ar-AE' : 'en-US', options);
            
        } catch (error) {
            console.error('格式化时间失败:', error);
            return timestamp;
        }
    }
}

// 启动应用程序
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.nurApp = new NURApp();
    });
} else {
    window.nurApp = new NURApp();
}

// 全局导出
if (typeof window !== 'undefined') {
    window.NURApp = NURApp;
}

console.log('NūrON Garage Pro - 应用程序脚本已加载');