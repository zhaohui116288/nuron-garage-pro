// NūrON Garage Pro - Mock Data Generator
// 模拟数据生成器

// 语言配置
const NUR_REWARD_RULES = {
    COMPLETE_EQUIPMENT_SERVICE: 25,
    UPLOAD_WORK_ORDER: 10,
    SPARE_PART_VALIDATION: 5,
    CUSTOMER_5_STAR_REVIEW: 15,
    ON_TIME_DELIVERY: 8,
    CARBON_CREDIT_EARNED: 12
};

// 生成模拟用户
const generateMockUsers = () => {
    return [
        {
            id: "USER001",
            name: "Ahmed Hassan",
            role: "garage_owner",
            phone: "+971501234567",
            email: "ahmed@greengarage.ae",
            avatar: "AH",
            credits: 950,
            nurTokens: 1250,
            joinedDate: "2023-06-15",
            status: "active",
            kycVerified: true,
            region: "Dubai"
        },
        {
            id: "USER002",
            name: "Fatima Al Jaber",
            role: "technician",
            phone: "+971501234568",
            email: "fatima@greengarage.ae",
            avatar: "FA",
            credits: 720,
            nurTokens: 890,
            joinedDate: "2023-08-20",
            status: "active",
            kycVerified: true,
            region: "Dubai"
        },
        {
            id: "USER003",
            name: "Mohammed Al Rais",
            role: "finance_manager",
            phone: "+971501234569",
            email: "mohammed@greengarage.ae",
            avatar: "MA",
            credits: 880,
            nurTokens: 1100,
            joinedDate: "2023-07-10",
            status: "active",
            kycVerified: true,
            region: "Dubai"
        },
        {
            id: "USER004",
            name: "Sheikh Khalid",
            role: "node_leader",
            phone: "+971501234570",
            email: "khalid@nuron.ae",
            avatar: "SK",
            credits: 1500,
            nurTokens: 5000,
            joinedDate: "2023-01-01",
            status: "active",
            kycVerified: true,
            region: "UAE"
        }
    ];
};

// 生成模拟维修厂
const generateMockGarages = () => {
    return [
        {
            id: "GAR001",
            name: "迪拜绿色新能源维修中心",
            name_ar: "مركز دبي الأخضر لإصلاح السيارات الجديدة",
            ownerId: "USER001",
            address: "Dubai Silicon Oasis, Dubai, UAE",
            coordinates: { lat: 25.1193, lng: 55.3770 },
            rating: 4.8,
            creditScore: 950,
            status: "active",
            carbonCredits: 1250,
            insuranceFraudRate: 0.3,
            nodes: 3,
            employees: 12,
            specialization: ["EV", "Hybrid", "Battery Systems"],
            joinedDate: "2023-06-15"
        },
        {
            id: "GAR002",
            name: "阿布扎比特斯拉服务中心",
            name_ar: "مركز أبوظبي لخدمة تسلا",
            ownerId: "USER005",
            address: "Khalifa City A, Abu Dhabi, UAE",
            coordinates: { lat: 24.4279, lng: 54.4634 },
            rating: 4.9,
            creditScore: 980,
            status: "active",
            carbonCredits: 1850,
            insuranceFraudRate: 0.1,
            nodes: 5,
            employees: 18,
            specialization: ["Tesla", "EV Charging", "Software Updates"],
            joinedDate: "2023-04-20"
        },
        {
            id: "GAR003",
            name: "沙迦混合动力专家",
            name_ar: "متخصص الشارقة في السيارات الهجينة",
            ownerId: "USER006",
            address: "Al Taawun, Sharjah, UAE",
            coordinates: { lat: 25.3461, lng: 55.4211 },
            rating: 4.6,
            creditScore: 890,
            status: "active",
            carbonCredits: 920,
            insuranceFraudRate: 0.5,
            nodes: 2,
            employees: 8,
            specialization: ["Hybrid", "Toyota", "Honda"],
            joinedDate: "2023-09-10"
        }
    ];
};

// 生成模拟工单
 
