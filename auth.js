(function(){
 const cfg=window.ARMAN_SUPABASE;
 if(!cfg||!window.supabase)return;
 const sb=window.supabase.createClient(cfg.url,cfg.key);
 window.ARMAN_AUTH=sb;
 const $=s=>document.querySelector(s);
 async function current(){const{data:{user}}=await sb.auth.getUser();if(!user)return null;const{data:profile}=await sb.from('store_profiles').select('email,display_name,role').eq('user_id',user.id).maybeSingle();return{user,profile};}
 document.addEventListener('DOMContentLoaded',async()=>{
  const page=document.body.dataset.page;
  if(page==='login'){
   $('#loginForm')?.addEventListener('submit',async e=>{
    e.preventDefault();const email=$('#authEmail').value.trim().toLowerCase(),msg=$('#authMessage');msg.textContent='Sending sign-in link…';
    const{error}=await sb.auth.signInWithOtp({email,options:{emailRedirectTo:'https://arman3766.github.io/ARMAN-APP-STORE/account.html',shouldCreateUser:true}});
    msg.textContent=error?error.message:'Check your Gmail inbox and open the secure sign-in link.';
   });
  }
  if(page==='account'){
   const p=await current();if(p){$('#accountName').textContent=p.profile?.display_name||p.user.email;$('#accountEmail').textContent=(p.profile?.role||'user').toUpperCase();$('#accountAction').hidden=true;$('#signOut').hidden=false;$('#signOut').onclick=async()=>{await sb.auth.signOut();location.reload();};}
  }
  if(page==='admin') await admin();
 });
 async function admin(){
  const root=$('#adminPanel'),status=$('#adminStatus'),p=await current();
  if(!p){status.textContent='Sign in with your Gmail to continue.';return;}
  const role=p.profile?.role||'user';
  if(role!=='admin'&&role!=='manager'){status.textContent='This account has no store management permission.';return;}
  root.innerHTML='<h1>Store management</h1><p class="muted">'+p.user.email+' · '+role.toUpperCase()+'</p><section class="panel"><h2>Publish app / update</h2><form id="publishForm" class="form"><label>App name<input name="name" required></label><label>App ID<input name="slug" required pattern="[a-z0-9-]+"></label><label>Category<select name="category"><option>Apps</option><option>Games</option><option>Tools</option></select></label><label>Description<textarea name="description"></textarea></label><label>Icon URL<input name="icon_url" type="url"></label><label>Version<input name="latest_version" required></label><label>APK URL<input name="apk_url" type="url" required></label><label>Release notes<textarea name="release_notes"></textarea></label><button class="btn">Publish</button><p id="publishMsg"></p></form></section><section class="panel"><h2>Store apps</h2><div id="adminApps">Loading…</div></section>'+(role==='admin'?'<section class="panel"><h2>Manager access</h2><form id="roleForm" class="form"><label>Registered user email<input name="email" type="email" required></label><label>Role<select name="role"><option value="manager">Manager</option><option value="user">User</option></select></label><button class="btn sm">Save role</button><p id="roleMsg"></p></form><div id="userList"></div></section>':'');
  async function load(){const{data,error}=await sb.from('store_apps').select('name,latest_version,status').order('updated_at',{ascending:false});$('#adminApps').textContent=error?error.message:(data||[]).map(a=>a.name+' · '+a.latest_version+' · '+a.status).join(' | ')||'No apps yet';}
  $('#publishForm').addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));const{data:app,error}=await sb.from('store_apps').upsert({slug:d.slug.toLowerCase(),name:d.name,category:d.category,description:d.description,icon_url:d.icon_url||null,latest_version:d.latest_version,apk_url:d.apk_url,release_notes:d.release_notes,status:'published',created_by:p.user.id},{onConflict:'slug'}).select('id').single();let errorVersion=null;if(!error&&app){const{error:ve}=await sb.from('store_app_versions').upsert({app_id:app.id,version:d.latest_version,apk_url:d.apk_url,release_notes:d.release_notes||'',created_by:p.user.id},{onConflict:'app_id,version'});errorVersion=ve;}$('#publishMsg').textContent=error?error.message:(errorVersion?errorVersion.message:'Published and version history saved.');if(!error)load();});
  load();
  if(role==='admin'){
   $('#roleForm').addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));const{data:u}=await sb.from('store_profiles').select('user_id').eq('email',d.email.toLowerCase()).maybeSingle();if(!u){$('#roleMsg').textContent='User not found. They must sign in once first.';return;}const{error}=await sb.rpc('store_set_user_role',{target_user:u.user_id,new_role:d.role});$('#roleMsg').textContent=error?error.message:'Role updated.';});
   const{data}=await sb.from('store_profiles').select('email,role').order('created_at',{ascending:false});$('#userList').textContent=(data||[]).map(u=>u.email+' · '+u.role).join(' | ');
  }
 }
})();