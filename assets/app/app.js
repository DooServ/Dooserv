'use strict';
/* DooServ — gestão para prestador de serviço. Dados locais (localStorage). */
const LANGS = {
  'pt-BR': { label:'Português (BR)', currency:'BRL', dial:'55' },
  'en-US': { label:'English (US)', currency:'USD', dial:'1' },
  'es-ES': { label:'Español', currency:'EUR', dial:'34' },
  'fr-FR': { label:'Français', currency:'EUR', dial:'33' },
  'de-DE': { label:'Deutsch', currency:'EUR', dial:'49' }
};
const T = {
'pt-BR':{tagline:'Orça, agenda, recebe.',dashboard:'Painel',jobs:'Serviços',clients:'Clientes',billing:'Cobranças',settings:'Ajustes',today:'Serviços de hoje',receivable:'A receber',pendingQuotes:'Orçamentos aguardando',newJob:'+ Novo orçamento',newClient:'+ Novo cliente',search:'Buscar...',all:'Todos',quote:'Orçamento',scheduled:'Agendado',in_progress:'Em execução',done:'Concluído',cancelled:'Cancelado',client:'Cliente',title:'Serviço / título',date:'Data',time:'Hora',items:'Itens',itemDesc:'Descrição',qty:'Qtd',price:'Preço',addItem:'+ Adicionar item',labor:'Mão de obra',materials:'Materiais',discount:'Desconto',subtotal:'Subtotal',total:'Total',paid:'Já pago',balance:'Saldo',save:'Salvar',delete:'Excluir',back:'Voltar',name:'Nome',phone:'Telefone / WhatsApp',address:'Endereço',notes:'Observações',warrantyDays:'Garantia (dias)',warrantyUntil:'Garantia até',approve:'Aprovar e agendar',start:'Iniciar serviço',finish:'Concluir serviço',cancelJob:'Cancelar',reopen:'Reabrir',sendQuote:'Enviar orçamento no WhatsApp',sendConfirm:'Enviar confirmação',sendBilling:'Cobrar no WhatsApp',copy:'Copiar texto',copied:'Texto copiado!',saved:'Salvo!',deleted:'Excluído.',confirmDelete:'Excluir mesmo? Não dá para desfazer.',emptyJobs:'Nenhum serviço ainda. Crie o primeiro orçamento.',emptyClients:'Nenhum cliente ainda.',emptyBilling:'Nada a receber. Tudo em dia!',bizName:'Nome do negócio',city:'Cidade',pixKey:'Chave Pix',currency:'Moeda',dialCode:'Código do país (telefone)',language:'Idioma',loadDemo:'Carregar exemplo de teste',clearAll:'Apagar todos os dados',errDiscount:'O desconto não pode ser maior que o subtotal.',errPaid:'O valor pago não pode ser maior que o total.',errClient:'Escolha ou cadastre um cliente.',errTitle:'Dê um título ao serviço.',errName:'Informe o nome do cliente.',dueJobs:'Vencidos / a cobrar',upcoming:'Próximos serviços',registerPayment:'Registrar pagamento',payAmount:'Valor recebido',hello:'Olá',quoteMsg:'segue seu orçamento',confirmMsg:'seu serviço está agendado',billingMsg:'lembrete do saldo em aberto',pixMsg:'Chave Pix',thanks:'Obrigado pela confiança!',editClient:'Editar cliente',newJobTitle:'Novo orçamento',editJob:'Editar serviço',status:'Status',createdFor:'para'},
'en-US':{tagline:'Quote, schedule, get paid.',dashboard:'Dashboard',jobs:'Jobs',clients:'Clients',billing:'Billing',settings:'Settings',today:"Today's jobs",receivable:'Receivable',pendingQuotes:'Pending quotes',newJob:'+ New quote',newClient:'+ New client',search:'Search...',all:'All',quote:'Quote',scheduled:'Scheduled',in_progress:'In progress',done:'Completed',cancelled:'Cancelled',client:'Client',title:'Job / title',date:'Date',time:'Time',items:'Items',itemDesc:'Description',qty:'Qty',price:'Price',addItem:'+ Add item',labor:'Labor',materials:'Materials',discount:'Discount',subtotal:'Subtotal',total:'Total',paid:'Already paid',balance:'Balance',save:'Save',delete:'Delete',back:'Back',name:'Name',phone:'Phone / WhatsApp',address:'Address',notes:'Notes',warrantyDays:'Warranty (days)',warrantyUntil:'Warranty until',approve:'Approve & schedule',start:'Start job',finish:'Complete job',cancelJob:'Cancel',reopen:'Reopen',sendQuote:'Send quote on WhatsApp',sendConfirm:'Send confirmation',sendBilling:'Bill on WhatsApp',copy:'Copy text',copied:'Copied!',saved:'Saved!',deleted:'Deleted.',confirmDelete:'Delete for good?',emptyJobs:'No jobs yet. Create your first quote.',emptyClients:'No clients yet.',emptyBilling:'Nothing receivable. All settled!',bizName:'Business name',city:'City',pixKey:'Pix / payment key',currency:'Currency',dialCode:'Country dial code',language:'Language',loadDemo:'Load test example',clearAll:'Erase all data',errDiscount:'Discount cannot exceed subtotal.',errPaid:'Paid amount cannot exceed total.',errClient:'Pick or add a client.',errTitle:'Give the job a title.',errName:'Enter the client name.',dueJobs:'Overdue / to collect',upcoming:'Upcoming jobs',registerPayment:'Register payment',payAmount:'Amount received',hello:'Hi',quoteMsg:'here is your quote',confirmMsg:'your job is scheduled',billingMsg:'reminder of the open balance',pixMsg:'Payment key',thanks:'Thanks for your trust!',editClient:'Edit client',newJobTitle:'New quote',editJob:'Edit job',status:'Status',createdFor:'for'},
'es-ES':{tagline:'Presupuesta, agenda, cobra.',dashboard:'Panel',jobs:'Trabajos',clients:'Clientes',billing:'Cobros',settings:'Ajustes',today:'Trabajos de hoy',receivable:'Por cobrar',pendingQuotes:'Presupuestos en espera',newJob:'+ Nuevo presupuesto',newClient:'+ Nuevo cliente',search:'Buscar...',all:'Todos',quote:'Presupuesto',scheduled:'Agendado',in_progress:'En curso',done:'Terminado',cancelled:'Cancelado',client:'Cliente',title:'Trabajo / título',date:'Fecha',time:'Hora',items:'Ítems',itemDesc:'Descripción',qty:'Cant.',price:'Precio',addItem:'+ Añadir ítem',labor:'Mano de obra',materials:'Materiales',discount:'Descuento',subtotal:'Subtotal',total:'Total',paid:'Ya pagado',balance:'Saldo',save:'Guardar',delete:'Eliminar',back:'Volver',name:'Nombre',phone:'Teléfono / WhatsApp',address:'Dirección',notes:'Notas',warrantyDays:'Garantía (días)',warrantyUntil:'Garantía hasta',approve:'Aprobar y agendar',start:'Iniciar trabajo',finish:'Terminar trabajo',cancelJob:'Cancelar',reopen:'Reabrir',sendQuote:'Enviar presupuesto por WhatsApp',sendConfirm:'Enviar confirmación',sendBilling:'Cobrar por WhatsApp',copy:'Copiar texto',copied:'¡Copiado!',saved:'¡Guardado!',deleted:'Eliminado.',confirmDelete:'¿Eliminar de verdad?',emptyJobs:'Aún no hay trabajos. Crea tu primer presupuesto.',emptyClients:'Aún no hay clientes.',emptyBilling:'Nada por cobrar. ¡Todo al día!',bizName:'Nombre del negocio',city:'Ciudad',pixKey:'Clave de pago',currency:'Moneda',dialCode:'Código de país',language:'Idioma',loadDemo:'Cargar ejemplo de prueba',clearAll:'Borrar todos los datos',errDiscount:'El descuento no puede superar el subtotal.',errPaid:'Lo pagado no puede superar el total.',errClient:'Elige o añade un cliente.',errTitle:'Pon un título al trabajo.',errName:'Escribe el nombre del cliente.',dueJobs:'Vencidos / por cobrar',upcoming:'Próximos trabajos',registerPayment:'Registrar pago',payAmount:'Importe recibido',hello:'Hola',quoteMsg:'aquí está tu presupuesto',confirmMsg:'tu trabajo está agendado',billingMsg:'recordatorio del saldo pendiente',pixMsg:'Clave de pago',thanks:'¡Gracias por tu confianza!',editClient:'Editar cliente',newJobTitle:'Nuevo presupuesto',editJob:'Editar trabajo',status:'Estado',createdFor:'para'},
'fr-FR':{tagline:'Devis, planning, paiement.',dashboard:'Tableau',jobs:'Travaux',clients:'Clients',billing:'Facturation',settings:'Réglages',today:"Travaux du jour",receivable:'À recevoir',pendingQuotes:'Devis en attente',newJob:'+ Nouveau devis',newClient:'+ Nouveau client',search:'Rechercher...',all:'Tous',quote:'Devis',scheduled:'Planifié',in_progress:'En cours',done:'Terminé',cancelled:'Annulé',client:'Client',title:'Travail / titre',date:'Date',time:'Heure',items:'Lignes',itemDesc:'Description',qty:'Qté',price:'Prix',addItem:'+ Ajouter une ligne',labor:"Main-d'œuvre",materials:'Matériaux',discount:'Remise',subtotal:'Sous-total',total:'Total',paid:'Déjà payé',balance:'Solde',save:'Enregistrer',delete:'Supprimer',back:'Retour',name:'Nom',phone:'Téléphone / WhatsApp',address:'Adresse',notes:'Notes',warrantyDays:'Garantie (jours)',warrantyUntil:'Garantie jusqu’au',approve:'Approuver et planifier',start:'Commencer',finish:'Terminer',cancelJob:'Annuler',reopen:'Rouvrir',sendQuote:'Envoyer le devis sur WhatsApp',sendConfirm:'Envoyer la confirmation',sendBilling:'Relancer sur WhatsApp',copy:'Copier le texte',copied:'Copié !',saved:'Enregistré !',deleted:'Supprimé.',confirmDelete:'Supprimer définitivement ?',emptyJobs:'Aucun travail. Créez votre premier devis.',emptyClients:'Aucun client.',emptyBilling:'Rien à recevoir. Tout est réglé !',bizName:"Nom de l'entreprise",city:'Ville',pixKey:'Clé de paiement',currency:'Devise',dialCode:'Indicatif pays',language:'Langue',loadDemo:"Charger un exemple",clearAll:'Effacer toutes les données',errDiscount:'La remise ne peut pas dépasser le sous-total.',errPaid:'Le payé ne peut pas dépasser le total.',errClient:'Choisissez ou ajoutez un client.',errTitle:'Donnez un titre au travail.',errName:'Entrez le nom du client.',dueJobs:'En retard / à encaisser',upcoming:'Travaux à venir',registerPayment:'Enregistrer un paiement',payAmount:'Montant reçu',hello:'Bonjour',quoteMsg:'voici votre devis',confirmMsg:'votre travail est planifié',billingMsg:'rappel du solde ouvert',pixMsg:'Clé de paiement',thanks:'Merci de votre confiance !',editClient:'Modifier le client',newJobTitle:'Nouveau devis',editJob:'Modifier le travail',status:'Statut',createdFor:'pour'},
'de-DE':{tagline:'Angebot, Termin, Zahlung.',dashboard:'Übersicht',jobs:'Aufträge',clients:'Kunden',billing:'Abrechnung',settings:'Einstellungen',today:'Aufträge heute',receivable:'Offen',pendingQuotes:'Offene Angebote',newJob:'+ Neues Angebot',newClient:'+ Neuer Kunde',search:'Suchen...',all:'Alle',quote:'Angebot',scheduled:'Geplant',in_progress:'In Arbeit',done:'Fertig',cancelled:'Storniert',client:'Kunde',title:'Auftrag / Titel',date:'Datum',time:'Uhrzeit',items:'Positionen',itemDesc:'Beschreibung',qty:'Menge',price:'Preis',addItem:'+ Position hinzufügen',labor:'Arbeitslohn',materials:'Material',discount:'Rabatt',subtotal:'Zwischensumme',total:'Gesamt',paid:'Bereits bezahlt',balance:'Restbetrag',save:'Speichern',delete:'Löschen',back:'Zurück',name:'Name',phone:'Telefon / WhatsApp',address:'Adresse',notes:'Notizen',warrantyDays:'Garantie (Tage)',warrantyUntil:'Garantie bis',approve:'Annehmen & planen',start:'Auftrag starten',finish:'Auftrag abschließen',cancelJob:'Stornieren',reopen:'Erneut öffnen',sendQuote:'Angebot per WhatsApp senden',sendConfirm:'Bestätigung senden',sendBilling:'Per WhatsApp mahnen',copy:'Text kopieren',copied:'Kopiert!',saved:'Gespeichert!',deleted:'Gelöscht.',confirmDelete:'Wirklich löschen?',emptyJobs:'Noch keine Aufträge. Erstellen Sie Ihr erstes Angebot.',emptyClients:'Noch keine Kunden.',emptyBilling:'Nichts offen. Alles erledigt!',bizName:'Firmenname',city:'Stadt',pixKey:'Zahlungsschlüssel',currency:'Währung',dialCode:'Ländervorwahl',language:'Sprache',loadDemo:'Testbeispiel laden',clearAll:'Alle Daten löschen',errDiscount:'Rabatt darf die Zwischensumme nicht übersteigen.',errPaid:'Bezahlt darf den Gesamtbetrag nicht übersteigen.',errClient:'Kunde wählen oder anlegen.',errTitle:'Titel für den Auftrag eingeben.',errName:'Kundennamen eingeben.',dueJobs:'Überfällig / einzuziehen',upcoming:'Kommende Aufträge',registerPayment:'Zahlung erfassen',payAmount:'Erhaltener Betrag',hello:'Hallo',quoteMsg:'hier ist Ihr Angebot',confirmMsg:'Ihr Auftrag ist geplant',billingMsg:'Erinnerung an den offenen Betrag',pixMsg:'Zahlungsschlüssel',thanks:'Vielen Dank für Ihr Vertrauen!',editClient:'Kunde bearbeiten',newJobTitle:'Neues Angebot',editJob:'Auftrag bearbeiten',status:'Status',createdFor:'für'}
};
const KEY='dooserv-v1';
let S=load();
function load(){try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&r.settings)return r;}catch(e){}
 return {settings:{biz:'',city:'',pix:'',lang:'pt-BR',currency:'BRL',dial:'55'},clients:[],jobs:[]};}