// 在 generateMockWorkOrders 函数中更新工单数据，添加多语言支持
const generateMockWorkOrders = () => {
    return [
        {
            id: "WO2024001",
            garageId: "GAR001",
            technicianId: "USER002",
            customerName: "Omar Al Maktoum",
            customerName_ar: "عمر المكتوم",
            customerName_zh: "奥马尔·马克图姆",
            customerPhone: "+971501234599",
            vehicle: {
                brand: "Tesla",
                brand_ar: "تسلا",
                brand_zh: "特斯拉",
                model: "Model Y",
                model_ar: "موديل Y",
                model_zh: "Model Y",
                year: 2023,
                vin: "5YJYGDEE5PF123456",
                licensePlate: "DXB-2024",
                licensePlate_ar: "دبي 2024",
                color: "Pearl White",
                color_ar: "أبيض لؤلؤي",
                color_zh: "珍珠白",
                mileage: 12500
            },
            issue: {
                en: "Fast charging failure, slow charging speed",
                ar: "فشل الشحن السريع، بطء سرعة الشحن",
                zh: "快充故障，充电速度缓慢"
            },
            status: "in_progress",
            priority: "high",
            diagnosis: {
                suggestedByAI: {
                    en: "Charging controller failure",
                    ar: "فشل وحدة تحكم الشحن",
                    zh: "充电控制器故障"
                },
                confidence: 92,
                estimatedTime: 3,
                partsNeeded: [
                    { en: "Charging controller module", ar: "وحدة تحكم الشحن", zh: "充电控制器模块" },
                    { en: "High-voltage cable harness", ar: "حزمة كابلات الجهد العالي", zh: "高压线束" }
                ]
            },
            timeline: {
                created: "2024-01-15T08:30:00",
                accepted: "2024-01-15T09:15:00",
                started: "2024-01-15T10:00:00",
                estimatedCompletion: "2024-01-15T18:00:00"
            },
            cost: {
                labor: 1200,
                parts: 2050,
                total: 3250,
                currency: "AED",
                insuranceCovered: 2000,
                customerPays: 1250
            },
            photos: [
                { id: "PH001", type: "damage", timestamp: "2024-01-15T08:45:00", hash: "0x1234..." },
                { id: "PH002", type: "diagnosis", timestamp: "2024-01-15T10:30:00", hash: "0x5678..." }
            ],
            parts: [
                { 
                    id: "PART001", 
                    name: {
                        en: "Charging controller module",
                        ar: "وحدة تحكم الشحن",
                        zh: "充电控制器模块"
                    },
                    status: "ordered", 
                    arrivalTime: "2024-01-16T14:00:00" 
                }
            ],
            chainData: {
                txHash: "0x9a3f5b7c8d2e1f4a6b9c8d7e6f5a4b3c2d1",
                blockNumber: 19283746,
                timestamp: "2024-01-15T08:32:18"
            },
            nurReward: 10,
            carbonCredits: 25
        },
        {
            id: "WO2024002",
            garageId: "GAR001",
            technicianId: "USER002",
            customerName: "Sarah Johnson",
            customerName_ar: "سارة جونسون",
            customerName_zh: "莎拉·约翰逊",
            customerPhone: "+971501234600",
            vehicle: {
                brand: "BMW",
                brand_ar: "بي إم دبليو",
                brand_zh: "宝马",
                model: "i4",
                model_ar: "آي 4",
                model_zh: "i4",
                year: 2022,
                vin: "WBA51AR050N123457",
                licensePlate: "AUH-567",
                licensePlate_ar: "أبوظبي 567",
                color: "Black Sapphire",
                color_ar: "سفير أسود",
                color_zh: "黑色蓝宝石",
                mileage: 18500
            },
            issue: {
                en: "Significant battery range drop",
                ar: "انخفاض كبير في مدى البطارية",
                zh: "电池续航下降明显"
            },
            status: "pending_payment",
            priority: "medium",
            diagnosis: {
                suggestedByAI: {
                    en: "Battery module balancing failure",
                    ar: "فشل توازن وحدة البطارية",
                    zh: "电池模块平衡故障"
                },
                confidence: 88,
                estimatedTime: 4,
                partsNeeded: [
                    { en: "Battery balancing module", ar: "وحدة توازن البطارية", zh: "电池平衡模块" },
                    { en: "Coolant", ar: "سائل التبريد", zh: "冷却液" }
                ]
            },
            timeline: {
                created: "2024-01-14T10:15:00",
                accepted: "2024-01-14T11:00:00",
                started: "2024-01-14T13:30:00",
                completed: "2024-01-14T17:45:00"
            },
            cost: {
                labor: 1500,
                parts: 3200,
                total: 4700,
                currency: "AED",
                insuranceCovered: 0,
                customerPays: 4700
            },
            photos: [
                { id: "PH003", type: "battery", timestamp: "2024-01-14T10:30:00", hash: "0xabcd..." }
            ],
            parts: [
                { 
                    id: "PART002", 
                    name: {
                        en: "Battery balancing module",
                        ar: "وحدة توازن البطارية",
                        zh: "电池平衡模块"
                    },
                    status: "installed" 
                }
            ],
            chainData: {
                txHash: "0x8b2c7d9e1f3a5b6c7d8e9f0a1b2c3d4e5f6",
                blockNumber: 19283021,
                timestamp: "2024-01-14T10:20:45"
            },
            nurReward: 10,
            carbonCredits: 35
        },
        {
            id: "WO2024003",
            garageId: "GAR001",
            technicianId: "USER007",
            customerName: "Ali Hassan",
            customerName_ar: "علي حسن",
            customerName_zh: "阿里·哈桑",
            customerPhone: "+971501234601",
            vehicle: {
                brand: "Nissan",
                brand_ar: "نيسان",
                brand_zh: "日产",
                model: "Leaf",
                model_ar: "ليف",
                model_zh: "聆风",
                year: 2021,
                vin: "1N4AZ1CP0JC123458",
                licensePlate: "SHJ-789",
                licensePlate_ar: "الشارقة 789",
                color: "Blue Ocean",
                color_ar: "محيط أزرق",
                color_zh: "海洋蓝",
                mileage: 32500
            },
            issue: {
                en: "Unable to start, error code displayed on dashboard",
                ar: "غير قادر على البدء، رمز خطأ على لوحة العدادات",
                zh: "无法启动，仪表盘显示错误代码"
            },
            status: "completed",
            priority: "high",
            diagnosis: {
                suggestedByAI: {
                    en: "12V auxiliary battery failure",
                    ar: "فشل بطارية المساعدة 12 فولت",
                    zh: "12V辅助电池故障"
                },
                confidence: 95,
                estimatedTime: 2,
                partsNeeded: [
                    { en: "12V auxiliary battery", ar: "بطارية مساعدة 12 فولت", zh: "12V辅助电池" },
                    { en: "Battery sensor", ar: "مستشعر البطارية", zh: "电池传感器" }
                ]
            },
            timeline: {
                created: "2024-01-13T09:00:00",
                accepted: "2024-01-13T09:30:00",
                started: "2024-01-13T10:15:00",
                completed: "2024-01-13T12:45:00"
            },
            cost: {
                labor: 800,
                parts: 650,
                total: 1450,
                currency: "AED",
                insuranceCovered: 1450,
                customerPays: 0
            },
            photos: [
                { id: "PH004", type: "error_code", timestamp: "2024-01-13T09:15:00", hash: "0xef01..." },
                { id: "PH005", type: "repair", timestamp: "2024-01-13T11:30:00", hash: "0x2345..." }
            ],
            parts: [
                { 
                    id: "PART003", 
                    name: {
                        en: "12V auxiliary battery",
                        ar: "بطارية مساعدة 12 فولت",
                        zh: "12V辅助电池"
                    },
                    status: "installed" 
                }
            ],
            customerReview: {
                rating: 5,
                comment: {
                    en: "Fast and professional service, highly recommended!",
                    ar: "خدمة سريعة ومحترفة، موصى بها بشدة!",
                    zh: "快速专业的服务，强烈推荐！"
                },
                timestamp: "2024-01-13T15:20:00"
            },
            chainData: {
                txHash: "0x7c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7",
                blockNumber: 19282567,
                timestamp: "2024-01-13T09:05:12"
            },
            nurReward: 15,
            carbonCredits: 15
        }
    ];
};

