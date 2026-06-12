function renderLogin(){return `<div class="login"><div class="login-card card"><div class="logo">Castellón 227</div><p class="muted">V9.5 Obra navegable para uso en terreno. Selecciona perfil.</p><div class="roles">${USERS.map(u=>`<button class="role" onclick="login('${u.id}')"><b>${u.nombre}</b><span>${labelRol(u.rol)}</span></button>`).join('')}</div></div></div>`}
function labelRol(r){return {administrador:'Administrador',gonzalo:'Perfil Gonzalo',supervisor:'Supervisor',calidad:'Calidad'}[r]||r}
function login(id){state.currentUser=id; saveState(state); render()}
