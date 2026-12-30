diff --git a/tmp/Minecraft-webos/app/gamepad.js b/tmp/Minecraft-webos/app/gamepad.js
index 0000000..0000000 100644
--- a/tmp/Minecraft-webos/app/gamepad.js
+++ b/tmp/Minecraft-webos/app/gamepad.js
@@ -7,6 +7,7 @@
   var hotbarSlot = 1;
   var lockedCanvas = null;
   var canvas = null;
+  var remoteBackDown = false;
   var shoulderWasDown = { previous: false, next: false };
 
   var keyByButton = {
@@ -119,9 +120,12 @@
     if (event.keyCode === 461 || event.which === 461) {
       event.preventDefault();
       event.stopPropagation();
-      if (event.type === "keydown") {
+      if (event.type === "keydown" && !remoteBackDown) {
+        remoteBackDown = true;
         keyEvent({ key: "Escape", code: "Escape" }, "keydown");
         keyEvent({ key: "Escape", code: "Escape" }, "keyup");
+      } else if (event.type === "keyup") {
+        remoteBackDown = false;
       }
     }
   }
@@ -206,8 +210,8 @@
 
     var lookX = pad ? axisValue(pad.axes[2]) : 0;
     var lookY = pad ? axisValue(pad.axes[3]) : 0;
-    emitMouseMove(Math.sign(lookX) * Math.pow(Math.abs(lookX), 1.5) * 18,
-      Math.sign(lookY) * Math.pow(Math.abs(lookY), 1.5) * 18);
+    emitMouseMove(Math.sign(lookX) * Math.pow(Math.abs(lookX), 1.5) * 8,
+      Math.sign(lookY) * Math.pow(Math.abs(lookY), 1.5) * 8);
 
     requestAnimationFrame(poll);
   }