function save(){localStorage.setItem(KEY,JSON.stringify(S));}
function t(k){return (T[S.settings.lang]||T['pt-BR'])[k]||k;}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function money(v){try{return new Intl.NumberFormat(S.settings.lang,{style:'currency',currency:S.settings.currency}).format(v||0);}catch(e){return (v||0).toFixed(2);}}
function fmtDate(d){if(!d)return '';const p=d.split('-');if(p.length!==3)return d;const dt=new Date(+p[0],+p[1]-1,+p[2]);return new Intl.DateTimeFormat(S.settings.lang).format(dt);}
function todayStr(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function jobTotals(j){const items=(j.items||[]).reduce((a,i)=>a+(+i.qty||0)*(+i.price||0),0);
 const sub=items+(+j.labor||0)+(+j.materials||0);const total=Math.max(0,sub-(+j.discount||0));
 return {items,sub,total,balance:Math.max(0,total-(+j.paid||0))};}
function clientName(id){const c=S.clients.find(c=>c.id===id);return c?c.name:'—';}
function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.hidden=false;clearTimeout(el._h);el._h=setTimeout(()=>el.hidden=true,2600);}

/* ---------- teste grátis de 14 dias + ativação mensal ---------- */
const LIC_WA='5547989232980'; // WhatsApp do Thiago para ativação
const LT={
'pt-BR':{licTrial:'Teste grátis: {d} dias restantes',licTrialOne:'Teste grátis: último dia!',licActiveUntil:'DooServ ativo até {date}',licTrialUntil:'Teste grátis até {date}',licRenew:'Seu DooServ vence em {d} dias. Renove para não parar.',licEndedTitle:'Seu teste grátis terminou',licEndedBody:'Você continua vendo seus clientes, serviços, garantias e cobranças. Para voltar a criar orçamentos e enviar pelo WhatsApp, ative o DooServ por R$ 19,90/mês.',licActivate:'Ativar o DooServ',licDevice:'Código do aparelho',licDeviceHint:'Envie este código no WhatsApp para receber seu código de ativação.',licCodePh:'Cole aqui o código de ativação',licActivateBtn:'Ativar',licTalk:'Falar no WhatsApp',licOk:'DooServ ativado até {date}. Obrigado!',licInvalid:'Código inválido. Confira se colou o código inteiro e tente de novo.',licWrongDevice:'Este código é de outro aparelho. Envie o código do seu aparelho para receber o código certo.',licExpiredCode:'Este código já venceu. Peça um novo no WhatsApp.',licAlready:'Você já está ativo até {date}.',licWaMsg:'Olá! Quero ativar o DooServ. Meu código do aparelho é {code}.',licClose:'Fechar',licPlan:'Plano e ativação'},
'en-US':{licTrial:'Free trial: {d} days left',licTrialOne:'Free trial: last day!',licActiveUntil:'DooServ active until {date}',licTrialUntil:'Free trial until {date}',licRenew:'Your DooServ expires in {d} days. Renew to keep going.',licEndedTitle:'Your free trial has ended',licEndedBody:'You can still see your clients, jobs, warranties and billing. To create quotes and send them on WhatsApp again, activate DooServ for R$ 19.90/month.',licActivate:'Activate DooServ',licDevice:'Device code',licDeviceHint:'Send this code on WhatsApp to receive your activation code.',licCodePh:'Paste your activation code here',licActivateBtn:'Activate',licTalk:'Chat on WhatsApp',licOk:'DooServ activated until {date}. Thank you!',licInvalid:'Invalid code. Check that you pasted the whole code and try again.',licWrongDevice:'This code belongs to another device. Send your device code to get the right code.',licExpiredCode:'This code has expired. Ask for a new one on WhatsApp.',licAlready:'You are already active until {date}.',licWaMsg:'Hi! I want to activate DooServ. My device code is {code}.',licClose:'Close',licPlan:'Plan & activation'},
'es-ES':{licTrial:'Prueba gratis: quedan {d} días',licTrialOne:'Prueba gratis: ¡último día!',licActiveUntil:'DooServ activo hasta el {date}',licTrialUntil:'Prueba gratis hasta el {date}',licRenew:'Tu DooServ vence en {d} días. Renueva para no parar.',licEndedTitle:'Tu prueba gratis terminó',licEndedBody:'Sigues viendo tus clientes, trabajos, garantías y cobros. Para volver a crear presupuestos y enviarlos por WhatsApp, activa DooServ por R$ 19,90/mes.',licActivate:'Activar DooServ',licDevice:'Código del dispositivo',licDeviceHint:'Envía este código por WhatsApp para recibir tu código de activación.',licCodePh:'Pega aquí tu código de activación',licActivateBtn:'Activar',licTalk:'Hablar por WhatsApp',licOk:'DooServ activado hasta el {date}. ¡Gracias!',licInvalid:'Código inválido. Revisa que hayas pegado el código completo e inténtalo de nuevo.',licWrongDevice:'Este código es de otro dispositivo. Envía el código de tu dispositivo para recibir el correcto.',licExpiredCode:'Este código ya venció. Pide uno nuevo por WhatsApp.',licAlready:'Ya estás activo hasta el {date}.',licWaMsg:'¡Hola! Quiero activar DooServ. Mi código de dispositivo es {code}.',licClose:'Cerrar',licPlan:'Plan y activación'},
'fr-FR':{licTrial:'Essai gratuit : {d} jours restants',licTrialOne:'Essai gratuit : dernier jour !',licActiveUntil:'DooServ actif jusqu’au {date}',licTrialUntil:'Essai gratuit jusqu’au {date}',licRenew:'Votre DooServ expire dans {d} jours. Renouvelez pour continuer.',licEndedTitle:'Votre essai gratuit est terminé',licEndedBody:'Vous pouvez toujours voir vos clients, travaux, garanties et facturation. Pour créer à nouveau des devis et les envoyer sur WhatsApp, activez DooServ pour 19,90 R$/mois.',licActivate:'Activer DooServ',licDevice:'Code de l’appareil',licDeviceHint:'Envoyez ce code sur WhatsApp pour recevoir votre code d’activation.',licCodePh:'Collez ici votre code d’activation',licActivateBtn:'Activer',licTalk:'Discuter sur WhatsApp',licOk:'DooServ activé jusqu’au {date}. Merci !',licInvalid:'Code invalide. Vérifiez que vous avez collé le code en entier et réessayez.',licWrongDevice:'Ce code appartient à un autre appareil. Envoyez le code de votre appareil pour recevoir le bon code.',licExpiredCode:'Ce code a expiré. Demandez-en un nouveau sur WhatsApp.',licAlready:'Vous êtes déjà actif jusqu’au {date}.',licWaMsg:'Bonjour ! Je veux activer DooServ. Mon code d’appareil est {code}.',licClose:'Fermer',licPlan:'Formule et activation'},
'de-DE':{licTrial:'Kostenloser Test: noch {d} Tage',licTrialOne:'Kostenloser Test: letzter Tag!',licActiveUntil:'DooServ aktiv bis {date}',licTrialUntil:'Kostenloser Test bis {date}',licRenew:'Ihr DooServ läuft in {d} Tagen ab. Verlängern Sie, um weiterzumachen.',licEndedTitle:'Ihr kostenloser Test ist beendet',licEndedBody:'Sie sehen weiterhin Ihre Kunden, Aufträge, Garantien und Abrechnungen. Um wieder Angebote zu erstellen und per WhatsApp zu senden, aktivieren Sie DooServ für 19,90 R$/Monat.',licActivate:'DooServ aktivieren',licDevice:'Gerätecode',licDeviceHint:'Senden Sie diesen Code per WhatsApp, um Ihren Aktivierungscode zu erhalten.',licCodePh:'Aktivierungscode hier einfügen',licActivateBtn:'Aktivieren',licTalk:'Per WhatsApp schreiben',licOk:'DooServ aktiviert bis {date}. Vielen Dank!',licInvalid:'Ungültiger Code. Prüfen Sie, ob der Code vollständig eingefügt wurde, und versuchen Sie es erneut.',licWrongDevice:'Dieser Code gehört zu einem anderen Gerät. Senden Sie Ihren Gerätecode, um den richtigen Code zu erhalten.',licExpiredCode:'Dieser Code ist abgelaufen. Fordern Sie per WhatsApp einen neuen an.',licAlready:'Sie sind bereits aktiv bis {date}.',licWaMsg:'Hallo! Ich möchte DooServ aktivieren. Mein Gerätecode ist {code}.',licClose:'Schließen',licPlan:'Plan & Aktivierung'}
};
function lt(k,vars){let s=(LT[S.settings.lang]||LT['pt-BR'])[k]||k;if(vars)for(const x in vars)s=s.split('{'+x+'}').join(vars[x]);return s;}
const LIC_KEY='dooserv-license-v1';
let LIC=loadLic();
function loadLic(){try{const r=JSON.parse(localStorage.getItem(LIC_KEY));if(r&&r.installId&&r.firstUse)return r;}catch(e){}
 const st=DSLicense.createState(todayStr());localStorage.setItem(LIC_KEY,JSON.stringify(st));return st;}
