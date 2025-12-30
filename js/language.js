 // NūrON Garage Pro - 多语言支持系统

// 多语言词典
const translations = {
    en: {
        // 通用
        app_name: "NūrON Garage Pro",
        welcome: "Welcome, ",
        loading: "Loading...",
        save: "Save",
        cancel: "Cancel",
        delete: "Delete",
        edit: "Edit",
        view: "View",
        confirm: "Confirm",
        search: "Search",
        filter: "Filter",
        sort: "Sort",
        close: "Close",
        
        // 导航
        nav_dashboard: "Dashboard",
        nav_workorders: "Work Orders",
        nav_supplychain: "Supply Chain",
        nav_leasing: "Islamic Leasing",
        nav_payments: "Seamless Payments",
        nav_nodes: "Chief Nodes",
        nav_settings: "Settings",
        nav_profile: "Profile",
        
        // 角色
        role_owner: "Garage Owner",
        role_technician: "Technician",
        role_finance: "Finance Manager",
        role_node_leader: "Chief Node",
        
        // 仪表板
        dashboard_title: "On-Chain Repair Dashboard",
        today: "Today",
        this_week: "This Week",
        this_month: "This Month",
        
        // 统计
        stat_revenue: "Today's Revenue",
        stat_active_orders: "Active Orders",
        stat_nur_rewards: "NUR Rewards",
        stat_equipment: "Equipment Usage",
        stat_pending_payments: "Pending Payments",
        stat_carbon_credits: "Carbon Credits",
        stat_insurance_claims: "Insurance Claims",
        
        // 按钮
        btn_create_workorder: "+ Create Work Order",
        btn_scan_vin: "Scan VIN",
        btn_new_order: "New Order",
        btn_add_photo: "Add Photo",
        btn_upload_chain: "Upload to Chain",
        btn_complete_order: "Complete Order",
        btn_view_details: "View Details",
        btn_process_payment: "Process Payment",
        btn_validate_part: "Validate Part",
        btn_order_part: "Order Part",
        btn_track_delivery: "Track Delivery",
        btn_install_app: "Install App",
        btn_later: "Later",
        
        // 工单状态
        status_pending: "Pending",
        status_in_progress: "In Progress",
        status_waiting_parts: "Waiting for Parts",
        status_pending_payment: "Pending Payment",
        status_completed: "Completed",
        status_cancelled: "Cancelled",
        
        // 工单详情
        recent_orders: "Recent Work Orders",
        view_all: "View All",
        vehicle: "Vehicle",
        customer: "Customer",
        issue: "Issue",
        estimated_cost: "Estimated Cost",
        actual_cost: "Actual Cost",
        labor_cost: "Labor Cost",
        parts_cost: "Parts Cost",
        created_at: "Created",
        estimated_completion: "Estimated Completion",
        
        // NUR奖励
        nur_rewards: "NUR Reward Tracking",
        total_earned: "Total Earned:",
        reward_completed_orders: "Completed Orders:",
        reward_equipment_service: "Equipment Service:",
        reward_parts_validation: "Parts Validation:",
        reward_customer_review: "5-star Reviews:",
        reward_carbon_credits: "Carbon Credits:",
        claim_rewards: "Claim Rewards",
        
        // NUR演示
        nur_demo: "NUR Reward System Demo",
        demo_complete_order: "Complete Work Order (+10 NUR)",
        demo_equipment_service: "Equipment Service (+25 NUR)",
        demo_validate_part: "Validate Part (+5 NUR)",
        demo_five_star: "5-star Review (+15 NUR)",
        demo_claim_all: "Claim All Rewards",
        nur_balance: "NUR Balance",
        pending_rewards: "Pending Rewards",
        total_earned_demo: "Total Earned",
        monthly_earned: "Monthly Earned",
        recent_rewards: "Recent Rewards",
        reward_equipment: "Equipment Service Reward",
        reward_workorder: "Work Order Completion",
        reward_validation: "Part Validation",
        reward_review: "5-star Review",
        
        // 供应链
        supply_chain: "Smart Supply Chain",
        available_parts: "Available Parts",
        low_stock: "Low Stock",
        out_of_stock: "Out of Stock",
        delivery_time: "Delivery Time",
        nfc_validation: "NFC Validation",
        ar_view: "AR View",
        installation_guide: "Installation Guide",
        
        // 伊斯兰租赁
        islamic_leasing: "Islamic Leasing",
        leased_equipment: "Leased Equipment",
        monthly_fee: "Monthly Fee",
        remaining_months: "Remaining Months",
        utilization_rate: "Utilization Rate",
        eligible_for_replace: "Eligible for Replacement",
        sukuk_details: "Sukuk Details",
        request_replacement: "Request Replacement",
        
        // 支付
        payments: "Seamless Payments",
        total_earnings: "Total Earnings",
        platform_share: "Platform Share",
        node_share: "Node Share",
        garage_share: "Garage Share",
        payment_history: "Payment History",
        split_details: "Split Details",
        transaction_hash: "Transaction Hash",
        
        // 酋长节点
        chief_nodes: "Chief Nodes",
        node_leader: "Node Leader",
        region: "Region",
        garages_count: "Number of Garages",
        total_revenue: "Total Revenue",
        monthly_earnings: "Monthly Earnings",
        active_auctions: "Active Auctions",
        node_performance: "Node Performance",
        
        // 安装提示
        install_prompt: "Install NūrON Garage Pro to your home screen for the best experience",
        
        // 错误消息
        error_loading: "Error loading data",
        error_network: "Network error",
        error_unauthorized: "Unauthorized access",
        error_not_found: "Resource not found",
        
        // 成功消息
        success_saved: "Successfully saved",
        success_updated: "Successfully updated",
        success_deleted: "Successfully deleted",
        success_uploaded: "Successfully uploaded to chain",
        
        // 空状态
        no_orders: "No work orders yet",
        no_parts: "No parts in inventory",
        no_equipment: "No equipment leased",
        no_transactions: "No transactions yet"
    },
    
    ar: {
        // 通用
        app_name: "نورون جارج برو",
        welcome: "أهلاً وسهلاً، ",
        loading: "جاري التحميل...",
        save: "حفظ",
        cancel: "إلغاء",
        delete: "حذف",
        edit: "تعديل",
        view: "عرض",
        confirm: "تأكيد",
        search: "بحث",
        filter: "تصفية",
        sort: "ترتيب",
        close: "إغلاق",
        
        // 导航
        nav_dashboard: "لوحة التحكم",
        nav_workorders: "أوامر العمل",
        nav_supplychain: "سلسلة التوريد",
        nav_leasing: "التأجير الإسلامي",
        nav_payments: "المدفوعات السلسة",
        nav_nodes: "العقد الرئيسية",
        nav_settings: "الإعدادات",
        nav_profile: "الملف الشخصي",
        
        // 角色
        role_owner: "مالك الورشة",
        role_technician: "فني",
        role_finance: "مدير مالي",
        role_node_leader: "عقدة رئيسية",
        
        // 仪表板
        dashboard_title: "لوحة التحكم لإصلاح السيارات",
        today: "اليوم",
        this_week: "هذا الأسبوع",
        this_month: "هذا الشهر",
        
        // 统计
        stat_revenue: "الإيرادات اليوم",
        stat_active_orders: "أوامر العمل النشطة",
        stat_nur_rewards: "مكافآت NUR",
        stat_equipment: "استخدام المعدات",
        stat_pending_payments: "المدفوعات المعلقة",
        stat_carbon_credits: "رصيد الكربون",
        stat_insurance_claims: "مطالبات التأمين",
        
        // 按钮
        btn_create_workorder: "+ إنشاء أمر عمل",
        btn_scan_vin: "مسح VIN",
        btn_new_order: "أمر جديد",
        btn_add_photo: "إضافة صورة",
        btn_upload_chain: "رفع إلى السلسلة",
        btn_complete_order: "إكمال الأمر",
        btn_view_details: "عرض التفاصيل",
        btn_process_payment: "معالجة الدفع",
        btn_validate_part: "التحقق من القطعة",
        btn_order_part: "طلب قطعة",
        btn_track_delivery: "تتبع التوصيل",
        btn_install_app: "تثبيت التطبيق",
        btn_later: "لاحقاً",
        
        // 工单状态
        status_pending: "معلق",
        status_in_progress: "قيد التنفيذ",
        status_waiting_parts: "في انتظار القطع",
        status_pending_payment: "في انتظار الدفع",
        status_completed: "مكتمل",
        status_cancelled: "ملغى",
        
        // 工单详情
        recent_orders: "أوامر العمل الأخيرة",
        view_all: "عرض الكل",
        vehicle: "المركبة",
        customer: "العميل",
        issue: "المشكلة",
        estimated_cost: "التكلفة المتوقعة",
        actual_cost: "التكلفة الفعلية",
        labor_cost: "تكلفة العمالة",
        parts_cost: "تكلفة القطع",
        created_at: "تاريخ الإنشاء",
        estimated_completion: "الانتهاء المتوقع",
        
        // NUR奖励
        nur_rewards: "تتبع مكافآت NUR",
        total_earned: "إجمالي المكتسب:",
        reward_completed_orders: "الأوامر المكتملة:",
        reward_equipment_service: "خدمة المعدات:",
        reward_parts_validation: "التحقق من القطع:",
        reward_customer_review: "تقييمات 5 نجوم:",
        reward_carbon_credits: "رصيد الكربون:",
        claim_rewards: "المطالبة بالمكافآت",
        
        // NUR演示
        nur_demo: "تجربة نظام مكافآت NUR",
        demo_complete_order: "إكمال أمر عمل (+10 NUR)",
        demo_equipment_service: "خدمة المعدات (+25 NUR)",
        demo_validate_part: "التحقق من القطعة (+5 NUR)",
        demo_five_star: "تقييم 5 نجوم (+15 NUR)",
        demo_claim_all: "المطالبة بجميع المكافآت",
        nur_balance: "رصيد NUR",
        pending_rewards: "المكافآت المعلقة",
        total_earned_demo: "إجمالي المكتسب",
        monthly_earned: "المكتسب شهرياً",
        recent_rewards: "المكافآت الأخيرة",
        reward_equipment: "مكافأة خدمة المعدات",
        reward_workorder: "إكمال أمر العمل",
        reward_validation: "التحقق من القطعة",
        reward_review: "تقييم 5 نجوم",
        
        // 供应链
        supply_chain: "سلسلة التوريد الذكية",
        available_parts: "القطع المتاحة",
        low_stock: "مخزون منخفض",
        out_of_stock: "نفاذ المخزون",
        delivery_time: "وقت التوصيل",
        nfc_validation: "التحقق بـ NFC",
        ar_view: "عرض AR",
        installation_guide: "دليل التركيب",
        
        // 伊斯兰租赁
        islamic_leasing: "التأجير الإسلامي",
        leased_equipment: "المعدات المؤجرة",
        monthly_fee: "الرسوم الشهرية",
        remaining_months: "الأشهر المتبقية",
        utilization_rate: "معدل الاستخدام",
        eligible_for_replace: "مؤهل للاستبدال",
        sukuk_details: "تفاصيل الصكوك",
        request_replacement: "طلب الاستبدال",
        
        // 支付
        payments: "المدفوعات السلسة",
        total_earnings: "إجمالي الأرباح",
        platform_share: "حصصة المنصة",
        node_share: "حصصة العقدة",
        garage_share: "حصصة الورشة",
        payment_history: "سجل المدفوعات",
        split_details: "تفاصيل التوزيع",
        transaction_hash: "معاملة الهاش",
        
        // 酋长节点
        chief_nodes: "العقد الرئيسية",
        node_leader: "قائد العقدة",
        region: "المنطقة",
        garages_count: "عدد الورش",
        total_revenue: "إجمالي الإيرادات",
        monthly_earnings: "الأرباح الشهرية",
        active_auctions: "المزادات النشطة",
        node_performance: "أداء العقدة",
        
        // 安装提示
        install_prompt: "قم بتثبيت تطبيق نورون جارج برو على الشاشة الرئيسية للحصول على أفضل تجربة",
        
        // 错误消息
        error_loading: "خطأ في تحميل البيانات",
        error_network: "خطأ في الشبكة",
        error_unauthorized: "وصول غير مصرح به",
        error_not_found: "الموارد غير موجودة",
        
        // 成功消息
        success_saved: "تم الحفظ بنجاح",
        success_updated: "تم التحديث بنجاح",
        success_deleted: "تم الحذف بنجاح",
        success_uploaded: "تم الرفع إلى السلسلة بنجاح",
        
        // 空状态
        no_orders: "لا توجد أوامر عمل بعد",
        no_parts: "لا توجد قطع في المخزون",
        no_equipment: "لا توجد معدات مؤجرة",
        no_transactions: "لا توجد معاملات بعد"
    },
    
    zh: {
        // 通用
        app_name: "NūrON车库专业版",
        welcome: "欢迎，",
        loading: "加载中...",
        save: "保存",
        cancel: "取消",
        delete: "删除",
        edit: "编辑",
        view: "查看",
        confirm: "确认",
        search: "搜索",
        filter: "筛选",
        sort: "排序",
        close: "关闭",
        
        // 导航
        nav_dashboard: "仪表板",
        nav_workorders: "工单管理",
        nav_supplychain: "智能供应链",
        nav_leasing: "伊斯兰租赁",
        nav_payments: "无感支付",
        nav_nodes: "酋长节点",
        nav_settings: "设置",
        nav_profile: "个人资料",
        
        // 角色
        role_owner: "维修厂主",
        role_technician: "技师",
        role_finance: "财务经理",
        role_node_leader: "酋长节点",
        
        // 仪表板
        dashboard_title: "链上维修仪表板",
        today: "今日",
        this_week: "本周",
        this_month: "本月",
        
        // 统计
        stat_revenue: "今日收入",
        stat_active_orders: "进行中工单",
        stat_nur_rewards: "NUR奖励",
        stat_equipment: "设备使用率",
        stat_pending_payments: "待支付",
        stat_carbon_credits: "碳积分",
        stat_insurance_claims: "保险索赔",
        
        // 按钮
        btn_create_workorder: "+ 创建工单",
        btn_scan_vin: "扫描VIN码",
        btn_new_order: "新建工单",
        btn_add_photo: "添加照片",
        btn_upload_chain: "上链",
        btn_complete_order: "完成工单",
        btn_view_details: "查看详情",
        btn_process_payment: "处理支付",
        btn_validate_part: "验证备件",
        btn_order_part: "订购备件",
        btn_track_delivery: "跟踪物流",
        btn_install_app: "安装应用",
        btn_later: "稍后",
        
        // 工单状态
        status_pending: "待处理",
        status_in_progress: "进行中",
        status_waiting_parts: "等待备件",
        status_pending_payment: "待支付",
        status_completed: "已完成",
        status_cancelled: "已取消",
        
        // 工单详情
        recent_orders: "最近工单",
        view_all: "查看全部",
        vehicle: "车辆",
        customer: "客户",
        issue: "问题",
        estimated_cost: "预估费用",
        actual_cost: "实际费用",
        labor_cost: "人工费",
        parts_cost: "备件费",
        created_at: "创建时间",
        estimated_completion: "预计完成",
        
        // NUR奖励
        nur_rewards: "NUR奖励追踪",
        total_earned: "累计获得:",
        reward_completed_orders: "完成工单:",
        reward_equipment_service: "设备服务:",
        reward_parts_validation: "备件验真:",
        reward_customer_review: "五星评价:",
        reward_carbon_credits: "碳积分:",
        claim_rewards: "领取奖励",
        
        // NUR演示
        nur_demo: "NUR奖励系统演示",
        demo_complete_order: "完成工单 (+10 NUR)",
        demo_equipment_service: "设备服务 (+25 NUR)",
        demo_validate_part: "验真备件 (+5 NUR)",
        demo_five_star: "五星评价 (+15 NUR)",
        demo_claim_all: "领取所有奖励",
        nur_balance: "NUR余额",
        pending_rewards: "待领取奖励",
        total_earned_demo: "累计获得",
        monthly_earned: "本月获得",
        recent_rewards: "最近奖励",
        reward_equipment: "设备服务奖励",
        reward_workorder: "工单完成奖励",
        reward_validation: "备件验真奖励",
        reward_review: "五星评价奖励",
        
        // 供应链
        supply_chain: "智能供应链",
        available_parts: "可用备件",
        low_stock: "库存不足",
        out_of_stock: "缺货",
        delivery_time: "配送时间",
        nfc_validation: "NFC验证",
        ar_view: "AR查看",
        installation_guide: "安装指南",
        
        // 伊斯兰租赁
        islamic_leasing: "伊斯兰租赁",
        leased_equipment: "租赁设备",
        monthly_fee: "月租费",
        remaining_months: "剩余月数",
        utilization_rate: "使用率",
        eligible_for_replace: "可更换",
        sukuk_details: "伊斯兰债券详情",
        request_replacement: "申请更换",
        
        // 支付
        payments: "无感支付",
        total_earnings: "总收入",
        platform_share: "平台分成",
        node_share: "节点分成",
        garage_share: "维修厂分成",
        payment_history: "支付记录",
        split_details: "分账详情",
        transaction_hash: "交易哈希",
        
        // 酋长节点
        chief_nodes: "酋长节点",
        node_leader: "节点领导",
        region: "区域",
        garages_count: "维修厂数量",
        total_revenue: "总收入",
        monthly_earnings: "月收入",
        active_auctions: "拍卖活动",
        node_performance: "节点表现",
        
        // 安装提示
        install_prompt: "将NūrON车库专业版安装到主屏幕，获得最佳体验",
        
        // 错误消息
        error_loading: "加载数据失败",
        error_network: "网络错误",
        error_unauthorized: "未授权访问",
        error_not_found: "资源不存在",
        
        // 成功消息
        success_saved: "保存成功",
        success_updated: "更新成功",
        success_deleted: "删除成功",
        success_uploaded: "上链成功",
        
        // 空状态
        no_orders: "暂无工单",
        no_parts: "暂无备件",
        no_equipment: "暂无设备",
        no_transactions: "暂无交易"
    }
};