// 添加一个辅助函数来获取本地化数据
function getLocalizedOrderData(order, lang = 'en') {
    return {
        ...order,
        customerName: order.customerName_? order[`customerName_${lang}`] || order.customerName : order.customerName,
        vehicle: {
            ...order.vehicle,
            brand: order.vehicle.brand_? order.vehicle[`brand_${lang}`] || order.vehicle.brand : order.vehicle.brand,
            model: order.vehicle.model_? order.vehicle[`model_${lang}`] || order.vehicle.model : order.vehicle.model,
            licensePlate: order.vehicle.licensePlate_? order.vehicle[`licensePlate_${lang}`] || order.vehicle.licensePlate : order.vehicle.licensePlate,
            color: order.vehicle.color_? order.vehicle[`color_${lang}`] || order.vehicle.color : order.vehicle.color
        },
        issue: typeof order.issue === 'object' ? order.issue[lang] || order.issue.en : order.issue,
        diagnosis: {
            ...order.diagnosis,
            suggestedByAI: typeof order.diagnosis.suggestedByAI === 'object' 
                ? order.diagnosis.suggestedByAI[lang] || order.diagnosis.suggestedByAI.en 
                : order.diagnosis.suggestedByAI,
            partsNeeded: order.diagnosis.partsNeeded.map(part => 
                typeof part === 'object' ? part[lang] || part.en : part
            )
        },
        parts: order.parts.map(part => ({
            ...part,
            name: typeof part.name === 'object' ? part.name[lang] || part.name.en : part.name
        }))
    };
}

 
// 生成模拟租赁设备
const generateMockEquipment = () => {
    return [
        {
            id: "EQP001",
            name: "EV诊断仪 NODE BOX Pro",
            name_ar: "مشخص EV برو NODE BOX",
            type: "diagnostic",
            serialNumber: "NBX-2023-PRO-001",
            manufacturer: "NūrON Technologies",
            monthlyFee: 1200,
            currency: "AED",
            purchaseDate: "2023-06-15",
            leaseStart: "2023-07-01",
            leaseDuration: 36,
            remainingMonths: 28,
            utilization: 85,
            status: "active",
            location: "GAR001",
            lastMaintenance: "2024-01-10",
            nextMaintenance: "2024-02-10",
            eligibleForReplace: true,
            sukukId: "SUK001"
        },
        {
            id: "EQP002",
            name: "电池测试工作站",
            name_ar: "محطة اختبار البطاريات",
            type: "battery_testing",
            serialNumber: "BTW-2023-001",
            manufacturer: "ElectroTest",
            monthlyFee: 850,
            currency: "AED",
            purchaseDate: "2023-08-20",
            leaseStart: "2023-09-01",
            leaseDuration: 36,
            remainingMonths: 30,
            utilization: 72,
            status: "active",
            location: "GAR001",
            lastMaintenance: "2024-01-05",
            nextMaintenance: "2024-02-05",
            eligibleForReplace: false,
            sukukId: "SUK002"
        },
        {
            id: "EQP003",
            name: "高压安全工具套件",
            name_ar: "مجموعة أدوات السلامة للجهد العالي",
            type: "safety_tools",
            serialNumber: "HVT-2023-001",
            manufacturer: "SafeEV",
            monthlyFee: 450,
            currency: "AED",
            purchaseDate: "2023-07-10",
            leaseStart: "2023-08-01",
            leaseDuration: 24,
            remainingMonths: 19,
            utilization: 91,
            status: "active",
            location: "GAR001",
            lastMaintenance: "2024-01-15",
            nextMaintenance: "2024-04-15",
            eligibleForReplace: true,
            sukukId: "SUK003"
        }
    ];
};

