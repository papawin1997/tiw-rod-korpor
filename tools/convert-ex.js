// แปลง ex/*.md -> questions-ex.js (QUESTION_BANK_EX)  ใช้: node tools/convert-ex.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const EX_DIR = path.join(ROOT, 'ex');
const OUT = path.join(ROOT, 'questions-ex.js');

const CATEGORIES = {
    1: ['analytical', 'ความสามารถในการคิดวิเคราะห์'],
    2: ['english', 'วิชาภาษาอังกฤษ'],
    3: ['law', 'ความรู้และลักษณะการเป็นข้าราชการที่ดี']
};

// ชื่อหัวข้อย่อยตามเลขส่วน ให้ตรงกับ QUESTION_BANK เดิมเพื่อไม่ให้ dropdown ซ้ำ
const SUBTOPICS = {
    '1.1': 'อนุกรม',
    '1.2': 'เงื่อนไขสัญลักษณ์',
    '1.3': 'คณิตศาสตร์ทั่วไป/สมการ',
    '1.4': 'อุปมาอุปไมยและตรรกศาสตร์',
    '1.5': 'ภาษาไทย (เรียงประโยค / จับใจความ / การใช้คำ)',
    '2.1': 'Conversation',
    '2.2': 'Grammar & Structure',
    '2.3': 'Vocabulary',
    '2.4': 'Reading Comprehension',
    '3.1': 'พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน',
    '3.2': 'พ.ร.ฎ. บ้านเมืองที่ดี',
    '3.3': 'พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง',
    '3.4': 'พ.ร.บ. ความรับผิดทางละเมิด',
    '3.5': 'พ.ร.บ. มาตรฐานทางจริยธรรม',
    '3.6': 'ประมวลกฎหมายอาญา (ตำแหน่งหน้าที่)'
};

const LETTERS = ['ก', 'ข', 'ค', 'ง'];

// ล้าง markdown เพราะเว็บแสดงด้วย textContent: **ข้อสรุปที่ 1:** -> ข้อสรุปที่ 1:  |  **ผิด** -> "ผิด"  |  *italic* -> italic  |  \_ -> _
const clean = s => s
    .replace(/\\_/g, '_')
    .replace(/\*\*([^*]+:)\*\*/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '"$1"')
    .replace(/\*([^*\s][^*]*)\*/g, '$1')
    .trim();