// 当前语言状态
let currentLanguage = 'en';
let isRTL = false;

// 初始化语言系统
function initLanguage() {
    console.log('初始化语言系统...');
    
    // 从本地存储加载语言设置
    const savedLanguage = localStorage.getItem('nuron_language') || 'en';
    setLanguage(savedLanguage);
    
    // 设置语言切换事件
    const enBtn = document.getElementById('lang-en');
    const arBtn = document.getElementById('lang-ar');
    const zhBtn = document.getElementById('lang-zh');
    
    if (enBtn) enBtn.addEventListener('click', () => setLanguage('en'));
    if (arBtn) arBtn.addEventListener('click', () => setLanguage('ar'));
    if (zhBtn) zhBtn.addEventListener('click', () => setLanguage('zh'));
    
    // 初始翻译所有元素
    translatePage();
    
    console.log('语言系统初始化完成，当前语言:', currentLanguage);
}

// 设置语言
function setLanguage(lang) {
    if (lang === currentLanguage) return;
    
    console.log('切换语言到:', lang);
    
    currentLanguage = lang;
    isRTL = lang === 'ar';
    
    // 保存到本地存储
    localStorage.setItem('nuron_language', lang);
    
    // 更新UI状态
    updateLanguageButtons();
    
    // 更新页面方向
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    // 添加/移除RTL类
    if (isRTL) {
        document.body.classList.add('rtl');
    } else {
        document.body.classList.remove('rtl');
    }
    
    // 翻译页面
    translatePage();
    
    // 更新模拟数据中的设置
    if (window.mockData) {
        window.mockData.settings.language = lang;
    }
    
    // 触发语言切换事件
    const event = new CustomEvent('languageChanged', {
        detail: { language: lang, isRTL: isRTL }
    });
    document.dispatchEvent(event);
    
    console.log(`语言已切换到: ${lang}`);
}

