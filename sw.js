/* Lloyds mobile banking - service worker (lets Android/desktop browsers show real notifications) */
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){if('focus' in list[i])return list[i].focus()}
    if(self.clients.openWindow)return self.clients.openWindow('./');
  }));
});
/* ready for real push messages if a push service is added later */
self.addEventListener('push',function(e){
  var d={};try{d=e.data.json()}catch(x){try{d={body:e.data.text()}}catch(y){}}
  e.waitUntil(self.registration.showNotification(d.title||'Lloyds mobile banking',{body:d.body||'',icon:d.icon,badge:d.badge,tag:d.tag||('p-'+Date.now())}));
});