function saveLic(){localStorage.setItem(LIC_KEY,JSON.stringify(LIC));}
function licStatus(){const st=DSLicense.status(LIC,todayStr());saveLic();return st;}
function licGuard(){if(licStatus().mode!=='blocked')return true;openLicModal();return false;}
function licWaLink(){return 'https://wa.me/'+LIC_WA+'?text='+encodeURIComponent(lt('licWaMsg',{code:DSLicense.groupCode(LIC.installId)}));}
function licBanner(onlyBlocked){const st=licStatus();
 if(st.mode==='blocked')return '<div class="lic-banner blocked"><strong>🔒 '+esc(lt('licEndedTitle'))+'</strong><p>'+esc(lt('licEndedBody'))+'</p><div class="actions"><a class="btn" href="'+licWaLink()+'" target="_blank" rel="noopener">'+esc(lt('licTalk'))+'</a><button class="btn secondary" onclick="openLicModal()">'+esc(lt('licActivateBtn'))+'</button></div></div>';
 if(onlyBlocked)return '';
 if(st.mode==='trial')return '<div class="lic-banner">🎁 '+esc(st.daysLeft===1?lt('licTrialOne'):lt('licTrial',{d:st.daysLeft}))+' <button class="btn secondary small" onclick="openLicModal()">'+esc(lt('licActivate'))+'</button></div>';
 if(st.mode==='active'&&st.daysLeft<=7)return '<div class="lic-banner">⏳ '+esc(lt('licRenew',{d:st.daysLeft}))+' <button class="btn secondary small" onclick="openLicModal()">'+esc(lt('licActivate'))+'</button></div>';
 return '';}
