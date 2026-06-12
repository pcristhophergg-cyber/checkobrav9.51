const STORAGE_KEY='castellon227_v95_state';
const PARTIDAS_CONFIG={
  trazadoTabiques:{nombre:'Trazado de tabiques',calculo:'por_departamento'},
  tabiqueria:{nombre:'Tabiquería',calculo:'por_recinto',excluir:['Terraza']},
  shaft:{nombre:'Shaft',calculo:'por_departamento'},
  dinteles:{nombre:'Dinteles',calculo:'por_departamento'},
  rasgosVentana:{nombre:'Rasgos de ventana',calculo:'por_departamento'},
  pruebaPresion:{nombre:'Prueba de presión',calculo:'por_departamento'},
  terminacionGruesa:{nombre:'Terminación gruesa',calculo:'por_departamento'},
  ceramicoPiso:{nombre:'Cerámico piso',calculo:'por_recinto',incluir:'todos'},
  ceramicoMuro:{nombre:'Cerámico muro',calculo:'por_recinto',incluir:['Baño principal','Baño visita','Cocina']},
  marcosPuerta:{nombre:'Marcos de puerta',calculo:'por_departamento'},
  pintura:{nombre:'Pintura',calculo:'por_recinto',incluir:'todos'},
  puertas:{nombre:'Puertas',calculo:'por_recinto',excluir:['Terraza']},
  artefactos:{nombre:'Artefactos',calculo:'por_recinto',incluir:['Baño principal','Baño visita','Cocina']},
  aseoFino:{nombre:'Aseo fino',calculo:'por_recinto',incluir:'todos'}
};
const USERS=[
{id:'paul',nombre:'Paul',rol:'administrador'}, {id:'gonzalo',nombre:'Gonzalo',rol:'gonzalo'},
{id:'cristobal',nombre:'Cristóbal',rol:'calidad'}, {id:'vicente',nombre:'Vicente',rol:'calidad'},
{id:'jose',nombre:'José',rol:'supervisor'}, {id:'luis',nombre:'Luis',rol:'supervisor'}, {id:'marco',nombre:'Marco',rol:'supervisor'}
];
const RECINTOS=['Living','Cocina','Dormitorio 1','Dormitorio 2','Baño principal','Baño visita','Terraza'];
function seedDept(id,piso,supervisor,base){const estados={}; Object.keys(PARTIDAS_CONFIG).forEach((p,i)=>{if(PARTIDAS_CONFIG[p].calculo==='por_departamento'){estados[p]=(base+i*7)%100>62?'aprobado':(base+i*5)%100>35?'en_proceso':'pendiente'}else{estados[p]={}; RECINTOS.forEach((r,j)=>{estados[p][r]=(base+i*9+j*11)%100>70?'aprobado':(base+i*5+j*7)%100>42?'en_proceso':'pendiente'})}});return{id,piso,supervisor,recintos:RECINTOS,estados}}
const DEFAULT_STATE={
currentUser:'paul', semana:'Semana 24', diaControl:'Jueves',
departamentos:[seedDept('1201',12,'jose',74),seedDept('1202',12,'luis',58),seedDept('1203',12,'marco',40),seedDept('1204',12,'jose',35),seedDept('1301',13,'luis',81),seedDept('1302',13,'jose',45),seedDept('1303',13,'marco',64),seedDept('1304',13,'luis',52),seedDept('1401',14,'marco',28),seedDept('1402',14,'jose',66),seedDept('1403',14,'luis',73),seedDept('1404',14,'marco',49)],
programa:[
{id:1,depto:'1204',partida:'pintura',supervisor:'jose',programado:8,ejecutado:4,aceptado:true,dia:'Jueves'},
{id:2,depto:'1302',partida:'puertas',supervisor:'jose',programado:6,ejecutado:2,aceptado:false,dia:'Miércoles'},
{id:3,depto:'1402',partida:'ceramicoPiso',supervisor:'jose',programado:5,ejecutado:5,aceptado:true,dia:'Viernes'},
{id:4,depto:'1202',partida:'tabiqueria',supervisor:'luis',programado:7,ejecutado:5,aceptado:true,dia:'Jueves'},
{id:5,depto:'1301',partida:'pruebaPresion',supervisor:'luis',programado:3,ejecutado:3,aceptado:true,dia:'Martes'},
{id:6,depto:'1401',partida:'artefactos',supervisor:'marco',programado:9,ejecutado:2,aceptado:false,dia:'Miércoles'},
{id:7,depto:'1303',partida:'marcosPuerta',supervisor:'marco',programado:4,ejecutado:3,aceptado:true,dia:'Viernes'}],
observaciones:[
{id:1,depto:'1204',partida:'pintura',supervisor:'jose',criticidad:'caliente',estado:'abierta',texto:'Manos de pintura con diferencias de tono. Atender urgente.',atendida:false,origen:'Calidad'},
{id:2,depto:'1302',partida:'puertas',supervisor:'jose',criticidad:'tibia',estado:'abierta',texto:'Marcos pendientes de aplome antes de cerrar.',atendida:false,origen:'Gonzalo'},
{id:3,depto:'1401',partida:'artefactos',supervisor:'marco',criticidad:'caliente',estado:'abierta',texto:'Artefactos sanitarios no instalados según programa.',atendida:false,origen:'Paul'},
{id:4,depto:'1202',partida:'tabiqueria',supervisor:'luis',criticidad:'fria',estado:'abierta',texto:'Registrar respaldo fotográfico de avance.',atendida:true,origen:'Cristóbal'}],
comunicaciones:[
{id:1,de:'Paul',para:'jose',tipo:'caliente',mensaje:'Revisar observación de pintura depto 1204. Atender urgente.',leida:false},
{id:2,de:'Gonzalo',para:'marco',tipo:'caliente',mensaje:'Depto 1401 atrasado en artefactos según programa.',leida:false},
{id:3,de:'Cristóbal',para:'luis',tipo:'tibia',mensaje:'Subir evidencia de prueba de presión.',leida:false}]
};
function loadState(){const raw=localStorage.getItem(STORAGE_KEY); if(!raw){saveState(DEFAULT_STATE); return structuredClone(DEFAULT_STATE)} try{return JSON.parse(raw)}catch(e){return structuredClone(DEFAULT_STATE)}}
function saveState(s){localStorage.setItem(STORAGE_KEY,JSON.stringify(s))}
function resetState(){localStorage.removeItem(STORAGE_KEY); location.reload()}
