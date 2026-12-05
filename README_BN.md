# Multi Google Sheets School APK — নতুন প্রজেক্ট

এই প্যাকেজে আছে:
- `android/` — Android Studio ছাড়াই GitHub Actions দিয়ে APK build করার Android project
- `apps_script/Code.gs` এবং `apps_script/Index.html` — একাধিক Google Spreadsheet যুক্ত করে ডেটা দেখা ও পরিবর্তনের Apps Script Web App
- `.github/workflows/build-apk.yml` — GitHub Actions build workflow

## গুরুত্বপূর্ণ
এইটি একটি নতুন starter project। প্রথমে Apps Script deploy করতে হবে, তারপর Android অ্যাপে Web App URL বসাতে হবে। Google Sheets-এর access শুধুমাত্র সেই Google account/permissions অনুযায়ী হবে যেটি Apps Script deploy-তে নির্বাচন করেছেন।

## ধাপ 1 — Google Apps Script তৈরি
1. https://script.google.com খুলুন।
2. **New project** তৈরি করুন।
3. `apps_script/Code.gs`-এর সম্পূর্ণ কোড `Code.gs`-এ paste করুন।
4. বাম পাশে `+` → **HTML** নির্বাচন করে ফাইলের নাম `Index` দিন।
5. `apps_script/Index.html`-এর সম্পূর্ণ কোড সেখানে paste করুন।
6. Save করুন।

## ধাপ 2 — Web App Deploy
1. **Deploy → New deployment** নির্বাচন করুন।
2. Type হিসেবে **Web app** নির্বাচন করুন।
3. Execute as: **Me** নির্বাচন করুন।
4. Who has access: আপনার প্রয়োজন অনুযায়ী নির্বাচন করুন। ব্যক্তিগত/স্কুল ব্যবহারে access সীমিত রাখুন; “Anyone” দিলে লিংক থাকা যে কেউ অ্যাপ খুলতে পারে।
5. Deploy করে Web App URL কপি করুন।
6. প্রথমবার অনুমতি চাইলে নিজের Google account দিয়ে authorize করুন।

## ধাপ 3 — GitHub-এ নতুন Repository
1. GitHub-এ নতুন repository তৈরি করুন: `multi-sheets-school-apk`
2. ZIP extract করুন।
3. ZIP-এর ভেতরের সব ফাইল ও folder GitHub repository-তে upload করুন। ZIP ফাইলটি নিজে upload করবেন না; extract করা contents upload করবেন।
4. `Actions` tab খুলুন।
5. `Build Android APK` workflow চালু/Run workflow করুন। Push করলেও build শুরু হবে।
6. সফল হলে workflow run → **Artifacts** → `school-management-debug-apk` download করুন।

## ধাপ 4 — অ্যাপে Web App URL
1. APK install করে খুলুন।
2. Apps Script থেকে পাওয়া Web App URL paste করুন।
3. **Save & Open** চাপুন।
4. Web App-এর ভেতর থেকে **Spreadsheet ID** যোগ করুন। Sheet URL-এর `/d/` এবং `/edit`-এর মাঝের অংশটাই Spreadsheet ID।

## কী কী কাজ করবে
- একাধিক Google Spreadsheet যুক্ত করা
- যুক্ত Spreadsheet-এর তালিকা দেখা
- Spreadsheet-এর প্রথম tab-এর data দেখা
- নতুন row যোগ করা
- বিদ্যমান row update করা
- row delete করা

প্রথম সংস্করণে spreadsheet-টির প্রথম tab ব্যবহার করা হয়। আলাদা worksheet/tab নির্বাচন এবং role-based school modules পরের ধাপে যোগ করা যাবে।

## নিরাপত্তা
- Spreadsheet ID-গুলো Apps Script User Properties-এ সংরক্ষিত হয়।
- Web App URL ও spreadsheet ID কাউকে প্রকাশ করবেন না।
- Deploy access সীমিত রাখুন। স্কুলের সংবেদনশীল student data ব্যবহারের আগে Google Workspace/admin policy ও privacy requirements যাচাই করুন।
- Delete করলে row স্থায়ীভাবে মুছে যেতে পারে। বাস্তব ডেটার আগে test spreadsheet দিয়ে পরীক্ষা করুন।
