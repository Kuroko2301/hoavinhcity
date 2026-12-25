/* Hoa Vinh City · trợ lý thông báo (v68, v170 thêm thông báo đẩy). Không lưu đệm trang, chỉ hiện thông báo và mở app khi bấm. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'Hoa Vinh City',{body:d.body||'',tag:d.tag||'hv',renotify:true,icon:'icon-1024.png?v=225',badge:'icon-192.png?v=225',vibrate:[200,100,200],data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
 e.waitUntil((async()=>{const ds=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 for(const c of ds){if('focus' in c){try{if(url!==self.registration.scope&&'navigate' in c)await c.navigate(url)}catch(x){}return c.focus()}}if(self.clients.openWindow)return self.clients.openWindow(url)})())});
