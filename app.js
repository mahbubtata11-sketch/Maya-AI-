const chat=document.querySelector('#chat'), input=document.querySelector('#input');
let voiceReply=true, torchStream=null, torchTrack=null;
function add(text,who='bot'){const d=document.createElement('div');d.className='msg '+who;d.textContent=text;chat.appendChild(d);chat.scrollTop=chat.scrollHeight}
function say(t){if(voiceReply&&'speechSynthesis'in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='bn-BD';speechSynthesis.speak(u)}}
function reply(t){add(t);say(t)}
async function flashlight(on){
 try{
  if(on){
   if(!navigator.mediaDevices?.getUserMedia) throw Error('এই ব্রাউজারে ক্যামেরা API নেই।');
   torchStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}});
   torchTrack=torchStream.getVideoTracks()[0];
   if(!torchTrack.getCapabilities?.().torch) throw Error('এই ফোন/ব্রাউজারে ওয়েব টর্চ নিয়ন্ত্রণ সমর্থিত নয়।');
   await torchTrack.applyConstraints({advanced:[{torch:true}]});
   reply('টর্চ চালু করার নির্দেশ পাঠানো হয়েছে।');
  }else{
   if(torchTrack){await torchTrack.applyConstraints({advanced:[{torch:false}]}).catch(()=>{});torchStream?.getTracks().forEach(t=>t.stop());torchTrack=null;torchStream=null;reply('টর্চ বন্ধ করা হয়েছে।')}
   else reply('এই ওয়েব অ্যাপ থেকে টর্চ চালু করা হয়নি।');
  }
 }catch(e){reply('টর্চ নিয়ন্ত্রণ করা গেল না: '+e.message+'। প্রয়োজনে ফোনের Quick Settings ব্যবহার করো।')}
}
function run(raw){
 const s=raw.toLowerCase().trim(); if(!s)return;add(raw,'user');
 if(/youtube|ইউটিউব/.test(s)&&/(খোলো|চালু|open|দেখাও)/.test(s)){reply('YouTube খুলছি।');location.href='https://www.youtube.com/';return}
 if(/camera|ক্যামেরা/.test(s)&&/(খোলো|চালু|open)/.test(s)){reply('ক্যামেরা খোলার চেষ্টা করছি।');location.href='intent://camera#Intent;scheme=android.media.action.IMAGE_CAPTURE;end';return}
 if(/টর্চ|flashlight|ফ্ল্যাশ/.test(s)){flashlight(!/(বন্ধ|off|নিভাও)/.test(s));return}
 if(/google|গুগল/.test(s)){reply('Google খুলছি।');location.href='https://www.google.com/';return}
 if(/সময়|time/.test(s)){reply('এখন সময় '+new Date().toLocaleTimeString('bn-BD')+'।');return}
 if(/তারিখ|date/.test(s)){reply('আজ '+new Date().toLocaleDateString('bn-BD')+'।');return}
 if(/hello|হ্যালো|সালাম|আসসালামু/.test(s)){reply('ওয়ালাইকুম আসসালাম! আমি MAYRA। কী কাজে সাহায্য করব?');return}
 if(/wifi|ওয়াইফাই/.test(s)){reply('Wi-Fi সেটিংস সরাসরি বদলাতে Android অ্যাপের বিশেষ অনুমতি দরকার। ফোনের Settings থেকে Wi-Fi খোলো।');return}
 reply('এই Starter সংস্করণে এই কমান্ডটি এখনো যোগ করা হয়নি। আপাতত YouTube, Google, সময়, তারিখ ও সীমিত টর্চ কমান্ড ব্যবহার করো। AI উত্তর পেতে পরে একটি নিরাপদ AI API যুক্ত করতে হবে।');
}
document.querySelector('#form').addEventListener('submit',e=>{e.preventDefault();run(input.value);input.value=''});
document.querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>run(b.dataset.cmd));
document.querySelector('#mic').onclick=()=>{
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){reply('এই ব্রাউজারে ভয়েস ইনপুট নেই। Chrome-এ চেষ্টা করো অথবা কিবোর্ডের মাইক্রোফোন ব্যবহার করো।');return}
 const r=new SR();r.lang='bn-BD';r.interimResults=false;r.onresult=e=>run(e.results[0][0].transcript);r.onerror=()=>reply('কথা বুঝতে পারিনি। মাইক্রোফোন অনুমতি ও ইন্টারনেট পরীক্ষা করো।');r.start();
};
document.querySelector('#speak').onclick=()=>{voiceReply=!voiceReply;document.querySelector('#speak').textContent='🔊 ভয়েস উত্তর: '+(voiceReply?'চালু':'বন্ধ')};
if('serviceWorker'in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