// 更新语言按钮状态
function updateLanguageButtons() {
    const enBtn = document.getElementById('lang-en');
    const arBtn = document.getElementById('lang-ar');
    const zhBtn = document.getElementById('lang-zh');
    
    if (enBtn) enBtn.classList.toggle('active', currentLanguage === 'en');
    if (arBtn) arBtn.classList.toggle('active', currentLanguage === 'ar');
    if (zhBtn) zhBtn.classList.toggle('active', currentLanguage === 'zh');
}

// 翻译页面元素
function translatePage() {
    console.log('翻译页面...');
    
    // 翻译所有带有data-i18n属性的元素
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getTranslation(key);
        
        if (translation) {
            if (element.hasAttribute('placeholder')) {
                element.placeholder = translation;
            } else if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.value = translation;
            } else {
                element.textContent = translation;
            }
        }
    });
    
    // 更新动态内容
    updateTranslatedContent();
    
    console.log('页面翻译完成，翻译了', elements.length, '个元素');
}

// 获取翻译
function getTranslation(key) {
    if (!key) return '';
    
    const keys = key.split('.');
    let value = translations[currentLanguage];
    
    for (const k of keys) {
        if (value && typeof value === 'object' && value[k] !== undefined) {
            value = value[k];
        } else {
            // 回退到英语
            value = translations['en'];
            for (const k2 of keys) {
                if (value && value[k2] !== undefined) {
                    value = value[k2];
                } else {
                    console.warn(`翻译键未找到: ${key}`);
                    return key;
                }
            }
        }
    }
    
    return value || key;
}

