const symbol={
 menu:'M4 5h16v14H4zM10 5v14',r:'M4 4h16v13H9l-5 4zM8 9h8m-8 4h5',m:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7m-7 4h5',
 image:'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M15 8a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
 undo:'M9 5L4 10l5 5M5 10h9a6 6 0 0 1 6 6v2',redo:'M15 5l5 5-5 5m4-5h-9a6 6 0 0 0-6 6v2',export:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 search:'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0m-2 5 6 6', ok:'M5 12l4 4 10-10',save:'M6 17a5 5 0 0 1 1-10 6 6 0 0 1 11 2 4 4 0 0 1 0 8M9 15l3 3 5-6',
 help:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M9 9a3 3 0 1 1 4 3q-1 .4-1 2m0 3h.01',right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',down:'M6 9l6 6 6-6',up:'M6 15l6-6 6 6',
 star:'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-3-5.5 3L7.5 14 3 9.6l6.2-.9z',list:'M10 6h10M10 12h10M10 18h10M3 5l2 2 3-4M3 12l2 2 3-4M3 18h3',lock:'M5 11h14v10H5zM8 11V7a4 4 0 1 1 8 0v4M12 15v2',
 pen:'M5 15L16 4q1-1 2 0l2 2q1 1 0 2L9 19 4 20zM14 6l4 4',add:'M5 12h14M12 5v14',minus:'M5 12h14',del:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',x:'M6 6l12 12M6 18L18 6',
 leftpane:'M4 4h16v16H4zM14 4v16',send:'M12 20V5m-7 7 7-7 7 7',out:'M6 18L18 6M7 6h11v11',expand:'M4 9V4h5M15 4h5v5M20 15v5h-5M4 15v5h5',more:'M5 12h.2m6.7 0h.2m6.7 0h.2',
 layers:'M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4',link:'M10 8l3-3a4.24 4.24 0 0 1 6 6l-3 3M14 16l-3 3a4.24 4.24 0 0 1-6-6l3-3M9 15l6-6',
 switch:'M4 5h8M8 3v2M5 8l6 6M11 5q0 6-8 10m9 5 5-12 5 12m-8-4h6',eye:'M2 12Q12-3 22 12Q12 27 2 12zM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',msg:'M3 5h18v13H9l-5 3V5M8 10h8m-8 4h4',history:'M4 10a8.5 8.5 0 1 1 2 8M4 4v6h6M12 7v5l3 2',
 spark:'M10 4Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 4ZM19 2v6M16 5h6',copy:'M8 8h12v13H8zM4 16V4h11',upload:'M12 16V4m-5 5 5-5 5 5M4 15v5h16v-5',bookmark:'M6 4h12v17l-6-4-6 4z',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',quote:'M5 6h5v6l-3 6H4l2-6H4V6zM15 6h5v6l-3 6h-3l2-6h-2V6z',circle:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M8 12l3 3 5-6',focus:'M3 8V3h5M16 3h5v5M3 16v5h5M21 16v5h-5M8 12h8',table:'M3 4h18v16H3zM3 10h18M3 15h18M10 10v10',formula:'M19 5Q14 1 12 8l-3 9q-1 5-5 2M5 11h12',arrow:'M4 12h16m-6-6 6 6-6 6',dot:'M12 12h.01'
};
function ic(name,n=17){return '<svg aria-hidden="true" class="i" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(name==='more'?3.4:1.7)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbol[name]+'"/></svg>'}
function btn(act,label,ico='',key='',cls='',title='',attrs=''){return '<button type="button" data-act="'+act+'" data-key="'+esc(key)+'" class="'+cls+'" '+(title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':'')+' '+attrs+'>'+(ico?ic(ico):'')+label+'</button>'}
const ib=(act,ico,key,title,cls='')=>btn(act,'',ico,key,'icon '+cls,title);

const $=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),uid=()=>crypto.randomUUID(),key=document.querySelector('meta[name=desk]').content
const modal=$('modal'),copy=x=>structuredClone(x),short=(s,n=48)=>s.length>n?s.slice(0,n)+'…':s
const utf=s=>new TextEncoder().encode(s)
let db,P,rows=[],view='units',tab='compare',lang='both',mode='dialog',auto=false,online=false,cli=false,busy=false,selection=null,pending=null,edit=null,cuts=[],future=[],timer,query='',stale=false,filter='all'
const act=()=>rows.find(r=>r.id===P.focus)||rows[0], live=j=>!['出错','完成','已取消','已中断'].includes(j.state)
const same=(a,b)=>a.en===b.en&&a.zh===b.zh
const en=b=>b.units.map(u=>u.en).join(''),zh=b=>b.units.map(u=>u.zh).join('')
const notify=(s)=>{let o=modal.open?$('info'):$('toast');if(!o)o=$('toast');o.hidden=false;o.textContent=s;clearTimeout(timer);timer=setTimeout(()=>o.hidden=true,4600)}
async function api(url,data={},file=false){
 const r=await fetch('/'+url,{method:'POST',headers:{'X-Paper':key,'Content-Type':'application/json'},body:JSON.stringify(data)})
 if(!r.ok)throw Error((await r.json()).error||'请求失败')
 return file?r.blob():r.json()
}
function fail(e){notify(e.message||String(e))}
function storeCall(method,...args){return new Promise((resolve,reject)=>{
 const tr=db.transaction('projects',method==='get'||method==='getAll'?'readonly':'readwrite'),req=tr.objectStore('projects')[method](...args)
 tr.oncomplete=()=>resolve(req.result);tr.onabort=()=>reject(tr.error);req.onerror=()=>reject(req.error)
})}
const channel=new BroadcastChannel('paperdesk')
channel.onmessage=e=>{if(P?.id===e.data){stale=true;$('fatal').hidden=false;$('fatal').textContent='另一窗口更新了此项目。请刷新后继续编辑。'}}
function save(){
 if(stale)throw Error('另一窗口已更新，请刷新。')
 localStorage.setItem('paper-active',P.id)
 const id=P.id
 return storeCall('put',P).then(()=>{channel.postMessage(id);if($('saved'))$('saved').textContent='已保存在此浏览器'}).catch(e=>{$('fatal').hidden=false;$('fatal').textContent='存储空间不足，当前修改未保存，请导出工作副本。';throw e})
}
function down(name,body){const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(body);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function dialog(title,body,footer='',wide=false){
 modal.className=wide?'wide':''
 modal.innerHTML='<div class="head"><h2>'+esc(title)+'</h2>'+ib('close','x','','关闭')+'</div><div class="body">'+body+'</div><div class="foot"><span class="note" id="info" role="status" hidden></span>'+footer+'</div>'
 if(!modal.open)modal.showModal()
}
function closeBox(){modal.close();edit=null;pending=null}
function b64(blob){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(blob)})}
function makeProject(name,blocks,source='',demo=false){
 return {schema:'paperdesk-1',id:uid(),name,source,demo,refs:[],jobs:[],pins:{},drafts:{},focus:'',stars:{},seen:{},blocks:blocks.map((b,i)=>({...b,no:i+1,units:b.parts.map((s,j)=>({id:'U'+String(i+1).padStart(3,'0')+'.'+(j+1),en:s,zh:'',base:s,baseZh:''}))}))}
}
function makeRef(name,blocks,id){
 const units=blocks.flatMap((b,i)=>b.parts.map((s,j)=>({id:id+'.'+(i+1)+'.'+(j+1),block:i+1,kind:b.kind,en:s.trim(),page:b.page}))).filter(u=>u.en&&u.kind!=='heading')
 if(!units.length)throw Error('此文件没有可选原句。')
 return {name,id,units,selected:true,min:1,max:blocks.length,total:blocks.length}
}
async function parse(file,ref=false){
 if(file.size>60*1024*1024)throw Error('单个文件不能超过 60 MB。')
 const raw=await b64(file),blocks=await api('parse',{name:file.name,file:raw,ref})
 return ref?blocks:makeProject(file.name,blocks,/\.docx$/i.test(file.name)?raw:'')
}
function referenceUnit(id){return P.refs.flatMap(r=>r.units).find(x=>x.id===id)}
async function demo(){
 const f=(t,n)=>new File([t],n+'.txt')
 const p=await parse(f('Indexing and query latency\nAbstract\nWe examined how indexing affects query latency in a collection of one million records.\nMethods\nWe ran each query 100 times on the same machine. We excluded the first run from each series.\nResults\nReplacing the linear scan with an index reduced median query time from 42 to 27 ms. The largest reduction occurred for queries that returned a single record.\nThe index occupied 8 MB of additional memory.\nDiscussion\nThe improvement was smaller for queries that returned many records.\nConclusion\nIndexing reduced median query time in this collection.','检索性能研究'))
 p.demo=true;p.name='检索性能研究 · 示例';p.blocks[0].kind='heading'
 const z=['索引与查询延迟','摘要','我们在含一百万条记录的数据集中考察了索引对查询延迟的影响。','方法','我们在同一台计算机上将每个查询运行 100 次。','每组均排除首次运行。','结果','用索引替代线性扫描后，查询耗时的中位数从 42 毫秒降至 27 毫秒。','只返回一条记录的查询耗时降幅最大。','索引额外占用了 8 MB 内存。','讨论','对于返回多条记录的查询，耗时改善较小。','结论','在该数据集中，建立索引缩短了查询耗时的中位数。']
 p.blocks.flatMap(b=>b.units).forEach((u,i)=>u.zh=u.baseZh=z[i]||'')
 for(const [i,n,t] of [[1,'查找表与访问延迟','Results\nWith the new lookup table, typical retrieval time fell from 28 to 14 ms.\nStoring the lookup table required 12 MB of memory.'],[2,'缓存与检索性能','Methods\nWe repeated each test 50 times after warming up the cache.\nResults\nCaching lowered the median response time from 31 to 22 ms.\nThe benefit diminished as the number of returned records grew.']]){
  p.refs.push(makeRef(n,await parse(f(t,n),true),'P'+i))
 }
 p.focus=p.blocks[6].units[0].id
 p.pins[p.focus]=[{first:'P1.2.1',last:'P1.2.1',why:'两句都先说改变了哪种检索方式，再报告前后耗时。',difference:'参照写的是典型耗时，本稿测的是中位数，统计口径须保留。',zh:'使用新查找表后，典型检索耗时从 28 毫秒降至 14 毫秒。',manual:true}]
 return p
}
function rebuild(){
 rows=P.blocks.flatMap(b=>b.units.map((u,j)=>({id:u.id,unit:u,b,j})))
 if(!act())throw Error('未找到正文。')
 P.focus=act().id
}
function selected(){return P.refs.filter(r=>r.selected)}
function refAt(m){
 const r=selected().find(p=>p.id===m.first.split('.')[0])
 if(!r)return
 const i=r.units.findIndex(x=>x.id===m.first),j=r.units.findIndex(x=>x.id===m.last)
 if(i<0||j<i||j-i>1||r.units[i].block!==r.units[j].block||r.units[i].block<r.min||r.units[i].block>r.max)return
 const u=r.units[i]
 return {...m,name:r.name,where:(u.page?'第 '+u.page+' 页 · ':'')+'第 '+u.block+' 段',en:r.units.slice(i,j+1).map(x=>x.en).join(' ')}
}
function refsHere(id=P.focus){return (P.pins[id]||[]).map(refAt).filter(Boolean)}
function countChanges(){return P.blocks.filter(b=>en(b)!==b.original||P.objects?.[b.id]).length}
function head(){
 $('tabs').innerHTML=btn('home','论文正文','m','','on')+btn('refs','参考文库 · '+P.refs.length,'book')
 $('tools').innerHTML=btn('connect',mode==='cli'?(cli?'Codex CLI':'CLI 未连接'):(online?'Codex 监听中':'连接 Codex'),'','','signal '+((mode==='cli'?cli:online)?'online':''))+'<span class="sep"></span><small id="saved">已保存在此浏览器</small>'+ib('undo','undo','','撤销','historyTool')+ib('redo','redo','','重做','historyTool')+btn('out','导出','export','','primary')
}
function rail(){
 $('rail').innerHTML='<div class="file"><div class="between"><span class="tag '+(P.demo?'warm':'')+'">'+(P.demo?'虚构示例':'我的论文')+'</span>'+ib('projects','layers','','切换项目')+'</div><h3>'+esc(P.name)+'</h3><small>'+P.blocks.length+' 个段落与对象 · '+rows.length+' 个单元</small></div>'+btn('open','导入论文','add','','line large')+'<input type="search" id="query" placeholder="搜索正文或单元" value="'+esc(query)+'"><div class="subhead between"><span>文稿目录</span>'+btn('filter','全部','','all','link')+'</div><nav id="tree"></nav><div class="stats">'+[['todo','待办',rows.filter(r=>flagsFor(r).length).length+P.jobs.filter(j=>!j.done&&(j.result?.question&&j.task!=='语义对比'||live(j)||j.error)).length],['star','星标',Object.values(P.stars).filter(Boolean).length],['change','改动',countChanges()],['talk','讨论',P.jobs.length]].map(([k,n,m])=>btn(k==='todo'?'todo':'filter',n+'<small>'+m+'</small>','',k,filter===k?'on':'')).join('')+'</div>'
 tree()
}
function tree(){
 let html='',current=''
 for(const r of rows){if(r.b.kind==='heading')current=r.id;if(r.id===P.focus)break}
 const list=rows.filter(r=>query?[r.id,r.unit.en,r.unit.zh].join(' ').toLowerCase().includes(query.toLowerCase()):filter==='star'?P.stars[r.id]:filter==='change'?r.unit.en!==r.unit.base:filter==='talk'?P.jobs.some(j=>j.focus===r.id):r.b.kind==='heading'&&r.j===0)
 if(!list.length&&filter==='all'&&!query)list.push(...rows.filter(r=>r.j===0))
 for(const [j,r] of list.entries())html+=btn('jump','<i>'+String(j+1).padStart(2,'0')+'</i><span>'+esc(r.b.kind==='heading'?r.unit.zh||r.unit.en:r.unit.en||r.unit.base)+'</span>','',r.id,'navitem '+((filter==='all'&&!query?current:P.focus)===r.id?'on':''))
 $('tree').innerHTML=html||'<p class="empty">暂无条目</p>'
}
function bar(){
 $('bar').innerHTML='<div class="tools">'+ib('rail','menu','','目录','mobile')+ib('back','left','','上一单元')+'<span class="kicker">'+esc(P.focus)+'</span>'+ib('next','right','','下一单元')+'</div><div class="tools"><div class="seg editorOnly">'+btn('view','段落','','para',view==='para'?'on':'')+btn('view','语义单元','','units',view==='units'?'on':'')+'</div>'+btn('lang',lang==='both'?'中英':'EN','switch','','line editorOnly')+(clean()?btn('font','−','','-0.1','line')+btn('font','+','','0.1','line'):'')+btn('word',clean()?'返回编辑':'Word','m','',clean()?'on':'line')+ib('side','msg','','打开讨论','mobile')+'</div>'
}
const clean=()=>document.body.classList.contains('clean')
function paint(go=false){
 let h='',label=false
 const isBoth=lang==='both'&&!clean()
 for(const b of P.blocks){
  if(b.locked||b.kind==='table'||P.objects?.[b.id]?.removed){h+=objectHTML(b);continue}
  if(b.kind==='heading'){
   const u=b.units[0];h+='<h1 data-unit="'+u.id+'">'+esc(u.en)+(clean()?'':ib('edit','pen',u.id,'编辑标题'))+'</h1>'+(isBoth&&u.zh?'<p class="titlezh">'+esc(u.zh)+'</p>':'');label=false;continue
  }
  if(!label){h+='<div class="labels duo '+(isBoth?'':'single')+'"><span>ENGLISH</span>'+(isBoth?'<span>中文对照</span>':'')+'</div>';label=true}
  for(const group of (view==='para'||clean()?[b.units]:b.units.map(u=>[u]))){
   let active=group.some(u=>u.id===P.focus),id=active?P.focus:group[0].id
   const part=k=>group.map(u=>'<span data-unit="'+u.id+'" data-lang="'+k+'">'+(esc(u[k])||(clean()?'':'<small>'+(k==='zh'?'添加中文对照':'已清空')+'</small>'))+'</span>').join('')
   h+='<article class="unit '+(active?'active':'')+'"><div class="assetTop"><div><span class="kicker">§ '+b.no+' · '+(group.length>1?group.length+' 单元':id)+'</span>'+(b.kind==='caption'?'<span class="tag warm">图表说明</span>':'')+(group.some(u=>u.en!==u.base)?'<span class="tag">已改</span>':'')+(group.some(u=>u.review)?'<span class="tag warm">译文待核</span>':'')+'</div><div class="tools">'+ib('edit','pen',id,'编辑中英文')+ib('trace','history',id,'改写脉络')+ib('removeUnit','del',id,'清空单元')+ib('star','star',id,'星标',P.stars[id]?'on':'')+ib('talk','msg',id,'讨论')+ib('done','ok',id,'标为已核对',P.seen[id]?'on':'')+'</div></div><div class="duo '+(isBoth?'':'single')+'"><div lang="en">'+part('en')+'</div>'+(isBoth?'<div class="zh" lang="zh">'+part('zh')+'</div>':'')+'</div></article>'
  }
 }
 $('paper').style.zoom=P.size||1;$('paper').innerHTML=h
 if(go)$('paper').querySelector('[data-unit="'+CSS.escape(P.focus)+'"]')?.scrollIntoView({block:'center'})
}
function render(go=false){rebuild();head();rail();bar();paint(go);panel()}
function jump(id,go=true){
 const r=rows.find(x=>x.id===id);if(!r)return
 P.focus=id;selection=null;$('floating').hidden=true;document.body.classList.remove('railOpen')
 bar();tree()
 if(!go&&view==='para')for(const a of document.querySelectorAll('article.unit')){if(a.querySelector('[data-unit="'+CSS.escape(id)+'"]'))for(const b of a.querySelectorAll('.tools button'))b.dataset.key=id}
 if(go)paint(true)
 else for(const a of document.querySelectorAll('article.unit'))a.classList.toggle('active',!!a.querySelector('[data-unit="'+CSS.escape(id)+'"]'))
 panel();save()
}
function showPanel(){document.body.classList.add('sideOpen')}
function pinned(m,i){return '<div class="sheet pin"><div class="between"><span class="cardtitle">'+ic('book')+esc(m.name)+'</span>'+ib('unpin','x',String(i),'取消此参照')+'</div><div class="source">'+esc(m.where)+' · '+(m.manual?'手动选句':'Codex 选句')+'</div><blockquote lang="en">'+esc(m.en)+'</blockquote>'+(m.zh?'<p class="zh">'+esc(m.zh)+'</p>':'')+'<p class="note">'+esc(m.why)+'</p>'+btn('compare','横向对照','expand','','link')+'</div>'}
function history(j){
 const r=j.result
 return '<div class="item"><div class="between"><span class="tag">'+esc(j.task)+'</span><small>'+new Date(j.time).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})+'</small></div>'+(j.body?'<div class="bubble user">'+esc(j.body)+'</div>':'')+(r?'<div class="between">'+btn('resolved',j.done?'重新打开':'解决','ok',j.id,'link')+ib('delJob','del',j.id,'移除讨论')+'</div><p class="bubble answer">'+esc(r.answer)+'</p>'+(r.question?'<div class="hint">'+esc(r.question)+'</div>':'')+(r.matches.length?btn('past','对照 '+r.matches.length+' 条原句','book',j.id,'link'):'')+r.options.map((o,i)=>'<div class="sheet"><div class="cardtitle">'+esc(o.label)+'</div><p lang="en">'+esc(o.en)+'</p><p class="zh">'+esc(o.zh)+'</p><small>'+esc(o.why)+'</small>'+btn('adopt','放入编辑','pen',j.id+'|'+i,'soft large')+'</div>').join(''):'<div class="between"><span class="note">'+esc(j.error||j.state)+'</span>'+(live(j)?btn('cancel','取消','',''+j.id,'link'):btn('retry','重新准备','',''+j.id,'link'))+'</div>')+'</div>'
}
function panel(){
 const u=act(),rs=selected(),pins=refsHere(),hits=P.jobs.filter(j=>j.focus===P.focus),count=hits.length
 $('sideHead').innerHTML='<div class="switch">'+btn('tab','同题对照','book','compare',tab==='compare'?'on':'')+btn('tab','讨论 '+(count||''),'msg','talk',tab==='talk'?'on':'')+'</div>'+ib('inbox','history','','全部任务')+ib('hideSide','x','','收起','mobile')
 $('inspector').innerHTML=tab==='compare'?'<div class="between"><h3>同类论文</h3>'+btn('refs','选择 '+rs.length+' / '+P.refs.length,'layers','','link')+'</div><div class="note">'+(rs.map(x=>esc(short(x.name,26))).join('　·　')||'导入同类论文，再按本句具体问题选取前作。')+'</div><div>'+btn(rs.length?'match':'refs',rs.length?'用 Codex 匹配原句':'添加参考论文','spark','','primary large')+'</div><div class="between"><span class="mini">本句参照 · '+pins.length+'</span>'+btn('pick','手动选句','add','','link')+'</div>'+pins.map(pinned).join('')+(!pins.length?'<div class="hint">每篇选一至两句，保留出处与条件差异。未找到同题原句会说明原因。</div>':'')+(hits.length?btn('tab','查看本句讨论','msg','talk','link'):''):hits.map(history).join('')||'<p class="empty">关于 '+esc(P.focus)+' 的问题和建议会保存在这里。</p>'
 $('composer').innerHTML=btn('tips','帮我表达<span>选问题 · 挑改法</span>'+ic('right',13),'spark','','helpwrite')+'<div class="row">'+btn('translate','翻译','','','soft')+btn('polish','三版改写','','','soft')+btn('context','上下文','layers','','link')+'</div><div class="entry"><textarea id="message" rows="2" placeholder="问 Codex，或说明希望怎么改…">'+esc(P.drafts[u.id]||'')+'</textarea><div class="between">'+btn('context',(selection?'选区':P.focus)+' · '+pins.length+' 条参照','layers','','link')+btn('ask','发送','send','','primary')+'</div></div>'
 if(tab==='talk')$('inspector').scrollTop=$('inspector').scrollHeight
}

