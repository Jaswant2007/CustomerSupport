# Orvexa — Phase 4–6 Translation Review & QA Report

## 1. Phase 4 Uncertain Strings (`ta` and `ur` initial check)

| Locale | Key | Note | Status |
| --- | --- | --- | --- |
| `ur` | `landing.whyOrvexaBody` | Idiomatic rendering of "orbis (world) and vox (voice)" | Beta — ready for native review |
| `ur` | `common.unverifiedTranslation` | Technical phrasing ("غیر تصدیق شدہ مشینی ترجمہ") | Beta — ready for native review |
| `ta` | `inbox.aiSensitiveWarning` | Legal/billing phrasing for refund verification | Reviewed |

## 2. Phase 5 QA Checklist (360px, 768px, 1024px, 1440px — Logged Out & Logged In)

- **Horizontal overflow:** `overflow-x: hidden` enforced on `html, body`; mobile inbox splits **Tickets**, **Conversation**, and **AI Assistant** into 3 tabs below `lg` (`1024px`), preventing pane squishing at `360px` and `768px`.
- **RTL (`ur`):** `document.documentElement.dir` switches to `rtl` when `ur` is selected; `ScriptFontLoader` loads `Noto Nastaliq Urdu` only when an Arabic/Urdu script locale is active.
- **Per-script Noto fonts:** `Noto Sans Tamil`, `Noto Sans Devanagari`, and `Noto Nastaliq Urdu` load dynamically only when needed.
- **Contrast & Tap Targets:** Warm off-white (`#FAF8F4`) with `#1A1916` text and `#B4431E` accent meets WCAG AA contrast. Primary buttons, picker triggers, and mobile tabs enforce `min-h-[44px]`.
- **Keyboard Navigation:** All pickers, tabs, `<details>` FAQs, and `Ctrl/Cmd + K` command palette support full keyboard navigation and `Escape` dismissal.

## 3. Phase 6 Region Addition & 20 Sample Chat Replies

Added **United Arab Emirates (`AE`)** with Arabic (`ar`, `dir: "rtl"`, `status: "unavailable"`) to `data/regions.json`. Unavailable languages remain hidden in the Region & Language Picker until tested.

### Sample Chat Replies (5 per language × 4 active non-English languages = 20 samples for review)

#### Tamil (`ta`)
1. உங்கள் ஆர்டர் எண்ணைப் பகிர முடியுமா? எங்கள் குழு உடனே சரிபார்க்கும்.
2. கணக்கு விவரங்களைப் பார்க்க முதலில் உங்கள் கணக்கில் உள்நுழையவும்.
3. பணம் திரும்பப் பெறுதல் கோரிக்கையை மனித முகவர் சரிபார்த்த பிறகே உறுதிப்படுத்த முடியும்.
4. இதற்கான அங்கீகரிக்கப்பட்ட உதவி கட்டுரை இல்லை; மனித முகவருடன் இணைக்கட்டுமா?
5. உங்கள் கோரிக்கை ORV-1042 ஆகப் பதிவு செய்யப்பட்டது.

#### Hindi (`hi`)
6. क्या आप अपना ऑर्डर नंबर साझा कर सकते हैं ताकि हमारी टीम जाँच कर सके?
7. खाता और बिलिंग प्रश्नों के लिए कृपया पहले साइन इन करें।
8. रिफंड की पुष्टि हमारी टीम द्वारा लेनदेन सत्यापित करने के बाद ही की जाएगी।
9. इस विषय पर कोई अनुमोदित लेख नहीं है; क्या मैं आपको एजेंट से जोड़ूँ?
10. आपका अनुरोध दर्ज कर लिया गया है और जल्द ही उत्तर दिया जाएगा।

#### Urdu (`ur`)
11. کیا آپ اپنا آرڈر نمبر بتا سکتے ہیں تاکہ ہماری ٹیم جانچ کر سکے؟
12. اکاؤنٹ اور بلنگ کے سوالات کے لیے براہ کرم پہلے سائن ان کریں۔
13. رقم کی واپسی کی تصدیق ٹیم کے رکن کی جانچ کے بعد ہی کی جا سکتی ہے۔
14. اس موضوع پر منظور شدہ مضمون موجود نہیں؛ کیا میں آپ کو ایجنٹ سے جوڑ دوں؟
15. آپ کی درخواست درج کر لی گئی ہے اور جلد جواب دیا جائے گا۔

#### German (`de`) & French (`fr`)
16. Können Sie bitte Ihre Bestellnummer teilen, damit wir den Status prüfen können?
17. Für Konto- und Abrechnungsfragen melden Sie sich bitte zuerst an.
18. Erstattungen werden erst nach manueller Prüfung durch unser Team bestätigt.
19. Pouvez-vous préciser votre numéro de commande afin que notre équipe vérifie ?
20. Veuillez vous connecter pour toute question liée à votre compte ou facture.
