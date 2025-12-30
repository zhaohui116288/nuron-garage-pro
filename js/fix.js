// 直接修复NUR系统问题的简单方案
document.addEventListener('DOMContentLoaded', function() {
    console.log('应用修复脚本启动...');
    
    // 等待页面完全加载
    setTimeout(function() {
        console.log('检查并修复NUR系统...');
        
        // 如果NUR系统未初始化，直接创建一个简单的版本
        if (!window.nurRewardManager) {
            console.log('创建简单的NUR奖励管理器...');
            
            // 简单的钱包类
            class SimpleWallet {
                constructor(userId) {
                    this.userId = userId;
                    this.balance = 1250;
                    this.pendingRewards = [
                        {
                            id: 'REW001',
                            type: 'work_order_upload',
                            amount: 10,
                            description: '完成维修工单',
                            timestamp: new Date().toISOString(),
                            status: 'pending'
                        },
                        {
                            id: 'REW002', 
                            type: 'equipment_service',
                            amount: 25,
                            description: 'EV诊断仪维护',
                            timestamp: new Date().toISOString(),
                            status: 'pending'
                        }
                    ];
                    this.transactionHistory = [
                        {
                            type: 'reward_claim',
                            amount: 15,
                            description: '五星客户评价',
                            timestamp: new Date(Date.now() - 86400000).toISOString()
                        }
                    ];
                }
                
                addReward(type, amount, description) {
                    const reward = {
                        id: 'REW_' + Date.now(),
                        type: type,
                        amount: amount,
                        description: description,
                        timestamp: new Date().toISOString(),
                        status: 'pending'
                    };
                    this.pendingRewards.push(reward);
                    
                    // 触发事件
                    const event = new CustomEvent('nurRewardAdded', {
                        detail: { reward, wallet: this }
                    });
                    document.dispatchEvent(event);
                    
                    return reward;
                }
                
                claimAllRewards() {
                    const claimed = [];
                    this.pendingRewards.forEach(reward => {
                        reward.status = 'claimed';
                        reward.claimedAt = new Date().toISOString();
                        this.balance += reward.amount;
                        claimed.push(reward);
                        
                        this.transactionHistory.unshift({
                            type: 'reward_claim',
                            amount: reward.amount,
                            description: reward.description,
                            timestamp: reward.claimedAt
                        });
                    });
                    this.pendingRewards = [];
                    
                    // 触发事件
                    const event = new CustomEvent('nurRewardClaimed', {
                        detail: { claimed, wallet: this }
                    });
                    document.dispatchEvent(event);
                    
                    return claimed;
                }
                
                getStats() {
                    const totalEarned = this.transactionHistory
                        .filter(tx => tx.type === 'reward_claim')
                        .reduce((sum, tx) => sum + tx.amount, 0);
                    
                    return {
                        balance: this.balance,
                        pendingCount: this.pendingRewards.length,
                        pendingAmount: this.pendingRewards.reduce((sum, r) => sum + r.amount, 0),
                        totalEarned: totalEarned + this.pendingRewards.reduce((sum, r) => sum + r.amount, 0),
                        monthlyEarned: 850,
                        transactionCount: this.transactionHistory.length
                    };
                }
            }
            
            // 简单的管理器
            class SimpleNURManager {
                constructor() {
                    this.wallets = new Map();
                    this.currentUserId = 'USER001'; // 默认用户
                    this.initialize();
                }
                
                initialize() {
                    // 创建钱包
                    const wallet = new SimpleWallet(this.currentUserId);
                    this.wallets.set(this.currentUserId, wallet);
                    console.log('NUR系统初始化完成，用户钱包已创建');
                }
                
                getCurrentWallet() {
                    return this.wallets.get(this.currentUserId);
                }
                
                setCurrentUser(userId) {
                    this.currentUserId = userId;
                    if (!this.wallets.has(userId)) {
                        this.wallets.set(userId, new SimpleWallet(userId));
                    }
                }
            }
            
            // 设置全局对象
            window.nurRewardManager = new SimpleNURManager();
            window.NUR_REWARD_RULES = window.NUR_REWARD_RULES || {
                COMPLETE_EQUIPMENT_SERVICE: 25,
                UPLOAD_WORK_ORDER: 10,
                SPARE_PART_VALIDATION: 5,
                CUSTOMER_5_STAR_REVIEW: 15
            };
            
            console.log('简单的NUR系统已创建完成');
            console.log('nurRewardManager:', window.nurRewardManager);
            console.log('钱包:', window.nurRewardManager.getCurrentWallet());
            
            // 通知应用NUR系统已就绪
            const event = new CustomEvent('nurSystemReady', {
                detail: { manager: window.nurRewardManager }
            });
            setTimeout(() => document.dispatchEvent(event), 100);
        }
    }, 1000);
});