// 更新需要动态翻译的内容
function updateTranslatedContent() {
    console.log('更新动态翻译内容...');
    
    // 更新欢迎消息
    const user = window.getMockData ? window.getMockData.getCurrentUser() : null;
    if (user) {
        const welcomeElements = document.querySelectorAll('[data-i18n="welcome"]');
        welcomeElements.forEach(el => {
            el.textContent = getTranslation('welcome') + user.name;
        });
    }
    
    // 更新NUR奖励总数
    if (window.getMockData && user) {
        const totalNUR = window.getMockData.calculateTotalNUR ? 
            window.getMockData.calculateTotalNUR(user.id) : 1250;
        const nurBadge = document.querySelector('.credits-badge');
        if (nurBadge) {
            nurBadge.textContent = `NUR: ${totalNUR.toLocaleString()}`;
        }
    }
    
    // 更新其他动态内容
    updateDynamicStats();
}

// 更新动态统计
function updateDynamicStats() {
    // 更新NUR演示面板中的统计（如果存在）
    const balanceEl = document.getElementById('nurBalance');
    const pendingEl = document.getElementById('pendingRewards');
    const totalEl = document.getElementById('totalEarned');
    const monthlyEl = document.getElementById('monthlyEarned');
    
    if (balanceEl) {
        // 这里可以添加实际的NUR余额计算
        balanceEl.textContent = "1,250";
    }
    
    if (pendingEl) {
        pendingEl.textContent = "350";
    }
    
    if (totalEl) {
        totalEl.textContent = "2,540";
    }
    
    if (monthlyEl) {
        monthlyEl.textContent = "850";
    }
}

