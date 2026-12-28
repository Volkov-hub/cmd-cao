
const SCHEMA=[["staff","Штатка",0,18,70,18,1,[3,4,5,6,7,8,9,10,16]],["chief","Руководители и ТУ",0,3,15,18,1,[3,4,5,6,7,8,9,10,16]],["leave","Отпуска",270150,7,96,51,0,[36,38,39,41,42,44,45,47,48]],["schedule","Графики работы",1634387333,4,15,21,6,[7,8,9,10,11,12,13,14,15,16,17,18,20]],["plan","План развития",270160,23,94,10,0,[2,3,5,6,7,8,9]],["road","Дорожная карта",270194,3,74,14,0,[2,3,4,5,6,7,8,9,10,11,12,13]],["leaders","Совет лидеров",270191,3,45,12,0,[0,1,2,3,4,5,6,8,9,10,11]],["centers","Центры",1543071446,2,14,14,2,[4,6,7,10,11,12]],["rooms","Помещения",1838244723,2,989,5,1,[2,3,4]],["service","Эксплуатация",1603273234,2,1139,12,0,[2,3,4,5,6,7,8,10,11]],["visits","Делегации",1445298500,2,1001,5,1,[0,1,2,3,4]],["tickets","Билеты",1346115051,2,1000,28,0,[]],["bonus","Премии",957448129,2,932,5,-1,[]],["mentor","Наставничество",769749823,2,1000,6,1,[0,1,2,3,4,5]],["water","Вода",800666948,2,1002,4,0,[1,2,3]],["vks","Вопросы к ВКС",492193770,2,1002,4,0,[0,1,2,3]],["safety","Охрана труда",1344343868,2,981,3,0,[1,2]],["info","Сервисы и документы",2078271894,10,106,4,-1,[]]];
const HEAD={"chief":["№","ЦМД","Адрес","Руководитель / ТУ","Дата рождения","Телефон MAX","Телефон","Почта руководителя","Почта центра","ЭЦП до","Примечание","КМ","ЭДО","Почта","КИС МД","Геронтолог","Основание","Код сотрудника"],"leave":["ЦМД","Сотрудник","Дни / план","Проверка","За месяц","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","План","Внесено","Начало 1","Дней 1","По 1","Начало 2","Дней 2","По 2","Начало 3","Дней 3","По 3","Начало 4","Дней 4","По 4","Примечание"],"staff":["№","ЦМД","Должность","ФИО","Дата рождения","Telegram","Телефон","Почта","Тип графика","ЭЦП до","Итог общения","КМ","ЭДО","Почта","КИС МД","Геронтолог","Примечание","Код сотрудника"],"schedule":["","","","","","Округ","ЦМД","Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь","Ссылок","Комментарий"],"plan":["ЦМД","Месяц","Новые ЛД, план","Новые ЛД, факт","Выполнение","Посещаемость, план","Посещаемость, факт","Новые клубы","Консультации","Привлечено¹"],"road":["ЦМД","Месяц","Районный совет","Заседания","Опрос участников","Новые партнёры","Мероприятия","Участники","Цифровая грамотность","Вечерние занятия","Живая музыка","Управа","Молодёжный совет","Следующий шаг"],"rooms":["№","Центр","Всего локаций","Площадь","Комфортная вместимость"],"centers":["№","Округ","ЦМД","Дата открытия ЦМД","Адрес местонахождения","Общая площадь (здания, помещения где расположен ЦМД (кроме ТЦ)),\n м²","Общая площадь ЦМД","Полезная площадь ЦМД","Право собственности","Место расположения ЦМД","Территория","Лифт","Комментарии","БТИ"],"leaders":["ЦМД","Представитель","Направление","Клуб","Клубов","Участников в крупнейшем","В проекте с","Источник","Статус 2027","Роль в совете","Дата сверки","Примечание"],"water":["ЦМД","Сколько надо","Сколько пустых","Сколько надо кулеров"],"service":["Район","Адрес","Описание","Критерии","ЭДО","Дата\n поступления","Фактическая дата устранения","Подтверждение устранения","Комментарий","Статус по отметке","Ответственный","Плановый срок"],"tickets":["ЦМД","01.04 15:00 Летучая мышь бумажные","01.04 19:00 Летучая мышь бумажные","02.04 Путь огня и воды электронные","21.04 19:00 Ханума бумажные","21.04 19:00 Нина Щацкая бумажные","27.04 15:00 Путь огня и воды бумажные","19.05 Ханума \nэлектронные","12.06 Ханума \nэлектронные","19.05 в 19:00\nЮбилейный концерт заслуженного артиста Россиии Валерия Сёмена\nбумажные\n","11.05 в 15:00\nПуть огня и воды\nбумажные (корешки)","12.05 в 19:00\nЛетучая мышь\nбумажные (корешки)","30.05 в 19:00\nХор Татарстан (Яндекс Афиша)\nбумажные","10.05. в 16:00 Шоу Навки \"Дневник памяти\"","10.05 в 14:00 Спектакль на воде \"Люблю и верю\"","22.05 в 19:00 \nГала-концерт , конкурс имени Н.К. Мешко \nбумажные","06.05 в 19:00 \n \"Страницы, опаленные войной\" (ГКД)\nбумажные","02.05 в 19:00\nконцерт \"Моя страна\"\nбумажные","02.06 в 19:00\nЛетучая мышь\nКОРЕШКИ! Ведомость!","09.06 в 15:00\nБурные дни Гарунского\nКОРЕШКИ! Ведомость!","07.06 13:00\nПушкинские чтения\nВедомость!","15.06 15:00 Путь огня и воды\nВедомость","22.06 19:00 Путь огня и воды. Ведомость","23.06 15:00 Будние дни Гарунского. Ведомость","29.06 15:00 Вам и не снилось. ","Вам и не снилось 2 НОВАЯ ВЕДОМОСТЬ (электрон)","ВЕДОМОСТЬ+КИС\nКонцерт 30.09 14:00","ВЕДОМОСТЬ+КИС\nКонцерт 30.09 18:00"],"visits":["Округ","Центр","Дата","Откуда/кто","Тема визита"],"mentor":["Дата","ЦМД","Мероприятие ","количество ЦА","количество детей","Фото "],"bonus":["Месяц","ФИО","Должность","Комментарий (обоснование) Причина вынужденной переработки!","Подано в город"],"safety":["ЦМД","Журналы инструктажа на рабочем месте","Проверено"],"vks":["ЦМД","Тема","Вопрос","Ответ"],"info":["Периодичность","Название","Ссылка","Комментарий"]};