// 生成模拟备件
const generateMockSpareParts = () => {
    return [
        {
            id: "PART001",
            name: "特斯拉充电控制器模块",
            name_ar: "وحدة تحكم شحن تسلا",
            partNumber: "TSLA-CCM-2023",
            compatibleWith: ["Tesla Model Y", "Tesla Model 3"],
            manufacturer: "Tesla Inc.",
            supplier: "NūrON Supply Chain",
            price: 1850,
            currency: "AED",
            stock: 3,
            minStock: 2,
            deliveryTime: 48,
            nfcId: "NFC001",
            chainHash: "0x1a2b3c4d5e6f7890",
            lastValidation: "2024-01-14T15:30:00",
            validationStatus: "valid"
        },
        {
            id: "PART002",
            name: "BMW i4电池平衡模块",
            name_ar: "وحدة توازن بطارية BMW i4",
            partNumber: "BMW-BBM-i4",
            compatibleWith: ["BMW i4", "BMW iX3"],
            manufacturer: "BMW Group",
            supplier: "NūrON Supply Chain",
            price: 2750,
            currency: "AED",
            stock: 1,
            minStock: 2,
            deliveryTime: 72,
            nfcId: "NFC002",
            chainHash: "0x2b3c4d5e6f7890a1",
            lastValidation: "2024-01-13T10:15:00",
            validationStatus: "valid"
        },
        {
            id: "PART003",
            name: "EV专用12V辅助电池",
            name_ar: "بطارية مساعدة 12V خاصة بالسيارات الكهربائية",
            partNumber: "EV-12V-2023",
            compatibleWith: ["Nissan Leaf", "Chevrolet Bolt", "Hyundai Kona EV"],
            manufacturer: "Panasonic",
            supplier: "NūrON Supply Chain",
            price: 450,
            currency: "AED",
            stock: 8,
            minStock: 5,
            deliveryTime: 24,
            nfcId: "NFC003",
            chainHash: "0x3c4d5e6f7890a1b2",
            lastValidation: "2024-01-12T14:20:00",
            validationStatus: "valid"
        },
    
        {
            id: "PART004",
            name: {
                en: "High Voltage Cable Harness",
                ar: "حزمة كابلات الجهد العالي",
                zh: "高压线束"
            },
            partNumber: "HV-CH-2023",
            compatibleWith: ["Tesla Model 3/Y", "BMW i4", "Audi e-tron"],
            manufacturer: "Bosch",
            supplier: "NūrON Supply Chain",
            price: 850,
            currency: "AED",
            stock: 5,
            minStock: 3,
            deliveryTime: 24,
            nfcId: "NFC004",
            chainHash: "0x4d5e6f7890a1b2c3",
            lastValidation: "2024-01-12T11:30:00",
            validationStatus: "valid"
        },
        {
            id: "PART005",
            name: {
                en: "Battery Coolant",
                ar: "سائل تبريد البطارية",
                zh: "电池冷却液"
            },
            partNumber: "BC-5000",
            compatibleWith: ["All EV Models"],
            manufacturer: "Castrol",
            supplier: "NūrON Supply Chain",
            price: 120,
            currency: "AED",
            stock: 25,
            minStock: 10,
            deliveryTime: 12,
            nfcId: "NFC005",
            chainHash: "0x5e6f7890a1b2c3d4",
            lastValidation: "2024-01-15T09:45:00",
            validationStatus: "valid"
        },
        {
            id: "PART006",
            name: {
                en: "EV Charging Port",
                ar: "منفذ شحن السيارات الكهربائية",
                zh: "EV充电端口"
            },
            partNumber: "EV-CP-TYPE2",
            compatibleWith: ["Tesla", "BMW", "Audi", "Mercedes EQ"],
            manufacturer: "ABB",
            supplier: "NūrON Supply Chain",
            price: 950,
            currency: "AED",
            stock: 2,
            minStock: 2,
            deliveryTime: 48,
            nfcId: "NFC006",
            chainHash: "0x6f7890a1b2c3d4e5",
            lastValidation: "2024-01-14T16:20:00",
            validationStatus: "valid"
        },
        {
            id: "PART007",
            name: {
                en: "Electric Motor Controller",
                ar: "وحدة تحكم المحرك الكهربائي",
                zh: "电机控制器"
            },
            partNumber: "EMC-2023-PRO",
            compatibleWith: ["Tesla Model S/X", "Lucid Air", "Rivian"],
            manufacturer: "Continental",
            supplier: "NūrON Supply Chain",
            price: 3200,
            currency: "AED",
            stock: 1,
            minStock: 1,
            deliveryTime: 72,
            nfcId: "NFC007",
            chainHash: "0x7890a1b2c3d4e5f6",
            lastValidation: "2024-01-13T14:10:00",
            validationStatus: "valid"
        },
        {
            id: "PART008",
            name: {
                en: "Regenerative Braking Module",
                ar: "وحدة الكبح التجديدي",
                zh: "再生制动模块"
            },
            partNumber: "RBM-2023",
            compatibleWith: ["Hybrid Vehicles", "EV with Regen Braking"],
            manufacturer: "Brembo",
            supplier: "NūrON Supply Chain",
            price: 1800,
            currency: "AED",
            stock: 3,
            minStock: 2,
            deliveryTime: 36,
            nfcId: "NFC008",
            chainHash: "0x890a1b2c3d4e5f67",
            lastValidation: "2024-01-12T10:15:00",
            validationStatus: "valid"
        }
    
    ];
};

