// // public/firebase-messaging-sw.js
// /* eslint-disable no-undef */
// importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
// importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

// firebase.initializeApp({
//   apiKey: "AIzaSyBSSjCvx29TnDm4OOrL7YFayv6iMHYn494",
//   authDomain: "vision-notification.firebaseapp.com",
//   projectId: "vision-notification",
//   messagingSenderId: "652023042614",
//   appId: "1:652023042614:web:e5f5869f363bb92dac7e97",
// });

// const messaging = firebase.messaging();


// messaging.onBackgroundMessage(function (payload) {
//   console.log("[firebase-messaging-sw.js] Background message received:", payload);

//   const title = payload.data?.title || "🔔 Notification";
//   const body = payload.data?.body || "";
//   const click_action = payload.data?.click_action || "https://kary.visioninformatics.in/#/timetable";

//   const notificationOptions = {
//     body,
//     data: {
//       click_action,
//     },
//   };

//   self.registration.showNotification(title, notificationOptions);
// });

// self.addEventListener('notificationclick', function (event) {
//   event.notification.close();

//   const click_action = event.notification.data?.click_action || '/';

//   event.waitUntil(
//     clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
//       for (const client of clientList) {
//         console.log("Matching client:", client.url);
//         // Match by origin only (ignore hash)
//         const cleanedClientUrl = client.url.split('#')[0];
//         const cleanedClickAction = click_action.split('#')[0];

//         if (cleanedClientUrl === cleanedClickAction && 'focus' in client) {
//           return client.focus();
//         }
//       }

//       // Fallback if no existing window matched
//       if (clients.openWindow) {
//         return clients.openWindow(click_action);
//       }
//     })
//   );
// });



/* eslint-disable no-undef */
// Firebase service worker file: public/firebase-messaging-sw.js

importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

// 🔐 Firebase config
firebase.initializeApp({
  apiKey: "AIzaSyBSSjCvx29TnDm4OOrL7YFayv6iMHYn494",
  authDomain: "vision-notification.firebaseapp.com",
  projectId: "vision-notification",
  messagingSenderId: "652023042614",
  appId: "1:652023042614:web:e5f5869f363bb92dac7e97",
});

const messaging = firebase.messaging();

// 🔔 Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log("[firebase-messaging-sw.js] Background message received:", payload);

  const title = payload.data?.title || "🔔 Notification";
  const body = payload.data?.body || "You have a new message.";
  const click_action = payload.data?.click_action || "https://kary.visioninformatics.in/#/timetable";

  const notificationOptions = {
    body,
    data: { click_action },
  };

  self.registration.showNotification(title, notificationOptions);
});

// // 🖱 Handle notification click
// self.addEventListener("notificationclick", (event) => {
//   console.log("[firebase-messaging-sw.js] Notification clicked:", event);

//   event.notification.close();
//   const click_action = event.notification.data?.click_action || "https://kary.visioninformatics.in/";

//   event.waitUntil(
//     clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
//       for (const client of clientList) {
//         const cleanedClientUrl = client.url.split("#")[0];
//         const cleanedClickAction = click_action.split("#")[0];

//         // If base URL matches, focus the tab
//         if (cleanedClientUrl === cleanedClickAction && "focus" in client) {
//           console.log("✅ Focusing existing tab:", client.url);
//           return client.focus();
//         }
//       }

//       // If no matching tab, open new one
//       if (clients.openWindow) {
//         console.log("🆕 Opening new tab:", click_action);
//         return clients.openWindow(click_action);
//       }
//     })
//   );
// });


// 🖱 Handle notification click
self.addEventListener("notificationclick", (event) => {
  console.log("[firebase-messaging-sw.js] Notification clicked:", event);

  event.notification.close();
  const click_action = event.notification.data?.click_action || "https://kary.visioninformatics.in/";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        // Direct comparison without removing hash
        if (client.url === click_action && "focus" in client) {
          console.log("✅ Focusing existing tab:", client.url);
          return client.focus();
        }
      }

      // If no matching tab, open new one
      if (clients.openWindow) {
        console.log("🆕 Opening new tab:", click_action);
        return clients.openWindow(click_action);
      }
    })
  );
});