const $=q=>document.querySelector(q),esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x])),safe=u=>/^https?:\/\//i.test(u||''),live=true,months='Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь'.split(' '),meta=Object.fromEntries(SCHEMA.map(d=>[d[0],d])),names={home:'Обзор округа',fav:'Избранное',...Object.fromEntries(SCHEMA.map(d=>[d[0],d[1]]))};
const paths={home:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',fav:'M12 2.7l2.9 6 6.6.9-4.8 4.7 1.1 6.5-5.8-3-5.8 3 1.1-6.5-4.8-4.7 6.6-.9z',staff:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2a8 6 0 0 1 16 0v2M18 4q5 4 0 8m2 3q3 2 2 6',leave:'M3 5h18v16H3zM7 3v5M17 3v5M3 11h18M8 15h2m4 0h2',plan:'M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7M2 20h20',centers:'M3 21h18M5 21V8l7-5 7 5v13M10 21v-7h4v7M9 10h6',info:'M3 5h7l2 3h9v12H3zM3 11h18',table:'M3 4h18v16H3zM3 10h18M3 15h18M10 10v10',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zm-2 5 6 6',refresh:'M20 5v6h-6M4 19v-6h6M5 9a8 8 0 0 1 14-2l1 4M4 13l1 4a8 8 0 0 0 14-2',service:'M14 6a5 5 0 0 0-5 6L3 18l3 3 6-6a6 6 0 0 0 8-7l-4 4-4-4 4-4z',dialogue:'M4 4h16v13H9l-5 4zM8 9h8M8 13h5',safety:'M12 2l9 4v6q-1 7-9 10-8-3-9-10V6zM8 12l3 3 5-6'};
function icon(k){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[k]||paths[{chief:'staff',leaders:'staff',road:'plan',schedule:'leave',visits:'leave',vks:'dialogue',rooms:'centers',mentor:'staff'}[k]]||paths.table)+'"/></svg>'}
let groups=[['','home','fav'],['Команда','staff','chief','leave','schedule'],['Развитие','plan','road','leaders'],['Центры и хозяйство','centers','rooms','service','safety','water'],['Другие разделы','visits','tickets','mentor','vks','bonus','info']];
let data={},favorites=[],page='home',center='',month=0,filter='',query='',loading=false,stamp=0,selected=null;
const view=$('#view'),modal=$('#modal'),norm=s=>String(s||'').toLowerCase().replaceAll('ё','е').trim(),btn=(k,t,attr='')=>'<button data-go="'+k+'" '+attr+'>'+t+'</button>',bubble=k=>'<span class="bubble">'+icon(k)+'</span>',options=(a,v)=>a.map((x,i)=>'<option value="'+esc(x)+'" '+(x===v?'selected':'')+'>'+esc(x)+'</option>').join(''),source=(k,r)=>'https://docs.google.com/spreadsheets/d/'+BOOK+'/edit#gid='+meta[k][2]+'&range='+(k==='leave'?'AM':k==='schedule'?'G':'A')+(r||meta[k][3]);
function toast(t){$('#toast').textContent=t;$('#toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').hidden=true,4200)}
function nav(){$('nav').innerHTML=groups.map(([title,...ks])=>(title?'<h3>'+title+'</h3>':'')+ks.map(k=>btn(k,icon(k)+names[k]+(k==='fav'&&favorites.length?' · '+favorites.length:''),page===k?'class="active" aria-current="page"':'')).join('')).join('')}
function rows(k){return (data[k]||[]).filter(x=>!center||meta[k][6]<0||norm(x.v[meta[k][6]])===norm(center))}
function centers(){return [...new Set((data.staff||[]).map(x=>x.v[1]).filter(Boolean))]}
function time(){let d=new Date();$('#status').textContent=live?'Обновлено в '+d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})+' · Изменения из Google Таблиц загружаются при открытии раздела и каждую минуту.':'Локальный просмотр · Данные для проверки интерфейса'}
async function load(reset=false){if(!authorized()){landing();return}let seq=++stamp;loading=true;try{if(reset||!data.staff||page==='home'){let r=await api('overview');if(seq!==stamp)return;Object.assign(data,r.data);favorites=r.fav.filter(k=>SCHEMA.some(d=>d[0]===k));$('#identity').textContent=r.user;$('#avatar').textContent=r.user[0].toUpperCase()}
if(page==='staff'&&!reset){let latest=await api('getSection','chief');if(seq!==stamp)return;data.chief=latest}if(meta[page]&&(!reset||!['staff','chief','leave','plan','leaders','schedule'].includes(page))){let r=await api('getSection',page);if(seq!==stamp)return;data[page]=r}
if(seq!==stamp)return;render();time()}catch(e){if(seq===stamp){if(!authorized())return landing();view.innerHTML='<div class="box"><h2>Не удалось открыть данные</h2><p class="hint">'+esc(e.message)+'</p><button class="primary" data-refresh>Повторить</button> <a rel="noopener noreferrer" href="https://docs.google.com/spreadsheets/d/'+BOOK+'/edit">Открыть таблицу</a></div>'}}finally{if(seq===stamp)loading=false}}
function go(k,f='',q=''){if(!names[k])return;if(k==='staff'&&['ТУ','Без ЦМД'].includes(center))center='';teamScope=null;overviewMode=true;page=k;query=q;filter=f;$('#hits').hidden=true;$('#query').value='';$('aside').classList.remove('open');nav();window.scrollTo(0,0);view.innerHTML='<div class="loading">Загрузка…</div>';load()}
function header(){return '<div class="heading"><h1>'+names[page]+'</h1><div class="actions">'+((page==='home'||meta[page]?.[6]>=0)?'<select id="center" aria-label="Центр"><option value="">Все центры</option>'+options([...centers(),'ТУ','Без ЦМД'],center)+'</select>':'')+(meta[page]?'<button title="Избранное" aria-label="Избранное" class="'+(favorites.includes(page)?'filled':'')+'" data-star="'+page+'">'+icon('fav')+'</button>':'')+'<button data-refresh aria-label="Обновить" title="Обновить">'+icon('refresh')+'</button></div></div>'}
function intervals(x){let out=[];for(let j of [38,41,44,47])if(x.v[j]&&x.v[j+2])out.push([x.v[j],x.v[j+2]]);return out}
const day=s=>{let [d,m,y]=s.split('.');return Date.UTC(+y,+m-1,+d)},range=m=>[Date.UTC(2027,m,1),Date.UTC(2027,m+1,0)],inMonth=(x,m)=>intervals(x).some(([a,b])=>day(a)<=range(m)[1]&&day(b)>=range(m)[0]);
function modules(keys){return '<div class="modules">'+keys.map(k=>btn(k,bubble(k)+names[k]+(favorites.includes(k)?'<span>'+icon('fav')+'</span>':''),'class="module"')).join('')+'</div>'}
function dashboard(){let staff=rows('staff'),lv=rows('leave').filter(x=>!extraLeave(x)),ldr=rows('leaders'),sch=rows('schedule'),p=rows('plan'),count=staff.filter(x=>x.v[3]).length,missing=staff.length-count,dates=lv.filter(x=>intervals(x).length).length,unverified=ldr.filter(x=>x.v[1]&&x.v[8]!=='Подтверждён').length,nums=months.map((_,m)=>lv.filter(x=>inMonth(x,m)).length),max=Math.max(1,...nums),kpi=(k,t,v,cap)=>btn(k,'<span class="row">'+t+bubble(k)+'</span><strong>'+v+'</strong><small>'+cap+'</small>','class="kpi"'),attention=(k,f,t,n)=>btn(k,esc(t)+'<span class="number '+(n?'warn':'')+'">'+n+'</span>','data-filter="'+f+'"');
return '<section class="hero">'+$('#city').innerHTML+'<div><div class="eyebrow">Московское долголетие &nbsp; / &nbsp; 2027</div><h2>'+(center?esc(center):'Центральный округ')+'</h2>'+btn('staff','Открыть штатку')+'</div></section><div class="kpis">'+kpi('staff','Штатные единицы',staff.length,'Занято: '+count+' · Вакансий: '+missing)+kpi('leave','Отпуска',dates+' <small>из '+lv.length+'</small>','строк с датами')+kpi('plan','План развития',p.filter(x=>x.v[3]!==''&&x.v[3]!=null).length+' <small>из '+p.length+'</small>','внесён факт по ЛД')+kpi('leaders','Совет лидеров',ldr.filter(x=>x.v[1]).length,'представителей в списке')+'</div><div class="split"><section class="box"><div class="sectionHead"><h2>Отпуска по месяцам</h2>'+btn('leave','Календарь')+'</div><small>Строки графика с отпуском в этом месяце</small><div class="bars">'+nums.map((n,m)=>'<button data-month="'+m+'" aria-label="'+months[m]+', '+n+'"><b>'+n+'</b><i style="height:'+Math.max(1,n/max*72)+'%"></i><small>'+months[m].slice(0,3).toLowerCase()+'</small></button>').join('')+'</div></section><section class="box"><div class="sectionHead"><h2>Требуют внимания</h2></div><div class="attention">'+attention('staff','blank','Вакансии',missing)+attention('leave','missing','В графике нет дат',lv.length-dates)+attention('leaders','unconfirmed','Состав совета на сверке',unverified)+attention('schedule','empty','Без подписанных графиков',sch.filter(x=>!x.v.slice(7,19).some(Boolean)).length)+'</div></section></div><h2 class="sub">'+(favorites.length?'Избранное':'Быстрый доступ')+'</h2>'+modules(favorites.length?favorites:['chief','schedule','road','leaders','service','info'])}
const extraLeave=x=>String(x.v[50]||'').startsWith('Отдельно ·');
const shortPerson=s=>{let p=String(s||'').trim().split(/\s+/);return p.length<3?s:p[0]+' '+p.slice(1,3).map(n=>n[0]+'.').join('')};
const manager=c=>(data.chief||[]).find(x=>norm(x.v[1])===norm(c));
function managerLabel(c){
let x=manager(c),n=x?.v[3];if(!x)return '';
let tu=c==='ТУ',role=tu?'ТУ':/^И\. ?о/i.test(x.v[16]||'')?'И. о. руководителя':'Руководитель';
return '<button class="'+(tu?'tuTag':'boss')+(n?'':' noBoss')+'" data-chief="'+x.r+'" title="'+esc(n||'Открыть карточку')+'"><span>'+role+'</span><b>'+esc(n?shortPerson(n):'Не указан')+'</b></button>'}
let overviewMode=true;
function boardHeader(){
const leave=page==='leave',opts={...statuses[page]};if(leave)opts.extra='Вне списка ('+rows('leave').filter(extraLeave).length+')';
return '<div class="atlas"><div class="atlasTop"><h1>'+names[page]+'</h1>'+(live?'':'<span class="demoNote">Пример</span>')+'<span id="count"></span><button class="mode push" data-layout>'+icon("table")+' Подробный список</button></div><div class="atlasTools">'+(leave?'<div class="monthPicker"><button class="monthStep" data-step="-1" aria-label="Предыдущий месяц" '+(month===0?'disabled':'')+'>‹</button><select id="month" aria-label="Месяц">'+options(months,months[month])+'</select><button class="monthStep" data-step="1" aria-label="Следующий месяц" '+(month===11?'disabled':'')+'>›</button></div>':'')+'<select id="center" aria-label="Центр"><option value="">Все центры</option>'+options([...centers(),...(leave?['ТУ','Без ЦМД']:[])],center)+'</select><input id="filter" type="search" aria-label="Искать в разделе" placeholder="Поиск" value="'+esc(query)+'"><select id="statusFilter" aria-label="Отбор"><option value="">Все записи</option>'+Object.entries(opts).map(([v,t])=>'<option value="'+v+'" '+(filter===v?'selected':'')+'>'+t+'</option>').join('')+'</select>'+(leave?'':' '+managerLabel('ТУ'))+(leave?'<div class="atlasLegend"><span><i class="legendDot"></i>Отпуск</span><span><i class="legendDot pink"></i>Пересечение</span></div>':'')+'</div><div id="grid" class="atlasBody"></div></div>'}
function drawBoard(items,on,cohort,overlap){
const grid=$('#grid'),leave=page==='leave',groups=new Map();
for(const x of items){let c=x.v[leave?0:1].trim()||'Без ЦМД';if(!groups.has(c))groups.set(c,[]);groups.get(c).push(x)}
let blank=items.filter(x=>!x.v[3].trim()).length;
$('#count').textContent=leave?(filter==='extra'?'Вне списка: ':'Сотрудников: ')+items.length+' · С пересечениями: '+items.filter(overlap).length:'Ставок: '+items.length+' · Занято: '+(items.length-blank)+' · Вакансий: '+blank;
if(!items.length){grid.innerHTML='<div class="empty">Нет записей по выбранным условиям.</div>';return}
const short=s=>{let words=s.trim().split(/\s+/);return !s?'Вакансия':words.length<3||/^Новый|^Вакан|^Запись/.test(s)||groups.size===1?s:words[0]+' '+words.slice(1,3).map(x=>x[0]+'.').join('')};
const name=x=>'<span>'+esc(leave&&x.v[1].startsWith('Без ФИО')?'Без ФИО':short(x.v[leave?1:3]))+'</span>';
const label=x=>esc(x.v[leave?1:3]||'Вакансия');
const intervalsLabel=flags=>{let r=[];for(let i=0;i<flags.length;i++){if(!flags[i])continue;let j=i;while(flags[i+1])i++;r.push(i===j?String(i+1):(j+1)+'–'+(i+1))}return r.join(', ')};
const units=Array.from(groups,([c,list])=>{
let risk='',desc='',html='',missing=0;
if(leave){
const days=on[list[0].r],numbers=days.map((_,i)=>i+1),byDay=cohort[list[0].v[0]],weekend=i=>[0,6].includes(new Date(Date.UTC(2027,month,i+1)).getUTCDay());
risk=c==='Без ЦМД'?'':intervalsLabel(byDay.slice(0,days.length).map(n=>n>1));
desc=risk?'Пересечения: '+risk:'В отпуске: '+list.filter(x=>on[x.r].some(Boolean)).length+' / '+list.length;
html='<div class="axis"><span>'+months[month]+' 2027</span><div class="stripes">'+numbers.map((n,i)=>'<i class="'+(weekend(i)?'we':'')+'">'+((n===1||n%5===0)?n:'')+'</i>').join('')+'</div></div>'+list.map(x=>{
let flags=on[x.r],same=i=>x.v[0]!=='Без ЦМД'&&cohort[x.v[0]][i]>1,conflict=intervalsLabel(flags.map((v,i)=>v&&same(i))),caption=label(x)+' · '+months[month]+': '+(intervalsLabel(flags)||'нет отпуска')+(conflict?' · Пересечение: '+conflict:'');
return '<button class="personLine dateLine '+(conflict?'alert':'')+'" data-row="'+x.r+'" aria-label="'+caption+'" title="'+caption+'">'+name(x)+'<div class="stripes">'+flags.map((v,i)=>'<i class="'+(v?same(i)?'both':'away':weekend(i)?'we':'')+'"></i>').join('')+'</div></button>'}).join('')
}else{
missing=list.filter(x=>!x.v[3].trim()).length;desc=(list.length-missing)+' из '+list.length+(missing?' · Вакансий: '+missing:'');
html=managerLabel(c)+'<div class="unitStaff">'+['Главные специалисты','Специалисты'].map((t,j)=>'<div class="roleGroup"><div class="roleHead">'+t+'</div>'+list.filter(x=>Number(!/^главн/i.test(x.v[2]))===j).map(x=>'<button class="personLine '+(x.v[3]?'':'vacant')+'" data-row="'+x.r+'" title="'+label(x)+' · '+esc(x.v[2])+'" aria-label="'+label(x)+' · '+esc(x.v[2])+'">'+name(x)+'</button>').join('')+'</div>').join('')+'</div>'}
let weight=leave?list.length:Math.max(...[true,false].map(flag=>list.filter(x=>/^главн/i.test(x.v[2])===flag).length))+2;
return {weight,markup:'<section class="unit" style="flex:'+weight+' 0 auto;--n:'+(leave?on[list[0].r].length:1)+'"><div class="unitTitle '+(risk?'risk':missing?'gap':'')+'">'+esc(c)+'<small>'+desc+'</small></div>'+html+'</section>'}});
let cols=Math.min(3,units.length),best=Infinity,parts=[];
function split(rest,left,arr){if(left===1){const plan=[...arr,rest],score=Math.max(...plan.map(col=>col.reduce((a,x)=>a+x.weight+2.6,0)));if(score<best){best=score;parts=plan}return}for(let j=1;j<=rest.length-left+1;j++)split(rest.slice(j),left-1,[...arr,rest.slice(0,j)])}
split(units,cols,[]);grid.classList.toggle('solo',cols===1);grid.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))';grid.innerHTML=parts.map(col=>'<div class="atlasColumn">'+col.map(u=>u.markup).join('')+'</div>').join('')}
function render(){nav();if(overviewMode&&['staff','leave'].includes(page)){view.innerHTML=boardHeader();table();return}view.innerHTML=header()+(page==='home'?dashboard():page==='fav'?favorites.length?modules(favorites):'<div class="box">Нажмите звезду рядом с заголовком раздела, чтобы добавить его сюда.</div>':section());if(meta[page])table()}
const statuses={staff:{blank:'Вакансии'},chief:{blank:'Не указан руководитель'},leave:{extra:'Вне списка',missing:'Без дат',over:'Пересечения',review:'На сверку'},leaders:{unconfirmed:'На сверке'},schedule:{empty:'Нет ссылок'}};
function section(){let k=page,opts=statuses[k]||{},create=['leaders','visits','mentor','vks'].includes(k)&&live&&CLIENT_ID?'<button class="primary" data-add>Добавить</button>':'';return (['staff','leave'].includes(k)?'<button class="primary" data-layout>Обзор по центрам</button>':'')+(['staff','chief'].includes(k)?'<div class="tabbar">'+['staff','chief'].map(x=>btn(x,names[x],'class="'+(x===k?'selected':'')+'"')).join('')+'</div>':'')+'<section class="panel"><div class="bar"><div class="actions"><input id="filter" type="search" aria-label="Искать в разделе" placeholder="Искать в разделе" value="'+esc(query)+'">'+(k==='leave'?'<select id="month" aria-label="Месяц">'+options(months,months[month])+'</select>':'')+(Object.keys(opts).length?'<select id="statusFilter" aria-label="Отбор"><option value="">Все записи</option>'+Object.entries(opts).map(([v,t])=>'<option value="'+v+'" '+(filter===v?'selected':'')+'>'+t+'</option>').join('')+'</select>':'')+create+'</div><a href="'+source(k)+'" rel="noopener noreferrer">Открыть в Google</a></div><div id="count" style="padding:0 18px 12px" class="muted"></div><div class="scroll" id="grid"></div></section>'}
function monthDays(x){let [a,b]=range(month),iv=intervals(x).map(([s,e])=>[day(s),day(e)]);return Array.from({length:1+(b-a)/86400000},(_,i)=>iv.some(([s,e])=>s<=a+i*86400000&&e>=a+i*86400000))}
const foldedTeams=new Set();let teamScope=null;function table(){let k=page,raw=rows(k).filter(x=>k!=='leave'||extraLeave(x)===(filter==='extra')),heads=HEAD[k],cohort={},on={};if(k==='leave')raw.forEach(x=>{let c=x.v[0];on[x.r]=monthDays(x);cohort[c]??=Array(31).fill(0);on[x.r].forEach((a,i)=>{if(a)cohort[c][i]++})});
const overlap=x=>x.v[0]!=='Без ЦМД'&&on[x.r].some((a,i)=>a&&cohort[x.v[0]][i]>1);
let items=raw.filter(x=>{let v=x.v;return norm(v.join(' ')+(k==='staff'&&!v[3]?' Вакансия':'')+(k==='staff'?' '+(manager(v[1])?.v[3]||''):'')).includes(norm(query))&&(!filter||({extra:()=>true,blank:()=>!v[3],missing:()=>!intervals(x).length,over:()=>overlap(x),review:()=>v[3]!=='По плану',unconfirmed:()=>v[1]&&v[8]!=='Подтверждён',empty:()=>!v.slice(7,19).some(Boolean)})[filter]?.())});
if(overviewMode&&['staff','leave'].includes(k)){drawBoard(items,on,cohort,overlap);return}const idx={staff:[3,1,2,7,6,8],chief:[3,1,2,7,8,6],leave:[1,0,2,3],schedule:[6,19,7,8,9,10,11,12,13,14,15,16,17,18,20],leaders:[1,0,3,8,9,4,5],centers:[2,4,6,7,8,12],service:[0,2,3,5,9,10,11],info:[1,0,2,3]}[k]||heads.map((_,i)=>i);
$('#count').textContent='Записей: '+items.length+(k==='leave'?'   ·   Зелёный — отпуск, розовый — совпадение в центре. В месяце '+raw.filter(overlap).length+' строк с совпадениями.':'');
const cell=(x,i)=>{let v=x.v[i],url=x.urls?.[i]||(safe(v)?v:null);if(safe(url))return '<a rel="noopener noreferrer" href="'+esc(url)+'">'+(safe(v)?'Открыть':esc(v||'Открыть'))+'</a>';if(!v&&i===3&&['staff','chief'].includes(k))return '<span class="pill warn">'+(k==='staff'?'Вакансия':'Не указан')+'</span>';if(!v)return '—';if(k==='leave'&&i===3||k==='leaders'&&i===8)return '<span class="pill '+(['По плану','Подтверждён'].includes(v)?'':'warn')+'">'+esc(v)+'</span>';return esc(v)};
if(k==='staff'&&items.length){
const groups=new Map(),grid=$('#grid'),counts=items.filter(x=>x.v[3].trim()).length;
for(const x of items){const name=x.v[1].trim()||'Без ЦМД';if(!groups.has(name))groups.set(name,[]);groups.get(name).push(x)}
const scope=JSON.stringify([center,filter,query]);
if(scope!==teamScope){teamScope=scope;foldedTeams.clear();grid.scrollTop=grid.scrollLeft=0}
$('#count').textContent=(filter||query?'Найдено: ':'Ставок: ')+items.length+'   ·   Занято: '+counts+'   ·   Вакансий: '+(items.length-counts)+'   ·   Центров: '+groups.size;
grid.innerHTML='<table class="teams"><thead><tr><th>ФИО</th><th>Должность</th><th>Карточка</th><th>Телефон</th><th>Почта</th><th>Тип графика</th></tr></thead>'+Array.from(groups,([name,list])=>{
const filled=list.filter(x=>x.v[3].trim()).length,blank=list.length-filled,closed=foldedTeams.has(name);
return '<tbody><tr><th class="teamHead" scope="rowgroup" colspan="6"><button class="teamToggle" data-team="'+esc(name)+'" aria-expanded="'+!closed+'"><span>'+esc(name==='Без ЦМД'?name:'ЦМД «'+name+'»')+'</span><small>'+(filter||query?'Найдено: '+list.length:'Занято: '+filled+' из '+list.length)+'</small>'+(blank?'<em>Вакансий: '+blank+'</em>':'')+'</button></th></tr>'+list.map(x=>'<tr'+(closed?' hidden':'')+'><td><span class="name">'+cell(x,3)+'</span></td><td>'+cell(x,2)+'</td><td><button class="outline" data-row="'+x.r+'">Изменить</button></td><td>'+cell(x,6)+'</td><td>'+cell(x,7)+'</td><td>'+cell(x,8)+'</td></tr>').join('')+'</tbody>'}).join('')+'</table>';
return}
const cal=x=>'<div class="vac" style="--days:'+on[x.r].length+'">'+on[x.r].map((a,i)=>'<i class="'+(a?(cohort[x.v[0]][i]>1&&x.v[0]!=='Без ЦМД'?'over':'on'):[0,6].includes(new Date(Date.UTC(2027,month,i+1)).getUTCDay())?'off':'')+'">'+(i+1)+'</i>').join('')+'</div>';
if(k==='leave'&&items.length){
const grid=$('#grid'),groups=new Map(),scope=JSON.stringify([k,center,month,query,filter]);
if(scope!==teamScope){teamScope=scope;foldedTeams.clear();grid.scrollTop=grid.scrollLeft=0}
for(const x of items){const name=x.v[0].trim()||'Без ЦМД';if(!groups.has(name))groups.set(name,[]);groups.get(name).push(x)}
const spans=a=>{let ranges=[];for(let i=0;i<a.length;i++){if(!a[i])continue;let j=i;while(a[i+1])i++;ranges.push(j===i?String(i+1):(j+1)+'–'+(i+1))}return ranges.join(', ')};
const shared=x=>on[x.r].map((v,i)=>v&&x.v[0]!=='Без ЦМД'&&cohort[x.v[0]][i]>1);
const monthLabel=months[month]+' 2027';
$('#count').textContent='Записей: '+items.length+' · С пересечениями: '+items.filter(overlap).length+' · Зелёный — отпуск, розовый — одновременный отпуск внутри центра.';
grid.innerHTML='<table class="teams leaveTeams"><thead><tr><th>Сотрудник</th><th>'+monthLabel+'</th><th>Дни / план</th><th>Проверка</th></tr></thead>'+Array.from(groups,([name,list])=>{
const closed=foldedTeams.has(name),dates=spans(cohort[list[0].v[0]].map(n=>n>1)),note=name==='Без ЦМД'?'Центр не указан':dates?'Пересечения: '+dates:'Без пересечений',count=list.filter(x=>on[x.r].some(Boolean)).length;
return '<tbody><tr><th class="teamHead" scope="rowgroup" colspan="4"><button class="teamToggle" data-team="'+esc(name)+'" aria-expanded="'+!closed+'"><span>'+esc(['Без ЦМД','ТУ'].includes(name)?name:'ЦМД «'+name+'»')+'</span><small>'+(filter||query?'Найдено: '+list.length:'В отпуске за месяц: '+count+' из '+list.length)+'</small><small class="'+(dates&&name!=='Без ЦМД'?'conflicts':'')+'">'+note+'</small></button></th></tr>'+list.map(x=>{
const hit=spans(shared(x));
return '<tr'+(closed?' hidden':'')+'><td><button class="employee" data-row="'+x.r+'">'+cell(x,1)+'</button><button class="changeLeave" data-row="'+x.r+'">Изменить</button>'+(hit?'<small class="conflictNote">Пересечение: '+hit+'</small>':'')+'</td><td>'+cal(x)+'</td><td>'+cell(x,2)+'</td><td>'+cell(x,3)+'</td></tr>'}).join('')+'</tbody>'}).join('')+'</table>';return}
$('#grid').innerHTML=items.length?'<table><thead><tr><th>'+esc(heads[idx[0]])+'</th><th>Карточка</th>'+idx.slice(1).map(i=>'<th>'+esc(heads[i]||'Данные')+'</th>').join('')+(k==='leave'?'<th>'+months[month]+' 2027</th>':'')+'</tr></thead><tbody>'+items.map(x=>'<tr><td><span class="name">'+cell(x,idx[0])+'</span></td><td><button class="outline" data-row="'+x.r+'">'+(meta[k][7].length?'Изменить':'Открыть')+'</button></td>'+idx.slice(1).map(i=>'<td>'+cell(x,i)+'</td>').join('')+(k==='leave'?'<td>'+cal(x)+'</td>':'')+'</tr>').join('')+'</tbody></table>':'<div class="empty">Нет записей по выбранным условиям.</div>'}

