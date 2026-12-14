# Izin "Tampil di atas aplikasi lain" (hanya bisa di APK)
1. AndroidManifest.xml:  <uses-permission android:name="android.permission.SYSTEM_ALERT_WINDOW"/>
   (musik latar: FOREGROUND_SERVICE + POST_NOTIFICATIONS)
2. Di MainActivity (WebView), tambahkan jembatan:
   class Bridge(val a: Activity){ @JavascriptInterface fun requestOverlay(){
     if(!Settings.canDrawOverlays(a)) a.startActivity(Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:"+a.packageName))) } }
   webView.addJavascriptInterface(Bridge(this),"Android")
3. Buat Service yang memakai WindowManager (TYPE_APPLICATION_OVERLAY) untuk jendela melayang sungguhan di luar aplikasi.
