# ARMAN APP STORE — Native Android
এটি Kotlin দিয়ে তৈরি Android অ্যাপ; WebView/PWA wrapper নয়।
- Package: com.arman.appstore
- Minimum Android: 6.0
- GitHub Actions workflow: Build native Android APK
- Output artifact: ARMAN-APP-STORE-debug-apk

গুরুত্বপূর্ণ: ফোনে থাকা PWA-কে native APK দিয়ে সরাসরি আপডেট করা যাবে না; প্রথমবার native app আলাদাভাবে ইনস্টল করতে হবে। ভবিষ্যৎ seamless update-এর জন্য একই applicationId এবং স্থায়ী release signing key লাগবে। বর্তমান workflow পরীক্ষার জন্য debug APK তৈরি করে।