function licSection(){const st=licStatus();
 const statusTxt=st.mode==='active'?lt('licActiveUntil',{date:fmtDate(st.activatedUntil)})
  :st.mode==='trial'?(st.daysLeft===1?lt('licTrialOne'):lt('licTrial',{d:st.daysLeft}))+' · '+lt('licTrialUntil',{date:fmtDate(st.trialUntil)})
  :lt('licEndedTitle');
 return '<h2>'+esc(lt('licPlan'))+'</h2><div class="card"><p style="margin:0 0 6px"><strong>'+esc(statusTxt)+'</strong></p>'
 +(st.mode==='blocked'?'<p class="muted">'+esc(lt('licEndedBody'))+'</p>':'')
 +'<label>'+esc(lt('licDevice'))+'</label><input readonly value="'+DSLicense.groupCode(LIC.installId)+'" onclick="this.select()">'
 +'<p class="muted">'+esc(lt('licDeviceHint'))+'</p>'
 +'<label>'+esc(lt('licActivate'))+'</label><textarea id="lic-code-input" placeholder="'+esc(lt('licCodePh'))+'" style="min-height:64px"></textarea>'
 +'<p class="muted" id="lic-msg"></p>'
 +'<div class="actions"><button class="btn" onclick="activateFrom(\'lic-code-input\',\'lic-msg\')">'+esc(lt('licActivateBtn'))+'</button>'
 +'<a class="btn secondary" href="'+licWaLink()+'" target="_blank" rel="noopener" style="text-decoration:none">'+esc(lt('licTalk'))+'</a></div></div>';}
