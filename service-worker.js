// NūrON Garage Pro - Service Worker
const CACHE_NAME = 'nuron-garage-pro-v1.0.0';
const urlsToCache = [
    '/',
    '/index.html',
    '/css/main.css',
    '/css/theme.css',
    '/css/rtl.css',
    '/js/app.js',
    '/js/mockData.js',
    '/js/language.js',
    '/js/nurRewards.js',
    '/manifest.json'
];

// 安装Service Worker
self.addEventListener('install', event => {
    console.log('Service Worker: 安装中...');
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Service Worker: 缓存文件中...');
                return cache.addAll(urlsToCache);
            })
            .then(() => {
                console.log('Service Worker: 安装完成');
                return self.skipWaiting();
            })
    );
});

// 激活Service Worker
self.addEventListener('activate', event => {
    console.log('Service Worker: 激活中...');
    
    // 清理旧缓存
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Service Worker: 清理旧缓存:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('Service Worker: 激活完成');
            return self.clients.claim();
        })
    );
});

// 拦截网络请求
self.addEventListener('fetch', event => {
    // 排除非GET请求和非http(s)请求
    if (event.request.method !== 'GET' || !event.request.url.startsWith('http')) {
        return;
    }
    
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // 如果缓存中有，返回缓存
                if (response) {
                    console.log('Service Worker: 从缓存返回:', event.request.url);
                    return response;
                }
                
                // 否则从网络获取
                console.log('Service Worker: 从网络获取:', event.request.url);
                return fetch(event.request)
                    .then(response => {
                        // 检查是否有效响应
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }
                        
                        // 克隆响应并缓存
                        const responseToCache = response.clone();
                        caches.open(CACHE_NAME)
                            .then(cache => {
                                cache.put(event.request, responseToCache);
                            });
                        
                        return response;
                    })
                    .catch(error => {
                        console.log('Service Worker: 获取失败:', error);
                        
                        // 对于HTML页面，返回离线页面
                        if (event.request.headers.get('accept').includes('text/html')) {
                            return caches.match('/index.html');
                        }
                        
                        // 对于其他资源，返回错误
                        return new Response('网络连接失败，请检查您的网络连接', {
                            status: 408,
                            headers: { 'Content-Type': 'text/plain' }
                        });
                    });
            })
    );
});

// 处理推送通知
self.addEventListener('push', event => {
    console.log('Service Worker: 收到推送通知');
    
    const data = event.data ? event.data.json() : {};
    
    const options = {
        body: data.body || 'NūrON Garage Pro 通知',
        icon: '/images/icons/icon-192.png',
        badge: '/images/icons/icon-96.png',
        tag: 'nuron-notification',
        data: {
            url: data.url || '/'
        },
        actions: [
            {
                action: 'open',
                title: '打开应用'
            },
            {
                action: 'close',
                title: '关闭'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification(data.title || 'NūrON通知', options)
    );
});

// 处理通知点击
self.addEventListener('notificationclick', event => {
    console.log('Service Worker: 通知被点击');
    
    event.notification.close();
    
    if (event.action === 'open') {
        event.waitUntil(
            clients.openWindow(event.notification.data.url)
        );
    } else if (event.action === 'close') {
        console.log('通知被关闭');
    } else {
        // 默认点击行为
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// 处理后台同步
self.addEventListener('sync', event => {
    console.log('Service Worker: 后台同步:', event.tag);
    
    if (event.tag === 'sync-work-orders') {
        event.waitUntil(syncWorkOrders());
    } else if (event.tag === 'sync-rewards') {
        event.waitUntil(syncRewards());
    }
});

// 同步工单数据
async function syncWorkOrders() {
    console.log('同步工单数据...');
    // 这里可以添加实际的同步逻辑
    return Promise.resolve();
}

// 同步奖励数据
async function syncRewards() {
    console.log('同步奖励数据...');
    // 这里可以添加实际的同步逻辑
    return Promise.resolve();
}

// 处理消息（来自主线程）
self.addEventListener('message', event => {
    console.log('Service Worker: 收到消息:', event.data);
    
    if (event.data.type === 'CACHE_ASSETS') {
        // 缓存额外资源
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(event.data.payload);
            })
            .then(() => {
                event.ports[0].postMessage({ success: true });
            });
    } else if (event.data.type === 'GET_CACHE_INFO') {
        // 获取缓存信息
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.keys();
            })
            .then(keys => {
                event.ports[0].postMessage({
                    cacheName: CACHE_NAME,
                    cachedItems: keys.length
                });
            });
    }
});

console.log('Service Worker: 已加载');