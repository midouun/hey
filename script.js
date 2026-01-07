// بيانات العائلة والشخصيات
const charactersData = [
    {
        name: "مسك",
        nickname: "مسوكة (لقب ميلود)",
        age: 21,
        gender: "female",
        desc: "فتاة أصيلة ومقاومة تحارب الشر. تدرس نفس تخصص سلمى. شغوفة ومرحة وتحب الضحك. تعشق القطط ولديها عنزة بيضاء. تحب الطبخ، وغالباً ما نجدها تتحدث مع أخيها لخضر. هي منتقبة وصديقة مقربة لهند وهاجر وسلمى."
    },
    {
        name: "سلمى",
        nickname: "سلملم (لقب ميلود)",
        age: 21,
        gender: "female",
        desc: "فتاة صالحة ومنتقبة، تهتم جداً بأحوال البنات وتذكرهم دائماً بمكارم الأخلاق والدين. تدرس نفس تخصص مسك وتعتبر من أقرب الصديقات لها."
    },
    {
        name: "آمال",
        nickname: "مولان (لقب ميلود)",
        age: 21,
        gender: "female",
        desc: "خبيرة فهم الآخرين، كالبئر العميق للأسرار. تستمع بصمت وتراقب وتتقبل الأفكار برحابة صدر. هي منتقبة ومرتبطة بمينو (أكبر منه بسنتين)."
    },
    {
        name: "هند",
        nickname: "هنود (لقب ميلود)",
        age: 19,
        gender: "female",
        desc: "صديقة مقربة جداً للبنات، عمرها مثل عمر لخضر وهاجر. هي أيضاً منتقبة."
    },
    {
        name: "هاجر",
        nickname: "أم حذيفة",
        age: 19,
        gender: "female",
        desc: "تلقب بأم حذيفة، منتقبة وصديقة مقربة جداً للبنات، في نفس عمر لخضر وهند."
    },
    {
        name: "إكرام",
        nickname: "عيكوو (لقب ميلود)",
        age: 17,
        gender: "female",
        desc: "الفتاة الفضولية، تسعى لارتداء النقاب قريباً بإذن الله. في نفس عمر فوفا ووهيبة."
    },
    {
        name: "فوفا",
        nickname: "فوفانا (لقب ميلود)",
        age: 17,
        gender: "female",
        desc: "في السابعة عشر من عمرها، صديقة لإكرام ووهيبة."
    },
    {
        name: "لخضر",
        nickname: "الأخ",
        age: 19,
        gender: "male",
        desc: "يتمنى الزواج بفتاة بيضاء ذات عيون خضراء. تجده دائماً يتحدث مع أخته مسك التي تستمع له باهتمام."
    },
    {
        name: "مينو",
        nickname: "مينو",
        age: 19,
        gender: "male",
        desc: "مرتبط بآمال (مولان)، وهو في نفس عمر محمد ولخضر."
    },
    {
        name: "ميلود",
        nickname: "صاحب الألقاب",
        age: "غير محدد",
        gender: "male",
        desc: "راوي القصة، الأخ الذي يعتبر كل البنات أخواته، مشهور بإطلاق الألقاب المميزة على الجميع."
    },
    // بقية الأسماء للعرض
    { name: "محمد", nickname: "محمد", age: 19, gender: "male", desc: "في نفس عمر لخضر ومينو." },
    { name: "وهيبة", nickname: "وهيبة", age: 17, gender: "female", desc: "في نفس عمر إكرام وفوفا." },
    { name: "نارو", nickname: "نارو", age: "غير محدد", gender: "female", desc: "إحدى شخصيات العائلة المميزة." },
    { name: "مولان", nickname: "مولان", age: "غير محدد", gender: "female", desc: "إحدى شخصيات العائلة المميزة." },
    { name: "لمياء", nickname: "لمياء", age: "غير محدد", gender: "female", desc: "إحدى شخصيات العائلة المميزة." },
    { name: "سومية", nickname: "سومية", age: "غير محدد", gender: "female", desc: "إحدى شخصيات العائلة المميزة." },
];

// عناصر DOM
const charactersList = document.getElementById('characters-list');
const modal = document.getElementById('info-modal');
const closeBtn = document.querySelector('.close-btn');

// دالة لعرض الأزرار
function displayCharacters() {
    charactersData.forEach(char => {
        const btn = document.createElement('div');
        btn.classList.add('char-btn');
        // إذا كان هناك لقب مميز من ميلود نعرضه، وإلا نعرض الاسم
        btn.innerText = char.name; 
        
        btn.onclick = () => showCharacterDetails(char);
        charactersList.appendChild(btn);
    });
}

// دالة لعرض تفاصيل الشخصية
function showCharacterDetails(char) {
    document.getElementById('char-name').innerText = char.name;
    document.getElementById('char-nickname').innerText = char.nickname;
    document.getElementById('char-age').innerText = char.age + " سنة";
    document.getElementById('char-desc').innerText = char.desc;
    
    // تغيير لون الحدود حسب الجنس (تجميلي)
    const content = document.querySelector('.modal-content');
    if (char.gender === 'male') {
        content.style.borderTopColor = '#3b82f6'; // أزرق للأولاد
    } else {
        content.style.borderTopColor = '#db2777'; // وردي للبنات
    }

    modal.classList.remove('hidden');
}

// إغلاق النافذة
closeBtn.onclick = () => {
    modal.classList.add('hidden');
}

// إغلاق النافذة عند الضغط خارجها
window.onclick = (event) => {
    if (event.target == modal) {
        modal.classList.add('hidden');
    }
}

// تشغيل اللعبة
displayCharacters();