function getTarget(){
 const r=act(),u=r.unit
 const k=rows.indexOf(r),snippet=i=>rows[i]?{id:rows[i].id,en:rows[i].unit.en,zh:rows[i].unit.zh}:null
 const seg=selection?.id===r.id?selection:null
 return {id:r.id,en:seg?u.en.slice(seg.start,seg.end):u.en,zh:seg?'':u.zh,kind:r.b.kind,source:seg?u.en:'',range:seg?{start:seg.start,end:seg.end}:null,previous:snippet(k-1),next:snippet(k+1)}
}
function payload(task,body){
 const target=getTarget()
 const papers=task==='语义对比'?selected().map(r=>({id:r.id,units:r.units.filter(u=>u.block>=r.min&&u.block<=r.max)})):[]
 const history=P.jobs.filter(j=>j.focus===P.focus&&j.result).slice(-3).map(j=>({question:j.body,answer:j.result.answer}))
 return {task,body,target,history,papers,references:refsHere().map(({en,zh,why,difference,where})=>({en,zh,why,difference,where}))}
}
function prepare(task){
 const body=(P.drafts[P.focus]||'').trim()
 if(task==='提问'&&!body)return tips()
 if(selection?.list?.length>1)throw Error('当前选了多个单元。请编辑选区，或单选一句向 Codex 提问。')
 if(task==='语义对比'&&!selected().length)return library()
 const data=payload(task,body)
 if(!data.target.en.trim())throw Error('请先选择含英文的正文。')
 pending=data
 const all=data.papers.reduce((n,x)=>n+x.units.length,0),size=JSON.stringify(data).length
 let tip='只将当前单元、相邻句、当前讨论最近三次问答、已选参照及本次问题交给 Codex。'
 if(all)tip='另附所勾选的 '+data.papers.length+' 篇论文中 '+all+' 条候选原句。请确认有权发送。可在文库限制段落范围。'
 dialog('交给 Codex · '+task,'<div class="hint">'+tip+'</div><div class="row"><span class="tag">'+esc(P.focus)+'</span><span class="mini">约 '+size.toLocaleString()+' 字符</span></div><p lang="en">'+esc(data.target.en)+'</p><div>'+esc(body)+'</div><div>'+data.papers.map(p=>'<p class="note">'+esc(p.id)+' · '+esc(P.refs.find(r=>r.id===p.id).name)+' · '+p.units.length+' 句</p>').join('')+'</div>'+routeControl()+'<div><details><summary>查看随附文字</summary><pre>'+esc(JSON.stringify(data,null,2))+'</pre></details></div>',btn('close','取消','','','line')+btn('submit',size>298000?'先缩小范围':'确认发送','send','','primary'))
}
function routeControl(){
 return '<div><label>接收方式<select id="route"><option value="dialog" '+(mode==='dialog'?'selected':'')+'>当前 Codex 对话 · '+(online?'正在监听':'等待 Agent 接入')+'</option><option value="cli" '+(mode==='cli'?'selected':'')+'>Codex CLI 自动回复 · '+(cli?'已找到程序':'未找到程序')+'</option></select></label><p class="note">当前对话需由 Agent 运行监听命令。CLI 会单独调用已登录的 Codex，使用账号额度。</p></div>'
}
async function submit(data,automatic=false,editor=null){
 if(busy&&!automatic)return
 if(!automatic)busy=true
 const project=P,focus=data.target.id,u=rows.find(x=>x.id===focus).unit
 const j={focus,editor,mode,task:data.task,time:Date.now(),body:data.body,snapshot:{en:u.en,zh:u.zh},target:data.target,selection:data.target.range,refIds:data.papers.map(p=>p.id),id:uid()}
 try{
  const r=await api('submit',{id:j.id,mode,data})
  if(P!==project)return
  P.jobs.push({...j,...r})
  if(!automatic){delete P.drafts[focus];closeBox();selection=null}
  rail();if(P.focus===focus){tab='talk';panel();showPanel()}
  await save()
  if(editor)edLog();if(mode==='dialog'&&!online)notify('已排队。点顶部「连接 Codex」查看接入方法。')
 }finally{if(!automatic)busy=false}
}
let polling=false,lastPulse=0
async function poll(){
 if(!P||polling||stale)return
 const jobs=P.jobs.filter(live),project=P
 if(!jobs.length&&Date.now()-lastPulse<4500)return
 polling=true
 try{
  const r=await api('jobs',{ids:jobs.map(j=>j.id)})
  if(P!==project)return
  lastPulse=Date.now()
  if(r.online!==online||cli!==r.cli){online=r.online;cli=r.cli;head();edState()}
  let changed=false,visible=false
  for(const j of jobs){
   const remote=r.jobs.find(x=>x.id===j.id)||{state:'已中断',error:'服务曾重启。请确认后重发。'}
   if(j.state===remote.state)continue
   Object.assign(j,remote);changed=true
   if(j.focus===P.focus)visible=true
   if(j.result){
    const matches=j.result.matches.filter(m=>refAt(m))
    const row=rows.find(q=>q.id===j.focus)
    if(matches.length&&same(row.unit,j.snapshot)&&j.task==='语义对比'&&P.jobs.filter(x=>x.task===j.task&&x.focus===j.focus).at(-1)===j){
     const manual=(P.pins[j.focus]||[]).filter(m=>m.manual&&!matches.some(v=>v.first===m.first&&m.last===v.last))
     P.pins[j.focus]=[...matches,...manual]
    }
    notify(j.focus+' · Codex 已答复')
   }
  }
  if(changed){
   await save()
   if(visible){const t=$('message'),writing=document.activeElement===t,pos=t?.selectionStart;panel();if(writing){$('message').focus();$('message').setSelectionRange(pos,pos)}}
   edLog();if($('inboxList'))inbox();rail()
   tree()
  }
 }catch(e){if(online||cli){online=cli=false;head();edState()}if(jobs.length&&Date.now()-lastPulse>9500){notify('连接中断，请检查纸间服务。');lastPulse=Date.now()}}
 finally{polling=false}
}
const startText='请在本项目运行纸间，阅读 AGENTS.md 和 SKILL.md。连接当前工作台并持续监听，处理提问、同题对照、修改和翻译，把进度与答复写回对应单元，直到我说停止监听。'
function connect(){
 dialog('连接 Codex','<div class="between"><b>当前对话</b><span class="tag '+(online?'':'warm')+'">'+(online?'Agent 在线':'尚未监听')+'</span></div><p>在 Codex 中打开解压后的 PaperDesk 项目，发送下面这段话。</p><div><pre>'+startText+'</pre>'+btn('copy','复制给 Codex','copy','','line')+'</div>'+routeControl()+'<div><label class="check"><input id="auto" type="checkbox" '+(auto?'checked':'')+'>保存正文后自动请 Codex 核对</label><p class="note">仅本次页面有效。自动附带所改单元、相邻句、已选参照和最近三次问答。切换和输入过程不会发送。一次保存多个单元时，逐条提交。</p></div><div class="hint">论文从文库勾选后，只在你确认「匹配原句」时发送候选全文。停止自动核对不撤销已发出的请求。</div>',btn('inbox','任务记录','history','','line')+btn('setRoute','保存设置','ok','','primary'))
}
function inbox(){
 dialog('全部 Codex 任务','<div id="inboxList">'+([...P.jobs].reverse().map(j=>'<div class="between item">'+btn('gotoTalk',esc(j.focus+' · '+j.task+' · '+short(j.body||j.target.en,28)),'msg',j.focus,'link')+'<small>'+esc(j.state)+'</small>'+(live(j)?btn('cancel','取消','x',j.id,'line'):'')+'</div>').join('')||'<p class="empty">还没有提交任务。</p>')+'</div>')
}
function library(){
 const h=P.refs.map(r=>'<div class="refbook"><div class="between"><label class="check"><input type="checkbox" data-choose="'+r.id+'" '+(r.selected?'checked':'')+'>'+esc(r.name)+'</label>'+ib('removeRef','del',r.id,'从参考文库移除')+'</div><div class="between"><small>'+r.units.length+' 条候选 · '+r.total+' 段</small><div class="row bounds">第 <input type="number" min="1" max="'+r.total+'" value="'+r.min+'" data-bound="min" data-ref="'+r.id+'"> 至 <input type="number" value="'+r.max+'" min="1" max="'+r.total+'" data-bound="max" data-ref="'+r.id+'"> 段 '+btn('pick','选原句','book',r.id,'line')+'</div></div></div>').join('')
 dialog('选择同类论文','<div class="hint">只比较勾选的论文，可限定正文范围。文库按项目隔离。导入不会自动发给 Codex。</div><section>'+btn('addRef','导入 PDF / DOCX / TXT','upload','','line')+' '+btn('pasteRef','粘贴论文片段','add','','link')+'</section><section>'+(h||'<p class="empty">先加入一至两篇写法接近的论文。</p>')+'</section>',btn('close','完成','','','line')+btn('match','匹配当前句','spark','','primary'))
}
function pick(ref=''){
 const r=selected().find(v=>v.id===ref)||selected()[0]
 if(!r)return library()
 dialog('手动选择前作原句','<select id="pickPaper">'+selected().map(x=>'<option value="'+x.id+'" '+(x===r?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select><div class="row"><input type="search" id="refQuery" placeholder="在这篇论文中查找原句"></div><div id="pickRows"></div>',btn('refs','返回文库','left','','line'),true);pickRows()
}
function pickRows(){
 const r=P.refs.find(x=>x.id===$('pickPaper').value),q=$('refQuery').value.toLowerCase()
 const arr=r.units.filter(x=>x.block>=r.min&&x.block<=r.max&&x.en.toLowerCase().includes(q))
 $('pickRows').innerHTML=arr.map(x=>{const i=r.units.indexOf(x),pair=r.units[i+1]?.block===x.block
 return '<div class="item"><div class="between"><small>'+(x.page?'第 '+x.page+' 页 · ':'')+'第 '+x.block+' 段 · '+x.id+'</small><div>'+btn('pin','选此句','',''+x.id,'link')+(pair?btn('pin2','连选下句','add',x.id,'link'):'')+'</div></div><p lang="en">'+esc(x.en)+'</p></div>'}).join('')||'<p class="empty">范围内没有命中。</p>'
}
function compare(j){
 const tgt=j?.target||getTarget(),ms=j?j.result.matches.map(refAt).filter(Boolean):refsHere()
 const block=(label,u)=>'<div><h3>'+esc(label)+'</h3><p lang="en">'+esc(u.en)+'</p><p class="zh">'+esc(u.zh)+'</p></div>'
 const top=j?.result?.question||'逐句对照 · '+tgt.id
 dialog('横向语义对照','<div class="between"><h3>'+esc(top)+'</h3>'+btn('pick','手动换句','book','','line')+'</div>'+(ms.map(m=>'<section><div class="compare">'+block('本稿 · '+tgt.id,tgt)+block(m.name+' · '+m.where,m)+'</div><p class="hint">'+esc(m.why||'手动选择的参考原句')+'</p><p>'+esc(m.difference||'')+'</p></section>').join('')||'<div class="empty">尚未匹配，或参考文献未勾选。</div>'),btn('close','完成','','','line')+btn('polish','参照改写','spark','','primary'),true)
}
const tipSets=[["让表述更自然",[["flow","读着别扭","把句子理顺","找出具体需要回读的地方，先交代对象和条件，再顺着动作或因果写到结果。保留必要的技术信息。"],["soft","防御性太强","直接回答","只表达研究发现和必要的限定，删去替读者设想的质疑和自我辩解，保留证据本身的局限。"],["data","数字看花了","对齐数值","把工况、比较基线和单位紧贴各自的量。多组数值逐一对应，让读者不用回头找 respectively 指的是谁。"],["clean","有点啰嗦","压缩重复","删去重复铺垫、空泛目的和总结，保留能验证结论的限定、数值和定位。只在确实冗余时缩短。"],["voice","太像模板","保留作者语气","保留自然的详略和有用重复。删掉可以套到任何论文的过渡和评价句，避免刻意追求工整，也别故意造错。"],["proof","怕说过头","核对证据","找出句中哪些是实测、仿真、文献结论或未来计划，核对证据能支持到哪一步。只有确实混淆时才调整语气。"],["link","和前后接不上","上下文衔接","对照前一句和后一句，明确 this、it 和比较对象。只改当前句，让前后因果能自然接上。"],["ask","我没看懂","先讲给我听","用简短中文解释这段要回答什么、用了哪条证据、结论如何得出。指出最容易误解的一处，先不要改稿。"]]],["论证与对照",[["contribution","创新点没说清","先讲本稿贡献","先指出已有研究做到了什么，再用具体机制或可验证的差别说明本稿增加了什么。避免以文献清单开场，不随意声称首次。"],["anchor","依据找不到","对照稿件原文","按现有英文稿逐项核对图号、式号、数字、页码和直接引文。找不到原文时写明缺口，不捏造定位。"],["trimproof","读着像实验记录","从结果写起","先报告主要结果与关键条件，只保留影响复现或误差判断的必要设置。"],["strength","结论说太满","把握语气","把结论限制在现有数据、计算精度和已测工况内。避免为了显得谨慎而额外写防御性解释。"]]],["细节与取舍",[["retain","不想重写","尽量保留原句","先指出最影响理解的一小处，只改那里。若原句已经清楚就保留，并告诉我原因。"],["term","术语不统一","统一符号与术语","对照本段及相关上下文，统一同一物理量的英文术语、符号和单位。保留含义不同的量之间的区别。"],["biling","中英有出入","逐义核对译文","逐项比较中英文中条件、主语、程度和结论。英文意思无误时只修订中文，写清差异。"],["shortref","引文太长","缩短引文","从现有英文原文中只取最能回答本问题的连续一两句。保留原句，不拼接，不把转述写成直接引语。"]]]],ideas=tipSets.flatMap(g=>g[1])

let chosenIdea='flow',choice='three',tipMode='main',tipCheck=''
const pop=document.createElement('dialog')
pop.id='tipModal';pop.className='tipDialog';document.body.append(pop)
function tipContent(){
 const tone=chosenIdea==='ask'?'ask':choice
 const action={three:'请给我三种英文改法，分别是最小修改、优先顺读、精简表达。各配中文对照，用一句话说明取舍，并标出你推荐的版本。',one:'只给一版。保留我原来的用词和判断，只改造成问题的局部，附中文译文。',ask:'先解释问题和可选方向，等我决定后再改。'}[tone]
 const r=tipMode==='editor'?edit[edIndex]:act()
 const what=chosenIdea==='flow'&&refsHere(r.id).length?'借鉴同题前作组织信息的次序，沿用本稿事实和术语，定位具体的回读点并改顺，不照抄前作。':ideas.find(t=>t[0]===chosenIdea)[3]
 return what+(chosenIdea==='ask'?'':action)+(tone==='ask'?'':'不改变数值、图号、主张强度或引用归属。')
}
function tips(inEditor=false){
 tipMode=inEditor?'editor':'main'
 const r=inEditor?edit[edIndex]:act()
 const excerpt=inEditor?($('zh'+edIndex).value||$('en'+edIndex).value):getTarget().zh||getTarget().en
 const html=tipSets.map(([cap,group])=>'<details class="tipGroup" '+(group.some(t=>t[0]===chosenIdea)?'open':'')+'><summary>'+cap+' · '+group.length+ic('down',14)+'</summary><div class="ideaGrid">'+group.map(([k,t,a])=>btn('idea','<b>'+t+'</b><small>'+a+'</small>','',k,chosenIdea===k?'on':'')).join('')+'</div></details>').join('')
 pop.innerHTML='<div class="head"><h2>帮我表达</h2>'+ib('tipClose','x','','关闭提示词')+'</div><div class="body"><div class="tipSource"><b>'+esc(r.id)+'</b>　'+(r.b.kind==='caption'?'图表说明':'论文正文')+'<p>'+esc(excerpt)+'</p></div>'+html+'<div id="tipChoice"><div class="smalltitle">希望怎么处理？</div><div class="segments">'+[['three','给我三版'],['one','只改局部'],['ask','先讲明白']].map(([k,t])=>btn('choice',t,'',k,choice===k?'on':'')).join('')+'</div></div><label class="elabel" for="tipText">你可以直接修改这条提示词</label><textarea id="tipText" rows="5"></textarea></div><div class="foot">'+btn('tipClose','取消','','','line')+'<span style="flex:1"></span>'+btn('tipUse','放进输入框','pen','','line')+btn('tipSend','发送给 Codex','send','','primary')+'</div>'
 refreshTip()
 pop.showModal()
}
function refreshTip(){
 for(const b of pop.querySelectorAll('[data-act=idea],[data-act=choice]'))b.classList.toggle('on',b.dataset.key===(b.dataset.act==='idea'?chosenIdea:choice))
 $('tipChoice').hidden=chosenIdea==='ask'
 $('tipText').value=tipCheck=tipContent()
}
async function usePrompt(send){
 const prompt=$('tipText').value.trim();if(!prompt)return $('tipText').focus()
 pop.close()
 const direct=tipMode==='editor',box=$(direct?'edinput':'message')
 box.value=[box.value.trim(),prompt].filter(Boolean).join('\n')
 box.dispatchEvent(new Event('input',{bubbles:true}))
 box.focus()
 if(!send)return
 const task=choice==='ask'||chosenIdea==='ask'?'提问':'润色'
 if(direct)return edSend(task)
 if(selection?.list?.length>1)return manualEdit(selection.list)
 if(!getTarget().en.trim())throw Error('请先选择有文字的正文。')
 return submit(payload(task,box.value))
}
function tipAction(a,k){
 if(a==='tipClose'){pop.close();return}
 if(a==='idea'||a==='choice'){
  if($('tipText').value!==tipCheck&&!confirm('用新选项替换手动修改的提示词？'))return
  if(a==='idea')chosenIdea=k;else choice=k
  refreshTip();return
 }
 if(a==='tipUse'||a==='tipSend')return usePrompt(a==='tipSend')
}

let edIndex=0,edPrev=[],edSel=null,edAll=false,edSending=false,edBaseline='',edDrafts={},edStarting=[],edLast=''
const edKey=()=>P.id+'|'+edit[edIndex].id
function edStamp(){return JSON.stringify(edit.map((r,i)=>[$('en'+i).value,$('zh'+i).value]))}
function edDirty(){return edit&&$('edinput')&&(edStamp()!==edBaseline||$('reviewed').checked)}
function leaveEdit(){
 if(edDirty()&&!confirm('有未保存的修改，确定放弃并关闭？'))return
 closeBox()
}
function edScope(){return edAll?edit.map((v,i)=>i):[edIndex]}
function edValue(i){
 const r=edit[i],seg=r.seg,part=$('en'+i).value
 const sel=!edAll&&i===edIndex?edSel:null
 const range=sel?{start:(seg?.start||0)+sel.start,end:(seg?.start||0)+sel.end}:seg||null
 return {id:r.id,kind:r.b.kind,en:sel?part.slice(sel.start,sel.end):part,zh:range?'':$('zh'+i).value,range,
         original:r.snap.en,originalZh:r.snap.zh,source:seg?r.snap.en.slice(0,seg.start)+part+r.snap.en.slice(seg.end):part}
}
function edPayload(task,body){
 const scope=edScope(),index=edIndex,vs=scope.map(edValue),r=edit[index]
 const where=rows.findIndex(x=>x.id===r.id)
 const before=rows[where-1],after=rows[where+1]
 const line=x=>x?{id:x.id,en:x.unit.en,zh:x.unit.zh}:null
 const target={...edValue(index),previous:line(before),next:line(after)}
 const related=P.jobs.filter(j=>j.focus===r.id&&j.result).slice(-3).map(j=>({question:j.body,answer:j.result.answer,options:j.result.options}))
 const references=scope.flatMap(i=>refsHere(edit[i].id).map(({en,zh,why,difference,where})=>({unit:edit[i].id,en,zh,why,difference,where})))
 const d={task,body,target,draft:vs,history:related,papers:[],references}
 if(edAll&&vs.length>1){
  d.format='按 draft 的顺序处理全部 '+vs.length+' 个单元。每个选项的 en 和 zh 分别给出相同数量的行，以换行分开，每行对应一个单元，勿加编号。未改动的单元照录。'
  target.en=vs.map(x=>x.en).join('\n');target.zh=vs.map(x=>x.zh).join('\n')
 }
 return d
}
function edState(){
 if(!$('edlive'))return
 $('edlive').textContent=mode==='cli'?(cli?'CLI 已连接':'CLI 未连接'):(online?'实时联动':'等待 Codex 接入')
 $('edlive').classList.toggle('online',mode==='cli'?cli:online)
}
function edShow(i=edIndex){
 edIndex=i;edSel=null
 for(const [k,t]of [...$('edleft').querySelectorAll('[data-edit-index]')].entries())t.classList.toggle('edactive',edAll||k===i)
 $('edinput').value=edDrafts[edKey()]??P.drafts[edit[i].id]??''
 edState();edHint();edLog(true)
}
function edHint(){
 const r=edit[edIndex],q=edScope().reduce((n,i)=>n+refsHere(edit[i].id).length,0)
 $('edhint').textContent=(edAll?'全部 '+edit.length+' 个单元':edSel?'仅选中英文':r.id)+' · '+q+' 条参照'
 $('edsel').innerHTML=edSel?'<div class="between"><small>仅修改框选内容</small>'+ib('edUnsel','x','','取消局部选区')+'</div>'+esc(short($('en'+edIndex).value.slice(edSel.start,edSel.end),110)):''
 $('edundo').disabled=!edPrev.length
}
function edLog(force=false){
 if(!edit||!$('edmsgs'))return
 const r=edit[edIndex],jobs=P.jobs.filter(j=>j.focus===r.id||j.editor?.some(x=>x.id===r.id))
 const token=r.id+jobs.map(j=>j.id+j.state).join(',')
 if(!force&&token===edLast)return
 edLast=token
 const pinned=refsHere(r.id)
 $('edrefs').innerHTML=pinned.length?'<details class="edrefs"><summary>随附的同题前作 · '+pinned.length+'</summary>'+pinned.map(m=>'<div class="item"><small>'+esc(m.name)+' · '+esc(m.where)+'</small><p lang="en">'+esc(m.en)+'</p><small>'+esc(m.why)+'</small></div>').join('')+'</details>':''
 $('edmsgs').innerHTML=jobs.map(j=>{
  const result=j.result,full=j.editor?.map(v=>v.id).join(' · ')||j.focus
  let h='<div class="edentry"><div class="between"><small>'+esc(j.task)+' · '+esc(full)+'</small><small>'+new Date(j.time).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})+'</small></div>'
  if(j.body)h+='<div class="bubble user">'+esc(j.body)+'</div>'
  if(!result)return h+'<div class="between"><small>'+esc(j.error||j.state)+'</small>'+(live(j)?btn('cancel','取消请求','',''+j.id,'link'):btn('edRetry','重新提问','undo',j.id,'link'))+'</div></div>'
  h+='<div class="cardtitle">'+ic('spark')+' Codex</div><p class="bubble answer">'+esc(result.answer)+'</p>'
  if(result.question)h+='<p class="hint">'+esc(result.question)+'</p>'
  for(const m of result.matches.map(refAt).filter(Boolean))h+='<details><summary>'+esc(m.name)+' · '+esc(m.where)+'</summary><p lang="en">'+esc(m.en)+'</p><p>'+esc(m.difference)+'</p></details>'
  for(const [k,o]of result.options.entries())h+='<div class="edoption"><div class="between"><b>'+esc(o.label||'方案 '+(k+1))+'</b>'+btn('edFill','填入预览','pen',j.id+'|'+k,'line')+'</div><p class="note">'+esc(o.why)+'</p><p lang="en">'+esc(o.en)+'</p><p class="zh">'+esc(o.zh)+'</p></div>'
  return h+'</div>'
 }).join('')||'<p class="edintro">可以问原句哪里不顺，也可以先在左边改一版，让 Codex 帮你核对。答复和建议会直接出现在这里。</p>'
 const box=$('edscroll')
 if(!jobs.length)box.scrollTop=0
 else box.scrollTop=$('edmsgs').lastElementChild.offsetTop-box.offsetTop
}
function mountEd(){
 edIndex=Math.max(0,edit.findIndex(v=>v.id===P.focus))
 edPrev=[];edAll=false;edLast='';edSel=null
 edBaseline=edStamp()
 edStarting=edit.map((r,i)=>({en:$('en'+i).value,zh:$('zh'+i).value}))
 modal.classList.add('editdialog')
 modal.querySelector('.head').firstElementChild.insertAdjacentHTML('afterend',btn('edFold','收起讨论','leftpane','','line'))
 const body=modal.querySelector('.body'),left=document.createElement('section')
 left.id='edleft';left.append(...body.childNodes);body.append(left)
 for(const [i,t] of [...left.querySelectorAll('section.item')].entries()){
  t.dataset.editIndex=i
  t.addEventListener('focusin',()=>{if(edIndex!==i)edShow(i)})
  t.addEventListener('click',()=>{if(edIndex!==i)edShow(i)})
  const area=$('en'+i)
  area.onselect=()=>{if(area.selectionEnd>area.selectionStart&&!edAll){edSel={start:area.selectionStart,end:area.selectionEnd};edHint()}}
  area.oninput=()=>{edSel=null;edHint();$('reviewed').checked=false}
 }
 body.insertAdjacentHTML('beforeend','<aside id="edright"><div class="edtitle">'+ic('msg',18)+'<b>问 Codex</b><small id="edlive" class="signal"></small></div><div id="edscroll"><div id="edrefs"></div><div id="edmsgs"></div></div><div id="edbox"><div class="suggestionBtns">'+btn('edprompt','帮我表达','spark','','link')+btn('edquick','给我三版','','three','tiny')+btn('edquick','只改局部','','one','tiny')+btn('edquick','解释一下','','ask','tiny')+btn('edTranslate','翻译','','','tiny')+'</div><div id="edsel"></div><textarea id="edinput" rows="3" aria-label="在编辑窗口与 Codex 讨论" placeholder="问这句话，或说说你想怎么改…"></textarea><div class="edfoot">'+btn('edContext','上下文','layers','','link')+'<small id="edhint"></small>'+btn('edsend','发送','send','','primary')+'</div></div></aside>')
 $('edinput').oninput=()=>{edDrafts[edKey()]=$('edinput').value}
 $('edinput').onkeydown=e=>{if(!e.isComposing&&(e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();e.stopPropagation();edSend().catch(fail)}}
 $('edinput').addEventListener('focus',()=>{$('edsel').hidden=false})
 edShow()
}
async function edSend(task='草稿讨论'){
 const t=$('edinput'),text=t.value.trim()
 if(!text){t.focus();return notify('先写下想讨论的问题。')}
 if(edSending)return
 const scope=edScope(),data=edPayload(task,text),name=edKey()
 if(!data.draft.every(x=>x.en.trim()))return notify('所选单元没有英文，请先填写。')
 data.editor=scope.map(i=>({id:edit[i].id,en:$('en'+i).value,zh:$('zh'+i).value,seg:edit[i].seg||null,selection:scope.length===1?edSel:null}))
 const include=data.editor;delete data.editor
 edSending=true
 try{
  await submit(data,true,include)
  if(edDrafts[name]===text||t.value.trim()===text)edDrafts[name]=''
  if(edit&&$('edinput')===t&&name===edKey()&&t.value.trim()===text)t.value=''
  edLog()
 }finally{edSending=false}
}
function edApply(k){
 const [id,key]=k.split('|'),j=P.jobs.find(z=>z.id===id),o=j.result.options[+key]
 const v=j.editor||[{id:j.focus,en:j.selection?j.snapshot.en.slice(j.selection.start,j.selection.end):j.snapshot.en,zh:j.snapshot.zh,seg:j.selection||null,selection:null}]
 const e=v.length===1?[o.en]:o.en.split(/\r?\n/),z=v.length===1?[o.zh]:o.zh.split(/\r?\n/)
 if(e.length!==v.length||z.length!==v.length)return notify('方案行数与原单元数量不一致，未填入。请让 Codex 按单元补齐。')
 const patch=[]
 for(const [a,s] of v.entries()){
  const i=edit.findIndex(t=>t.id===s.id)
  if(i<0||JSON.stringify(s.seg||null)!==JSON.stringify(edit[i].seg||null))return notify('这条建议对应另一处选区，请按原范围打开。')
  const before={i,en:$('en'+i).value,zh:$('zh'+i).value}
  const last=edPrev.at(-1)?.find(x=>x.i===i)
  if(!same(before,s)&&!(last?.job===j.id&&same(before,last.after)))return notify('提问后草稿已变化，未覆盖新文字。可撤销填入或重新提问。')
  const sr=s.selection,en=sr?s.en.slice(0,sr.start)+e[a]+s.en.slice(sr.end):e[a],zh=s.seg||sr?s.zh:(z[a]||s.zh)
  patch.push({...before,job:j.id,after:{en,zh}})
 }
 edPrev.push(patch)
 for(const p of patch){$('en'+p.i).value=p.after.en;$('zh'+p.i).value=p.after.zh}
 $('reviewed').checked=false;edSel=null;edHint();notify('已填入预览，保存后才会写入正文。')
}
function edAction(a,k,el){
 if(a==='edFold'){modal.classList.toggle('collapsed');el.innerHTML=ic('leftpane')+(modal.classList.contains('collapsed')?'展开讨论':'收起讨论');return}
 if(a==='edprompt')return tips(true)
 if(a==='edquick'||a==='edRetry'){
  const box=$('edinput')
  choice=k==='one'?'one':'three';chosenIdea=k==='ask'?'ask':'flow';tipMode='editor'
  box.value=[box.value.trim(),a==='edRetry'?P.jobs.find(j=>j.id===k).body:tipContent()].filter(Boolean).join('\n')
  box.oninput();box.focus();return
 }
 if(a==='edContext'){
  pop.innerHTML='<div class="head"><h2>发送给 Codex 的上下文</h2>'+ib('tipClose','x','','关闭上下文')+'</div><div class="body"><p class="note">附上当前原句、草稿、邻句、已选前作与本单元最近的讨论。仅点发送时提交。</p><pre>'+esc(JSON.stringify(edPayload('草稿讨论',$('edinput').value),null,2))+'</pre></div>'
  pop.showModal();return
 }
 if(a==='edUnsel'){edSel=null;return edHint()}
 if(a==='edsend')return edSend()
 if(a==='edFill')return edApply(k)
 if(a==='edRestore'||a==='edUndo'){
  const back=a==='edUndo'?edPrev.pop():edit.map((r,i)=>({i,en:r.seg?r.snap.en.slice(r.seg.start,r.seg.end):r.snap.en,zh:r.snap.zh}))
  if(!back)return
  if(a==='edUndo'&&back.some(p=>!same({en:$('en'+p.i).value,zh:$('zh'+p.i).value},p.after))&&!confirm('填入后还有手动编辑，确定恢复填入前的文字？')){edPrev.push(back);return}
  for(const p of back){$('en'+p.i).value=p.en;$('zh'+p.i).value=p.zh}
  if(a==='edRestore')edPrev=[]
  edSel=null;edHint();return
 }
}
function manualEdit(target,option=null){
 if(!target?.length)throw Error('请重新选择英文原句。')
 const list=target.map(o=>({...o,snap:{en:o.unit.en,zh:o.unit.zh}}))
 if(list.some(r=>r.b.locked))throw Error('所选范围含原件保护对象，请单独选择普通文字。')
 edit=list
 const fields=list.map((r,i)=>{
  const en=r.snap.en,part=r.seg?en.slice(r.seg.start,r.seg.end):en
  return '<section class="item"><div class="between"><b>'+esc(r.id)+'</b><span class="tag">'+(r.seg?'英文选区 · 中文整句':r.b.kind==='caption'?'图表说明':'整单元')+'</span></div><div class="duo"><label>英文 · 写入 Word<textarea lang="en" rows="4" id="en'+i+'">'+esc(option?.en??part)+'</textarea></label><label>中文 · 工作台对照<textarea class="zh" rows="4" id="zh'+i+'">'+esc(!r.seg&&option?.zh?option.zh:r.snap.zh)+'</textarea></label></div>'+(option||r.seg?'<p class="note">原句　'+esc(en)+'</p>':'')+(r.seg&&option?.zh?'<p class="note">选区译文　'+esc(option.zh)+'</p>':'')+'</section>'
 }).join('')
 dialog('双语编辑 · '+list.length+' 个单元',(option?'<div class="hint">'+esc(option.why)+'</div>':'')+fields+'<div class="between"><label class="check"><input type="checkbox" id="reviewed">已核对中英文一致</label>'+(list.length>1?'<label class="check"><input id="edAll" type="checkbox">讨论全部 '+list.length+' 个单元</label>':'')+'</div>',btn('edRestore','恢复原选文','undo','','link')+'<button id="edundo" data-act="edUndo" class="link">撤销填入</button>'+btn('close','取消','','','line')+btn('commit','保存修改','ok','','primary'),true);mountEd()
}
function changesNow(){
 return edit.map((r,i)=>{
  const old=r.snap.en,raw=$('en'+i).value.replace(/[\r\n]+/g,' '),zh=$('zh'+i).value.trim()
  let value=r.seg?old.slice(0,r.seg.start)+raw+old.slice(r.seg.end):raw
  if(value&&r.j<r.b.units.length-1&&/\s$/.test(r.unit.base)&&!/\s$/.test(value))value+=' '
  return {id:r.id,en:value,zh,review:!$('reviewed').checked&&!!zh&&(old!==value||r.snap.zh!==zh||r.unit.review)}
 }).filter((v,i)=>!same(v,edit[i].snap)||!!v.review!==!!edit[i].unit.review)
}
async function commit(values,review=true){
 if(!values.length){closeBox();return}
 if(review){cuts.push(values.map(x=>copy(rows.find(r=>r.id===x.id).unit)));future=[]}
 P.versions??={};for(const x of values){const u=rows.find(r=>r.id===x.id).unit;const before={en:u.en,zh:u.zh};Object.assign(u,x);delete P.seen[x.id];(P.versions[x.id]??=[]).push({time:Date.now(),before,after:{en:u.en,zh:u.zh}})}
 closeBox();selection=null;await save();render()
 if(auto&&review){
  const keep=P.focus
  for(const v of values.filter(v=>v.en.trim())){
   P.focus=v.id
   const data=payload('保存核对','检查刚保存的中英文、数据与上下文，指出必要修改。')
   P.focus=keep
   await submit(data,true).catch(e=>{throw Error('正文已保存。自动核对未发送完整，'+e.message)})
  }
 }
 notify('已保存 '+values.length+' 处修改')
}
function undo(from,to){
 if(!from.length)return notify('没有可恢复的改动')
 const prev=from.pop();to.push(prev.map(o=>copy(rows.find(r=>r.id===o.id).unit)))
 return commit(prev,false)
}
function capture(){
 $('floating').hidden=true;selection=null
 const s=window.getSelection()
 if(!s.rangeCount||s.isCollapsed||!s.toString().trim())return
 const range=s.getRangeAt(0),piece=n=>(n.nodeType===3?n.parentElement:n).closest('[data-unit][data-lang="en"]')
 const a=piece(range.startContainer),b=piece(range.endContainer)
 if(!a||!b)return
 const offset=(t,node,num)=>{const p=document.createRange();p.selectNodeContents(t);p.setEnd(node,num);return p.toString().length}
 const ai=rows.findIndex(r=>r.id===a.dataset.unit),bi=rows.findIndex(r=>r.id===b.dataset.unit)
 const list=rows.slice(ai,bi+1).map((r,i)=>{let start=i===0?offset(a,range.startContainer,range.startOffset):0,end=ai+i===bi?offset(b,range.endContainer,range.endOffset):r.unit.en.length;return {...r,seg:start===0&&end===r.unit.en.length?null:{start,end}}})
 if(!list.length)return
 const box=range.getBoundingClientRect(),f=$('floating')
 P.focus=list[0].id
 selection={id:P.focus,start:list[0].seg?.start||0,end:list[0].seg?.end||list[0].unit.en.length,list}
 bar();panel()
 f.innerHTML=btn('range','编辑 '+list.length+' 处','pen')+(list.length===1?btn('selectedAsk','问 Codex','msg')+btn('match','同题对照','book'):'')
 f.style.left=Math.min(innerWidth-305,Math.max(6,box.left))+'px';f.style.top=Math.max(63,box.top-46)+'px';f.hidden=false
}

function flagsFor(r){
 if(!r||r.b.locked||P.seen[r.id]===r.unit.en+'\t'+r.unit.zh)return []
 const u=r.unit,f=[]
 const numbers=s=>(s.match(/\d+(?:[.,]\d+)?/g)||[]).join('|')
 if(u.review||(!u.zh&&u.en!==u.base))f.push('译文待核')
 if(numbers(u.base)!==numbers(u.en))f.push('数字或引用变化')
 if(u.base&&!u.en)f.push('已清空')
 return f
}
function todos(){
 const a=rows.filter(r=>flagsFor(r).length)
 const b=P.jobs.filter(j=>!j.done&&(j.result?.question&&j.task!=='语义对比'||live(j)||j.error))
 dialog('待办 · '+(a.length+b.length),' <p class="note">按单元核对数字、引用和译文。已解决的讨论仍保留在原句旁。</p><section>'+(a.map(r=>'<div class="item between">'+btn('trace',r.id+' · '+esc(short(r.unit.en||r.unit.base,38)),'history',r.id,'link')+'<small>'+flagsFor(r).join(' · ')+'</small></div>').join('')+b.map(j=>'<div class="item between">'+btn('gotoTalk',esc(j.focus+' · '+short(j.result?.question||j.error||j.body||j.task,42)),'msg',j.focus,'link')+'<small>'+esc(j.state)+'</small></div>').join('')||'<div class="empty">没有待核对项。</div>')+'</section>')
}
function reviewTrace(id){
 const r=rows.find(x=>x.id===id),u=r.unit,versions=P.versions?.[id]||[]
 const txt=v=>'<p lang="en">'+esc(v.en||'已清空')+'</p><p class="zh">'+esc(v.zh||'')+'</p>'
 const start={en:u.base,zh:u.baseZh??versions[0]?.before.zh??''}
 dialog('改写脉络 · '+id,'<div class="hint">'+esc(flagsFor(r).join(' · ')||'当前没有待核对项')+'</div><div class="compare"><div><h3>导入原文</h3>'+txt(start)+'</div><div><h3>当前稿</h3>'+txt(u)+'</div></div><div><h3>修改记录</h3>'+([...versions].reverse().map((v,i)=>'<div class="item"><div class="between"><small>'+esc(new Date(v.time).toLocaleString())+'</small>'+btn('version','恢复此版','undo',id+'|'+(versions.length-1-i),'link')+'</div>'+txt(v.after)+'</div>').join('')||'<p class="note">尚无修改记录。</p>')+'</div><section><h3>本句参照和讨论</h3>'+refsHere(id).map(m=>'<div class="item"><small>'+esc(m.name+' · '+m.where)+'</small><p lang="en">'+esc(m.en)+'</p></div>').join('')+P.jobs.filter(j=>j.focus===id).map(j=>'<p class="item">'+esc(j.result?.answer||j.state)+'</p>').join('')+'</section>',btn('original','恢复导入稿','undo',id,'line')+btn('editFrom','编辑','pen',id,'line')+btn('done','已核对','ok',id,'primary'),true)
}
function toolBar(b){
 const kind=b.kind==='table'?'表格':b.images?.length?'插图':b.formula?.length?'公式':'原件段落'
 return '<div class="assetTop editorOnly"><span class="tag">'+kind+' · § '+b.no+'</span><div class="tools">'+(kind==='原件段落'?'':btn('object','查看与编辑','expand',b.id,'link'))+(P.objects?.[b.id]?btn('objReset','还原','undo',b.id,'link'):'')+'</div></div>'
}
function objectHTML(b){
 const op=P.objects?.[b.id]||{}
 if(op.removed)return clean()?'':'<div class="between hint"><span>§ '+b.no+' · 已移除对象</span>'+btn('objReset','还原','undo',b.id,'link')+'</div>'
 let n=0
 const body=b.kind==='table'?'<table>'+b.rows.map(r=>'<tr>'+r.map(c=>'<td colspan="'+Number(c[1])+'">'+esc(op.cells?.[n++]??c[0])+'</td>').join('')+'</tr>').join('')+'</table>':(b.images||[]).map((src,i)=>'<img alt="原文插图" src="'+esc(op.pictures?.[b.slots?.[i]??i]?.src||src)+'">').join('')+'<div lang="en">'+esc(op.math?.join('')||b.equation||'')+'</div>'+b.units.map(u=>'<div data-unit="'+esc(u.id)+'" lang="en">'+esc(u.en)+'</div>').join('')
 return '<div class="locked" id="asset-'+esc(b.id)+'">'+toolBar(b)+body+'</div>'
}
let tempAsset=null
function objectEditor(b){
 tempAsset=copy(P.objects?.[b.id]||{})
 let n=0,html=''
 if(b.kind==='table'){
  html='<div style="overflow:auto"><table>'+b.rows.map(r=>'<tr>'+r.map(c=>{
   const i=n++
   return '<td colspan="'+Number(c[1])+'"><textarea aria-label="单元格 '+(i+1)+'" style="min-width:112px" rows="2" data-cell="'+i+'" '+(c[2]?'':'readonly')+'>'+esc(tempAsset.cells?.[i]??c[0])+'</textarea></td>'
  }).join('')+'</tr>').join('')+'</table></div>'
 }
 if(b.formula?.length)html+='<div class="hint">按原公式中的文本片段编辑，保留分式、上下标与符号布局。请在 Word 中复核渲染。</div><div class="row">'+b.formula.map((t,i)=>'<label>片段 '+(i+1)+'<input style="width:115px" data-math="'+i+'" value="'+esc(tempAsset.math?.[i]??t)+'"></label>').join('')+'</div>'
 for(const [i,src] of (b.images||[]).entries()){
  const slot=b.slots?.[i]??i,mime=src.slice(5,src.indexOf(';'))
  html+='<section class="sheet"><div class="between"><strong>插图 '+(i+1)+'</strong>'+btn('picDownload','下载图片','export',String(slot),'link')+'</div><div style="overflow:auto"><img style="cursor:zoom-in" data-zoompic="1" id="pic'+slot+'" src="'+esc(tempAsset.pictures?.[slot]?.src||src)+'"></div>'+(['image/jpeg','image/png'].includes(mime)?'<label>替换同格式图片 · '+esc(mime)+'<input type="file" accept="'+esc(mime)+'" data-pic="'+slot+'"></label>':'')+'</section>'
 }
 dialog('图表与公式 · § '+b.no,html+'<div class="note">移除对象不会自动改图号或删正文。含独立图注时，可同时移除紧随其后的图注。</div>',btn('objDelete','移除对象','del',b.id,'danger')+btn('close','取消','','','line')+btn('objSave','保存修改','ok',b.id,'primary'),true)
}
async function objAction(a,k){
 const b=P.blocks.find(x=>x.id===k)
 if(a==='object')return objectEditor(b)
 if(a==='picDownload'){
  const img=$('pic'+k)
  const url=img.src;if(!url.startsWith('data:image/'))return
  const anchor=document.createElement('a');anchor.href=url;anchor.download='figure.'+url.slice(11,url.indexOf(';'));anchor.click();return
 }
 P.objects??={}
 if(a==='objSave'){
  const cells=Array.from(modal.querySelectorAll('[data-cell]'),x=>x.value)
  if(cells.length)tempAsset.cells=cells
  const bits=Array.from(modal.querySelectorAll('[data-math]'),x=>x.value)
  if(bits.length)tempAsset.math=bits
  P.objects[k]=tempAsset
 }
 if(a==='objDelete'){
  if(!confirm('从工作副本移除该对象？可随时还原。'))return
  const cap=P.blocks[b.no]
  P.objects[k]={removed:true}
  if(cap?.kind==='caption'&&!cap.locked&&confirm('也移除紧随其后的图注？'))P.objects[cap.id]={removed:true,caption:true,parent:k}
 }
 if(a==='objReset'){
  delete P.objects[k]
  for(const [id,x]of Object.entries(P.objects))if(x.parent===k)delete P.objects[id]
 }
 closeBox();await save();render()
}
async function newPic(t){
 const f=t.files[0],slot=t.dataset.pic
 if(!f)return
 if(f.size>12*1024**2||f.type!==t.accept)throw Error('请选择 12 MB 以内的原格式图片。')
 const pic=new Image();pic.src='data:'+f.type+';base64,'+await b64(f);await pic.decode()
 if(!pic.naturalWidth)throw Error('无法打开图片。')
 tempAsset.pictures??={};tempAsset.pictures[slot]={src:pic.src,w:pic.naturalWidth,h:pic.naturalHeight}
 $('pic'+slot).src=pic.src
}
async function moreAction(a,k){
 if(['object','objDelete','objSave','objReset','picDownload'].includes(a))return objAction(a,k)
 if(a==='todo')return todos()
 if(a==='trace')return reviewTrace(k)
 if(a==='editFrom'){closeBox();jump(k);return manualEdit([act()])}
 if(a==='done'){const r=rows.find(x=>x.id===k);P.seen[k]=r.unit.en+'\t'+r.unit.zh;r.unit.review=false;closeBox();await save();render();return}
 if(a==='version'||a==='original'){
  const [id,ix]=k.split('|'),r=rows.find(x=>x.id===id)
  const next=a==='original'?{en:r.unit.base,zh:r.unit.baseZh??P.versions?.[id]?.[0]?.before.zh??r.unit.zh}:P.versions[id][+ix].after
  return manualEdit([r],{...next,why:'恢复预览，保存后生效。'})
 }
 if(a==='removeUnit'){
  if(confirm('清空该单元的中英文？可撤销，也可在改写脉络里恢复。'))return commit([{id:k,en:'',zh:'',review:false}])
  return
 }
 if(a==='resolved'||a==='delJob'){
  const j=P.jobs.find(j=>j.id===k)
  if(a==='resolved')j.done=!j.done
  else if(confirm('从本项目移除此条讨论？正文不变。'))P.jobs=P.jobs.filter(x=>x.id!==k)
  await save();panel();rail();return
 }
 if(a==='font'){P.size=Math.min(1.4,Math.max(.8,(P.size||1)+Number(k)));$('paper').style.zoom=P.size;return save()}
 if(a==='edTranslate'){
  const box=$('edinput');box.value='忠实翻译当前英文，不增添信息。';box.oninput();return edSend('翻译')
 }
}

async function activate(p){
 if(!p||p.schema!=='paperdesk-1'||!p.blocks?.length)throw Error('项目文件不符合格式')
 P=p;filter='all';query='';cuts=[];future=[];auto=false;selection=null;stale=false;tab='compare'
 $('fatal').hidden=true;closeBox();render(true);await save();poll()
}
async function importFile(action,files){
 if(!files.length)return
 notify('正在读取文件…')
 if(action==='restore'){
  const p=JSON.parse(await files[0].text())
  if(!p||p.schema!=='paperdesk-1'||!Array.isArray(p.refs)||!Array.isArray(p.blocks)||!Array.isArray(p.jobs))throw Error('请使用纸间工作副本')
  p.id=uid();p.jobs=p.jobs.filter(j=>!live(j))
  const ids=p.blocks.flatMap(b=>b.units.map(x=>x.id))
  if(!/^[a-zA-Z0-9-]+$/.test(p.focus)||p.blocks.some(b=>!/^\d+$/.test(b.id))||ids.some(x=>!/^U\d+\.\d+$/.test(x))||p.refs.some(r=>!/^P\d+$/.test(r.id)||r.units.some(u=>!/^P\d+\.\d+\.\d+$/.test(u.id)))||p.jobs.some(j=>!/^[a-zA-Z0-9-]+$/.test(j.id)))throw Error('工作副本的编号无效')
  return activate(p)
 }
 if(action==='open'){await activate(await parse(files[0]));return notify('已建立独立文稿，原项目仍可切回。')}
 const refs=[]
 let id=Math.max(0,...P.refs.map(r=>+r.id.slice(1)),P.next||0)
 for(const file of files)refs.push(makeRef(file.name,await parse(file,true),'P'+(++id)))
 P.next=id;P.refs.push(...refs);await save();panel();head();library()
}
function choose(action){
 const t=$('upload');t.value='';t.accept=action==='restore'?'.json':'.docx,.txt,.md'+(action==='addRef'?',.pdf':'')
 t.multiple=action==='addRef';t.onchange=()=>importFile(action,[...t.files]).catch(fail);t.click()
}
async function projects(){
 const items=await storeCall('getAll')
 dialog('我的项目','<div class="hint">不同文稿的参考库、修改和讨论分开保存。切换项目后需重新开启自动核对。</div><div>'+items.map(p=>'<div class="between item">'+btn('changeProject',esc(p.name),'m',p.id,p.id===P.id?'on':'')+(p.id!==P.id?ib('dropProject','del',p.id,'移除本浏览器项目'):'')+'</div>').join('')+'</div>',btn('restore','恢复副本','history','','line')+btn('paste','粘贴正文','add','','line')+btn('open','导入论文','upload','','primary'))
}
async function word(){
 const edits=P.blocks.filter(b=>b.kind!=='table'&&!P.objects?.[b.id]?.removed&&(!P.source||b.original!==en(b))).map(b=>({id:b.id,before:b.original,after:en(b),kind:b.kind}))
 const blob=await api('export',{edits,file:P.source,objects:P.objects||{}},true)
 down(P.name.replace(/\.\w+$/,'')+'_edited.docx',blob);closeBox();notify('已导出 Word 副本。')
}
function compareOut(){
 const items=rows.filter(r=>refsHere(r.id).length).map(r=>'<section><h2>'+r.id+'</h2><table><tr><th>本稿</th><th>前作原句</th><th>对应关系及差异</th></tr>'+refsHere(r.id).map(m=>'<tr><td>'+esc(r.unit.en)+'<p>'+esc(r.unit.zh)+'</p></td><td>'+esc(m.en)+'<p>'+esc(m.zh)+'</p><small>'+esc(m.name+' · '+m.where)+'</small></td><td>'+esc(m.why)+'<p>'+esc(m.difference)+'</p></td></tr>').join('')+'</table></section>').join('')
 if(!items)return notify('当前没有勾选的原句参照。')
 down('纸间_逐句对照.html',new Blob(['<!doctype html><meta charset="utf-8"><title>纸间 · 逐句对照</title><style>body{margin:4%;color:#192b49;font:17px/1.6 Georgia,serif}table{width:100%;table-layout:fixed;border-collapse:collapse}td,th{padding:14px;border:1px solid #ccd6ea;vertical-align:top;overflow-wrap:anywhere}p,small{color:#536886}th{background:#f0f5fb}</style><h1>'+esc(P.name)+'</h1>'+items],{type:'text/html'}))
}
async function action(a,k,el){
 if(!['range','selectedAsk'].includes(a))$('floating').hidden=true
 const row=rows.find(r=>r.id===k)||act()
 if(['tipClose','tipUse','tipSend','idea','choice'].includes(a))return tipAction(a,k)
 if(['object','objSave','objReset','objDelete','picDownload','todo','trace','editFrom','version','original','done','removeUnit','resolved','delJob','font','edTranslate'].includes(a))return moreAction(a,k)
 if(a.startsWith('ed')&&a!=='edit')return edAction(a,k,el)
 switch(a){
 case 'about':return dialog('纸间 · 论文工作台','<p>导入自己的正文，选一到两篇同类论文，在需要比较的句子上点「用 Codex 匹配原句」。</p><p>双击正文编辑，拖选英文局部改写。正文、参考、讨论都随项目保存在此浏览器。请定期导出工作副本。</p><p>例文与参照均为虚构教学材料。Word 视图仅模拟版面，复杂对象以导出文件为准。</p>',btn('connect','连接 Codex','spark','','primary'))
 case 'close':return leaveEdit()
 case 'home':document.body.classList.remove('clean','sideOpen','railOpen');return render()
 case 'rail':document.body.classList.toggle('railOpen');return
 case 'side':return showPanel()
 case 'hideSide':document.body.classList.remove('sideOpen');return
 case 'open':case 'addRef':case 'restore':return choose(a)
 case 'paste':case 'pasteRef':return dialog(a==='paste'?'粘贴论文正文':'粘贴前作原文','<label>标题或来源<input id="sourceName" maxlength="150"></label><div><textarea rows="10" id="sourceText" placeholder="每段一行，使用 # 标出标题"></textarea></div>',btn('fromPaste','导入','ok',a,'primary'))
 case 'fromPaste':return importFile(k==='paste'?'open':'addRef',[new File([$('sourceText').value],($('sourceName').value||'未命名论文')+'.md')])
 case 'projects':return projects()
 case 'changeProject':return activate(await storeCall('get',k))
 case 'dropProject':if(confirm('从当前浏览器移除这个项目和讨论？不会修改源文件。')){await storeCall('delete',k);await projects()}return
 case 'refs':return library()
 case 'removeRef':if(confirm('移除这篇参考论文和关联选句？已发出的任务与历史答复保留。')){P.refs=P.refs.filter(x=>x.id!==k);for(const id in P.pins)P.pins[id]=P.pins[id].filter(x=>!x.first.startsWith(k+'.'));await save();panel();head();library()}return
 case 'pick':if(k){P.refs.find(x=>x.id===k).selected=true;save();panel()}return pick(k)
 case 'pin':case 'pin2':{
  const r=P.refs.find(x=>x.id===k.split('.')[0]),v=r.units.findIndex(x=>x.id===k),last=r.units[v+(a==='pin2'?1:0)].id
  if((r.units[v].kind==='caption')!==(act().b.kind==='caption'))throw Error('请把图注与图注、正文与正文配对。')
  const pins=P.pins[P.focus]||[]
  P.pins[P.focus]=[...pins.filter(x=>!x.first.startsWith(r.id+'.')),{first:k,last,manual:true}]
  closeBox();tab='compare';panel();await save();return compare()
 }
 case 'unpin':{const m=refsHere()[+k];P.pins[P.focus]=P.pins[P.focus].filter(x=>x.first!==m.first);panel();return save()}
 case 'compare':return compare()
 case 'past':return compare(P.jobs.find(x=>x.id===k))
 case 'view':view=k;selection=null;bar();return paint(true)
 case 'lang':lang=lang==='both'?'en':'both';bar();return paint(true)
 case 'word':selection=null;document.body.classList.toggle('clean');bar();return paint(true)
 case 'filter':filter=k;query='';return rail()
 case 'jump':return jump(k)
 case 'next':case 'back':return jump(rows[rows.indexOf(act())+(a==='next'?1:-1)]?.id)
 case 'star':P.stars[k]=!P.stars[k];paint();rail();return save()
 case 'talk':case 'gotoTalk':closeBox();tab='talk';jump(k,a==='gotoTalk');showPanel();return
 case 'tab':tab=k;panel();return
 case 'tips':return tips()
 case 'tip':closeBox();$('message').value=k;P.drafts[P.focus]=k;$('message').focus();return save()
 case 'selectedAsk':$('floating').hidden=true;showPanel();$('message').focus();return
 case 'inbox':return inbox()
 case 'connect':return connect()
 case 'copy':await navigator.clipboard.writeText(startText);return notify('已复制')
 case 'setRoute':mode=$('route').value;auto=$('auto').checked;closeBox();head();return notify(auto?'已开启保存后自动核对。':'已切换发送方式。')
 case 'context':return prepare('讨论')
 case 'translate':case 'match':case 'polish':case 'ask':return prepare(({translate:'翻译',match:'语义对比',polish:'润色',ask:'提问'})[a])
 case 'submit':if(JSON.stringify(pending).length>298000)return library();mode=$('route').value;head();return submit(pending)
 case 'cancel':await api('cancel',{ids:[k]});return poll()
 case 'retry':{const j=P.jobs.find(x=>x.id===k);jump(j.focus);P.drafts[P.focus]=j.body;return prepare(j.task)}
 case 'adopt':{
  const [id,i]=k.split('|'),j=P.jobs.find(x=>x.id===id)
  if(j.editor){const found=j.editor.map(it=>({...rows.find(r=>r.id===it.id),seg:it.seg}));if(found.some(x=>!x.unit))throw Error('无法定位原单元。');manualEdit(found);return edApply(k)}
  if(!same(j.snapshot,act().unit))return notify('原句已有新改动。旧建议仅供对照，请重新提问。')
  return manualEdit([{...act(),seg:j.selection}],j.result.options[+i])
 }
 case 'edit':jump(row.id,false);return manualEdit(view==='para'?rows.filter(x=>x.b===row.b):[row])
 case 'range':$('floating').hidden=true;return manualEdit(selection?.list)
 case 'commit':return commit(changesNow())
 case 'undo':return undo(cuts,future)
 case 'redo':return undo(future,cuts)
 case 'out':return dialog('导出','<p>当前有 '+countChanges()+' 段英文改动。Word 只写入正文，原件中的复杂段落和媒体保持不变。中文与讨论保存在工作副本中。</p><section>'+btn('docx','英文论文 · Word','m','','primary large')+'</section><section>'+btn('html','逐句中英与前作对照 · HTML','book','','line large')+'</section><section>'+btn('backup','完整工作副本 · JSON','save','','line large')+'</section><p class="note">副本包含本项目的稿件、参考文本与讨论，勿随应用公开分发。</p>')
 case 'backup':down('纸间_'+P.name+'.json',new Blob([JSON.stringify(P)],{type:'application/json'}));return
 case 'docx':return word()
 case 'html':return compareOut()
 }
}
document.addEventListener('click',e=>{
 if(e.target.dataset.zoompic){const s=e.target.style;s.maxWidth=s.maxWidth==='none'?'100%':'none';s.cursor=s.maxWidth==='none'?'zoom-out':'zoom-in';return}
 const b=e.target.closest('[data-act]')
 if(b){action(b.dataset.act,b.dataset.key||'',b).catch(fail);return}
 const x=e.target.closest('[data-unit]')
 if(!modal.open&&x&&window.getSelection().isCollapsed){jump(x.dataset.unit,false)}
})
$('paper').addEventListener('dblclick',e=>{const x=e.target.closest('[data-unit]');if(x)action('edit',x.dataset.unit).catch(fail)})
$('paper').addEventListener('mouseup',()=>requestAnimationFrame(capture))
document.addEventListener('mousedown',e=>{if(!e.target.closest('#floating'))$('floating').hidden=true})
document.addEventListener('input',e=>{
 const t=e.target
 if(t.id==='query'){query=t.value;tree()}
 if(t.id==='message'){P.drafts[P.focus]=t.value;clearTimeout(window.soon);window.soon=setTimeout(()=>save().catch(fail),400)}
 if(t.id==='refQuery')pickRows()
})
document.addEventListener('change',e=>{
 const t=e.target
 if(t.dataset.pic!=null){newPic(t).catch(fail);return}
 if(t.id==='edAll'){edAll=t.checked;edShow();return}
 if(t.id==='pickPaper')return pickRows()
 if(t.dataset.choose||t.dataset.bound){
  const r=P.refs.find(x=>x.id===(t.dataset.choose||t.dataset.ref))
  if(t.dataset.choose)r.selected=t.checked
  else{r[t.dataset.bound]=Math.max(1,Math.min(r.total,Math.floor(+t.value)||1));if(r.max<r.min)r.max=r.min;library()}
  panel();head();save()
 }
})
document.addEventListener('keydown',e=>{
 if(e.isComposing||pop.open)return
 if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();if(modal.open&&edit)action('commit','').catch(fail);else if(!modal.open)action('ask','').catch(fail)}
 if(modal.open||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return
 if(e.key==='Escape'){selection=null;$('floating').hidden=true;document.body.classList.remove('sideOpen','railOpen')}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();action(e.shiftKey?'redo':'undo','').catch(fail)}
})
modal.addEventListener('cancel',e=>{e.preventDefault();leaveEdit()})
async function init(){
 db=await new Promise((ok,no)=>{const req=indexedDB.open('PaperDesk-Public',1);req.onupgradeneeded=()=>req.result.createObjectStore('projects',{keyPath:'id'});req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error)})
 const k=localStorage.getItem('paper-active')
 P=(k?await storeCall('get',k):null)||await demo()
 render(true);if(!k)await save();await poll();setInterval(poll,1400)
}
init().catch(e=>{$('fatal').hidden=false;$('fatal').textContent='无法启动纸间 · '+e.message})
