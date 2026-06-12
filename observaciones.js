function recintosValidos(depto,partida){const cfg=PARTIDAS_CONFIG[partida];let rs=[...depto.recintos]; if(cfg.incluir&&cfg.incluir!=='todos')rs=rs.filter(r=>cfg.incluir.includes(r)); if(cfg.excluir)rs=rs.filter(r=>!cfg.excluir.includes(r)); return rs}
function porcentajePartida(depto,partida){const cfg=PARTIDAS_CONFIG[partida]; const e=depto.estados[partida]; if(cfg.calculo==='por_departamento')return e==='aprobado'?100:e==='en_proceso'?50:e==='observado'?20:0; const rs=recintosValidos(depto,partida); if(!rs.length)return 0; const ok=rs.filter(r=>e[r]==='aprobado').length; const proc=rs.filter(r=>e[r]==='en_proceso').length; return Math.round(((ok+(proc*.5))/rs.length)*100)}
function avanceDepto(depto){const vals=Object.keys(PARTIDAS_CONFIG).map(p=>porcentajePartida(depto,p)); return Math.round(vals.reduce((a,b)=>a+b,0)/vals.length)}
function claseEstadoPct(p){return p>=75?'high':p>=45?'mid':'low'}
function nombrePartida(k){return PARTIDAS_CONFIG[k]?.nombre||k}