// 生成模拟交易
const generateMockTransactions = () => {
    return [
        {
            id: "TX001",
            workOrderId: "WO2024003",
            amount: 1450,
            currency: "AED",
            type: "insurance_payment",
            status: "completed",
            timestamp: "2024-01-13T13:30:00",
            chainHash: "0x4d5e6f7890a1b2c3",
            splits: [
                { recipient: "garage", amount: 1305, percentage: 90 },
                { recipient: "platform", amount: 72.5, percentage: 5 },
                { recipient: "node", amount: 72.5, percentage: 5 }
            ]
        },
        {
            id: "TX002",
            workOrderId: "WO2024002",
            amount: 4700,
            currency: "AED",
            type: "customer_payment",
            status: "pending",
            timestamp: "2024-01-14T17:50:00",
            chainHash: "0x5e6f7890a1b2c3d4",
            splits: [
                { recipient: "garage", amount: 4230, percentage: 90 },
                { recipient: "platform", amount: 235, percentage: 5 },
                { recipient: "node", amount: 235, percentage: 5 }
            ]
        }
    ];
};

// 生成模拟酋长节点
const generateMockNodes = () => {
    return [
        {
            id: "NODE001",
            leaderName: "Sheikh Khalid Al Maktoum",
            region: "Dubai",
            joinedDate: "2023-01-01",
            status: "active",
            garagesCount: 12,
            totalRevenue: 1250000,
            monthlyEarnings: 62500,
            rating: 4.9,
            auctions: [
                { id: "AUCTION001", item: "新维修厂名额", status: "active", currentBid: 50000 },
                { id: "AUCTION002", item: "高级设备租赁权", status: "upcoming" }
            ]
        },
        {
            id: "NODE002",
            leaderName: "Sheikh Ahmed Al Nahyan",
            region: "Abu Dhabi",
            joinedDate: "2023-02-15",
            status: "active",
            garagesCount: 8,
            totalRevenue: 890000,
            monthlyEarnings: 44500,
            rating: 4.8,
            auctions: [
                { id: "AUCTION003", item: "阿布扎比区域代理", status: "completed", winningBid: 75000 }
            ]
        }
    ];
};

