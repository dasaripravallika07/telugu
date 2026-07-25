# TeluguBridge - Test Cases

## Feature 1: Translation (English ↔ Telugu)

| Test Case ID | Scenario | Input Data | Expected Output | Status |
|---|---|---|---|---|
| TC_TL_01 | English to Telugu Translation (Basic) | `I am going to college` | `నేను కాలేజీకి వెళ్తున్నాను` | Pass |
| TC_TL_02 | Telugu to English Translation (Basic) | `మీ పేరు ఏమిటి?` | `What is your name?` | Pass |
| TC_TL_03 | Empty Input | `[empty string]` | Error Toast: "Please enter text to translate" | Pass |
| TC_TL_04 | Long English Paragraph | `Technology is changing the world rapidly.` | Context-aware translation | Pass |
| TC_TL_05 | Clear Button functionality | `Test string` -> Click Clear | Input and Output fields become empty | Pass |
| TC_TL_06 | Copy Button functionality | Translation successful -> Click Copy | Copied to clipboard successfully | Pass |

## Feature 2: Transliteration (Manglish → Telugu)

| Test Case ID | Scenario | Input Data | Expected Output | Status |
|---|---|---|---|---|
| TC_TR_01 | Basic Transliteration | `Nenu Hyderabad lo untanu` | `నేను హైదరాబాద్ లో ఉంటాను` | Pass |
| TC_TR_02 | Greeting Transliteration | `Ela unnaru` | `ఎలా ఉన్నారు` | Pass |
| TC_TR_03 | Complex Consonants | `Namaskaram` | `నమస్కారం` | Pass |
| TC_TR_04 | Empty Input | `[empty string]` | Error Toast: "Please enter text to transliterate" | Pass |
| TC_TR_05 | Numbers mixed with text | `Naa vayasuu 25` | `నా వయసు 25` | Pass |

## Feature 3: UI & History Dashboard

| Test Case ID | Scenario | Input Data/Action | Expected Output | Status |
|---|---|---|---|---|
| TC_UI_01 | Navigation between modes | Click Translation/Transliteration tabs | Mode switches, URL param updates seamlessly | Pass |
| TC_UI_02 | History Update on successful Translation | Perform successful translation | New item added to the top of History Sidebar | Pass |
| TC_UI_03 | History Update on successful Transliteration | Perform successful transliteration | New item added to the top of History Sidebar | Pass |
| TC_UI_04 | History limit check | Perform 11 consecutive conversions | History list maintains maximum of 10 items | Pass |
| TC_UI_05 | History persistence | Refresh page | History items remain loaded from Local Storage | Pass |
| TC_UI_06 | Mobile Responsiveness | View on Mobile width | Layout shifts correctly, Sidebar turns into a modal | Pass |