// 格式化数字（本地化）
function formatNumber(number, options = {}) {
    const locales = {
        'en': 'en-US',
        'ar': 'ar-AE',
        'zh': 'zh-CN'
    };
    
    return new Intl.NumberFormat(locales[currentLanguage] || 'en-US', {
        style: options.style || 'decimal',
        currency: options.currency || 'AED',
        minimumFractionDigits: options.minimumFractionDigits || 0,
        maximumFractionDigits: options.maximumFractionDigits || 2,
        ...options
    }).format(number);
}

// 格式化日期（本地化）
function formatDate(date, options = {}) {
    const locales = {
        'en': 'en-US',
        'ar': 'ar-AE',
        'zh': 'zh-CN'
    };
    
    const defaultOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        ...options
    };
    
    return new Intl.DateTimeFormat(locales[currentLanguage] || 'en-US', defaultOptions)
        .format(new Date(date));
}

// 格式化货币
function formatCurrency(amount, currency = 'AED') {
    return formatNumber(amount, {
        style: 'currency',
        currency: currency
    });
}

// 格式化时间差
function formatTimeAgo(date) {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return getTranslation('just_now') || '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 30) return `${days}天前`;
    
    return formatDate(date);
}

// 动态创建翻译元素
function createTranslatedElement(tag, translationKey, attributes = {}) {
    const element = document.createElement(tag);
    element.setAttribute('data-i18n', translationKey);
    
    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });
    
    // 立即翻译
    const translation = getTranslation(translationKey);
    if (translation) {
        if (tag === 'input' || tag === 'textarea') {
            element.placeholder = translation;
        } else {
            element.textContent = translation;
        }
    }
    
    return element;
}

