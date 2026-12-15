// สร้างอัตโนมัติจาก ex/*.md ด้วย node tools/convert-ex.js ห้ามแก้ไฟล์นี้ตรง ๆ
const QUESTION_BANK_EX = [
 {
  "id": "ex3_1-1",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "4, 9, 19, 39, 79, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "149",
   "159",
   "169",
   "158"
  ],
  "answer": 1,
  "explanation": "วิธีคิด: คูณ 2 แล้วบวก 1 ($4\\times2+1=9, 9\\times2+1=19, 19\\times2+1=39, 39\\times2+1=79 \\rightarrow 79\\times2+1 = 159$)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-2",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "5, 6, 10, 19, 35, 60, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "100",
   "85",
   "105",
   "96"
  ],
  "answer": 3,
  "explanation": "วิธีคิด: ผลต่างบวกเพิ่มด้วยเลขยกกำลังสอง ($+1^2, +2^2, +3^2, +4^2, +5^2 \\rightarrow 60 + 6^2 = 60 + 36 = 96$)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-3",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "100, 98, 94, 88, 80, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "70",
   "68",
   "74",
   "72"
  ],
  "answer": 0,
  "explanation": "วิธีคิด: ลบออกทีละเลขคู่ ($-2, -4, -6, -8 \\rightarrow 80 - 10 = 70$)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-4",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 3, 5, 8, 13, 21, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "31",
   "35",
   "34",
   "33"
  ],
  "answer": 2,
  "explanation": "วิธีคิด: อนุกรมฟีโบนัชชี นำ 2 ตัวหน้าบวกกันได้ตัวถัดไป ($13 + 21 = 34$)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-5",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{2}{3}, \\frac{5}{8}, \\frac{13}{21}, \\frac{34}{55}, ...$ ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{89}{134}$",
   "$\\frac{68}{110}$",
   "$\\frac{75}{120}$",
   "$\\frac{89}{144}$"
  ],
  "answer": 3,
  "explanation": "วิธีคิด: เศษตัวถัดไป = เศษ + ส่วน ($34+55=89$), ส่วนตัวถัดไป = ส่วน + เศษตัวใหม่ ($55+89=144$)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-6",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $A > D$\nข้อสรุปที่ 2: $B > E$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 0,
  "explanation": "เชื่อมได้ $A > B \\ge C = D > E$ ดังนั้น $A > D$ (จริง) และ $B > E$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $A > B \\ge C = D$ และ $E < C$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_1-7",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $A = E$\nข้อสรุปที่ 2: $D < E$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 1,
  "explanation": "จาก $A > D > E$ ทำให้ $A = E$ เป็นไปไม่ได้ (เท็จ) และ $D < E$ ตรงข้ามความจริง (เท็จ)",
  "shortcut": "",
  "passage": "กำหนดให้ $A > B \\ge C = D$ และ $E < C$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_1-8",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $B = D$\nข้อสรุปที่ 2: $A > E$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $B \\ge D$ จึงไม่แน่ชัดว่า $B=D$ หรือไม่ (ไม่แน่ชัด) | ข้อ 2: $A > E$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $A > B \\ge C = D$ และ $E < C$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_1-9",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ซื้อเสื้อมาในราคา 400 บาท ต้องการตั้งราคาขายเพื่อให้ได้กำไร 25% แต่ต้องลดราคาให้ลูกค้า 20% จากราคาป้าย จะต้องติดราคาป้ายไว้กี่บาท",
  "options": [
   "650 บาท",
   "625 บาท",
   "500 บาท",
   "600 บาท"
  ],
  "answer": 1,
  "explanation": "วิธีคิด: ทุน 400 อยากได้กำไร 25% ต้องขายจริง $400 \\times 1.25 = 500$ บาท ซึ่ง 500 บาทคือราคาหลังลด 20% (คิดเป็น 80% ของป้าย) ดังนั้นราคาป้าย = $(500 \\times 100) \\div 80 = 625$ บาท",
  "shortcut": ""
 },
 {
  "id": "ex3_1-10",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "มีนกและแมวอยู่ในสวนรวมกัน 35 ตัว นับขารวมกันได้ 94 ขา อยากทราบว่ามีแมวกี่ตัว",
  "options": [
   "23 ตัว",
   "20 ตัว",
   "15 ตัว",
   "12 ตัว"
  ],
  "answer": 3,
  "explanation": "สูตรสัตว์ 4 ขา = $[\\text{ขารวม} - (2 \\times \\text{หัวรวม})] \\div 2 = [94 - 70] \\div 2 = 24 \\div 2 = 12$ ตัว",
  "shortcut": ""
 },
 {
  "id": "ex3_1-11",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ผลบวกของเลขจำนวนเต็มบวกเรียงกันตั้งแต่ 1 ถึง 50 มีค่าเท่ากับข้อใด",
  "options": [
   "1,250",
   "1,300",
   "1,275",
   "1,225"
  ],
  "answer": 2,
  "explanation": "สูตรผลบวกเลขเรียง $= \\frac{n(n+1)}{2} = \\frac{50 \\times 51}{2} = 25 \\times 51 = 1,275$",
  "shortcut": ""
 },
 {
  "id": "ex3_1-12",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "งานชิ้นหนึ่ง นาย ก. ทำคนเดียวเสร็จใน 6 วัน นาย ข. ทำคนเดียวเสร็จใน 12 วัน ถ้าทั้งสองคนช่วยกันทำงานนี้จะเสร็จภายในกี่วัน",
  "options": [
   "9 วัน",
   "4 วัน",
   "5 วัน",
   "3 วัน"
  ],
  "answer": 1,
  "explanation": "สูตรช่วยกันทำงาน $= \\frac{\\text{ก} \\times \\text{ข}}{\\text{ก} + \\text{ข}} = \\frac{6 \\times 12}{6 + 12} = \\frac{72}{18} = 4$ วัน",
  "shortcut": ""
 },
 {
  "id": "ex3_1-13",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "เข็มทิศ : ทิศทาง :: เครื่องวัดความดัน : ?",
  "options": [
   "ความสูง",
   "โลหิต",
   "อุณหภูมิ",
   "น้ำหนัก"
  ],
  "answer": 1,
  "explanation": "ความสัมพันธ์: เครื่องมือวัด : สิ่งที่ถูกวัด (เข็มทิศวัดทิศทาง / เครื่องวัดความดันวัดโลหิต)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-14",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "เมล็ดพันธุ์ : ต้นไม้ :: ? : ?",
  "options": [
   "ใบไม้ : กิ่งก้าน",
   "ราก : ลำต้น",
   "ดอกไม้ : เกสร",
   "ไข่ : ลูกเจี๊ยบ"
  ],
  "answer": 3,
  "explanation": "ความสัมพันธ์: จุดเริ่มต้น : สิ่งมีชีวิตที่เติบโตออกมา (เรียงตามลำดับเดียวกัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-15",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "เหตุ: 1. นักกีฬาทุกคนมีร่างกายแข็งแรง 2. นายแดงเป็นนักกีฬา ข้อสรุปใดถูกต้อง",
  "options": [
   "นายแดงไม่เคยเจ็บป่วย",
   "นายแดงมีร่างกายแข็งแรง",
   "คนที่ไม่ได้เป็นนักกีฬาจะร่างกายอ่อนแอ",
   "คนที่ร่างกายแข็งแรงทุกคนเป็นนักกีฬา"
  ],
  "answer": 1,
  "explanation": "นายแดงอยู่ในกลุ่มนักกีฬา ซึ่งนักกีฬาทุกคนมีร่างกายแข็งแรง",
  "shortcut": ""
 },
 {
  "id": "ex3_1-16",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "จงเรียงลำดับข้อความต่อไปนี้ให้ถูกต้อง\n(1) จึงช่วยลดความเหลื่อมล้ำในสังคมได้\n(2) การกระจายโอกาสทางการศึกษาอย่างทั่วถึง\n(3) ทำให้ประชาชนมีความรู้และทักษะในการประกอบอาชีพ\n(4) เป็นรากฐานสำคัญในการพัฒนาประเทศ",
  "options": [
   "(2) - (3) - (4) - (1)",
   "(4) - (2) - (1) - (3)",
   "(1) - (2) - (4) - (3)",
   "(2) - (4) - (3) - (1)"
  ],
  "answer": 3,
  "explanation": "ประธาน (2) + กริยาหลัก (4) + ขยายผล (3) + สรุปผลสุดท้ายด้วยคำว่า \"จึง\" (1)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-17",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดเขียนสะกดคำได้ถูกต้องทุกคำ",
  "options": [
   "อนุญาติ, สังเกตุ, กฏหมาย",
   "อนุญาต, สังเกตุ, กฎหมาย",
   "อนุญาติ, สังเกต, กฎหมาย",
   "อนุญาต, สังเกต, กฎหมาย"
  ],
  "answer": 3,
  "explanation": "อนุญาต (ไม่มีสระอิ), สังเกต (ไม่มีสระอุ), กฎหมาย (ใช้ ฎ.ชฎา)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-18",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ประโยคใดใช้ภาษาได้รัดกุมและถูกต้องตามหลักภาษาไทยมากที่สุด",
  "options": [
   "เจ้าหน้าที่ทำการตรวจสอบเอกสารหลักฐานของประชาชนผู้มาติดต่อ",
   "คณะกรรมการมีมติเห็นชอบให้ดำเนินการโครงการดังกล่าว",
   "ประชาชนให้ความสนใจในการเข้าร่วมกิจกรรมเป็นจำนวนมากหลายท่าน",
   "ปัญหาเรื่องของขยะมูลฝอยเป็นปัญหาที่ต้องแก้ไขโดยด่วนที่สุด"
  ],
  "answer": 1,
  "explanation": "กะทัดรัด ไม่มีคำฟุ่มเฟือย (ข้อ ก. ใช้คำว่า \"ทำการ\" ฟุ่มเฟือย, ข้อ ค. \"จำนวนมากหลายท่าน\" ซ้ำซ้อน, ข้อ ง. \"เรื่องของ\" ฟุ่มเฟือย)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-19",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดมีเจตนา \"แนะนำ\" มากที่สุด",
  "options": [
   "หากไม่ชำระภาษีภายในกำหนดจะต้องเสียค่าปรับตามกฎหมาย",
   "กรุณาปิดเครื่องมือสื่อสารทุกชนิดก่อนเข้าห้องประชุม",
   "ผู้เข้าสอบควรเดินทางมาถึงสนามสอบก่อนเวลาอย่างน้อย 30 นาที",
   "ห้ามนำอาหารและเครื่องดื่มเข้ามาในห้องสมุดโดยเด็ดขาด"
  ],
  "answer": 2,
  "explanation": "มีคำว่า \"ควร\" แสดงเจตนาแนะนำ",
  "shortcut": ""
 },
 {
  "id": "ex3_1-20",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "สำนวนใดมีความหมายว่า \"ทำอะไรเกินฐานะหรือกำลังของตน\"",
  "options": [
   "ขี่ช้างจับตั๊กแตน",
   "นกน้อยทำรังแต่พอตัว",
   "ฝนทั่งให้เป็นเข็ม",
   "ตำน้ำพริกละลายแม่น้ำ"
  ],
  "answer": 0,
  "explanation": "หมายถึง ลงทุนมากแต่ได้ผลเล็กน้อย หรือทำเรื่องเล็กให้เป็นเรื่องใหญ่เกินกำลัง (ส่วน นกน้อยทำรังแต่พอตัว หมายถึง ทำอะไรให้พอเหมาะกับฐานะ)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-21",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Would you mind if I turned on the air conditioner?\"\nB: \"________________. It’s quite hot in here.\"",
  "options": [
   "Never mind",
   "Yes, I would",
   "I’m afraid so",
   "Not at all"
  ],
  "answer": 3,
  "explanation": "คำถาม \"Would you mind...\" (จะรังเกียจไหม) ถ้าอนุญาตให้ทำต้องตอบปฏิเสธว่า \"ไม่รังเกียจเลย\" (Not at all)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-22",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I’m really sorry for submitting the report late.\"\nB: \"________________. Just make sure it doesn’t happen again.\"",
  "options": [
   "You’re welcome",
   "That’s all right",
   "I agree with you",
   "Congratulations"
  ],
  "answer": 1,
  "explanation": "ตอบรับคำขอโทษ (\"ไม่เป็นไร\")",
  "shortcut": ""
 },
 {
  "id": "ex3_1-23",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"How often do you commute to work by train?\"\nB: \"________________.\"",
  "options": [
   "About 45 minutes",
   "By express train",
   "At the central station",
   "Almost every day"
  ],
  "answer": 3,
  "explanation": "ถามความถี่ \"How often\" ต้องตอบเป็นความถี่ (เกือบทุกวัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-24",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I just got promoted to Senior Manager!\"\nB: \"________________! You really deserve it.\"",
  "options": [
   "What a pity",
   "Take care",
   "Congratulations",
   "Good luck"
  ],
  "answer": 2,
  "explanation": "แสดงความยินดีที่ได้รับการเลื่อนตำแหน่ง",
  "shortcut": ""
 },
 {
  "id": "ex3_1-25",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "Receptionist: \"May I have your name and ID card, please?\"\nVisitor: \"________________.\"",
  "options": [
   "Thank you very much",
   "Yes, I am a visitor",
   "Nice to meet you",
   "Here you are"
  ],
  "answer": 3,
  "explanation": "ยื่นบัตรประชาชนให้เจ้าหน้าที่ (\"นี่ครับ/ค่ะ\")",
  "shortcut": ""
 },
 {
  "id": "ex3_1-26",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "If I ________ enough money, I would buy a new car.",
  "options": [
   "have",
   "have had",
   "will have",
   "had"
  ],
  "answer": 3,
  "explanation": "If-Clause Type 2: If + S. + V.2, S. + would + V.1",
  "shortcut": ""
 },
 {
  "id": "ex3_1-27",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The annual budget report ________ by the finance team yesterday.",
  "options": [
   "has completed",
   "completes",
   "completed",
   "was completed"
  ],
  "answer": 3,
  "explanation": "Passive Voice ในอดีต (yesterday): รายงาน \"ถูกทำเสร็จ\"",
  "shortcut": ""
 },
 {
  "id": "ex3_1-28",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "A number of civil servants ________ attending the training seminar right now.",
  "options": [
   "has been",
   "was",
   "is",
   "are"
  ],
  "answer": 3,
  "explanation": "A number of + นามพหูพจน์ ใช้กริยาพหูพจน์เสมอ (แปลว่า จำนวนมาก)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-29",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "________ working very hard, he failed to meet the project deadline.",
  "options": [
   "Despite",
   "However",
   "Although",
   "Because"
  ],
  "answer": 0,
  "explanation": "ความหมายขัดแย้งและตามด้วย V.ing (\"working\") ต้องใช้ Despite",
  "shortcut": ""
 },
 {
  "id": "ex3_1-30",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She is looking forward to ________ from the recruitment committee soon.",
  "options": [
   "heard",
   "hearing",
   "hear",
   "hears"
  ],
  "answer": 1,
  "explanation": "สำนวน look forward to + V.ing เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_1-31",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Either the director or his assistants ________ responsible for signing the document.",
  "options": [
   "was",
   "has been",
   "is",
   "are"
  ],
  "answer": 3,
  "explanation": "โครงสร้าง Either A or B ผันกริยาตามประธานตัวหลัง (assistants = พหูพจน์)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-32",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "This is the most ________ presentation I have ever attended.",
  "options": [
   "informative",
   "inform",
   "informatively",
   "information"
  ],
  "answer": 0,
  "explanation": "หน้าคำนาม (presentation) ต้องใช้ Adjective (informative = ที่ให้ความรู้)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-33",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "By the time the minister arrived, the meeting ________.",
  "options": [
   "has already started",
   "already started",
   "will already start",
   "had already started"
  ],
  "answer": 3,
  "explanation": "เหตุการณ์ที่เกิดก่อนในอดีตใช้ Past Perfect (had + V.3)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-34",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The government launched a new campaign to ________ public awareness about environmental protection.",
  "options": [
   "raise",
   "cancel",
   "ignore",
   "reduce"
  ],
  "answer": 0,
  "explanation": "raise awareness = สร้างความตระหนักรู้",
  "shortcut": ""
 },
 {
  "id": "ex3_1-35",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Due to unforeseen circumstances, the conference has been ________ until next month.",
  "options": [
   "maintained",
   "accomplished",
   "established",
   "postponed"
  ],
  "answer": 3,
  "explanation": "postpone = เลื่อนออกไป",
  "shortcut": ""
 },
 {
  "id": "ex3_1-36",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Applicants must submit all ________ documents before the closing date.",
  "options": [
   "fluent",
   "optional",
   "temporary",
   "mandatory"
  ],
  "answer": 3,
  "explanation": "mandatory = ที่บังคับ/จำเป็นต้องมี",
  "shortcut": ""
 },
 {
  "id": "ex3_1-37",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The new software significantly ________ the efficiency of our daily operations.",
  "options": [
   "declined",
   "wasted",
   "enhanced",
   "hindered"
  ],
  "answer": 2,
  "explanation": "enhance = เพิ่มพูน/ยกระดับประสิทธิภาพ",
  "shortcut": ""
 },
 {
  "id": "ex3_1-38",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "Why is the municipality introducing the electric shuttle bus service?",
  "options": [
   "To make more profit from public transportation",
   "To build new train stations in business districts",
   "To replace all private cars on weekends",
   "To decrease traffic jams and pollution in the city center"
  ],
  "answer": 3,
  "explanation": "ตรงกับประโยคแรกของบทความ (reduce traffic congestion and carbon emissions)",
  "shortcut": "",
  "passage": "\"To reduce traffic congestion and carbon emissions in the city center, the municipality will introduce a free electric shuttle bus service starting November 15. The buses will operate every 15 minutes from 6:00 AM to 9:00 PM on weekdays, connecting major train stations with government offices and business districts.\""
 },
 {
  "id": "ex3_1-39",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "How frequently will the shuttle buses run?",
  "options": [
   "Only in the morning",
   "Every hour",
   "Every 15 minutes",
   "Every 30 minutes"
  ],
  "answer": 2,
  "explanation": "ระบุชัดเจนในประโยคที่ 2 (\"operate every 15 minutes\")",
  "shortcut": "",
  "passage": "\"To reduce traffic congestion and carbon emissions in the city center, the municipality will introduce a free electric shuttle bus service starting November 15. The buses will operate every 15 minutes from 6:00 AM to 9:00 PM on weekdays, connecting major train stations with government offices and business districts.\""
 },
 {
  "id": "ex3_1-40",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "Which statement is TRUE according to the passage?",
  "options": [
   "The buses run 24 hours a day.",
   "The service begins in mid-November.",
   "Passengers have to pay a small fee to ride the bus.",
   "The service operates seven days a week."
  ],
  "answer": 1,
  "explanation": "เริ่มให้บริการวันที่ 15 พฤศจิกายน (mid-November)",
  "shortcut": "",
  "passage": "\"To reduce traffic congestion and carbon emissions in the city center, the municipality will introduce a free electric shuttle bus service starting November 15. The buses will operate every 15 minutes from 6:00 AM to 9:00 PM on weekdays, connecting major train stations with government offices and business districts.\""
 },
 {
  "id": "ex3_1-41",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การจัดระเบียบบริหารราชการส่วนภูมิภาคประกอบด้วยข้อใด",
  "options": [
   "ภาค จังหวัด และ อำเภอ",
   "จังหวัด และ องค์การบริหารส่วนจังหวัด",
   "จังหวัด และ อำเภอ",
   "จังหวัด อำเภอ ตำบล และหมู่บ้าน"
  ],
  "answer": 2,
  "explanation": "มาตรา 51 ราชการส่วนภูมิภาคประกอบด้วย จังหวัด และ อำเภอ",
  "shortcut": ""
 },
 {
  "id": "ex3_1-42",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การยุบส่วนราชการระดับ \"กรม\" ต้องตราเป็นกฎหมายประเภทใด",
  "options": [
   "กฎกระทรวง",
   "ประกาศสำนักนายกรัฐมนตรี",
   "พระราชบัญญัติ",
   "พระราชกฤษฎีกา"
  ],
  "answer": 3,
  "explanation": "ตั้ง/รวม/โอน = พ.ร.บ. | ยุบ = พ.ร.ฎ. | แบ่งภายในกรม = กฎกระทรวง",
  "shortcut": ""
 },
 {
  "id": "ex3_1-43",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ข้อใด \"ไม่มี\" ฐานะเป็นนิติบุคคลตามกฎหมายระเบียบบริหารราชการแผ่นดิน",
  "options": [
   "อำเภอ",
   "จังหวัด",
   "สำนักนายกรัฐมนตรี",
   "กรม"
  ],
  "answer": 0,
  "explanation": "อำเภอเป็นราชการส่วนภูมิภาคที่ \"ไม่เป็น\" นิติบุคคล (จังหวัดเป็นนิติบุคคล)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-44",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ผู้บังคับบัญชาข้าราชการและรับผิดชอบในการปฏิบัติราชการของกระทรวงคือใคร",
  "options": [
   "ปลัดกระทรวง",
   "อธิบดี",
   "นายกรัฐมนตรี",
   "รัฐมนตรีว่าการกระทรวง"
  ],
  "answer": 3,
  "explanation": "มาตรา 20 รัฐมนตรีว่าการกระทรวงเป็นผู้บังคับบัญชาข้าราชการในกระทรวง (ปลัดกระทรวงเป็นรองลงมา)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-45",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ข้อใด \"ไม่ใช่\" เป้าหมายของการบริหารกิจการบ้านเมืองที่ดี (มาตรา 6)",
  "options": [
   "เกิดประโยชน์สุขของประชาชน",
   "เพิ่มขั้นตอนการปฏิบัติงานให้รัดกุมยิ่งขึ้น",
   "มีประสิทธิภาพและเกิดความคุ้มค่าในเชิงภารกิจของรัฐ",
   "เกิดผลสัมฤทธิ์ต่อภารกิจของรัฐ"
  ],
  "answer": 1,
  "explanation": "ที่ถูกต้องคือ \"ไม่มีขั้นตอนเกินความจำเป็น\"",
  "shortcut": ""
 },
 {
  "id": "ex3_1-46",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ส่วนราชการต้องจัดทำแผนปฏิบัติราชการเป็นแผนระยะเวลากี่ปี",
  "options": [
   "5 ปี",
   "3 ปี",
   "10 ปี",
   "4 ปี"
  ],
  "answer": 0,
  "explanation": "แก้ไขเพิ่มเติม (ฉบับที่ 2) พ.ศ. 2562 กำหนดให้ทำแผนปฏิบัติราชการ 5 ปี",
  "shortcut": ""
 },
 {
  "id": "ex3_1-47",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "เมื่อส่วนราชการได้รับคำถามเป็นหนังสือจากประชาชนเกี่ยวกับงานในอำนาจหน้าที่ ต้องตอบคำถามให้ทราบภายในกี่วัน",
  "options": [
   "45 วัน",
   "7 วัน",
   "30 วัน",
   "15 วัน"
  ],
  "answer": 3,
  "explanation": "มาตรา 38 ต้องตอบคำถามหรือแจ้งให้ทราบภายใน 15 วัน",
  "shortcut": ""
 },
 {
  "id": "ex3_1-48",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "คู่กรณีที่ไม่เห็นด้วยกับคำสั่งทางปกครอง ต้องยื่นอุทธรณ์ต่อเจ้าหน้าที่ผู้ทำคำสั่งภายในกี่วันนับแต่วันที่ได้รับแจ้งคำสั่ง",
  "options": [
   "7 วัน",
   "90 วัน",
   "30 วัน",
   "15 วัน"
  ],
  "answer": 3,
  "explanation": "มาตรา 44 อุทธรณ์ภายใน 15 วันนับแต่วันได้รับแจ้งคำสั่ง",
  "shortcut": ""
 },
 {
  "id": "ex3_1-49",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "เจ้าหน้าที่ผู้ทำคำสั่งทางปกครองต้องพิจารณาคำอุทธรณ์ให้แล้วเสร็จภายในกี่วันนับแต่วันที่ได้รับอุทธรณ์",
  "options": [
   "90 วัน",
   "15 วัน",
   "60 วัน",
   "30 วัน"
  ],
  "answer": 3,
  "explanation": "มาตรา 45 พิจารณาอุทธรณ์ให้แล้วเสร็จภายใน 30 วัน",
  "shortcut": ""
 },
 {
  "id": "ex3_1-50",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "ข้อใดต่อไปนี้เป็น \"คำสั่งทางปกครอง\"",
  "options": [
   "ระเบียบสำนักนายกรัฐมนตรีว่าด้วยงานสารบรรณ",
   "กฎกระทรวงกำหนดอัตราค่าธรรมเนียม",
   "คำสั่งไม่ออกใบอนุญาตก่อสร้างอาคารให้แก่นาย ก.",
   "ข้อบัญญัติกรุงเทพมหานคร"
  ],
  "answer": 2,
  "explanation": "มีผลกระทบต่อสิทธิของบุคคลเฉพาะราย (ส่วน กฎ/ข้อบัญญัติ/ระเบียบ เป็น \"กฎ\")",
  "shortcut": ""
 },
 {
  "id": "ex3_1-51",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "เจ้าหน้าที่ขับรถของทางราชการไปปฏิบัติหน้าที่และชนรถชาวบ้านเสียหายด้วยความประมาทเลินเล่ออย่างร้ายแรง ผู้เสียหายต้องฟ้องใคร",
  "options": [
   "ฟ้องกระทรวงการคลัง",
   "ฟ้องเจ้าหน้าที่ผู้ขับรถโดยตรง",
   "ฟ้องทั้งเจ้าหน้าที่และหน่วยงานของรัฐร่วมกัน",
   "ฟ้องหน่วยงานของรัฐต้นสังกัด"
  ],
  "answer": 3,
  "explanation": "กระทำละเมิดในหน้าที่ ผู้เสียหายต้องฟ้องหน่วยงานของรัฐเท่านั้น (ห้ามฟ้องเจ้าหน้าที่โดยตรง)",
  "shortcut": ""
 },
 {
  "id": "ex3_1-52",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "จากข้อ 51 เมื่อหน่วยงานของรัฐชดใช้ค่าสินไหมทดแทนให้ผู้เสียหายแล้ว หน่วยงานของรัฐมีสิทธิไล่เบี้ยเอาจากเจ้าหน้าที่ภายในอายุความกี่ปี",
  "options": [
   "5 ปี นับแต่วันที่ศาลมีคำพิพากษา",
   "10 ปี นับแต่วันที่เกิดเหตุละเมิด",
   "1 ปี นับแต่วันที่ได้ใช้ค่าสินไหมทดแทน",
   "2 ปี นับแต่วันที่เกิดเหตุละเมิด"
  ],
  "answer": 2,
  "explanation": "มาตรา 9 อายุความไล่เบี้ย 1 ปีนับแต่วันที่หน่วยงานจ่ายเงินชดใช้ให้ผู้เสียหาย",
  "shortcut": ""
 },
 {
  "id": "ex3_1-53",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "กรณีใดที่หน่วยงานของรัฐ \"ไม่สามารถ\" ไล่เบี้ยเอาค่าสินไหมทดแทนจากเจ้าหน้าที่ได้",
  "options": [
   "เจ้าหน้าที่ประมาทเลินเล่อธรรมดาในการปฏิบัติหน้าที่",
   "เจ้าหน้าที่ทุจริตต่อหน้าที่",
   "เจ้าหน้าที่กระทำโดยจงใจ",
   "เจ้าหน้าที่ประมาทเลินเล่ออย่างร้ายแรง"
  ],
  "answer": 0,
  "explanation": "ไล่เบี้ยได้เฉพาะกรณี \"จงใจ\" หรือ \"ประมาทเลินเล่ออย่างร้ายแรง\" เท่านั้น",
  "shortcut": ""
 },
 {
  "id": "ex3_1-54",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ข้อใด \"ไม่ใช่\" มาตรฐานทางจริยธรรม 7 ประการตามกฎหมาย",
  "options": [
   "รักษาผลประโยชน์ของพรรคการเมืองต้นสังกัดอย่างเคร่งครัด",
   "คิดถึงประโยชน์ส่วนรวมมากกว่าประโยชน์ส่วนตัว",
   "ยึดมั่นในสถาบันหลักของประเทศ",
   "ซื่อสัตย์สุจริต มีจิตสำนึกที่ดี และรับผิดชอบต่อหน้าที่"
  ],
  "answer": 0,
  "explanation": "ข้าราชการต้องวางตัวเป็นกลางทางการเมืองและคำนึงถึงประโยชน์ส่วนรวม",
  "shortcut": ""
 },
 {
  "id": "ex3_1-55",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ประธานคณะกรรมการมาตรฐานทางจริยธรรม (ก.ม.จ.) คือใคร",
  "options": [
   "ประธาน ป.ป.ช.",
   "เลขาธิการ ก.พ.",
   "นายกรัฐมนตรี หรือรองนายกรัฐมนตรีซึ่งนายกรัฐมนตรีมอบหมาย",
   "ประธานศาลฎีกา"
  ],
  "answer": 2,
  "explanation": "มาตรา 9 พ.ร.บ. มาตรฐานทางจริยธรรมฯ",
  "shortcut": ""
 },
 {
  "id": "ex3_1-56",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "องค์กรกลางบริหารงานบุคคลของข้าราชการพลเรือนสามัญ (ก.พ.) มีหน้าที่จัดทำประมวลจริยธรรมสำหรับข้าราชการพลเรือน โดยมีใครเป็นเลขานุการ ก.ม.จ.",
  "options": [
   "ปลัดสำนักนายกรัฐมนตรี",
   "เลขาธิการ ก.พ.ร.",
   "เลขาธิการคณะกรรมการกฤษฎีกา",
   "เลขาธิการ ก.พ."
  ],
  "answer": 3,
  "explanation": "มาตรา 9 กำหนดให้เลขาธิการ ก.พ. เป็นกรรมการและเลขานุการ ก.ม.จ.",
  "shortcut": ""
 },
 {
  "id": "ex3_1-57",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานมีหน้าที่ดูแลรักษาทรัพย์ แล้วเบียดบังเอาทรัพย์นั้นเป็นของตนโดยทุจริต มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 149 (เรียกรับสินบน)",
   "มาตรา 147 (ยักยอกทรัพย์)",
   "มาตรา 157 (ปฏิบัติหน้าที่โดยมิชอบ)",
   "มาตรา 148 (ข่มขืนใจ)"
  ],
  "answer": 1,
  "explanation": "มีหน้าที่ดูแลทรัพย์แล้วเบียดบังเอาไปเป็นของตน",
  "shortcut": ""
 },
 {
  "id": "ex3_1-58",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานเรียก รับ หรือยอมจะรับทรัพย์สินสำหรับตนเองโดยมิชอบ เพื่อกระทำการหรือไม่กระทำการในตำแหน่ง มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 144",
   "มาตรา 149",
   "มาตรา 157",
   "มาตรา 147"
  ],
  "answer": 1,
  "explanation": "เจ้าพนักงานเรียกรับสินบน",
  "shortcut": ""
 },
 {
  "id": "ex3_1-59",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดขอให้หรือรับว่าจะให้ทรัพย์สินแก่เจ้าพนักงาน เพื่อจูงใจให้กระทำการอันมิชอบด้วยหน้าที่ มีความผิดฐานใด",
  "options": [
   "ความผิดฐานให้สินบนเจ้าพนักงาน (มาตรา 144)",
   "ไม่มีความผิดหากเจ้าพนักงานไม่รับเงิน",
   "ความผิดฐานฉ้อโกง",
   "ความผิดฐานกรรโชกทรัพย์"
  ],
  "answer": 0,
  "explanation": "เพียงแค่ขอให้หรือรับว่าจะให้ ความผิดก็สำเร็จทันที",
  "shortcut": ""
 },
 {
  "id": "ex3_1-60",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานปฏิบัติหรือละเว้นการปฏิบัติหน้าที่โดยมิชอบ เพื่อให้เกิดความเสียหายแก่ผู้หนึ่งผู้ใด หรือโดยทุจริต มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 147",
   "มาตรา 152",
   "มาตรา 157",
   "มาตรา 148"
  ],
  "answer": 2,
  "explanation": "เจ้าพนักงานปฏิบัติหรือละเว้นการปฏิบัติหน้าที่โดยมิชอบ",
  "shortcut": ""
 },
 {
  "id": "ex3_2-1",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "3, 8, 18, 38, 78, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "148",
   "156",
   "158",
   "168"
  ],
  "answer": 2,
  "explanation": "คูณ 2 แล้วบวก 2 ($3\\times2+2=8, 8\\times2+2=18, 18\\times2+2=38, 38\\times2+2=78 \\rightarrow 78\\times2+2 = 158$)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-2",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 4, 13, 40, 121, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "363",
   "242",
   "364",
   "365"
  ],
  "answer": 2,
  "explanation": "คูณ 3 แล้วบวก 1 ($1\\times3+1=4, 4\\times3+1=13, 13\\times3+1=40, 40\\times3+1=121 \\rightarrow 121\\times3+1 = 364$)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-3",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "12, 14, 18, 26, 42, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "64",
   "74",
   "84",
   "58"
  ],
  "answer": 1,
  "explanation": "ผลต่างเพิ่มทีละ 2 เท่า ($+2, +4, +8, +16 \\rightarrow 42 + 32 = 74$)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-4",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 2, 6, 24, 120, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "240",
   "480",
   "600",
   "720"
  ],
  "answer": 3,
  "explanation": "คูณด้วยเลขเรียงลำดับ ($\\times2, \\times3, \\times4, \\times5 \\rightarrow 120 \\times 6 = 720$)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-5",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{1}{4}, \\frac{5}{9}, \\frac{14}{23}, \\frac{37}{60}, ...$ ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{74}{120}$",
   "$\\frac{97}{140}$",
   "$\\frac{97}{157}$",
   "$\\frac{85}{157}$"
  ],
  "answer": 2,
  "explanation": "เศษตัวถัดไป = เศษ + ส่วน ($37+60=97$), ส่วนตัวถัดไป = ส่วน + เศษตัวใหม่ ($60+97=157$)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-6",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $P < S$\nข้อสรุปที่ 2: $T > Q$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 0,
  "explanation": "เชื่อมได้ $P < Q = R \\le S$ และ $T > R = Q$ ดังนั้น $P < S$ (จริง) และ $T > Q$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $P < Q = R \\le S$ และ $T > R$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_2-7",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $S = T$\nข้อสรุปที่ 2: $P \\ge T$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $S \\ge R$ และ $T > R$ เครื่องหมายสวนทางกัน (ไม่แน่ชัด) | ข้อ 2: $T > R > P$ ดังนั้น $P < T$ เสมอ (ข้อสรุป $P \\ge T$ เป็นเท็จ)",
  "shortcut": "",
  "passage": "กำหนดให้ $P < Q = R \\le S$ และ $T > R$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_2-8",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $Q = S$\nข้อสรุปที่ 2: $T > P$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $Q \\le S$ (ไม่แน่ชัดว่าเท่ากันหรือไม่) | ข้อ 2: $T > P$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $P < Q = R \\le S$ และ $T > R$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_2-9",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "รถยนต์คันหนึ่งวิ่งด้วยอัตราเร็วเฉลี่ย 80 กิโลเมตรต่อชั่วโมง เป็นเวลา 2 ชั่วโมง 30 นาที จะได้ระยะทางทั้งหมดกี่กิโลเมตร",
  "options": [
   "200 กิโลเมตร",
   "160 กิโลเมตร",
   "180 กิโลเมตร",
   "220 กิโลเมตร"
  ],
  "answer": 0,
  "explanation": "ระยะทาง = อัตราเร็ว $\\times$ เวลา = $80 \\times 2.5 = 200$ กิโลเมตร",
  "shortcut": ""
 },
 {
  "id": "ex3_2-10",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ปัจจุบันบิดามีอายุมากกว่าบุตร 24 ปี อีก 6 ปีข้างหน้า บิดาจะมีอายุเป็น 3 เท่าของอายุบุตร อยากทราบว่าปัจจุบันบุตรมีอายุกี่ปี",
  "options": [
   "4 ปี",
   "6 ปี",
   "8 ปี",
   "12 ปี"
  ],
  "answer": 1,
  "explanation": "ปัจจุบัน: บุตร = $x$, บิดา = $x+24$ | อีก 6 ปี: $(x+30) = 3(x+6) \\rightarrow x+30 = 3x+18 \\rightarrow 2x = 12 \\rightarrow x = 6$ ปี",
  "shortcut": ""
 },
 {
  "id": "ex3_2-11",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ในห้องประชุมมีเก้าอี้จัดเรียงเป็นแถว แถวแรกมี 10 ตัว แถวที่สองมี 12 ตัว แถวที่สามมี 14 ตัว เพิ่มขึ้นแถวละ 2 ตัวไปเรื่อยๆ จนถึงแถวที่ 15 อยากทราบว่าแถวที่ 15 มีเก้าอี้กี่ตัว",
  "options": [
   "38 ตัว",
   "36 ตัว",
   "40 ตัว",
   "42 ตัว"
  ],
  "answer": 0,
  "explanation": "สูตรพจน์ทั่วไป $a_n = a_1 + (n-1)d = 10 + (14 \\times 2) = 10 + 28 = 38$ ตัว",
  "shortcut": ""
 },
 {
  "id": "ex3_2-12",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "เลขจำนวนคี่ 3 จำนวนเรียงติดกันรวมกันได้ 81 เลขจำนวนที่มากที่สุดคือข้อใด",
  "options": [
   "27",
   "25",
   "29",
   "31"
  ],
  "answer": 2,
  "explanation": "ค่าเฉลี่ย (ตัวกลาง) $= 81 \\div 3 = 27$ ดังนั้นเลขคี่ 3 ตัวคือ 25, 27, 29 (มากสุดคือ 29)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-13",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "กวี : บทกลอน :: จิตรกร : ?",
  "options": [
   "ผ้าใบ",
   "ภาพวาด",
   "พู่กัน",
   "สีน้ำมัน"
  ],
  "answer": 1,
  "explanation": "ความสัมพันธ์: ผู้สร้างสรรค์ : ผลงานที่สร้างขึ้น",
  "shortcut": ""
 },
 {
  "id": "ex3_2-14",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "ฝนตก : ถนนลื่น :: ? : ?",
  "options": [
   "อ่านหนังสือ : สอบผ่าน",
   "กินข้าว : จานชาม",
   "กลางวัน : กลางคืน",
   "ฤดูหนาว : เสื้อกันหนาว"
  ],
  "answer": 0,
  "explanation": "(หมายเหตุ: ข้อนี้หากเทียบเหตุ-ผล: ฝนตกทำให้ถนนลื่น / อ่านหนังสือทำให้สอบผ่าน ตอบ ก. อ่านหนังสือ : สอบผ่าน)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-15",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "เหตุ: 1. พนักงานบริษัททุกคนต้องสวมบัตรพนักงาน 2. สมศรีไม่สวมบัตรพนักงาน ข้อสรุปใดสมเหตุสมผล",
  "options": [
   "สมศรีไม่ใช่พนักงานบริษัท",
   "สมศรีเป็นลูกค้าที่มาติดต่อ",
   "สมศรีเป็นพนักงานบริษัทที่ลืมบัตร",
   "พนักงานบริษัทบางคนไม่สวมบัตร"
  ],
  "answer": 0,
  "explanation": "กฎตรรกศาสตร์: ถ้า $P \\rightarrow Q$ เป็นจริง และไม่เกิด $Q$ ย่อมสรุปได้ว่าไม่เกิด $P$",
  "shortcut": ""
 },
 {
  "id": "ex3_2-16",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "จงเรียงลำดับข้อความต่อไปนี้ให้ถูกต้อง\n(1) จึงจำเป็นต้องปลูกฝังจิตสำนึกตั้งแต่เยาว์วัย\n(2) ปัญหาขยะพลาสติกที่ล้นเมืองในปัจจุบัน\n(3) เพื่อให้เกิดพฤติกรรมการลดใช้และคัดแยกขยะอย่างยั่งยืน\n(4) ส่งผลกระทบต่อสิ่งแวดล้อมและระบบนิเวศอย่างรุนแรง",
  "options": [
   "(2) - (1) - (3) - (4)",
   "(4) - (2) - (1) - (3)",
   "(2) - (4) - (1) - (3)",
   "(1) - (3) - (2) - (4)"
  ],
  "answer": 2,
  "explanation": "ประธาน (2) + กริยา (4) + ผลที่ต้องทำ (1) + จุดมุ่งหมายสุดท้าย (3)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-17",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้คำราชาศัพท์ได้ถูกต้อง",
  "options": [
   "พระบาทสมเด็จพระเจ้าอยู่หัวทรงเสด็จพระราชดำเนินไปทรงเปิดงาน",
   "สมเด็จพระกนิษฐาธิราชเจ้าฯ ทรงมีพระราชดำรัสแก่ผู้เข้าเฝ้าฯ",
   "พระเจ้าวรวงศ์เธอฯ เสด็จไปทรงเป็นประธานในพิธี",
   "พระบาทสมเด็จพระเจ้าอยู่หัวทรงประชวรด้วยพระโรคไข้หวัด"
  ],
  "answer": 2,
  "explanation": "ข้อ ก. ห้ามใช้ \"ทรงเสด็จ\", ข้อ ข. ใช้ \"มีพระราชดำรัส\" (ไม่ต้องมีทรง), ข้อ ง. ใช้ \"ประชวร\" (ไม่ต้องมีทรง)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-18",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดเขียนสะกดคำได้ถูกต้องทุกคำ",
  "options": [
   "บิณฑบาต, อัปมงคล, ปาฎิหาริย์",
   "บิณฑบาต, อัปมงคล, ปาฏิหาริย์",
   "บิณฑบาตร, อัปมงคล, ปาฏิหาริย์",
   "บิณฑบาตร, อับมงคล, ปาฏิหาริย์"
  ],
  "answer": 1,
  "explanation": "บิณฑบาต (ไม่มี ร.เรือ), อัปมงคล (ป.ปลา), ปาฏิหาริย์ (ฎ.ชฎา)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-19",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดมีลักษณะเป็น \"ข้อเท็จจริง\" มากกว่า \"ข้อคิดเห็น\"",
  "options": [
   "ประเทศไทยมีสถานที่ท่องเที่ยวทางทะเลที่สวยงามที่สุดในโลก",
   "การรับประทานอาหารคลีนน่าจะช่วยให้ทุกคนมีอายุยืนยาวขึ้น",
   "ดวงอาทิตย์ขึ้นทางทิศตะวันออกและตกทางทิศตะวันตก",
   "ข้าราชการรุ่นใหม่ควรมีทักษะด้านเทคโนโลยีดิจิทัลทุกคน"
  ],
  "answer": 2,
  "explanation": "เป็นความจริงทางธรรมชาติที่พิสูจน์ได้",
  "shortcut": ""
 },
 {
  "id": "ex3_2-20",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "คำในข้อใดมีความหมายโดยนัยว่า \"คนที่มีอำนาจหรืออิทธิพลคอยหนุนหลัง\"",
  "options": [
   "มือขวา",
   "แบ็กดี / มีร่มโพธิ์ร่มไทร",
   "ไม้เบื่อไม้เมา",
   "เสือซ่อนเล็บ"
  ],
  "answer": 1,
  "explanation": "หมายถึงมีผู้ใหญ่หรือผู้มีอิทธิพลคอยคุ้มครองช่วยเหลือ",
  "shortcut": ""
 },
 {
  "id": "ex3_2-21",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"How long does it take to get to the airport from here?\"\nB: \"________________.\"",
  "options": [
   "About 15 kilometers",
   "Every two hours",
   "Roughly 40 minutes by taxi",
   "At terminal 2"
  ],
  "answer": 2,
  "explanation": "ถามระยะเวลา (\"How long\") ต้องตอบเป็นเวลา",
  "shortcut": ""
 },
 {
  "id": "ex3_2-22",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Would you like some coffee or tea while you wait?\"\nB: \"________________. Just a glass of water, please.\"",
  "options": [
   "No, thank you",
   "Yes, please",
   "Help yourself",
   "You’re welcome"
  ],
  "answer": 0,
  "explanation": "ปฏิเสธกาแฟ/ชาอย่างสุภาพ แล้วขอน้ำเปล่าแทน",
  "shortcut": ""
 },
 {
  "id": "ex3_2-23",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I failed my driving test again.\"\nB: \"________________. You’ll definitely pass next time.\"",
  "options": [
   "Cheer up",
   "Watch out",
   "Hurry up",
   "Look out"
  ],
  "answer": 0,
  "explanation": "ให้กำลังใจ (\"ทำใจให้สบาย/สู้ๆ นะ\")",
  "shortcut": ""
 },
 {
  "id": "ex3_2-24",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "Customer: \"Excuse me, how much does this jacket cost?\"\nShop assistant: \"________________.\"",
  "options": [
   "It’s made of leather",
   "It’s on sale for 1,200 baht",
   "Size medium is available",
   "We accept credit cards"
  ],
  "answer": 1,
  "explanation": "ถามราคา (\"how much\") ตอบเป็นราคา",
  "shortcut": ""
 },
 {
  "id": "ex3_2-25",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Do you mind if I sit here?\"\nB: \"________________. The seat is free.\"",
  "options": [
   "Of course not",
   "I’m afraid you can’t",
   "Yes, I do",
   "Yes, please do"
  ],
  "answer": 0,
  "explanation": "ถาม \"Do you mind...\" ถ้าอนุญาตให้นั่ง ต้องตอบปฏิเสธว่าไม่รังเกียจ (\"Of course not\")",
  "shortcut": ""
 },
 {
  "id": "ex3_2-26",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The number of applicants for the civil service exam ________ significantly this year.",
  "options": [
   "has increased",
   "are increasing",
   "have increased",
   "increase"
  ],
  "answer": 0,
  "explanation": "The number of + นามพหูพจน์ ใช้กริยาเอกพจน์เสมอ (แปลว่า จำนวนของ...)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-27",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "My colleague suggested ________ the report before submitting it to the director.",
  "options": [
   "reviewing",
   "to review",
   "review",
   "reviewed"
  ],
  "answer": 0,
  "explanation": "กริยา suggest ตามด้วย V.ing (Gerund) เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_2-28",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Not only the students but also the teacher ________ excited about the field trip.",
  "options": [
   "are",
   "were",
   "is",
   "have been"
  ],
  "answer": 2,
  "explanation": "Not only A but also B ผันกริยาตามประธานตัวหลัง (the teacher = เอกพจน์)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-29",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Had I known about the traffic jam, I ________ home earlier.",
  "options": [
   "would have left",
   "would leave",
   "will leave",
   "left"
  ],
  "answer": 0,
  "explanation": "If-Clause Type 3 แบบละ If (Inversion): Had + S. + V.3, S. + would have + V.3",
  "shortcut": ""
 },
 {
  "id": "ex3_2-30",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The documents ________ on the desk yesterday morning belong to the legal department.",
  "options": [
   "finding",
   "find",
   "found",
   "were found"
  ],
  "answer": 2,
  "explanation": "ลดรูป Relative Clause (Passive): เอกสารที่ \"ถูกพบ\" (which were found -> found)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-31",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She speaks English much ________ than she did two years ago.",
  "options": [
   "fluent",
   "more fluently",
   "fluently",
   "most fluently"
  ],
  "answer": 1,
  "explanation": "ขยายกริยา speaks ใช้ Adverb (fluently) และมีคำว่า than จึงใช้ขั้นกว่า",
  "shortcut": ""
 },
 {
  "id": "ex3_2-32",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "We have been working on this project ________ January.",
  "options": [
   "for",
   "during",
   "since",
   "in"
  ],
  "answer": 2,
  "explanation": "ใช้ since + จุดเริ่มต้นของเวลา (January) ใน Present Perfect Continuous",
  "shortcut": ""
 },
 {
  "id": "ex3_2-33",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Every citizen ________ the right to access public information.",
  "options": [
   "having",
   "have",
   "has",
   "are having"
  ],
  "answer": 2,
  "explanation": "Every + นามเอกพจน์ ใช้กริยาเอกพจน์เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_2-34",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The new regulations were introduced to ________ corruption within government agencies.",
  "options": [
   "promote",
   "eliminate",
   "encourage",
   "expand"
  ],
  "answer": 1,
  "explanation": "eliminate = ขจัด, กำจัด (การทุจริต)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-35",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Due to the ________ of funds, the construction of the new bridge has been delayed.",
  "options": [
   "abundance",
   "shortage",
   "surplus",
   "profit"
  ],
  "answer": 1,
  "explanation": "shortage of funds = การขาดแคลนงบประมาณ",
  "shortcut": ""
 },
 {
  "id": "ex3_2-36",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Employees are expected to behave in a ________ manner at all times.",
  "options": [
   "careless",
   "professional",
   "hostile",
   "reluctant"
  ],
  "answer": 1,
  "explanation": "professional manner = ท่าทีที่เป็นมืออาชีพ",
  "shortcut": ""
 },
 {
  "id": "ex3_2-37",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Please ________ the attached file for further details regarding the meeting agenda.",
  "options": [
   "turn down",
   "put off",
   "refer to",
   "give up"
  ],
  "answer": 2,
  "explanation": "refer to = อ้างอิงถึง / เปิดดูข้อมูลในไฟล์แนบ",
  "shortcut": ""
 },
 {
  "id": "ex3_2-38",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "What is the main goal of the 'Flexible Hours' policy?",
  "options": [
   "To eliminate all morning meetings",
   "To improve staff health and work efficiency",
   "To reduce the total working hours per day",
   "To allow employees to work from home permanently"
  ],
  "answer": 1,
  "explanation": "ตรงกับประโยคแรก (\"promote employee wellness and productivity\")",
  "shortcut": "",
  "passage": "\"In an effort to promote employee wellness and productivity, the Ministry of Public Health has announced a new 'Flexible Hours' policy. Starting next month, staff members may choose to begin their workday anywhere between 7:30 AM and 9:30 AM, provided they complete a full eight-hour shift. However, all employees must be present during the core hours of 10:00 AM to 3:00 PM for team collaboration and meetings.\""
 },
 {
  "id": "ex3_2-39",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "If an employee starts working at 9:00 AM, what time can they finish their shift (excluding lunch break for simplicity as stated in the text)?",
  "options": [
   "4:30 PM",
   "5:00 PM",
   "4:00 PM",
   "5:30 PM"
  ],
  "answer": 1,
  "explanation": "เริ่ม 9:00 AM + ทำงาน 8 ชั่วโมง (9 + 8 = 17:00 หรือ 5:00 PM)",
  "shortcut": "",
  "passage": "\"In an effort to promote employee wellness and productivity, the Ministry of Public Health has announced a new 'Flexible Hours' policy. Starting next month, staff members may choose to begin their workday anywhere between 7:30 AM and 9:30 AM, provided they complete a full eight-hour shift. However, all employees must be present during the core hours of 10:00 AM to 3:00 PM for team collaboration and meetings.\""
 },
 {
  "id": "ex3_2-40",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "What is required of all employees under this new policy?",
  "options": [
   "Working at least 10 hours a day",
   "Being at work between 10:00 AM and 3:00 PM",
   "Starting work strictly at 7:30 AM",
   "Attending meetings after 5:00 PM"
  ],
  "answer": 1,
  "explanation": "ระบุในประโยคสุดท้าย (\"must be present during the core hours of 10:00 AM to 3:00 PM\")",
  "shortcut": "",
  "passage": "\"In an effort to promote employee wellness and productivity, the Ministry of Public Health has announced a new 'Flexible Hours' policy. Starting next month, staff members may choose to begin their workday anywhere between 7:30 AM and 9:30 AM, provided they complete a full eight-hour shift. However, all employees must be present during the core hours of 10:00 AM to 3:00 PM for team collaboration and meetings.\""
 },
 {
  "id": "ex3_2-41",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การจัดตั้ง การรวม หรือการโอน กระทรวง ทบวง กรม ต้องตราเป็นกฎหมายประเภทใด",
  "options": [
   "พระราชกฤษฎีกา",
   "กฎกระทรวง",
   "พระราชบัญญัติ",
   "ประกาศคณะรัฐมนตรี"
  ],
  "answer": 2,
  "explanation": "มาตรา 51 ราชการส่วนภูมิภาคประกอบด้วย จังหวัด และ อำเภอ",
  "shortcut": ""
 },
 {
  "id": "ex3_2-42",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การแบ่งส่วนราชการภายใน \"สำนักงานปลัดกระทรวง\" ต้องตราเป็นกฎหมายประเภทใด",
  "options": [
   "พระราชบัญญัติ",
   "กฎกระทรวง",
   "พระราชกฤษฎีกา",
   "ระเบียบกระทรวง"
  ],
  "answer": 2,
  "explanation": "ตั้ง/รวม/โอน = พ.ร.บ. | ยุบ = พ.ร.ฎ. | แบ่งภายในกรม = กฎกระทรวง",
  "shortcut": ""
 },
 {
  "id": "ex3_2-43",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ข้อใดคือราชการบริหารส่วนกลางทั้งหมด",
  "options": [
   "จังหวัด อำเภอ เทศบาล",
   "กระทรวง ทบวง กรม จังหวัด",
   "สำนักนายกรัฐมนตรี กระทรวง ทบวง กรม",
   "องค์การบริหารส่วนจังหวัด เทศบาล อบต."
  ],
  "answer": 3,
  "explanation": "อำเภอไม่เป็นนิติบุคคล",
  "shortcut": ""
 },
 {
  "id": "ex3_2-44",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ผู้บังคับบัญชาข้าราชการฝ่ายพลเรือนในจังหวัด และรับผิดชอบในการบริหารราชการของจังหวัดคือใคร",
  "options": [
   "ปลัดจังหวัด",
   "นายกองค์การบริหารส่วนจังหวัด",
   "ผู้ว่าราชการจังหวัด",
   "นายอำเภอ"
  ],
  "answer": 2,
  "explanation": "มาตรา 20 รัฐมนตรีว่าการกระทรวงเป็นผู้บังคับบัญชาข้าราชการในกระทรวง",
  "shortcut": ""
 },
 {
  "id": "ex3_2-45",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในการปฏิบัติภารกิจของส่วนราชการ ต้องจัดทำ \"แผนปฏิบัติราชการ\" โดยต้องสอดคล้องกับสิ่งใดเป็นลำดับแรก",
  "options": [
   "ยุทธศาสตร์ชาติและแผนแม่บท",
   "งบประมาณรายจ่ายประจำปีที่ผ่านมา",
   "ความต้องการของหัวหน้าส่วนราชการ",
   "นโยบายขององค์กรปกครองส่วนท้องถิ่น"
  ],
  "answer": 0,
  "explanation": "มาตรา 16 กำหนดให้สอดคล้องกับยุทธศาสตร์ชาติ แผนแม่บท แผนปฏิรูปประเทศ ฯลฯ",
  "shortcut": ""
 },
 {
  "id": "ex3_2-46",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "การประเมินผลการปฏิบัติราชการของส่วนราชการเกี่ยวกับความคุ้มค่าในการปฏิบัติภารกิจ เป็นหน้าที่ของหน่วยงานใดร่วมกัน",
  "options": [
   "สำนักงาน ก.พ. และ สำนักงาน ก.พ.ร.",
   "สำนักงานสภาพัฒนาการเศรษฐกิจและสังคมแห่งชาติ และ สำนักงบประมาณ",
   "กระทรวงการคลัง และ กรมบัญชีกลาง",
   "สำนักงานตรวจเงินแผ่นดิน และ ป.ป.ช."
  ],
  "answer": 1,
  "explanation": "มาตรา 22 กำหนดให้ 2 หน่วยงานนี้ร่วมกันประเมินความคุ้มค่า",
  "shortcut": ""
 },
 {
  "id": "ex3_2-47",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "เมื่อส่วนราชการได้รับคำร้องเรียน เสนอแนะ หรือความคิดเห็นจากประชาชนเกี่ยวกับวิธีปฏิบัติราชการ ต้องพิจารณาให้แล้วเสร็จและแจ้งให้ผู้ร้องเรียนทราบภายในกี่วัน",
  "options": [
   "15 วัน",
   "7 วัน",
   "30 วัน",
   "45 วัน"
  ],
  "answer": 0,
  "explanation": "มาตรา 41 ต้องพิจารณาและแจ้งผลให้ผู้ร้องเรียนทราบภายใน 15 วัน",
  "shortcut": ""
 },
 {
  "id": "ex3_2-48",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "ในการอุทธรณ์คำสั่งทางปกครอง หากเจ้าหน้าที่ผู้ทำคำสั่งไม่เห็นด้วยกับคำอุทธรณ์ ต้องรายงานความเห็นพร้อมเหตุผลไปยังผู้มีอำนาจพิจารณาคำอุทธรณ์ภายในกี่วัน",
  "options": [
   "15 วัน",
   "30 วัน",
   "45 วัน",
   "60 วัน"
  ],
  "answer": 1,
  "explanation": "มาตรา 45 กรณีเจ้าหน้าที่ไม่เห็นด้วยกับคำอุทธรณ์ ให้รายงานผู้มีอำนาจพิจารณาภายใน 30 วัน",
  "shortcut": ""
 },
 {
  "id": "ex3_2-49",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "คู่กรณีอาจขอให้เจ้าหน้าที่พิจารณาคำสั่งทางปกครองใหม่ได้ หากมีพยานหลักฐานใหม่ โดยต้องยื่นคำขอภายในกี่วันนับแต่วันที่รู้ถึงเหตุนั้น",
  "options": [
   "60 วัน",
   "30 วัน",
   "15 วัน",
   "90 วัน"
  ],
  "answer": 3,
  "explanation": "มาตรา 54 ยื่นคำขอพิจารณาใหม่ภายใน 90 วันนับแต่รู้ถึงเหตุ",
  "shortcut": ""
 },
 {
  "id": "ex3_2-50",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "ข้อใด \"ไม่ใช่\" ลักษณะของ \"คำสั่งทางปกครอง\"",
  "options": [
   "มีผลบังคับใช้เป็นการทั่วไปแก่ประชาชนทุกคนในประเทศ",
   "มีผลเป็นการสร้างนิติสัมพันธ์ขึ้นระหว่างบุคคล",
   "เป็นการใช้อำนาจตามกฎหมายของเจ้าหน้าที่",
   "เป็นการสั่งการ อนุญาต อนุมัติ หรือวินิจฉัยเฉพาะราย"
  ],
  "answer": 0,
  "explanation": "ลักษณะนี้คือ \"กฎ\" ไม่ใช่คำสั่งทางปกครอง",
  "shortcut": ""
 },
 {
  "id": "ex3_2-51",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "หากเจ้าหน้าที่กระทำละเมิดต่อบุคคลภายนอก \"มิใช่\" การกระทำในการปฏิบัติหน้าที่ (กระทำนอกหน้าที่ส่วนตัว) ผู้เสียหายต้องฟ้องร้องใคร",
  "options": [
   "ฟ้องเจ้าหน้าที่ผู้กระทำละเมิดโดยตรง",
   "ฟ้องทั้งหน่วยงานของรัฐและเจ้าหน้าที่ร่วมกัน",
   "ฟ้องหน่วยงานของรัฐต้นสังกัด",
   "ฟ้องกระทรวงการคลัง"
  ],
  "answer": 0,
  "explanation": "กระทำละเมิดในการปฏิบัติหน้าที่ ต้องฟ้องหน่วยงานของรัฐเท่านั้น",
  "shortcut": ""
 },
 {
  "id": "ex3_2-52",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "สิทธิเรียกร้องค่าสินไหมทดแทนจากหน่วยงานของรัฐในมูลละเมิดตาม พ.ร.บ. นี้ มีอายุความกี่ปีนับแต่วันที่ผู้เสียหายรู้ถึงการละเมิดและรู้ตัวหน่วยงานของรัฐที่ต้องรับผิด",
  "options": [
   "5 ปี",
   "2 ปี",
   "1 ปี",
   "10 ปี"
  ],
  "answer": 2,
  "explanation": "มาตรา 9 อายุความไล่เบี้ย 1 ปี",
  "shortcut": ""
 },
 {
  "id": "ex3_2-53",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "กรณีเจ้าหน้าที่หลายคนร่วมกันกระทำละเมิดในการปฏิบัติหน้าที่โดยจงใจ กฎหมายกำหนดหลักความรับผิดในการถูกไล่เบี้ยไว้อย่างไร",
  "options": [
   "ให้หัวหน้าหน่วยงานรับผิดชอบแทนลูกน้องทั้งหมด",
   "มิให้นำหลักเรื่องลูกหนี้ร่วมมาใช้บังคับ (ให้รับผิดเฉพาะส่วนของตนเท่านั้น)",
   "ให้รับผิดอย่างลูกหนี้ร่วม (คนใดคนหนึ่งต้องจ่ายแทนทั้งหมดไปก่อน)",
   "ไม่ต้องรับผิดหากทำตามคำสั่งด้วยวาจา"
  ],
  "answer": 1,
  "explanation": "มาตรา 8 วรรคท้าย ห้ามนำหลักลูกหนี้ร่วมมาใช้ ให้รับผิดเฉพาะส่วนของตนเท่านั้น",
  "shortcut": ""
 },
 {
  "id": "ex3_2-54",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ข้อใดคือเจตนารมณ์สำคัญของ พ.ร.บ. มาตรฐานทางจริยธรรม พ.ศ. 2562",
  "options": [
   "เพื่อกำหนดอัตราเงินเดือนและสวัสดิการของข้าราชการ",
   "เพื่อใช้เป็นหลักเกณฑ์ในการประพฤติปฏิบัติอย่างมีคุณธรรมของเจ้าหน้าที่ของรัฐ",
   "เพื่อใช้ลงโทษทางอาญาแก่ข้าราชการที่ทุจริต",
   "เพื่อใช้แทนประมวลกฎหมายอาญา"
  ],
  "answer": 1,
  "explanation": "มาตรา 5",
  "shortcut": ""
 },
 {
  "id": "ex3_2-55",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ใครทำหน้าที่เป็น \"กรรมการและเลขานุการ\" ในคณะกรรมการมาตรฐานทางจริยธรรม (ก.ม.จ.)",
  "options": [
   "เลขาธิการ ก.พ.ร.",
   "ปลัดสำนักนายกรัฐมนตรี",
   "เลขาธิการ ก.พ.",
   "เลขาธิการ ป.ป.ช."
  ],
  "answer": 2,
  "explanation": "มาตรา 9 เลขาธิการ ก.พ. เป็นกรรมการและเลขานุการ ก.ม.จ.",
  "shortcut": ""
 },
 {
  "id": "ex3_2-56",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "มาตรฐานทางจริยธรรมกำหนดให้เจ้าหน้าที่ของรัฐต้องปฏิบัติหน้าที่อย่างไรต่อประชาชน",
  "options": [
   "ปฏิบัติหน้าที่อย่างเป็นธรรมและไม่เลือกปฏิบัติ",
   "ดำเนินการเฉพาะเรื่องที่มีหนังสือร้องขอเท่านั้น",
   "ให้ความสำคัญกับผู้มีตำแหน่งสูงกว่าเป็นอันดับแรก",
   "ปกปิดข้อมูลข่าวสารของราชการทั้งหมด"
  ],
  "answer": 0,
  "explanation": "หนึ่งในมาตรฐานทางจริยธรรม 7 ประการ (มาตรา 5 (6))",
  "shortcut": ""
 },
 {
  "id": "ex3_2-57",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานใช้อำนาจในตำแหน่งโดยมิชอบ ข่มขืนใจหรือจูงใจเพื่อให้บุคคลใดมอบให้หรือหามาให้ซึ่งทรัพย์สินหรือประโยชน์อื่นใดแก่ตนเองหรือผู้อื่น มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 149",
   "มาตรา 147",
   "มาตรา 148",
   "มาตรา 157"
  ],
  "answer": 2,
  "explanation": "ใช้อำนาจในตำแหน่งโดยมิชอบข่มขืนใจให้มอบทรัพย์สิน",
  "shortcut": ""
 },
 {
  "id": "ex3_2-58",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานมีหน้าที่จัดการหรือรักษาทรัพย์ใด ใช้อำนาจในตำแหน่งโดยทุจริต อันเป็นการเสียหายแก่รัฐ เทศบาล สุขาภิบาล หรือเจ้าของทรัพย์นั้น มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 149",
   "มาตรา 147",
   "มาตรา 151",
   "มาตรา 157"
  ],
  "answer": 2,
  "explanation": "มีหน้าที่จัดการ/รักษาทรัพย์ แล้วใช้อำนาจโดยทุจริตเสียหายแก่รัฐ (ต่างจาก 147 ที่เบียดบังเอาเป็นของตน)",
  "shortcut": ""
 },
 {
  "id": "ex3_2-59",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานผู้มีหน้าที่ทำเอกสาร กรอกข้อความลงในเอกสาร หรือดูแลรักษาเอกสาร กระทำการปลอมเอกสารโดยอาศัยโอกาสที่ตนมีหน้าที่นั้น มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 157",
   "มาตรา 161",
   "มาตรา 162",
   "มาตรา 164"
  ],
  "answer": 1,
  "explanation": "เจ้าพนักงานปลอมเอกสารโดยอาศัยโอกาสในหน้าที่",
  "shortcut": ""
 },
 {
  "id": "ex3_2-60",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานมีหน้าที่ปฏิบัติการให้เป็นไปตามกฎหมายหรือคำสั่งซึ่งได้สั่งเพื่อบังคับการให้เป็นไปตามกฎหมาย ป้องกันหรือขัดขวางมิให้การเป็นไปตามกฎหมายหรือคำสั่งนั้น มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 148",
   "มาตรา 150",
   "มาตรา 154",
   "มาตรา 157"
  ],
  "answer": 2,
  "explanation": "เจ้าพนักงานป้องกันหรือขัดขวางมิให้การเป็นไปตามกฎหมายหรือคำสั่ง",
  "shortcut": ""
 },
 {
  "id": "ex3_3-1",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "7, 10, 16, 28, 52, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "104",
   "96",
   "100",
   "88"
  ],
  "answer": 2,
  "explanation": "ผลต่างเพิ่มทีละ 2 เท่า ($+3, +6, +12, +24 \\rightarrow 52 + 48 = 100$) หรือ $(\\times2 - 4)$",
  "shortcut": ""
 },
 {
  "id": "ex3_3-2",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 5, 10, 17, 26, 37, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "50",
   "54",
   "52",
   "48"
  ],
  "answer": 0,
  "explanation": "ยกกำลังสองแล้วบวก 1 ($1^2+1, 2^2+1, 3^2+1, 4^2+1, 5^2+1, 6^2+1 \\rightarrow 7^2+1 = 50$)",
  "shortcut": ""
 },
 {
  "id": "ex3_3-3",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "240, 120, 40, 10, 2, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{1}{3}$",
   "0.5",
   "0",
   "1"
  ],
  "answer": 0,
  "explanation": "หารด้วยเลขเรียงลำดับ ($\\div2, \\div3, \\div4, \\div5 \\rightarrow 2 \\div 6 = \\frac{2}{6} = \\frac{1}{3}$)",
  "shortcut": ""
 },
 {
  "id": "ex3_3-4",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 3, 4, 8, 15, 27, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "50",
   "45",
   "54",
   "42"
  ],
  "answer": 0,
  "explanation": "อนุกรมไตรโบนัชชี นำ 3 ตัวหน้าบวกกันได้ตัวถัดไป ($1+3+4=8, 3+4+8=15, 4+8+15=27 \\rightarrow 8+15+27 = 50$)",
  "shortcut": ""
 },
 {
  "id": "ex3_3-5",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "3, 12, 4, 16, 5, 20, 6, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "18",
   "24",
   "30",
   "7"
  ],
  "answer": 1,
  "explanation": "อนุกรมสลับ 2 ชุด: ชุดคี่ (3, 4, 5, 6) | ชุดคู่ (12, 16, 20 $\\rightarrow +4 = 24$)",
  "shortcut": ""
 },
 {
  "id": "ex3_3-6",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $K > N$\nข้อสรุปที่ 2: $L > O$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 0,
  "explanation": "เชื่อมได้ $K \\ge L > M = N \\ge O$ ดังนั้น $K > N$ (จริง) และ $L > O$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $K \\ge L > M = N$ และ $O \\le M$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_3-7",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $K = M$\nข้อสรุปที่ 2: $N < O$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 1,
  "explanation": "จาก $K > M$ ทำให้ $K = M$ (เท็จ) และ $N \\ge O$ ทำให้ $N < O$ (เท็จ)",
  "shortcut": "",
  "passage": "กำหนดให้ $K \\ge L > M = N$ และ $O \\le M$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_3-8",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $N = O$\nข้อสรุปที่ 2: $K > O$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $N \\ge O$ (ไม่แน่ชัด) | ข้อ 2: $K > O$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $K \\ge L > M = N$ และ $O \\le M$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_3-9",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "นักเรียนห้องหนึ่งมี 40 คน สอบผ่านวิชาคณิตศาสตร์ 28 คน สอบผ่านวิชาภาษาอังกฤษ 22 คน และสอบผ่านทั้งสองวิชา 15 คน อยากทราบว่ามีนักเรียนที่ \"สอบไม่ผ่านทั้งสองวิชา\" กี่คน",
  "options": [
   "7 คน",
   "10 คน",
   "5 คน",
   "3 คน"
  ],
  "answer": 2,
  "explanation": "สอบผ่านอย่างน้อย 1 วิชา = $28 + 22 - 15 = 35$ คน ดังนั้นไม่ผ่านทั้งสองวิชา = $40 - 35 = 5$ คน",
  "shortcut": ""
 },
 {
  "id": "ex3_3-10",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ต้องการสร้างเลข 3 หลัก จากเลขโดด 1, 2, 3, 4, 5 โดยไม่ให้เลขซ้ำกันเลย จะสร้างได้ทั้งหมดกี่จำนวน",
  "options": [
   "15 จำนวน",
   "125 จำนวน",
   "60 จำนวน",
   "20 จำนวน"
  ],
  "answer": 2,
  "explanation": "เลือกหลักร้อยได้ 5 วิธี $\\times$ หลักสิบ 4 วิธี $\\times$ หลักหน่วย 3 วิธี = $5 \\times 4 \\times 3 = 60$ จำนวน",
  "shortcut": ""
 },
 {
  "id": "ex3_3-11",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ถังน้ำใบหนึ่งมีท่อน้ำเข้าเปิดเต็มถังใช้เวลา 4 ชั่วโมง และมีท่อระบายน้ำออกเปิดจนหมดถังใช้เวลา 6 ชั่วโมง ถ้าเปิดทั้งสองท่อพร้อมกันขณะที่ถังว่างเปล่า น้ำจะเต็มถังในเวลากี่ชั่วโมง",
  "options": [
   "12 ชั่วโมง",
   "24 ชั่วโมง",
   "8 ชั่วโมง",
   "10 ชั่วโมง"
  ],
  "answer": 0,
  "explanation": "1 ชั่วโมงน้ำเข้าได้ $\\frac{1}{4}$ ถัง, น้ำออก $\\frac{1}{6}$ ถัง $\\rightarrow$ เหลือน้ำในถัง $\\frac{1}{4} - \\frac{1}{6} = \\frac{1}{12}$ ถัง ใช้เวลาเต็มถัง 12 ชั่วโมง",
  "shortcut": ""
 },
 {
  "id": "ex3_3-12",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "รูปสี่เหลี่ยมผืนผ้ามีความยาวเพิ่มขึ้น 20% และความกว้างลดลง 10% พื้นที่ของรูปสี่เหลี่ยมผืนผ้านี้จะเปลี่ยนแปลงอย่างไร",
  "options": [
   "เท่าเดิม",
   "ลดลง 8%",
   "เพิ่มขึ้น 8%",
   "เพิ่มขึ้น 10%"
  ],
  "answer": 2,
  "explanation": "สมมติเดิม กว้าง 10 ยาว 10 (พื้นที่ 100) $\\rightarrow$ ใหม่ กว้าง 9 ยาว 12 (พื้นที่ 108) เพิ่มขึ้น 8%",
  "shortcut": ""
 },
 {
  "id": "ex3_3-13",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "อัลไซเมอร์ : ความจำ :: ต้อกระจก : ?",
  "options": [
   "การเคลื่อนไหว",
   "การหายใจ",
   "การได้ยิน",
   "การมองเห็น"
  ],
  "answer": 3,
  "explanation": "ชื่อโรค : ระบบประสาทสัมผัสที่สูญเสียไป",
  "shortcut": ""
 },
 {
  "id": "ex3_3-14",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "ไม้ขีดไฟ : ไฟแช็ก :: ? : ?",
  "options": [
   "สมุด : ปากกา",
   "รองเท้า : ถุงเท้า",
   "พัด : พัดลม",
   "โต๊ะ : เก้าอี้"
  ],
  "answer": 2,
  "explanation": "อุปกรณ์แบบดั้งเดิม : อุปกรณ์สมัยใหม่ที่ใช้ทดแทนเพื่อวัตถุประสงค์เดียวกัน",
  "shortcut": ""
 },
 {
  "id": "ex3_3-15",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "เหตุ: 1. สัตว์เลี้ยงลูกด้วยนมทุกชนิดออกลูกเป็นตัว 2. วาฬเป็นสัตว์เลี้ยงลูกด้วยนม ข้อสรุปใดถูกต้อง",
  "options": [
   "สัตว์ที่ออกลูกเป็นตัวทุกชนิดเป็นวาฬ",
   "วาฬอาศัยอยู่ในทะเล",
   "ปลาฉลามเป็นสัตว์เลี้ยงลูกด้วยนม",
   "วาฬออกลูกเป็นตัว"
  ],
  "answer": 3,
  "explanation": "เป็นไปตามเหตุข้อ 1 และ 2 โดยตรง",
  "shortcut": ""
 },
 {
  "id": "ex3_3-16",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "จงเรียงลำดับข้อความต่อไปนี้ให้ถูกต้อง\n(1) อันจะนำไปสู่การสร้างนวัตกรรมใหม่ๆ\n(2) การส่งเสริมการวิจัยและพัฒนาในภาคอุตสาหกรรม\n(3) ช่วยเพิ่มขีดความสามารถในการแข่งขันของประเทศ\n(4) ได้อย่างยั่งยืนในตลาดโลก",
  "options": [
   "(2) - (1) - (3) - (4)",
   "(3) - (4) - (2) - (1)",
   "(2) - (3) - (1) - (4)",
   "(1) - (2) - (3) - (4)"
  ],
  "answer": 0,
  "explanation": "ประธาน (2) + ขยาย (1) + กริยาหลัก (3) + ส่วนขยายท้าย (4)",
  "shortcut": ""
 },
 {
  "id": "ex3_3-17",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้คำลักษณะนามได้ถูกต้องทั้งหมด",
  "options": [
   "พระพุทธรูป 2 องค์, ฤๅษี 1 ตน, ช้างป่า 3 เชือก",
   "ขลุ่ย 1 เลา, แหวน 2 วง, กุญแจ 1 ดอก",
   "เกวียน 2 เล่ม, ร่ม 1 คัน, พระสงฆ์ 3 คน",
   "เจดีย์ 1 องค์, ระฆัง 2 ใบ, ช้างบ้าน 1 ตัว"
  ],
  "answer": 1,
  "explanation": "ข้อ ก. ช้างป่าใช้ \"ตัว\" (ช้างบ้านใช้เชือก), ข้อ ค. พระสงฆ์ใช้ \"รูป\", ข้อ ง. ช้างบ้านใช้ \"เชือก\"",
  "shortcut": ""
 },
 {
  "id": "ex3_3-18",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดเป็นประโยคความรวม (เอนกัตถประโยค)",
  "options": [
   "ข้าราชการที่ปฏิบัติหน้าที่ด้วยความซื่อสัตย์ย่อมได้รับการยกย่อง",
   "ฝนตกหนักมากจนน้ำท่วมขังบนถนนสายหลัก",
   "ฉันตื่นนอนแต่เช้าเพื่อไปออกกำลังกายที่สวนสาธารณะ",
   "น้องชอบอ่านนิยายแต่พี่ชอบดูภาพยนตร์"
  ],
  "answer": 3,
  "explanation": "เชื่อมด้วยสันธานแสดงความขัดแย้ง \"แต่\" เป็นประโยคความรวม",
  "shortcut": ""
 },
 {
  "id": "ex3_3-19",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้สำนวนไทยได้ถูกต้องตรงตามความหมาย",
  "options": [
   "เธอเป็นคน \"จับปลาสองมือ\" จึงทำงานสำเร็จลุล่วงไปด้วยดีทั้งสองอย่าง",
   "เขาเป็นคน \"ปิดทองหลังพระ\" ชอบโอ้อวดผลงานให้คนอื่นรู้เสมอ",
   "งานนี้ยากมากเหมือน \"ปอกกล้วยเข้าปาก\" จนไม่มีใครทำสำเร็จเลย",
   "ทั้งสองคนเป็น \"ขมิ้นกับปูน\" เจอหน้ากันทีไรเป็นต้องทะเลาะกันทุกที"
  ],
  "answer": 3,
  "explanation": "หมายถึง ไม่ถูกกัน เข้ากันไม่ได้ (ปิดทองหลังพระ=ทำความดีไม่โอ้อวด, ปอกกล้วยเข้าปาก=ง่ายดาย, จับปลาสองมือ=มุ่งเอาทั้งสองอย่างจนเสียทั้งหมด)",
  "shortcut": ""
 },
 {
  "id": "ex3_3-20",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "คำในข้อใดเขียน \"ผิด\"",
  "options": [
   "อัพเดท",
   "ศีรษะ",
   "คลินิก",
   "สัมมนา"
  ],
  "answer": 0,
  "explanation": "คำทับศัพท์ที่ถูกต้องตามราชบัณฑิตยสภาคือ \"อัปเดต\" (ใช้ ป.ปลา และ ต.เต่า)",
  "shortcut": ""
 },
 {
  "id": "ex3_3-21",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"What does your new supervisor look like?\"\nB: \"________________.\"",
  "options": [
   "He is very generous and kind",
   "He works in the accounting department",
   "He likes playing golf on weekends",
   "He is tall with short black hair"
  ],
  "answer": 3,
  "explanation": "คำถาม \"What does ... look like?\" ถามรูปลักษณ์ภายนอก",
  "shortcut": ""
 },
 {
  "id": "ex3_3-22",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I’m terribly sorry for spilling coffee on your desk.\"\nB: \"________________. I can wipe it up easily.\"",
  "options": [
   "Same to you",
   "Don’t mention it",
   "By all means",
   "That’s a great idea"
  ],
  "answer": 1,
  "explanation": "ตอบรับคำขอโทษ (\"ไม่เป็นไรเลย\")",
  "shortcut": ""
 },
 {
  "id": "ex3_3-23",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Could you tell me where the nearest post office is?\"\nB: \"________________.\"",
  "options": [
   "Yes, I went there yesterday",
   "You can send a parcel there",
   "It opens at 8:30 AM",
   "Go straight ahead and turn left at the corner"
  ],
  "answer": 3,
  "explanation": "ถามทางไปไปรษณีย์ ตอบเป็นการบอกทิศทาง",
  "shortcut": ""
 },
 {
  "id": "ex3_3-24",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"We’re having a farewell party for Somchai tonight. Would you like to join us?\"\nB: \"________________, but I have to finish an urgent report.\"",
  "options": [
   "Never mind",
   "That’s impossible",
   "I’d love to",
   "Not at all"
  ],
  "answer": 2,
  "explanation": "ตอบรับคำชวนอย่างสุภาพก่อนปฏิเสธด้วยเหตุผล (\"ฉันอยากไปนะ แต่...\")",
  "shortcut": ""
 },
 {
  "id": "ex3_3-25",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "Interviewer: \"What are your greatest strengths?\"\nCandidate: \"________________.\"",
  "options": [
   "I expect a salary of 25,000 baht",
   "I have two years of experience",
   "I graduated from Thammasat University",
   "I am a fast learner and work well under pressure"
  ],
  "answer": 3,
  "explanation": "ถามจุดแข็ง (\"strengths\")",
  "shortcut": ""
 },
 {
  "id": "ex3_3-26",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The equipment in the laboratory ________ regularly checked by technicians.",
  "options": [
   "have been",
   "were",
   "is",
   "are"
  ],
  "answer": 2,
  "explanation": "equipment เป็นคำนามนับไม่ได้ ใช้กริยาเอกพจน์เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_3-27",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Neither of the two candidates ________ qualified for the managerial position.",
  "options": [
   "is",
   "were",
   "have been",
   "are"
  ],
  "answer": 0,
  "explanation": "Neither of + นามพหูพจน์ ใช้กริยาเอกพจน์ในภาษาเขียนมาตรฐาน",
  "shortcut": ""
 },
 {
  "id": "ex3_3-28",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "We decided to postpone the outdoor event ________ the heavy rain.",
  "options": [
   "because",
   "although",
   "despite of",
   "because of"
  ],
  "answer": 3,
  "explanation": "บอกสาเหตุและตามด้วยคำนาม (\"the heavy rain\") ต้องใช้ because of",
  "shortcut": ""
 },
 {
  "id": "ex3_3-29",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The manager insisted that every staff member ________ on time for the briefing.",
  "options": [
   "be",
   "is",
   "were",
   "was"
  ],
  "answer": 0,
  "explanation": "โครงสร้าง Subjunctive: insist that + S. + V.inf (ไม่ผัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_3-30",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "This is the building ________ my father worked for over thirty years.",
  "options": [
   "whom",
   "which",
   "whose",
   "where"
  ],
  "answer": 3,
  "explanation": "ขยายสถานที่ (the building) และตามด้วยประโยคสมบูรณ์ (S+V) ใช้ where",
  "shortcut": ""
 },
 {
  "id": "ex3_3-31",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "By next year, she ________ at this ministry for a decade.",
  "options": [
   "will work",
   "has worked",
   "is working",
   "will have worked"
  ],
  "answer": 3,
  "explanation": "มีคำว่า \"By next year\" ใช้ Future Perfect (will have + V.3)",
  "shortcut": ""
 },
 {
  "id": "ex3_3-32",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The report was ________ written that the committee approved it immediately.",
  "options": [
   "so well",
   "very well",
   "too well",
   "such well"
  ],
  "answer": 0,
  "explanation": "โครงสร้าง so + adv./adj. + that",
  "shortcut": ""
 },
 {
  "id": "ex3_3-33",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Avoid ________ confidential information on public computers.",
  "options": [
   "stored",
   "store",
   "storing",
   "to store"
  ],
  "answer": 2,
  "explanation": "กริยา avoid ตามด้วย V.ing (Gerund) เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_3-34",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The witness gave an ________ account of the accident to the police.",
  "options": [
   "arrogant",
   "accurate",
   "artificial",
   "ambiguous"
  ],
  "answer": 1,
  "explanation": "accurate = แม่นยำ, ถูกต้อง",
  "shortcut": ""
 },
 {
  "id": "ex3_3-35",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Good leaders should be able to ________ conflicts among team members effectively.",
  "options": [
   "create",
   "ignore",
   "worsen",
   "resolve"
  ],
  "answer": 3,
  "explanation": "resolve conflicts = แก้ไขความขัดแย้ง",
  "shortcut": ""
 },
 {
  "id": "ex3_3-36",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "All employees must ________ with the new safety guidelines.",
  "options": [
   "depart",
   "resist",
   "comply",
   "object"
  ],
  "answer": 2,
  "explanation": "comply with = ปฏิบัติตามกฎระเบียบ",
  "shortcut": ""
 },
 {
  "id": "ex3_3-37",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The project was ________ completed ahead of schedule thanks to everyone’s hard work.",
  "options": [
   "poorly",
   "reluctantly",
   "barely",
   "successfully"
  ],
  "answer": 3,
  "explanation": "successfully completed = ทำสำเร็จลุล่วงอย่างดี",
  "shortcut": ""
 },
 {
  "id": "ex3_3-38",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "According to the passage, what is the primary cause of data breaches in public agencies?",
  "options": [
   "Lack of internet connection",
   "Natural disasters",
   "Outdated computer hardware",
   "Mistakes made by employees"
  ],
  "answer": 3,
  "explanation": "ตรงกับคำว่า \"human error\" ในบทความ",
  "shortcut": "",
  "passage": "\"Cybersecurity has become a top priority for government institutions worldwide. Recent studies indicate that over 70% of data breaches in public agencies are caused by human error, such as clicking on phishing emails or using weak passwords. Therefore, mandatory cybersecurity awareness training will be conducted quarterly for all civil servants.\""
 },
 {
  "id": "ex3_3-39",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "How often will the cybersecurity training be held?",
  "options": [
   "Twice a year",
   "Once a month",
   "Once a year",
   "Every three months"
  ],
  "answer": 3,
  "explanation": "คำว่า \"quarterly\" แปลว่า รายไตรมาส (ทุกๆ 3 เดือน)",
  "shortcut": "",
  "passage": "\"Cybersecurity has become a top priority for government institutions worldwide. Recent studies indicate that over 70% of data breaches in public agencies are caused by human error, such as clicking on phishing emails or using weak passwords. Therefore, mandatory cybersecurity awareness training will be conducted quarterly for all civil servants.\""
 },
 {
  "id": "ex3_3-40",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "Which of the following is mentioned as an example of human error?",
  "options": [
   "Turning off the firewall",
   "Using easily guessed passwords",
   "Forgetting to save documents",
   "Sharing computers with colleagues"
  ],
  "answer": 1,
  "explanation": "ตรงกับคำว่า \"using weak passwords\"",
  "shortcut": "",
  "passage": "\"Cybersecurity has become a top priority for government institutions worldwide. Recent studies indicate that over 70% of data breaches in public agencies are caused by human error, such as clicking on phishing emails or using weak passwords. Therefore, mandatory cybersecurity awareness training will be conducted quarterly for all civil servants.\""
 },
 {
  "id": "ex3_3-41",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การกำหนดตำแหน่งและอัตราเงินเดือนของข้าราชการในกระทรวง ทบวง กรม ต้องคำนึงถึงคุณภาพและปริมาณงาน โดยต้องได้รับความเห็นชอบจากองค์กรใด",
  "options": [
   "สำนักงบประมาณ",
   "คณะรัฐมนตรี",
   "กระทรวงการคลัง",
   "ก.พ. (คณะกรรมการข้าราชการพลเรือน)"
  ],
  "answer": 3,
  "explanation": "มาตรา 8 ตรี",
  "shortcut": ""
 },
 {
  "id": "ex3_3-42",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ในกรณีที่ไม่มีผู้ดำรงตำแหน่งปลัดกระทรวง หรือมีแต่ไม่อาจปฏิบัติราชการได้ ใครเป็นผู้รักษาราชการแทน",
  "options": [
   "รัฐมนตรีว่าการกระทรวง",
   "อธิบดีที่มีอาวุโสสูงสุด",
   "เลขาธิการ ก.พ.",
   "รองปลัดกระทรวง (หากมีหลายคนให้นายกรัฐมนตรีแต่งตั้งคนใดคนหนึ่ง)"
  ],
  "answer": 3,
  "explanation": "มาตรา 42 หากมีรองปลัดหลายคนให้นายกรัฐมนตรีแต่งตั้งคนใดคนหนึ่งเป็นผู้รักษาราชการแทน",
  "shortcut": ""
 },
 {
  "id": "ex3_3-43",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การมอบอำนาจให้ปฏิบัติราชการแทน ตาม พ.ร.บ. ระเบียบบริหารราชการแผ่นดินฯ ต้องทำอย่างไร",
  "options": [
   "สั่งด้วยวาจาในที่ประชุม",
   "ประกาศในราชกิจจานุเบกษาทุกครั้ง",
   "ขออนุมัติจากศาลปกครอง",
   "ทำเป็นหนังสือ"
  ],
  "answer": 3,
  "explanation": "มาตรา 38 การมอบอำนาจต้องทำเป็นหนังสือ",
  "shortcut": ""
 },
 {
  "id": "ex3_3-44",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "คณะกรรมการพัฒนาการบริหารราชการแผ่นดิน (ก.พ.ร.) มีใครเป็นประธานกรรมการ",
  "options": [
   "เลขาธิการคณะกรรมการกฤษฎีกา",
   "นายกรัฐมนตรี หรือรองนายกรัฐมนตรีซึ่งนายกรัฐมนตรีมอบหมาย",
   "ปลัดสำนักนายกรัฐมนตรี",
   "รัฐมนตรีว่าการกระทรวงการคลัง"
  ],
  "answer": 1,
  "explanation": "มาตรา 71/1",
  "shortcut": ""
 },
 {
  "id": "ex3_3-45",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "เพื่อให้การปฏิบัติราชการเกิดความโปร่งใสและตรวจสอบได้ ส่วนราชการต้องเปิดเผยข้อมูลข่าวสารเกี่ยวกับเรื่องใดให้ประชาชนทราบเป็นสำคัญ",
  "options": [
   "ข้อมูลส่วนบุคคลของข้าราชการทุกคน",
   "ข้อสอบคัดเลือกข้าราชการล่วงหน้า",
   "ความลับทางราชการทหารและความมั่นคง",
   "งบประมาณรายจ่าย การจัดซื้อจัดจ้าง และผลการดำเนินงาน"
  ],
  "answer": 3,
  "explanation": "มาตรา 44",
  "shortcut": ""
 },
 {
  "id": "ex3_3-46",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในกรณีที่ส่วนราชการเห็นว่าภารกิจใดที่ดำเนินการอยู่ไม่มีความจำเป็นหรือซ้ำซ้อนกับหน่วยงานอื่น ต้องดำเนินการอย่างไร",
  "options": [
   "ตั้งงบประมาณเพิ่มเพื่อขยายงาน",
   "โอนให้เอกชนทำโดยไม่ต้องขออนุญาต",
   "เก็บเรื่องไว้เงียบๆ",
   "เสนอคณะรัฐมนตรีเพื่อยุบเลิกหรือโอนภารกิจนั้น"
  ],
  "answer": 3,
  "explanation": "มาตรา 33",
  "shortcut": ""
 },
 {
  "id": "ex3_3-47",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "การจัดให้มี \"ศูนย์บริการร่วม\" ในส่วนราชการมีวัตถุประสงค์หลักเพื่ออะไร",
  "options": [
   "เพื่อใช้เป็นสถานที่จัดประชุมสัมมนา",
   "เพื่ออำนวยความสะดวกให้ประชาชนติดต่อขอรับบริการได้เบ็ดเสร็จ ณ จุดเดียว",
   "เพื่อจัดเก็บภาษีเพิ่มขึ้น",
   "เพื่อเพิ่มจำนวนข้าราชการในส่วนกลาง"
  ],
  "answer": 1,
  "explanation": "มาตรา 32 (One Stop Service)",
  "shortcut": ""
 },
 {
  "id": "ex3_3-48",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "บุคคลใด \"ไม่สามารถ\" เป็นเจ้าหน้าที่ผู้พิจารณาทางปกครองในเรื่องนั้นได้ (เหตุแห่งความไม่เป็นกลาง)",
  "options": [
   "เป็นคู่กรณีเอง หรือเป็นคู่หมั้นหรือคู่สมรสของคู่กรณี",
   "เป็นญาติของคู่กรณี (บุพการี ผู้สืบสันดาน พี่น้องร่วมบิดามารดา)",
   "เป็นเจ้าหนี้หรือลูกหนี้ หรือเป็นนายจ้างของคู่กรณี",
   "ถูกทุกข้อ"
  ],
  "answer": 3,
  "explanation": "มาตรา 13 เหตุแห่งความไม่เป็นกลางของเจ้าหน้าที่",
  "shortcut": ""
 },
 {
  "id": "ex3_3-49",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "คำสั่งทางปกครองที่ทำเป็นหนังสืออย่างน้อยต้องระบุสิ่งใดไว้ด้วยเสมอ",
  "options": [
   "ประวัติการศึกษาของเจ้าหน้าที่ผู้ทำคำสั่ง",
   "อัตราค่าปรับทางอาญา",
   "วัน เดือน ปี ที่ทำคำสั่ง ชื่อและตำแหน่งของเจ้าหน้าที่ผู้ทำคำสั่ง พร้อมลายมือชื่อ",
   "เลขประจำตัวประชาชน 13 หลักของเจ้าหน้าที่ผู้ทำคำสั่ง"
  ],
  "answer": 2,
  "explanation": "มาตรา 36",
  "shortcut": ""
 },
 {
  "id": "ex3_3-50",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "การเพิกถอนคำสั่งทางปกครองที่ไม่ชอบด้วยกฎหมาย ซึ่งเป็นการให้ประโยชน์แก่ผู้รับคำสั่ง ต้องกระทำภายในกี่วันนับแต่รู้ถึงเหตุที่จะให้เพิกถอน",
  "options": [
   "90 วัน",
   "180 วัน",
   "30 วัน",
   "60 วัน"
  ],
  "answer": 0,
  "explanation": "มาตรา 49 ต้องเพิกถอนภายใน 90 วันนับแต่รู้ถึงเหตุ",
  "shortcut": ""
 },
 {
  "id": "ex3_3-51",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ในกรณีที่ผู้เสียหายยื่นคำขอให้หน่วยงานของรัฐชดใช้ค่าสินไหมทดแทน หน่วยงานของรัฐต้องพิจารณาคำขอนั้นให้แล้วเสร็จภายในกี่วัน",
  "options": [
   "180 วัน (ขยายได้อีกไม่เกิน 180 วัน)",
   "120 วัน",
   "60 วัน",
   "90 วัน"
  ],
  "answer": 0,
  "explanation": "มาตรา 11",
  "shortcut": ""
 },
 {
  "id": "ex3_3-52",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "หากหน่วยงานของรัฐเห็นว่าเจ้าหน้าที่ไม่ต้องรับผิด แต่กระทรวงการคลังตรวจสอบแล้วเห็นว่าเจ้าหน้าที่ต้องรับผิดชดใช้ค่าสินไหมทดแทนให้แก่หน่วยงานของรัฐ สิทธิไล่เบี้ยของหน่วยงานของรัฐจะมีอายุความกี่ปีนับแต่วันที่หน่วยงานของรัฐได้รู้ถึงคำสั่งของกระทรวงการคลัง",
  "options": [
   "5 ปี",
   "1 ปี",
   "10 ปี",
   "2 ปี"
  ],
  "answer": 1,
  "explanation": "มาตรา 10 วรรคสอง อายุความ 1 ปีนับแต่วันที่หน่วยงานของรัฐได้รู้ถึงคำสั่งของกระทรวงการคลัง",
  "shortcut": ""
 },
 {
  "id": "ex3_3-53",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ข้อใดคือความหมายของ \"เจ้าหน้าที่\" ตาม พ.ร.บ. ความรับผิดทางละเมิดของเจ้าหน้าที่ พ.ศ. 2539",
  "options": [
   "ข้าราชการ พนักงาน ลูกจ้าง หรือผู้ปฏิบัติงานประเภทอื่น ไม่ว่าจะเป็นการแต่งตั้งในฐานะเป็นกรรมการหรือฐานะอื่นใด",
   "เฉพาะผู้ดำรงตำแหน่งทางการเมืองเท่านั้น",
   "พนักงานบริษัทเอกชนที่รับสัมปทานจากรัฐ",
   "เฉพาะข้าราชการพลเรือนสามัญเท่านั้น"
  ],
  "answer": 0,
  "explanation": "มาตรา 4 นิยามคำว่า \"เจ้าหน้าที่\"",
  "shortcut": ""
 },
 {
  "id": "ex3_3-54",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "หน่วยงานใดมีหน้าที่จัดทำประมวลจริยธรรมสำหรับข้าราชการพลเรือนสามัญ",
  "options": [
   "คณะกรรมการข้าราชการพลเรือน (ก.พ.)",
   "สำนักงานผู้ตรวจการแผ่นดิน",
   "ศาลปกครองสูงสุด",
   "คณะกรรมการป้องกันและปราบปรามการทุจริตแห่งชาติ (ป.ป.ช.)"
  ],
  "answer": 0,
  "explanation": "มาตรา 6 (1)",
  "shortcut": ""
 },
 {
  "id": "ex3_3-55",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "กรรมการผู้ทรงคุณวุฒิในคณะกรรมการมาตรฐานทางจริยธรรม (ก.ม.จ.) มีวาระการดำรงตำแหน่งคราวละกี่ปี",
  "options": [
   "4 ปี",
   "2 ปี",
   "5 ปี",
   "3 ปี"
  ],
  "answer": 3,
  "explanation": "มาตรา 11 กรรมการผู้ทรงคุณวุฒิมีวาระ 3 ปี และดำรงตำแหน่งติดต่อกันได้ไม่เกิน 2 วาระ",
  "shortcut": ""
 },
 {
  "id": "ex3_3-56",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "การนำมาตรฐานทางจริยธรรมไปใช้ในการบริหารงานบุคคลของหน่วยงานของรัฐ ข้อใดถูกต้อง",
  "options": [
   "ใช้ประกอบการพิจารณาแต่งตั้ง โยกย้าย เลื่อนเงินเดือน และประเมินผลการปฏิบัติงาน",
   "ใช้เฉพาะข้าราชการระดับสูงเท่านั้น",
   "ไม่มีผลผูกพันทางปกครองใดๆ",
   "ใช้เฉพาะตอนรับสมัครสอบเท่านั้น"
  ],
  "answer": 0,
  "explanation": "มาตรา 7",
  "shortcut": ""
 },
 {
  "id": "ex3_3-57",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานมีหน้าที่เรียกเก็บหรือตรวจสอบภาษีอากร ค่าธรรมเนียม หรือเงินอื่นใด โดยทุจริตเรียกเก็บหรือละเว้นไม่เรียกเก็บเพื่อให้เกิดความเสียหายแก่รัฐ มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 151",
   "มาตรา 157",
   "มาตรา 154",
   "มาตรา 152"
  ],
  "answer": 2,
  "explanation": "ทุจริตในการเรียกเก็บภาษีอากรหรือค่าธรรมเนียม",
  "shortcut": ""
 },
 {
  "id": "ex3_3-58",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานมีหน้าที่ดูแลรักษาทรัพย์หรือกิจการใด เข้ามีส่วนได้เสียเพื่อประโยชน์สำหรับตนเองหรือผู้อื่นเนื่องด้วยกิจการนั้น มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 160",
   "มาตรา 147",
   "มาตรา 155",
   "มาตรา 152"
  ],
  "answer": 3,
  "explanation": "เจ้าพนักงานเข้ามีส่วนได้เสียในกิจการที่ตนมีหน้าที่ดูแล",
  "shortcut": ""
 },
 {
  "id": "ex3_3-59",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานผู้มีหน้าที่รับรองเอกสาร กระทำการรับรองเป็นหลักฐานว่าตนได้กระทำการอย่างใดขึ้น หรือว่าอย่างใดได้กระทำต่อหน้าตนอันเป็นความเท็จ มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 161",
   "มาตรา 164",
   "มาตรา 163",
   "มาตรา 162 (รับรองเอกสารอันเป็นเท็จ)"
  ],
  "answer": 3,
  "explanation": "เจ้าพนักงานรับรองเอกสารอันเป็นเท็จ",
  "shortcut": ""
 },
 {
  "id": "ex3_3-60",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานรู้หรืออาจรู้ความลับในราชการ กระทำโดยประการใดๆ อันมิชอบด้วยหน้าที่ให้ผู้อื่นล่วงรู้ความลับนั้น มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 161",
   "มาตรา 166",
   "มาตรา 164 (เปิดเผยความลับทางราชการ)",
   "มาตรา 162"
  ],
  "answer": 2,
  "explanation": "เจ้าพนักงานเปิดเผยความลับในราชการโดยมิชอบ",
  "shortcut": ""
 },
 {
  "id": "ex3_4-1",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "5, 11, 23, 47, 95, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "195",
   "190",
   "189",
   "191"
  ],
  "answer": 3,
  "explanation": "คูณ 2 แล้วบวก 1 ($5\\times2+1=11, 11\\times2+1=23, 23\\times2+1=47, 47\\times2+1=95 \\rightarrow 95\\times2+1 = 191$)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-2",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 8, 27, 64, 125, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "216",
   "343",
   "196",
   "256"
  ],
  "answer": 0,
  "explanation": "เลขยกกำลังสาม ($1^3, 2^3, 3^3, 4^3, 5^3 \\rightarrow 6^3 = 216$)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-3",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "4, 5, 9, 14, 23, 37, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "64",
   "56",
   "50",
   "60"
  ],
  "answer": 3,
  "explanation": "อนุกรมฟีโบนัชชี นำ 2 ตัวหน้าบวกกัน ($4+5=9, 5+9=14, 9+14=23, 14+23=37 \\rightarrow 23+37 = 60$)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-4",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "10, 11, 15, 24, 40, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "72",
   "61",
   "56",
   "65"
  ],
  "answer": 3,
  "explanation": "ผลต่างเพิ่มด้วยเลขยกกำลังสอง ($+1^2, +2^2, +3^2, +4^2 \\rightarrow 40 + 5^2 = 40 + 25 = 65$)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-5",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 6, 18, 54, 162, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "648",
   "324",
   "486",
   "512"
  ],
  "answer": 2,
  "explanation": "คูณ 3 ทุกพจน์ ($162 \\times 3 = 486$)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-6",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $X > W$\nข้อสรุปที่ 2: $Z > V$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 0,
  "explanation": "เชื่อมได้ $X > Y = Z > W$ และ $Z = Y > V$ ดังนั้น $X > W$ (จริง) และ $Z > V$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $X > Y = Z > W$ และ $V < Y$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_4-7",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $W = V$\nข้อสรุปที่ 2: $X < V$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $W < Y$ และ $V < Y$ เครื่องหมายสวนทางกัน (ไม่แน่ชัด) | ข้อ 2: $X > Y > V$ ดังนั้น $X > V$ เสมอ (ข้อสรุป $X < V$ เป็นเท็จ)",
  "shortcut": "",
  "passage": "กำหนดให้ $X > Y = Z > W$ และ $V < Y$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_4-8",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $X = Z$\nข้อสรุปที่ 2: $Y < W$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 1,
  "explanation": "ข้อ 1: $X > Z$ ดังนั้น $X = Z$ (เท็จ) | ข้อ 2: $Y > W$ ดังนั้น $Y < W$ (เท็จ)",
  "shortcut": "",
  "passage": "กำหนดให้ $X > Y = Z > W$ และ $V < Y$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_4-9",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ฝากเงินธนาคาร 20,000 บาท อัตราดอกเบี้ย 2.5% ต่อปี เมื่อครบ 2 ปี จะได้รับดอกเบี้ยทั้งหมดกี่บาท (คิดดอกเบี้ยแบบไม่ทบต้น)",
  "options": [
   "800 บาท",
   "500 บาท",
   "1,250 บาท",
   "1,000 บาท"
  ],
  "answer": 3,
  "explanation": "ดอกเบี้ย = เงินต้น $\\times$ อัตราดอกเบี้ย $\\times$ เวลา = $20,000 \\times \\frac{2.5}{100} \\times 2 = 1,000$ บาท",
  "shortcut": ""
 },
 {
  "id": "ex3_4-10",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "มีเสื้อ 4 ตัว กางเกง 3 ตัว และรองเท้า 2 คู่ จะสามารถแต่งตัวออกจากบ้านได้ทั้งหมดกี่วิธี",
  "options": [
   "12 วิธี",
   "18 วิธี",
   "9 วิธี",
   "24 วิธี"
  ],
  "answer": 3,
  "explanation": "กฎการคูณ: $4 \\times 3 \\times 2 = 24$ วิธี",
  "shortcut": ""
 },
 {
  "id": "ex3_4-11",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "อัตราส่วนอายุของ เอ ต่อ บี เป็น 3 : 5 ถ้า บี มีอายุมากกว่า เอ 14 ปี อยากทราบว่า เอ มีอายุกี่ปี",
  "options": [
   "28 ปี",
   "21 ปี",
   "15 ปี",
   "35 ปี"
  ],
  "answer": 1,
  "explanation": "ผลต่างอัตราส่วน = $5 - 3 = 2$ ส่วน เท่ากับ 14 ปี $\\rightarrow$ 1 ส่วน = 7 ปี ดังนั้น เอ (3 ส่วน) = $3 \\times 7 = 21$ ปี",
  "shortcut": ""
 },
 {
  "id": "ex3_4-12",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ทอดลูกเต๋า 1 ลูก 1 ครั้ง ความน่าจะเป็นที่จะได้แต้มเป็นจำนวนเฉพาะคือข้อใด",
  "options": [
   "$\\frac{1}{3}$",
   "$\\frac{1}{2}$",
   "$\\frac{1}{6}$",
   "$\\frac{2}{3}$"
  ],
  "answer": 1,
  "explanation": "แต้มลูกเต๋า 1–6 มีจำนวนเฉพาะ 3 ตัวคือ 2, 3, 5 (เลข 1 ไม่ใช่จำนวนเฉพาะ) ความน่าจะเป็น = $\\frac{3}{6} = \\frac{1}{2}$",
  "shortcut": ""
 },
 {
  "id": "ex3_4-13",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "ตาชั่ง : กิโลกรัม :: นาฬิกา : ?",
  "options": [
   "ตัวเลข",
   "เข็มสั้น",
   "วินาที",
   "ข้อมือ"
  ],
  "answer": 2,
  "explanation": "เครื่องมือวัด : หน่วยวัดมาตรฐาน",
  "shortcut": ""
 },
 {
  "id": "ex3_4-14",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "ไม้ : กระดาษ :: ? : ?",
  "options": [
   "ฝ้าย : เสื้อผ้า",
   "เหล็ก : สนิม",
   "น้ำแข็ง : น้ำ",
   "ดินสอ : ยางลบ"
  ],
  "answer": 0,
  "explanation": "วัตถุดิบตั้งต้น : ผลิตภัณฑ์ที่แปรรูปออกมา",
  "shortcut": ""
 },
 {
  "id": "ex3_4-15",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "เหตุ: 1. ดอกไม้ทุกชนิดมีกลิ่นหอม 2. กุหลาบเป็นดอกไม้ ข้อสรุปใดถูกต้อง",
  "options": [
   "กุหลาบมีสีแดง",
   "สิ่งที่มีกลิ่นหอมทุกชนิดคือดอกไม้",
   "กุหลาบมีกลิ่นหอม",
   "ต้นไม้ทุกชนิดมีกลิ่นหอม"
  ],
  "answer": 2,
  "explanation": "กุหลาบเป็นสมาชิกในกลุ่มดอกไม้ จึงมีคุณสมบัติตามเหตุข้อ 1",
  "shortcut": ""
 },
 {
  "id": "ex3_4-16",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "จงเรียงลำดับข้อความต่อไปนี้ให้ถูกต้อง\n(1) จึงสามารถปรับตัวเข้ากับการเปลี่ยนแปลงได้อย่างรวดเร็ว\n(2) องค์กรยุคใหม่ที่ให้ความสำคัญกับการเรียนรู้ตลอดชีวิต\n(3) และสร้างความได้เปรียบในการแข่งขันทางธุรกิจ\n(4) ของบุคลากรทุกระดับในหน่วยงาน",
  "options": [
   "(2) - (1) - (3) - (4)",
   "(2) - (4) - (1) - (3)",
   "(4) - (2) - (1) - (3)",
   "(1) - (3) - (2) - (4)"
  ],
  "answer": 1,
  "explanation": "ประธาน (2) + ส่วนขยายของประธาน (4) + กริยาผลลัพธ์ขึ้นต้นด้วย \"จึง\" (1) + ส่วนขยายท้าย (3)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-17",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "คำในข้อใดมีความหมายตรงกับคำว่า \"วิสัยทัศน์\"",
  "options": [
   "การมองการณ์ไกลอย่างมีหลักการ",
   "การตรวจสอบความผิดพลาดย้อนหลัง",
   "การปฏิบัติตามคำสั่งอย่างเคร่งครัด",
   "การบริหารจัดการงบประมาณประจำปี"
  ],
  "answer": 0,
  "explanation": "ความหมายของคำว่า Vision (วิสัยทัศน์)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-18",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดเป็นประโยคความซ้อน (สังกรประโยค)",
  "options": [
   "ข้าราชการซึ่งปฏิบัติงานด้วยความวิริยอุตสาหะย่อมประสบความสำเร็จ",
   "พ่อและแม่ไปทำงานแต่เช้าทุกวัน",
   "เธอจะดื่มชาหรือกาแฟ",
   "น้ำลดตอผุด"
  ],
  "answer": 0,
  "explanation": "มีประพันธสรรพนาม \"ซึ่ง\" เชื่อมอนุประโยคขยายประธาน",
  "shortcut": ""
 },
 {
  "id": "ex3_4-19",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้คำบุพบทได้ถูกต้อง",
  "options": [
   "ลูกมอบพวงมาลัยแด่คุณแม่ในวันแม่แห่งชาติ",
   "เขาบริจาคเงินให้แก่โรงพยาบาลเพื่อจัดซื้อเครื่องมือแพทย์",
   "ประธานในพิธีมอบรางวัลแด่นักเรียนที่ชนะการประกวด",
   "ครูให้คำแนะนำแด่ลูกศิษย์ด้วยความเมตตา"
  ],
  "answer": 1,
  "explanation": "ใช้ \"แก่/ให้แก่\" กับผู้รับทั่วไป (ส่วน \"แด่\" ใช้กับผู้ใหญ่หรือผู้มีพระคุณ)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-20",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "คำราชาศัพท์คำว่า \"พระราชอาคันตุกะ\" หมายถึงใคร",
  "options": [
   "แขกของรัฐบาล",
   "แขกของพระมหากษัตริย์",
   "ข้าราชบริพารในวัง",
   "คณะทูตานุทูตทั่วไป"
  ],
  "answer": 1,
  "explanation": "พระราชอาคันตุกะ = แขกของพระมหากษัตริย์ (ส่วน อาคันตุกะ = แขกของรัฐบาล)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-21",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Would you like me to help you carry those files?\"\nB: \"________________. I can manage them myself.\"",
  "options": [
   "Yes, please",
   "No, thanks",
   "Go ahead",
   "Certainly"
  ],
  "answer": 1,
  "explanation": "ปฏิเสธความช่วยเหลืออย่างสุภาพ (\"ฉันจัดการเองได้\")",
  "shortcut": ""
 },
 {
  "id": "ex3_4-22",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Excuse me, is this seat taken?\"\nB: \"________________. My friend is just getting some coffee.\"",
  "options": [
   "Please have a seat",
   "Yes, I’m afraid it is",
   "No, it isn’t",
   "Not at all"
  ],
  "answer": 1,
  "explanation": "ตอบว่าที่นั่งมีคนนั่งแล้ว (\"เกรงว่าจะมีคนนั่งแล้วครับ เพื่อนฉันกำลังไปซื้อกาแฟ\")",
  "shortcut": ""
 },
 {
  "id": "ex3_4-23",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"How did your job interview go?\"\nB: \"________________. I think I answered all the questions well.\"",
  "options": [
   "Terrible",
   "I’m not sure where it is",
   "Pretty well",
   "Next Monday morning"
  ],
  "answer": 2,
  "explanation": "ถามว่าเป็นอย่างไรบ้าง (\"How did ... go?\") ตอบว่า ค่อนข้างดีทีเดียว",
  "shortcut": ""
 },
 {
  "id": "ex3_4-24",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Thank you so much for your kind assistance.\"\nB: \"________________.\"",
  "options": [
   "Excuse me",
   "Never mind",
   "My pleasure",
   "I’m sorry to hear that"
  ],
  "answer": 2,
  "explanation": "ตอบรับคำขอบคุณ (\"ด้วยความยินดีครับ\")",
  "shortcut": ""
 },
 {
  "id": "ex3_4-25",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I have a terrible headache.\"\nB: \"________________.\"",
  "options": [
   "You should take some rest and medicine",
   "That sounds exciting",
   "Congratulations on your success",
   "Have a safe trip"
  ],
  "answer": 0,
  "explanation": "ให้คำแนะนำเมื่อเพื่อนปวดหัว",
  "shortcut": ""
 },
 {
  "id": "ex3_4-26",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Ten million baht ________ a large amount of money for this community project.",
  "options": [
   "were",
   "is",
   "are",
   "have been"
  ],
  "answer": 1,
  "explanation": "จำนวนเงิน เวลา ระยะทาง ที่เป็นก้อนเดียว ใช้กริยาเอกพจน์เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_4-27",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The letter ________ to the director before he left the office yesterday.",
  "options": [
   "had been delivered",
   "delivered",
   "was delivered",
   "has been delivered"
  ],
  "answer": 0,
  "explanation": "เหตุการณ์ที่เกิดก่อนอีกเหตุการณ์ในอดีต (before he left) และถูกส่ง (Passive) ใช้ Past Perfect Passive",
  "shortcut": ""
 },
 {
  "id": "ex3_4-28",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She prefers working in a team ________ working alone.",
  "options": [
   "than",
   "from",
   "to",
   "over"
  ],
  "answer": 2,
  "explanation": "สำนวน prefer V.ing to V.ing (ชอบทำสิ่งหนึ่งมากกว่าอีกสิ่งหนึ่ง)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-29",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The seminar was cancelled ________ the speaker was ill.",
  "options": [
   "because of",
   "because",
   "despite",
   "due to"
  ],
  "answer": 1,
  "explanation": "ตามด้วยประโยค (S+V: \"the speaker was ill\") ต้องใช้ because",
  "shortcut": ""
 },
 {
  "id": "ex3_4-30",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "________ carefully, the contract revealed several hidden clauses.",
  "options": [
   "Read",
   "Reading",
   "To read",
   "Having read"
  ],
  "answer": 0,
  "explanation": "ลดรูป Passive Participle Clause (สัญญาที่ \"ถูกอ่าน\" อย่างละเอียด -> Read ช่อง 3)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-31",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "You had better ________ your application form before the deadline.",
  "options": [
   "to submit",
   "submit",
   "submitting",
   "submitted"
  ],
  "answer": 1,
  "explanation": "โครงสร้าง had better + V.inf (ไม่ผัน) แปลว่า ควรจะ...",
  "shortcut": ""
 },
 {
  "id": "ex3_4-32",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Of all the candidates, Mr. Somchai is the ________ experienced.",
  "options": [
   "more",
   "most",
   "much",
   "very"
  ],
  "answer": 1,
  "explanation": "ขั้นสูงสุด (มีคำว่า Of all... และ the นำหน้า)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-33",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Look at those dark clouds! It ________ rain soon.",
  "options": [
   "will",
   "is going to",
   "would",
   "shall"
  ],
  "answer": 1,
  "explanation": "คาดการณ์อนาคตโดยมีหลักฐานชัดเจนตรงหน้า (เมฆดำครึ้ม) ใช้ be going to",
  "shortcut": ""
 },
 {
  "id": "ex3_4-34",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The ministry is seeking ways to ________ administrative procedures for the public.",
  "options": [
   "simplify",
   "delay",
   "complicate",
   "restrict"
  ],
  "answer": 0,
  "explanation": "simplify = ทำให้ง่ายขึ้น, ลดขั้นตอน",
  "shortcut": ""
 },
 {
  "id": "ex3_4-35",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Attendance at the orientation session is ________ for all newly recruited staff.",
  "options": [
   "unnecessary",
   "voluntary",
   "compulsory",
   "flexible"
  ],
  "answer": 2,
  "explanation": "compulsory = ที่บังคับ (ทุกคนต้องเข้า)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-36",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The committee decided to ________ the proposal due to insufficient data.",
  "options": [
   "accept",
   "reject",
   "approve",
   "implement"
  ],
  "answer": 1,
  "explanation": "reject = ปฏิเสธ (เพราะข้อมูลไม่เพียงพอ)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-37",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Good communication skills are ________ for building strong relationships at work.",
  "options": [
   "essential",
   "harmful",
   "trivial",
   "obsolete"
  ],
  "answer": 0,
  "explanation": "essential = จำเป็น, สำคัญยิ่ง",
  "shortcut": ""
 },
 {
  "id": "ex3_4-38",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "Why is the building implementing the automated schedule?",
  "options": [
   "To save energy and lower expenses",
   "To repair broken air conditioners",
   "To encourage employees to leave early",
   "To increase overtime pay"
  ],
  "answer": 0,
  "explanation": "ตรงกับประโยคแรก (\"conserve energy and reduce operational costs\")",
  "shortcut": "",
  "passage": "\"To conserve energy and reduce operational costs, the office building will implement an automated lighting and air-conditioning schedule. Starting next week, air conditioners will turn off automatically at 5:30 PM on weekdays. Employees who need to work overtime must submit an online request to the building management office at least two hours in advance.\""
 },
 {
  "id": "ex3_4-39",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "When will the air conditioners turn off automatically?",
  "options": [
   "At 5:00 PM every day",
   "At 7:30 PM on weekends",
   "At 5:30 PM from Monday to Friday",
   "Two hours before closing"
  ],
  "answer": 2,
  "explanation": "ตรงกับคำว่า \"at 5:30 PM on weekdays\"",
  "shortcut": "",
  "passage": "\"To conserve energy and reduce operational costs, the office building will implement an automated lighting and air-conditioning schedule. Starting next week, air conditioners will turn off automatically at 5:30 PM on weekdays. Employees who need to work overtime must submit an online request to the building management office at least two hours in advance.\""
 },
 {
  "id": "ex3_4-40",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "What must employees do if they need to work overtime?",
  "options": [
   "Pay an extra electricity fee",
   "Notify the management office online at least 2 hours beforehand",
   "Turn on the air conditioner manually",
   "Ask permission from the security guard"
  ],
  "answer": 1,
  "explanation": "ตรงกับประโยคสุดท้ายของบทความ",
  "shortcut": "",
  "passage": "\"To conserve energy and reduce operational costs, the office building will implement an automated lighting and air-conditioning schedule. Starting next week, air conditioners will turn off automatically at 5:30 PM on weekdays. Employees who need to work overtime must submit an online request to the building management office at least two hours in advance.\""
 },
 {
  "id": "ex3_4-41",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ผู้รักษาการตาม พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน พ.ศ. 2534 คือใคร",
  "options": [
   "เลขาธิการ ก.พ.",
   "นายกรัฐมนตรี",
   "รัฐมนตรีว่าการกระทรวงมหาดไทย",
   "ปลัดสำนักนายกรัฐมนตรี"
  ],
  "answer": 1,
  "explanation": "มาตรา 5 นายกรัฐมนตรีรักษาการตาม พ.ร.บ. นี้",
  "shortcut": ""
 },
 {
  "id": "ex3_4-42",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การจัดระเบียบบริหารราชการส่วนท้องถิ่นประกอบด้วยข้อใด",
  "options": [
   "จังหวัด อำเภอ ตำบล หมู่บ้าน",
   "องค์การบริหารส่วนจังหวัด เทศบาล สุขาภิบาล และราชการบริหารส่วนท้องถิ่นอื่นตามที่มีกฎหมายกำหนด (ปัจจุบันคือ อบต., กทม., เมืองพัทยา)",
   "กระทรวง ทบวง กรม จังหวัด",
   "มณฑล ภาค จังหวัด อำเภอ"
  ],
  "answer": 1,
  "explanation": "มาตรา 70 (ปัจจุบันเปลี่ยนสุขาภิบาลเป็นเทศบาลตำบล และมี อบต., กทม., เมืองพัทยา)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-43",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ตำแหน่งใดในกระทรวงที่มีฐานะเป็นข้าราชการการเมือง",
  "options": [
   "ปลัดกระทรวง",
   "อธิบดี",
   "รัฐมนตรีช่วยว่าการกระทรวง",
   "รองปลัดกระทรวง"
  ],
  "answer": 2,
  "explanation": "รัฐมนตรีเป็นข้าราชการการเมือง (ปลัดกระทรวง/อธิบดี/รองปลัด เป็นข้าราชการประจำ)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-44",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "คณะกรรมการจังหวัด ประกอบด้วยใครเป็นประธาน",
  "options": [
   "นายกองค์การบริหารส่วนจังหวัด",
   "ผู้ว่าราชการจังหวัด",
   "ผู้พิพากษาหัวหน้าศาลจังหวัด",
   "ผู้บังคับการตำรวจภูธรจังหวัด"
  ],
  "answer": 1,
  "explanation": "มาตรา 53 ผู้ว่าราชการจังหวัดเป็นประธานคณะกรรมการจังหวัด",
  "shortcut": ""
 },
 {
  "id": "ex3_4-45",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในการปฏิบัติราชการเพื่อประโยชน์สุขของประชาชน ส่วนราชการต้องยึดถือสิ่งใดเป็นศูนย์กลาง",
  "options": [
   "ข้าราชการ",
   "ประชาชน",
   "กฎระเบียบ",
   "งบประมาณ"
  ],
  "answer": 1,
  "explanation": "มาตรา 7 ยึดถือประชาชนเป็นศูนย์กลาง (Citizen-Centric)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-46",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ส่วนราชการต้องจัดให้มีการทบทวนกฎหมาย กฎ ระเบียบ ข้อบังคับ และประกาศที่อยู่ในความรับผิดชอบ เพื่อยกเลิกหรือปรับปรุงให้ทันสมัยและเหมาะสมกับสถานการณ์ โดยต้องคำนึงถึงสิ่งใด",
  "options": [
   "การเพิ่มค่าธรรมเนียมแก่รัฐ",
   "การเพิ่มอำนาจให้แก่เจ้าหน้าที่",
   "ความสะดวกรวดเร็วและลดภาระแก่ประชาชน",
   "ความเห็นของหัวหน้าส่วนราชการเพียงผู้เดียว"
  ],
  "answer": 2,
  "explanation": "มาตรา 35",
  "shortcut": ""
 },
 {
  "id": "ex3_4-47",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "หากส่วนราชการใดไม่สามารถดำเนินการตามคำขอของประชาชนได้ภายในกำหนดเวลาที่ประกาศไว้ ต้องแจ้งให้ผู้ยื่นคำขอทราบภายในกี่วันนับแต่วันที่ครบกำหนดเวลา",
  "options": [
   "15 วัน",
   "30 วัน",
   "7 วัน",
   "45 วัน"
  ],
  "answer": 2,
  "explanation": "มาตรา 37 หากดำเนินการไม่ทันกำหนดต้องแจ้งเหตุขัดข้องให้ทราบภายใน 7 วัน",
  "shortcut": ""
 },
 {
  "id": "ex3_4-48",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "กฎหมายว่าด้วยวิธีปฏิบัติราชการทางปกครอง \"ไม่ใช้บังคับ\" กับการดำเนินงานขององค์กรใด",
  "options": [
   "รัฐสภาและคณะรัฐมนตรี",
   "องค์กรที่ใช้อำนาจตามรัฐธรรมนูญโดยเฉพาะ",
   "การพิจารณาพิพากษาคดีของศาลและการดำเนินงานของเจ้าหน้าที่ในกระบวนการพิจารณาคดี",
   "ถูกทุกข้อ"
  ],
  "answer": 3,
  "explanation": "มาตรา 4 ข้อยกเว้นการบังคับใช้ พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "shortcut": ""
 },
 {
  "id": "ex3_4-49",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "คู่กรณีมีสิทธิขอตรวจดูเอกสารที่จำเป็นต้องรู้เพื่อการโต้แย้งหรือชี้แจง หรือป้องกันสิทธิของตนได้หรือไม่",
  "options": [
   "ได้เฉพาะเมื่อศาลมีคำสั่งเท่านั้น",
   "ไม่ได้ในทุกกรณี",
   "ได้ เว้นแต่เป็นเอกสารที่ต้องรักษาไว้เป็นความลับ",
   "ได้เฉพาะคู่กรณีที่เป็นข้าราชการเท่านั้น"
  ],
  "answer": 2,
  "explanation": "มาตรา 31",
  "shortcut": ""
 },
 {
  "id": "ex3_4-50",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "การแจ้งคำสั่งทางปกครองโดยวิธีส่งทางไปรษณีย์ตอบรับ ให้ถือว่าได้รับแจ้งเมื่อครบกำหนดกี่วันนับแต่วันส่งสำหรับภายในประเทศ",
  "options": [
   "7 วัน",
   "5 วัน",
   "3 วัน",
   "15 วัน"
  ],
  "answer": 0,
  "explanation": "มาตรา 71 ส่งไปรษณีย์ตอบรับภายในประเทศถือว่าได้รับเมื่อครบ 7 วันนับแต่วันส่ง (ต่างประเทศ 15 วัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-51",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "เมื่อผู้เสียหายฟ้องหน่วยงานของรัฐต่อศาล หากหน่วยงานของรัฐเห็นว่าเรื่องนั้นเกิดจากการกระทำของเจ้าหน้าที่ผู้ใด หน่วยงานของรัฐมีสิทธิขอให้ศาลเรียกเจ้าหน้าที่ผู้นั้นเข้ามาเป็นคู่ความในคดีได้หรือไม่",
  "options": [
   "ได้",
   "ได้เฉพาะคดีอาญาเท่านั้น",
   "ไม่ได้",
   "ต้องได้รับความยินยอมจากผู้เสียหายก่อน"
  ],
  "answer": 0,
  "explanation": "มาตรา 7 หน่วยงานของรัฐมีสิทธิขอให้ศาลเรียกเจ้าหน้าที่เข้ามาเป็นคู่ความในคดีได้",
  "shortcut": ""
 },
 {
  "id": "ex3_4-52",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ในกรณีที่เจ้าหน้าที่ต้องชดใช้ค่าสินไหมทดแทนให้แก่หน่วยงานของรัฐ หน่วยงานของรัฐต้องคำนึงถึงสิ่งใดในการกำหนดจำนวนเงินที่เจ้าหน้าที่ต้องรับผิด",
  "options": [
   "หักจากเงินเดือนทั้งหมดจนกว่าจะครบ",
   "ระดับความร้ายแรงแห่งการกระทำและความเป็นธรรมในแต่ละกรณี (ไม่จำเป็นต้องให้ชดใช้เต็มจำนวนความเสียหาย)",
   "ต้องให้ชดใช้เต็มจำนวนความเสียหาย 100% ทุกกรณี",
   "ยึดทรัพย์สินส่วนตัวทันที"
  ],
  "answer": 1,
  "explanation": "มาตรา 8 วรรคสอง",
  "shortcut": ""
 },
 {
  "id": "ex3_4-53",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "หากเจ้าหน้าที่กระทำละเมิดในการปฏิบัติหน้าที่เพราะเหตุสุดวิสัย หรือทำตามคำสั่งที่ชอบด้วยกฎหมายของผู้บังคับบัญชา เจ้าหน้าที่ต้องรับผิดชดใช้ค่าสินไหมทดแทนหรือไม่",
  "options": [
   "ไม่ต้องรับผิด",
   "ต้องรับผิดเต็มจำนวน",
   "ต้องรับผิดกึ่งหนึ่ง",
   "ต้องรับผิดเฉพาะค่าฤชาธรรมเนียม"
  ],
  "answer": 0,
  "explanation": "ขาดองค์ประกอบความจงใจหรือประมาทเลินเล่ออย่างร้ายแรง",
  "shortcut": ""
 },
 {
  "id": "ex3_4-54",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "คำว่า \"เจ้าหน้าที่ของรัฐ\" ตาม พ.ร.บ. มาตรฐานทางจริยธรรม พ.ศ. 2562 หมายความรวมถึงบุคคลใดบ้าง",
  "options": [
   "ข้าราชการ พนักงานราชการ ลูกจ้าง หรือผู้ปฏิบัติงานอื่นในหน่วยงานของรัฐ",
   "เฉพาะข้าราชการพลเรือนสามัญเท่านั้น",
   "เฉพาะผู้บริหารระดับสูงเท่านั้น",
   "พนักงานรัฐวิสาหกิจเท่านั้น"
  ],
  "answer": 0,
  "explanation": "มาตรา 3",
  "shortcut": ""
 },
 {
  "id": "ex3_4-55",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "หน่วยงานใดมีหน้าที่จัดทำประมวลจริยธรรมสำหรับข้าราชการส่วนท้องถิ่น",
  "options": [
   "คณะกรรมการข้าราชการพลเรือน (ก.พ.)",
   "คณะกรรมการมาตรฐานการบริหารงานบุคคลส่วนท้องถิ่น (ก.ถ.)",
   "กรมส่งเสริมการปกครองท้องถิ่นเพียงฝ่ายเดียว",
   "กระทรวงมหาดไทยเพียงฝ่ายเดียว"
  ],
  "answer": 1,
  "explanation": "มาตรา 6 (3)",
  "shortcut": ""
 },
 {
  "id": "ex3_4-56",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "การกระทำใดถือว่าขัดต่อมาตรฐานทางจริยธรรมเรื่อง \"การรักษาภาพลักษณ์ของทางราชการ\"",
  "options": [
   "การแต่งกายสุภาพเรียบร้อยตามระเบียบ",
   "การแสดงกิริยาวาจาไม่สุภาพ ดูหมิ่นประชาชนที่มาติดต่อราชการ",
   "การให้บริการประชาชนด้วยความยิ้มแย้มแจ่มใส",
   "การตรงต่อเวลาในการปฏิบัติงาน"
  ],
  "answer": 1,
  "explanation": "ขัดต่อมาตรฐานทางจริยธรรมข้อที่ 7",
  "shortcut": ""
 },
 {
  "id": "ex3_4-57",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานมีหน้าที่ซื้อ ทำ จัดการหรือรักษาทรัพย์ใด ใช้อำนาจในตำแหน่งโดยทุจริต อันเป็นการเสียหายแก่รัฐ ต้องระวางโทษสูงสุดอย่างไร (มาตรา 151)",
  "options": [
   "จำคุกตั้งแต่ 5 ปีถึง 20 ปี หรือจำคุกตลอดชีวิต และปรับตั้งแต่ 100,000 บาทถึง 400,000 บาท",
   "จำคุกไม่เกิน 3 ปี",
   "ปรับไม่เกิน 10,000 บาท",
   "จำคุกไม่เกิน 1 ปี"
  ],
  "answer": 0,
  "explanation": "โทษจำคุก 5–20 ปี หรือตลอดชีวิต และปรับ 100,000–400,000 บาท",
  "shortcut": ""
 },
 {
  "id": "ex3_4-58",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดเป็นเจ้าพนักงาน มีหน้าที่ในการยุติธรรม กระทำการหรือไม่กระทำการอย่างใดๆ ในตำแหน่งอันเป็นการมิชอบ เพื่อจะช่วยบุคคลหนึ่งบุคคลใดมิให้ต้องโทษหรือให้รับโทษน้อยลง มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 200",
   "มาตรา 149",
   "มาตรา 157",
   "มาตรา 147"
  ],
  "answer": 0,
  "explanation": "ความผิดต่อตำแหน่งหน้าที่ในการยุติธรรม",
  "shortcut": ""
 },
 {
  "id": "ex3_4-59",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานละทิ้งงาน หรือกระทำการอย่างใดๆ เพื่อให้งานหยุดชะงักหรือเสียหาย โดยร่วมกระทำการด้วยกันตั้งแต่ 5 คนขึ้นไป มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 166",
   "มาตรา 157",
   "มาตรา 165",
   "มาตรา 148"
  ],
  "answer": 0,
  "explanation": "เจ้าพนักงานละทิ้งงานหรือนัดหยุดงานร่วมกันตั้งแต่ 5 คนขึ้นไป",
  "shortcut": ""
 },
 {
  "id": "ex3_4-60",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ข้อใดคือองค์ประกอบสำคัญของความผิดฐาน \"เจ้าพนักงานปฏิบัติหน้าที่โดยมิชอบ\" ตามมาตรา 157",
  "options": [
   "เป็นประชาชนทั่วไป + ทำผิดกฎหมายจราจร",
   "เป็นเจ้าพนักงาน + ทำงานล่าช้าเพราะระบบคอมพิวเตอร์ล่มโดยไม่ได้เจตนา",
   "เป็นเจ้าพนักงาน + ปฏิบัติหรือละเว้นการปฏิบัติหน้าที่โดยมิชอบ + เพื่อให้เกิดความเสียหายแก่ผู้หนึ่งผู้ใด หรือปฏิบัติ/ละเว้นการปฏิบัติหน้าที่โดยทุจริต",
   "เป็นเจ้าพนักงาน + ลาป่วยตามระเบียบทางราชการ"
  ],
  "answer": 2,
  "explanation": "องค์ประกอบครบถ้วนตามมาตรา 157",
  "shortcut": ""
 },
 {
  "id": "ex3_5-1",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "6, 13, 27, 55, 111, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "223",
   "222",
   "221",
   "225"
  ],
  "answer": 0,
  "explanation": "คูณ 2 แล้วบวก 1 ($6\\times2+1=13, 13\\times2+1=27, 27\\times2+1=55, 55\\times2+1=111 \\rightarrow 111\\times2+1 = 223$)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-2",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "4, 9, 25, 49, 121, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "169",
   "196",
   "144",
   "225"
  ],
  "answer": 0,
  "explanation": "จำนวนเฉพาะยกกำลังสอง ($2^2, 3^2, 5^2, 7^2, 11^2 \\rightarrow 13^2 = 169$)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-3",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "500, 495, 485, 470, 450, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "420",
   "430",
   "425",
   "435"
  ],
  "answer": 2,
  "explanation": "ลบออกทีละ 5 เพิ่มขึ้นเรื่อยๆ ($-5, -10, -15, -20 \\rightarrow 450 - 25 = 425$)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-4",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 4, 12, 48, 240, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "960",
   "1,440",
   "1,200",
   "1,680"
  ],
  "answer": 1,
  "explanation": "คูณเลขเรียงลำดับ ($\\times2, \\times3, \\times4, \\times5 \\rightarrow 240 \\times 6 = 1,440$)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-5",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{3}{4}, \\frac{7}{11}, \\frac{18}{29}, \\frac{47}{76}, ...$ ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{123}{180}$",
   "$\\frac{123}{199}$",
   "$\\frac{94}{152}$",
   "$\\frac{113}{199}$"
  ],
  "answer": 1,
  "explanation": "เศษตัวถัดไป = เศษ + ส่วน ($47+76=123$), ส่วนตัวถัดไป = ส่วน + เศษตัวใหม่ ($76+123=199$)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-6",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $M < P$\nข้อสรุปที่ 2: $O > Q$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 0,
  "explanation": "เชื่อมได้ $M \\le N < O = P$ และ $Q < N < O$ ดังนั้น $M < P$ (จริง) และ $O > Q$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $M \\le N < O = P$ และ $Q < N$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_5-7",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $M = Q$\nข้อสรุปที่ 2: $P < Q$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $M \\le N$ และ $Q < N$ เครื่องหมายสวนทางกัน (ไม่แน่ชัด) | ข้อ 2: $P = O > N > Q$ ดังนั้น $P > Q$ เสมอ ($P < Q$ เป็นเท็จ)",
  "shortcut": "",
  "passage": "กำหนดให้ $M \\le N < O = P$ และ $Q < N$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_5-8",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $N = P$\nข้อสรุปที่ 2: $Q < P$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $N < P$ ดังนั้น $N = P$ (เท็จ) | ข้อ 2: $Q < P$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $M \\le N < O = P$ และ $Q < N$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_5-9",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "สินค้าชิ้นหนึ่งลดราคา 30% เหลือราคา 1,400 บาท อยากทราบว่าราคาเดิมก่อนลดราคาคือกี่บาท",
  "options": [
   "1,820 บาท",
   "1,800 บาท",
   "2,000 บาท",
   "2,100 บาท"
  ],
  "answer": 2,
  "explanation": "ลด 30% แปลว่าขายจริง 70% ของราคาเดิม $\\rightarrow$ ราคาเดิม $= (1,400 \\times 100) \\div 70 = 2,000$ บาท",
  "shortcut": ""
 },
 {
  "id": "ex3_5-10",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "มีเป็ดและวัวอยู่ในคอกรวมกัน 50 ตัว นับขารวมกันได้ 136 ขา อยากทราบว่ามีเป็ดกี่ตัว",
  "options": [
   "32 ตัว",
   "28 ตัว",
   "18 ตัว",
   "22 ตัว"
  ],
  "answer": 3,
  "explanation": "หาสัตว์ 4 ขา (วัว) $= [136 - (2 \\times 50)] \\div 2 = 36 \\div 2 = 18$ ตัว ดังนั้นมีเป็ด $= 50 - 18 = 32$ ตัว",
  "shortcut": ""
 },
 {
  "id": "ex3_5-11",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ค่าเฉลี่ยเลขคณิตของข้อมูล 5 จำนวน คือ 24 ถ้าเพิ่มข้อมูลอีก 1 จำนวน ทำให้ค่าเฉลี่ยใหม่กลายเป็น 25 ข้อมูลที่เพิ่มเข้ามาใหม่มีค่าเท่าใด",
  "options": [
   "30",
   "32",
   "26",
   "28"
  ],
  "answer": 0,
  "explanation": "ผลรวมเดิม 5 ตัว $= 5 \\times 24 = 120$ | ผลรวมใหม่ 6 ตัว $= 6 \\times 25 = 150$ $\\rightarrow$ ตัวที่เพิ่มมา $= 150 - 120 = 30$",
  "shortcut": ""
 },
 {
  "id": "ex3_5-12",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ถนนสายหนึ่งยาว 400 เมตร ต้องการปักเสาไฟฟ้าตลอดแนวถนนทั้งสองข้าง โดยให้เสาแต่ละต้นห่างกัน 20 เมตร จะต้องใช้เสาไฟฟ้าทั้งหมดกี่ต้น (ปักที่จุดเริ่มต้นและจุดสิ้นสุดด้วย)",
  "options": [
   "20 ต้น",
   "40 ต้น",
   "42 ต้น",
   "21 ต้น"
  ],
  "answer": 2,
  "explanation": "ข้างหนึ่งใช้เสา $= (400 \\div 20) + 1 = 21$ ต้น $\\rightarrow$ สองข้างถนน $= 21 \\times 2 = 42$ ต้น",
  "shortcut": ""
 },
 {
  "id": "ex3_5-13",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "กบ : ครึ่งบกครึ่งน้ำ :: โลมา : ?",
  "options": [
   "สัตว์เลี้ยงลูกด้วยนม",
   "สัตว์ปีก",
   "สัตว์ครึ่งบกครึ่งน้ำ",
   "สัตว์เลื้อยคลาน"
  ],
  "answer": 0,
  "explanation": "ชนิดสัตว์ : ประเภททางชีววิทยา (โลมาเป็นสัตว์เลี้ยงลูกด้วยนม)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-14",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "ตัด : กรรไกร :: ? : ?",
  "options": [
   "เจาะ : สว่าน",
   "กระดาษ : กาว",
   "เขียน : สมุด",
   "ไม้ : ตะปู"
  ],
  "answer": 0,
  "explanation": "กริยาการกระทำ : เครื่องมือที่ใช้กระทำ (เรียงลำดับเดียวกัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-15",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "เหตุ: 1. ผู้ที่สอบผ่านภาค ก. ทุกคนมีสิทธิ์สมัครสอบภาค ข. 2. นางสาวแก้วมีสิทธิ์สมัครสอบภาค ข. ข้อสรุปใดถูกต้องตามหลักตรรกศาสตร์",
  "options": [
   "นางสาวแก้วสอบผ่านภาค ก. แน่นอน",
   "นางสาวแก้วอาจจะสอบผ่านหรือยังไม่สอบผ่านภาค ก. ก็ได้ (สรุปไม่ได้)",
   "นางสาวแก้วสอบตกภาค ก.",
   "ผู้ที่สมัครสอบภาค ข. ทุกคนต้องสอบผ่านภาค ก. ในปีนี้"
  ],
  "answer": 1,
  "explanation": "เหตุบอกเพียงว่าคนผ่านภาค ก. มีสิทธิ์สมัครภาค ข. แต่ไม่ได้บอกว่าคนมีสิทธิ์สมัครภาค ข. ทุกคนต้องผ่านภาค ก. (อาจมีวุฒิยกเว้นหรือกรณีอื่น) จึงสรุปไม่ได้",
  "shortcut": ""
 },
 {
  "id": "ex3_5-16",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "จงเรียงลำดับข้อความต่อไปนี้ให้ถูกต้อง\n(1) จึงช่วยป้องกันปัญหาการทุจริตคอร์รัปชันได้อย่างยั่งยืน\n(2) การสร้างความโปร่งใสในการบริหารงานภาครัฐ\n(3) เปิดโอกาสให้ประชาชนเข้ามามีส่วนร่วมในการตรวจสอบ\n(4) ด้วยการเปิดเผยข้อมูลข่าวสารอย่างตรงไปตรงมา",
  "options": [
   "(1) - (2) - (4) - (3)",
   "(2) - (4) - (3) - (1)",
   "(2) - (3) - (4) - (1)",
   "(4) - (2) - (1) - (3)"
  ],
  "answer": 1,
  "explanation": "ประธาน (2) + ขยายวิธีการ (4) + กริยา (3) + สรุปผลสุดท้ายด้วย \"จึง\" (1)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-17",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดเขียนสะกดคำได้ถูกต้องทุกคำ",
  "options": [
   "บุคลากร, กะทันหัน, สังสรรค์",
   "บุคลากร, กะทันหัน, สังสรร",
   "บุคลากร, กระทันหัน, สังสรรค์",
   "บุคคลากร, กะทันหัน, สังสรรค์"
  ],
  "answer": 0,
  "explanation": "บุคลากร (ค.ควายตัวเดียว), กะทันหัน (ไม่มี ร.เรือ), สังสรรค์ (มี ค์ การันต์)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-18",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "คำในข้อใดมีความหมายตรงข้ามกับคำว่า \"ฟุ่มเฟือย\"",
  "options": [
   "มัธยัสถ์",
   "เฟื่องฟู",
   "ฟุ้งเฟ้อ",
   "สุรุ่ยสุร่าย"
  ],
  "answer": 0,
  "explanation": "แปลว่า ประหยัด รู้จักใช้จ่าย ตรงข้ามกับฟุ่มเฟือย",
  "shortcut": ""
 },
 {
  "id": "ex3_5-19",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้คำราชาศัพท์ได้ถูกต้อง",
  "options": [
   "มอบพระราชทานปริญญาบัตร",
   "ทรงพระราชทานปริญญาบัตร",
   "พระราชทานปริญญาบัตร",
   "ประทานปริญญาบัตร (โดยพระมหากษัตริย์)"
  ],
  "answer": 2,
  "explanation": "คำว่า \"พระราชทาน\" เป็นคำราชาศัพท์ที่สมบูรณ์ในตัวเอง ห้ามเติม \"ทรง\" ข้างหน้าเด็ดขาด",
  "shortcut": ""
 },
 {
  "id": "ex3_5-20",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "สำนวนใดหมายถึง \"พูดหรือทำสิ่งใดที่ไม่มีประโยชน์ ไม่ได้ผล\"",
  "options": [
   "น้ำนิ่งไหลลึก",
   "น้ำลดตอผุด",
   "ตักน้ำรดหัวตอ",
   "น้ำขึ้นให้รีบตัก"
  ],
  "answer": 2,
  "explanation": "หมายถึง แนะนำพร่ำสอนเท่าไรก็ไม่ได้ผล",
  "shortcut": ""
 },
 {
  "id": "ex3_5-21",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Can I get you anything else before I bring the bill?\"\nB: \"________________. That will be all, thank you.\"",
  "options": [
   "Keep the change",
   "Here is my credit card",
   "Yes, two coffees please",
   "No, nothing else"
  ],
  "answer": 3,
  "explanation": "ตอบปฏิเสธอย่างสุภาพ (\"ไม่รับอะไรเพิ่มแล้วครับ คิดเงินได้เลย\")",
  "shortcut": ""
 },
 {
  "id": "ex3_5-22",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I’m afraid I have to cancel our appointment tomorrow.\"\nB: \"________________. We can reschedule it for next week.\"",
  "options": [
   "You’re welcome",
   "Don’t do that again",
   "That’s a pity, never mind",
   "Congratulations"
  ],
  "answer": 2,
  "explanation": "ตอบรับการยกเลิกนัดอย่างเข้าใจและนัดใหม่สัปดาห์หน้า",
  "shortcut": ""
 },
 {
  "id": "ex3_5-23",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"How do you usually get to the ministry?\"\nB: \"________________.\"",
  "options": [
   "Five days a week",
   "At 8:00 AM sharp",
   "It takes about half an hour",
   "I take the BTS Skytrain"
  ],
  "answer": 3,
  "explanation": "ถามวิธีการเดินทาง (\"How do you usually get to...\")",
  "shortcut": ""
 },
 {
  "id": "ex3_5-24",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Would you like me to open the door for you?\"\nB: \"________________.\"",
  "options": [
   "Never mind, I’ll close it",
   "Yes, that’s very kind of you",
   "You’re very welcome",
   "No, I don’t like doors"
  ],
  "answer": 1,
  "explanation": "ตอบรับความช่วยเหลืออย่างสุภาพ",
  "shortcut": ""
 },
 {
  "id": "ex3_5-25",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I’m nervous about my presentation this afternoon.\"\nB: \"________________. You’ve prepared very well for it.\"",
  "options": [
   "Take it easy",
   "Mind your own business",
   "Serve you right",
   "Watch out"
  ],
  "answer": 0,
  "explanation": "ปลอบใจให้ผ่อนคลาย (\"ใจเย็นๆ / ไม่ต้องเครียดนะ\")",
  "shortcut": ""
 },
 {
  "id": "ex3_5-26",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Mathematics ________ one of the core subjects in the civil service examination.",
  "options": [
   "were",
   "is",
   "have been",
   "are"
  ],
  "answer": 1,
  "explanation": "ชื่อวิชา (Mathematics, Physics, Economics) เป็นเอกพจน์เสมอ ใช้กริยา is",
  "shortcut": ""
 },
 {
  "id": "ex3_5-27",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The new regulations ________ into effect starting next month.",
  "options": [
   "have come",
   "come",
   "came",
   "will come"
  ],
  "answer": 3,
  "explanation": "มีคำบอกเวลาอนาคต \"next month\" ใช้ Future Simple (will + V.1)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-28",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She decided to accept the job offer ________ the low starting salary.",
  "options": [
   "although",
   "however",
   "because",
   "despite"
  ],
  "answer": 3,
  "explanation": "ความหมายขัดแย้งและตามด้วยกลุ่มคำนาม (\"the low starting salary\") ใช้ despite",
  "shortcut": ""
 },
 {
  "id": "ex3_5-29",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The report ________ by the research team contains valuable statistical data.",
  "options": [
   "prepare",
   "was prepared",
   "prepared",
   "preparing"
  ],
  "answer": 2,
  "explanation": "ลดรูป Passive Relative Clause: รายงานที่ \"ถูกจัดทำ\" (which was prepared -> prepared)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-30",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "If the government ________ more in renewable energy, pollution levels would decrease.",
  "options": [
   "invests",
   "had invested",
   "will invest",
   "invested"
  ],
  "answer": 3,
  "explanation": "If-Clause Type 2: If + S. + V.2, S. + would + V.1",
  "shortcut": ""
 },
 {
  "id": "ex3_5-31",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Neither the director nor his secretaries ________ available for the meeting today.",
  "options": [
   "has been",
   "is",
   "was",
   "are"
  ],
  "answer": 3,
  "explanation": "Neither A nor B ผันกริยาตามประธานตัวหลัง (secretaries = พหูพจน์)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-32",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "He works ________ than anyone else in the department.",
  "options": [
   "hardest",
   "more hardly",
   "hard",
   "harder"
  ],
  "answer": 3,
  "explanation": "ขยายกริยา works และมีคำว่า than ใช้ขั้นกว่าของ hard คือ harder (ไม่เติม -ly เพราะ hardly แปลว่า แทบจะไม่)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-33",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "It is essential that every applicant ________ the application form completely.",
  "options": [
   "filled",
   "filling",
   "fills",
   "fill"
  ],
  "answer": 3,
  "explanation": "โครงสร้าง Subjunctive: It is essential that + S. + V.inf (ไม่ผัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-34",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The ministry aims to ________ the quality of public healthcare services nationwide.",
  "options": [
   "abolish",
   "neglect",
   "deteriorate",
   "improve"
  ],
  "answer": 3,
  "explanation": "improve = ปรับปรุง, พัฒนาให้ดีขึ้น",
  "shortcut": ""
 },
 {
  "id": "ex3_5-35",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Due to the heavy storm, all domestic flights were ________ until further notice.",
  "options": [
   "expanded",
   "promoted",
   "suspended",
   "accelerated"
  ],
  "answer": 2,
  "explanation": "suspended = ระงับชั่วคราว, เลื่อนออกไป",
  "shortcut": ""
 },
 {
  "id": "ex3_5-36",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Civil servants must maintain strict ________ regarding confidential government documents.",
  "options": [
   "publicity",
   "generosity",
   "curiosity",
   "confidentiality"
  ],
  "answer": 3,
  "explanation": "confidentiality = การรักษาความลับ",
  "shortcut": ""
 },
 {
  "id": "ex3_5-37",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The committee ________ approved the budget after a three-hour discussion.",
  "options": [
   "rarely",
   "unanimously",
   "scarcely",
   "reluctantly"
  ],
  "answer": 1,
  "explanation": "unanimously = อย่างเป็นเอกฉันท์",
  "shortcut": ""
 },
 {
  "id": "ex3_5-38",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "What is the main purpose of the OCSC’s new e-Learning platform?",
  "options": [
   "To sell online courses to the general public",
   "To replace all university degree programs",
   "To test applicants before the entrance exam",
   "To promote continuous skill development for civil servants"
  ],
  "answer": 3,
  "explanation": "ตรงกับคำว่า \"encourage lifelong learning among government officials\"",
  "shortcut": "",
  "passage": "\"To encourage lifelong learning among government officials, the Office of the Civil Service Commission (OCSC) has launched an e-Learning platform offering over 200 free online courses. Topics range from digital literacy and data analytics to leadership and public ethics. Officials who complete at least three courses per year will receive an official certificate that counts toward their annual performance evaluation.\""
 },
 {
  "id": "ex3_5-39",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "How many courses must an official finish annually to earn a certificate?",
  "options": [
   "At least two courses",
   "Only one course",
   "Over 200 courses",
   "At least three courses"
  ],
  "answer": 3,
  "explanation": "ระบุในประโยคสุดท้าย (\"complete at least three courses per year\")",
  "shortcut": "",
  "passage": "\"To encourage lifelong learning among government officials, the Office of the Civil Service Commission (OCSC) has launched an e-Learning platform offering over 200 free online courses. Topics range from digital literacy and data analytics to leadership and public ethics. Officials who complete at least three courses per year will receive an official certificate that counts toward their annual performance evaluation.\""
 },
 {
  "id": "ex3_5-40",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "How does the certificate benefit government officials?",
  "options": [
   "It guarantees an immediate salary increase",
   "It exempts them from working overtime",
   "It allows them to transfer to another ministry",
   "It is used as part of their yearly work assessment"
  ],
  "answer": 3,
  "explanation": "ตรงกับคำว่า \"counts toward their annual performance evaluation\"",
  "shortcut": "",
  "passage": "\"To encourage lifelong learning among government officials, the Office of the Civil Service Commission (OCSC) has launched an e-Learning platform offering over 200 free online courses. Topics range from digital literacy and data analytics to leadership and public ethics. Officials who complete at least three courses per year will receive an official certificate that counts toward their annual performance evaluation.\""
 },
 {
  "id": "ex3_5-41",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การจัดระเบียบบริหารราชการแผ่นดินแบ่งออกเป็นกี่ส่วน",
  "options": [
   "2 ส่วน (ส่วนกลาง และ ส่วนท้องถิ่น)",
   "5 ส่วน",
   "4 ส่วน (ส่วนกลาง ส่วนภูมิภาค ส่วนจังหวัด และ ส่วนท้องถิ่น)",
   "3 ส่วน (ส่วนกลาง ส่วนภูมิภาค และ ส่วนท้องถิ่น)"
  ],
  "answer": 3,
  "explanation": "มาตรา 4",
  "shortcut": ""
 },
 {
  "id": "ex3_5-42",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การเปลี่ยนชื่อส่วนราชการระดับ \"กรม\" ต้องตราเป็นกฎหมายประเภทใด",
  "options": [
   "ประกาศกระทรวง",
   "พระราชบัญญัติ",
   "กฎกระทรวง",
   "พระราชกฤษฎีกา"
  ],
  "answer": 3,
  "explanation": "ตั้ง/รวม/โอน = พ.ร.บ. | ยุบ/เปลี่ยนชื่อ = พ.ร.ฎ. | แบ่งภายในกรม = กฎกระทรวง",
  "shortcut": ""
 },
 {
  "id": "ex3_5-43",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ตำแหน่งใดเป็นผู้บังคับบัญชาข้าราชการในกรม และรับผิดชอบในการปฏิบัติราชการของกรม",
  "options": [
   "ปลัดกระทรวง",
   "รัฐมนตรีว่าการกระทรวง",
   "ผู้อำนวยการกอง",
   "อธิบดี"
  ],
  "answer": 3,
  "explanation": "มาตรา 32 อธิบดีเป็นผู้บังคับบัญชาข้าราชการในกรม",
  "shortcut": ""
 },
 {
  "id": "ex3_5-44",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การตั้ง ยุบ และเปลี่ยนแปลงเขตจังหวัด ให้ตราเป็นกฎหมายประเภทใด",
  "options": [
   "กฎกระทรวง",
   "ประกาศกระทรวงมหาดไทย",
   "พระราชบัญญัติ",
   "พระราชกฤษฎีกา"
  ],
  "answer": 2,
  "explanation": "มาตรา 52 การตั้ง ยุบ และเปลี่ยนแปลงเขตจังหวัด ให้ตราเป็นพระราชบัญญัติ",
  "shortcut": ""
 },
 {
  "id": "ex3_5-45",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "การบริหารราชการเพื่อให้เกิดผลสัมฤทธิ์ต่อภารกิจของรัฐ ส่วนราชการต้องจัดทำสิ่งใดไว้ล่วงหน้าก่อนเริ่มดำเนินการ",
  "options": [
   "ประกาศรับสมัครงาน",
   "คำสั่งลงโทษทางวินัย",
   "แผนปฏิบัติราชการ",
   "รายงานการประชุมประจำปี"
  ],
  "answer": 2,
  "explanation": "มาตรา 9 ส่วนราชการต้องจัดทำแผนปฏิบัติราชการไว้ล่วงหน้า",
  "shortcut": ""
 },
 {
  "id": "ex3_5-46",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในการปฏิบัติหน้าที่ของส่วนราชการ ต้องใช้วิธีการบริหารกิจการบ้านเมืองที่ดี โดยเฉพาะอย่างยิ่งให้คำนึงถึงความรับผิดชอบของผู้ปฏิบัติงาน การมีส่วนร่วมของประชาชน การเปิดเผยข้อมูล และสิ่งใด",
  "options": [
   "การขยายระยะเวลาการทำงานให้นานขึ้น",
   "การรวบอำนาจไว้ที่ส่วนกลางทั้งหมด",
   "การติดตามตรวจสอบและประเมินผลการปฏิบัติงาน",
   "การเพิ่มจำนวนบุคลากรให้มากที่สุด"
  ],
  "answer": 2,
  "explanation": "มาตรา 8",
  "shortcut": ""
 },
 {
  "id": "ex3_5-47",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "เมื่อส่วนราชการได้รับคำขออนุญาตหรืออนุมัติจากประชาชน ต้องจัดทำ \"คู่มือสำหรับประชาชน\" หรือประกาศกำหนดระยะเวลาแล้วเสร็จไว้ให้ชัดเจน หากไม่กำหนดไว้ให้ถือว่าต้องดำเนินการให้แล้วเสร็จภายในกี่วัน",
  "options": [
   "30 วัน",
   "60 วัน",
   "7 วัน",
   "15 วัน"
  ],
  "answer": 3,
  "explanation": "มาตรา 37 หากไม่ได้กำหนดเวลาไว้เป็นการเฉพาะ ต้องดำเนินการให้แล้วเสร็จภายใน 15 วัน",
  "shortcut": ""
 },
 {
  "id": "ex3_5-48",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "ผู้ใดมีสิทธิเป็น \"คู่กรณี\" ในการพิจารณาทางปกครอง",
  "options": [
   "ผู้ยื่นคำขอหรือผู้คัดค้านคำขอ",
   "ผู้อยู่ในบังคับหรือจะอยู่ในบังคับของคำสั่งทางปกครอง",
   "ผู้ซึ่งได้เข้ามาในกระบวนการพิจารณาทางปกครองเนื่องจากสิทธิของผู้นั้นจะถูกกระทบกระเทือนจากผลของคำสั่งทางปกครอง",
   "ถูกทุกข้อ"
  ],
  "answer": 3,
  "explanation": "มาตรา 21 นิยามคำว่า \"คู่กรณี\"",
  "shortcut": ""
 },
 {
  "id": "ex3_5-49",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "คำสั่งทางปกครองอาจทำเป็นรูปแบบใดได้บ้าง",
  "options": [
   "ทำเป็นหนังสือเท่านั้น",
   "ต้องประกาศในราชกิจจานุเบกษาทุกฉบับ",
   "ต้องลงนามโดยนายกรัฐมนตรีเท่านั้น",
   "ทำเป็นหนังสือ หรือด้วยวาจา หรือโดยการสื่อความหมายในรูปแบบอื่นก็ได้"
  ],
  "answer": 3,
  "explanation": "มาตรา 34",
  "shortcut": ""
 },
 {
  "id": "ex3_5-50",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "ในกรณีที่คำสั่งทางปกครองทำด้วยวาจา หากผู้รับคำสั่งร้องขอให้ทำเป็นหนังสือภายในกี่วันนับแต่วันที่มีคำสั่ง เจ้าหน้าที่ต้องยืนยันคำสั่งนั้นเป็นหนังสือ",
  "options": [
   "15 วัน",
   "3 วัน",
   "30 วัน",
   "7 วัน"
  ],
  "answer": 3,
  "explanation": "มาตรา 35 ผู้รับคำสั่งด้วยวาจามีสิทธิร้องขอให้ยืนยันเป็นหนังสือภายใน 7 วันนับแต่วันที่มีคำสั่ง",
  "shortcut": ""
 },
 {
  "id": "ex3_5-51",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "หากเจ้าหน้าที่กระทำละเมิดในการปฏิบัติหน้าที่โดย \"จงใจ\" ผู้เสียหายต้องฟ้องร้องใคร",
  "options": [
   "ฟ้องเจ้าหน้าที่โดยตรง",
   "ฟ้องทั้งเจ้าหน้าที่และหน่วยงานของรัฐร่วมกัน",
   "ฟ้องศาลปกครองสูงสุด",
   "ฟ้องหน่วยงานของรัฐต้นสังกัด (ห้ามฟ้องเจ้าหน้าที่โดยตรง)"
  ],
  "answer": 3,
  "explanation": "มาตรา 5",
  "shortcut": ""
 },
 {
  "id": "ex3_5-52",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "กรณีที่การกระทำละเมิดของเจ้าหน้าที่ \"มิใช่\" การกระทำในการปฏิบัติหน้าที่ (เช่น ขับรถส่วนตัวไปเที่ยววันหยุดแล้วชนคนอื่น) ผู้เสียหายต้องฟ้องใคร",
  "options": [
   "ฟ้องกระทรวงการคลัง",
   "ฟ้องหน่วยงานของรัฐ",
   "ฟ้องนายกรัฐมนตรี",
   "ฟ้องเจ้าหน้าที่ผู้กระทำละเมิดโดยตรง"
  ],
  "answer": 3,
  "explanation": "มาตรา 6 การกระทำนอกหน้าที่ ผู้เสียหายฟ้องเจ้าหน้าที่โดยตรง",
  "shortcut": ""
 },
 {
  "id": "ex3_5-53",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "เมื่อหน่วยงานของรัฐชดใช้ค่าสินไหมทดแทนให้ผู้เสียหายแล้ว หากเจ้าหน้าที่ผู้กระทำละเมิดถึงแก่ความตาย หน่วยงานของรัฐสามารถใช้สิทธิไล่เบี้ยจากกองมรดกของเจ้าหน้าที่ได้ภายในอายุความกี่ปีนับแต่วันที่หน่วยงานของรัฐได้รู้ถึงการตายของเจ้าหน้าที่",
  "options": [
   "10 ปี",
   "1 ปี",
   "5 ปี",
   "2 ปี"
  ],
  "answer": 1,
  "explanation": "มาตรา 10 อายุความไล่เบี้ยจากกองมรดก 1 ปีนับแต่วันที่หน่วยงานของรัฐได้รู้ถึงการตายของเจ้าหน้าที่",
  "shortcut": ""
 },
 {
  "id": "ex3_5-54",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "พ.ร.บ. มาตรฐานทางจริยธรรม พ.ศ. 2562 ใช้บังคับกับใครเป็นสำคัญ",
  "options": [
   "หน่วยงานของรัฐและเจ้าหน้าที่ของรัฐ",
   "ประชาชนทั่วไป",
   "องค์กรการกุศลเอกชน",
   "บริษัทเอกชนมหาชน"
  ],
  "answer": 0,
  "explanation": "มาตรา 3",
  "shortcut": ""
 },
 {
  "id": "ex3_5-55",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ในกรณีที่มีปัญหาเกี่ยวกับการบังคับใช้หรือการตีความตาม พ.ร.บ. มาตรฐานทางจริยธรรม พ.ศ. 2562 องค์กรใดมีอำนาจวินิจฉัยชี้ขาด",
  "options": [
   "ศาลรัฐธรรมนูญ",
   "คณะกรรมการมาตรฐานทางจริยธรรม (ก.ม.จ.)",
   "สำนักงาน ก.พ.",
   "คณะกรรมการกฤษฎีกา"
  ],
  "answer": 1,
  "explanation": "มาตรา 13 (6)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-56",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ข้อใดสอดคล้องกับมาตรฐานทางจริยธรรมข้อที่ 3 \"กล้าตัดสินใจและกระทำในสิ่งที่ถูกต้องชอบธรรม\"",
  "options": [
   "เลือกปฏิบัติเฉพาะกับผู้มีอิทธิพล",
   "หลีกเลี่ยงการตัดสินใจในเรื่องสำคัญเพื่อปัดความรับผิดชอบ",
   "กล้าทักท้วงผู้บังคับบัญชาอย่างสุภาพเมื่อพบว่าคำสั่งนั้นขัดต่อกฎหมาย",
   "ปฏิบัติตามคำสั่งที่ทุจริตเพื่อความก้าวหน้าในตำแหน่ง"
  ],
  "answer": 2,
  "explanation": "มาตรา 5 (3)",
  "shortcut": ""
 },
 {
  "id": "ex3_5-57",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานผู้มีหน้าที่จ่ายทรัพย์ จ่ายทรัพย์นั้นเกินกว่าที่ควรจ่ายเพื่อประโยชน์สำหรับตนเองหรือผู้อื่น มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 157",
   "มาตรา 160",
   "มาตรา 147",
   "มาตรา 153"
  ],
  "answer": 3,
  "explanation": "เจ้าพนักงานผู้มีหน้าที่จ่ายทรัพย์ จ่ายเกินกว่าที่ควรจ่ายโดยทุจริต",
  "shortcut": ""
 },
 {
  "id": "ex3_5-58",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานผู้มีหน้าที่รักษาทรัพย์หรือเอกสารใด ทำให้เสียหาย ทำลาย ซ่อนเร้น เอาไปเสีย หรือทำให้สูญหายหรือไร้ประโยชน์ซึ่งทรัพย์หรือเอกสารนั้น มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 162",
   "มาตรา 164",
   "มาตรา 158",
   "มาตรา 161"
  ],
  "answer": 2,
  "explanation": "เจ้าพนักงานทำลายหรือทำให้สูญหายซึ่งทรัพย์หรือเอกสารที่ตนมีหน้าที่รักษา",
  "shortcut": ""
 },
 {
  "id": "ex3_5-59",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดเป็นเจ้าพนักงาน มีหน้าที่ดูแลรักษาประทับตราหรือรอยตราของราชการ กระทำการอันมิชอบด้วยหน้าที่เพื่อให้ผู้อื่นใช้ตราหรือรอยตรานั้น มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 165",
   "มาตรา 163",
   "มาตรา 159",
   "มาตรา 160"
  ],
  "answer": 2,
  "explanation": "เจ้าพนักงานผู้มีหน้าที่ดูแลรักษาตราประทับของราชการ กระทำการอันมิชอบเพื่อให้ผู้อื่นใช้ตรานั้น",
  "shortcut": ""
 },
 {
  "id": "ex3_5-60",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานผู้มีหน้าที่จัดการหรือดูแลกิจการใด เข้ามีส่วนได้เสียเพื่อประโยชน์สำหรับตนเองหรือผู้อื่นเนื่องด้วยกิจการนั้น (มาตรา 152) มีระวางโทษจำคุกอย่างไร",
  "options": [
   "จำคุกตลอดชีวิตสถานเดียว",
   "ปรับสถานเดียวไม่เกิน 5,000 บาท",
   "จำคุกตั้งแต่ 1 ปีถึง 10 ปี และปรับตั้งแต่ 20,000 บาทถึง 200,000 บาท",
   "จำคุกไม่เกิน 6 เดือน"
  ],
  "answer": 2,
  "explanation": "อัตราโทษตามประมวลกฎหมายอาญา มาตรา 152",
  "shortcut": ""
 },
 {
  "id": "ex3_6-1",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "8, 17, 35, 71, 143, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "285",
   "287",
   "289",
   "286"
  ],
  "answer": 1,
  "explanation": "คูณ 2 แล้วบวก 1 ($8\\times2+1=17, 17\\times2+1=35, 35\\times2+1=71, 71\\times2+1=143 \\rightarrow 143\\times2+1 = 287$)",
  "shortcut": ""
 },
 {
  "id": "ex3_6-2",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "3, 7, 15, 31, 63, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "127",
   "125",
   "129",
   "126"
  ],
  "answer": 0,
  "explanation": "คูณ 2 แล้วบวก 1 ($3\\times2+1=7, 7\\times2+1=15, 15\\times2+1=31, 31\\times2+1=63 \\rightarrow 63\\times2+1 = 127$)",
  "shortcut": ""
 },
 {
  "id": "ex3_6-3",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 5, 14, 30, 55, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "80",
   "91",
   "96",
   "85"
  ],
  "answer": 1,
  "explanation": "ผลต่างเพิ่มด้วยเลขยกกำลังสอง ($+2^2, +3^2, +4^2, +5^2 \\rightarrow 55 + 6^2 = 55 + 36 = 91$)",
  "shortcut": ""
 },
 {
  "id": "ex3_6-4",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "100, 99, 95, 86, 70, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "45",
   "54",
   "61",
   "49"
  ],
  "answer": 0,
  "explanation": "ลบด้วยเลขยกกำลังสอง ($-1^2, -2^2, -3^2, -4^2 \\rightarrow 70 - 5^2 = 70 - 25 = 45$)",
  "shortcut": ""
 },
 {
  "id": "ex3_6-5",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 10, 30, 68, 130, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "250",
   "216",
   "230",
   "222"
  ],
  "answer": 3,
  "explanation": "สูตร $n^3 + n$ ($1^3+1=2, 2^3+2=10, 3^3+3=30, 4^3+4=68, 5^3+5=130 \\rightarrow 6^3+6 = 216 + 6 = 222$)",
  "shortcut": ""
 },
 {
  "id": "ex3_6-6",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $A < D$\nข้อสรุปที่ 2: $E \\ge B$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 0,
  "explanation": "เชื่อมได้ $A < B \\le C = D \\le E$ ดังนั้น $A < D$ (จริง) และ $E \\ge B$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $A < B \\le C = D$ และ $E \\ge C$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_6-7",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $D = E$\nข้อสรุปที่ 2: $A \\ge E$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $D \\le E$ (ไม่แน่ชัด) | ข้อ 2: $A < E$ ดังนั้น $A \\ge E$ (เท็จ)",
  "shortcut": "",
  "passage": "กำหนดให้ $A < B \\le C = D$ และ $E \\ge C$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_6-8",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $B = D$\nข้อสรุปที่ 2: $E > A$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $B \\le D$ (ไม่แน่ชัด) | ข้อ 2: $E > A$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $A < B \\le C = D$ และ $E \\ge C$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_6-9",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ผสมแอลกอฮอล์เข้มข้น 80% จำนวน 20 ลิตร เข้ากับน้ำเปล่า 5 ลิตร จะได้แอลกอฮอล์เข้มข้นกี่เปอร์เซ็นต์",
  "options": [
   "72%",
   "68%",
   "60%",
   "64%"
  ],
  "answer": 3,
  "explanation": "เนื้อแอลกอฮอล์แท้ $= 20 \\times \\frac{80}{100} = 16$ ลิตร | ปริมาตรรวมใหม่ $= 20 + 5 = 25$ ลิตร $\\rightarrow$ ความเข้มข้น $= \\frac{16}{25} \\times 100 = 64\\%$",
  "shortcut": ""
 },
 {
  "id": "ex3_6-10",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "มีคน 8 คน ต้องการเลือกประธาน รองประธาน และเลขานุการ ตำแหน่งละ 1 คน (ห้ามซ้ำคน) จะเลือกได้ทั้งหมดกี่วิธี",
  "options": [
   "336 วิธี",
   "56 วิธี",
   "168 วิธี",
   "512 วิธี"
  ],
  "answer": 0,
  "explanation": "เลือกประธาน 8 วิธี $\\times$ รองประธาน 7 วิธี $\\times$ เลขานุการ 6 วิธี = $8 \\times 7 \\times 6 = 336$ วิธี",
  "shortcut": ""
 },
 {
  "id": "ex3_6-11",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "นาฬิกาเรือนหนึ่งเดินเร็วชั่วโมงละ 3 นาที ถ้าตั้งเวลาให้ตรงในเวลา 08.00 น. เมื่อเวลาจริงผ่านไปถึง 18.00 น. ของวันเดียวกัน นาฬิกาเรือนนี้จะชี้บอกเวลาใด",
  "options": [
   "18.18 น.",
   "18.30 น.",
   "18.24 น.",
   "18.36 น."
  ],
  "answer": 1,
  "explanation": "เวลาผ่านไป 10 ชั่วโมง (08.00 ถึง 18.00 น.) เดินเร็วขึ้น $10 \\times 3 = 30$ นาที ชี้เวลา 18.30 น.",
  "shortcut": ""
 },
 {
  "id": "ex3_6-12",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ผลบวกของเลขคู่บวกเรียงกันตั้งแต่ 2 ถึง 40 มีค่าเท่ากับข้อใด",
  "options": [
   "400",
   "440",
   "420",
   "820"
  ],
  "answer": 2,
  "explanation": "มีเลขคู่ 20 ตัว $\\rightarrow$ ผลบวก $= \\frac{\\text{จำนวนพจน์}}{2} \\times (\\text{ต้น} + \\text{ปลาย}) = \\frac{20}{2} \\times (2 + 40) = 10 \\times 42 = 420$",
  "shortcut": ""
 },
 {
  "id": "ex3_6-13",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "สมอง : กะโหลกศีรษะ :: หัวใจ : ?",
  "options": [
   "ปอด",
   "หลอดเลือด",
   "ซี่โครง",
   "ชีพจร"
  ],
  "answer": 2,
  "explanation": "อวัยวะสำคัญภายใน : กระดูกที่ห่อหุ้มป้องกันอวัยวะนั้น",
  "shortcut": ""
 },
 {
  "id": "ex3_6-14",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "ฤดูร้อน : ทุเรียน :: ? : ?",
  "options": [
   "ฤดูฝน : ร่ม",
   "ฤดูหนาว : สตรอว์เบอร์รี",
   "กลางคืน : ดวงจันทร์",
   "ทะเล : ชายหาด"
  ],
  "answer": 1,
  "explanation": "ฤดูกาล : ผลไม้ประจำฤดูกาลนั้น",
  "shortcut": ""
 },
 {
  "id": "ex3_6-15",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "เหตุ: 1. ไม่มีข้าราชการคนใดทุจริตแล้วไม่ถูกลงโทษ 2. นายดำเป็นข้าราชการที่ทุจริต ข้อสรุปใดถูกต้อง",
  "options": [
   "นายดำไม่ถูกลงโทษ",
   "นายดำต้องถูกลงโทษ",
   "ผู้ที่ถูกลงโทษทุกคนเป็นข้าราชการที่ทุจริต",
   "นายดำลาออกจากราชการแล้ว"
  ],
  "answer": 1,
  "explanation": "เหตุข้อ 1 ระบุว่าข้าราชการที่ทุจริตทุกคนต้องถูกลงโทษ (ไม่มีคนใดไม่ถูกลงโทษ) นายดำทุจริตจึงต้องถูกลงโทษ",
  "shortcut": ""
 },
 {
  "id": "ex3_6-16",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "จงเรียงลำดับข้อความต่อไปนี้ให้ถูกต้อง\n(1) จึงทำให้ระบบนิเวศทางทะเลเสื่อมโทรมลงอย่างรวดเร็ว\n(2) การทำประมงผิดกฎหมายและการทิ้งขยะลงสู่ทะเล\n(3) ส่งผลกระทบต่อปริมาณสัตว์น้ำและอาชีพของชาวประมงพื้นบ้าน\n(4) เป็นสาเหตุสำคัญที่ทำลายแหล่งที่อยู่อาศัยของสัตว์น้ำ",
  "options": [
   "(4) - (2) - (1) - (3)",
   "(2) - (4) - (1) - (3)",
   "(2) - (1) - (3) - (4)",
   "(1) - (3) - (2) - (4)"
  ],
  "answer": 1,
  "explanation": "ประธาน (2) + กริยาหลัก (4) + ผลต่อเนื่องขึ้นต้นด้วย \"จึง\" (1) + ผลกระทบปลายทาง (3)",
  "shortcut": ""
 },
 {
  "id": "ex3_6-17",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้คำราชาศัพท์กับพระสงฆ์ได้ถูกต้อง",
  "options": [
   "มอบจตุปัจจัยไทยธรรม",
   "พระราชทานจตุปัจจัยไทยธรรม",
   "ถวายจตุปัจจัยไทยธรรม",
   "ประเคนจตุปัจจัยไทยธรรม (โดยพระมหากษัตริย์)"
  ],
  "answer": 2,
  "explanation": "บุคคลทั่วไปใช้คำว่า \"ถวาย\" กับพระสงฆ์ (ส่วน \"ประเคน\" คือการส่งสิ่งของให้ถึงมือพระภิกษุ)",
  "shortcut": ""
 },
 {
  "id": "ex3_6-18",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "คำในข้อใดเขียนสะกดคำได้ถูกต้องทุกคำ",
  "options": [
   "อัชฌาศัย, มัคคุเทศก์, อิเลคทรอนิกส์",
   "อัธยาศัย, มัคคุเทศน์, อิเล็กทรอนิกส์",
   "อัธยาศัย, มัคคุเทศก์, อิเล็กทรอนิกส์",
   "อัธยาศัย, มัคคุเทศก์, อิเล็กทรอนิคส์"
  ],
  "answer": 2,
  "explanation": "มัคคุเทศก์ (ก์ การันต์), อิเล็กทรอนิกส์ (ส์ การันต์)",
  "shortcut": ""
 },
 {
  "id": "ex3_6-19",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดมีน้ำเสียง \"ตำหนิติเตียน\"",
  "options": [
   "หากรู้จักวางแผนล่วงหน้า งานนี้คงไม่ล่าช้าจนเกิดความเสียหายเช่นนี้",
   "ขอชื่นชมในความเสียสละและความทุ่มเทของเจ้าหน้าที่ทุกคน",
   "การทำงานร่วมกันย่อมมีอุปสรรคบ้างเป็นเรื่องธรรมดา",
   "พรุ่งนี้จะมีการประชุมสรุปผลการดำเนินงานประจำไตรมาส"
  ],
  "answer": 0,
  "explanation": "เป็นการตำหนิการขาดการวางแผนที่ทำให้เกิดความเสียหาย",
  "shortcut": ""
 },
 {
  "id": "ex3_6-20",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "สำนวนใดหมายถึง \"ทำสิ่งใดไม่ดูตาม้าตาเรือ หรือทำสิ่งที่เสี่ยงอันตรายโดยไม่เจียมตัว\"",
  "options": [
   "รำไม่ดีโทษปี่โทษกลอง",
   "เอาไม้ซีกไปงัดไม้ซุง",
   "เอามะพร้าวห้าวไปขายสวน",
   "เห็นช้างขี้ขี้ตามช้าง"
  ],
  "answer": 1,
  "explanation": "หมายถึง คนตัวเล็กหรือผู้น้อยไปคัดค้านหรือต่อสู้กับผู้มีอำนาจหรือผู้ใหญ่ ย่อมไม่สำเร็จและเป็นอันตราย",
  "shortcut": ""
 },
 {
  "id": "ex3_6-21",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Would you mind closing the window? It’s getting chilly.\"\nB: \"________________. I’ll close it right away.\"",
  "options": [
   "Not at all",
   "Never mind",
   "Yes, I would",
   "You’re welcome"
  ],
  "answer": 0,
  "explanation": "ตอบปฏิเสธคำถาม \"Would you mind...\" แปลว่า ไม่รังเกียจเลย",
  "shortcut": ""
 },
 {
  "id": "ex3_6-22",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I’m sorry I kept you waiting so long.\"\nB: \"________________. I just arrived a few minutes ago.\"",
  "options": [
   "No problem at all",
   "That’s a great idea",
   "Congratulations",
   "Help yourself"
  ],
  "answer": 0,
  "explanation": "ตอบรับคำขอโทษ (\"ไม่เป็นไรเลย ฉันเพิ่งมาถึงเมื่อไม่กี่นาทีนี่เอง\")",
  "shortcut": ""
 },
 {
  "id": "ex3_6-23",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"What do you think of the new online filing system?\"\nB: \"________________. It saves a lot of paperwork.\"",
  "options": [
   "I think it’s very efficient",
   "At the main office",
   "It started last Monday",
   "Every department uses it"
  ],
  "answer": 0,
  "explanation": "ถามความคิดเห็น (\"What do you think of...\")",
  "shortcut": ""
 },
 {
  "id": "ex3_6-24",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Could you pass me the stapler, please?\"\nB: \"________________.\"",
  "options": [
   "Thank you very much",
   "Yes, I could",
   "Sure, here you go",
   "I’m afraid not"
  ],
  "answer": 2,
  "explanation": "ยื่นที่เย็บกระดาษให้ (\"ได้เลย นี่ครับ/ค่ะ\")",
  "shortcut": ""
 },
 {
  "id": "ex3_6-25",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I’m going on vacation to Chiang Mai tomorrow.\"\nB: \"________________!\"",
  "options": [
   "Have a wonderful trip",
   "Get well soon",
   "Good luck with your exam",
   "Bless you"
  ],
  "answer": 0,
  "explanation": "อวยพรคนที่จะไปเที่ยวพักผ่อน",
  "shortcut": ""
 },
 {
  "id": "ex3_6-26",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Every employee and supervisor ________ required to attend the annual safety workshop.",
  "options": [
   "is",
   "are",
   "were",
   "have been"
  ],
  "answer": 0,
  "explanation": "ประธานที่ขึ้นต้นด้วย Every แม้เชื่อมด้วย and ก็ใช้กริยาเอกพจน์เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_6-27",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The bridge ________ across the river next year will ease traffic congestion.",
  "options": [
   "built",
   "build",
   "to be built",
   "building"
  ],
  "answer": 2,
  "explanation": "สะพานที่ \"จะถูกสร้าง\" ในปีหน้า (อนาคต + Passive) ใช้ to be + V.3",
  "shortcut": ""
 },
 {
  "id": "ex3_6-28",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She had her assistant ________ the flight tickets for the upcoming conference.",
  "options": [
   "book",
   "to book",
   "booked",
   "booking"
  ],
  "answer": 0,
  "explanation": "โครงสร้าง Causative Verb: have + คน + V.inf (ไม่ผัน) แปลว่า ให้ใครทำอะไรให้",
  "shortcut": ""
 },
 {
  "id": "ex3_6-29",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "________ the high cost, the ministry decided to upgrade its cybersecurity infrastructure.",
  "options": [
   "Because",
   "In spite of",
   "Although",
   "Due to"
  ],
  "answer": 1,
  "explanation": "ความหมายขัดแย้งและตามด้วยคำนาม (\"the high cost\")",
  "shortcut": ""
 },
 {
  "id": "ex3_6-30",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "If he ________ more carefully, he wouldn’t have made so many mistakes in the report.",
  "options": [
   "has checked",
   "had checked",
   "checked",
   "would check"
  ],
  "answer": 1,
  "explanation": "If-Clause Type 3: If + S. + had + V.3, S. + would have + V.3",
  "shortcut": ""
 },
 {
  "id": "ex3_6-31",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The manager demanded that the confidential files ________ locked in the cabinet.",
  "options": [
   "be",
   "were",
   "are",
   "being"
  ],
  "answer": 0,
  "explanation": "โครงสร้าง Subjunctive: demand that + S. + V.inf (be)",
  "shortcut": ""
 },
 {
  "id": "ex3_6-32",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "This is the first time I ________ such a well-organized seminar.",
  "options": [
   "attended",
   "have attended",
   "attend",
   "had attended"
  ],
  "answer": 1,
  "explanation": "โครงสร้าง This is the first time + S. + have/has + V.3 เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_6-33",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The new policy is aimed at ________ unnecessary administrative delays.",
  "options": [
   "reducing",
   "reduced",
   "reduce",
   "reduction"
  ],
  "answer": 0,
  "explanation": "สำนวน be aimed at + V.ing (มีเป้าหมายเพื่อ...)",
  "shortcut": ""
 },
 {
  "id": "ex3_6-34",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The witness’s statement was completely ________ with the CCTV footage.",
  "options": [
   "irrelevant",
   "consistent",
   "contradictory",
   "reluctant"
  ],
  "answer": 1,
  "explanation": "consistent with = สอดคล้องตรงกันกับ",
  "shortcut": ""
 },
 {
  "id": "ex3_6-35",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "To ________ transparency, all government procurement contracts are published online.",
  "options": [
   "diminish",
   "conceal",
   "ensure",
   "prohibit"
  ],
  "answer": 2,
  "explanation": "ensure = รับรอง, ทำให้มั่นใจ",
  "shortcut": ""
 },
 {
  "id": "ex3_6-36",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The severe drought has had a ________ impact on agricultural production this year.",
  "options": [
   "beneficial",
   "trivial",
   "detrimental",
   "negligible"
  ],
  "answer": 2,
  "explanation": "detrimental = ที่เป็นผลเสีย, ก่อให้เกิดความเสียหาย",
  "shortcut": ""
 },
 {
  "id": "ex3_6-37",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Please ________ your seatbelt while the aircraft is taxiing.",
  "options": [
   "fasten",
   "detach",
   "loosen",
   "abandon"
  ],
  "answer": 0,
  "explanation": "fasten your seatbelt = รัดเข็มขัดนิรภัย",
  "shortcut": ""
 },
 {
  "id": "ex3_6-38",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "What is one advantage of working from home mentioned in the passage?",
  "options": [
   "Saving time spent traveling to and from work",
   "Higher salaries for remote workers",
   "Guaranteed promotion opportunities",
   "Stronger in-person relationships with colleagues"
  ],
  "answer": 0,
  "explanation": "ตรงกับคำว่า \"eliminates daily commuting time\"",
  "shortcut": "",
  "passage": "\"Remote work has transformed modern workplace dynamics. While working from home offers flexibility and eliminates daily commuting time, it also presents challenges such as feelings of isolation and blurred boundaries between work and personal life. To address these issues, many organizations are adopting a hybrid model, allowing employees to split their week between the office and home.\""
 },
 {
  "id": "ex3_6-39",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "What is a common problem associated with remote work?",
  "options": [
   "Increased transportation expenses",
   "Difficulty separating work time from personal time",
   "Strict office dress codes",
   "Lack of computer equipment"
  ],
  "answer": 1,
  "explanation": "ตรงกับคำว่า \"blurred boundaries between work and personal life\"",
  "shortcut": "",
  "passage": "\"Remote work has transformed modern workplace dynamics. While working from home offers flexibility and eliminates daily commuting time, it also presents challenges such as feelings of isolation and blurred boundaries between work and personal life. To address these issues, many organizations are adopting a hybrid model, allowing employees to split their week between the office and home.\""
 },
 {
  "id": "ex3_6-40",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "How are many organizations solving the challenges of remote work?",
  "options": [
   "By hiring only freelance workers",
   "By combining office work and remote work during the week",
   "By reducing the number of working days to three",
   "By banning working from home completely"
  ],
  "answer": 1,
  "explanation": "ตรงกับคำว่า \"adopting a hybrid model\"",
  "shortcut": "",
  "passage": "\"Remote work has transformed modern workplace dynamics. While working from home offers flexibility and eliminates daily commuting time, it also presents challenges such as feelings of isolation and blurred boundaries between work and personal life. To address these issues, many organizations are adopting a hybrid model, allowing employees to split their week between the office and home.\""
 },
 {
  "id": "ex3_6-41",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การจัดระเบียบบริหารราชการในสำนักนายกรัฐมนตรี ให้เป็นไปตามกฎหมายว่าด้วยการปรับปรุงกระทรวง ทบวง กรม และให้มีฐานะเป็นอะไร",
  "options": [
   "รัฐวิสาหกิจ",
   "ทบวง",
   "กรม",
   "กระทรวง"
  ],
  "answer": 3,
  "explanation": "มาตรา 18 สำนักนายกรัฐมนตรีมีฐานะเป็นกระทรวง",
  "shortcut": ""
 },
 {
  "id": "ex3_6-42",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การแบ่งส่วนราชการภายใน \"กรม\" ออกเป็นกองหรือส่วนราชการอย่างอื่นที่มีฐานะเทียบเท่ากอง ให้ตราเป็นกฎหมายใด",
  "options": [
   "พระราชกฤษฎีกา",
   "กฎกระทรวง",
   "ระเบียบสำนักนายกรัฐมนตรี",
   "พระราชบัญญัติ"
  ],
  "answer": 1,
  "explanation": "มาตรา 8 ฉ การแบ่งส่วนราชการภายในกรมให้ตราเป็นกฎกระทรวง",
  "shortcut": ""
 },
 {
  "id": "ex3_6-43",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ข้อใด \"ไม่ใช่\" ราชการบริหารส่วนท้องถิ่น",
  "options": [
   "เทศบาล",
   "องค์การบริหารส่วนตำบล",
   "อำเภอ",
   "องค์การบริหารส่วนจังหวัด"
  ],
  "answer": 2,
  "explanation": "อำเภอเป็นราชการบริหารส่วนภูมิภาค (มาตรา 51)",
  "shortcut": ""
 },
 {
  "id": "ex3_6-44",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ในการปฏิบัติหน้าที่ของผู้ว่าราชการจังหวัด ต้องปฏิบัติตามนโยบายและคำสั่งของใคร",
  "options": [
   "สมาชิกสภาผู้แทนราษฎรในจังหวัด",
   "นายกองค์การบริหารส่วนจังหวัดเท่านั้น",
   "ประธานศาลฎีกา",
   "คณะรัฐมนตรี กระทรวง ทบวง กรม และนายกรัฐมนตรี"
  ],
  "answer": 3,
  "explanation": "มาตรา 54",
  "shortcut": ""
 },
 {
  "id": "ex3_6-45",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในการปฏิบัติราชการเพื่อประโยชน์สุขของประชาชน ส่วนราชการต้องดำเนินการโดยยึดหลักการใด",
  "options": [
   "การรักษาระเบียบขั้นตอนที่ซับซ้อนไว้เป็นหลัก",
   "การเอื้อประโยชน์ต่อกลุ่มธุรกิจขนาดใหญ่",
   "การทำงานแบบต่างคนต่างทำไม่ประสานงานกัน",
   "ความรวดเร็ว ประหยัด และมุ่งเน้นผลสัมฤทธิ์"
  ],
  "answer": 3,
  "explanation": "มาตรา 6 และมาตรา 9",
  "shortcut": ""
 },
 {
  "id": "ex3_6-46",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "เมื่อส่วนราชการได้กำหนดแผนปฏิบัติราชการแล้ว การจัดสรรงบประมาณรายจ่ายประจำปีของส่วนราชการนั้นต้องสอดคล้องกับสิ่งใด",
  "options": [
   "งบประมาณที่เหลือค้างท่อจากปีก่อนเท่านั้น",
   "คำสั่งขององค์กรเอกชน",
   "ความพึงพอใจของผู้รับเหมา",
   "แผนปฏิบัติราชการของส่วนราชการ"
  ],
  "answer": 3,
  "explanation": "มาตรา 17",
  "shortcut": ""
 },
 {
  "id": "ex3_6-47",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในกรณีที่ประชาชนร้องเรียนเกี่ยวกับความเดือดร้อนหรือความไม่เป็นธรรมอันเกิดจากการปฏิบัติราชการของส่วนราชการ หน่วยงานต้องจัดให้มีช่องทางรับเรื่องร้องเรียนและดำเนินการแก้ไขโดยเร็ว หากเป็นเรื่องที่อยู่ในอำนาจหน้าที่ของส่วนราชการอื่นต้องดำเนินการอย่างไร",
  "options": [
   "ส่งเรื่องต่อไปยังส่วนราชการที่เกี่ยวข้องและแจ้งให้ผู้ร้องเรียนทราบ",
   "ยกเลิกเรื่องร้องเรียนนั้นทันที",
   "เก็บเรื่องไว้จนกว่าประชาชนจะมาตามเรื่องเอง",
   "ปฏิเสธการรับเรื่องตั้งแต่ต้น"
  ],
  "answer": 0,
  "explanation": "มาตรา 41",
  "shortcut": ""
 },
 {
  "id": "ex3_6-48",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "การพิจารณาทางปกครองต้องกระทำโดยเปิดเผยและให้โอกาสคู่กรณีได้ทราบข้อเท็จจริงอย่างเพียงพอและมีโอกาสได้โต้แย้งและแสดงพยานหลักฐานของตน เว้นแต่กรณีใด",
  "options": [
   "กรณีที่เจ้าหน้าที่ไม่มีเวลาว่าง",
   "กรณีที่เรื่องนั้นมีเอกสารจำนวนมาก",
   "กรณีที่คู่กรณีเป็นญาติกับเจ้าหน้าที่",
   "กรณีที่มีความจำเป็นรีบด่วนหากปล่อยให้เนิ่นช้าไปจะก่อให้เกิดความเสียหายอย่างร้ายแรงแก่ผู้หนึ่งผู้ใดหรือจะกระทบต่อประโยชน์สาธารณะ"
  ],
  "answer": 3,
  "explanation": "มาตรา 30 (1)",
  "shortcut": ""
 },
 {
  "id": "ex3_6-49",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "คำสั่งทางปกครองมีผลใช้ยันต่อบุคคลตั้งแต่เมื่อใด",
  "options": [
   "ตั้งแต่ 30 วันหลังจากลงนาม",
   "ตั้งแต่ปีงบประมาณถัดไป",
   "ตั้งแต่ขณะที่เจ้าหน้าที่เริ่มร่างคำสั่ง",
   "ตั้งแต่ขณะที่ผู้นั้นได้รับแจ้งเป็นต้นไป"
  ],
  "answer": 3,
  "explanation": "มาตรา 42",
  "shortcut": ""
 },
 {
  "id": "ex3_6-50",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "หากผู้มีอำนาจพิจารณาคำอุทธรณ์เห็นด้วยกับคำอุทธรณ์ไม่ว่าทั้งหมดหรือบางส่วน ให้ดำเนินการอย่างไร",
  "options": [
   "ส่งเรื่องให้ศาลรัฐธรรมนูญวินิจฉัย",
   "สั่งให้เริ่มต้นกระบวนการใหม่ทั้งหมด",
   "ยกคำอุทธรณ์และลงโทษผู้อุทธรณ์เพิ่ม",
   "สั่งเพิกถอนหรือเปลี่ยนแปลงคำสั่งทางปกครองเดิม"
  ],
  "answer": 3,
  "explanation": "มาตรา 45",
  "shortcut": ""
 },
 {
  "id": "ex3_6-51",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ในกรณีที่ผู้เสียหายยื่นคำขอต่อหน่วยงานของรัฐให้ชดใช้ค่าสินไหมทดแทน หากผู้เสียหายไม่พอใจผลการวินิจฉัยของหน่วยงานของรัฐ หรือหน่วยงานของรัฐไม่วินิจฉัยภายในกำหนดเวลา ผู้เสียหายมีสิทธิฟ้องคดีต่อศาลภายในกี่วันนับแต่วันที่ได้รับแจ้งผลการวินิจฉัยหรือครบกำหนดเวลา",
  "options": [
   "1 ปี",
   "60 วัน",
   "90 วัน",
   "30 วัน"
  ],
  "answer": 2,
  "explanation": "มาตรา 11 วรรคสอง ฟ้องคดีต่อศาลภายใน 90 วันนับแต่วันที่ได้รับแจ้งผลการวินิจฉัย",
  "shortcut": ""
 },
 {
  "id": "ex3_6-52",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ข้อใดคือหลักเกณฑ์สำคัญในการกำหนดค่าสินไหมทดแทนที่เจ้าหน้าที่ต้องชดใช้คืนแก่หน่วยงานของรัฐ (สิทธิไล่เบี้ย)",
  "options": [
   "หักเงินบำเหน็จบำนาญทั้งหมดทันที",
   "บังคับให้ชดใช้เต็มจำนวนความเสียหายทุกกรณีโดยไม่มีข้อยกเว้น",
   "ให้หัวหน้าหน่วยงานรับผิดชอบแทนลูกน้องทั้งหมด",
   "คำนึงถึงระดับความร้ายแรงแห่งการกระทำและความเป็นธรรมในแต่ละกรณี"
  ],
  "answer": 3,
  "explanation": "มาตรา 8 วรรคสอง",
  "shortcut": ""
 },
 {
  "id": "ex3_6-53",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ถ้าการละเมิดเกิดจากความผิดหรือความบกพร่องของหน่วยงานของรัฐหรือระบบการดำเนินงานส่วนรวม กฎหมายกำหนดให้ดำเนินการอย่างไรในการไล่เบี้ยจากเจ้าหน้าที่",
  "options": [
   "ให้เจ้าหน้าที่รับผิดชอบแทนระบบทั้งหมด",
   "ไม่ต้องชดใช้ค่าเสียหายใดๆ แก่ผู้เสียหาย",
   "ให้ฟ้องร้องบริษัทผู้พัฒนาระบบเท่านั้น",
   "ให้หักส่วนความรับผิดของหน่วยงานของรัฐออกด้วย (ลดหย่อนความรับผิดให้เจ้าหน้าที่)"
  ],
  "answer": 3,
  "explanation": "มาตรา 8 วรรคสาม",
  "shortcut": ""
 },
 {
  "id": "ex3_6-54",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ข้อใดคือความหมายของ \"จริยธรรม\" ตามเจตนารมณ์ของกฎหมาย",
  "options": [
   "ข้อบังคับเกี่ยวกับการเบิกค่าเช่าบ้าน",
   "กฎหมายอาญาที่กำหนดโทษประหารชีวิต",
   "ระเบียบการลาพักผ่อนประจำปี",
   "หลักความประพฤติอันดีงามที่เจ้าหน้าที่ของรัฐพึงยึดถือปฏิบัติเพื่อรักษาเกียรติศักดิ์และประโยชน์ส่วนรวม"
  ],
  "answer": 3,
  "explanation": "มาตรา 5",
  "shortcut": ""
 },
 {
  "id": "ex3_6-55",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ในกรณีที่ไม่มีองค์กรกลางบริหารงานบุคคลของเจ้าหน้าที่ของรัฐประเภทใด ให้องค์กรใดเป็นผู้จัดทำประมวลจริยธรรมสำหรับเจ้าหน้าที่ของรัฐประเภทนั้น",
  "options": [
   "สำนักงาน ก.พ.",
   "คณะกรรมการมาตรฐานทางจริยธรรม (ก.ม.จ.)",
   "กระทรวงการคลัง",
   "คณะรัฐมนตรี"
  ],
  "answer": 1,
  "explanation": "มาตรา 6 วรรคสอง",
  "shortcut": ""
 },
 {
  "id": "ex3_6-56",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "การไม่ปฏิบัติตามประมวลจริยธรรมของเจ้าหน้าที่ของรัฐจะส่งผลอย่างไร",
  "options": [
   "ไม่มีผลกระทบใดๆ ทั้งสิ้น",
   "ถูกจำคุกทันทีโดยไม่ต้องสอบสวน",
   "ถูกตัดสัญชาติไทย",
   "นำไปประกอบการพิจารณาทางวินัยและการบริหารงานบุคคลตามกฎหมายของหน่วยงานนั้น"
  ],
  "answer": 3,
  "explanation": "มาตรา 7",
  "shortcut": ""
 },
 {
  "id": "ex3_6-57",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดเป็นเจ้าพนักงาน มีหน้าที่ในการยุติธรรม กระทำการหรือไม่กระทำการอย่างใดๆ ในตำแหน่งอันเป็นการมิชอบ เพื่อจะแกล้งให้บุคคลหนึ่งบุคคลใดต้องรับโทษ รับโทษหนักขึ้น หรือต้องถูกบังคับตามวิธีการเพื่อความปลอดภัย มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 148",
   "มาตรา 200 วรรคสอง",
   "มาตรา 149",
   "มาตรา 157"
  ],
  "answer": 1,
  "explanation": "เจ้าพนักงานในการยุติธรรมแกล้งให้บุคคลอื่นต้องรับโทษหรือรับโทษหนักขึ้น",
  "shortcut": ""
 },
 {
  "id": "ex3_6-58",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานผู้มีหน้าที่เรียกเก็บภาษีอากร โดยทุจริตเรียกเก็บเกินกว่าอัตราที่กฎหมายกำหนดไว้ เพื่อประโยชน์สำหรับตนเองหรือผู้อื่น มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 162",
   "มาตรา 147",
   "มาตรา 151",
   "มาตรา 154"
  ],
  "answer": 3,
  "explanation": "ทุจริตเรียกเก็บภาษีอากรเกินกว่าอัตราที่กฎหมายกำหนด",
  "shortcut": ""
 },
 {
  "id": "ex3_6-59",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดเป็นเจ้าพนักงาน มีหน้าที่ทำเอกสาร กรอกข้อความลงในเอกสาร หรือดูแลรักษาเอกสาร กระทำการปลอมเอกสารโดยอาศัยโอกาสที่ตนมีหน้าที่นั้น มีระวางโทษอย่างไร (มาตรา 161)",
  "options": [
   "ปรับไม่เกิน 2,000 บาท",
   "จำคุกตลอดชีวิตสถานเดียว",
   "จำคุกไม่เกิน 1 ปี",
   "จำคุกไม่เกิน 10 ปี และปรับไม่เกิน 200,000 บาท"
  ],
  "answer": 3,
  "explanation": "อัตราโทษตามมาตรา 161",
  "shortcut": ""
 },
 {
  "id": "ex3_6-60",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ข้อใดต่อไปนี้มีความผิดฐาน \"เจ้าพนักงานรับสินบน\" ตามมาตรา 149",
  "options": [
   "ข้าราชการเบิกค่าเบี้ยเลี้ยงเดินทางเป็นเท็จ (ผิดมาตรา 157/162)",
   "เจ้าหน้าที่ยักยอกเงินค่าธรรมเนียมที่ประชาชนนำมาชำระ (ผิดมาตรา 147)",
   "ประชาชนเสนอเงินให้ตำรวจจราจรเพื่อไม่ให้เขียนใบสั่ง (กรณีนี้ประชาชนผิดมาตรา 144)",
   "เจ้าหน้าที่ตรวจคนเข้าเมืองเรียกรับเงินจากนักท่องเที่ยวเพื่ออำนวยความสะดวกในการผ่านด่านโดยมิชอบ"
  ],
  "answer": 3,
  "explanation": "ตรงองค์ประกอบเจ้าพนักงานเรียก รับ หรือยอมจะรับทรัพย์สินโดยมิชอบ (มาตรา 149)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-1",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "9, 19, 39, 79, 159, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "317",
   "321",
   "318",
   "319"
  ],
  "answer": 3,
  "explanation": "คูณ 2 แล้วบวก 1 ($159 \\times 2 + 1 = 319$)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-2",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "0, 7, 26, 63, 124, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "255",
   "215",
   "216",
   "217"
  ],
  "answer": 1,
  "explanation": "ยกกำลังสามแล้วลบ 1 ($1^3-1=0, 2^3-1=7, 3^3-1=26, 4^3-1=63, 5^3-1=124 \\rightarrow 6^3-1 = 216 - 1 = 215$)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-3",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "5, 11, 23, 44, 77, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "115",
   "122",
   "125",
   "130"
  ],
  "answer": 1,
  "explanation": "ตีแฉก 2 ชั้น: ชั้นแรก $+6, +12, +21, +33$ | ชั้นสอง $+6, +9, +12 \\rightarrow +15$ ดังนั้น $33+15=48 \\rightarrow 77 + 45$ (เช็คใหม่: $5 \\rightarrow 11 (+6), 11 \\rightarrow 23 (+12), 23 \\rightarrow 44 (+21), 44 \\rightarrow 77 (+33)$ ชั้นสองคือ $+6, +9, +12$ ตัวถัดไป $+15 \\rightarrow 33+15 = 48$ ดังนั้น $77 + 48 = 125$ ตอบ ค. 125)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-4",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "720, 120, 24, 6, 2, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "0",
   "0.5",
   "2",
   "1"
  ],
  "answer": 3,
  "explanation": "หารด้วยเลขถอยหลัง ($\\div6, \\div5, \\div4, \\div3 \\rightarrow 2 \\div 2 = 1$)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-5",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 4, 27, 256, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "1,024",
   "625",
   "4,096",
   "3,125"
  ],
  "answer": 3,
  "explanation": "ฐานยกกำลังตัวมันเอง ($1^1=1, 2^2=4, 3^3=27, 4^4=256 \\rightarrow 5^5 = 3,125$)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-6",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $R > U$\nข้อสรุปที่ 2: $V > U$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 0,
  "explanation": "เชื่อมได้ $R > S = T \\ge U$ และ $V > S = T \\ge U$ ดังนั้น $R > U$ (จริง) และ $V > U$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $R > S = T \\ge U$ และ $V > S$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_7-7",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $R = V$\nข้อสรุปที่ 2: $T < U$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $R > S$ และ $V > S$ เครื่องหมายสวนทางกัน (ไม่แน่ชัด) | ข้อ 2: $T \\ge U$ ดังนั้น $T < U$ (เท็จ)",
  "shortcut": "",
  "passage": "กำหนดให้ $R > S = T \\ge U$ และ $V > S$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_7-8",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $T = U$\nข้อสรุปที่ 2: $V > T$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $T \\ge U$ (ไม่แน่ชัด) | ข้อ 2: $V > T$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $R > S = T \\ge U$ และ $V > S$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_7-9",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ทีมฟุตบอล 10 ทีม แข่งขันแบบพบกันหมดทุกทีม ทีมละ 1 ครั้ง จะมีการแข่งขันทั้งหมดกี่นัด",
  "options": [
   "50 นัด",
   "100 นัด",
   "45 นัด",
   "90 นัด"
  ],
  "answer": 2,
  "explanation": "สูตรพบกันหมด $= \\frac{n(n-1)}{2} = \\frac{10 \\times 9}{2} = 45$ นัด",
  "shortcut": ""
 },
 {
  "id": "ex3_7-10",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "มีลูกบอลสีแดง 4 ลูก สีขาว 5 ลูก และสีน้ำเงิน 3 ลูก อยู่ในกล่องทึบ สุ่มหยิบขึ้นมา 1 ลูก ความน่าจะเป็นที่จะหยิบได้ลูกบอล \"ไม่ใช่สีแดง\" คือข้อใด",
  "options": [
   "$\\frac{3}{4}$",
   "$\\frac{1}{3}$",
   "$\\frac{1}{2}$",
   "$\\frac{2}{3}$"
  ],
  "answer": 3,
  "explanation": "ลูกบอลทั้งหมด $= 4 + 5 + 3 = 12$ ลูก | ไม่ใช่สีแดง $= 5 + 3 = 8$ ลูก $\\rightarrow$ ความน่าจะเป็น $= \\frac{8}{12} = \\frac{2}{3}$",
  "shortcut": ""
 },
 {
  "id": "ex3_7-11",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ซื้อโทรศัพท์มาราคา 10,000 บาท ขายต่อให้เพื่อนขาดทุน 15% อยากทราบว่าขายโทรศัพท์ไปในราคากี่บาท",
  "options": [
   "9,850 บาท",
   "8,000 บาท",
   "8,500 บาท",
   "9,000 บาท"
  ],
  "answer": 2,
  "explanation": "ขาดทุน 15% แปลว่าขายไป 85% ของทุน $= 10,000 \\times \\frac{85}{100} = 8,500$ บาท",
  "shortcut": ""
 },
 {
  "id": "ex3_7-12",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "เลขจำนวนคู่ 4 จำนวนเรียงติดกันรวมกันได้ 100 เลขจำนวนที่น้อยที่สุดคือข้อใด",
  "options": [
   "20",
   "22",
   "26",
   "24"
  ],
  "answer": 1,
  "explanation": "ค่าเฉลี่ย $= 100 \\div 4 = 25$ ดังนั้นเลขคู่ 4 จำนวนที่อยู่รอบ 25 คือ 22, 24, 26, 28 (น้อยสุดคือ 22)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-13",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "หูฟัง : เสียง :: แว่นตา : ?",
  "options": [
   "ภาพ / การมองเห็น",
   "แสงสว่าง",
   "กรอบแว่น",
   "ดวงตา"
  ],
  "answer": 0,
  "explanation": "อุปกรณ์ช่วยเสริมประสาทสัมผัส : สิ่งที่รับรู้ผ่านประสาทสัมผัสนั้น",
  "shortcut": ""
 },
 {
  "id": "ex3_7-14",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "คุก : นักโทษ :: ? : ?",
  "options": [
   "กรง : สัตว์ป่า",
   "โรงเรียน : ครู",
   "วัด : พระสงฆ์",
   "โรงพยาบาล : แพทย์"
  ],
  "answer": 0,
  "explanation": "สถานที่กักขัง : สิ่งที่ถูกกักขังอยู่ภายใน (เรียงลำดับเดียวกัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-15",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "เหตุ: 1. พนักงานฝ่ายไอทีทุกคนเขียนโปรแกรมได้ 2. สมปองเขียนโปรแกรมได้ ข้อสรุปใดถูกต้องตามหลักตรรกศาสตร์",
  "options": [
   "สมปองเป็นพนักงานฝ่ายไอที",
   "สมปองไม่ได้เป็นพนักงานฝ่ายไอที",
   "พนักงานฝ่ายอื่นเขียนโปรแกรมไม่ได้เลย",
   "สรุปไม่ได้ว่าสมปองเป็นพนักงานฝ่ายไอทีหรือไม่"
  ],
  "answer": 3,
  "explanation": "กฎตรรกศาสตร์: ถ้า $P \\rightarrow Q$ เป็นจริง และเกิด $Q$ ไม่สามารถสรุปย้อนกลับว่าต้องเป็น $P$ เสมอไป",
  "shortcut": ""
 },
 {
  "id": "ex3_7-16",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "จงเรียงลำดับข้อความต่อไปนี้ให้ถูกต้อง\n(1) จึงส่งผลให้เกิดปัญหาฝุ่นละอองขนาดเล็กเกินค่ามาตรฐาน\n(2) การเผาในที่โล่งและการจราจรที่หนาแน่นในเขตเมือง\n(3) ซึ่งส่งผลเสียโดยตรงต่อระบบทางเดินหายใจของประชาชน\n(4) ก่อให้เกิดมลพิษทางอากาศสะสมอย่างต่อเนื่อง",
  "options": [
   "(1) - (3) - (2) - (4)",
   "(4) - (2) - (1) - (3)",
   "(2) - (4) - (1) - (3)",
   "(2) - (1) - (3) - (4)"
  ],
  "answer": 2,
  "explanation": "ประธาน (2) + กริยาหลัก (4) + ผลต่อเนื่องขึ้นต้นด้วย \"จึง\" (1) + ส่วนขยายท้าย (3)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-17",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้คำราชาศัพท์ได้ถูกต้อง",
  "options": [
   "พระบาทสมเด็จพระเจ้าอยู่หัวทรงพระกรุณาโปรดเกล้าฯ แต่งตั้ง",
   "สมเด็จพระนางเจ้าฯ พระบรมราชินีทรงเสด็จพระราชดำเนิน",
   "พระเจ้าวรวงศ์เธอฯ ทรงประทานรางวัลแก่ผู้ชนะ",
   "สมเด็จพระสังฆราชทรงพระประชวร"
  ],
  "answer": 0,
  "explanation": "ข้อ ข. ห้ามใช้ \"ทรงเสด็จ\", ข้อ ค. ใช้ \"ประทาน\" (ไม่ต้องมีทรง), ข้อ ง. สมเด็จพระสังฆราชใช้ \"ประชวร\" (ไม่มีทรงพระ)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-18",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "คำในข้อใดเขียนสะกดคำได้ถูกต้องทุกคำ",
  "options": [
   "เพชฌฆาต, ปรารถนา, สัญญาน",
   "เพชฌฆาต, ปรารถนา, สัญญาณ",
   "เพชรฆาต, ปรารถนา, สัญญาณ",
   "เพชฌฆาต, ปราถนา, สัญญาณ"
  ],
  "answer": 1,
  "explanation": "เพชฌฆาต (ฌ.เฌอ), ปรารถนา (รอเรือ), สัญญาณ (ณ.เณร)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-19",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้คำลักษณนาม \"ผิด\"",
  "options": [
   "ช้อน 2 คัน",
   "ตะเกียบ 2 คัน",
   "ส้อม 2 คัน",
   "มีด 2 เล่ม"
  ],
  "answer": 1,
  "explanation": "ตะเกียบใช้ลักษณนามว่า \"คู่\" หรือ \"ข้าง\" (ไม่ใช้คัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-20",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "สำนวนใดมีความหมายว่า \"ทำตัวโอ้อวดหรือวางท่าใหญ่โตเกินฐานะที่แท้จริง\"",
  "options": [
   "กิ้งก่าได้ทอง",
   "คางคกขึ้นวอ",
   "ไก่ได้พลอย",
   "ถูกทั้งข้อ ก. และ ข."
  ],
  "answer": 3,
  "explanation": "ทั้ง \"กิ้งก่าได้ทอง\" และ \"คางคกขึ้นวอ\" ล้วนหมายถึงคนที่ได้ดีแล้วลืมตัว ทำตัวเย่อหยิ่งจองหองเกินฐานะ",
  "shortcut": ""
 },
 {
  "id": "ex3_7-21",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"How would you like your steak cooked?\"\nB: \"________________, please.\"",
  "options": [
   "At 7:00 PM",
   "Medium rare",
   "With french fries",
   "Very delicious"
  ],
  "answer": 1,
  "explanation": "ถามระดับความสุกของสเต็ก (\"How would you like your steak cooked?\")",
  "shortcut": ""
 },
 {
  "id": "ex3_7-22",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I’m sorry, I didn’t catch your name.\"\nB: \"________________. It’s Patchara.\"",
  "options": [
   "Good for you",
   "That’s okay",
   "You’re welcome",
   "Never mind, I won’t tell you"
  ],
  "answer": 1,
  "explanation": "ตอบรับอย่างสุภาพเมื่อคู่สนทนาฟังชื่อไม่ทัน (\"ไม่เป็นไรครับ ชื่อพัชระครับ\")",
  "shortcut": ""
 },
 {
  "id": "ex3_7-23",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Shall we take a ten-minute coffee break?\"\nB: \"________________. I’m feeling a bit tired.\"",
  "options": [
   "That sounds great",
   "Never mind",
   "I’m afraid not",
   "Not at all"
  ],
  "answer": 0,
  "explanation": "เห็นด้วยกับข้อเสนอพักดื่มกาแฟ 10 นาที",
  "shortcut": ""
 },
 {
  "id": "ex3_7-24",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Could you tell me how to get to the Ministry of Interior?\"\nB: \"________________. I’m new to this area myself.\"",
  "options": [
   "I’m sorry, I have no idea",
   "Turn right at the next intersection",
   "Take bus number 53",
   "It’s right across the street"
  ],
  "answer": 0,
  "explanation": "ตอบปฏิเสธอย่างสุภาพว่าไม่รู้ทาง (\"ขอโทษครับ ฉันเพิ่งมาอยู่แถวนี้เหมือนกัน\")",
  "shortcut": ""
 },
 {
  "id": "ex3_7-25",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Thank you for taking the time to meet with me today.\"\nB: \"________________.\"",
  "options": [
   "Don’t mention it, I was busy",
   "It was a pleasure meeting you too",
   "Same to you",
   "Excuse me"
  ],
  "answer": 1,
  "explanation": "ตอบรับคำขอบคุณหลังจบการประชุม/สัมภาษณ์",
  "shortcut": ""
 },
 {
  "id": "ex3_7-26",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The committee ________ reached a final decision on the budget allocation yet.",
  "options": [
   "hasn’t",
   "haven’t",
   "wasn’t",
   "didn’t"
  ],
  "answer": 0,
  "explanation": "มีคำว่า \"yet\" ใช้ Present Perfect และ committee ในบริบทนี้เป็นเอกพจน์ (เป็นเอกฉันท์)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-27",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "More than half of the budget ________ spent on infrastructure development last year.",
  "options": [
   "were",
   "was",
   "have been",
   "are"
  ],
  "answer": 1,
  "explanation": "สัดส่วนตามด้วยนามนับไม่ได้ (the budget) ในอดีต (last year) ใช้กริยาเอกพจน์อดีต (was)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-28",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She is not used to ________ in a noisy office environment.",
  "options": [
   "working",
   "works",
   "work",
   "worked"
  ],
  "answer": 0,
  "explanation": "สำนวน be used to + V.ing (เคยชินกับการทำสิ่งใด)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-29",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "________ you submit the required forms on time, your application will not be processed.",
  "options": [
   "Because",
   "Unless",
   "If",
   "Provided that"
  ],
  "answer": 1,
  "explanation": "Unless = ถ้าไม่... (ถ้าคุณไม่ส่งแบบฟอร์มตามกำหนด ใบสมัครจะไม่ถูกดำเนินการ)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-30",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The seminar, ________ was attended by over 300 officials, focused on digital transformation.",
  "options": [
   "whose",
   "which",
   "who",
   "where"
  ],
  "answer": 1,
  "explanation": "ขยายสิ่งของ/เหตุการณ์ (The seminar) ใน Non-defining Relative Clause (มีเครื่องหมายจุลภาคคั่น ห้ามใช้ that)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-31",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Had the driver been more careful, the accident ________.",
  "options": [
   "had been avoided",
   "would be avoided",
   "would avoid",
   "would have been avoided"
  ],
  "answer": 3,
  "explanation": "If-Clause Type 3 แบบละ If และเป็น Passive (อุบัติเหตุ \"จะถูกหลีกเลี่ยงได้\")",
  "shortcut": ""
 },
 {
  "id": "ex3_7-32",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "This report is ________ longer than the one we submitted last quarter.",
  "options": [
   "most",
   "very",
   "much",
   "more"
  ],
  "answer": 2,
  "explanation": "ใช้ขยายคำคุณศัพท์ขั้นกว่า (longer) เพื่อเน้นว่า \"มากกว่ามาก\"",
  "shortcut": ""
 },
 {
  "id": "ex3_7-33",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The director recommended that the new policy ________ reviewed every six months.",
  "options": [
   "is",
   "being",
   "be",
   "was"
  ],
  "answer": 2,
  "explanation": "โครงสร้าง Subjunctive: recommend that + S. + V.inf (be)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-34",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The new digital platform will ________ citizens to renew their licenses online.",
  "options": [
   "prevent",
   "discourage",
   "enable",
   "forbid"
  ],
  "answer": 2,
  "explanation": "enable = ทำให้สามารถทำได้",
  "shortcut": ""
 },
 {
  "id": "ex3_7-35",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Due to budget ________, the department had to postpone the renovation project.",
  "options": [
   "profits",
   "surplus",
   "constraints",
   "abundance"
  ],
  "answer": 2,
  "explanation": "budget constraints = ข้อจำกัดด้านงบประมาณ",
  "shortcut": ""
 },
 {
  "id": "ex3_7-36",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The auditor found several ________ in the financial records that needed immediate explanation.",
  "options": [
   "accuracies",
   "discrepancies",
   "approvals",
   "harmonies"
  ],
  "answer": 1,
  "explanation": "discrepancies = ความคลาดเคลื่อน, ความไม่สอดคล้องกันของตัวเลข",
  "shortcut": ""
 },
 {
  "id": "ex3_7-37",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "All civil servants are expected to uphold the highest standards of ________.",
  "options": [
   "integrity",
   "negligence",
   "bias",
   "deception"
  ],
  "answer": 0,
  "explanation": "integrity = ความซื่อสัตย์สุจริตและยึดมั่นในคุณธรรม",
  "shortcut": ""
 },
 {
  "id": "ex3_7-38",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "What is the primary objective of the 'Car-Free Sunday' initiative?",
  "options": [
   "To reduce air pollution in the city",
   "To increase private car sales",
   "To build new highways in the city center",
   "To close all public transportation on Sundays"
  ],
  "answer": 0,
  "explanation": "ตรงกับประโยคแรก (\"To combat urban air pollution\")",
  "shortcut": "",
  "passage": "\"To combat urban air pollution, the city council has introduced a 'Car-Free Sunday' initiative along major avenues. Every Sunday from 6:00 AM to 6:00 PM, private vehicles are prohibited from entering designated zones, which are instead opened to pedestrians, cyclists, and public electric buses. Initial surveys show a 30% drop in particulate matter levels on Sundays since the program began.\""
 },
 {
  "id": "ex3_7-39",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "Who is allowed to use the designated zones on Sundays?",
  "options": [
   "Heavy trucks",
   "Private car drivers",
   "Motorcycles only",
   "People walking and riding bicycles"
  ],
  "answer": 3,
  "explanation": "ตรงกับคำว่า \"pedestrians, cyclists\"",
  "shortcut": "",
  "passage": "\"To combat urban air pollution, the city council has introduced a 'Car-Free Sunday' initiative along major avenues. Every Sunday from 6:00 AM to 6:00 PM, private vehicles are prohibited from entering designated zones, which are instead opened to pedestrians, cyclists, and public electric buses. Initial surveys show a 30% drop in particulate matter levels on Sundays since the program began.\""
 },
 {
  "id": "ex3_7-40",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "What positive result has been observed since the initiative started?",
  "options": [
   "Traffic congestion doubled on weekdays",
   "Air pollution particles decreased by 30% on Sundays",
   "More parking lots were constructed",
   "Public bus fares were eliminated permanently"
  ],
  "answer": 1,
  "explanation": "ตรงกับประโยคสุดท้าย (\"30% drop in particulate matter levels\")",
  "shortcut": "",
  "passage": "\"To combat urban air pollution, the city council has introduced a 'Car-Free Sunday' initiative along major avenues. Every Sunday from 6:00 AM to 6:00 PM, private vehicles are prohibited from entering designated zones, which are instead opened to pedestrians, cyclists, and public electric buses. Initial surveys show a 30% drop in particulate matter levels on Sundays since the program began.\""
 },
 {
  "id": "ex3_7-41",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การจัดระเบียบบริหารราชการในกระทรวง ให้แบ่งส่วนราชการออกเป็นข้อใด",
  "options": [
   "สำนักงานรัฐมนตรี, สำนักงานปลัดกระทรวง, กรม หรือส่วนราชการที่เรียกชื่ออย่างอื่นที่มีฐานะเป็นกรม",
   "สำนักงานรัฐมนตรี และ กรม เท่านั้น",
   "สำนักงานปลัดกระทรวง และ จังหวัด",
   "สำนักนายกรัฐมนตรี และ กระทรวง"
  ],
  "answer": 0,
  "explanation": "มาตรา 18",
  "shortcut": ""
 },
 {
  "id": "ex3_7-42",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ตำแหน่งใดในกระทรวงที่มีหน้าที่รับผิดชอบงานราชการประจำทั่วไปของกระทรวง และเป็นผู้บังคับบัญชาข้าราชการในส่วนราชการของกระทรวงรองจากรัฐมนตรี",
  "options": [
   "อธิบดี",
   "ผู้ตรวจราชการกระทรวง",
   "ปลัดกระทรวง",
   "เลขานุการรัฐมนตรี"
  ],
  "answer": 2,
  "explanation": "มาตรา 21 ปลัดกระทรวงเป็นผู้บังคับบัญชาข้าราชการรองจากรัฐมนตรี",
  "shortcut": ""
 },
 {
  "id": "ex3_7-43",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ในจังหวัดหนึ่ง ให้มี \"คณะกรมการจังหวัด\" เพื่อทำหน้าที่เป็นที่ปรึกษาของผู้ว่าราชการจังหวัดในการบริหารราชการแผ่นดินในจังหวัด โดยมีใครเป็นประธาน",
  "options": [
   "ปลัดจังหวัด",
   "นายอำเภอเมือง",
   "ผู้ว่าราชการจังหวัด",
   "นายกองค์การบริหารส่วนจังหวัด"
  ],
  "answer": 2,
  "explanation": "มาตรา 53 ผู้ว่าราชการจังหวัดเป็นประธานคณะกรมการจังหวัด",
  "shortcut": ""
 },
 {
  "id": "ex3_7-44",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ผู้บังคับบัญชาข้าราชการในอำเภอ และรับผิดชอบในการบริหารราชการของอำเภอคือใคร",
  "options": [
   "ผู้ว่าราชการจังหวัด",
   "กำนัน",
   "นายอำเภอ",
   "ปลัดอำเภอ"
  ],
  "answer": 2,
  "explanation": "มาตรา 62 นายอำเภอเป็นผู้บังคับบัญชาข้าราชการในอำเภอ",
  "shortcut": ""
 },
 {
  "id": "ex3_7-45",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในการปฏิบัติภารกิจของส่วนราชการ ต้องจัดทำคำรับรองการปฏิบัติราชการเพื่อแสดงถึงความมุ่งมั่นในการปฏิบัติงานให้เกิดผลสัมฤทธิ์ โดยต้องมีการประเมินผลการปฏิบัติราชการอย่างน้อยปีละกี่ครั้ง",
  "options": [
   "1 ครั้ง",
   "4 ครั้ง",
   "2 ครั้ง",
   "3 ครั้ง"
  ],
  "answer": 2,
  "explanation": "ตามหลักเกณฑ์การประเมินผลการปฏิบัติราชการ (รอบ 6 เดือน และรอบ 12 เดือน)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-46",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "การจัดซื้อจัดจ้างของส่วนราชการต้องดำเนินการโดยเปิดเผยและเที่ยงธรรม โดยคำนึงถึงประโยชน์และผลเสียทางสังคม ภาระต่อประชาชน คุณภาพ วัตถุประสงค์ที่จะใช้ ราคา และสิ่งใด",
  "options": [
   "ความสะดวกของเจ้าหน้าที่จัดซื้อเพียงอย่างเดียว",
   "ประโยชน์ระยะยาวของส่วนราชการที่จะได้รับ",
   "ความสนิทสนมกับผู้ขาย",
   "การใช้งบประมาณให้หมดโดยเร็วที่สุด"
  ],
  "answer": 1,
  "explanation": "มาตรา 23",
  "shortcut": ""
 },
 {
  "id": "ex3_7-47",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในกรณีที่ส่วนราชการมีข้อขัดแย้งหรือปัญหาในการปฏิบัติงานร่วมกันระหว่างส่วนราชการ หน่วยงานใดมีหน้าที่ประสานงานและแก้ไขปัญหาเพื่อให้การบริหารราชการเกิดประสิทธิภาพ",
  "options": [
   "สำนักงาน ก.พ.ร. (หรือคณะรัฐมนตรี/นายกรัฐมนตรีตามลำดับ)",
   "กรมบังคับคดี",
   "ศาลยุติธรรม",
   "สำนักงานตรวจเงินแผ่นดิน"
  ],
  "answer": 0,
  "explanation": "ตามอำนาจหน้าที่การพัฒนาระบบราชการ",
  "shortcut": ""
 },
 {
  "id": "ex3_7-48",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "ในการพิจารณาทางปกครอง คู่กรณีมีสิทธินำทนายความหรือที่ปรึกษาของตนเข้ามาในการพิจารณาทางปกครองได้หรือไม่",
  "options": [
   "ได้",
   "ไม่ได้ในทุกกรณี",
   "ได้เฉพาะผู้ที่เป็นข้าราชการ",
   "ได้เฉพาะคดีที่มีทุนทรัพย์เกิน 1 ล้านบาท"
  ],
  "answer": 0,
  "explanation": "มาตรา 23 คู่กรณีมีสิทธินำทนายความหรือที่ปรึกษาเข้ามาในการพิจารณาทางปกครองได้",
  "shortcut": ""
 },
 {
  "id": "ex3_7-49",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "คำสั่งทางปกครองที่อาจอุทธรณ์หรือโต้แย้งต่อไปได้ เจ้าหน้าที่ผู้ทำคำสั่งต้องระบุสิ่งใดไว้ในคำสั่งทางปกครองด้วยเสมอ",
  "options": [
   "อัตราค่าธรรมเนียมศาลฎีกา",
   "กรณีที่อาจยื่นอุทธรณ์หรือโต้แย้ง การยื่นต่อเจ้าหน้าที่ผู้ใด และระยะเวลาสำหรับการยื่นอุทธรณ์หรือโต้แย้งนั้น",
   "ประวัติการทำงานของผู้ทำคำสั่ง",
   "รายชื่อพยานบุคคลทั้งหมดในหน่วยงาน"
  ],
  "answer": 1,
  "explanation": "มาตรา 40",
  "shortcut": ""
 },
 {
  "id": "ex3_7-50",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "หากเจ้าหน้าที่ผู้ทำคำสั่งทางปกครอง \"มิได้\" แจ้งสิทธิและระยะเวลาการอุทธรณ์ไว้ในคำสั่งทางปกครอง ระยะเวลาสำหรับการยื่นอุทธรณ์จะขยายออกไปเป็นกี่ปีนับแต่วันที่ได้รับแจ้งคำสั่ง",
  "options": [
   "2 ปี",
   "1 ปี",
   "5 ปี",
   "3 ปี"
  ],
  "answer": 1,
  "explanation": "มาตรา 40 วรรคสอง หากเจ้าหน้าที่ไม่แจ้งสิทธิและระยะเวลาอุทธรณ์ ให้ขยายเวลาอุทธรณ์เป็น 1 ปีนับแต่วันที่ได้รับแจ้ง",
  "shortcut": ""
 },
 {
  "id": "ex3_7-51",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ในกรณีที่เจ้าหน้าที่กระทำละเมิดในการปฏิบัติหน้าที่และหน่วยงานของรัฐได้ชดใช้ค่าสินไหมทดแทนให้ผู้เสียหายไปแล้ว หากเจ้าหน้าที่ผู้กระทำละเมิดเป็นลูกจ้างชั่วคราวของส่วนราชการ หน่วยงานของรัฐมีสิทธิไล่เบี้ยได้หรือไม่",
  "options": [
   "ไม่ได้ เพราะไม่ได้เป็นข้าราชการประจำ",
   "ได้ หากลูกจ้างผู้นั้นกระทำโดยจงใจหรือประมาทเลินเล่ออย่างร้ายแรง (เพราะถือเป็น \"เจ้าหน้าที่\" ตามนิยามกฎหมาย)",
   "ต้องให้กรมแรงงานเป็นผู้ฟ้องแทน",
   "ได้ทุกกรณีแม้ประมาทธรรมดา"
  ],
  "answer": 1,
  "explanation": "มาตรา 4 และมาตรา 8",
  "shortcut": ""
 },
 {
  "id": "ex3_7-52",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "กรณีที่หน่วยงานของรัฐต้องรับผิดชดใช้ค่าสินไหมทดแทนเพื่อการละเมิดของเจ้าหน้าที่ แต่หน่วยงานของรัฐปฏิเสธไม่ยอมจ่าย ผู้เสียหายต้องยื่นฟ้องหน่วยงานของรัฐต่อศาลใด",
  "options": [
   "ศาลปกครอง (หากเป็นละเมิดอันเกิดจากการใช้อำนาจทางปกครองหรือปฏิบัติหน้าที่ทางปกครอง) หรือศาลยุติธรรมตามลักษณะคดี",
   "ศาลรัฐธรรมนูญ",
   "ศาลฎีกาแผนกคดีอาญาของผู้ดำรงตำแหน่งทางการเมือง",
   "ศาลทหาร"
  ],
  "answer": 0,
  "explanation": "ตามเขตอำนาจศาล",
  "shortcut": ""
 },
 {
  "id": "ex3_7-53",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ข้อใดคือวัตถุประสงค์หลักของการตรา พ.ร.บ. ความรับผิดทางละเมิดของเจ้าหน้าที่ พ.ศ. 2539",
  "options": [
   "เพื่อลงโทษจำคุกเจ้าหน้าที่ที่ทำงานผิดพลาด",
   "เพื่อลดงบประมาณแผ่นดิน",
   "เพื่อให้ความเป็นธรรมแก่เจ้าหน้าที่ที่ปฏิบัติหน้าที่โดยสุจริต ไม่ต้องรับผิดชดใช้ค่าเสียหายเต็มจำนวนในกรณีประมาทธรรมดา และให้ผู้เสียหายได้รับชดใช้จากหน่วยงานของรัฐที่มั่นคง",
   "เพื่อยกเว้นความรับผิดให้แก่รัฐในทุกกรณี"
  ],
  "answer": 2,
  "explanation": "เหตุผลท้าย พ.ร.บ. ความรับผิดทางละเมิดฯ",
  "shortcut": ""
 },
 {
  "id": "ex3_7-54",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ใครเป็นผู้ออกระเบียบหรือหลักเกณฑ์เกี่ยวกับการประเมินผลการปฏิบัติตามประมวลจริยธรรมของเจ้าหน้าที่ของรัฐในหน่วยงานของรัฐ",
  "options": [
   "สำนักงานตรวจเงินแผ่นดิน",
   "สำนักงบประมาณ",
   "องค์กรกลางบริหารงานบุคคลหรือผู้บังคับบัญชาของหน่วยงานของรัฐนั้นตามแนวทางที่ ก.ม.จ. กำหนด",
   "กระทรวงการคลัง"
  ],
  "answer": 2,
  "explanation": "มาตรา 7",
  "shortcut": ""
 },
 {
  "id": "ex3_7-55",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "มาตรฐานทางจริยธรรมข้อใดที่เน้นย้ำให้ข้าราชการต้องไม่นำทรัพย์สินของทางราชการไปใช้เพื่อประโยชน์ส่วนตน",
  "options": [
   "ปฏิบัติหน้าที่อย่างเป็นธรรมและไม่เลือกปฏิบัติ",
   "ยึดมั่นในสถาบันหลักของประเทศ",
   "ซื่อสัตย์สุจริต มีจิตสำนึกที่ดี และรับผิดชอบต่อหน้าที่ (และคิดถึงประโยชน์ส่วนรวมมากกว่าประโยชน์ส่วนตัว)",
   "มุ่งผลสัมฤทธิ์ของงาน"
  ],
  "answer": 2,
  "explanation": "มาตรา 5 (2) และ (4)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-56",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ในคณะกรรมการมาตรฐานทางจริยธรรม (ก.ม.จ.) นอกจากนายกรัฐมนตรีเป็นประธาน และผู้แทนองค์กรกลางบริหารงานบุคคลต่างๆ แล้ว ยังมีกรรมการผู้ทรงคุณวุฒิซึ่งคณะรัฐมนตรีแต่งตั้งจำนวนกี่คน",
  "options": [
   "ไม่เกิน 5 คน",
   "ไม่เกิน 10 คน",
   "ไม่เกิน 3 คน",
   "ไม่เกิน 7 คน"
  ],
  "answer": 0,
  "explanation": "มาตรา 9 (4) กรรมการผู้ทรงคุณวุฒิซึ่งคณะรัฐมนตรีแต่งตั้งจำนวนไม่เกิน 5 คน",
  "shortcut": ""
 },
 {
  "id": "ex3_7-57",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดเป็นเจ้าพนักงาน มีหน้าที่ในการไปรษณีย์ โทรเลข หรือโทรศัพท์ กระทำการเปิดหรือยอมให้ผู้อื่นเปิดจดหมายหรือสิ่งอื่นที่ส่งทางไปรษณีย์โดยมิชอบ มีความผิดตามมาตราใด",
  "options": [
   "มาตรา 157",
   "มาตรา 163",
   "มาตรา 164",
   "มาตรา 165"
  ],
  "answer": 1,
  "explanation": "เจ้าพนักงานในการไปรษณีย์ โทรเลข หรือโทรศัพท์ เปิดหรือยอมให้ผู้อื่นเปิดจดหมายโดยมิชอบ",
  "shortcut": ""
 },
 {
  "id": "ex3_7-58",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานผู้มีหน้าที่ปฏิบัติการให้เป็นไปตามกฎหมายหรือคำสั่งซึ่งได้สั่งเพื่อบังคับการให้เป็นไปตามกฎหมาย ป้องกันหรือขัดขวางมิให้การเป็นไปตามกฎหมายหรือคำสั่งนั้น (มาตรา 154) หากกระทำโดยมีอาวุธหรือร่วมกระทำตั้งแต่ 3 คนขึ้นไป โทษจะหนักขึ้นหรือไม่",
  "options": [
   "หนักขึ้น (เป็นเหตุฉกรรจ์ตามกฎหมายอาญาในหมวดความผิดต่อเจ้าพนักงาน/ตำแหน่งหน้าที่)",
   "เปลี่ยนเป็นโทษปรับสถานเดียว",
   "ไม่หนักขึ้น โทษเท่าเดิม",
   "ได้รับการยกเว้นโทษ"
  ],
  "answer": 0,
  "explanation": "เป็นเหตุฉกรรจ์ตามกฎหมายอาญาในความผิดต่อตำแหน่งหน้าที่ราชการ",
  "shortcut": ""
 },
 {
  "id": "ex3_7-59",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดเป็นเจ้าพนักงาน มีหน้าที่จัดการหรือดูแลกิจการใด เข้ามีส่วนได้เสียเพื่อประโยชน์สำหรับตนเองหรือผู้อื่นเนื่องด้วยกิจการนั้น (มาตรา 152) ข้อใดเข้าข่ายความผิดนี้ชัดเจนที่สุด",
  "options": [
   "ผู้อำนวยการกองพัสดุแอบเป็นหุ้นส่วนในบริษัทที่เข้าประมูลงานจัดซื้อคอมพิวเตอร์ของกองตนเอง",
   "หัวหน้าฝ่ายมอบหมายงานให้ลูกน้องทำตามตำแหน่งหน้าที่",
   "ข้าราชการซื้อสลากกินแบ่งรัฐบาลในวันหยุด",
   "เจ้าหน้าที่ลาพักร้อนไปต่างประเทศ"
  ],
  "answer": 0,
  "explanation": "ตรงองค์ประกอบเข้ามีส่วนได้เสียในกิจการที่ตนมีหน้าที่จัดการดูแล (มาตรา 152)",
  "shortcut": ""
 },
 {
  "id": "ex3_7-60",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานมีหน้าที่ซื้อ ทำ จัดการหรือรักษาทรัพย์ใด เบียดบังทรัพย์นั้นเป็นของตน หรือเป็นของผู้อื่นโดยทุจริต (มาตรา 147) ข้อใดคือองค์ประกอบสำคัญที่ทำให้ต่างจากความผิดฐานลักทรัพย์ทั่วไป",
  "options": [
   "ผู้กระทำต้องเป็น \"เจ้าพนักงาน\" และ \"มีหน้าที่\" ซื้อ ทำ จัดการ หรือรักษาทรัพย์นั้นอยู่ในครอบครอง",
   "ต้องมีอาวุธปืนติดตัวขณะกระทำผิด",
   "ทรัพย์นั้นต้องมีมูลค่าเกิน 1 ล้านบาทเท่านั้น",
   "ต้องกระทำในเวลากลางคืนเท่านั้น"
  ],
  "answer": 0,
  "explanation": "องค์ประกอบความผิดตามมาตรา 147",
  "shortcut": ""
 },
 {
  "id": "ex3_8-1",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "11, 23, 47, 95, 191, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "385",
   "382",
   "383",
   "381"
  ],
  "answer": 2,
  "explanation": "คูณ 2 แล้วบวก 1 ($191 \\times 2 + 1 = 383$)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-2",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 6, 18, 54, 162, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "486",
   "648",
   "540",
   "324"
  ],
  "answer": 0,
  "explanation": "คูณ 3 ทุกพจน์ ($162 \\times 3 = 486$)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-3",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "3, 4, 8, 17, 33, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "65",
   "54",
   "58",
   "49"
  ],
  "answer": 2,
  "explanation": "ผลต่างเพิ่มด้วยเลขยกกำลังสอง ($+1^2, +2^2, +3^2, +4^2 \\rightarrow 33 + 5^2 = 33 + 25 = 58$)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-4",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "15, 30, 10, 20, 5, 10, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "20",
   "2.5",
   "5",
   "0"
  ],
  "answer": 1,
  "explanation": "สลับคูณ 2 และหาร 3 ($\\times2, \\div3, \\times2, \\div4 \\text{ หรือ } \\div2 \\rightarrow 15\\times2=30, 30\\div3=10, 10\\times2=20, 20\\div4=5, 5\\times2=10 \\rightarrow 10\\div4 = 2.5$ หรือมองเป็นชุดคู่/คี่)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-5",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{1}{3}, \\frac{4}{7}, \\frac{11}{18}, \\frac{29}{47}, ...$ ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{58}{94}$",
   "$\\frac{76}{110}$",
   "$\\frac{65}{123}$",
   "$\\frac{76}{123}$"
  ],
  "answer": 3,
  "explanation": "เศษตัวถัดไป = เศษ + ส่วน ($29+47=76$), ส่วนตัวถัดไป = ส่วน + เศษตัวใหม่ ($47+76=123$)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-6",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $D < G$\nข้อสรุปที่ 2: $H > E$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 0,
  "explanation": "เชื่อมได้ $D \\le E < F = G < H$ ดังนั้น $D < G$ (จริง) และ $H > E$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $D \\le E < F = G$ และ $H > F$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_8-7",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $D = H$\nข้อสรุปที่ 2: $G \\ge H$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 1,
  "explanation": "จาก $D < H$ ทำให้ $D = H$ (เท็จ) และ $G < H$ ทำให้ $G \\ge H$ (เท็จ)",
  "shortcut": "",
  "passage": "กำหนดให้ $D \\le E < F = G$ และ $H > F$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_8-8",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $D = E$\nข้อสรุปที่ 2: $H > D$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $D \\le E$ (ไม่แน่ชัด) | ข้อ 2: $H > D$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $D \\le E < F = G$ และ $H > F$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_8-9",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ถังน้ำทรงสี่เหลี่ยมมุมฉาก กว้าง 2 เมตร ยาว 3 เมตร สูง 1.5 เมตร จะสามารถบรรจุน้ำได้ทั้งหมดกี่ลูกบาศก์เมตร",
  "options": [
   "9 ลูกบาศก์เมตร",
   "12 ลูกบาศก์เมตร",
   "7.5 ลูกบาศก์เมตร",
   "6 ลูกบาศก์เมตร"
  ],
  "answer": 0,
  "explanation": "ปริมาตร $= \\text{กว้าง} \\times \\text{ยาว} \\times \\text{สูง} = 2 \\times 3 \\times 1.5 = 9$ ลูกบาศก์เมตร",
  "shortcut": ""
 },
 {
  "id": "ex3_8-10",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "มีหนังสือคณิตศาสตร์ 3 เล่มต่างกัน และหนังสือภาษาอังกฤษ 2 เล่มต่างกัน ต้องการนำมาวางเรียงบนชั้นหนังสือเป็นแถวตรง โดยให้หนังสือวิชาเดียวกันอยู่ติดกันเสมอ จะจัดเรียงได้ทั้งหมดกี่วิธี",
  "options": [
   "120 วิธี",
   "24 วิธี",
   "48 วิธี",
   "12 วิธี"
  ],
  "answer": 1,
  "explanation": "มัดรวม 2 กลุ่ม (สลับกลุ่มได้ $2! = 2$ วิธี) $\\times$ สลับในกลุ่มคณิต ($3! = 6$ วิธี) $\\times$ สลับในกลุ่มอังกฤษ ($2! = 2$ วิธี) $= 2 \\times 6 \\times 2 = 24$ วิธี",
  "shortcut": ""
 },
 {
  "id": "ex3_8-11",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "พ่อค้าซื้อผลไม้มา 100 กิโลกรัม ราคา 2,000 บาท เน่าเสียไป 20 กิโลกรัม ที่เหลือนำมาขายกิโลกรัมละ 30 บาท พ่อค้าจะได้กำไรหรือขาดทุนกี่เปอร์เซ็นต์",
  "options": [
   "กำไร 20%",
   "เท่าทุน",
   "ขาดทุน 10%",
   "กำไร 10%"
  ],
  "answer": 0,
  "explanation": "เหลือผลไม้ดี $= 100 - 20 = 80$ กก. $\\rightarrow$ ขายได้เงิน $= 80 \\times 30 = 2,400$ บาท | กำไร $= 2,400 - 2,000 = 400$ บาท $\\rightarrow$ คิดเป็น $\\frac{400}{2,000} \\times 100 = 20\\%$",
  "shortcut": ""
 },
 {
  "id": "ex3_8-12",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "อายุของ ก. และ ข. รวมกันได้ 50 ปี เมื่อ 5 ปีที่แล้ว ก. มีอายุเป็น 3 เท่าของ ข. ปัจจุบัน ก. มีอายุกี่ปี",
  "options": [
   "30 ปี",
   "35 ปี",
   "40 ปี",
   "45 ปี"
  ],
  "answer": 1,
  "explanation": "เมื่อ 5 ปีก่อน อายุรวมกัน $= 50 - 10 = 40$ ปี (แบ่งเป็น ก. 3 ส่วน, ข. 1 ส่วน รวม 4 ส่วน = 40 ปี $\\rightarrow$ 1 ส่วน = 10 ปี) ดังนั้น 5 ปีก่อน ก. อายุ 30 ปี ปัจจุบัน ก. อายุ $= 30 + 5 = 35$ ปี",
  "shortcut": ""
 },
 {
  "id": "ex3_8-13",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "น้ำมัน : รถยนต์ :: แบตเตอรี่ : ?",
  "options": [
   "หน้าจอ",
   "โทรศัพท์มือถือ",
   "สายชาร์จ",
   "ไฟฟ้า"
  ],
  "answer": 1,
  "explanation": "แหล่งพลังงาน : อุปกรณ์ที่ใช้พลังงานนั้นขับเคลื่อน",
  "shortcut": ""
 },
 {
  "id": "ex3_8-14",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "ตัดไม้ : น้ำท่วม :: ? : ?",
  "options": [
   "ปลูกป่า : อากาศบริสุทธิ์",
   "ออกกำลังกาย : สุขภาพดี",
   "อ่านหนังสือ : ความรู้",
   "ทิ้งขยะลงคลอง : น้ำเน่าเสีย"
  ],
  "answer": 3,
  "explanation": "การกระทำทำลายสิ่งแวดล้อม : ผลเสียที่ตามมา (ข้ออื่นเป็นผลดีทั้งหมด)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-15",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "เหตุ: 1. ข้าราชการบรรจุใหม่ทุกคนต้องผ่านการทดลองปฏิบัติหน้าที่ 2. นายเอกเป็นข้าราชการบรรจุใหม่ ข้อสรุปใดถูกต้อง",
  "options": [
   "นายเอกผ่านการทดลองปฏิบัติหน้าที่แล้ว",
   "นายเอกต้องผ่านการทดลองปฏิบัติหน้าที่",
   "นายเอกถูกยกเว้นไม่ต้องทดลองปฏิบัติหน้าที่",
   "ผู้ที่ผ่านการทดลองปฏิบัติหน้าที่ทุกคนคือข้าราชการบรรจุใหม่"
  ],
  "answer": 1,
  "explanation": "ตรงตามเหตุข้อ 1 และ 2 (หมายเหตุ: ข้อ ข. ระบุ \"นายเอกต้องผ่านการทดลองปฏิบัติหน้าที่\" เป็นข้อสรุปที่ถูกต้องตามเหตุ)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-16",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "จงเรียงลำดับข้อความต่อไปนี้ให้ถูกต้อง\n(1) จึงช่วยให้การบริการประชาชนมีความสะดวกรวดเร็วมากยิ่งขึ้น\n(2) การนำระบบดิจิทัลเข้ามาปรับใช้ในหน่วยงานภาครัฐ\n(3) ลดขั้นตอนการทำงานที่ซ้ำซ้อนและประหยัดทรัพยากรกระดาษ\n(4) เป็นการยกระดับประสิทธิภาพการบริหารงานสมัยใหม่",
  "options": [
   "(2) - (3) - (4) - (1)",
   "(4) - (2) - (1) - (3)",
   "(1) - (3) - (2) - (4)",
   "(2) - (4) - (3) - (1)"
  ],
  "answer": 3,
  "explanation": "ประธาน (2) + กริยา (4) + ขยาย (3) + สรุปผลสุดท้ายด้วย \"จึง\" (1)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-17",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "คำในข้อใดเขียนสะกดคำได้ถูกต้องทุกคำ",
  "options": [
   "กังวาล, สังเกต, ปรากฏการณ์",
   "กังวาน, สังเกต, ปรากฎการณ์",
   "กังวาน, สังเกตุ, ปรากฏการณ์",
   "กังวาน, สังเกต, ปรากฏการณ์"
  ],
  "answer": 3,
  "explanation": "กังวาน (น.หนู), สังเกต (ไม่มีสระอุ), ปรากฏการณ์ (ฎ.ชฎา)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-18",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้คำราชาศัพท์ได้ถูกต้อง",
  "options": [
   "พระเจ้าวรวงศ์เธอฯ ทรงพระราชทานสิ่งของ",
   "สมเด็จพระสังฆราชทรงเสด็จไปทรงเป็นประธาน",
   "พระบาทสมเด็จพระเจ้าอยู่หัวเสด็จพระราชดำเนินไปทรงเปิดอาคาร",
   "สมเด็จพระเจ้าลูกเธอฯ ทรงมีพระดำรัส"
  ],
  "answer": 2,
  "explanation": "ใช้ \"เสด็จพระราชดำเนิน\" (ไม่มีทรงนำหน้า) และ \"ทรงเปิด\" ถูกต้อง",
  "shortcut": ""
 },
 {
  "id": "ex3_8-19",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดเป็นประโยคที่กำกวม (ตีความได้หลายความหมาย)",
  "options": [
   "นักเรียนทุกคนตั้งใจฟังครูอธิบายบทเรียน",
   "ฉันเห็นคนขับรถของท่านผู้ว่าฯ เมื่อเช้านี้",
   "พ่อค้าขายผลไม้สดในตลาดนัดทุกวัน",
   "ตำรวจจับขโมยที่กำลังปีนรั้วบ้าน"
  ],
  "answer": 1,
  "explanation": "ตีความได้ 2 แบบ คือ 1) ฉันเห็นคนที่เป็นพนักงานขับรถของท่านผู้ว่าฯ หรือ 2) ฉันเห็นคนกำลังขับรถยนต์ของท่านผู้ว่าฯ",
  "shortcut": ""
 },
 {
  "id": "ex3_8-20",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "สำนวนใดหมายถึง \"ทำคุณบูชาโทษ หรือช่วยเหลือคนที่ไม่รู้จักบุญคุณแล้วกลับมาทำร้ายเราภายหลัง\"",
  "options": [
   "สีซอให้ควายฟัง",
   "ขิงก็ราข่าก็แรง",
   "เข็นครกขึ้นภูเขา",
   "ชาวนากับงูเห่า / เลี้ยงลูกเสือลูกจระเข้"
  ],
  "answer": 3,
  "explanation": "หมายถึง เลี้ยงดูหรือช่วยเหลือคนชั่ว/คนเนรคุณ ซึ่งจะกลับมาทำร้ายผู้มีพระคุณในภายหลัง",
  "shortcut": ""
 },
 {
  "id": "ex3_8-21",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Would you like to leave a message for Mr. Somsak?\"\nB: \"________________. Please tell him that Wichai called.\"",
  "options": [
   "Not at all",
   "Never mind",
   "No, thank you",
   "Yes, please"
  ],
  "answer": 3,
  "explanation": "ตอบรับว่าจะฝากข้อความ (\"ได้เลยครับ กรุณาบอกเขาด้วยว่าวิชัยโทรมา\")",
  "shortcut": ""
 },
 {
  "id": "ex3_8-22",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I’m really sorry for breaking your coffee mug.\"\nB: \"________________. It was an old one anyway.\"",
  "options": [
   "Congratulations",
   "Help yourself",
   "You’re welcome",
   "Don’t worry about it"
  ],
  "answer": 3,
  "explanation": "ตอบรับคำขอโทษ (\"ไม่เป็นไรเลย มันเป็นแก้วใบเก่าอยู่แล้ว\")",
  "shortcut": ""
 },
 {
  "id": "ex3_8-23",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"How often do you have department meetings?\"\nB: \"________________.\"",
  "options": [
   "With all team leaders",
   "Once a week, on Mondays",
   "In the main conference room",
   "For about two hours"
  ],
  "answer": 1,
  "explanation": "ถามความถี่ (\"How often\") ตอบว่า สัปดาห์ละครั้ง ทุกวันจันทร์",
  "shortcut": ""
 },
 {
  "id": "ex3_8-24",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I passed the civil service examination!\"\nB: \"________________! Let’s celebrate.\"",
  "options": [
   "Take care",
   "Good luck",
   "How wonderful",
   "That’s terrible"
  ],
  "answer": 2,
  "explanation": "แสดงความยินดีอย่างยิ่ง (\"วิเศษไปเลย! มาฉลองกันเถอะ\")",
  "shortcut": ""
 },
 {
  "id": "ex3_8-25",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Do you mind if I borrow your pen for a second?\"\nB: \"________________. Here it is.\"",
  "options": [
   "Not at all",
   "Yes, please don’t",
   "I’m afraid you can’t",
   "Yes, I do"
  ],
  "answer": 0,
  "explanation": "ถาม \"Do you mind...\" ถ้าอนุญาตต้องตอบปฏิเสธว่าไม่รังเกียจ (\"Not at all\")",
  "shortcut": ""
 },
 {
  "id": "ex3_8-26",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Three hours ________ not enough time to complete this comprehensive audit.",
  "options": [
   "were",
   "are",
   "have been",
   "is"
  ],
  "answer": 3,
  "explanation": "ระยะเวลาที่เป็นก้อนเดียว (Three hours) ใช้กริยาเอกพจน์เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_8-27",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The new office building ________ by the end of next year.",
  "options": [
   "will have been completed",
   "will be completed",
   "completed",
   "will complete"
  ],
  "answer": 0,
  "explanation": "มีคำว่า \"by the end of next year\" และอาคาร \"ถูกสร้างเสร็จ\" ใช้ Future Perfect Passive",
  "shortcut": ""
 },
 {
  "id": "ex3_8-28",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "We look forward to ________ your positive response soon.",
  "options": [
   "receiving",
   "received",
   "receives",
   "receive"
  ],
  "answer": 0,
  "explanation": "สำนวน look forward to + V.ing เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_8-29",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "________ his lack of experience, he performed exceptionally well during the interview.",
  "options": [
   "Because",
   "Despite",
   "Since",
   "Although"
  ],
  "answer": 1,
  "explanation": "ความหมายขัดแย้งและตามด้วยกลุ่มคำนาม (\"his lack of experience\")",
  "shortcut": ""
 },
 {
  "id": "ex3_8-30",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "If I ________ you, I would double-check all the figures before submitting the budget.",
  "options": [
   "was",
   "were",
   "had been",
   "am"
  ],
  "answer": 1,
  "explanation": "If-Clause Type 2 ใช้ \"were\" กับประธานทุกตัวในประโยคสมมติ",
  "shortcut": ""
 },
 {
  "id": "ex3_8-31",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Neither the applicants nor the interviewer ________ aware of the schedule change.",
  "options": [
   "have been",
   "are",
   "were",
   "was"
  ],
  "answer": 3,
  "explanation": "Neither A nor B ผันกริยาตามประธานตัวหลัง (the interviewer = เอกพจน์)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-32",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The more you practice, the ________ you will become at solving analytical problems.",
  "options": [
   "best",
   "well",
   "better",
   "good"
  ],
  "answer": 2,
  "explanation": "โครงสร้างเปรียบเทียบคู่ขนาน The + ขั้นกว่า..., the + ขั้นกว่า...",
  "shortcut": ""
 },
 {
  "id": "ex3_8-33",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "It is vital that the confidential report ________ leaked to the media.",
  "options": [
   "was not",
   "not being",
   "is not",
   "not be"
  ],
  "answer": 3,
  "explanation": "โครงสร้าง Subjunctive ปฏิเสธ: It is vital that + S. + not + V.inf (be)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-34",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The ministry is implementing strict measures to ________ unnecessary spending.",
  "options": [
   "encourage",
   "boost",
   "expand",
   "curb"
  ],
  "answer": 3,
  "explanation": "curb = ควบคุม, ยับยั้ง, ลดทอน (การใช้จ่ายที่ไม่จำเป็น)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-35",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The applicant’s qualifications are fully ________ with the job requirements.",
  "options": [
   "reluctant",
   "deficient",
   "obsolete",
   "compatible"
  ],
  "answer": 3,
  "explanation": "compatible with = สอดคล้อง/เข้ากันได้กับคุณสมบัติที่ต้องการ",
  "shortcut": ""
 },
 {
  "id": "ex3_8-36",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "All government agencies must ________ to the principles of good governance.",
  "options": [
   "violate",
   "neglect",
   "oppose",
   "adhere"
  ],
  "answer": 3,
  "explanation": "adhere to = ยึดมั่นและปฏิบัติตามหลักการ",
  "shortcut": ""
 },
 {
  "id": "ex3_8-37",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The sudden resignation of the director caused ________ disruption to the ongoing project.",
  "options": [
   "minor",
   "considerable",
   "trivial",
   "negligible"
  ],
  "answer": 1,
  "explanation": "considerable = อย่างมาก, อย่างมีนัยสำคัญ",
  "shortcut": ""
 },
 {
  "id": "ex3_8-38",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "What is the main purpose of the mobile service units?",
  "options": [
   "To close down existing district offices",
   "To bring essential government services directly to rural residents",
   "To recruit new civil servants in rural areas",
   "To collect taxes from remote villages"
  ],
  "answer": 1,
  "explanation": "ตรงกับเนื้อหาในบทความ",
  "shortcut": "",
  "passage": "\"To improve public service delivery, the Department of Provincial Administration has introduced mobile service units that travel to remote villages once a month. These units provide essential services such as ID card renewals, household registration updates, and birth certificate issuance, saving rural residents the time and expense of traveling to district offices.\""
 },
 {
  "id": "ex3_8-39",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "How often do the mobile units visit remote villages?",
  "options": [
   "Once a month",
   "Twice a year",
   "Every day",
   "Every week"
  ],
  "answer": 0,
  "explanation": "ระบุในประโยคแรก (\"travel to remote villages once a month\")",
  "shortcut": "",
  "passage": "\"To improve public service delivery, the Department of Provincial Administration has introduced mobile service units that travel to remote villages once a month. These units provide essential services such as ID card renewals, household registration updates, and birth certificate issuance, saving rural residents the time and expense of traveling to district offices.\""
 },
 {
  "id": "ex3_8-40",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "Which of the following services is NOT mentioned in the passage?",
  "options": [
   "Updating household registrations",
   "Issuing birth certificates",
   "Issuing driver’s licenses",
   "Renewing identification cards"
  ],
  "answer": 2,
  "explanation": "ไม่ได้กล่าวถึงการทำใบขับขี่ในบทความ",
  "shortcut": "",
  "passage": "\"To improve public service delivery, the Department of Provincial Administration has introduced mobile service units that travel to remote villages once a month. These units provide essential services such as ID card renewals, household registration updates, and birth certificate issuance, saving rural residents the time and expense of traveling to district offices.\""
 },
 {
  "id": "ex3_8-41",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การจัดระเบียบบริหารราชการในสำนักนายกรัฐมนตรี ให้มีใครเป็นผู้บังคับบัญชาข้าราชการและรับผิดชอบในการปฏิบัติราชการ",
  "options": [
   "เลขาธิการนายกรัฐมนตรี",
   "ปลัดสำนักนายกรัฐมนตรี",
   "รัฐมนตรีประจำสำนักนายกรัฐมนตรี",
   "นายกรัฐมนตรี"
  ],
  "answer": 3,
  "explanation": "มาตรา 10 นายกรัฐมนตรีเป็นผู้บังคับบัญชาข้าราชการในสำนักนายกรัฐมนตรี",
  "shortcut": ""
 },
 {
  "id": "ex3_8-42",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การยุบเลิก \"จังหวัด\" ต้องตราเป็นกฎหมายประเภทใด",
  "options": [
   "กฎกระทรวง",
   "พระราชกฤษฎีกา",
   "ประกาศกระทรวงมหาดไทย",
   "พระราชบัญญัติ"
  ],
  "answer": 3,
  "explanation": "มาตรา 52 การตั้ง ยุบ และเปลี่ยนแปลงเขตจังหวัด ให้ตราเป็นพระราชบัญญัติ",
  "shortcut": ""
 },
 {
  "id": "ex3_8-43",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ข้อใดคือลำดับการบังคับบัญชาที่ถูกต้องในราชการบริหารส่วนภูมิภาค",
  "options": [
   "ปลัดกระทรวงมหาดไทย $\\rightarrow$ นายอำเภอ $\\rightarrow$ ผู้ว่าราชการจังหวัด",
   "รัฐมนตรีว่าการกระทรวงมหาดไทย $\\rightarrow$ นายอำเภอ $\\rightarrow$ กำนัน",
   "ผู้ว่าราชการจังหวัด $\\rightarrow$ นายก อบจ. $\\rightarrow$ นายอำเภอ",
   "นายกรัฐมนตรี $\\rightarrow$ รัฐมนตรีว่าการกระทรวงมหาดไทย $\\rightarrow$ ปลัดกระทรวงมหาดไทย $\\rightarrow$ ผู้ว่าราชการจังหวัด $\\rightarrow$ นายอำเภอ"
  ],
  "answer": 3,
  "explanation": "ลำดับสายการบังคับบัญชาตามกฎหมาย",
  "shortcut": ""
 },
 {
  "id": "ex3_8-44",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ในการปฏิบัติหน้าที่ของผู้ว่าราชการจังหวัด กฎหมายกำหนดให้มีผู้ช่วยเหลือกี่ตำแหน่งตามกฎหมายระเบียบบริหารราชการแผ่นดิน (รองผู้ว่าราชการจังหวัด และ ปลัดจังหวัด) โดยใครเป็นผู้แต่งตั้งผู้ว่าราชการจังหวัด",
  "options": [
   "นายกองค์การบริหารส่วนจังหวัดแต่งตั้ง",
   "ประชาชนในจังหวัดเลือกตั้ง",
   "ปลัดกระทรวงมหาดไทยแต่งตั้งโดยตรง",
   "ทรงพระกรุณาโปรดเกล้าฯ แต่งตั้ง (โดยมติคณะรัฐมนตรี)"
  ],
  "answer": 3,
  "explanation": "มาตรา 54 ผู้ว่าราชการจังหวัดเป็นข้าราชการพลเรือนสามัญระดับสูง ทรงพระกรุณาโปรดเกล้าฯ แต่งตั้ง",
  "shortcut": ""
 },
 {
  "id": "ex3_8-45",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในการบริหารราชการเพื่อเกิดความคุ้มค่า (มาตรา 20) ส่วนราชการต้องจัดทำบัญชีต้นทุนในงานบริการสาธารณะแต่ละประเภทขึ้นตามหลักเกณฑ์และวิธีการที่หน่วยงานใดกำหนด",
  "options": [
   "สำนักงานตรวจเงินแผ่นดิน",
   "สำนักงาน ก.พ.ร.",
   "สำนักงบประมาณ",
   "กรมบัญชีกลาง"
  ],
  "answer": 3,
  "explanation": "มาตรา 20 ส่วนราชการต้องจัดทำบัญชีต้นทุนตามหลักเกณฑ์ที่กรมบัญชีกลางกำหนด",
  "shortcut": ""
 },
 {
  "id": "ex3_8-46",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "เมื่อส่วนราชการได้จัดให้มีการบริการประชาชน ณ จุดเดียว (ศูนย์บริการร่วม) แล้ว ส่วนราชการใดมีหน้าที่จัดทำคู่มือและประสานงานให้คำแนะนำแก่ส่วนราชการต่างๆ",
  "options": [
   "สำนักงาน ก.พ.",
   "สำนักนายกรัฐมนตรี",
   "กรมการปกครอง",
   "สำนักงาน ก.พ.ร."
  ],
  "answer": 3,
  "explanation": "มาตรา 32",
  "shortcut": ""
 },
 {
  "id": "ex3_8-47",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในกรณีที่ส่วนราชการใดต้องปฏิบัติงานร่วมกับส่วนราชการอื่น กฎหมายกำหนดให้ส่วนราชการนั้นต้องให้ความร่วมมือและสนับสนุนการปฏิบัติงานของส่วนราชการอื่น โดยคำนึงถึงสิ่งใดเป็นสำคัญ",
  "options": [
   "ผลประโยชน์ของหน่วยงานตนเองเป็นหลัก",
   "ความล่าช้าตามระเบียบขั้นตอน",
   "การโยนความรับผิดชอบให้หน่วยงานอื่น",
   "ประโยชน์ส่วนรวมของประเทศและประชาชน"
  ],
  "answer": 3,
  "explanation": "มาตรา 8",
  "shortcut": ""
 },
 {
  "id": "ex3_8-48",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "ในการพิจารณาคำขอออกคำสั่งทางปกครอง หากคำขอมีข้อบกพร่องหรือเอกสารไม่ครบถ้วน เจ้าหน้าที่ต้องดำเนินการอย่างไร",
  "options": [
   "เก็บเรื่องไว้เงียบๆ จนกว่าจะหมดอายุความ",
   "ยกคำขอทิ้งทันทีโดยไม่แจ้งให้ทราบ",
   "ปรับเงินผู้ยื่นคำขอฐานเอกสารไม่ครบ",
   "แนะนำให้ผู้ยื่นคำขอแก้ไขเพิ่มเติมหรือส่งเอกสารให้ครบถ้วนภายในระยะเวลาที่กำหนด"
  ],
  "answer": 3,
  "explanation": "มาตรา 27",
  "shortcut": ""
 },
 {
  "id": "ex3_8-49",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "คำสั่งทางปกครองที่ทำเป็นหนังสือต้องจัดให้มี \"เหตุผล\" ไว้ด้วยเสมอ เว้นแต่กรณีใด",
  "options": [
   "เป็นกรณีที่เจ้าหน้าที่ไม่ต้องการอธิบาย",
   "เป็นกรณีที่ออกคำสั่งในวันหยุดราชการ",
   "เป็นกรณีที่คู่กรณีมีฐานะยากจน",
   "เป็นกรณีที่มีผลตรงตามคำขอและไม่กระทบสิทธิและหน้าที่ของบุคคลอื่น"
  ],
  "answer": 3,
  "explanation": "มาตรา 37 (1)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-50",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "การนับระยะเวลาตาม พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง พ.ศ. 2539 หากวันสุดท้ายของระยะเวลาตรงกับวันหยุดทำการตามประเพณีหรือวันหยุดราชการประจำสัปดาห์ ให้นับวันใดเป็นวันสุดท้ายของระยะเวลา",
  "options": [
   "วันทำการก่อนหน้าวันหยุดนั้น",
   "ขยายออกไปอีก 7 วัน",
   "วันหยุดนั้นเอง",
   "วันทำการถัดจากวันหยุดนั้น"
  ],
  "answer": 3,
  "explanation": "มาตรา 64 วรรคท้าย",
  "shortcut": ""
 },
 {
  "id": "ex3_8-51",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ในกรณีที่หน่วยงานของรัฐต้องรับผิดชดใช้ค่าสินไหมทดแทนให้แก่ผู้เสียหาย เพราะเหตุเจ้าหน้าที่กระทำละเมิดในการปฏิบัติหน้าที่ หากเจ้าหน้าที่ผู้นั้นกระทำโดย \"ประมาทเลินเล่อธรรมดา\" ผลทางกฎหมายเป็นอย่างไร",
  "options": [
   "หน่วยงานของรัฐไล่เบี้ยเอาจากเจ้าหน้าที่ได้ 50%",
   "ผู้เสียหายต้องไปฟ้องเอาส่วนที่เหลือจากเจ้าหน้าที่เอง",
   "เจ้าหน้าที่ต้องถูกไล่ออกจากราชการทันที",
   "หน่วยงานของรัฐชดใช้ให้ผู้เสียหาย และไม่สามารถไล่เบี้ยเอาจากเจ้าหน้าที่ได้ (เรื่องจบที่หน่วยงานรับผิดชอบ)"
  ],
  "answer": 3,
  "explanation": "มาตรา 8",
  "shortcut": ""
 },
 {
  "id": "ex3_8-52",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "หากเจ้าหน้าที่กระทำละเมิดในการปฏิบัติหน้าที่โดย \"จงใจ\" ทำให้หน่วยงานของรัฐเสียหายโดยตรง (เช่น จงใจทำลายทรัพย์สินของราชการโดยไม่มีบุคคลภายนอกเสียหาย) หน่วยงานของรัฐมีสิทธิเรียกร้องให้เจ้าหน้าที่ชดใช้ค่าสินไหมทดแทนได้ภายในอายุความกี่ปีนับแต่วันที่หน่วยงานของรัฐรู้ถึงการละเมิดและรู้ตัวเจ้าหน้าที่ผู้จะพึงต้องใช้ค่าสินไหมทดแทน",
  "options": [
   "5 ปี",
   "2 ปี",
   "10 ปี",
   "1 ปี"
  ],
  "answer": 1,
  "explanation": "มาตรา 10 วรรคแรก กรณีเจ้าหน้าที่ทำละเมิดต่อหน่วยงานของรัฐโดยตรง อายุความ 2 ปีนับแต่วันที่รู้ถึงการละเมิดและรู้ตัวเจ้าหน้าที่",
  "shortcut": ""
 },
 {
  "id": "ex3_8-53",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ข้อใดคือหลักเกณฑ์ในการวินิจฉัยว่าเจ้าหน้าที่กระทำ \"ประมาทเลินเล่ออย่างร้ายแรง\"",
  "options": [
   "การปฏิบัติตามคำสั่งที่ชอบด้วยกฎหมายของผู้บังคับบัญชา",
   "การทำงานผิดพลาดเล็กน้อยเพียงครั้งเดียวเพราะความเหนื่อยล้า",
   "การเกิดอุบัติเหตุจากเหตุสุดวิสัยที่ไม่อาจป้องกันได้",
   "การกระทำที่ขาดความระมัดระวังอย่างยิ่ง ซึ่งบุคคลในภาวะเช่นนั้นจักต้องมีตามวิสัยและพฤติการณ์ และผู้กระทำอาจใช้ความระมัดระวังเช่นว่านั้นได้ แต่หาได้ใช้ให้เพียงพอไม่ (ผิดพลาดอย่างร้ายแรงเกินวิสัยคนทั่วไป)"
  ],
  "answer": 3,
  "explanation": "แนวคำพิพากษาศาลปกครองสูงสุดและศาลฎีกา",
  "shortcut": ""
 },
 {
  "id": "ex3_8-54",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "การจัดทำประมวลจริยธรรมของหน่วยงานของรัฐ ต้องจัดทำขึ้นโดยยึดหลักเกณฑ์ใดเป็นพื้นฐานสำคัญ",
  "options": [
   "ความต้องการของหัวหน้าหน่วยงานเพียงคนเดียว",
   "กฎระเบียบของบริษัทเอกชนต่างประเทศ",
   "ข้อบังคับของสหภาพแรงงาน",
   "มาตรฐานทางจริยธรรม 7 ประการตามมาตรา 5 แห่ง พ.ร.บ. มาตรฐานทางจริยธรรม พ.ศ. 2562"
  ],
  "answer": 3,
  "explanation": "มาตรา 6",
  "shortcut": ""
 },
 {
  "id": "ex3_8-55",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ในกรณีที่เจ้าหน้าที่ของรัฐผู้ใดมีพฤติกรรมอันเป็นการฝ่าฝืนหรือไม่ปฏิบัติตามประมวลจริยธรรม ใครมีหน้าที่ดำเนินการตรวจสอบและพิจารณาดำเนินการตามกฎหมายหรือระเบียบที่เกี่ยวข้อง",
  "options": [
   "กระทรวงยุติธรรม",
   "สำนักงานตรวจเงินแผ่นดิน",
   "ศาลรัฐธรรมนูญ",
   "ผู้บังคับบัญชาหรือองค์กรกลางบริหารงานบุคคลของหน่วยงานของรัฐนั้น"
  ],
  "answer": 3,
  "explanation": "มาตรา 7",
  "shortcut": ""
 },
 {
  "id": "ex3_8-56",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "มาตรฐานทางจริยธรรมข้อที่ 5 \"มุ่งผลสัมฤทธิ์ของงาน\" หมายความว่าอย่างไร",
  "options": [
   "ปฏิบัติงานเฉพาะเมื่อมีผู้บังคับบัญชามาตรวจ",
   "เน้นการสร้างภาพลักษณ์โดยไม่มีผลงานจริง",
   "ทำงานให้เสร็จๆ ไปโดยไม่สนใจคุณภาพ",
   "ปฏิบัติหน้าที่อย่างเต็มกำลังความสามารถ เพื่อให้เกิดผลดีและประโยชน์สูงสุดแก่ทางราชการและประชาชน"
  ],
  "answer": 3,
  "explanation": "มาตรา 5 (5)",
  "shortcut": ""
 },
 {
  "id": "ex3_8-57",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดเป็นเจ้าพนักงาน มีหน้าที่ทำเอกสาร กรอกข้อความลงในเอกสาร หรือดูแลรักษาเอกสาร กระทำการรับรองเป็นหลักฐานว่าตนได้กระทำการอย่างใดขึ้น หรือว่าอย่างใดได้กระทำต่อหน้าตนอันเป็นความเท็จ (มาตรา 162) ข้อใดคือตัวอย่างการกระทำความผิดมาตรานี้",
  "options": [
   "ข้าราชการลืมลงชื่อในสมุดลงเวลาปฏิบัติราชการ",
   "เจ้าหน้าที่ทำเอกสารราชการหล่นหายโดยไม่เจตนา",
   "ประชาชนปลอมบัตรประจำตัวประชาชนของตนเอง",
   "เจ้าพนักงานที่ดินออกโฉนดที่ดินโดยรับรองเท็จว่าได้มีการรังวัดตรวจสอบแนวเขตถูกต้องแล้ว ทั้งที่ไม่ได้ออกไปรังวัดจริง"
  ],
  "answer": 3,
  "explanation": "ตรงองค์ประกอบมาตรา 162",
  "shortcut": ""
 },
 {
  "id": "ex3_8-58",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานใช้อำนาจในตำแหน่งโดยมิชอบ ข่มขืนใจหรือจูงใจเพื่อให้บุคคลใดมอบให้หรือหามาให้ซึ่งทรัพย์สินหรือประโยชน์อื่นใดแก่ตนเองหรือผู้อื่น (มาตรา 148) มีระวางโทษสูงสุดถึงขั้นใด",
  "options": [
   "จำคุกไม่เกิน 5 ปี",
   "จำคุกไม่เกิน 3 ปี",
   "ปรับไม่เกิน 20,000 บาท",
   "จำคุกตั้งแต่ 5 ปีถึง 20 ปี หรือจำคุกตลอดชีวิต และปรับตั้งแต่ 100,000 บาทถึง 400,000 บาท หรือประหารชีวิต"
  ],
  "answer": 3,
  "explanation": "อัตราโทษสูงสุดตามมาตรา 148",
  "shortcut": ""
 },
 {
  "id": "ex3_8-59",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดเป็นเจ้าพนักงาน มีหน้าที่ในการยุติธรรม กระทำการหรือไม่กระทำการอย่างใดๆ ในตำแหน่งอันเป็นการมิชอบ เพื่อจะช่วยบุคคลหนึ่งบุคคลใดมิให้ต้องโทษ (มาตรา 200) บุคคลใดต่อไปนี้ถือเป็น \"เจ้าพนักงานในการยุติธรรม\"",
  "options": [
   "วิศวกรโยธา",
   "ผู้อำนวยการโรงเรียน",
   "นายแพทย์สาธารณสุขจังหวัด",
   "พนักงานอัยการ, ผู้พิพากษา, พนักงานสอบสวน"
  ],
  "answer": 3,
  "explanation": "บุคคลที่มีตำแหน่งหน้าที่ในการยุติธรรมตามมาตรา 200",
  "shortcut": ""
 },
 {
  "id": "ex3_8-60",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ความผิดฐาน \"เจ้าพนักงานปฏิบัติหน้าที่โดยมิชอบ\" ตามมาตรา 157 จะต้องมีเจตนาพิเศษอย่างไรจึงจะเป็นความผิด",
  "options": [
   "เพื่อให้เกิดความเสียหายแก่ผู้หนึ่งผู้ใด หรือปฏิบัติ/ละเว้นการปฏิบัติหน้าที่โดยทุจริต",
   "กระทำโดยประมาทเลินเล่ออย่างธรรมดา",
   "กระทำไปโดยเข้าใจข้อกฎหมายคลาดเคลื่อนและสุจริตใจ",
   "กระทำตามคำสั่งที่ชอบด้วยกฎหมายของผู้บังคับบัญชา"
  ],
  "answer": 0,
  "explanation": "เจตนาพิเศษอันเป็นองค์ประกอบความผิดตามมาตรา 157",
  "shortcut": ""
 },
 {
  "id": "ex3_9-1",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "13, 27, 55, 111, 223, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "445",
   "449",
   "447",
   "446"
  ],
  "answer": 2,
  "explanation": "คูณ 2 แล้วบวก 1 ($223 \\times 2 + 1 = 447$)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-2",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "4, 16, 36, 64, 100, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "196",
   "121",
   "169",
   "144"
  ],
  "answer": 3,
  "explanation": "เลขคู่ยกกำลังสอง ($2^2=4, 4^2=16, 6^2=36, 8^2=64, 10^2=100 \\rightarrow 12^2 = 144$)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-3",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 3, 6, 18, 108, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "1,944",
   "2,160",
   "216",
   "648"
  ],
  "answer": 0,
  "explanation": "นำ 2 ตัวหน้าคูณกันได้ตัวถัดไป ($2\\times3=6, 3\\times6=18, 6\\times18=108 \\rightarrow 18 \\times 108 = 1,944$)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-4",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "80, 79, 75, 66, 50, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "34",
   "41",
   "25",
   "29"
  ],
  "answer": 2,
  "explanation": "ลบด้วยเลขยกกำลังสอง ($-1^2, -2^2, -3^2, -4^2 \\rightarrow 50 - 5^2 = 50 - 25 = 25$)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-5",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "5, 10, 8, 16, 14, 28, 26, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "54",
   "52",
   "24",
   "30"
  ],
  "answer": 1,
  "explanation": "สลับคูณ 2 และลบ 2 ($5\\times2=10, 10-2=8, 8\\times2=16, 16-2=14, 14\\times2=28, 28-2=26 \\rightarrow 26 \\times 2 = 52$)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-6",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $U > X$\nข้อสรุปที่ 2: $V > Y$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 0,
  "explanation": "เชื่อมได้ $U > V \\ge W = X$ และ $V \\ge W > Y$ ดังนั้น $U > X$ (จริง) และ $V > Y$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $U > V \\ge W = X$ และ $Y < W$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_9-7",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $U = Y$\nข้อสรุปที่ 2: $X < Y$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 1,
  "explanation": "จาก $U > Y$ ทำให้ $U = Y$ (เท็จ) และ $X > Y$ ทำให้ $X < Y$ (เท็จ)",
  "shortcut": "",
  "passage": "กำหนดให้ $U > V \\ge W = X$ และ $Y < W$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_9-8",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $V = X$\nข้อสรุปที่ 2: $U > Y$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $V \\ge X$ (ไม่แน่ชัด) | ข้อ 2: $U > Y$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $U > V \\ge W = X$ และ $Y < W$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_9-9",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ซื้อโทรทัศน์มาราคา 12,000 บาท ต้องการขายให้ได้กำไร 15% จะต้องขายในราคากี่บาท",
  "options": [
   "13,800 บาท",
   "13,200 บาท",
   "14,000 บาท",
   "13,500 บาท"
  ],
  "answer": 0,
  "explanation": "กำไร 15% $= 12,000 \\times \\frac{15}{100} = 1,800$ บาท $\\rightarrow$ ราคาขาย $= 12,000 + 1,800 = 13,800$ บาท",
  "shortcut": ""
 },
 {
  "id": "ex3_9-10",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "มีสลากหมายเลข 1 ถึง 20 อยู่ในกล่อง สุ่มหยิบขึ้นมา 1 ใบ ความน่าจะเป็นที่จะหยิบได้หมายเลขที่ \"หารด้วย 3 ลงตัว\" คือข้อใด",
  "options": [
   "$\\frac{1}{5}$",
   "$\\frac{3}{10}$",
   "$\\frac{2}{5}$",
   "$\\frac{7}{20}$"
  ],
  "answer": 1,
  "explanation": "เลข 1–20 ที่หารด้วย 3 ลงตัวมี 6 ตัวคือ 3, 6, 9, 12, 15, 18 $\\rightarrow$ ความน่าจะเป็น $= \\frac{6}{20} = \\frac{3}{10}$",
  "shortcut": ""
 },
 {
  "id": "ex3_9-11",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "คนงาน 6 คน สร้างกำแพงเสร็จภายใน 10 วัน ถ้าต้องการให้กำแพงเสร็จภายใน 4 วัน จะต้องใช้คนงานทั้งหมดกี่คน (ทุกคนทำงานเท่ากัน)",
  "options": [
   "15 คน",
   "12 คน",
   "24 คน",
   "18 คน"
  ],
  "answer": 0,
  "explanation": "ปริมาณงาน $= 6 \\times 10 = 60$ แรงงาน-วัน $\\rightarrow$ ต้องการเสร็จใน 4 วัน ใช้คน $= 60 \\div 4 = 15$ คน",
  "shortcut": ""
 },
 {
  "id": "ex3_9-12",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ผลบวกของเลขจำนวนเต็มบวกเรียงกันตั้งแต่ 1 ถึง 100 มีค่าเท่ากับข้อใด",
  "options": [
   "5,000",
   "5,500",
   "4,950",
   "5,050"
  ],
  "answer": 3,
  "explanation": "สูตร $\\frac{n(n+1)}{2} = \\frac{100 \\times 101}{2} = 50 \\times 101 = 5,050$",
  "shortcut": ""
 },
 {
  "id": "ex3_9-13",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "ผู้พิพากษา : ค้อน :: วาทยกร : ?",
  "options": [
   "ผู้ชม",
   "ไม้บาตอง (ไม้กำกับจังหวะ)",
   "เวที",
   "ดนตรี"
  ],
  "answer": 1,
  "explanation": "อาชีพ : อุปกรณ์ประจำตำแหน่งที่ใช้เคาะ/ให้สัญญาณในการปฏิบัติหน้าที่",
  "shortcut": ""
 },
 {
  "id": "ex3_9-14",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "หนอน : ผีเสื้อ :: ? : ?",
  "options": [
   "ไข่ : ไก่",
   "เมล็ด : ผล",
   "ลูกอ๊อด : กบ",
   "ลูกแมว : แมว"
  ],
  "answer": 2,
  "explanation": "ตัวอ่อนที่เกิดจากไข่ : ตัวเต็มวัยหลังการเปลี่ยนแปลงรูปร่าง (Metamorphosis)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-15",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "เหตุ: 1. สัตว์ปีกทุกชนิดมีขน 2. ค้างคาวไม่ใช่สัตว์ปีก ข้อสรุปใดถูกต้องตามหลักตรรกศาสตร์",
  "options": [
   "ค้างคาวมีขน",
   "สัตว์ที่มีขนทุกชนิดเป็นสัตว์ปีก",
   "ค้างคาวไม่มีขน",
   "สรุปไม่ได้ว่าค้างคาวมีขนหรือไม่"
  ],
  "answer": 3,
  "explanation": "เหตุข้อ 1 บอกว่าสัตว์ปีกมีขน แต่ไม่ได้บอกว่าสัตว์ที่ไม่ใช่สัตว์ปีกจะไม่มีขน (ในความเป็นจริงค้างคาวเป็นสัตว์เลี้ยงลูกด้วยนมที่มีขน)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-16",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "จงเรียงลำดับข้อความต่อไปนี้ให้ถูกต้อง\n(1) จึงช่วยให้ประชาชนสามารถเข้าถึงบริการทางการแพทย์ได้อย่างทั่วถึง\n(2) การพัฒนาระบบการแพทย์ทางไกล (Telemedicine)\n(3) ช่วยลดความแออัดในโรงพยาบาลขนาดใหญ่\n(4) และประหยัดค่าใช้จ่ายในการเดินทางของผู้ป่วยในพื้นที่ห่างไกล",
  "options": [
   "(2) - (3) - (4) - (1)",
   "(1) - (2) - (3) - (4)",
   "(3) - (4) - (2) - (1)",
   "(2) - (1) - (3) - (4)"
  ],
  "answer": 0,
  "explanation": "ประธาน (2) + กริยาหลัก (3) + ส่วนขยายเชื่อมด้วย \"และ\" (4) + สรุปผลสุดท้ายด้วย \"จึง\" (1)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-17",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "คำในข้อใดเขียนสะกดคำได้ถูกต้องทุกคำ",
  "options": [
   "อัปเดต, คลินิก, เปอร์เซ็นต์",
   "อัปเดต, คลินิก, เปอร์เซนต์",
   "อัพเดท, คลินิก, เปอร์เซ็นต์",
   "อัปเดต, คลีนิค, เปอร์เซ็นต์"
  ],
  "answer": 0,
  "explanation": "อัปเดต (ป.ปลา, ต.เต่า), คลินิก (สระอิทั้งสองตัว), เปอร์เซ็นต์ (ต์ การันต์)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-18",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้คำราชาศัพท์ได้ถูกต้อง",
  "options": [
   "พระบาทสมเด็จพระเจ้าอยู่หัวทรงพระอักษร",
   "สมเด็จพระกนิษฐาธิราชเจ้าฯ ทรงเสด็จไปทรงเยี่ยมราษฎร",
   "พระเจ้าวรวงศ์เธอฯ ทรงมีพระดำรัส",
   "ทรงพระราชทานเครื่องราชอิสริยาภรณ์"
  ],
  "answer": 0,
  "explanation": "\"ทรงพระอักษร\" แปลว่า ทรงเขียนหนังสือ/ทรงศึกษาเล่าเรียน ถูกต้อง (ข้อ ข. ห้ามใช้ทรงเสด็จ, ข้อ ค. ใช้มีพระดำรัส, ข้อ ง. ห้ามใช้ทรงพระราชทาน)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-19",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้คำบุพบท \"ผิด\" ความหมาย",
  "options": [
   "ข้าราชการควรให้บริการแก่ประชาชนด้วยความเต็มใจ",
   "นักเรียนมอบดอกไม้แด่คุณครูในวันไหว้ครู",
   "รัฐบาลจัดสรรงบประมาณให้แก่กระทรวงศึกษาธิการ",
   "พ่อแม่มอบมรดกแด่ลูกๆ ทุกคนอย่างเท่าเทียมกัน"
  ],
  "answer": 3,
  "explanation": "คำว่า \"แด่\" ใช้กับผู้ใหญ่หรือผู้มีพระคุณ (ผู้ใหญ่ให้กับผู้น้อยต้องใช้คำว่า \"แก่ / ให้แก่\")",
  "shortcut": ""
 },
 {
  "id": "ex3_9-20",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "สำนวนใดหมายถึง \"ทำงานใหญ่หรือลงทุนลงแรงมากมาย แต่ได้ผลตอบแทนกลับมานิดเดียว\"",
  "options": [
   "ขี่ช้างจับตั๊กแตน",
   "ตัดหางปล่อยวัด",
   "งมเข็มในมหาสมุทร",
   "จับเสือมือเปล่า"
  ],
  "answer": 0,
  "explanation": "หมายถึง ลงทุนมากแต่ได้ผลเล็กน้อย",
  "shortcut": ""
 },
 {
  "id": "ex3_9-21",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Would you mind if I used your phone to make a quick call?\"\nB: \"________________. Go right ahead.\"",
  "options": [
   "Yes, I would",
   "Not at all",
   "I’m afraid so",
   "Never mind"
  ],
  "answer": 1,
  "explanation": "อนุญาตให้ใช้โทรศัพท์ (\"ไม่รังเกียจเลย เชิญใช้ได้เลย\")",
  "shortcut": ""
 },
 {
  "id": "ex3_9-22",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I’m terribly sorry for the delay in processing your application.\"\nB: \"________________. I understand you’re very busy.\"",
  "options": [
   "Congratulations",
   "That’s quite all right",
   "Same to you",
   "You’re welcome"
  ],
  "answer": 1,
  "explanation": "ตอบรับคำขอโทษ (\"ไม่เป็นไรเลยครับ ฉันเข้าใจว่าคุณยุ่งมาก\")",
  "shortcut": ""
 },
 {
  "id": "ex3_9-23",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"How long have you been working for this department?\"\nB: \"________________.\"",
  "options": [
   "At 9:00 AM",
   "Since 2019",
   "In Bangkok",
   "Every weekday"
  ],
  "answer": 1,
  "explanation": "ถามระยะเวลาที่ทำงานมาจนถึงปัจจุบัน (\"How long have you been working...\")",
  "shortcut": ""
 },
 {
  "id": "ex3_9-24",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Could you recommend a good place for lunch near the office?\"\nB: \"________________.\"",
  "options": [
   "No, I don’t like noodles",
   "There’s a great noodle shop just around the corner",
   "Yes, I had lunch already",
   "Lunch is at noon"
  ],
  "answer": 1,
  "explanation": "แนะนำร้านอาหารกลางวันใกล้ที่ทำงาน",
  "shortcut": ""
 },
 {
  "id": "ex3_9-25",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I have to go now. Goodbye!\"\nB: \"________________.\"",
  "options": [
   "See you later, take care",
   "You’re welcome",
   "Nice to meet you",
   "How do you do"
  ],
  "answer": 0,
  "explanation": "ตอบรับคำบอกลา",
  "shortcut": ""
 },
 {
  "id": "ex3_9-26",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The news about the salary increase ________ welcomed by all civil servants.",
  "options": [
   "were",
   "have been",
   "was",
   "are"
  ],
  "answer": 2,
  "explanation": "คำว่า news (ข่าว) เป็นคำนามนับไม่ได้รูปเอกพจน์เสมอ ใช้กริยา was",
  "shortcut": ""
 },
 {
  "id": "ex3_9-27",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "All the documents ________ by the director before the meeting started.",
  "options": [
   "have been signed",
   "were signed",
   "signed",
   "had been signed"
  ],
  "answer": 3,
  "explanation": "เหตุการณ์ที่เกิดก่อนในอดีต (before the meeting started) และเอกสาร \"ถูกเซ็น\" ใช้ Past Perfect Passive",
  "shortcut": ""
 },
 {
  "id": "ex3_9-28",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She avoided ________ any controversial topics during the press conference.",
  "options": [
   "mentioned",
   "mention",
   "to mention",
   "mentioning"
  ],
  "answer": 3,
  "explanation": "กริยา avoid ตามด้วย V.ing (Gerund) เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_9-29",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "________ the heavy traffic, we arrived at the conference venue on time.",
  "options": [
   "Due to",
   "Although",
   "In spite of",
   "Because"
  ],
  "answer": 2,
  "explanation": "ความหมายขัดแย้งและตามด้วยกลุ่มคำนาม (\"the heavy traffic\")",
  "shortcut": ""
 },
 {
  "id": "ex3_9-30",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "If the committee ________ the proposal yesterday, we could start the project today.",
  "options": [
   "would approve",
   "approved",
   "had approved",
   "has approved"
  ],
  "answer": 2,
  "explanation": "Mixed Conditional (เหตุในอดีต yesterday $\\rightarrow$ If + had + V.3, ผลในปัจจุบัน today $\\rightarrow$ could + V.1)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-31",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Either the manager or his deputies ________ expected to attend the ceremony.",
  "options": [
   "is",
   "has been",
   "are",
   "was"
  ],
  "answer": 2,
  "explanation": "Either A or B ผันกริยาตามประธานตัวหลัง (his deputies = พหูพจน์)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-32",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "This new software is ________ easier to use than the previous version.",
  "options": [
   "very",
   "most",
   "much",
   "more"
  ],
  "answer": 2,
  "explanation": "ใช้ขยายคำคุณศัพท์ขั้นกว่า (easier)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-33",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The regulations require that every applicant ________ a medical certificate.",
  "options": [
   "submit",
   "submits",
   "submitting",
   "submitted"
  ],
  "answer": 0,
  "explanation": "โครงสร้าง Subjunctive: require that + S. + V.inf (ไม่ผัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-34",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The new policy is designed to ________ economic growth in rural areas.",
  "options": [
   "hinder",
   "stimulate",
   "abolish",
   "restrict"
  ],
  "answer": 1,
  "explanation": "stimulate = กระตุ้น (การเติบโตทางเศรษฐกิจ)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-35",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Due to a ________ in communication, the two departments duplicated the same work.",
  "options": [
   "breakdown",
   "breakthrough",
   "balance",
   "benefit"
  ],
  "answer": 0,
  "explanation": "breakdown in communication = ความล้มเหลว/ความขัดข้องในการสื่อสาร",
  "shortcut": ""
 },
 {
  "id": "ex3_9-36",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "All official records must be kept in a ________ location to prevent unauthorized access.",
  "options": [
   "secure",
   "temporary",
   "vulnerable",
   "public"
  ],
  "answer": 0,
  "explanation": "secure = ที่ปลอดภัย, มั่นคง",
  "shortcut": ""
 },
 {
  "id": "ex3_9-37",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The witness ________ refused to answer any further questions without a lawyer present.",
  "options": [
   "faintly",
   "vaguely",
   "firmly",
   "loosely"
  ],
  "answer": 2,
  "explanation": "firmly refused = ปฏิเสธอย่างหนักแน่น",
  "shortcut": ""
 },
 {
  "id": "ex3_9-38",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "What is the main purpose of the new mandate?",
  "options": [
   "To hire more administrative clerks",
   "To minimize paper usage and make internal work more efficient",
   "To increase the purchase of office printers",
   "To ban all communication between departments"
  ],
  "answer": 1,
  "explanation": "ตรงกับคำว่า \"reduce paper waste and streamline internal workflows\"",
  "shortcut": "",
  "passage": "\"To reduce paper waste and streamline internal workflows, the Ministry of Digital Economy and Society has mandated that all inter-departmental memos be signed using certified digital signatures starting next quarter. Paper documents will only be permitted in exceptional cases where physical originals are required by law.\""
 },
 {
  "id": "ex3_9-39",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "When will the digital signature requirement take effect?",
  "options": [
   "Beginning next quarter",
   "Last month",
   "Immediately today",
   "Next year"
  ],
  "answer": 0,
  "explanation": "ระบุในประโยคแรก (\"starting next quarter\")",
  "shortcut": "",
  "passage": "\"To reduce paper waste and streamline internal workflows, the Ministry of Digital Economy and Society has mandated that all inter-departmental memos be signed using certified digital signatures starting next quarter. Paper documents will only be permitted in exceptional cases where physical originals are required by law.\""
 },
 {
  "id": "ex3_9-40",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "When are paper documents still allowed?",
  "options": [
   "Only when physical originals are legally required",
   "Never under any circumstances",
   "Whenever an employee prefers printing",
   "Every Friday afternoon"
  ],
  "answer": 0,
  "explanation": "ตรงกับประโยคสุดท้าย (\"where physical originals are required by law\")",
  "shortcut": "",
  "passage": "\"To reduce paper waste and streamline internal workflows, the Ministry of Digital Economy and Society has mandated that all inter-departmental memos be signed using certified digital signatures starting next quarter. Paper documents will only be permitted in exceptional cases where physical originals are required by law.\""
 },
 {
  "id": "ex3_9-41",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การจัดตั้ง \"ทบวง\" ให้สังกัดสำนักนายกรัฐมนตรีหรือกระทรวง ต้องตราเป็นกฎหมายประเภทใด",
  "options": [
   "ประกาศสำนักนายกรัฐมนตรี",
   "พระราชบัญญัติ",
   "พระราชกฤษฎีกา",
   "กฎกระทรวง"
  ],
  "answer": 1,
  "explanation": "มาตรา 17 การจัดตั้งทบวงให้ตราเป็นพระราชบัญญัติ",
  "shortcut": ""
 },
 {
  "id": "ex3_9-42",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ในกรณีที่ไม่มีผู้ดำรงตำแหน่งอธิบดี หรือมีแต่ไม่อาจปฏิบัติราชการได้ ใครเป็นผู้รักษาราชการแทน",
  "options": [
   "รองอธิบดี (หากมีหลายคนให้ปลัดกระทรวงแต่งตั้งคนใดคนหนึ่ง)",
   "ผู้อำนวยการกองที่มีอาวุโสสูงสุด",
   "ปลัดกระทรวง",
   "รัฐมนตรีว่าการกระทรวง"
  ],
  "answer": 0,
  "explanation": "มาตรา 46",
  "shortcut": ""
 },
 {
  "id": "ex3_9-43",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ข้อใดคือความหมายของ \"การปฏิบัติราชการแทน\"",
  "options": [
   "การลาออกจากราชการ",
   "การมอบอำนาจของข้าราชการผู้ดำรงตำแหน่งหนึ่งให้ผู้ดำรงตำแหน่งอื่นปฏิบัติราชการแทน โดยต้องทำเป็นหนังสือ",
   "การที่ผู้ดำรงตำแหน่งไม่อยู่และกฎหมายกำหนดให้ผู้รองลงมาทำหน้าที่แทนโดยอัตโนมัติ",
   "การโอนย้ายตำแหน่งถาวร"
  ],
  "answer": 1,
  "explanation": "มาตรา 38",
  "shortcut": ""
 },
 {
  "id": "ex3_9-44",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การแบ่งส่วนราชการภายใน \"สำนักงานรัฐมนตรี\" ต้องตราเป็นกฎหมายประเภทใด",
  "options": [
   "ประกาศกระทรวง",
   "พระราชบัญญัติ",
   "พระราชกฤษฎีกา",
   "กฎกระทรวง"
  ],
  "answer": 2,
  "explanation": "มาตรา 8 ฉ การแบ่งส่วนราชการภายในสำนักงานรัฐมนตรี สำนักงานปลัดกระทรวง ให้ตราเป็นพระราชกฤษฎีกา (ส่วนภายในกรมเป็นกฎกระทรวง)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-45",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในการบริหารราชการเพื่อเกิดประโยชน์สุขของประชาชน ส่วนราชการต้องจัดให้มีการสำรวจความคิดเห็นและความพึงพอใจของประชาชนผู้รับบริการ เพื่อนำมาปรับปรุงการปฏิบัติราชการให้ดียิ่งขึ้น ตรงกับหลักการข้อใด",
  "options": [
   "การมีส่วนร่วมและการประเมินผลการปฏิบัติราชการ",
   "การรวมศูนย์อำนาจ",
   "การสงวนข้อมูลราชการ",
   "การเพิ่มขั้นตอนการอนุมัติ"
  ],
  "answer": 0,
  "explanation": "มาตรา 8 และมาตรา 30",
  "shortcut": ""
 },
 {
  "id": "ex3_9-46",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "เมื่อส่วนราชการได้จัดทำแผนปฏิบัติราชการแล้ว หากเกิดเหตุการณ์หรือสถานการณ์เปลี่ยนแปลงไปอย่างมากจนไม่อาจดำเนินการตามแผนได้ ส่วนราชการต้องดำเนินการอย่างไร",
  "options": [
   "ทบทวนและปรับปรุงแผนปฏิบัติราชการให้เหมาะสมกับสถานการณ์",
   "ยกเลิกภารกิจทั้งหมดของหน่วยงานทันที",
   "ส่งคืนงบประมาณทั้งหมดโดยไม่ชี้แจง",
   "ดำเนินงานตามแผนเดิมต่อไปแม้จะเกิดความเสียหาย"
  ],
  "answer": 0,
  "explanation": "มาตรา 19",
  "shortcut": ""
 },
 {
  "id": "ex3_9-47",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในกรณีที่ประชาชนร้องเรียนเกี่ยวกับความเดือดร้อนอันเกิดจากการปฏิบัติราชการของส่วนราชการ เมื่อส่วนราชการได้ดำเนินการแก้ไขหรือพิจารณาเรื่องร้องเรียนเสร็จสิ้นแล้ว ต้องแจ้งผลให้ผู้ร้องเรียนทราบภายในกี่วันนับแต่วันที่ดำเนินการแล้วเสร็จ",
  "options": [
   "15 วัน",
   "7 วัน",
   "45 วัน",
   "30 วัน"
  ],
  "answer": 0,
  "explanation": "มาตรา 41 แจ้งผลให้ผู้ร้องเรียนทราบภายใน 15 วันนับแต่วันที่ดำเนินการแล้วเสร็จ",
  "shortcut": ""
 },
 {
  "id": "ex3_9-48",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "ในการพิจารณาทางปกครอง เจ้าหน้าที่ต้องวินิจฉัยปัญหาข้อเท็จจริงและข้อกฎหมายโดยยึดหลักเกณฑ์ใด",
  "options": [
   "หลักความรวดเร็วโดยไม่ฟังพยานหลักฐาน",
   "หลักความพอใจส่วนตัวของเจ้าหน้าที่",
   "หลักความชอบด้วยกฎหมายและหลักความเสมอภาค (ไม่เลือกปฏิบัติโดยไม่เป็นธรรม)",
   "หลักฐานะทางสังคมของคู่กรณี"
  ],
  "answer": 2,
  "explanation": "หลักกฎหมายปกครองทั่วไป",
  "shortcut": ""
 },
 {
  "id": "ex3_9-49",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "คำสั่งทางปกครองที่ไม่ชอบด้วยกฎหมายและเป็นการให้ประโยชน์แก่ผู้รับคำสั่ง หากผู้รับคำสั่งได้แสดงข้อความอันเป็นเท็จหรือปกปิดข้อความจริงซึ่งควรบอกให้แจ้งในการขอคำสั่งนั้น การเพิกถอนคำสั่งทางปกครองดังกล่าวมีผลอย่างไร",
  "options": [
   "ต้องจ่ายค่าชดเชยให้ผู้รับคำสั่งที่ให้ข้อมูลเท็จ",
   "เพิกถอนไม่ได้เลยตลอดไป",
   "เพิกถอนได้โดยไม่มีกำหนดระยะเวลา 90 วัน และมีผลย้อนหลังไปถึงวันที่ทำคำสั่งนั้น (ผู้รับคำสั่งไม่ได้รับความคุ้มครองความเชื่อโดยสุจริต)",
   "เพิกถอนได้เฉพาะในอนาคตเท่านั้น"
  ],
  "answer": 2,
  "explanation": "มาตรา 52",
  "shortcut": ""
 },
 {
  "id": "ex3_9-50",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "การบังคับทางปกครอง (เช่น การยึดหรืออายัดทรัพย์สินเพื่อชำระค่าปรับทางปกครอง) หน่วยงานทางปกครองต้องแจ้งเตือนเป็นหนังสือให้ผู้อยู่ในบังคับของคำสั่งทางปกครองปฏิบัติตามภายในระยะเวลาที่กำหนดก่อน หากไม่ปฏิบัติตามจึงจะใช้มาตรการบังคับทางปกครองได้ ระยะเวลาที่กำหนดให้ปฏิบัติตามคำเตือนต้องไม่น้อยกว่ากี่วัน",
  "options": [
   "30 วัน",
   "7 วัน",
   "3 วัน",
   "15 วัน"
  ],
  "answer": 1,
  "explanation": "มาตรา 56 ระยะเวลาที่กำหนดให้ปฏิบัติตามคำเตือนต้องไม่น้อยกว่า 7 วัน",
  "shortcut": ""
 },
 {
  "id": "ex3_9-51",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ในกรณีที่ผู้เสียหายฟ้องหน่วยงานของรัฐต่อศาล หากศาลพิพากษายกฟ้องเพราะเหตุว่าหน่วยงานของรัฐมิใช่ผู้ต้องรับผิด (เช่น พิสูจน์ได้ว่าเจ้าหน้าที่กระทำนอกหน้าที่ส่วนตัว) กฎหมายให้สิทธิผู้เสียหายฟ้องเจ้าหน้าที่ผู้กระทำละเมิดได้ภายในกี่เดือนนับแต่วันที่คำพิพากษานั้นถึงที่สุด",
  "options": [
   "6 เดือน",
   "2 ปี",
   "3 เดือน",
   "1 ปี"
  ],
  "answer": 0,
  "explanation": "มาตรา 5 วรรคสอง ฟ้องเจ้าหน้าที่ได้ภายใน 6 เดือนนับแต่วันที่คำพิพากษานั้นถึงที่สุด",
  "shortcut": ""
 },
 {
  "id": "ex3_9-52",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ข้อใดคือผลทางกฎหมายหากผู้เสียหายยื่นฟ้อง \"เจ้าหน้าที่โดยตรง\" ต่อศาล ในกรณีที่เจ้าหน้าที่กระทำละเมิดในการปฏิบัติหน้าที่",
  "options": [
   "ศาลโอนคดีไปให้ศาลรัฐธรรมนูญ",
   "ศาลสั่งให้เจ้าหน้าที่จ่ายเงินชดใช้ทันที",
   "ศาลต้องพิพากษายกฟ้อง (เพราะกฎหมายห้ามฟ้องเจ้าหน้าที่โดยตรงในกรณีกระทำในหน้าที่)",
   "ศาลสั่งจำคุกเจ้าหน้าที่ 1 ปี"
  ],
  "answer": 2,
  "explanation": "มาตรา 5 วรรคหนึ่ง ห้ามผู้เสียหายฟ้องเจ้าหน้าที่โดยตรง",
  "shortcut": ""
 },
 {
  "id": "ex3_9-53",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "กรณีที่หน่วยงานของรัฐมีคำสั่งให้เจ้าหน้าที่ชดใช้ค่าสินไหมทดแทน (ใช้สิทธิไล่เบี้ย) หากเจ้าหน้าที่ไม่เห็นด้วยกับคำสั่งดังกล่าว เจ้าหน้าที่มีสิทธิฟ้องคดีต่อศาลปกครองเพื่อเพิกถอนคำสั่งนั้นได้ภายในกี่วันนับแต่วันที่ได้รับแจ้งคำสั่ง",
  "options": [
   "30 วัน",
   "1 ปี",
   "60 วัน",
   "90 วัน"
  ],
  "answer": 3,
  "explanation": "ตาม พ.ร.บ. จัดตั้งศาลปกครองและวิธีพิจารณาคดีปกครอง พ.ศ. 2542 มาตรา 49 (ฟ้องเพิกถอนคำสั่งทางปกครองภายใน 90 วัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-54",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "มาตรฐานทางจริยธรรมข้อที่ 1 \"ยึดมั่นในสถาบันหลักของประเทศ\" หมายถึงสถาบันใดบ้าง",
  "options": [
   "ชาติ ศาสนา พระมหากษัตริย์ และการปกครองระบอบประชาธิปไตยอันมีพระมหากษัตริย์ทรงเป็นประมุข",
   "รัฐสภา คณะรัฐมนตรี และศาล",
   "พรรคการเมือง องค์กรอิสระ และสื่อมวลชน",
   "กระทรวง ทบวง และกรม"
  ],
  "answer": 0,
  "explanation": "มาตรา 5 (1)",
  "shortcut": ""
 },
 {
  "id": "ex3_9-55",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "การจัดทำประมวลจริยธรรมของแต่ละหน่วยงานของรัฐ มีวัตถุประสงค์เพื่อให้สอดคล้องกับลักษณะงานของหน่วยงานนั้น แต่ต้องไม่ขัดหรือแย้งกับสิ่งใด",
  "options": [
   "กฎหมายต่างประเทศ",
   "มาตรฐานทางจริยธรรม 7 ประการตาม พ.ร.บ. มาตรฐานทางจริยธรรม พ.ศ. 2562",
   "ความต้องการของผู้รับเหมาเอกชน",
   "ผลประโยชน์ส่วนตัวของข้าราชการ"
  ],
  "answer": 1,
  "explanation": "มาตรา 6",
  "shortcut": ""
 },
 {
  "id": "ex3_9-56",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ในการดำเนินการทางวินัยแก่เจ้าหน้าที่ของรัฐที่ฝ่าฝืนประมวลจริยธรรม หากการกระทำนั้นยังไม่ถึงขั้นเป็นความผิดวินัยอย่างร้ายแรง ผู้บังคับบัญชาสามารถดำเนินการอย่างไรได้บ้าง",
  "options": [
   "ว่ากล่าวตักเตือน สั่งให้ปรับปรุงพฤติกรรม หรือนำไปประกอบการพิจารณาแต่งตั้งและเลื่อนเงินเดือน",
   "ส่งฟ้องศาลอาญาระหว่างประเทศ",
   "ไล่ออกจากราชการทันทีโดยไม่ต้องตั้งกรรมการสอบสวน",
   "ริบทรัพย์สินเข้าแผ่นดิน"
  ],
  "answer": 0,
  "explanation": "มาตรา 7",
  "shortcut": ""
 },
 {
  "id": "ex3_9-57",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดเป็นเจ้าพนักงาน มีหน้าที่ในการยุติธรรม กระทำการหรือไม่กระทำการอย่างใดๆ ในตำแหน่งอันเป็นการมิชอบ เพื่อจะแกล้งให้บุคคลหนึ่งบุคคลใดต้องรับโทษถึงประหารชีวิต หรือจำคุกตลอดชีวิต (มาตรา 200 วรรคท้าย) ต้องระวางโทษอย่างไร",
  "options": [
   "จำคุกไม่เกิน 5 ปี",
   "จำคุกตลอดชีวิต หรือจำคุกตั้งแต่ 1 ปีถึง 20 ปี และปรับตั้งแต่ 20,000 บาทถึง 400,000 บาท",
   "จำคุกไม่เกิน 1 ปี",
   "ปรับไม่เกิน 50,000 บาท"
  ],
  "answer": 1,
  "explanation": "มาตรา 200 วรรคท้าย",
  "shortcut": ""
 },
 {
  "id": "ex3_9-58",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดเป็นเจ้าพนักงาน มีหน้าที่ทำเอกสาร กรอกข้อความลงในเอกสาร หรือดูแลรักษาเอกสาร กระทำการปลอมเอกสารโดยอาศัยโอกาสที่ตนมีหน้าที่นั้น (มาตรา 161) ข้อใดคือตัวอย่างการกระทำความผิดมาตรานี้",
  "options": [
   "นักศึกษาปลอมใบรับรองแพทย์เพื่อยื่นลาป่วย",
   "เจ้าหน้าที่การเงินปลอมลายมือชื่อผู้บังคับบัญชาในเช็คสั่งจ่ายเงินของทางราชการที่ตนมีหน้าที่จัดทำ",
   "ประชาชนทำสำเนาบัตรประชาชนหาย",
   "พ่อค้าปลอมฉลากสินค้าของบริษัทคู่แข่ง"
  ],
  "answer": 1,
  "explanation": "ตรงองค์ประกอบมาตรา 161",
  "shortcut": ""
 },
 {
  "id": "ex3_9-59",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานเรียก รับ หรือยอมจะรับทรัพย์สินหรือประโยชน์อื่นใดสำหรับตนเองหรือผู้อื่นโดยมิชอบ เพื่อกระทำการหรือไม่กระทำการอย่างใดในตำแหน่ง \"ไม่ว่าการนั้นจะชอบหรือมิชอบด้วยหน้าที่\" (มาตรา 149) ข้อใดอธิบายหลักกฎหมายนี้ได้ถูกต้องที่สุด",
  "options": [
   "แม้จะเป็นงานที่เจ้าพนักงานต้องทำตามหน้าที่อยู่แล้ว แต่หากเรียกรับเงินจากประชาชนเพื่อแลกกับการทำงานนั้น ก็มีความผิดฐานรับสินบนตามมาตรา 149 ทันที",
   "หากเรียกรับเงินเพื่อทำงานที่ถูกต้องตามกฎหมาย จะไม่มีความผิดใดๆ",
   "หากคืนเงินให้ประชาชนในภายหลัง ความผิดย่อมระงับไป",
   "จะมีความผิดต่อเมื่อได้รับเงินครบถ้วนแล้วเท่านั้น (หากแค่เรียกร้องยังไม่ผิด)"
  ],
  "answer": 0,
  "explanation": "องค์ประกอบสำคัญของมาตรา 149",
  "shortcut": ""
 },
 {
  "id": "ex3_9-60",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ข้อใดต่อไปนี้ \"ไม่ใช่\" ความผิดต่อตำแหน่งหน้าที่ราชการตามประมวลกฎหมายอาญา",
  "options": [
   "เจ้าพนักงานยักยอกทรัพย์ (มาตรา 147)",
   "เจ้าพนักงานเรียกรับสินบน (มาตรา 149)",
   "ความผิดฐานลักทรัพย์ในเวลากลางคืนของบุคคลทั่วไป (มาตรา 335)",
   "เจ้าพนักงานปฏิบัติหน้าที่โดยมิชอบ (มาตรา 157)"
  ],
  "answer": 2,
  "explanation": "อยู่ในหมวดความผิดเกี่ยวกับทรัพย์ ไม่ใช่ความผิดต่อตำแหน่งหน้าที่ราชการ",
  "shortcut": ""
 },
 {
  "id": "ex3_10-1",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "14, 29, 59, 119, 239, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "481",
   "477",
   "479",
   "478"
  ],
  "answer": 2,
  "explanation": "คูณ 2 แล้วบวก 1 ($239 \\times 2 + 1 = 479$)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-2",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "3, 12, 27, 48, 75, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "112",
   "108",
   "96",
   "100"
  ],
  "answer": 1,
  "explanation": "นำเลขยกกำลังสองคูณด้วย 3 ($1^2\\times3=3, 2^2\\times3=12, 3^2\\times3=27, 4^2\\times3=48, 5^2\\times3=75 \\rightarrow 6^2\\times3 = 36 \\times 3 = 108$)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-3",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 2, 4, 7, 13, 24, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "44",
   "48",
   "37",
   "41"
  ],
  "answer": 0,
  "explanation": "อนุกรมไตรโบนัชชี นำ 3 ตัวหน้าบวกกันได้ตัวถัดไป ($1+2+4=7, 2+4+7=13, 4+7+13=24 \\rightarrow 7+13+24 = 44$)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-4",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1,000, 500, 100, 50, 10, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "0.5",
   "5",
   "1",
   "2"
  ],
  "answer": 1,
  "explanation": "สลับหาร 2 และหาร 5 ($\\div2, \\div5, \\div2, \\div5 \\rightarrow 10 \\div 2 = 5$)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-5",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{2}{5}, \\frac{7}{12}, \\frac{19}{31}, \\frac{50}{81}, ...$ ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{121}{212}$",
   "$\\frac{131}{190}$",
   "$\\frac{131}{212}$",
   "$\\frac{100}{162}$"
  ],
  "answer": 2,
  "explanation": "เศษตัวถัดไป = เศษ + ส่วน ($50+81=131$), ส่วนตัวถัดไป = ส่วน + เศษตัวใหม่ ($81+131=212$)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-6",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $A < D$\nข้อสรุปที่ 2: $D > E$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 0,
  "explanation": "เชื่อมได้ $A < B = C \\le D$ และ $E < B = C \\le D$ ดังนั้น $A < D$ (จริง) และ $D > E$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $A < B = C \\le D$ และ $E < B$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_10-7",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $A = E$\nข้อสรุปที่ 2: $C < E$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $A < B$ และ $E < B$ เครื่องหมายสวนทางกัน (ไม่แน่ชัด) | ข้อ 2: $C = B > E$ ดังนั้น $C > E$ เสมอ (ข้อสรุป $C < E$ เป็นเท็จ)",
  "shortcut": "",
  "passage": "กำหนดให้ $A < B = C \\le D$ และ $E < B$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_10-8",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "เงื่อนไขสัญลักษณ์",
  "question": "ข้อสรุปที่ 1: $B = D$\nข้อสรุปที่ 2: $E < C$",
  "options": [
   "ข้อสรุปทั้งสองเป็นจริง",
   "ข้อสรุปทั้งสองเป็นเท็จ",
   "ข้อสรุปทั้งสองไม่แน่ชัด",
   "ข้อสรุปทั้งสองไม่เหมือนกัน"
  ],
  "answer": 3,
  "explanation": "ข้อ 1: $B \\le D$ (ไม่แน่ชัด) | ข้อ 2: $E < C$ (จริง)",
  "shortcut": "",
  "passage": "กำหนดให้ $A < B = C \\le D$ และ $E < B$ (ทุกตัวอักษรมีค่ามากกว่า 0)"
 },
 {
  "id": "ex3_10-9",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "ซื้อกระเป๋ามาราคา 1,600 บาท ขายต่อให้เพื่อนขาดทุน 15% อยากทราบว่าขายกระเป๋าไปในราคากี่บาท",
  "options": [
   "1,240 บาท",
   "1,450 บาท",
   "1,360 บาท",
   "1,320 บาท"
  ],
  "answer": 2,
  "explanation": "ขาดทุน 15% แปลว่าขายไป 85% ของทุน $= 1,600 \\times \\frac{85}{100} = 1,360$ บาท",
  "shortcut": ""
 },
 {
  "id": "ex3_10-10",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "มีนกกระจอกและกระต่ายอยู่ในกรงรวมกัน 30 ตัว นับขารวมกันได้ 84 ขา อยากทราบว่ามีกระต่ายกี่ตัว",
  "options": [
   "12 ตัว",
   "16 ตัว",
   "18 ตัว",
   "14 ตัว"
  ],
  "answer": 0,
  "explanation": "สูตรสัตว์ 4 ขา $= [\\text{ขารวม} - (2 \\times \\text{หัวรวม})] \\div 2 = [84 - 60] \\div 2 = 24 \\div 2 = 12$ ตัว",
  "shortcut": ""
 },
 {
  "id": "ex3_10-11",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "รถยนต์แล่นจากเมือง ก. ไปเมือง ข. ด้วยอัตราเร็ว 60 กม./ชม. และแล่นกลับจากเมือง ข. มาเมือง ก. ด้วยอัตราเร็ว 40 กม./ชม. อัตราเร็วเฉลี่ยตลอดการเดินทางไปและกลับคือเท่าใด",
  "options": [
   "50 กม./ชม.",
   "45 กม./ชม.",
   "52 กม./ชม.",
   "48 กม./ชม."
  ],
  "answer": 3,
  "explanation": "สูตรอัตราเร็วเฉลี่ยไป-กลับระยะทางเท่ากัน $= \\frac{2 v_1 v_2}{v_1 + v_2} = \\frac{2 \\times 60 \\times 40}{60 + 40} = \\frac{4,800}{100} = 48$ กม./ชม.",
  "shortcut": ""
 },
 {
  "id": "ex3_10-12",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "คณิตศาสตร์ทั่วไป/สมการ",
  "question": "เลขจำนวนคี่ 5 จำนวนเรียงติดกันรวมกันได้ 135 เลขจำนวนที่มากที่สุดคือข้อใด",
  "options": [
   "31",
   "27",
   "33",
   "29"
  ],
  "answer": 0,
  "explanation": "ค่าเฉลี่ย (ตัวกลาง) $= 135 \\div 5 = 27$ ดังนั้นเลขคี่ 5 จำนวนคือ 23, 25, 27, 29, 31 (มากสุดคือ 31)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-13",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "ภูเขาไฟ : ลาวา :: เมฆฝน : ?",
  "options": [
   "ท้องฟ้า",
   "สายลม",
   "แสงแดด",
   "หยาดฝน"
  ],
  "answer": 3,
  "explanation": "แหล่งกำเนิดตามธรรมชาติ : สิ่งที่ปะทุ/ตกลงมาจากแหล่งกำเนิดนั้น",
  "shortcut": ""
 },
 {
  "id": "ex3_10-14",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "คุก : นักโทษ :: ? : ?",
  "options": [
   "สนามบิน : เครื่องบิน",
   "พิพิธภัณฑ์ : โบราณวัตถุ",
   "ถนน : รถยนต์",
   "ตลาด : แม่ค้า"
  ],
  "answer": 1,
  "explanation": "สถานที่เก็บรักษา : สิ่งที่ถูกเก็บรักษาอยู่ภายใน (เรียงลำดับเดียวกัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-15",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อุปมาอุปไมยและตรรกศาสตร์",
  "question": "เหตุ: 1. ข้าราชการทุกคนต้องยื่นบัญชีแสดงรายการทรัพย์สินฯ ตามกฎหมาย 2. นายสมบัติไม่เคยยื่นบัญชีแสดงรายการทรัพย์สินฯ ข้อสรุปใดถูกต้องตามหลักตรรกศาสตร์",
  "options": [
   "ผู้ที่ไม่ใช่ข้าราชการทุกคนไม่ต้องยื่นบัญชีทรัพย์สิน",
   "นายสมบัติเป็นข้าราชการที่ละเลยหน้าที่",
   "นายสมบัติไม่มีทรัพย์สิน",
   "นายสมบัติไม่ใช่ข้าราชการ"
  ],
  "answer": 3,
  "explanation": "กฎตรรกศาสตร์: ถ้า $P \\rightarrow Q$ เป็นจริง และไม่เกิด $Q$ ย่อมสรุปได้ว่าไม่เกิด $P$",
  "shortcut": ""
 },
 {
  "id": "ex3_10-16",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "จงเรียงลำดับข้อความต่อไปนี้ให้ถูกต้อง\n(1) จึงส่งผลให้เกิดความเชื่อมั่นจากนักลงทุนต่างชาติ\n(2) การพัฒนาโครงสร้างพื้นฐานด้านคมนาคมขนส่งอย่างต่อเนื่อง\n(3) และช่วยกระตุ้นเศรษฐกิจของประเทศให้เติบโตอย่างยั่งยืน\n(4) ช่วยเพิ่มศักยภาพในการเป็นศูนย์กลางโลจิสติกส์ของภูมิภาค",
  "options": [
   "(2) - (4) - (1) - (3)",
   "(1) - (3) - (2) - (4)",
   "(2) - (1) - (3) - (4)",
   "(4) - (2) - (1) - (3)"
  ],
  "answer": 0,
  "explanation": "ประธาน (2) + กริยาหลัก (4) + ผลต่อเนื่องขึ้นต้นด้วย \"จึง\" (1) + ส่วนขยายท้ายเชื่อมด้วย \"และ\" (3)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-17",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "คำในข้อใดเขียนสะกดคำได้ถูกต้องทุกคำ",
  "options": [
   "อัศจรรย์, สังเกต, กฏหมาย",
   "อัศจรร, สังเกต, กฎหมาย",
   "อัศจรรย์, สังเกต, กฎหมาย",
   "อัศจรรย์, สังเกตุ, กฎหมาย"
  ],
  "answer": 2,
  "explanation": "อัศจรรย์ (ย์ การันต์), สังเกต (ไม่มีสระอุ), กฎหมาย (ฎ.ชฎา)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-18",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้คำราชาศัพท์ได้ถูกต้อง",
  "options": [
   "สมเด็จพระสังฆราชทรงเสด็จไปทรงเปิดงาน",
   "พระเจ้าวรวงศ์เธอฯ ทรงพระราชทานทุนการศึกษา",
   "สมเด็จพระเจ้าลูกเธอฯ ทรงพระกรุณาโปรดเกล้าฯ",
   "พระบาทสมเด็จพระเจ้าอยู่หัวพระราชทานพระบรมราโชวาท"
  ],
  "answer": 3,
  "explanation": "คำว่า \"พระราชทาน\" ใช้ถูกต้องโดยไม่ต้องเติมทรงข้างหน้า",
  "shortcut": ""
 },
 {
  "id": "ex3_10-19",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "ข้อใดใช้คำลักษณนาม \"ผิด\"",
  "options": [
   "ซอ 3 คัน",
   "กลอง 2 คัน",
   "ขลุ่ย 2 เลา",
   "ปี่ 1 เลา"
  ],
  "answer": 1,
  "explanation": "กลองใช้ลักษณนามว่า \"ใบ\" หรือ \"ลูก\" (ไม่ใช้คัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-20",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)",
  "question": "สำนวนใดหมายถึง \"ทำสิ่งใดไม่ดูตาม้าตาเรือ หรือทำสิ่งที่เกินกำลังความสามารถของตนจนเกิดผลเสีย\"",
  "options": [
   "เอาเนื้อหนูไปปะเนื้อช้าง",
   "เอามะพร้าวห้าวไปขายสวน",
   "เอาไม้ซีกไปงัดไม้ซุง",
   "เอาพิมเสนไปแลกกับเกลือ"
  ],
  "answer": 2,
  "explanation": "หมายถึง ผู้น้อยไปคัดค้านหรือต่อสู้กับผู้มีอำนาจเหนือกว่า ย่อมไม่สำเร็จและเกิดผลเสีย",
  "shortcut": ""
 },
 {
  "id": "ex3_10-21",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Would you mind if I opened the door for some fresh air?\"\nB: \"________________. Please go ahead.\"",
  "options": [
   "I’m afraid so",
   "Not at all",
   "Yes, I would",
   "Never mind"
  ],
  "answer": 1,
  "explanation": "ตอบปฏิเสธคำถาม \"Would you mind...\" แปลว่า ไม่รังเกียจเลย เชิญเปิดได้เลย",
  "shortcut": ""
 },
 {
  "id": "ex3_10-22",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I’m sorry for the inconvenience caused by our system maintenance.\"\nB: \"________________. Everything is working fine now.\"",
  "options": [
   "Help yourself",
   "That’s quite all right",
   "Congratulations",
   "You’re welcome"
  ],
  "answer": 1,
  "explanation": "ตอบรับคำขอโทษอย่างสุภาพ (\"ไม่เป็นไรเลยครับ ตอนนี้ทุกอย่างใช้งานได้ปกติแล้ว\")",
  "shortcut": ""
 },
 {
  "id": "ex3_10-23",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"How far is the provincial hall from the train station?\"\nB: \"________________.\"",
  "options": [
   "About ten minutes on foot",
   "By public bus",
   "Every thirty minutes",
   "At 8:30 AM"
  ],
  "answer": 0,
  "explanation": "ถามระยะทาง/ความใกล้ไกล (\"How far...\") ตอบเป็นการบอกระยะเวลาเดินเท้า",
  "shortcut": ""
 },
 {
  "id": "ex3_10-24",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"I’m going to take the civil service exam tomorrow morning.\"\nB: \"________________!\"",
  "options": [
   "Best of luck",
   "Safe travels",
   "Congratulations",
   "Get well soon"
  ],
  "answer": 0,
  "explanation": "อวยพรให้โชคดีในการสอบวันพรุ่งนี้",
  "shortcut": ""
 },
 {
  "id": "ex3_10-25",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Conversation",
  "question": "A: \"Thank you very much for your prompt reply.\"\nB: \"________________.\"",
  "options": [
   "I’m sorry to hear that",
   "You’re most welcome",
   "Never mind",
   "Excuse me"
  ],
  "answer": 1,
  "explanation": "ตอบรับคำขอบคุณอย่างสุภาพ (\"ด้วยความยินดีอย่างยิ่งครับ\")",
  "shortcut": ""
 },
 {
  "id": "ex3_10-26",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Five hundred kilometers ________ a long distance to drive in a single day.",
  "options": [
   "is",
   "are",
   "have been",
   "were"
  ],
  "answer": 0,
  "explanation": "ระยะทางที่เป็นก้อนเดียว (Five hundred kilometers) ใช้กริยาเอกพจน์เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_10-27",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The annual audit ________ by external auditors next month.",
  "options": [
   "will conduct",
   "will be conducted",
   "has conducted",
   "conducted"
  ],
  "answer": 1,
  "explanation": "อนาคต (next month) + Passive Voice (การตรวจสอบ \"จะถูกดำเนินการ\")",
  "shortcut": ""
 },
 {
  "id": "ex3_10-28",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The committee postponed ________ a decision until more data was available.",
  "options": [
   "to make",
   "make",
   "made",
   "making"
  ],
  "answer": 3,
  "explanation": "กริยา postpone ตามด้วย V.ing (Gerund) เสมอ",
  "shortcut": ""
 },
 {
  "id": "ex3_10-29",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "________ the budget cuts, the department managed to complete all key projects.",
  "options": [
   "Despite",
   "Although",
   "Since",
   "Because"
  ],
  "answer": 0,
  "explanation": "ความหมายขัดแย้งและตามด้วยกลุ่มคำนาม (\"the budget cuts\")",
  "shortcut": ""
 },
 {
  "id": "ex3_10-30",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "If the ministry ________ the warning earlier, the crisis could have been prevented.",
  "options": [
   "had heeded",
   "heeded",
   "would heed",
   "has heeded"
  ],
  "answer": 0,
  "explanation": "Mixed Conditional (เหตุในอดีต earlier $\\rightarrow$ If + had + V.3, ผลในปัจจุบัน $\\rightarrow$ could have + V.3)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-31",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Neither the director nor the deputy directors ________ attending the international summit.",
  "options": [
   "has been",
   "are",
   "is",
   "was"
  ],
  "answer": 1,
  "explanation": "Neither A nor B ผันกริยาตามประธานตัวหลัง (the deputy directors = พหูพจน์)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-32",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "This new automated system operates much ________ than the old manual one.",
  "options": [
   "efficiently",
   "most efficiently",
   "efficient",
   "more efficiently"
  ],
  "answer": 3,
  "explanation": "ขยายกริยา operates ใช้ Adverb และมีคำว่า than จึงใช้ขั้นกว่า",
  "shortcut": ""
 },
 {
  "id": "ex3_10-33",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "It is mandatory that every candidate ________ a valid identification card on exam day.",
  "options": [
   "bring",
   "bringing",
   "brings",
   "brought"
  ],
  "answer": 0,
  "explanation": "โครงสร้าง Subjunctive: It is mandatory that + S. + V.inf (ไม่ผัน)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-34",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The new policy is intended to ________ administrative efficiency across all agencies.",
  "options": [
   "undermine",
   "diminish",
   "enhance",
   "obstruct"
  ],
  "answer": 2,
  "explanation": "enhance = เพิ่มพูน, ยกระดับ (ประสิทธิภาพ)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-35",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Due to a ________ in funding, several infrastructure projects had to be scaled back.",
  "options": [
   "surplus",
   "windfall",
   "shortfall",
   "boom"
  ],
  "answer": 2,
  "explanation": "shortfall in funding = การขาดแคลนงบประมาณ/เงินทุนไม่เพียงพอ",
  "shortcut": ""
 },
 {
  "id": "ex3_10-36",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "Civil servants must remain politically ________ while performing their official duties.",
  "options": [
   "radical",
   "biased",
   "neutral",
   "partial"
  ],
  "answer": 2,
  "explanation": "politically neutral = เป็นกลางทางการเมือง",
  "shortcut": ""
 },
 {
  "id": "ex3_10-37",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Vocabulary",
  "question": "The investigation revealed ________ evidence of misconduct by the former official.",
  "options": [
   "irrefutable",
   "vague",
   "dubious",
   "negligible"
  ],
  "answer": 0,
  "explanation": "irrefutable evidence = หลักฐานที่ไม่อาจโต้แย้งได้ (ชัดเจนมัดตัว)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-38",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "What is the main purpose of the 'CityVoice' application?",
  "options": [
   "To allow residents to pay utility bills online",
   "To enable citizens to report local maintenance issues directly to authorities",
   "To advertise local businesses in the municipality",
   "To provide real-time public bus schedules"
  ],
  "answer": 1,
  "explanation": "ตรงกับเนื้อหาในบทความ",
  "shortcut": "",
  "passage": "\"To enhance public participation in local governance, the municipality has launched an interactive mobile application called 'CityVoice'. Residents can use the app to report infrastructure issues such as potholes, broken streetlights, and illegal dumping directly to municipal maintenance teams. Users can also track the real-time resolution status of their submitted reports.\""
 },
 {
  "id": "ex3_10-39",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "Which of the following issues can be reported through the app?",
  "options": [
   "Damaged road surfaces and non-working streetlamps",
   "Noise complaints from neighbors",
   "Lost pets in the neighborhood",
   "Traffic violations by private vehicles"
  ],
  "answer": 0,
  "explanation": "ตรงกับคำว่า \"potholes, broken streetlights\"",
  "shortcut": "",
  "passage": "\"To enhance public participation in local governance, the municipality has launched an interactive mobile application called 'CityVoice'. Residents can use the app to report infrastructure issues such as potholes, broken streetlights, and illegal dumping directly to municipal maintenance teams. Users can also track the real-time resolution status of their submitted reports.\""
 },
 {
  "id": "ex3_10-40",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Reading Comprehension",
  "question": "What additional feature does the app offer to its users?",
  "options": [
   "Live progress updates on how their reports are being handled",
   "Reward points for every report submitted",
   "Free Wi-Fi hotspots across the city",
   "Direct video calls with the mayor"
  ],
  "answer": 0,
  "explanation": "ตรงกับประโยคสุดท้าย (\"track the real-time resolution status\")",
  "shortcut": "",
  "passage": "\"To enhance public participation in local governance, the municipality has launched an interactive mobile application called 'CityVoice'. Residents can use the app to report infrastructure issues such as potholes, broken streetlights, and illegal dumping directly to municipal maintenance teams. Users can also track the real-time resolution status of their submitted reports.\""
 },
 {
  "id": "ex3_10-41",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การจัดตั้ง \"กรม\" ขึ้นใหม่ในกระทรวง โดยไม่มีการกำหนดตำแหน่งหรืออัตราของข้าราชการหรือลูกจ้างเพิ่มขึ้น ให้ตราเป็นกฎหมายประเภทใด",
  "options": [
   "พระราชกฤษฎีกา",
   "พระราชบัญญัติ",
   "ประกาศกระทรวง",
   "กฎกระทรวง"
  ],
  "answer": 0,
  "explanation": "มาตรา 8 จัตวา การจัดตั้งกรมขึ้นใหม่โดยไม่มีการกำหนดตำแหน่งหรืออัตราเพิ่มขึ้น ให้ตราเป็นพระราชกฤษฎีกา (แต่ถ้ามีอัตราเพิ่มขึ้นต้องตราเป็นพระราชบัญญัติ)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-42",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ในกรณีที่ไม่มีผู้ดำรงตำแหน่งผู้ว่าราชการจังหวัด หรือมีแต่ไม่อาจปฏิบัติราชการได้ ใครเป็นผู้รักษาราชการแทน",
  "options": [
   "รองผู้ว่าราชการจังหวัด (หากมีหลายคนให้ปลัดกระทรวงมหาดไทยแต่งตั้งคนใดคนหนึ่ง)",
   "ปลัดจังหวัด",
   "นายอำเภอเมือง",
   "นายกองค์การบริหารส่วนจังหวัด"
  ],
  "answer": 0,
  "explanation": "มาตรา 56",
  "shortcut": ""
 },
 {
  "id": "ex3_10-43",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "ข้อใดคือความหมายของ \"การรักษาราชการแทน\"",
  "options": [
   "การมอบอำนาจเป็นหนังสือให้ผู้ใต้บังคับบัญชาทำแทนเฉพาะเรื่อง",
   "การโอนย้ายข้าราชการข้ามกระทรวง",
   "กรณีไม่มีผู้ดำรงตำแหน่งหรือมีแต่ไม่อาจปฏิบัติราชการได้ กฎหมายกำหนดให้ผู้ดำรงตำแหน่งรองลงมาทำหน้าที่แทนเป็นการชั่วคราวโดยมีอำนาจหน้าที่เต็มตามตำแหน่งนั้น",
   "การแต่งตั้งข้าราชการให้ดำรงตำแหน่งสูงขึ้นเป็นการถาวร"
  ],
  "answer": 2,
  "explanation": "มาตรา 41–49",
  "shortcut": ""
 },
 {
  "id": "ex3_10-44",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน",
  "question": "การแบ่งส่วนราชการภายใน \"กรม\" ออกเป็นกองหรือส่วนราชการอย่างอื่นที่มีฐานะเทียบเท่ากอง ต้องระบุอำนาจหน้าที่ของแต่ละส่วนราชการไว้ในกฎหมายใด",
  "options": [
   "พระราชบัญญัติ",
   "ข้อบัญญัติท้องถิ่น",
   "กฎกระทรวง",
   "พระราชกฤษฎีกา"
  ],
  "answer": 2,
  "explanation": "มาตรา 8 ฉ การแบ่งส่วนราชการภายในกรมและกำหนดอำนาจหน้าที่ให้ตราเป็นกฎกระทรวง",
  "shortcut": ""
 },
 {
  "id": "ex3_10-45",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในการปฏิบัติราชการเพื่อเกิดผลสัมฤทธิ์ต่อภารกิจของรัฐ ส่วนราชการต้องกำหนดเป้าหมาย แผนการทำงาน ระยะเวลาแล้วเสร็จ และงบประมาณที่จะต้องใช้ในแต่ละภารกิจ และต้องเผยแพร่ให้ใครทราบ",
  "options": [
   "เก็บเป็นความลับทางราชการ",
   "เฉพาะหัวหน้าส่วนราชการเท่านั้น",
   "ข้าราชการในหน่วยงานและประชาชนทราบ",
   "เฉพาะสำนักงบประมาณเท่านั้น"
  ],
  "answer": 2,
  "explanation": "มาตรา 10",
  "shortcut": ""
 },
 {
  "id": "ex3_10-46",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "เพื่อให้การปฏิบัติงานของส่วนราชการไม่มีขั้นตอนเกินความจำเป็น ส่วนราชการต้องจัดให้มีการกระจายอำนาจการตัดสินใจเกี่ยวกับการสั่ง การอนุญาต การอนุมัติ ไปยังผู้ดำรงตำแหน่งใด",
  "options": [
   "คณะรัฐมนตรี",
   "ผู้ดำรงตำแหน่งที่มีหน้าที่รับผิดชอบในการดำเนินการเรื่องนั้นโดยตรง",
   "รัฐมนตรีว่าการกระทรวงเพียงผู้เดียว",
   "ปลัดกระทรวงเพียงผู้เดียว"
  ],
  "answer": 1,
  "explanation": "มาตรา 27",
  "shortcut": ""
 },
 {
  "id": "ex3_10-47",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.ฎ. บ้านเมืองที่ดี",
  "question": "ในการปฏิบัติหน้าที่ของส่วนราชการ ต้องจัดให้มีระบบเครือข่ายสารสนเทศกลางของส่วนราชการ เพื่ออำนวยความสะดวกให้ประชาชนสามารถติดต่อสอบถามหรือขอรับบริการผ่านทางอิเล็กทรอนิกส์ได้ ตรงกับหลักการบริหารกิจการบ้านเมืองที่ดีข้อใด",
  "options": [
   "การอำนวยความสะดวกและการตอบสนองความต้องการของประชาชน",
   "การรวมศูนย์อำนาจการตัดสินใจ",
   "การเพิ่มค่าธรรมเนียมบริการสาธารณะ",
   "การจำกัดการเข้าถึงข้อมูลข่าวสาร"
  ],
  "answer": 0,
  "explanation": "มาตรา 6 (6) และมาตรา 30",
  "shortcut": ""
 },
 {
  "id": "ex3_10-48",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "ในการพิจารณาทางปกครอง เจ้าหน้าที่ต้องเปิดโอกาสให้คู่กรณีได้ทราบข้อเท็จจริงอย่างเพียงพอและมีโอกาสได้โต้แย้งและแสดงพยานหลักฐานของตน เว้นแต่ในกรณีใดที่กฎหมายยกเว้นให้ไม่ต้องให้โอกาสโต้แย้งก่อนออกคำสั่ง",
  "options": [
   "กรณีที่มีความจำเป็นรีบด่วนหากปล่อยให้เนิ่นช้าไปจะก่อให้เกิดความเสียหายอย่างร้ายแรงแก่ผู้หนึ่งผู้ใดหรือกระทบต่อประโยชน์สาธารณะ",
   "กรณีเป็นการให้สิทธิประโยชน์แก่ผู้ยื่นคำขอตามที่ขอทุกประการ",
   "กรณีข้อเท็จจริงเป็นที่ประจักษ์ชัดแจ้งอยู่แล้ว",
   "ถูกทุกข้อ"
  ],
  "answer": 3,
  "explanation": "มาตรา 30 ข้อยกเว้นการให้โอกาสโต้แย้งก่อนออกคำสั่งทางปกครอง",
  "shortcut": ""
 },
 {
  "id": "ex3_10-49",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "คำสั่งทางปกครองอาจสิ้นผลลงได้ด้วยเหตุใดต่อไปนี้",
  "options": [
   "มีการเพิกถอนคำสั่งทางปกครอง",
   "สิ้นสุดลงโดยเงื่อนเวลาหรือเงื่อนไขที่กำหนดไว้ในคำสั่งนั้น",
   "ผู้รับคำสั่งทางปกครองที่เป็นสิทธิเฉพาะตัวถึงแก่ความตาย",
   "ถูกทุกข้อ"
  ],
  "answer": 3,
  "explanation": "มาตรา 42 วรรคสอง การสิ้นผลของคำสั่งทางปกครอง",
  "shortcut": ""
 },
 {
  "id": "ex3_10-50",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง",
  "question": "การเพิกถอนคำสั่งทางปกครองที่ \"ชอบด้วยกฎหมาย\" ซึ่งเป็นการให้ประโยชน์แก่ผู้รับคำสั่ง จะกระทำได้เฉพาะในกรณีใด",
  "options": [
   "กฎหมายกำหนดให้เพิกถอนได้ หรือมีข้อสงวนสิทธิให้เพิกถอนได้ในคำสั่งนั้นเอง หรือผู้รับคำสั่งมิได้ปฏิบัติตามเงื่อนไขที่กำหนดไว้ในคำสั่งนั้น",
   "เพิกถอนได้ตลอดเวลาตามอำเภอใจของหัวหน้าหน่วยงาน",
   "เจ้าหน้าที่เปลี่ยนใจโดยไม่มีเหตุผลใดๆ",
   "ผู้รับคำสั่งเป็นฝ่ายตรงข้ามทางการเมือง"
  ],
  "answer": 0,
  "explanation": "มาตรา 53",
  "shortcut": ""
 },
 {
  "id": "ex3_10-51",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ในกรณีที่ผู้เสียหายยื่นคำขอต่อหน่วยงานของรัฐให้ชดใช้ค่าสินไหมทดแทน หน่วยงานของรัฐต้องออกใบรับคำขอให้ไว้เป็นหลักฐาน และต้องพิจารณาคำขอนั้นให้แล้วเสร็จภายใน 180 วัน หากมีเหตุจำเป็นไม่อาจพิจารณาให้แล้วเสร็จภายในกำหนดเวลาดังกล่าว ต้องรายงานขออนุมัติขยายระยะเวลาต่อใคร",
  "options": [
   "ประธานศาลฎีกา",
   "รัฐมนตรีเจ้าสังกัด หรือผู้กำกับดูแล (ขยายได้อีกไม่เกิน 180 วัน)",
   "ผู้ตรวจการแผ่นดิน",
   "เลขาธิการ ก.พ."
  ],
  "answer": 1,
  "explanation": "มาตรา 11 วรรคหนึ่ง",
  "shortcut": ""
 },
 {
  "id": "ex3_10-52",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "กรณีที่เจ้าหน้าที่กระทำละเมิดในการปฏิบัติหน้าที่โดย \"ประมาทเลินเล่ออย่างร้ายแรง\" และหน่วยงานของรัฐได้จ่ายค่าสินไหมทดแทนให้แก่ผู้เสียหายไปแล้ว หน่วยงานของรัฐสามารถเรียกร้องให้เจ้าหน้าที่ชดใช้เงินคืนได้ตามหลักเกณฑ์ใด",
  "options": [
   "คำนึงถึงระดับความร้ายแรงแห่งการกระทำและความเป็นธรรมในแต่ละกรณี โดยหักส่วนความรับผิดของหน่วยงานหรือระบบงานออกด้วย (หากมี)",
   "บังคับให้ชดใช้เต็มจำนวน 100% ทุกกรณีโดยห้ามลดหย่อน",
   "ไม่สามารถเรียกคืนได้เพราะถือว่าทำในหน้าที่",
   "ให้เจ้าหน้าที่รับผิดอย่างลูกหนี้ร่วมหากทำหลายคน"
  ],
  "answer": 0,
  "explanation": "มาตรา 8 วรรคสองและวรรคสาม",
  "shortcut": ""
 },
 {
  "id": "ex3_10-53",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. ความรับผิดทางละเมิด",
  "question": "ข้อใดคืออายุความในการใช้สิทธิไล่เบี้ยของหน่วยงานของรัฐต่อเจ้าหน้าที่ นับแต่วันที่หน่วยงานของรัฐได้ใช้ค่าสินไหมทดแทนให้แก่ผู้เสียหายไปแล้ว",
  "options": [
   "1 ปี",
   "2 ปี",
   "10 ปี",
   "5 ปี"
  ],
  "answer": 0,
  "explanation": "มาตรา 9 อายุความไล่เบี้ย 1 ปีนับแต่วันที่หน่วยงานของรัฐได้ใช้ค่าสินไหมทดแทน",
  "shortcut": ""
 },
 {
  "id": "ex3_10-54",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "มาตรฐานทางจริยธรรมข้อที่ 4 \"คิดถึงประโยชน์ส่วนรวมมากกว่าประโยชน์ส่วนตัว และมีจิตสาธารณะ\" หมายความว่าอย่างไร",
  "options": [
   "ทำงานล่วงเวลาโดยไม่เบิกค่าตอบแทนทุกวัน",
   "ยึดถือประโยชน์ของประเทศชาติและประชาชนเป็นสำคัญ ไม่นำตำแหน่งหน้าที่ไปแสวงหาประโยชน์ส่วนตนหรือพวกพ้อง",
   "ช่วยเหลือญาติพี่น้องให้ได้บรรจุเข้ารับราชการก่อนบุคคลอื่น",
   "บริจาคเงินเดือนทั้งหมดให้การกุศล"
  ],
  "answer": 1,
  "explanation": "มาตรา 5 (4)",
  "shortcut": ""
 },
 {
  "id": "ex3_10-55",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "ในกรณีที่องค์กรกลางบริหารงานบุคคลไม่จัดทำประมวลจริยธรรมภายในระยะเวลาที่กำหนด กฎหมายกำหนดให้องค์กรใดมีอำนาจจัดทำประมวลจริยธรรมแทนได้",
  "options": [
   "ศาลรัฐธรรมนูญ",
   "คณะกรรมการกฤษฎีกา",
   "คณะกรรมการมาตรฐานทางจริยธรรม (ก.ม.จ.)",
   "สำนักงานตรวจเงินแผ่นดิน"
  ],
  "answer": 2,
  "explanation": "มาตรา 6 วรรคสอง",
  "shortcut": ""
 },
 {
  "id": "ex3_10-56",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "พ.ร.บ. มาตรฐานทางจริยธรรม",
  "question": "การส่งเสริมและกำกับดูแลการปฏิบัติตามมาตรฐานทางจริยธรรมของหน่วยงานของรัฐ ต้องจัดให้มีการประเมินผลและรายงานผลการดำเนินการต่อองค์กรใดเป็นประจำทุกปี",
  "options": [
   "กระทรวงการต่างประเทศ",
   "ศาลปกครองสูงสุด",
   "คณะกรรมการมาตรฐานทางจริยธรรม (ก.ม.จ.) และคณะรัฐมนตรี",
   "สำนักงานคณะกรรมการการเลือกตั้ง"
  ],
  "answer": 2,
  "explanation": "มาตรา 13",
  "shortcut": ""
 },
 {
  "id": "ex3_10-57",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดเป็นเจ้าพนักงาน มีหน้าที่ในการยุติธรรม กระทำการหรือไม่กระทำการอย่างใดๆ ในตำแหน่งอันเป็นการมิชอบ เพื่อจะช่วยบุคคลหนึ่งบุคคลใดมิให้ต้องโทษ หรือให้รับโทษน้อยลง (มาตรา 200 วรรคแรก) ต้องระวางโทษจำคุกอย่างไร",
  "options": [
   "จำคุกไม่เกิน 1 ปี",
   "ประหารชีวิตสถานเดียว",
   "จำคุกตั้งแต่ 6 เดือนถึง 7 ปี และปรับตั้งแต่ 10,000 บาทถึง 140,000 บาท",
   "ปรับสถานเดียวไม่เกิน 5,000 บาท"
  ],
  "answer": 2,
  "explanation": "มาตรา 200 วรรคแรก",
  "shortcut": ""
 },
 {
  "id": "ex3_10-58",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ผู้ใดเป็นเจ้าพนักงาน มีหน้าที่ทำเอกสาร กรอกข้อความลงในเอกสาร หรือดูแลรักษาเอกสาร กระทำการรับรองเป็นหลักฐานว่าตนได้กระทำการอย่างใดขึ้น หรือว่าอย่างใดได้กระทำต่อหน้าตนอันเป็นความเท็จ (มาตรา 162) ข้อใดคือองค์ประกอบสำคัญของมาตรานี้",
  "options": [
   "เป็นเจ้าพนักงานที่มีหน้าที่เกี่ยวกับเอกสารนั้น + รับรองข้อความอันเป็นเท็จเป็นหลักฐาน",
   "เป็นประชาชนทั่วไปเขียนจดหมายโกหกเพื่อน",
   "เป็นเจ้าพนักงานทำเอกสารหล่นน้ำเปียกเสียหายโดยไม่ได้ตั้งใจ",
   "เป็นเจ้าพนักงานคัดลอกสำเนาเอกสารราชการตามระเบียบ"
  ],
  "answer": 0,
  "explanation": "องค์ประกอบความผิดตามมาตรา 162",
  "shortcut": ""
 },
 {
  "id": "ex3_10-59",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "เจ้าพนักงานเรียก รับ หรือยอมจะรับทรัพย์สินหรือประโยชน์อื่นใดสำหรับตนเองหรือผู้อื่นโดยมิชอบ เพื่อกระทำการหรือไม่กระทำการอย่างใดในตำแหน่ง ไม่ว่าการนั้นจะชอบหรือมิชอบด้วยหน้าที่ (มาตรา 149) มีระวางโทษสูงสุดถึงขั้นใด",
  "options": [
   "จำคุกตั้งแต่ 5 ปีถึง 20 ปี หรือจำคุกตลอดชีวิต และปรับตั้งแต่ 100,000 บาทถึง 400,000 บาท หรือประหารชีวิต",
   "จำคุกไม่เกิน 5 ปี",
   "จำคุกไม่เกิน 2 ปี",
   "ปรับไม่เกิน 10,000 บาท"
  ],
  "answer": 0,
  "explanation": "อัตราโทษสูงสุดตามมาตรา 149",
  "shortcut": ""
 },
 {
  "id": "ex3_10-60",
  "category": "law",
  "categoryName": "ความรู้และลักษณะการเป็นข้าราชการที่ดี",
  "subtopic": "ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)",
  "question": "ข้อใดคือความแตกต่างที่ชัดเจนระหว่าง \"มาตรา 147 (เจ้าพนักงานยักยอกทรัพย์)\" กับ \"มาตรา 151 (เจ้าพนักงานใช้อำนาจในตำแหน่งโดยทุจริต)\"",
  "options": [
   "มาตรา 147 คือการเบียดบังเอาทรัพย์ที่ตนมีหน้าที่ดูแลรักษาไปเป็นของตนหรือผู้อื่น ส่วนมาตรา 151 คือการใช้อำนาจในตำแหน่งหน้าที่จัดการทรัพย์โดยทุจริตให้รัฐเสียหาย (เช่น ฮั้วประมูลซื้อของแพงเกินจริง)",
   "ทั้งสองมาตราเหมือนกันทุกประการไม่มีข้อแตกต่าง",
   "มาตรา 147 ใช้กับประชาชนทั่วไป ส่วนมาตรา 151 ใช้กับข้าราชการ",
   "มาตรา 147 ไม่มีโทษจำคุก ส่วนมาตรา 151 มีโทษประหารชีวิต"
  ],
  "answer": 0,
  "explanation": "หลักเกณฑ์เปรียบเทียบมาตรา 147 และมาตรา 151",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-1",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She usually ______ to work by bus, but today she is driving.",
  "options": [
   "go",
   "gone",
   "goes",
   "going"
  ],
  "answer": 2,
  "explanation": "\"usually\" บอกกิจวัตร ใช้ Present Simple ประธานเอกพจน์ (She) กริยาเติม -s → goes",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-2",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The employees ______ the meeting when the manager arrived.",
  "options": [
   "were attending",
   "will attend",
   "are attending",
   "have attended"
  ],
  "answer": 0,
  "explanation": "เหตุการณ์ที่กำลังดำเนินอยู่ในอดีตแล้วมีอีกเหตุการณ์แทรก (when ... arrived) ใช้ Past Continuous → were attending",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-3",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "My brother ______ in Bangkok since 2018.",
  "options": [
   "has lived",
   "lives",
   "is living",
   "lived"
  ],
  "answer": 0,
  "explanation": "\"since 2018\" เริ่มในอดีตและยังต่อเนื่องถึงปัจจุบัน ใช้ Present Perfect → has lived",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-4",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "If it rains tomorrow, we ______ the outdoor activity.",
  "options": [
   "had postponed",
   "would postpone",
   "postponed",
   "will postpone"
  ],
  "answer": 3,
  "explanation": "If-clause แบบที่ 1 (If + Present Simple) ประโยคหลักใช้ will + V1 → will postpone",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-5",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Neither the manager nor the employees ______ satisfied with the new policy.",
  "options": [
   "are",
   "was",
   "is",
   "has been"
  ],
  "answer": 0,
  "explanation": "Neither ... nor ... กริยาผันตามประธานตัวใกล้ (the employees พหูพจน์) → are",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-6",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The documents must ______ before the deadline.",
  "options": [
   "be submitting",
   "be submitted",
   "submit",
   "have submitted"
  ],
  "answer": 1,
  "explanation": "เอกสารถูกส่ง ต้องเป็น Passive หลัง modal: must + be + V3 → be submitted",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-7",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "By the time we arrived at the station, the train ______.",
  "options": [
   "will leave",
   "leaves",
   "had left",
   "has left"
  ],
  "answer": 2,
  "explanation": "เหตุการณ์ที่เกิดก่อนอีกเหตุการณ์ในอดีต (By the time we arrived) ใช้ Past Perfect → had left",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-8",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "This is the most interesting book I ______.",
  "options": [
   "had ever reading",
   "have ever readed",
   "have ever read",
   "am ever reading"
  ],
  "answer": 2,
  "explanation": "โครงสร้าง the most ... + Present Perfect (I have ever + V3) และ read เป็นกริยาอปกติ V3 = read → have ever read",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-9",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Each of the applicants ______ required to complete the form.",
  "options": [
   "have been",
   "are",
   "were",
   "is"
  ],
  "answer": 3,
  "explanation": "\"Each of + นามพหูพจน์\" ถือเป็นเอกพจน์ → is",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-10",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "I look forward to ______ from you soon.",
  "options": [
   "hearing",
   "have heard",
   "hear",
   "be heard"
  ],
  "answer": 0,
  "explanation": "look forward to ... (to เป็นบุพบท) ตามด้วย V-ing → hearing",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-11",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The woman ______ works in the accounting department is my sister.",
  "options": [
   "whom",
   "which",
   "whose",
   "who"
  ],
  "answer": 3,
  "explanation": "relative pronoun แทนคนที่ทำหน้าที่ประธานของ works → who",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-12",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "If I ______ you, I would apply for that position.",
  "options": [
   "had been",
   "am",
   "were",
   "will be"
  ],
  "answer": 2,
  "explanation": "If-clause แบบที่ 2 (สมมติตรงข้ามปัจจุบัน) ใช้ were กับทุกประธาน → were",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-13",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "There isn't ______ information available about the new regulations.",
  "options": [
   "much",
   "many",
   "a few",
   "several"
  ],
  "answer": 0,
  "explanation": "information เป็นนามนับไม่ได้ ใช้ much ในประโยคปฏิเสธ → much",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-14",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The report ______ by the committee yesterday.",
  "options": [
   "reviewed",
   "was reviewed",
   "has reviewed",
   "is reviewing"
  ],
  "answer": 1,
  "explanation": "รายงานถูกตรวจ + yesterday → Passive แบบอดีต was + V3 → was reviewed",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-15",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "He is responsible ______ maintaining the computer system.",
  "options": [
   "to",
   "of",
   "with",
   "for"
  ],
  "answer": 3,
  "explanation": "be responsible for (รับผิดชอบต่อ) → for",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-16",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "I would rather ______ at home than go out tonight.",
  "options": [
   "to stay",
   "stay",
   "staying",
   "stayed"
  ],
  "answer": 1,
  "explanation": "would rather + V1 (than + V1) → stay",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-17",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The number of applicants ______ significantly since last year.",
  "options": [
   "has increased",
   "are increasing",
   "have increased",
   "increase"
  ],
  "answer": 0,
  "explanation": "\"The number of + นามพหูพจน์\" ถือเป็นเอกพจน์ และ since last year ใช้ Present Perfect → has increased",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-18",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She asked me where I ______.",
  "options": [
   "did I live",
   "was I living",
   "do live",
   "lived"
  ],
  "answer": 3,
  "explanation": "Indirect question (คำถามทางอ้อม) เรียงแบบบอกเล่า ประธาน + กริยา และเลื่อน tense ตาม asked → lived",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-19",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Despite ______ tired, he continued working.",
  "options": [
   "being",
   "to be",
   "be",
   "been"
  ],
  "answer": 0,
  "explanation": "Despite เป็นบุพบท ตามด้วยนามหรือ V-ing → being",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-20",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "You ______ smoke in this building. It is strictly prohibited.",
  "options": [
   "would not",
   "need not",
   "must not",
   "might not"
  ],
  "answer": 2,
  "explanation": "ห้ามเด็ดขาด (strictly prohibited) ใช้ must not → must not",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-21",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The equipment in this office ______ very expensive.",
  "options": [
   "are",
   "were",
   "have been",
   "is"
  ],
  "answer": 3,
  "explanation": "equipment เป็นนามนับไม่ได้ ใช้กริยาเอกพจน์ → is",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-22",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "If she had studied harder, she ______ the examination.",
  "options": [
   "would pass",
   "would have passed",
   "will have passed",
   "had passed"
  ],
  "answer": 1,
  "explanation": "If-clause แบบที่ 3 (If + had + V3) ประโยคหลักใช้ would have + V3 → would have passed",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-23",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The employee ______ computer was stolen reported the incident.",
  "options": [
   "whose",
   "whom",
   "who",
   "which"
  ],
  "answer": 0,
  "explanation": "แสดงความเป็นเจ้าของ (คอมพิวเตอร์ของพนักงาน) ใช้ whose + นาม → whose",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-24",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "We have not received the official announcement ______.",
  "options": [
   "already",
   "yet",
   "still",
   "ever"
  ],
  "answer": 1,
  "explanation": "ประโยคปฏิเสธ Present Perfect ท้ายประโยคใช้ yet (ยัง) → yet",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-25",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Not only the director but also his assistants ______ present at the meeting yesterday.",
  "options": [
   "has been",
   "was",
   "is",
   "were"
  ],
  "answer": 3,
  "explanation": "Not only A but also B กริยาผันตาม B (his assistants พหูพจน์) + yesterday เป็นอดีต → were",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-26",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The manager suggested ______ the meeting until next Monday.",
  "options": [
   "to postpone",
   "postpone",
   "postponing",
   "postponed"
  ],
  "answer": 2,
  "explanation": "suggest + V-ing → postponing",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-27",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "This problem is ______ complicated than we expected.",
  "options": [
   "more",
   "most",
   "much",
   "very"
  ],
  "answer": 0,
  "explanation": "ขั้นกว่า มี than ตามหลัง → more complicated → more",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-28",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "I have been working on this project ______ three months.",
  "options": [
   "for",
   "during",
   "since",
   "from"
  ],
  "answer": 0,
  "explanation": "บอกช่วงระยะเวลา (three months) ใช้ for → for",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-29",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The new policy will come into effect ______ January 1.",
  "options": [
   "on",
   "at",
   "in",
   "by"
  ],
  "answer": 0,
  "explanation": "วันที่เฉพาะเจาะจง (January 1) ใช้ on → on",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-30",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "It is essential that every applicant ______ the required documents.",
  "options": [
   "submitted",
   "submitting",
   "submits",
   "submit"
  ],
  "answer": 3,
  "explanation": "It is essential that + ประธาน + V1 (Subjunctive ไม่ผันกริยา) → submit",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-31",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The manager made the employee ______ the report.",
  "options": [
   "rewriting",
   "to rewrite",
   "rewrite",
   "rewritten"
  ],
  "answer": 2,
  "explanation": "make + กรรม + V1 (ไม่มี to) → rewrite",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-32",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Hardly had the meeting started ______ the electricity went out.",
  "options": [
   "when",
   "while",
   "than",
   "until"
  ],
  "answer": 0,
  "explanation": "Hardly had ... when ... (ทันทีที่ ... ก็ ...) คู่กับ when → when",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-33",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She is not accustomed to ______ under pressure.",
  "options": [
   "worked",
   "work",
   "working",
   "have worked"
  ],
  "answer": 2,
  "explanation": "be accustomed to (เคยชินกับ) to เป็นบุพบท ตามด้วย V-ing → working",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-34",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "A number of employees ______ requested additional training.",
  "options": [
   "was",
   "has",
   "is",
   "have"
  ],
  "answer": 3,
  "explanation": "\"A number of + นามพหูพจน์\" (หลาย ๆ) ถือเป็นพหูพจน์ → have",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-35",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The new software allows users ______ information more efficiently.",
  "options": [
   "access",
   "to access",
   "accessing",
   "accessed"
  ],
  "answer": 1,
  "explanation": "allow + กรรม + to V1 → to access",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-36",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "I wish I ______ more time to prepare for the examination.",
  "options": [
   "have",
   "had",
   "will have",
   "am having"
  ],
  "answer": 1,
  "explanation": "wish สมมติตรงข้ามปัจจุบัน ใช้ Past Simple → had",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-37",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The office is closed today, ______?",
  "options": [
   "doesn't it",
   "does it",
   "is it",
   "isn't it"
  ],
  "answer": 3,
  "explanation": "Tag question: ประโยคบอกเล่า is ใช้หางปฏิเสธ isn't it → isn't it",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-38",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "He speaks English ______ than his colleagues.",
  "options": [
   "fluent",
   "more fluently",
   "most fluently",
   "more fluent"
  ],
  "answer": 1,
  "explanation": "ขยายกริยา speaks ต้องใช้ adverb ขั้นกว่า (มี than) → more fluently",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-39",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "All employees are expected ______ the organization's regulations.",
  "options": [
   "follow",
   "to follow",
   "following",
   "followed"
  ],
  "answer": 1,
  "explanation": "be expected + to V1 → to follow",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-40",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The project cannot be completed ______ we receive additional funding.",
  "options": [
   "although",
   "because",
   "unless",
   "whereas"
  ],
  "answer": 2,
  "explanation": "unless = if not (โครงการเสร็จไม่ได้ ถ้าไม่ได้งบเพิ่ม) → unless",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-41",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "There are ______ applicants this year than there were last year.",
  "options": [
   "little",
   "much",
   "less",
   "fewer"
  ],
  "answer": 3,
  "explanation": "applicants เป็นนามนับได้พหูพจน์ ขั้นกว่าใช้ fewer → fewer",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-42",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "By next December, she ______ at this company for ten years.",
  "options": [
   "had worked",
   "will have worked",
   "has worked",
   "works"
  ],
  "answer": 1,
  "explanation": "By next December + ระยะเวลาต่อเนื่องถึงอนาคต ใช้ Future Perfect → will have worked",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-43",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The director, along with his assistants, ______ attending the conference.",
  "options": [
   "have been",
   "are",
   "is",
   "were"
  ],
  "answer": 2,
  "explanation": "A along with B กริยาผันตาม A (The director เอกพจน์) → is",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-44",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The information ______ in this report is confidential.",
  "options": [
   "containing",
   "contained",
   "contains",
   "has contained"
  ],
  "answer": 1,
  "explanation": "ย่อ relative clause แบบ Passive (which is contained) → contained",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-45",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She apologized ______ arriving late for the meeting.",
  "options": [
   "to",
   "with",
   "for",
   "about"
  ],
  "answer": 2,
  "explanation": "apologize for + V-ing (ขอโทษที่ ...) → for",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-46",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "No sooner had he arrived ______ the meeting began.",
  "options": [
   "when",
   "then",
   "while",
   "than"
  ],
  "answer": 3,
  "explanation": "No sooner had ... than ... (ทันทีที่ ... ก็ ...) → than",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-47",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "I had my computer ______ yesterday.",
  "options": [
   "repairing",
   "repair",
   "repaired",
   "to repair"
  ],
  "answer": 2,
  "explanation": "have + กรรม (สิ่งของ) + V3 (ให้คนอื่นทำให้) → repaired",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-48",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The employee denied ______ confidential information.",
  "options": [
   "to disclose",
   "disclose",
   "disclosing",
   "disclosed"
  ],
  "answer": 2,
  "explanation": "deny + V-ing → disclosing",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-49",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Mathematics ______ one of the most important subjects in this examination.",
  "options": [
   "is",
   "are",
   "have been",
   "were"
  ],
  "answer": 0,
  "explanation": "ชื่อวิชาที่ลงท้าย -s (Mathematics) ถือเป็นเอกพจน์ → is",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-50",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Although the task was difficult, the team ______ to complete it on time yesterday.",
  "options": [
   "manages",
   "has managed",
   "will manage",
   "managed"
  ],
  "answer": 3,
  "explanation": "มี yesterday เป็นเหตุการณ์ในอดีต ใช้ Past Simple → managed",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-51",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The government has introduced new measures in order ______ public services.",
  "options": [
   "improve",
   "improving",
   "to improve",
   "improved"
  ],
  "answer": 2,
  "explanation": "in order + to V1 (เพื่อที่จะ) → to improve",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-52",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Neither of the two proposals ______ acceptable to the director at present.",
  "options": [
   "have been",
   "are",
   "were",
   "is"
  ],
  "answer": 3,
  "explanation": "\"Neither of + นามพหูพจน์\" ถือเป็นเอกพจน์ + at present เป็นปัจจุบัน → is",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-53",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She would have attended the conference if she ______ about it earlier.",
  "options": [
   "has known",
   "knew",
   "had known",
   "would know"
  ],
  "answer": 2,
  "explanation": "If-clause แบบที่ 3 ประโยคหลัก would have + V3 ฝั่ง If ใช้ had + V3 → had known",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-54",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The man to ______ you were speaking is our new supervisor.",
  "options": [
   "whom",
   "whose",
   "who",
   "which"
  ],
  "answer": 0,
  "explanation": "หลังบุพบท (to) ใช้ relative pronoun รูปกรรม whom → whom",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-55",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "I prefer working independently ______ working in a large group.",
  "options": [
   "rather",
   "from",
   "than",
   "to"
  ],
  "answer": 3,
  "explanation": "prefer A to B (ชอบ A มากกว่า B) → to",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-56",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The committee recommended that the regulation ______ revised.",
  "options": [
   "be",
   "was",
   "is",
   "being"
  ],
  "answer": 0,
  "explanation": "recommend that + ประธาน + V1 (Subjunctive) Passive จึงเป็น be + V3 → be",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-57",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "You had better ______ the application form carefully.",
  "options": [
   "read",
   "to read",
   "reading",
   "have reading"
  ],
  "answer": 0,
  "explanation": "had better + V1 → read",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-58",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The conference was canceled ______ the severe weather conditions.",
  "options": [
   "although",
   "because",
   "because of",
   "even though"
  ],
  "answer": 2,
  "explanation": "หลังช่องว่างเป็นนามวลี (the severe weather conditions) ใช้บุพบท because of → because of",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-59",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "When I called him last night, he ______ dinner with his family.",
  "options": [
   "has",
   "has had",
   "was having",
   "will have"
  ],
  "answer": 2,
  "explanation": "เหตุการณ์ที่กำลังดำเนินอยู่ ณ เวลาหนึ่งในอดีต (When I called) ใช้ Past Continuous → was having",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-60",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Everyone in the department ______ completed the training course.",
  "options": [
   "have",
   "were",
   "are",
   "has"
  ],
  "answer": 3,
  "explanation": "Everyone ถือเป็นเอกพจน์ → has",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-61",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The more you practice, ______ you become.",
  "options": [
   "the confident",
   "more confident",
   "the more confident",
   "the most confident"
  ],
  "answer": 2,
  "explanation": "โครงสร้าง The + ขั้นกว่า ..., the + ขั้นกว่า ... (ยิ่ง ... ยิ่ง ...) → the more confident",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-62",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "He used to ______ to work every morning.",
  "options": [
   "walking",
   "walk",
   "walked",
   "walks"
  ],
  "answer": 1,
  "explanation": "used to + V1 (เคย ... เป็นประจำในอดีต) → walk",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-63",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "I am not sure whether the documents ______ yet.",
  "options": [
   "were delivering",
   "have delivered",
   "are delivering",
   "have been delivered"
  ],
  "answer": 3,
  "explanation": "เอกสารถูกส่ง (Passive) + yet ใช้ Present Perfect Passive → have been delivered",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-64",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She is capable ______ handling difficult situations.",
  "options": [
   "to",
   "for",
   "of",
   "with"
  ],
  "answer": 2,
  "explanation": "be capable of + V-ing (สามารถ) → of",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-65",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "If water reaches 100 degrees Celsius at standard atmospheric pressure, it ______.",
  "options": [
   "would boil",
   "had boiled",
   "boils",
   "would have boiled"
  ],
  "answer": 2,
  "explanation": "ความจริงทางวิทยาศาสตร์ ใช้ If-clause แบบที่ 0 (Present Simple ทั้งสองฝั่ง) → boils",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-66",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The police ______ investigating the incident at the moment.",
  "options": [
   "are",
   "has been",
   "is",
   "was"
  ],
  "answer": 0,
  "explanation": "police ใช้กับกริยาพหูพจน์เสมอ → are",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-67",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "He was too tired ______ working.",
  "options": [
   "continued",
   "continuing",
   "continue",
   "to continue"
  ],
  "answer": 3,
  "explanation": "too + adj + to V1 (เกินกว่าจะ ...) → to continue",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-68",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The meeting, ______ was scheduled for Monday, has been postponed.",
  "options": [
   "which",
   "whom",
   "who",
   "that"
  ],
  "answer": 0,
  "explanation": "non-defining relative clause (มีเครื่องหมาย ,) แทนสิ่งของต้องใช้ which ห้ามใช้ that → which",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-69",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She has difficulty ______ technical documents in English.",
  "options": [
   "understanding",
   "understand",
   "to understand",
   "understood"
  ],
  "answer": 0,
  "explanation": "have difficulty (in) + V-ing → understanding",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-70",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "We must finish the assignment ______ Friday at the latest.",
  "options": [
   "since",
   "by",
   "until",
   "during"
  ],
  "answer": 1,
  "explanation": "by + เวลา = ภายใน/ไม่เกิน (at the latest) → by",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-71",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Not until the meeting ended ______ the importance of the issue.",
  "options": [
   "he realized",
   "did he realize",
   "he did realize",
   "had he realize"
  ],
  "answer": 1,
  "explanation": "Not until ... ขึ้นต้นประโยค ประโยคหลักต้องสลับแบบคำถาม (Inversion) → did he realize",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-72",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The manager asked the employees ______ their personal information.",
  "options": [
   "update",
   "updated",
   "updating",
   "to update"
  ],
  "answer": 3,
  "explanation": "ask + กรรม + to V1 (ขอให้ ...) → to update",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-73",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Both the director and the deputy director ______ attending the meeting.",
  "options": [
   "was",
   "is",
   "are",
   "has been"
  ],
  "answer": 2,
  "explanation": "Both A and B ถือเป็นพหูพจน์ → are",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-74",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She wishes she ______ the opportunity last year.",
  "options": [
   "had taken",
   "takes",
   "has taken",
   "will take"
  ],
  "answer": 0,
  "explanation": "wish เสียดายเรื่องในอดีต (last year) ใช้ Past Perfect → had taken",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-75",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The government is committed to ______ the quality of public services.",
  "options": [
   "improve",
   "improved",
   "have improved",
   "improving"
  ],
  "answer": 3,
  "explanation": "be committed to (มุ่งมั่นที่จะ) to เป็นบุพบท ตามด้วย V-ing → improving",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-76",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "There is ______ evidence to support the claim, so further investigation is necessary.",
  "options": [
   "a few",
   "few",
   "little",
   "many"
  ],
  "answer": 2,
  "explanation": "evidence นับไม่ได้ และความหมายเชิงลบ (มีหลักฐานน้อยจึงต้องสืบต่อ) ใช้ little → little",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-77",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The applicant is qualified enough ______ the position.",
  "options": [
   "handle",
   "to handle",
   "handling",
   "handled"
  ],
  "answer": 1,
  "explanation": "adj + enough + to V1 → to handle",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-78",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Had I known about the problem, I ______ you immediately.",
  "options": [
   "would inform",
   "will inform",
   "would have informed",
   "had informed"
  ],
  "answer": 2,
  "explanation": "Had I known = If I had known (If-clause แบบที่ 3 ละ if) ประโยคหลัก would have + V3 → would have informed",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-79",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The scissors ______ on the desk next to the computer.",
  "options": [
   "has been",
   "are",
   "is",
   "was"
  ],
  "answer": 1,
  "explanation": "scissors เป็นนามพหูพจน์เสมอ → are",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-80",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Please let me know as soon as he ______.",
  "options": [
   "would arrive",
   "had arrived",
   "will arrive",
   "arrives"
  ],
  "answer": 3,
  "explanation": "Time clause (as soon as) ใช้ Present Simple แทนอนาคต → arrives",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-81",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The woman ______ at the reception desk is our new colleague.",
  "options": [
   "stood",
   "standing",
   "stands",
   "has stood"
  ],
  "answer": 1,
  "explanation": "ย่อ relative clause แบบ Active (who is standing) ใช้ V-ing → standing",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-82",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "My supervisor advised me ______ more attention to details.",
  "options": [
   "to pay",
   "paying",
   "pay",
   "paid"
  ],
  "answer": 0,
  "explanation": "advise + กรรม + to V1 → to pay",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-83",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "It has been five years since he ______ this organization.",
  "options": [
   "has joined",
   "joins",
   "joined",
   "had joined"
  ],
  "answer": 2,
  "explanation": "It has been ... since + Past Simple → joined",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-84",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The new system is not as efficient ______ the previous one.",
  "options": [
   "that",
   "than",
   "like",
   "as"
  ],
  "answer": 3,
  "explanation": "as + adj + as (เปรียบเทียบเท่ากัน) → as",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-85",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Under no circumstances ______ confidential information without permission.",
  "options": [
   "should employees disclose",
   "employees disclose should",
   "employees should disclose",
   "should disclose employees"
  ],
  "answer": 0,
  "explanation": "Under no circumstances ขึ้นต้นประโยค ต้องสลับแบบคำถาม (Inversion) → should employees disclose",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-86",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The documents need ______ before they can be approved.",
  "options": [
   "to review",
   "reviewed",
   "reviewing",
   "review"
  ],
  "answer": 2,
  "explanation": "need + V-ing มีความหมายเชิง Passive (ต้องได้รับการตรวจ) = need to be reviewed → reviewing",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-87",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She is one of the employees who ______ received special recognition.",
  "options": [
   "have",
   "has",
   "is",
   "was"
  ],
  "answer": 0,
  "explanation": "one of the employees who ... กริยาใน who-clause ผันตาม employees (พหูพจน์) → have",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-88",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "He speaks as if he ______ everything, although he actually knows very little.",
  "options": [
   "knows",
   "has known",
   "will know",
   "knew"
  ],
  "answer": 3,
  "explanation": "as if สมมติตรงข้ามความจริงปัจจุบัน ใช้ Past Simple → knew",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-89",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The organization aims ______ more efficient services to the public.",
  "options": [
   "to provide",
   "provide",
   "providing",
   "provided"
  ],
  "answer": 0,
  "explanation": "aim + to V1 (มุ่งที่จะ) → to provide",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-90",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Little ______ that his decision would affect the entire organization.",
  "options": [
   "he did know",
   "he knew",
   "did he know",
   "was he know"
  ],
  "answer": 2,
  "explanation": "Little ขึ้นต้นประโยค (เชิงปฏิเสธ) ต้องสลับแบบคำถาม (Inversion) → did he know",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-91",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The news about the new regulations ______ surprising to everyone yesterday.",
  "options": [
   "have been",
   "are",
   "were",
   "was"
  ],
  "answer": 3,
  "explanation": "news เป็นนามนับไม่ได้ (เอกพจน์) + yesterday เป็นอดีต → was",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-92",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "I regret ______ you that your application has been unsuccessful.",
  "options": [
   "informed",
   "to inform",
   "inform",
   "to informing"
  ],
  "answer": 1,
  "explanation": "regret + to V1 = เสียใจที่ต้องแจ้ง (เรื่องที่กำลังจะบอก) → to inform",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-93",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The report should ______ before the meeting yesterday.",
  "options": [
   "be submitting",
   "have submitted",
   "have been submitted",
   "have been submitting"
  ],
  "answer": 2,
  "explanation": "should have + V3 = ควรจะทำแต่ไม่ได้ทำในอดีต รายงานถูกส่งจึงเป็น Passive → have been submitted",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-94",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "She had her assistant ______ all the necessary documents.",
  "options": [
   "prepare",
   "prepared",
   "to prepare",
   "preparing"
  ],
  "answer": 0,
  "explanation": "have + กรรม (คน) + V1 (ให้ใครทำ) → prepare",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-95",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "He is interested not only in developing new software but also in ______ existing systems.",
  "options": [
   "improved",
   "improve",
   "to improve",
   "improving"
  ],
  "answer": 3,
  "explanation": "not only ... but also ... ต้องขนานกัน (in developing / in improving) → improving",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-96",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Were I in your position, I ______ the offer.",
  "options": [
   "will accept",
   "had accepted",
   "would accept",
   "would have accepted"
  ],
  "answer": 2,
  "explanation": "Were I = If I were (If-clause แบบที่ 2 ละ if) ประโยคหลัก would + V1 → would accept",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-97",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The supervisor insisted that the employee ______ on time every day.",
  "options": [
   "arrive",
   "arrives",
   "arrived",
   "arriving"
  ],
  "answer": 0,
  "explanation": "insist that + ประธาน + V1 (Subjunctive ไม่ผันกริยา) → arrive",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-98",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "Only after reviewing all the documents ______ the final decision yesterday.",
  "options": [
   "the committee made",
   "did the committee make",
   "the committee did make",
   "did the committee made"
  ],
  "answer": 1,
  "explanation": "Only after ... ขึ้นต้นประโยค ต้องสลับแบบคำถาม: did + ประธาน + V1 → did the committee make",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-99",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "The instructions were so complicated that ______ applicants could understand them.",
  "options": [
   "little",
   "much",
   "a little",
   "few"
  ],
  "answer": 3,
  "explanation": "applicants เป็นนามนับได้ และความหมายเชิงลบ (แทบไม่มีใครเข้าใจ) ใช้ few → few",
  "shortcut": ""
 },
 {
  "id": "exkp70_english-100",
  "category": "english",
  "categoryName": "วิชาภาษาอังกฤษ",
  "subtopic": "Grammar & Structure",
  "question": "By the time the new regulations take effect next month, all employees ______ the required training.",
  "options": [
   "had completed",
   "will have completed",
   "completed",
   "have completed"
  ],
  "answer": 1,
  "explanation": "By the time + Present Simple (อนาคต) ประโยคหลักใช้ Future Perfect → will have completed",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-1",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "8, 6, 70, 9, 8, 89, 10, 10, 110, 11, 12, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "124",
   "133",
   "139",
   "136"
  ],
  "answer": 1,
  "explanation": "แบ่งเป็นกลุ่มละ 3 ตัว ตัวที่ 3 = ตัวแรกยกกำลังสอง + ตัวที่สอง ($8^2+6=70,\\ 9^2+8=89,\\ 10^2+10=110 \\rightarrow 11^2+12=133$)",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-2",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{5}{8}$, $\\frac{7}{12}$, $\\frac{9}{24}$, $\\frac{11}{44}$, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{14}{72}$",
   "$\\frac{15}{72}$",
   "$\\frac{13}{74}$",
   "$\\frac{13}{72}$"
  ],
  "answer": 3,
  "explanation": "เศษบวกทีละ 2 ($5,7,9,11 \\rightarrow 13$) ส่วนผลต่าง $+4,+12,+20$ (เพิ่มทีละ 8) จึงต่อด้วย $+28$: $44+28=72 \\rightarrow \\frac{13}{72}$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-3",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{3}{5}$, $\\frac{6}{10}$, $\\frac{9}{25}$, $\\frac{12}{50}$, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{15}{85}$",
   "$\\frac{15}{87}$",
   "$\\frac{17}{85}$",
   "$\\frac{16}{85}$"
  ],
  "answer": 0,
  "explanation": "เศษบวกทีละ 3 ($\\rightarrow 15$) ส่วนผลต่าง $+5,+15,+25$ จึงต่อด้วย $+35$: $50+35=85 \\rightarrow \\frac{15}{85}$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-4",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "20, 27, 41, 62, 90, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "121",
   "129",
   "125",
   "123"
  ],
  "answer": 2,
  "explanation": "ผลต่าง $+7,+14,+21,+28$ (เพิ่มทีละ 7) ถัดไป $+35$: $90+35=125$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-5",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "8, 64, 216, 512, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "1,064",
   "904",
   "1,000",
   "936"
  ],
  "answer": 2,
  "explanation": "เลขคู่ยกกำลังสาม $2^3, 4^3, 6^3, 8^3 \\rightarrow 10^3=1000$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-6",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 9, 23, 48, 88, 147, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "241",
   "223",
   "217",
   "229"
  ],
  "answer": 3,
  "explanation": "ผลต่างชั้นแรก $7,14,25,40,59$ ผลต่างชั้นสอง $7,11,15,19$ (เพิ่มทีละ 4) ถัดไป $23$: $59+23=82,\\ 147+82=229$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-7",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "21, 23, 30, 45, 71, 111, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "156",
   "168",
   "172",
   "164"
  ],
  "answer": 1,
  "explanation": "ผลต่างชั้นแรก $2,7,15,26,40$ ผลต่างชั้นสอง $5,8,11,14$ (เพิ่มทีละ 3) ถัดไป $17$: $40+17=57,\\ 111+57=168$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-8",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "20, 56, 110, 182, 272, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "400",
   "360",
   "380",
   "370"
  ],
  "answer": 2,
  "explanation": "ผลต่าง $36,54,72,90$ (เพิ่มทีละ 18) ถัดไป $108$: $272+108=380$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-9",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "-14, -6, 8, 28, 54, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "77",
   "89",
   "95",
   "86"
  ],
  "answer": 3,
  "explanation": "ผลต่าง $8,14,20,26$ (เพิ่มทีละ 6) ถัดไป $32$: $54+32=86$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-10",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "4, 8, 1, 2, -5, -10, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "-20",
   "-14",
   "-17",
   "-15"
  ],
  "answer": 2,
  "explanation": "สลับ คูณ 2 กับ ลบ 7 ($4\\times2=8,\\ 8-7=1,\\ 1\\times2=2,\\ 2-7=-5,\\ -5\\times2=-10$) ถัดไปลบ 7: $-10-7=-17$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-11",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "13, 43, 15, 44, 17, 46, 19, 50, 21, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "52",
   "64",
   "62",
   "58"
  ],
  "answer": 3,
  "explanation": "อนุกรมซ้อน 2 ชุด ตัวที่ต้องหาอยู่ชุดตำแหน่งคู่ $43,44,46,50$ ผลต่าง $+1,+2,+4$ (คูณ 2) ถัดไป $+8$: $50+8=58$ (ชุดตำแหน่งคี่ $13,15,17,19,21$)",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-12",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "11, 3, 33, 12, 6, 72, 13, 9, 117, 14, 12, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "180",
   "176",
   "164",
   "168"
  ],
  "answer": 3,
  "explanation": "แบ่งกลุ่มละ 3 ตัว ตัวที่ 3 = ตัวแรก × ตัวที่สอง ($11\\times3=33,\\ 12\\times6=72,\\ 13\\times9=117 \\rightarrow 14\\times12=168$)",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-13",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "3, 3, 9, 7, 6, 42, 11, 9, 99, 15, 12, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "173",
   "159",
   "180",
   "166"
  ],
  "answer": 2,
  "explanation": "แบ่งกลุ่มละ 3 ตัว ตัวที่ 3 = ตัวแรก × ตัวที่สอง ($3\\times3=9,\\ 7\\times6=42,\\ 11\\times9=99 \\rightarrow 15\\times12=180$)",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-14",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{1}{7}$, $\\frac{2}{14}$, $\\frac{5}{28}$, $\\frac{10}{56}$, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{18}{112}$",
   "$\\frac{17}{112}$",
   "$\\frac{19}{112}$",
   "$\\frac{17}{114}$"
  ],
  "answer": 1,
  "explanation": "เศษ $1,2,5,10$ ผลต่าง $+1,+3,+5$ ถัดไป $+7 \\rightarrow 17$ ส่วนคูณ 2 ทุกครั้ง $56\\times2=112 \\rightarrow \\frac{17}{112}$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-15",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "7, 11, 43, 151, 407, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "985",
   "907",
   "1,024",
   "790"
  ],
  "answer": 1,
  "explanation": "ผลต่าง $4,32,108,256 = 4\\times1^3,\\ 4\\times2^3,\\ 4\\times3^3,\\ 4\\times4^3$ ถัดไป $4\\times5^3=500$: $407+500=907$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-16",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "30, 56, 90, 132, 182, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "244",
   "240",
   "228",
   "236"
  ],
  "answer": 1,
  "explanation": "ผลต่าง $26,34,42,50$ (เพิ่มทีละ 8) ถัดไป $58$: $182+58=240$ (หรือมองเป็น $5\\times6, 7\\times8, 9\\times10, 11\\times12, 13\\times14 \\rightarrow 15\\times16=240$)",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-17",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "4, 11, 25, 46, 74, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "100",
   "112",
   "109",
   "103"
  ],
  "answer": 2,
  "explanation": "ผลต่าง $+7,+14,+21,+28$ ถัดไป $+35$: $74+35=109$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-18",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "16, 4, 36, 64, 196, 484, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "1,296",
   "1,198",
   "1,345",
   "1,443"
  ],
  "answer": 0,
  "explanation": "ถอดรากที่สองได้ $4,2,6,8,14,22$ แต่ละตัว = ผลบวกสองตัวก่อนหน้า ถัดไป $14+22=36 \\rightarrow 36^2=1296$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-19",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "17, 26, 37, 50, 65, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "90",
   "82",
   "94",
   "86"
  ],
  "answer": 1,
  "explanation": "เลขยกกำลังสองบวก 1 ($4^2+1, 5^2+1, 6^2+1, 7^2+1, 8^2+1$) ถัดไป $9^2+1=82$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-20",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "36864, 18432, 4608, 2304, 576, 288, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "72",
   "69",
   "70",
   "71"
  ],
  "answer": 0,
  "explanation": "สลับ หาร 2 กับ หาร 4 ($36864\\div2=18432,\\ \\div4=4608,\\ \\div2=2304,\\ \\div4=576,\\ \\div2=288$) ถัดไปหาร 4: $288\\div4=72$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-21",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{3}{3}$, $\\frac{4}{6}$, $\\frac{7}{12}$, $\\frac{12}{24}$, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{19}{48}$",
   "$\\frac{21}{48}$",
   "$\\frac{20}{48}$",
   "$\\frac{19}{50}$"
  ],
  "answer": 0,
  "explanation": "เศษ $3,4,7,12$ ผลต่าง $+1,+3,+5$ ถัดไป $+7 \\rightarrow 19$ ส่วนคูณ 2 $\\rightarrow 48$ ได้ $\\frac{19}{48}$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-22",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{5}{3}$, $\\frac{6}{6}$, $\\frac{9}{12}$, $\\frac{14}{24}$, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{21}{48}$",
   "$\\frac{22}{48}$",
   "$\\frac{23}{48}$",
   "$\\frac{21}{50}$"
  ],
  "answer": 0,
  "explanation": "เศษ $5,6,9,14$ ผลต่าง $+1,+3,+5$ ถัดไป $+7 \\rightarrow 21$ ส่วนคูณ 2 $\\rightarrow 48$ ได้ $\\frac{21}{48}$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-23",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "4, 28, 32, 224, 228, 1596, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "1,668",
   "1,498",
   "1,600",
   "1,634"
  ],
  "answer": 2,
  "explanation": "สลับ คูณ 7 กับ บวก 4 ($4\\times7=28,\\ +4=32,\\ \\times7=224,\\ +4=228,\\ \\times7=1596$) ถัดไปบวก 4: $1600$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-24",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "12, 16, 32, 68, 132, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "232",
   "240",
   "224",
   "216"
  ],
  "answer": 0,
  "explanation": "ผลต่าง $4,16,36,64 = 2^2,4^2,6^2,8^2$ ถัดไป $10^2=100$: $132+100=232$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-25",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "9, 50, 14, 51, 29, 53, 54, 57, 89, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "63",
   "68",
   "65",
   "67"
  ],
  "answer": 2,
  "explanation": "อนุกรมซ้อน 2 ชุด ตัวที่ต้องหาอยู่ชุดตำแหน่งคู่ $50,51,53,57$ ผลต่าง $+1,+2,+4$ ถัดไป $+8$: $57+8=65$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-26",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "12, 49, 15, 50, 24, 52, 39, 56, 60, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "68",
   "60",
   "64",
   "58"
  ],
  "answer": 2,
  "explanation": "อนุกรมซ้อน 2 ชุด ตัวที่ต้องหาอยู่ชุดตำแหน่งคู่ $49,50,52,56$ ผลต่าง $+1,+2,+4$ ถัดไป $+8$: $56+8=64$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-27",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1708, 574, 196, 70, 28, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "16",
   "14",
   "12",
   "17"
  ],
  "answer": 1,
  "explanation": "มองย้อนกลับ: ตัวหลัง × 3 − 14 = ตัวหน้า ($28\\times3-14=70,\\ 70\\times3-14=196, \\dots$) ดังนั้นตัวถัดไป $= (28+14)\\div3 = 14$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-28",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "9, 13, 45, 153, 409, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "981",
   "837",
   "933",
   "909"
  ],
  "answer": 3,
  "explanation": "ผลต่าง $4,32,108,256 = 4\\times1^3, 4\\times2^3, 4\\times3^3, 4\\times4^3$ ถัดไป $4\\times5^3=500$: $409+500=909$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-29",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "22, 24, 27, 36, 56, 92, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "128",
   "135",
   "149",
   "170"
  ],
  "answer": 2,
  "explanation": "ผลต่างชั้นแรก $2,3,9,20,36$ ผลต่างชั้นสอง $1,6,11,16$ (เพิ่มทีละ 5) ถัดไป $21$: $36+21=57,\\ 92+57=149$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-30",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "5, 15, 36, 79, 166, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "354",
   "328",
   "367",
   "341"
  ],
  "answer": 3,
  "explanation": "คูณ 2 แล้วบวกเลขที่เพิ่มขึ้นทีละ 1 ($5\\times2+5=15,\\ 15\\times2+6=36,\\ 36\\times2+7=79,\\ 79\\times2+8=166$) ถัดไป $166\\times2+9=341$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-31",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{2}{11}$, $\\frac{3}{16}$, $\\frac{4}{31}$, $\\frac{5}{56}$, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{8}{91}$",
   "$\\frac{6}{93}$",
   "$\\frac{7}{91}$",
   "$\\frac{6}{91}$"
  ],
  "answer": 3,
  "explanation": "เศษบวกทีละ 1 $\\rightarrow 6$ ส่วน $11,16,31,56$ ผลต่าง $+5,+15,+25$ ถัดไป $+35 \\rightarrow 91$ ได้ $\\frac{6}{91}$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-32",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "8, 8, 72, 11, 10, 131, 14, 12, 208, 17, 14, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "331",
   "303",
   "345",
   "275"
  ],
  "answer": 1,
  "explanation": "แบ่งกลุ่มละ 3 ตัว ตัวที่ 3 = ตัวแรกยกกำลังสอง + ตัวที่สอง ($8^2+8=72,\\ 11^2+10=131,\\ 14^2+12=208 \\rightarrow 17^2+14=303$)",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-33",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "30, 31, 39, 54, 76, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "100",
   "105",
   "95",
   "90"
  ],
  "answer": 1,
  "explanation": "ผลต่าง $1,8,15,22$ (เพิ่มทีละ 7) ถัดไป $29$: $76+29=105$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-34",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "9, 14, 20, 28, 40, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "60",
   "54",
   "66",
   "51"
  ],
  "answer": 0,
  "explanation": "ผลต่าง $5,6,8,12$ ผลต่างชั้นสอง $+1,+2,+4$ (คูณ 2) ถัดไป $+8 \\rightarrow 20$: $40+20=60$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-35",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 50, 9, 44, 17, 38, 25, 32, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "33",
   "31",
   "35",
   "32"
  ],
  "answer": 0,
  "explanation": "อนุกรมซ้อน 2 ชุด ตัวที่ต้องหาอยู่ชุดตำแหน่งคี่ $1,9,17,25$ (บวกทีละ 8) ถัดไป $33$ (ชุดคู่ $50,44,38,32$ ลดทีละ 6)",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-36",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "11, 16, 36, 81, 161, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "307",
   "286",
   "272",
   "300"
  ],
  "answer": 1,
  "explanation": "ผลต่าง $5,20,45,80 = 5\\times1^2, 5\\times2^2, 5\\times3^2, 5\\times4^2$ ถัดไป $5\\times5^2=125$: $161+125=286$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-37",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "8, 9, 19, 58, 233, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "1,112",
   "1,139",
   "1,166",
   "1,193"
  ],
  "answer": 2,
  "explanation": "คูณด้วยเลขที่เพิ่มทีละ 1 แล้วบวก 1 ($8\\times1+1=9,\\ 9\\times2+1=19,\\ 19\\times3+1=58,\\ 58\\times4+1=233$) ถัดไป $233\\times5+1=1166$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-38",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "7, 2, 14, 10, 7, 70, 13, 12, 156, 16, 17, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "267",
   "287",
   "282",
   "272"
  ],
  "answer": 3,
  "explanation": "แบ่งกลุ่มละ 3 ตัว ตัวที่ 3 = ตัวแรก × ตัวที่สอง ($7\\times2=14,\\ 10\\times7=70,\\ 13\\times12=156 \\rightarrow 16\\times17=272$)",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-39",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "6, 12, 18, 36, 42, 84, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "90",
   "86",
   "98",
   "82"
  ],
  "answer": 0,
  "explanation": "สลับ คูณ 2 กับ บวก 6 ($6\\times2=12,\\ +6=18,\\ \\times2=36,\\ +6=42,\\ \\times2=84$) ถัดไปบวก 6: $90$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-40",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "120, 338, 724, 1326, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "2,350",
   "2,271",
   "2,192",
   "1,955"
  ],
  "answer": 2,
  "explanation": "เลขคี่ยกกำลังสามลบ 5 ($5^3-5=120,\\ 7^3-5=338,\\ 9^3-5=724,\\ 11^3-5=1326$) ถัดไป $13^3-5=2197-5=2192$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-41",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "0.8, 0.9, 1.1, 1.4, 1.8, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "2.4",
   "2.6",
   "2.3",
   "2.1"
  ],
  "answer": 2,
  "explanation": "ผลต่าง $0.1, 0.2, 0.3, 0.4$ ถัดไป $0.5$: $1.8+0.5=2.3$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-42",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "3, 43, 8, 38, 13, 33, 18, 28, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "25",
   "22",
   "23",
   "20"
  ],
  "answer": 2,
  "explanation": "อนุกรมซ้อน 2 ชุด ตัวที่ต้องหาอยู่ชุดตำแหน่งคี่ $3,8,13,18$ (บวกทีละ 5) ถัดไป $23$ (ชุดคู่ $43,38,33,28$ ลดทีละ 5)",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-43",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "0.5, 0.6, 0.8, 1.1, 1.5, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "2.3",
   "1.8",
   "2.0",
   "2.1"
  ],
  "answer": 2,
  "explanation": "ผลต่าง $0.1, 0.2, 0.3, 0.4$ ถัดไป $0.5$: $1.5+0.5=2.0$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-44",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "6, 12, 36, 90, 186, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "308",
   "336",
   "350",
   "294"
  ],
  "answer": 1,
  "explanation": "ผลต่าง $6,24,54,96 = 6\\times1^2, 6\\times2^2, 6\\times3^2, 6\\times4^2$ ถัดไป $6\\times5^2=150$: $186+150=336$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-45",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 3, 4, 7, 11, 18, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "30",
   "32",
   "31",
   "29"
  ],
  "answer": 3,
  "explanation": "แต่ละตัว = ผลบวกสองตัวก่อนหน้า (แบบฟีโบนัชชี) $11+18=29$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-46",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "4, 25, 49, 144, 361, 961, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "2,604",
   "2,812",
   "2,500",
   "2,708"
  ],
  "answer": 2,
  "explanation": "ถอดรากที่สองได้ $2,5,7,12,19,31$ แต่ละตัว = ผลบวกสองตัวก่อนหน้า ถัดไป $19+31=50 \\rightarrow 50^2=2500$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-47",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 39, 5, 33, 17, 27, 37, 21, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "59",
   "65",
   "61",
   "69"
  ],
  "answer": 1,
  "explanation": "อนุกรมซ้อน 2 ชุด ตัวที่ต้องหาอยู่ชุดตำแหน่งคี่ $1,5,17,37$ ผลต่าง $+4,+12,+20$ ถัดไป $+28$: $37+28=65$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-48",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{3}{2}$, $\\frac{2}{5}$, $\\frac{5}{8}$, $\\frac{7}{14}$, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{14}{23}$",
   "$\\frac{13}{23}$",
   "$\\frac{12}{23}$",
   "$\\frac{12}{25}$"
  ],
  "answer": 2,
  "explanation": "เศษ $3,2,5,7$ ตัวถัดไป = ผลบวกสองตัวก่อนหน้า $5+7=12$ ส่วน $2,5,8,14$ ผลต่าง $3,3,6$ (ผลต่างถัดไป = ผลบวกสองผลต่างก่อนหน้า) ถัดไป $3+6=9 \\rightarrow 23$ ได้ $\\frac{12}{23}$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-49",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{3}{7}$, $\\frac{7}{10}$, $\\frac{10}{18}$, $\\frac{17}{29}$, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{27}{50}$",
   "$\\frac{28}{48}$",
   "$\\frac{29}{48}$",
   "$\\frac{27}{48}$"
  ],
  "answer": 3,
  "explanation": "เศษ $3,7,10,17$ ตัวถัดไป = ผลบวกสองตัวก่อนหน้า $10+17=27$ ส่วน $7,10,18,29$ ผลต่าง $3,8,11$ (ผลต่างถัดไป = ผลบวกสองผลต่างก่อนหน้า) ถัดไป $8+11=19 \\rightarrow 48$ ได้ $\\frac{27}{48}$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-50",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "7, 45, 11, 40, 15, 35, 19, 30, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "25",
   "20",
   "26",
   "23"
  ],
  "answer": 3,
  "explanation": "อนุกรมซ้อน 2 ชุด ตัวที่ต้องหาอยู่ชุดตำแหน่งคี่ $7,11,15,19$ (บวกทีละ 4) ถัดไป $23$ (ชุดคู่ $45,40,35,30$ ลดทีละ 5)",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-51",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{2}{2}$, $\\frac{2}{4}$, $\\frac{4}{7}$, $\\frac{6}{12}$, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{10}{22}$",
   "$\\frac{12}{20}$",
   "$\\frac{11}{20}$",
   "$\\frac{10}{20}$"
  ],
  "answer": 3,
  "explanation": "เศษ $2,2,4,6$ ตัวถัดไป = ผลบวกสองตัวก่อนหน้า $4+6=10$ ส่วน $2,4,7,12$ ผลต่าง $2,3,5$ ถัดไป $3+5=8 \\rightarrow 20$ ได้ $\\frac{10}{20}$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-52",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "70000, 35000, 7000, 3500, 700, 350, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "79",
   "70",
   "73",
   "64"
  ],
  "answer": 1,
  "explanation": "สลับ หาร 2 กับ หาร 5 ($70000\\div2=35000,\\ \\div5=7000,\\ \\div2=3500,\\ \\div5=700,\\ \\div2=350$) ถัดไปหาร 5: $70$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-53",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "0.9, 1.1, 1.5, 2.1, 2.9, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "4.0",
   "3.9",
   "4.2",
   "3.7"
  ],
  "answer": 1,
  "explanation": "ผลต่าง $0.2, 0.4, 0.6, 0.8$ ถัดไป $1.0$: $2.9+1.0=3.9$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-54",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "8, 14, 62, 224, 608, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "1,409",
   "1,511",
   "1,256",
   "1,358"
  ],
  "answer": 3,
  "explanation": "ผลต่าง $6,48,162,384 = 6\\times1^3, 6\\times2^3, 6\\times3^3, 6\\times4^3$ ถัดไป $6\\times5^3=750$: $608+750=1358$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-55",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 9, 10, 19, 29, 48, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "68",
   "80",
   "74",
   "77"
  ],
  "answer": 3,
  "explanation": "แต่ละตัว = ผลบวกสองตัวก่อนหน้า ($1+9=10,\\ 9+10=19, \\dots$) ถัดไป $29+48=77$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-56",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "60, 121, 212, 339, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "508",
   "529",
   "445",
   "571"
  ],
  "answer": 0,
  "explanation": "เลขยกกำลังสามลบ 4 ($4^3-4=60,\\ 5^3-4=121,\\ 6^3-4=212,\\ 7^3-4=339$) ถัดไป $8^3-4=508$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-57",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1.2, 1.3, 1.5, 1.8, 2.2, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "2.5",
   "2.8",
   "3.0",
   "2.7"
  ],
  "answer": 3,
  "explanation": "ผลต่าง $0.1, 0.2, 0.3, 0.4$ ถัดไป $0.5$: $2.2+0.5=2.7$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-58",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "6, 9, 5, 20, 34, 59, 113, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "221",
   "201",
   "211",
   "206"
  ],
  "answer": 3,
  "explanation": "แต่ละตัว = ผลบวกสามตัวก่อนหน้า ($6+9+5=20,\\ 9+5+20=34, \\dots$) ถัดไป $34+59+113=206$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-59",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "5, 16, 50, 153, 463, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "1,394",
   "1,280",
   "1,337",
   "1,508"
  ],
  "answer": 0,
  "explanation": "คูณ 3 แล้วบวกเลขที่เพิ่มขึ้นทีละ 1 ($5\\times3+1=16,\\ 16\\times3+2=50,\\ 50\\times3+3=153,\\ 153\\times3+4=463$) ถัดไป $463\\times3+5=1394$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-60",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "4, 36, 64, 196, 484, 1296, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "3,595",
   "3,133",
   "3,210",
   "3,364"
  ],
  "answer": 3,
  "explanation": "ถอดรากที่สองได้ $2,6,8,14,22,36$ แต่ละตัว = ผลบวกสองตัวก่อนหน้า ถัดไป $22+36=58 \\rightarrow 58^2=3364$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-61",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2923, 979, 331, 115, 43, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "21",
   "18",
   "19",
   "17"
  ],
  "answer": 2,
  "explanation": "มองย้อนกลับ: ตัวหลัง × 3 − 14 = ตัวหน้า ($43\\times3-14=115,\\ 115\\times3-14=331, \\dots$) ดังนั้นตัวถัดไป $= (43+14)\\div3 = 19$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-62",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "9, 16, 27, 46, 81, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "146",
   "150",
   "148",
   "142"
  ],
  "answer": 2,
  "explanation": "ผลต่าง $7,11,19,35$ ผลต่างชั้นสอง $4,8,16$ (คูณ 2) ถัดไป $32$: $35+32=67,\\ 81+67=148$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-63",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 5, 11, 27, 65, 157, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "349",
   "359",
   "379",
   "369"
  ],
  "answer": 2,
  "explanation": "ตัวถัดไป = 2 × ตัวก่อนหน้า + ตัวก่อนหน้านั้น ($2\\times5+1=11,\\ 2\\times11+5=27,\\ 2\\times27+11=65,\\ 2\\times65+27=157$) ถัดไป $2\\times157+65=379$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-64",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "5, 11, 18, 26, 35, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "43",
   "45",
   "46",
   "47"
  ],
  "answer": 1,
  "explanation": "ผลต่าง $6,7,8,9$ ถัดไป $10$: $35+10=45$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-65",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "13, 18, 27, 44, 77, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "142",
   "148",
   "124",
   "160"
  ],
  "answer": 0,
  "explanation": "ผลต่าง $5,9,17,33$ (คูณ 2 ลบ 1) ถัดไป $33\\times2-1=65$: $77+65=142$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-66",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2048, 1024, 512, 256, 128, 64, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "32",
   "35",
   "33",
   "34"
  ],
  "answer": 0,
  "explanation": "หาร 2 ทุกครั้ง $64\\div2=32$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-67",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "$\\frac{3}{4}$, $\\frac{7}{8}$, $\\frac{11}{20}$, $\\frac{15}{40}$, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "$\\frac{21}{68}$",
   "$\\frac{20}{68}$",
   "$\\frac{19}{68}$",
   "$\\frac{19}{70}$"
  ],
  "answer": 2,
  "explanation": "เศษบวกทีละ 4 $\\rightarrow 19$ ส่วน $4,8,20,40$ ผลต่าง $+4,+12,+20$ ถัดไป $+28 \\rightarrow 68$ ได้ $\\frac{19}{68}$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-68",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "8, 14, 24, 42, 76, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "151",
   "142",
   "148",
   "133"
  ],
  "answer": 1,
  "explanation": "ผลต่าง $6,10,18,34$ (คูณ 2 ลบ 2) ถัดไป $34\\times2-2=66$: $76+66=142$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-69",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "30, 72, 132, 210, 306, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "404",
   "428",
   "420",
   "444"
  ],
  "answer": 2,
  "explanation": "ผลต่าง $42,60,78,96$ (เพิ่มทีละ 18) ถัดไป $114$: $306+114=420$ (หรือ $5\\times6, 8\\times9, 11\\times12, 14\\times15, 17\\times18 \\rightarrow 20\\times21=420$)",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-70",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "9, 54, 16, 55, 37, 57, 72, 61, 121, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "71",
   "75",
   "65",
   "69"
  ],
  "answer": 3,
  "explanation": "อนุกรมซ้อน 2 ชุด ตัวที่ต้องหาอยู่ชุดตำแหน่งคู่ $54,55,57,61$ ผลต่าง $+1,+2,+4$ ถัดไป $+8$: $61+8=69$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-71",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "7, 11, 17, 27, 45, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "79",
   "71",
   "91",
   "83"
  ],
  "answer": 0,
  "explanation": "ผลต่าง $4,6,10,18$ (คูณ 2 ลบ 2) ถัดไป $18\\times2-2=34$: $45+34=79$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-72",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "20, 22, 31, 52, 90, 150, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "252",
   "242",
   "237",
   "232"
  ],
  "answer": 2,
  "explanation": "ผลต่างชั้นแรก $2,9,21,38,60$ ผลต่างชั้นสอง $7,12,17,22$ (เพิ่มทีละ 5) ถัดไป $27$: $60+27=87,\\ 150+87=237$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-73",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "5, 7, 54, 7, 9, 88, 9, 11, 130, 11, 13, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "180",
   "192",
   "168",
   "186"
  ],
  "answer": 0,
  "explanation": "แบ่งกลุ่มละ 3 ตัว ตัวที่ 3 = (ตัวแรก + 1) × (ตัวที่สอง + 2) ($6\\times9=54,\\ 8\\times11=88,\\ 10\\times13=130$) ถัดไป $(11+1)\\times(13+2)=12\\times15=180$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-74",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 4, 10, 32, 130, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "678",
   "652",
   "626",
   "704"
  ],
  "answer": 1,
  "explanation": "คูณด้วยเลขที่เพิ่มทีละ 1 แล้วบวก 2 ($2\\times1+2=4,\\ 4\\times2+2=10,\\ 10\\times3+2=32,\\ 32\\times4+2=130$) ถัดไป $130\\times5+2=652$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-75",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 27, 10, 22, 34, 17, 74, 12, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "130",
   "138",
   "118",
   "126"
  ],
  "answer": 0,
  "explanation": "อนุกรมซ้อน 2 ชุด ตัวที่ต้องหาอยู่ชุดตำแหน่งคี่ $2,10,34,74$ ผลต่าง $+8,+24,+40$ (เพิ่มทีละ 16) ถัดไป $+56$: $74+56=130$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-76",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "8, 6, 44, 9, 9, 90, 10, 12, 154, 11, 15, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "263",
   "209",
   "218",
   "236"
  ],
  "answer": 3,
  "explanation": "แบ่งกลุ่มละ 3 ตัว ตัวที่ 3 = ตัวที่สองยกกำลังสอง + ตัวแรก ($6^2+8=44,\\ 9^2+9=90,\\ 12^2+10=154$) ถัดไป $15^2+11=236$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-77",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "7, 8, 7, 22, 37, 66, 125, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "219",
   "228",
   "210",
   "237"
  ],
  "answer": 1,
  "explanation": "แต่ละตัว = ผลบวกสามตัวก่อนหน้า ($7+8+7=22,\\ 8+7+22=37, \\dots$) ถัดไป $37+66+125=228$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-78",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "36, 64, 100, 144, 196, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "248",
   "256",
   "264",
   "280"
  ],
  "answer": 1,
  "explanation": "เลขคู่ยกกำลังสอง $6^2,8^2,10^2,12^2,14^2 \\rightarrow 16^2=256$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-79",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 6, 8, 15, 24, 40, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "68",
   "56",
   "59",
   "65"
  ],
  "answer": 3,
  "explanation": "แต่ละตัว = ผลบวกสองตัวก่อนหน้า + 1 ($1+6+1=8,\\ 6+8+1=15, \\dots$) ถัดไป $24+40+1=65$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-80",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "9, 54, 63, 378, 387, 2322, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "2,331",
   "2,283",
   "2,379",
   "2,475"
  ],
  "answer": 0,
  "explanation": "สลับ คูณ 6 กับ บวก 9 ($9\\times6=54,\\ +9=63,\\ \\times6=378,\\ +9=387,\\ \\times6=2322$) ถัดไปบวก 9: $2331$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-81",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "1, 4, 6, 11, 18, 30, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "53",
   "47",
   "49",
   "51"
  ],
  "answer": 2,
  "explanation": "แต่ละตัว = ผลบวกสองตัวก่อนหน้า + 1 ($1+4+1=6,\\ 4+6+1=11, \\dots$) ถัดไป $18+30+1=49$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-82",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "8, 13, 31, 98, 397, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "1,888",
   "1,990",
   "2,041",
   "2,143"
  ],
  "answer": 1,
  "explanation": "คูณด้วยเลขที่เพิ่มทีละ 1 แล้วบวก 5 ($8\\times1+5=13,\\ 13\\times2+5=31,\\ 31\\times3+5=98,\\ 98\\times4+5=397$) ถัดไป $397\\times5+5=1990$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-83",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "10, 40, 14, 41, 18, 43, 22, 47, 26, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "55",
   "57",
   "53",
   "51"
  ],
  "answer": 0,
  "explanation": "อนุกรมซ้อน 2 ชุด ตัวที่ต้องหาอยู่ชุดตำแหน่งคู่ $40,41,43,47$ ผลต่าง $+1,+2,+4$ ถัดไป $+8$: $47+8=55$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-84",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "7, 17, 43, 117, 335, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "1,027",
   "985",
   "1,048",
   "943"
  ],
  "answer": 1,
  "explanation": "คูณ 3 แล้วลบเลขที่เพิ่มทีละ 4 ($7\\times3-4=17,\\ 17\\times3-8=43,\\ 43\\times3-12=117,\\ 117\\times3-16=335$) ถัดไป $335\\times3-20=985$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-85",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "12, 19, 28, 39, 52, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "67",
   "73",
   "61",
   "58"
  ],
  "answer": 0,
  "explanation": "ผลต่าง $7,9,11,13$ ถัดไป $15$: $52+15=67$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-86",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 7, 14, 6, 9, 54, 10, 11, 110, 14, 13, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "209",
   "200",
   "182",
   "155"
  ],
  "answer": 2,
  "explanation": "แบ่งกลุ่มละ 3 ตัว ตัวที่ 3 = ตัวแรก × ตัวที่สอง ($2\\times7=14,\\ 6\\times9=54,\\ 10\\times11=110 \\rightarrow 14\\times13=182$)",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-87",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "3, 6, 3, 6, 3, 6, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "3",
   "6",
   "5",
   "2"
  ],
  "answer": 0,
  "explanation": "สลับ 3 กับ 6 ซ้ำไปเรื่อย ๆ ถัดไปคือ $3$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-88",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "3, 7, 3, 13, 23, 39, 75, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "137",
   "149",
   "143",
   "125"
  ],
  "answer": 0,
  "explanation": "แต่ละตัว = ผลบวกสามตัวก่อนหน้า ($3+7+3=13,\\ 7+3+13=23, \\dots$) ถัดไป $23+39+75=137$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-89",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2194, 736, 250, 88, 34, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "16",
   "19",
   "15",
   "18"
  ],
  "answer": 0,
  "explanation": "มองย้อนกลับ: ตัวหลัง × 3 − 14 = ตัวหน้า ($34\\times3-14=88,\\ 88\\times3-14=250, \\dots$) ดังนั้นตัวถัดไป $= (34+14)\\div3 = 16$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-90",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 4, 8, 14, 26, 48, 88, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "171",
   "156",
   "165",
   "162"
  ],
  "answer": 3,
  "explanation": "แต่ละตัว = ผลบวกสามตัวก่อนหน้า ($2+4+8=14,\\ 4+8+14=26, \\dots$) ถัดไป $26+48+88=162$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-91",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "14, 18, 34, 70, 134, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "230",
   "238",
   "226",
   "234"
  ],
  "answer": 3,
  "explanation": "ผลต่าง $4,16,36,64 = 2^2,4^2,6^2,8^2$ ถัดไป $10^2=100$: $134+100=234$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-92",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "2, 4, -1, -2, -7, -14, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "-19",
   "-22",
   "-21",
   "-16"
  ],
  "answer": 0,
  "explanation": "สลับ คูณ 2 กับ ลบ 5 ($2\\times2=4,\\ 4-5=-1,\\ -1\\times2=-2,\\ -2-5=-7,\\ -7\\times2=-14$) ถัดไปลบ 5: $-19$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-93",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "7, 35, 42, 210, 217, 1085, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "1,069",
   "1,115",
   "1,092",
   "1,138"
  ],
  "answer": 2,
  "explanation": "สลับ คูณ 5 กับ บวก 7 ($7\\times5=35,\\ +7=42,\\ \\times5=210,\\ +7=217,\\ \\times5=1085$) ถัดไปบวก 7: $1092$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-94",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "52, 67, 84, 103, 124, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "159",
   "141",
   "147",
   "135"
  ],
  "answer": 2,
  "explanation": "ผลต่าง $15,17,19,21$ ถัดไป $23$: $124+23=147$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-95",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "3, 12, 40, 125, 381, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "1,175",
   "1,075",
   "1,200",
   "1,150"
  ],
  "answer": 3,
  "explanation": "คูณ 3 แล้วบวกเลขที่เพิ่มขึ้นทีละ 1 ($3\\times3+3=12,\\ 12\\times3+4=40,\\ 40\\times3+5=125,\\ 125\\times3+6=381$) ถัดไป $381\\times3+7=1150$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-96",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "3, 7, 52, 7, 12, 151, 11, 17, 300, 15, 22, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "510",
   "521",
   "488",
   "499"
  ],
  "answer": 3,
  "explanation": "แบ่งกลุ่มละ 3 ตัว ตัวที่ 3 = ตัวที่สองยกกำลังสอง + ตัวแรก ($7^2+3=52,\\ 12^2+7=151,\\ 17^2+11=300$) ถัดไป $22^2+15=499$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-97",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "5, 12, 27, 58, 121, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "248",
   "262",
   "255",
   "269"
  ],
  "answer": 0,
  "explanation": "คูณ 2 แล้วบวกเลขที่เพิ่มขึ้นทีละ 1 ($5\\times2+2=12,\\ 12\\times2+3=27,\\ 27\\times2+4=58,\\ 58\\times2+5=121$) ถัดไป $121\\times2+6=248$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-98",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "12, 14, 18, 27, 44, 72, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "118",
   "114",
   "116",
   "108"
  ],
  "answer": 1,
  "explanation": "ผลต่างชั้นแรก $2,4,9,17,28$ ผลต่างชั้นสอง $2,5,8,11$ (เพิ่มทีละ 3) ถัดไป $14$: $28+14=42,\\ 72+42=114$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-99",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "8, 3, 14, 31, 76, 183, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "484",
   "414",
   "400",
   "442"
  ],
  "answer": 3,
  "explanation": "ตัวถัดไป = 2 × ตัวก่อนหน้า + ตัวก่อนหน้านั้น ($2\\times3+8=14,\\ 2\\times14+3=31,\\ 2\\times31+14=76,\\ 2\\times76+31=183$) ถัดไป $2\\times183+76=442$",
  "shortcut": ""
 },
 {
  "id": "exkp70_series-100",
  "category": "analytical",
  "categoryName": "ความสามารถในการคิดวิเคราะห์",
  "subtopic": "อนุกรม",
  "question": "3, 9, 18, 5, 10, 35, 7, 11, 60, 9, 12, ... ตัวเลขถัดไปคือข้อใด",
  "options": [
   "87",
   "91",
   "97",
   "93"
  ],
  "answer": 3,
  "explanation": "แบ่งกลุ่มละ 3 ตัว ตัวที่ 3 = ตัวแรกยกกำลังสอง + ตัวที่สอง ($3^2+9=18,\\ 5^2+10=35,\\ 7^2+11=60$) ถัดไป $9^2+12=93$",
  "shortcut": ""
 }
];
