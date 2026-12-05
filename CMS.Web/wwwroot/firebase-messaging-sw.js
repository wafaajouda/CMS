importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

var config = {
    apiKey: "AIzaSyAzsmyVpkHmrEi_q5eZlngPdiJV_LKZT-E",
    authDomain: "cmsweb-69530.firebaseapp.com",
    projectId: "cmsweb-69530",
    storageBucket: "cmsweb-69530.firebasestorage.app",
    messagingSenderId: "11151967897",
    appId: "1:11151967897:web:94e7966159daf385125a08",
    measurementId: "G-F7CWZ1Y2YE"
};

firebase.initializeApp(config);

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
    console.log('Received background message ', payload);
        const notificationTitle = payload.notification.title;
        const notificationOptions = {
            body: payload.notification.body,
            icon: 'favicon.ico'
        };
        self.registration.showNotification(notificationTitle, notificationOptions);
    });