// 批量翻译对象
function translateObject(obj, lang = currentLanguage) {
    const translated = {};
    const trans = translations[lang] || translations['en'];
    
    for (const key in obj) {
        if (trans[key]) {
            translated[key] = trans[key];
        } else {
            translated[key] = obj[key];
        }
    }
    
    return translated;
}

// 获取当前语言方向
function getTextDirection() {
    return isRTL ? 'rtl' : 'ltr';
}

// 获取支持的语言列表
function getSupportedLanguages() {
    return [
        { code: 'en', name: 'English', nativeName: 'English' },
        { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
        { code: 'zh', name: 'Chinese', nativeName: '中文' }
    ];
}

// 导出到全局作用域
if (typeof window !== 'undefined') {
    window.translations = translations;
    window.currentLanguage = currentLanguage;
    window.isRTL = isRTL;
    window.initLanguage = initLanguage;
    window.setLanguage = setLanguage;
    window.getTranslation = getTranslation;
    window.formatNumber = formatNumber;
    window.formatDate = formatDate;
    window.formatCurrency = formatCurrency;
    window.formatTimeAgo = formatTimeAgo;
    window.createTranslatedElement = createTranslatedElement;
    window.translateObject = translateObject;
    window.getTextDirection = getTextDirection;
    window.getSupportedLanguages = getSupportedLanguages;
}

// 在DOM加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguage);
} else {
    // DOM已经加载完成
    setTimeout(initLanguage, 100);
}

console.log('NūrON Garage Pro - 语言系统已加载');