// ต้นฉบับเฉลยเอียงไปทาง ก/ข จึงสลับลำดับตัวเลือก แบบ seed จาก id (รันซ้ำได้ลำดับเดิม)
// ไม่สลับ: ตัวเลือกอ้างตัวเลือกอื่น ("ถูกทุกข้อ"), เฉลยอ้างตัวอักษร ("ข้อ ก. ..."), เงื่อนไขสัญลักษณ์ (ตัวเลือกชุดมาตรฐาน)
const OPTION_REF = /ทุกข้อ|ข้างต้น|ถูกทั้ง|ผิดทั้ง|ข้อ\s*[กขคง]|[กขคง]\.?\s*(และ|หรือ|,)\s*[กขคง]|above|all of|none of|both/i;
const LETTER_REF = /(^|[\s("'])[กขคง]\.(\s|$|\))|ข้อ\s*[กขคง](\s|\.|$)|ตัวเลือก\s*[กขคง]/;

function shuffleOptions(q) {
    if (q.subtopic === 'เงื่อนไขสัญลักษณ์' || q.options.some(o => OPTION_REF.test(o)) || LETTER_REF.test(q.explanation)) return q;
    let seed = [...q.id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
    const rand = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
    const order = [0, 1, 2, 3];
    for (let i = 3; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }
    const options = order.map(i => q.options[i]);
    const answer = order.indexOf(q.answer);
    if (options[answer] !== q.options[q.answer]) throw new Error(`${q.id}: สลับตัวเลือกแล้วเฉลยเพี้ยน`);
    return { ...q, options, answer };
}

function parseFile(file) {
    const setId = path.basename(file, '.md');
    const text = fs.readFileSync(file, 'utf8');
    const fail = msg => { throw new Error(`${setId}.md: ${msg}`); };

    if ((text.match(/\$/g) || []).length % 2) fail('จำนวน $ เป็นคี่ (มี $ ที่ไม่ใช่สูตร?)');

    const [examPart, answerPart] = text.split(/^## เฉลย.*$/m);
    if (!answerPart) fail('ไม่พบหัวข้อ "## เฉลย..."');

    const questions = [];
    const groups = []; // { from, to, text } คำชี้แจง / Passage ที่ใช้ร่วมหลายข้อ
    let cat = null, sub = null, q = null, group = null;

    for (const raw of examPart.split('\n')) {
        const line = raw.trim();
        let m;
        if ((m = line.match(/^## หมวดที่ (\d)/))) { cat = CATEGORIES[m[1]] || fail(`ไม่รู้จักหมวด ${m[1]}`); q = null; continue; }
        if ((m = line.match(/^### ส่วนที่ (\d\.\d)/))) { sub = SUBTOPICS[m[1]] || fail(`ไม่รู้จักส่วนที่ ${m[1]}`); q = null; continue; }
        if ((m = line.match(/^>?\s*\*\*(?:คำชี้แจง|Passage) \(ข้อ (\d+)[–-](\d+)\):\*\*\s*(.*)$/))) {
            group = { from: +m[1], to: +m[2], text: m[3] };
            groups.push(group);
            q = null;
            continue;
        }
        if (group && line.startsWith('> ')) { group.text = (group.text + '\n' + line.slice(2)).trim(); continue; }
        if ((m = line.match(/^\*\*ข้อ (\d+)\.\*\*\s*(.*)$/))) {
            group = null;
            if (!cat || !sub) fail(`ข้อ ${m[1]} อยู่นอกหมวด/ส่วน`);
            q = { no: +m[1], cat, sub, question: m[2], options: [] };
            questions.push(q);
            continue;
        }
        if (!q || !line || line === '---') continue;
        if ((m = line.match(/^\* ([กขคง])\. (.*)$/))) { q.options.push(clean(m[2])); continue; }
        q.question += '\n' + line.replace(/^\* /, '');
    }

    const answers = {};
    for (const m of answerPart.matchAll(/^(\d+)\. \*\*ตอบ ([กขคง])\..*?\*\*\s*—\s*(.*)$/gm)) {
        answers[m[1]] = { answer: LETTERS.indexOf(m[2]), explanation: m[3].trim() };
    }

    return questions.map(q => {
        if (q.options.length !== 4) fail(`ข้อ ${q.no} มีตัวเลือก ${q.options.length} ตัว`);
        const a = answers[q.no] || fail(`ข้อ ${q.no} ไม่พบเฉลย`);
        const g = groups.find(g => q.no >= g.from && q.no <= g.to);
        const out = {
            id: `ex${setId}-${q.no}`,
            category: q.cat[0],
            categoryName: q.cat[1],
            subtopic: q.sub,
            question: clean(q.question.split('\n').map(clean).join('\n')),
            options: q.options,
            answer: a.answer,
            explanation: clean(a.explanation),
            shortcut: ''
        };
        if (g) out.passage = clean(g.text);
        return shuffleOptions(out);
    });
}

const files = fs.readdirSync(EX_DIR)
    .filter(f => f.endsWith('.md'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

const all = [];
for (const f of files) {
    const qs = parseFile(path.join(EX_DIR, f));
    const count = c => qs.filter(q => q.category === c).length;
    console.log(`${f}: ${qs.length} ข้อ (คิดวิเคราะห์ ${count('analytical')}, อังกฤษ ${count('english')}, กฎหมาย ${count('law')})`);
    all.push(...qs);
}

const ids = new Set(all.map(q => q.id));
if (ids.size !== all.length) throw new Error('มี id ซ้ำ');

fs.writeFileSync(OUT,
    '// สร้างอัตโนมัติจาก ex/*.md ด้วย node tools/convert-ex.js ห้ามแก้ไฟล์นี้ตรง ๆ\n' +
    'const QUESTION_BANK_EX = ' + JSON.stringify(all, null, 1) + ';\n');
console.log(`รวม ${all.length} ข้อ -> ${path.relative(ROOT, OUT)}`);
