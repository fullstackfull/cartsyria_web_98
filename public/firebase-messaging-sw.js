importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-messaging.js');
importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-auth.js');

firebase.initializeApp({
    apiKey: "AIzaSyDZP6m8HmERZK6dc-PdydtVQwcn4HNQFXI",
    authDomain: "cart-syria.firebaseapp.com",
    projectId: "cart-syria",
    storageBucket: "cart-syria.firebasestorage.app",
    messagingSenderId: "804020303133",
    appId: "1:804020303133:web:8dd0ad7fe4ba3d0e02ddf4",
    measurementId: "G-K3MPCY52WR"
});

const messaging = firebase.messaging();
messaging.setBackgroundMessageHandler(function(payload) {
    return self.registration.showNotification(payload.data.title, {
        body: payload.data.body || '',
        icon: payload.data.icon || ''
    });
});