function openLicModal(){closeLicModal();const st=licStatus();
 const d=document.createElement('div');d.id='lic-modal';d.className='lic-overlay';
 d.innerHTML='<div class="lic-modal"><h2 style="margin-top:0">'+(st.mode==='blocked'?'🔒 '+esc(lt('licEndedTitle')):esc(lt('licActivate')))+'</h2>'
 +(st.mode==='blocked'?'<p>'+esc(lt('licEndedBody'))+'</p>':'')
 +'<label>'+esc(lt('licDevice'))+'</label><input readonly value="'+DSLicense.groupCode(LIC.installId)+'" onclick="this.select()">'
 +'<p class="muted">'+esc(lt('licDeviceHint'))+'</p>'
 +'<label>'+esc(lt('licActivate'))+'</label><textarea id="lic-modal-input" placeholder="'+esc(lt('licCodePh'))+'" style="min-height:64px"></textarea>'
 +'<p class="muted" id="lic-modal-msg"></p>'
 +'<div class="actions"><a class="btn" href="'+licWaLink()+'" target="_blank" rel="noopener" style="text-decoration:none">'+esc(lt('licTalk'))+'</a>'
 +'<button class="btn secondary" onclick="activateFrom(\'lic-modal-input\',\'lic-modal-msg\')">'+esc(lt('licActivateBtn'))+'</button>'
 +'<button class="btn secondary" onclick="closeLicModal()">'+esc(lt('licClose'))+'</button></div></div>';
 d.addEventListener('click',function(e){if(e.target===d)closeLicModal();});
 document.body.appendChild(d);}
function closeLicModal(){const d=document.getElementById('lic-modal');if(d)d.remove();}
function activateFrom(inputId,msgId){const el=document.getElementById(inputId);const msg=document.getElementById(msgId);
 const r=DSLicense.applyCode(LIC,el?el.value:'',todayStr());saveLic();
 if(r.ok){closeLicModal();toast(lt('licOk',{date:fmtDate(r.expiry)}));render();return;}
 const txt=r.reason==='wrongDevice'?lt('licWrongDevice'):r.reason==='expiredCode'?lt('licExpiredCode')
  :r.reason==='already'?lt('licAlready',{date:fmtDate(r.expiry)}):lt('licInvalid');
 if(msg)msg.textContent=txt;else toast(txt);}

let view='dashboard', filterStatus='all', searchQ='', editingJob=null, editingClient=null;
const app=document.getElementById('app');
function badge(st){return '<span class="badge '+st+'">'+esc(t(st))+'</span>';}
function jobRow(j){const tt=jobTotals(j);
 return '<div class="row" onclick="openJob(\''+j.id+'\')"><div><h3>'+esc(j.title)+'</h3><div class="muted">'+esc(clientName(j.clientId))+(j.date?' · '+fmtDate(j.date)+(j.time?' '+esc(j.time):''):'')+'</div></div><div style="text-align:right">'+badge(j.status)+'<div style="font-weight:700;margin-top:5px">'+money(tt.total)+'</div>'+(tt.balance>0&&j.status!=='quote'?'<div class="muted">'+t('balance')+': '+money(tt.balance)+'</div>':'')+'</div></div>';}
