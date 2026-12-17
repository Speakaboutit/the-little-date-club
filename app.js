// CONFIG: add your Supabase project URL and anon key after creating the project.
// Never put your WhatsApp access token or service-role key in this file.
const SUPABASE_URL = "https://jomgzetukylqskewwqsx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_mD5hq14t1Mmlk4bj-W9xUg_G_N1nVP5";
const supabaseClient = (SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const $ = id => document.getElementById(id);
const welcome=$('welcome'), wizard=$('wizard'), done=$('done');
let step=0, noCount=0;
const answers={date:"",customDate:"",time:"",plan:[],customPlan:"",bring:[],then:[],customThen:"",note:""};
const steps=[
 {label:"PICK A DATE",title:"When are you free, Rose?",hint:"Pick the day that works best for you.",type:"date"},
 {label:"PICK A PLAN",title:"Where should we go?",hint:"Choose as many as you like.",type:"plan"},
 {label:"THE LITTLE EXTRAS",title:"What should I bring?",hint:"You can select more than one.",type:"bring"},
 {label:"AFTER THAT…",title:"And then what?",hint:"Choose the little things you'd enjoy.",type:"then"},
 {label:"ONE LAST THING",title:"Anything else, madam?",hint:"Add a time or a tiny note for the Date Department.",type:"extra"}
];
const options={
 date:["Today","Tomorrow","Saturday","Sunday","Surprise me","Choose a date"],
 plan:["☕ Coffee","🚶 Long walk","🌷 Garden","🛍️ Mall","🍟 Something to eat","🏠 My hostel","💌 Her own suggestion"],
 bring:["🌹 Flowers","🍫 Chocolate","🫶 Just me","😭 Ragebaiting","🎵 Playlist"],
 then:["🍬 Something sweet","🍰 Our dessert","🤝 Holding hands","💌 Custom suggestion","🧸 Cuddling","🚶 More walk","🏠 Going home (NOT ALLOWED)"]
};
function show(el){[welcome,wizard,done].forEach(x=>x.classList.add('hidden'));el.classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});}
$('yesBtn').onclick=()=>{step=0;render();show(wizard)};
$('noBtn').onclick=()=>{noCount++;const messages=["Interesting choice. Incorrect, but interesting. 😌","The No button is experiencing technical difficulties.","Rose. Please consult your heart again. 🧸","This button has been reported to the Date Department.","A tiny bear is disappointed in this decision. 😭","Okay, dramatic pause… try the other button?"]; $('tease').textContent=messages[Math.min(noCount-1,messages.length-1)]; const b=$('noBtn'); b.style.transform=`translate(${(Math.random()-.5)*90}px,${(Math.random()-.5)*28}px)`; if(noCount%3===0)$('yesBtn').textContent="YES PLEASE 😭♡";};
$('backBtn').onclick=()=>{if(step===0){show(welcome);return;}step--;render();};
$('nextBtn').onclick=async()=>{if(!validStep())return;if(step<steps.length-1){step++;render();}else await submit();};
function validStep(){if(step===0&&!answers.date){alert("Pick a date first, Rose ♡");return false;}if(step===1&&!answers.plan.length){alert("Pick at least one plan ♡");return false;}if(step===2&&!answers.bring.length){alert("Choose what I should bring ♡");return false;}if(step===3&&!answers.then.length){alert("Choose what happens next ♡");return false;}return true;}
function render(){const s=steps[step];$('stepLabel').textContent=s.label;$('stepCount').textContent=`${step+1} / ${steps.length}`;$('progress').style.width=`${(step+1)/steps.length*100}%`;let html=`<div class="question-kicker">A LITTLE DATE PLANNING</div><h2 class="question">${s.title}</h2><p class="hint">${s.hint}</p>`;
 if(s.type==="date"){html+=`<div class="choices">${options.date.map(v=>choice(v,answers.date===v)).join('')}</div>`;if(answers.date==="Choose a date")html+=`<label class="field-label">Your date</label><input class="field" id="customDate" type="date" value="${answers.customDate}" min="${new Date().toISOString().slice(0,10)}">`;}
 if(s.type==="plan"){html+=`<div class="choices">${options.plan.map(v=>choice(v,answers.plan.includes(v))).join('')}</div>`;if(answers.plan.includes("💌 Her own suggestion"))html+=`<label class="field-label">Your suggestion</label><input class="field" id="customPlan" placeholder="Tell me your idea…" value="${esc(answers.customPlan)}">`;}
 if(s.type==="bring")html+=`<div class="choices">${options.bring.map(v=>choice(v,answers.bring.includes(v))).join('')}</div>`;
 if(s.type==="then"){html+=`<div class="choices">${options.then.map(v=>choice(v,answers.then.includes(v),v.startsWith("🏠"))).join('')}</div>`;if(answers.then.includes("💌 Custom suggestion"))html+=`<label class="field-label">Your custom suggestion</label><input class="field" id="customThen" placeholder="What do you have in mind?" value="${esc(answers.customThen)}">`;}
 if(s.type==="extra")html+=`<label class="field-label">What time works for you?</label><input class="field" id="time" type="time" value="${answers.time}"><label class="field-label">A note for me (optional)</label><textarea class="field" id="note" rows="3" placeholder="Anything I should know?">${esc(answers.note)}</textarea>`;
 $('stepContent').innerHTML=html;
 $('stepContent').querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>select(b.dataset.choice));
 ['customDate','customPlan','customThen','time','note'].forEach(id=>{const el=$(id);if(el)el.oninput=()=>{if(id==="customDate")answers.customDate=el.value;else if(id==="customPlan")answers.customPlan=el.value;else if(id==="customThen")answers.customThen=el.value;else answers[id]=el.value;}});
 $('backBtn').style.visibility=step===0?'hidden':'visible';$('nextBtn').textContent=step===steps.length-1?'Send my date request ♡':'Continue ♡';
}
function choice(v,selected,disabled=false){return `<button type="button" class="choice ${selected?'selected':''} ${disabled?'disabled':''}" data-choice="${esc(v)}" ${disabled?'aria-disabled="true"':''}>${v}${disabled?'<small>Absolutely not, nice try.</small>':''}</button>`;}
function select(v){if(v.includes("Going home")){alert("That option is NOT ALLOWED. The Date Department has spoken. 😌");return;}const s=steps[step];if(s.type==="date"){answers.date=v;if(v!=="Choose a date")answers.customDate="";}else{const key=s.type;const arr=answers[key];answers[key]=arr.includes(v)?arr.filter(x=>x!==v):[...arr,v];}render();}
function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function submit(){if(answers.date==="Choose a date"&&!answers.customDate){alert("Choose the actual date too ♡");return;}if(answers.plan.includes("💌 Her own suggestion")&&!answers.customPlan.trim()){alert("Tell me your own suggestion ♡");return;}if(answers.then.includes("💌 Custom suggestion")&&!answers.customThen.trim()){alert("Add your custom suggestion ♡");return;}
 const payload={date_choice:answers.date,custom_date:answers.customDate||null,time:answers.time||null,plan:answers.plan,custom_plan:answers.customPlan||null,bring:answers.bring,then_options:answers.then,custom_then:answers.customThen||null,note:answers.note||null,status:"pending"};
 let delivered=false;
 if(supabaseClient){const {error}=await supabaseClient.from('date_requests').insert(payload);if(error){alert("Couldn't send just now. Please try again in a moment.");console.error(error);return;}delivered=true;}
 const displayDate=answers.date==="Choose a date"?answers.customDate:answers.date;
 $('summary').innerHTML=`<strong>Date:</strong> ${esc(displayDate)}<br><strong>Time:</strong> ${esc(answers.time||"Not specified")}<br><strong>Plan:</strong> ${answers.plan.map(esc).join(", ")}<br><strong>Bring:</strong> ${answers.bring.map(esc).join(", ")}<br><strong>Then:</strong> ${answers.then.map(esc).join(", ")}${answers.customPlan?`<br><strong>Her idea:</strong> ${esc(answers.customPlan)}`:""}${answers.customThen?`<br><strong>Custom idea:</strong> ${esc(answers.customThen)}`:""}${answers.note?`<br><strong>Note:</strong> ${esc(answers.note)}`:""}`;
 if(!delivered){$('summary').innerHTML+='<p style="color:#a15d7c"><strong>Preview mode:</strong> connect Supabase to deliver and save this request.</p>';localStorage.setItem('ldc_preview_request',JSON.stringify(payload));}
 show(done);
}
