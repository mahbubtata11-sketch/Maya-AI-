MAYRA AI – Starter সংস্করণ

এটি একটি বিনামূল্যের ওয়েব অ্যাপ/PWA প্রোটোটাইপ। Android Chrome-এ চালানো যায়।

চালানোর উপায়:
1. ZIP extract করে সব ফাইল একটি HTTPS static hosting-এ আপলোড করো (যেমন GitHub Pages)।
2. Android Chrome-এ প্রকাশিত ওয়েব ঠিকানা খোলো।
3. Chrome menu > Add to Home screen নির্বাচন করো।
4. Microphone চাইলে অনুমতি দাও।

যা আছে:
- বাংলা চ্যাট UI
- Web Speech API থাকলে বাংলা ভয়েস ইনপুট
- Speech Synthesis থাকলে ভয়েস উত্তর
- YouTube ও Google খোলা
- সময়/তারিখ বলা
- ব্রাউজার সমর্থন করলে ক্যামেরা Torch API দিয়ে ফ্ল্যাশলাইট চেষ্টা

সীমাবদ্ধতা ও নিরাপত্তা:
- এটি পূর্ণ Android APK নয়।
- ওয়েবসাইট থেকে সব অ্যাপ, Wi-Fi, Bluetooth, কল, SMS ইত্যাদি নিয়ন্ত্রণ করা যায় না।
- Torch API সব ফোন/ব্রাউজারে কাজ করে না; HTTPS ও camera permission লাগতে পারে।
- ক্যামেরা স্ট্রিম কেবল টর্চ পরীক্ষার জন্য; কোনো ছবি সংরক্ষণ বা আপলোড হয় না।
- আসল AI কথোপকথনের জন্য পরবর্তী ধাপে AI API সংযুক্ত করতে হবে। API key কখনো public JavaScript-এ রাখবে না; server-side proxy দরকার।
- YouTube খুললে ব্রাউজার/YouTube-এ চলে যাবে।
- APK বানাতে Android build environment বা App Inventor-এর native project দরকার হবে।

প্রথমে এটি পরীক্ষামূলক সংস্করণ। সবকিছু কাজ করছে বলে ধরে নিও না।