function render(){
 document.getElementById('brand-sub').textContent=t('tagline');
 const tabs=[['dashboard','▦',t('dashboard')],['jobs','🧰',t('jobs')],['clients','👥',t('clients')],['billing','💰',t('billing')],['settings','⚙️',t('settings')]];
 document.getElementById('tabbar').innerHTML=tabs.map(x=>'<button class="'+(view===x[0]?'active':'')+'" onclick="go(\''+x[0]+'\')"><span class="ic">'+x[1]+'</span>'+esc(x[2])+'</button>').join('');
 if(view==='dashboard')vDashboard();else if(view==='jobs')vJobs();else if(view==='clients')vClients();
 else if(view==='billing')vBilling();else if(view==='settings')vSettings();
 else if(view==='jobEdit')vJobEdit();else if(view==='clientEdit')vClientEdit();
 window.scrollTo(0,0);
}
function go(v){view=v;render();}
function setLang(l){S.settings.lang=l;S.settings.currency=LANGS[l].currency;S.settings.dial=LANGS[l].dial;save();render();}
function vDashboard(){
 const today=todayStr();
 const todays=S.jobs.filter(j=>j.date===today&&j.status!=='cancelled');
 const recv=S.jobs.filter(j=>['scheduled','in_progress','done'].includes(j.status)).reduce((a,j)=>a+jobTotals(j).balance,0);
 const quotes=S.jobs.filter(j=>j.status==='quote');
 const upcoming=S.jobs.filter(j=>j.date>=today&&['scheduled','in_progress'].includes(j.status)).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,6);
 app.innerHTML=licBanner(false)+'<h1>'+esc(t('dashboard'))+'</h1><div class="cards">'
 +'<div class="card"><div class="num">'+todays.length+'</div><div class="lbl">'+esc(t('today'))+'</div></div>'
 +'<div class="card"><div class="num">'+money(recv)+'</div><div class="lbl">'+esc(t('receivable'))+'</div></div>'
 +'<div class="card"><div class="num">'+quotes.length+'</div><div class="lbl">'+esc(t('pendingQuotes'))+'</div></div></div>'
 +'<div class="actions"><button class="btn" onclick="newJob()">'+esc(t('newJob'))+'</button><button class="btn secondary" onclick="newClient()">'+esc(t('newClient'))+'</button></div>'
 +'<h2>'+esc(t('today'))+'</h2>'+(todays.length?'<div class="list">'+todays.map(jobRow).join('')+'</div>':'<div class="empty">'+esc(t('emptyJobs'))+'</div>')
 +'<h2>'+esc(t('upcoming'))+'</h2>'+(upcoming.length?'<div class="list">'+upcoming.map(jobRow).join('')+'</div>':'<div class="empty">—</div>');
}
function vJobs(){
 const sts=['all','quote','scheduled','in_progress','done','cancelled'];
 let list=S.jobs.slice().sort((a,b)=>((b.date||'')+(b.time||'')).localeCompare((a.date||'')+(a.time||'')));
 if(filterStatus!=='all')list=list.filter(j=>j.status===filterStatus);
 if(searchQ){const q=searchQ.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  list=list.filter(j=>(j.title+' '+clientName(j.clientId)).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q));}
 app.innerHTML=licBanner(true)+'<h1>'+esc(t('jobs'))+'</h1><input class="search" placeholder="'+esc(t('search'))+'" value="'+esc(searchQ)+'" oninput="searchQ=this.value;vJobsKeep()">'
 +'<div class="filters">'+sts.map(s=>'<button class="'+(filterStatus===s?'active':'')+'" onclick="filterStatus=\''+s+'\';render()">'+esc(s==='all'?t('all'):t(s))+'</button>').join('')+'</div>'
 +'<div class="actions"><button class="btn" onclick="newJob()">'+esc(t('newJob'))+'</button></div>'
 +(list.length?'<div class="list">'+list.map(jobRow).join('')+'</div>':'<div class="empty">'+esc(t('emptyJobs'))+'</div>');
}
function vJobsKeep(){const el=document.querySelector('.search');const pos=el.selectionStart;vJobs();const n=document.querySelector('.search');n.focus();n.setSelectionRange(pos,pos);}
function vClients(){
 app.innerHTML='<h1>'+esc(t('clients'))+'</h1><div class="actions"><button class="btn" onclick="newClient()">'+esc(t('newClient'))+'</button></div>'
 +(S.clients.length?'<div class="list">'+S.clients.map(c=>'<div class="row" onclick="openClient(\''+c.id+'\')"><div><h3>'+esc(c.name)+'</h3><div class="muted">'+esc(c.phone||'')+(c.address?' · '+esc(c.address):'')+'</div></div><div class="muted">'+S.jobs.filter(j=>j.clientId===c.id).length+' '+esc(t('jobs').toLowerCase())+'</div></div>').join('')+'</div>':'<div class="empty">'+esc(t('emptyClients'))+'</div>');
}
function vBilling(){
 const open=S.jobs.filter(j=>['scheduled','in_progress','done'].includes(j.status)&&jobTotals(j).balance>0)
  .sort((a,b)=>(a.date||'').localeCompare(b.date||''));
 const total=open.reduce((a,j)=>a+jobTotals(j).balance,0);
 app.innerHTML=licBanner(true)+'<h1>'+esc(t('billing'))+'</h1><div class="cards"><div class="card"><div class="num">'+money(total)+'</div><div class="lbl">'+esc(t('receivable'))+'</div></div></div><h2>'+esc(t('dueJobs'))+'</h2>'
 +(open.length?'<div class="list">'+open.map(jobRow).join('')+'</div>':'<div class="empty">'+esc(t('emptyBilling'))+'</div>');
}
function newJob(){if(!licGuard())return;editingJob={id:null,clientId:S.clients[0]?S.clients[0].id:'',title:'',date:todayStr(),time:'',status:'quote',items:[{desc:'',qty:1,price:0}],labor:0,materials:0,discount:0,paid:0,warrantyDays:90,notes:'',completedAt:''};view='jobEdit';render();}
function openJob(id){const j=S.jobs.find(x=>x.id===id);if(!j)return;editingJob=JSON.parse(JSON.stringify(j));view='jobEdit';render();}
function newClient(){editingClient={id:null,name:'',phone:'',address:'',notes:''};view='clientEdit';render();}
function openClient(id){const c=S.clients.find(x=>x.id===id);if(!c)return;editingClient=JSON.parse(JSON.stringify(c));view='clientEdit';render();}
function num(v){const n=parseFloat(String(v).replace(',','.'));return isNaN(n)?0:n;}
function readJobForm(){const j=editingJob;
 j.clientId=document.getElementById('f-client').value;
 j.title=document.getElementById('f-title').value.trim();
 j.date=document.getElementById('f-date').value;j.time=document.getElementById('f-time').value;
 j.labor=num(document.getElementById('f-labor').value);j.materials=num(document.getElementById('f-materials').value);
 j.discount=num(document.getElementById('f-discount').value);j.paid=num(document.getElementById('f-paid').value);
 j.warrantyDays=parseInt(document.getElementById('f-warranty').value)||0;
 j.notes=document.getElementById('f-notes').value;
 j.items=[...document.querySelectorAll('.item-row')].map(r=>({desc:r.querySelector('.i-desc').value,qty:num(r.querySelector('.i-qty').value)||1,price:num(r.querySelector('.i-price').value)}));
 return j;}
function refreshTotals(){const j=readJobForm();const tt=jobTotals(j);
 document.getElementById('totals').innerHTML=totalsHtml(tt);}
function totalsHtml(tt){return '<div class="line"><span>'+esc(t('items'))+'</span><span>'+money(tt.items)+'</span></div>'
 +'<div class="line"><span>'+esc(t('subtotal'))+'</span><span>'+money(tt.sub)+'</span></div>'
 +'<div class="line grand"><span>'+esc(t('total'))+'</span><span>'+money(tt.total)+'</span></div>'
 +'<div class="line"><span>'+esc(t('balance'))+'</span><span>'+money(tt.balance)+'</span></div>';}
function addItem(){readJobForm();editingJob.items.push({desc:'',qty:1,price:0});render();}
function delItem(i){readJobForm();editingJob.items.splice(i,1);if(!editingJob.items.length)editingJob.items.push({desc:'',qty:1,price:0});render();}
function validateJob(j){const tt=jobTotals(j);
 if(!j.clientId){toast(t('errClient'));return false;}
 if(!j.title){toast(t('errTitle'));return false;}
 if(j.discount>tt.sub){toast(t('errDiscount'));return false;}
 if(j.paid>tt.total){toast(t('errPaid'));return false;}
 return true;}
function persistJob(){const j=readJobForm();if(!validateJob(j))return null;
 if(!j.id){j.id=uid();S.jobs.push(j);}else{const i=S.jobs.findIndex(x=>x.id===j.id);if(i>=0)S.jobs[i]=j;else S.jobs.push(j);}
 editingJob=JSON.parse(JSON.stringify(j));save();return j;}
function saveJob(){if(persistJob()){toast(t('saved'));view='jobs';render();}}
function setStatus(st){if(st==='scheduled'&&!licGuard())return;const j=persistJob();if(!j)return;j.status=st;
 if(st==='done'&&!j.completedAt)j.completedAt=todayStr();
 if(st!=='done'&&st!=='cancelled')j.completedAt=j.completedAt||'';
 const i=S.jobs.findIndex(x=>x.id===j.id);S.jobs[i]=j;editingJob=JSON.parse(JSON.stringify(j));save();toast(t('saved'));render();}