let changing=false;
function edit(r,replace=false){let k=page,x=data[k].find(o=>o.r===r);if(!x)return;selected=x;let person=['staff','chief'].includes(k),c=meta[k][7],h=HEAD[k];changing=!!CLIENT_ID&&person&&(replace||!x.v[3]);
let fields=h.map((label,i)=>{if(!label||k==='leave'&&i>=4&&i<36||k==='schedule'&&i<6||person&&i===17)return '';
let val=changing&&i>=3&&!(k==='chief'&&i===8)?'':x.v[i]||'',isEditable=!!CLIENT_ID&&c.includes(i)&&(!person||i!==3||changing);
if(!isEditable&&!val)return '';
let long=val.length>55||['Описание','Примечание','Комментарий','Решение','Повестка','Ответ','Вопрос'].includes(label);
let field=isEditable?(long?'<textarea rows="3" data-field="'+i+'">'+esc(val)+'</textarea>':'<input data-field="'+i+'" value="'+esc(val)+'" '+(person&&i===3?'required':'')+' autocomplete="off">'):'<span style="font-weight:400;overflow-wrap:anywhere">'+esc(val)+'</span>';
return '<label class="'+(long?'wide':'')+'">'+esc(label)+field+'</label>'}).join('');
modal.innerHTML='<form id="record"><div class="sectionHead"><h2>'+(changing?x.v[3]?'Замена сотрудника':'Заполнить ставку':names[k])+'</h2><button type="button" aria-label="Закрыть" data-close>✕</button></div><p class="muted">'+esc(x.v[meta[k][6]]||names[k])+' · Строка '+r+'</p>'+(CLIENT_ID&&person&&!changing?'<button type="button" class="outline" data-replace>Заменить сотрудника</button>':'')+(changing?'<div class="hint">Будет создан новый код сотрудника. '+(x.v[3]?'Из штатки будут убраны данные сотрудника «'+esc(x.v[3])+'», включая его контакты и отметки о доступах. ':'')+'Записи отпусков сохранятся отдельно. Проверьте их после замены.</div>':'')+(CLIENT_ID&&k==='leave'?'<div class="hint">Введите начало в формате ДД.ММ.2027 и число дней. Окончание рассчитает таблица. Неиспользуемые части оставьте пустыми.</div>':'')+'<div class="form">'+fields+'</div><div class="error" role="alert"></div><div class="actions"><a href="'+source(k,r)+'" rel="noopener noreferrer">Изменить в Google Таблицах ↗</a><button type="button" data-close>Закрыть</button>'+(CLIENT_ID&&c.length?'<button type="submit" class="primary">'+(live?'Проверить изменения':'Проверить пример')+'</button>':'')+'</div></form>';
if(!modal.open)modal.showModal();modal.scrollTop=0;$('#record').onsubmit=review}
function review(e){e.preventDefault();let k=page,x=selected,changes={};for(const input of modal.querySelectorAll('[data-field]')){let i=+input.dataset.field,v=input.value.trim();if((changing&&i===3)||v!==String(x.v[i]||'').trim())changes[i]=v}
if(!Object.keys(changes).length){$('.error').textContent='Вы пока ничего не изменили.';return}
if(changing&&!changes[3]){$('.error').textContent='Введите ФИО.';return}
let p={k,r:x.r,rev:x.rev,replace:changing,changes};let section=document.createElement('div');section.id='review';section.innerHTML='<h2>Проверка изменений</h2><p class="hint">'+esc(names[k])+' · Строка '+x.r+(changing?' · Прежние данные сотрудника будут очищены. Отпуска останутся без изменений.':'')+'</p>'+Object.entries(changes).map(([i,v])=>'<p style="overflow-wrap:anywhere;margin:12px 0"><b>'+esc(HEAD[k][i])+'</b><br>'+esc(x.v[i]||'Пусто')+' → '+esc(v||'Очистить')+'</p>').join('')+'<p class="error" role="alert"></p><div class="actions"><button id="backEdit">Назад</button><button class="primary" id="commit">'+(live?'Сохранить в Google Таблицах':'Применить в примере')+'</button></div>';$('#record').hidden=true;modal.append(section);modal.scrollTop=0;$('#backEdit').onclick=()=>{$('#record').hidden=false;section.remove()};$('#commit').onclick=async()=>{if(page!==p.k)return;$('#commit').disabled=true;$('#backEdit').disabled=true;try{data[k]=await api('saveRecord',p);modal.close();render();time();toast(live?'Сохранено в таблице':'Изменения применены только в примере')}catch(err){$('#review .error').textContent=err.message;$('#commit').disabled=false;$('#backEdit').disabled=false}}}
document.addEventListener('click',async e=>{let b=e.target.closest('button');if(!e.target.closest('.search'))$('#hits').hidden=true;if(!b)return;let a=b.dataset;if('step'in a){month=Math.min(11,Math.max(0,month+Number(a.step)));render();return}
if('chief'in a){const r=Number(a.chief);center=data.chief.find(x=>x.r===r)?.v[1]||'';go('chief');return}
if('layout'in a){overviewMode=!overviewMode;render();return}if('team'in a){const close=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!close));if(close)foldedTeams.add(a.team);else foldedTeams.delete(a.team);for(const row of Array.from(b.closest('tbody').rows).slice(1))row.hidden=close;return}
if('go' in a){if(a.clear)center='';go(a.go,a.filter||'',a.q||'')}
if('refresh'in a)load(true);if('menu'in a)$('aside').classList.toggle('open');if('month'in a){month=+a.month;go('leave')}
if('add'in a){let k=page;b.disabled=true;try{let z=await api('nextRecord',k);if(k!==page)return;data[k]=data[k].filter(x=>x.r!==z.r);data[k].push(z);edit(z.r);modal.addEventListener('close',()=>{data[k]=data[k].filter(x=>x.r!==z.r||x.v.some(Boolean))},{once:true})}catch(e){toast(e.message)}finally{b.disabled=false}}
if('row'in a)edit(+a.row);if('replace'in a)edit(selected.r,true);if('close'in a)modal.close();
if('star'in a){let f=new Set(favorites);if(f.has(a.star))f.delete(a.star);else f.add(a.star);try{favorites=await api('favorites',[...f]);render();toast(f.has(a.star)?'Добавлено в избранное':'Удалено из избранного')}catch(err){toast(err.message)}}});
document.addEventListener('change',e=>{let el=e.target;if(el.id==='center'){center=el.value;render()}if(el.id==='month'){month=months.indexOf(el.value);render()}if(el.id==='statusFilter'){filter=el.value;table()}});
document.addEventListener('input',e=>{if(e.target.id==='filter'){query=e.target.value;table()}if(e.target.id==='query'){let q=norm(e.target.value),out=[];$('#hits').hidden=!q;if(!q)return;for(let [k,n] of Object.entries(names))if(norm(n).includes(q))out.push(btn(k,icon(k)+esc(n),'data-clear="1"'));for(let x of [...(data.staff||[]),...(data.chief||[])])if(x.v[3]&&norm(x.v[3]+' '+x.v[1]).includes(q))out.push(btn(x.r<17?'chief':'staff',esc(x.v[3])+' <small>'+esc(x.v[1])+'</small>','data-clear="1" data-q="'+esc(x.v[3])+'"'));for(let n of centers())if(norm(n).includes(q))out.unshift(btn('centers',esc(n),'data-clear="1" data-q="'+esc(n)+'"'));$('#hits').innerHTML=out.slice(0,12).join('')||'<div class="empty">Совпадений нет</div>'}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#hits').hidden=true;$('aside').classList.remove('open')}});
$('#lens').innerHTML=icon('search');$('#demo').hidden=live;nav();queueMicrotask(startPortal);window.addEventListener('hashchange',()=>location.reload());
setInterval(()=>{if(!authorized()||loading||document.hidden||modal.open||document.activeElement?.matches('input,select,textarea')||$('#grid')?.scrollTop>0||$('#grid')?.scrollLeft>0)return;load()},60000);
function input_(k,c,x){
 if(typeof x!=='string'||x.length>3000||/^\s*=/.test(x))throw Error('Введите значение без формулы');
 x=x.trim();if(!x)return '';
 const numeric={leave:[36,39,42,45,48],plan:[2,3,5,6,7,8,9],road:[3,6,7],leaders:[4,5],water:[1,2,3],mentor:[3,4]};
 const dates={staff:[4,9],chief:[4,9],leave:[38,41,44,47],leaders:[6,10],visits:[2],mentor:[0],service:[5,6,11]};
 if((numeric[k]||[]).includes(c)){let n=Number(x.replace(',','.'));if(!Number.isFinite(n)||n<0||(k==='leave'&&(!Number.isInteger(n)||n>366||!n)))throw Error('Проверьте числовое значение');return n}
 if((dates[k]||[]).includes(c)){if(!/^\d{2}\.\d{2}\.\d{4}$/.test(x))throw Error('Нужна дата ДД.ММ.ГГГГ');let date=parseDay(x);if(!date||k==='leave'&&!x.endsWith('2027'))throw Error('Проверьте дату');return date}
 if((k==='staff'||k==='chief')&&[7,8].includes(c)&&(c===7||k==='chief')&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x))throw Error('Проверьте почту');
 return x
}

const bookParam=new URLSearchParams(location.hash.slice(1)).get('book')||''
const BOOK=/^[a-zA-Z0-9_-]{30,100}$/.test(bookParam)?bookParam:''
let access='',expires=0,profile=''
function authorized(){if(!CLIENT_ID)return !!BOOK;return Boolean(access&&Date.now()<expires)}
function landing(){
 view.innerHTML='<section class="box" style="max-width:620px;margin:6vh auto;padding:32px"><h1>Портал ЦАО</h1><p class="hint" id="intro"></p><div id="enter" style="display:flex;flex-wrap:wrap;gap:14px;align-items:center"></div></section>'
 const msg=$('#intro'),bar=$('#enter')
 if(!BOOK){
 msg.textContent='Откройте ссылку от руководителя или вставьте адрес рабочей таблицы округа.'
 bar.innerHTML='<input aria-label="Адрес таблицы" placeholder="https://docs.google.com/…" style="flex:1;padding:12px;border:1px solid #ccdada;border-radius:12px"><button class="primary">Открыть</button>'
 bar.querySelector('button').onclick=()=>{
 const id=bar.querySelector('input').value.trim().match(/^https:\/\/docs\.google\.com\/spreadsheets\/d\/([\w-]{30,100})(?:[/?#]|$)/)
 if(!id){msg.textContent='Проверьте ссылку на Google Таблицу.';return}
 location.hash='book='+id[1];location.reload()
 };return
 }
 msg.textContent=CLIENT_ID?'Войдите в Google для работы с данными округа.':'Для редактирования откройте рабочую таблицу. Вход через Google ещё не настроен.'
 bar.innerHTML='<button class="primary">Войти через Google</button><a rel="noopener noreferrer" href="https://docs.google.com/spreadsheets/d/'+BOOK+'/edit">Открыть таблицу</a>'
 const login=bar.querySelector('button')
 login.hidden=!CLIENT_ID
 login.onclick=()=>{
 if(!window.google?.accounts?.oauth2){msg.textContent='Сервис входа Google не загрузился. Обновите страницу или откройте таблицу.';return}
 google.accounts.oauth2.initTokenClient({client_id:CLIENT_ID,scope:'openid https://www.googleapis.com/auth/spreadsheets',callback:async r=>{
 if(!r.access_token){msg.textContent='Вход не выполнен.';return}
 access=r.access_token;expires=Date.now()+(Number(r.expires_in)-60)*1000
 try{
 const res=await fetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+access},signal:AbortSignal.timeout(15000)})
 const user=await res.json();if(!user.sub)throw Error()
 profile='fav:'+BOOK+':'+user.sub
 view.innerHTML='<div class="loading">Загружаем данные округа…</div>';load(true)
 }catch{access='';msg.textContent='Не удалось подтвердить аккаунт. Повторите вход.'}
 },error_callback:()=>{msg.textContent='Вход прерван. Разрешите браузеру открыть окно входа.'}}).requestAccessToken()
 }
}
function startPortal(){if(BOOK&&!CLIENT_ID)return openPublic();
 landing()
 if(BOOK&&CLIENT_ID){const sdk=document.createElement('script');sdk.src='https://accounts.google.com/gsi/client';document.head.append(sdk)}
 window.addEventListener('online',()=>{if(authorized()&&!loading&&!modal.open)load(true)})
}
async function sheets(method,body){
 if(!authorized())throw Error('Сеанс истёк. Войдите заново.')
 let res
 try{res=await fetch('https://sheets.googleapis.com/v4/spreadsheets/'+BOOK+':'+method,{method:'POST',headers:{Authorization:'Bearer '+access,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(35000)})}
 catch{throw Error(method==='batchUpdate'?'Проверьте результат в таблице до повторного сохранения.':'Нет ответа от Google. Проверьте соединение и повторите загрузку.')}
 if(res.status===401)access=''
 if(!res.ok)throw Error(({401:'Войдите в Google заново.',403:'Проверьте права на таблицу и диапазон.',404:'Таблица не найдена.',429:'Повторите через минуту.'})[res.status]||'Google не выполнил запрос. Проверьте данные.')
 return res.json()
}
function parseDay(v){
 const [d,m,y]=String(v).split('.').map(Number),dt=new Date(Date.UTC(y,m-1,d))
 return dt.getUTCFullYear()===y&&dt.getUTCMonth()===m-1&&dt.getUTCDate()===d?dt:null
}
function dayMonth(dt){return [dt.getUTCDate(),dt.getUTCMonth()+1].map(n=>String(n).padStart(2,'0')).join('.')}
async function readSections(keys,all=false,one=0){
 if(!CLIENT_ID)return Object.fromEntries(await Promise.all(keys.map(async k=>[k,await publicSection(k)])));const dataFilters=keys.map(k=>{const [,,sheetId,a,b,w]=meta[k];return {gridRange:{sheetId,startRowIndex:(one||a)-1,endRowIndex:one||b,startColumnIndex:0,endColumnIndex:w}}})
 const result=await sheets('getByDataFilter?fields=sheets(properties(sheetId),data(startRow,rowData(values(formattedValue,hyperlink,userEnteredValue))))',{dataFilters,includeGridData:true})
 const out={}
 for(const k of keys){
 const [,,id,a,b,w]=meta[k],sheet=result.sheets.find(s=>(s.properties.sheetId||0)===id)
 if(!sheet)throw Error('Не найден раздел «'+meta[k][1]+'». Проверьте рабочую книгу.')
 let group='';out[k]=[]
 for(let r=one||a;r<=(one||b);r++){
 const block=sheet.data?.find(x=>r-1>=(x.startRow||0)&&r-1<(x.startRow||0)+(x.rowData?.length||0))
 const cells=block?.rowData[r-1-(block.startRow||0)]?.values||[]
 const v=Array.from({length:w},(_,c)=>cells[c]?.formattedValue||'')
 const f=cells.map(z=>z.userEnteredValue?.formulaValue||'')
 if(!all&&(!v.some(x=>x.trim())||k==='leave'&&!v[1]||k==='schedule'&&!v[6]))continue
 if(k==='leave')v.fill('',4,36)
 const urls={}
 cells.forEach((z,i)=>{if(/^https?:\/\//i.test(z.hyperlink||''))urls[i]=z.hyperlink})
 const rev=JSON.stringify([v,f,urls])
 if(k==='rooms'||k==='info'){const c=k==='rooms'?1:0;group=v[c]||group;v[c]=group}
 out[k].push({r,v,urls,rev,f})
 }
 }
 return out
}
function cellValue(x){
 if(x==='')return {}
 if(x instanceof Date)return {userEnteredValue:{numberValue:+x/86400000+25569}}
 return {userEnteredValue:typeof x==='number'?{numberValue:x}:{stringValue:String(x)}}
}
async function saveRow(p){
 const {k,r}=p,d=meta[k]
 if(!d||!Number.isInteger(r)||r<d[3]||r>d[4])throw Error('Некорректная строка')
 const row=(await readSections([k],true,r))[k][0]
 if(!p.rev||row.rev!==p.rev)throw Error('Запись изменилась. Сначала обновите раздел.')
 const {v,f}=row,raw=v.slice()
 if(k==='leave')for(let c=38;c<=47;c+=3)if(v[c])raw[c]=parseDay(v[c])||v[c]
  const cols=Object.keys(p.changes).map(Number);
 if(!cols.length||cols.some(c=>!d[7].includes(c)||f[c]))throw Error('Поле защищено или содержит формулу');
 const person=['staff','chief'].includes(k),repl=person&&p.replace===true;
 if(person&&cols.includes(3)&&!repl&&v[3].trim())throw Error('Для смены ФИО выберите замену сотрудника');
 if(repl){
 if(!cols.includes(3)||!p.changes[3].trim()||p.changes[3].trim()===v[3].trim())throw Error('Введите новое ФИО');
 if(f.slice(3).some(Boolean))throw Error('В строке есть формулы. Нужна ручная проверка.');
 const email=v[8];raw.fill('',3);if(k==='chief')raw[8]=email;
 raw[17]='ЦАО-'+crypto.randomUUID().slice(0,12);
 }
 cols.forEach(c=>raw[c]=input_(k,c,p.changes[c]));
 if(person&&(!String(raw[3]).trim()||!v[3]&&!repl))throw Error('Для заполнения ставки выберите нового сотрудника');
 if(k==='leave'){
 const pairs=[];for(let i=38;i<=47;i+=3){if(!!raw[i]!==!!raw[i+1])throw Error('В каждой части нужны дата и дни');if(raw[i]){let end=new Date(raw[i]),left=Number(raw[i+1]);if(!(raw[i] instanceof Date)||!Number.isInteger(left)||left<1||left>366)throw Error('Проверьте начало и дни');
 while(left){if(!['01.01','02.01','03.01','04.01','05.01','06.01','07.01','08.01','23.02','08.03','01.05','09.05','12.06','04.11'].includes(dayMonth(end)))left--;if(left)end=new Date(+end+86400000)}
 if(pairs.some(pair=>pair[0]<=end&&pair[1]>=raw[i]))throw Error('Части отпуска пересекаются');pairs.push([raw[i],end])}}
 }

 const changed=repl?Array.from({length:15},(_,i)=>i+3).filter(c=>k!=='chief'||c!==8||cols.includes(8)):cols
 const requests=changed.map(c=>({updateCells:{start:{sheetId:d[2],rowIndex:r-1,columnIndex:c},rows:[{values:[cellValue(raw[c])]}],fields:'userEnteredValue'}}))
 await sheets('batchUpdate',{requests})
 try{return (await readSections([k]))[k]}catch{throw Error('Запись сохранена. Обновите раздел для просмотра.')}
}
async function api(method,k){
 if(method==='favorites'){localStorage.setItem(profile,JSON.stringify(k));return k}
 if(method==='overview')return {data:await readSections(['staff','chief','leave','leaders','plan','schedule']),fav:JSON.parse(localStorage.getItem(profile)||'[]'),user:'Мой профиль'}
 if(method==='getSection')return (await readSections([k]))[k]
 if(!CLIENT_ID)throw Error('Для изменений откройте строку в таблице.');if(method==='saveRecord')return saveRow(k)
 if(method==='nextRecord'&&['leaders','visits','mentor','vks'].includes(k)){
 const row=(await readSections([k],true))[k].find(x=>!x.v.some(Boolean)&&!x.f.some(Boolean))
 if(row)return row
 throw Error('Нет свободных строк.')
 }
 throw Error('Этот раздел доступен для просмотра.')
}

function csvRows(text){
 const result=[]
 let row=[],field='',quoted=false
 for(let i=0;i<text.length;i++){
  const c=text[i]
  if(c==='"'){
   if(quoted&&text[i+1]==='"'){field+='"';i++}else quoted=!quoted
  }else if(!quoted&&c===','){row.push(field);field=''}
  else if(!quoted&&(c==='\n'||c==='\r')){
   row.push(field);result.push(row);row=[];field=''
   if(c==='\r'&&text[i+1]==='\n')i++
  }else field+=c
 }
 if(quoted)throw Error('Неполный ответ Google')
 if(row.length||field){row.push(field);result.push(row)}
 return result
}
async function publicSection(k){
 const [,,gid,a,b,w]=meta[k]
 let col='',n=w
 while(n){n--;col=String.fromCharCode(65+n%26)+col;n=Math.floor(n/26)}
 const url='https://docs.google.com/spreadsheets/d/'+BOOK+'/export?format=csv&gid='+gid+'&range=A'+a+':'+col+b
 const res=await fetch(url,{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(30000)})
 if(!res.ok||!res.headers.get('content-type')?.includes('csv'))throw Error('Проверьте доступ к таблице по ссылке.')
 let group=''
 return csvRows((await res.text()).replace(/^\uFEFF/,'')).map((row,i)=>{
  const v=Array.from({length:w},(_,c)=>row[c]||'')
  if(!v.some(x=>x.trim())||k==='leave'&&!v[1]||k==='schedule'&&!v[6])return null
  if(k==='leave')v.fill('',4,36)
  if(k==='rooms'||k==='info'){const c=k==='rooms'?1:0;group=v[c]||group;v[c]=group}
  return {r:a+i,v,urls:{}}
 }).filter(Boolean)
}
function openPublic(){
 profile='cao-favorites:'+BOOK
 const directLink=document.createElement('a')
 directLink.href='https://docs.google.com/spreadsheets/d/'+BOOK+'/edit'
 directLink.rel='noopener noreferrer'
 directLink.textContent='Рабочая таблица ↗'
 directLink.style.cssText='font-size:14px;color:#8b2149;font-weight:600'
 const who=document.querySelector('.who')
 who.after(directLink);who.hidden=true;who.style.display='none'
 load(true)
 window.addEventListener('online',()=>{if(!loading&&!modal.open)load(true)})
 window.addEventListener('focus',()=>{if(!loading&&!modal.open&&!document.hidden)load(true)})
}