// 生成模拟NUR奖励记录
const generateMockRewards = () => {
    return [
        {
            id: "REWARD001",
            userId: "USER002",
            amount: 25,
            type: "equipment_service",
            description: "完成EV诊断仪维护服务",
            timestamp: "2024-01-15T10:30:00",
            status: "claimed",
            transactionHash: "0x6f7890a1b2c3d4e5"
        },
        {
            id: "REWARD002",
            userId: "USER002",
            amount: 10,
            type: "work_order_upload",
            description: "上传工单 WO2024001",
            timestamp: "2024-01-15T08:45:00",
            status: "claimed",
            transactionHash: "0x7890a1b2c3d4e5f6"
        },
        {
            id: "REWARD003",
            userId: "USER002",
            amount: 15,
            type: "customer_review",
            description: "收到5星客户评价",
            timestamp: "2024-01-13T15:25:00",
            status: "claimed",
            transactionHash: "0x890a1b2c3d4e5f67"
        }
    ];
};

// 主数据对象
const mockData = {
    users: generateMockUsers(),
    garages: generateMockGarages(),
    workOrders: generateMockWorkOrders(),
    equipment: generateMockEquipment(),
    spareParts: generateMockSpareParts(),
    transactions: generateMockTransactions(),
    nodes: generateMockNodes(),
    rewards: generateMockRewards(),
    settings: {
        currentUser: "USER001",
        currentGarage: "GAR001",
        language: "en",
        currency: "AED",
        theme: "light"
    }
};

// 数据获取函数
const getMockData = {
    getCurrentUser: () => mockData.users.find(u => u.id === mockData.settings.currentUser),
    getCurrentGarage: () => mockData.garages.find(g => g.id === mockData.settings.currentGarage),
    getActiveWorkOrders: () => mockData.workOrders.filter(wo => wo.status !== 'completed'),
    getRecentWorkOrders: (limit = 5, lang = window.currentLanguage || 'en') => {
        const orders = mockData.workOrders.slice(0, limit);
        return orders.map(order => getLocalizedOrderData(order, lang));
    },
    getEquipment: () => mockData.equipment.filter(e => e.location === mockData.settings.currentGarage),
    getUserRewards: (userId) => mockData.rewards.filter(r => r.userId === userId),
    calculateTotalNUR: (userId) => {
        const rewards = mockData.rewards.filter(r => r.userId === userId);
        return rewards.reduce((total, reward) => total + reward.amount, 0);
    },
    getNodeInfo: (nodeId) => mockData.nodes.find(n => n.id === nodeId),
    getTransactionsByGarage: (garageId) => {
        return mockData.transactions.filter(tx => {
            const wo = mockData.workOrders.find(w => w.id === tx.workOrderId);
            return wo && wo.garageId === garageId;
        });
    }
};

// 导出到全局作用域
if (typeof window !== 'undefined') {
    window.mockData = mockData;
    window.getMockData = getMockData;
    window.NUR_REWARD_RULES = NUR_REWARD_RULES;
}

console.log('NūrON Garage Pro - Mock data loaded successfully');
console.log(`Loaded: ${mockData.workOrders.length} work orders, ${mockData.equipment.length} equipment, ${mockData.users.length} users`);