function deleteJob(){if(!editingJob.id){view='jobs';render();return;}
 if(!confirm(t('confirmDelete')))return;
 S.jobs=S.jobs.filter(j=>j.id!==editingJob.id);save();toast(t('deleted'));view='jobs';render();}
function waLink(client,text){let ph=(client&&client.phone||'').replace(/\D/g,'');
 if(ph&&ph.length<=11)ph=S.settings.dial+ph;
 return 'https://wa.me/'+ph+'?text='+encodeURIComponent(text);}
function msgText(kind){const j=readJobForm();const tt=jobTotals(j);const c=S.clients.find(x=>x.id===j.clientId);
 const biz=S.settings.biz?('\n— '+S.settings.biz+(S.settings.city?' · '+S.settings.city:'')):'';
 let lines=[t('hello')+' '+(c?c.name.split(' ')[0]:'')+'!'];
 if(kind==='quote'){lines.push(t('quoteMsg')+': *'+j.title+'*');
  j.items.filter(i=>i.desc).forEach(i=>lines.push('• '+i.desc+' — '+i.qty+' × '+money(i.price)));
  if(j.labor)lines.push('• '+t('labor')+': '+money(j.labor));
  if(j.materials)lines.push('• '+t('materials')+': '+money(j.materials));
  if(j.discount)lines.push('• '+t('discount')+': −'+money(j.discount));
  lines.push('*'+t('total')+': '+money(tt.total)+'*');}
 else if(kind==='confirm'){lines.push(t('confirmMsg')+': *'+j.title+'*'+(j.date?' — '+fmtDate(j.date)+(j.time?' '+j.time:''):'')+'.');}
 else{lines.push(t('billingMsg')+' ('+j.title+'): *'+money(tt.balance)+'*');}
 if(S.settings.pix&&(kind!=='confirm'))lines.push(t('pixMsg')+': '+S.settings.pix);
 lines.push(t('thanks')+biz);
 return lines.join('\n');}
function sendMsg(kind){if((kind==='quote'||kind==='billing')&&!licGuard())return;const j=persistJob();if(!j)return;const c=S.clients.find(x=>x.id===j.clientId);
 window.open(waLink(c,msgText(kind)),'_blank');}
function copyMsg(kind){if((kind==='quote'||kind==='billing')&&!licGuard())return;const txt=msgText(kind);
 if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast(t('copied')));
 else toast(txt);}
function registerPayment(){const j=persistJob();if(!j)return;const tt=jobTotals(j);
 const v=prompt(t('payAmount')+' ('+t('balance')+': '+money(tt.balance)+')',tt.balance);
 if(v===null)return;const amt=num(v);
 if(amt<=0||amt>tt.balance){toast(t('errPaid'));return;}
 j.paid=(+j.paid||0)+amt;const i=S.jobs.findIndex(x=>x.id===j.id);S.jobs[i]=j;
 editingJob=JSON.parse(JSON.stringify(j));save();toast(t('saved'));render();}
function warrantyInfo(j){if(j.status!=='done'||!j.completedAt||!j.warrantyDays)return '';
 const p=j.completedAt.split('-');const d=new Date(+p[0],+p[1]-1,+p[2]+(+j.warrantyDays));
 return '<div class="muted" style="margin-top:8px">🛡️ '+esc(t('warrantyUntil'))+': '+new Intl.DateTimeFormat(S.settings.lang).format(d)+'</div>';}
function vJobEdit(){const j=editingJob;const tt=jobTotals(j);
 const statusBtns=[];
 if(j.status==='quote')statusBtns.push('<button class="btn" onclick="setStatus(\'scheduled\')">'+esc(t('approve'))+'</button>');
 if(j.status==='scheduled')statusBtns.push('<button class="btn" onclick="setStatus(\'in_progress\')">'+esc(t('start'))+'</button>');
 if(j.status==='in_progress')statusBtns.push('<button class="btn" onclick="setStatus(\'done\')">'+esc(t('finish'))+'</button>');
 if(j.status==='done'||j.status==='cancelled')statusBtns.push('<button class="btn secondary" onclick="setStatus(\'scheduled\')">'+esc(t('reopen'))+'</button>');
 if(j.status!=='cancelled'&&j.status!=='done')statusBtns.push('<button class="btn danger" onclick="setStatus(\'cancelled\')">'+esc(t('cancelJob'))+'</button>');
 app.innerHTML='<div class="actions"><button class="btn secondary small" onclick="go(\'jobs\')">← '+esc(t('back'))+'</button> '+badge(j.status)+'</div>'
 +'<h1>'+esc(j.id?t('editJob'):t('newJobTitle'))+'</h1>'
 +'<label>'+esc(t('client'))+'</label><select id="f-client" style="width:100%"><option value="">—</option>'
 +S.clients.map(c=>'<option value="'+c.id+'"'+(c.id===j.clientId?' selected':'')+'>'+esc(c.name)+'</option>').join('')+'</select>'
 +'<div class="actions"><button class="btn secondary small" onclick="newClient()">'+esc(t('newClient'))+'</button></div>'
 +'<label>'+esc(t('title'))+'</label><input id="f-title" value="'+esc(j.title)+'">'
 +'<div class="grid2"><div><label>'+esc(t('date'))+'</label><input id="f-date" type="date" value="'+esc(j.date||'')+'"></div>'
 +'<div><label>'+esc(t('time'))+'</label><input id="f-time" type="time" value="'+esc(j.time||'')+'"></div></div>'
 +'<h2>'+esc(t('items'))+'</h2>'
 +(j.items||[]).map((i,ix)=>'<div class="item-row"><input class="i-desc" placeholder="'+esc(t('itemDesc'))+'" value="'+esc(i.desc)+'" oninput="refreshTotals()"><input class="i-qty" type="number" step="any" min="0" value="'+i.qty+'" oninput="refreshTotals()"><input class="i-price" type="number" step="any" min="0" value="'+i.price+'" oninput="refreshTotals()"><button class="btn danger small" onclick="delItem('+ix+')">✕</button></div>').join('')
 +'<div class="actions"><button class="btn secondary small" onclick="addItem()">'+esc(t('addItem'))+'</button></div>'
 +'<div class="grid2"><div><label>'+esc(t('labor'))+'</label><input id="f-labor" type="number" step="any" min="0" value="'+j.labor+'" oninput="refreshTotals()"></div>'
 +'<div><label>'+esc(t('materials'))+'</label><input id="f-materials" type="number" step="any" min="0" value="'+j.materials+'" oninput="refreshTotals()"></div>'
 +'<div><label>'+esc(t('discount'))+'</label><input id="f-discount" type="number" step="any" min="0" value="'+j.discount+'" oninput="refreshTotals()"></div>'
 +'<div><label>'+esc(t('paid'))+'</label><input id="f-paid" type="number" step="any" min="0" value="'+j.paid+'" oninput="refreshTotals()"></div>'
 +'<div><label>'+esc(t('warrantyDays'))+'</label><input id="f-warranty" type="number" min="0" value="'+j.warrantyDays+'"></div></div>'
 +'<label>'+esc(t('notes'))+'</label><textarea id="f-notes">'+esc(j.notes||'')+'</textarea>'
 +'<div class="total-box" id="totals">'+totalsHtml(tt)+'</div>'+warrantyInfo(j)
 +'<div class="actions">'+statusBtns.join('')+'<button class="btn secondary" onclick="saveJob()">'+esc(t('save'))+'</button>'
 +(tt.balance>0&&j.status!=='quote'?'<button class="btn secondary" onclick="registerPayment()">'+esc(t('registerPayment'))+'</button>':'')
 +'<button class="btn danger" onclick="deleteJob()">'+esc(t('delete'))+'</button></div>'
 +'<h2>WhatsApp</h2><div class="actions">'
 +'<button class="btn secondary" onclick="sendMsg(\'quote\')">'+esc(t('sendQuote'))+'</button>'
 +'<button class="btn secondary" onclick="sendMsg(\'confirm\')">'+esc(t('sendConfirm'))+'</button>'
 +'<button class="btn secondary" onclick="sendMsg(\'billing\')">'+esc(t('sendBilling'))+'</button>'
 +'<button class="btn secondary" onclick="copyMsg(\'quote\')">'+esc(t('copy'))+'</button></div>';
}
function vClientEdit(){const c=editingClient;
 app.innerHTML='<div class="actions"><button class="btn secondary small" onclick="go(\'clients\')">← '+esc(t('back'))+'</button></div>'
 +'<h1>'+esc(c.id?t('editClient'):t('newClient'))+'</h1>'
 +'<label>'+esc(t('name'))+'</label><input id="c-name" value="'+esc(c.name)+'">'
 +'<label>'+esc(t('phone'))+'</label><input id="c-phone" type="tel" value="'+esc(c.phone||'')+'">'
 +'<label>'+esc(t('address'))+'</label><input id="c-address" value="'+esc(c.address||'')+'">'
 +'<label>'+esc(t('notes'))+'</label><textarea id="c-notes">'+esc(c.notes||'')+'</textarea>'
 +'<div class="actions"><button class="btn" onclick="saveClient()">'+esc(t('save'))+'</button>'
 +(c.id?'<button class="btn danger" onclick="deleteClient()">'+esc(t('delete'))+'</button>':'')+'</div>';}
