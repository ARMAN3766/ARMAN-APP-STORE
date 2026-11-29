(function(){
'use strict';
const $=s=>document.querySelector(s);
const msg=(el,s)=>{if(el)el.textContent=s;};
document.addEventListener('DOMContentLoaded',()=>{
 const page=document.body.dataset.page,cfg=window.ARMAN_SUPABASE;
 if(!cfg){msg($('#authMessage'),'Supabase configuration পাওয়া যায়নি।');return;}
 if(!window.supabase){msg($('#authMessage'),'লগইন সার্ভিস লোড হয়নি। ইন্টারনেট পরীক্ষা করে Refresh করো।');return;}
 const sb=window.supabase.createClient(cfg.url,cfg.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 window.ARMAN_AUTH=sb;
 async function current(){
  const {data,error}=await sb.auth.getUser();if(error)throw error;
  if(!data.user)return null;
  const {data:profile,error:pe}=await sb.from('store_profiles').select('email,display_name,role').eq('user_id',data.user.id).maybeSingle();
  if(pe)throw pe;return {user:data.user,profile};
 }
 if(page==='login'){
  const form=$('#loginForm'),btn=form&&form.querySelector('button'),status=$('#authMessage');
  if(form)form.addEventListener('submit',async e=>{
   e.preventDefault();const email=$('#authEmail').value.trim().toLowerCase();
   if(btn){btn.disabled=true;btn.textContent='লিংক পাঠানো হচ্ছে…';}
   msg(status,'Supabase-এর সঙ্গে সংযোগ করা হচ্ছে…');
   try{
    const result=await Promise.race([
     sb.auth.signInWithOtp({email,options:{emailRedirectTo:'https://arman3766.github.io/ARMAN-APP-STORE/account.html',shouldCreateUser:true}}),
     new Promise((_,reject)=>setTimeout(()=>reject(new Error('সার্ভার থেকে উত্তর আসতে দেরি হচ্ছে। ইন্টারনেট পরীক্ষা করে আবার চেষ্টা করো।')),18000))
    ]);
    if(result.error)throw result.error;
    msg(status,'লগইন লিংক পাঠানো হয়েছে। Gmail Inbox এবং Spam দেখো; লিংকে চাপ দিলে Account-এ ফিরে আসবে।');
   }catch(err){msg(status,'লগইন করা যায়নি: '+(err.message||'অজানা সমস্যা'));}
   finally{if(btn){btn.disabled=false;btn.textContent='Continue with Gmail';}}
  });
 }
 if(page==='account'){
  (async()=>{try{const p=await current();if(p){$('#accountName').textContent=p.profile?.display_name||p.user.email;$('#accountEmail').textContent=(p.profile?.role||'user').toUpperCase();$('#accountAction').hidden=true;$('#signOut').hidden=false;$('#signOut').onclick=async()=>{await sb.auth.signOut();location.reload();};}}catch(e){msg($('#accountEmail'),'Account যাচাই করা যায়নি: '+e.message);}})();
 }
 if(page==='admin')loadAdmin(sb,current);
});
async function loadAdmin(sb,current){
 const root=$('#adminPanel'),status=$('#adminStatus');
 try{
  const p=await current();if(!p){msg(status,'Sign in with your Gmail to continue.');return;}
  const role=p.profile?.role||'user';if(!['admin','manager'].includes(role)){msg(status,'এই অ্যাকাউন্টে Store management অনুমতি নেই।');return;}
  root.innerHTML='<h1>Store management</h1><p class="muted">'+p.user.email+' · '+role.toUpperCase()+'</p><section class="panel"><h2>Publish app / update</h2><form id="publishForm" class="form"><label>App name<input name="name" required></label><label>App ID<input name="slug" required pattern="[a-z0-9-]+"></label><label>Category<select name="category"><option>Apps</option><option>Games</option><option>Tools</option></select></label><label>Description<textarea name="description"></textarea></label><label>Icon URL<input name="icon_url" type="url"></label><label>Version<input name="latest_version" required></label><label>APK URL<input name="apk_url" type="url" required></label><label>Release notes<textarea name="release_notes"></textarea></label><button class="btn">Publish</button><p id="publishMsg"></p></form></section><section class="panel"><h2>Store apps</h2><div id="adminApps">Loading…</div></section>'+(role==='admin'?'<section class="panel"><h2>Manager access</h2><form id="roleForm" class="form"><label>Registered user email<input name="email" type="email" required></label><label>Role<select name="role"><option value="manager">Manager</option><option value="user">User</option></select></label><button class="btn sm">Save role</button><p id="roleMsg"></p></form><div id="userList"></div></section>':'');
  async function load(){const {data,error}=await sb.from('store_apps').select('name,latest_version,status').order('updated_at',{ascending:false});$('#adminApps').textContent=error?error.message:(data||[]).map(a=>a.name+' · '+a.latest_version+' · '+a.status).join(' | ')||'No apps yet';}
  $('#publishForm').addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));const {data:app,error}=await sb.from('store_apps').upsert({slug:d.slug.toLowerCase(),name:d.name,category:d.category,description:d.description,icon_url:d.icon_url||null,latest_version:d.latest_version,apk_url:d.apk_url,release_notes:d.release_notes,status:'published',created_by:p.user.id},{onConflict:'slug'}).select('id').single();let ve=null;if(!error&&app){const r=await sb.from('store_app_versions').upsert({app_id:app.id,version:d.latest_version,apk_url:d.apk_url,release_notes:d.release_notes||'',created_by:p.user.id},{onConflict:'app_id,version'});ve=r.error;}msg($('#publishMsg'),error?error.message:(ve?ve.message:'Published and version history saved.'));if(!error)load();});
  load();
  if(role==='admin'){$('#roleForm').addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));const {data:u}=await sb.from('store_profiles').select('user_id').eq('email',d.email.toLowerCase()).maybeSingle();if(!u){msg($('#roleMsg'),'User not found. They must sign in once first.');return;}const {error}=await sb.rpc('store_set_user_role',{target_user:u.user_id,new_role:d.role});msg($('#roleMsg'),error?error.message:'Role updated.');});const {data}=await sb.from('store_profiles').select('email,role').order('created_at',{ascending:false});$('#userList').textContent=(data||[]).map(u=>u.email+' · '+u.role).join(' | ');}
 }catch(e){msg(status,'Admin পেজ লোড হয়নি: '+e.message);}
}
})();