function saveClient(){const c=editingClient;c.name=document.getElementById('c-name').value.trim();
 if(!c.name){toast(t('errName'));return;}
 c.phone=document.getElementById('c-phone').value.trim();c.address=document.getElementById('c-address').value.trim();
 c.notes=document.getElementById('c-notes').value;
 if(!c.id){c.id=uid();S.clients.push(c);}else{const i=S.clients.findIndex(x=>x.id===c.id);S.clients[i]=c;}
 save();toast(t('saved'));
 if(editingJob&&!editingJob.clientId){editingJob.clientId=c.id;view='jobEdit';}else view='clients';
 render();}
function deleteClient(){if(!confirm(t('confirmDelete')))return;
 S.clients=S.clients.filter(c=>c.id!==editingClient.id);save();toast(t('deleted'));view='clients';render();}
function vSettings(){const s=S.settings;
 app.innerHTML='<h1>'+esc(t('settings'))+'</h1>'
 +'<label>'+esc(t('bizName'))+'</label><input id="s-biz" value="'+esc(s.biz)+'">'
 +'<label>'+esc(t('city'))+'</label><input id="s-city" value="'+esc(s.city)+'">'
 +'<label>'+esc(t('pixKey'))+'</label><input id="s-pix" value="'+esc(s.pix)+'">'
 +'<div class="grid2"><div><label>'+esc(t('language'))+'</label><select id="s-lang" style="width:100%">'
 +Object.keys(LANGS).map(l=>'<option value="'+l+'"'+(l===s.lang?' selected':'')+'>'+LANGS[l].label+'</option>').join('')+'</select></div>'
 +'<div><label>'+esc(t('currency'))+'</label><input id="s-cur" value="'+esc(s.currency)+'"></div>'
 +'<div><label>'+esc(t('dialCode'))+'</label><input id="s-dial" value="'+esc(s.dial)+'"></div></div>'
 +'<div class="actions"><button class="btn" onclick="saveSettings()">'+esc(t('save'))+'</button>'
 +'<button class="btn secondary" onclick="loadDemo()">'+esc(t('loadDemo'))+'</button>'
 +'<button class="btn danger" onclick="clearAll()">'+esc(t('clearAll'))+'</button></div>'
 +licSection()+'<p class="muted">DooServ 1.1 · '+esc(t('tagline'))+'</p>';}
function saveSettings(){const s=S.settings;s.biz=document.getElementById('s-biz').value.trim();
 s.city=document.getElementById('s-city').value.trim();s.pix=document.getElementById('s-pix').value.trim();
 const lang=document.getElementById('s-lang').value;
 let cur=document.getElementById('s-cur').value.trim().toUpperCase();
 let dial=document.getElementById('s-dial').value.replace(/\D/g,'');
 if(lang!==s.lang){ // ao trocar o idioma, moeda/código acompanham se estavam no padrão anterior
   if(!cur||cur===LANGS[s.lang].currency)cur=LANGS[lang].currency;
   if(!dial||dial===LANGS[s.lang].dial)dial=LANGS[lang].dial;
   s.lang=lang;}
 s.currency=cur||LANGS[lang].currency;
 s.dial=dial||LANGS[lang].dial;
 save();toast(t('saved'));render();}
function loadDemo(){if(!licGuard())return;const c={id:uid(),name:'Cliente Teste',phone:'47999999999',address:'Centro',notes:''};
 S.clients.push(c);
 S.jobs.push({id:uid(),clientId:c.id,title:'Instalação de suporte de TV',date:todayStr(),time:'09:00',status:'scheduled',
  items:[{desc:'Suporte articulado',qty:1,price:120}],labor:150,materials:20,discount:10,paid:100,warrantyDays:90,notes:'',completedAt:''});
 save();toast(t('saved'));view='dashboard';render();}
function clearAll(){if(!confirm(t('confirmDelete')))return;
 const lang=S.settings.lang;S={settings:{biz:'',city:'',pix:'',lang:lang,currency:LANGS[lang].currency,dial:LANGS[lang].dial},clients:[],jobs:[]};
 save();toast(t('deleted'));view='dashboard';render();}
render();
