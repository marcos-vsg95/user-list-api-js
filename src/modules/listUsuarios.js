import carregaAPI from  "./carregaAPI";
import simularDelay from "./simularDelay";
let usuarios = [];

const btnCarregar = document.querySelector('#btnCarregar');
const listaUsuarios = document.querySelector('#listaUsuarios');
const detalhes = document.querySelector('#detalhes');


export default () => {
    btnCarregar.addEventListener('click', async () =>{
        listaUsuarios.innerHTML = 'Carregando Usuários...';
        detalhes.innerHTML = 'Selecione um usuário para ver as informações.';

        await simularDelay(2000);

        if (usuarios.length === 0) {
            usuarios = await carregaAPI();
        }
        
        listaUsuarios.innerHTML = '';
        
        for(let pessoas of usuarios){
            const li = document.createElement('li');
            li.textContent = pessoas.name;
            li.dataset.id = pessoas.id;
            listaUsuarios.appendChild(li);
        }
    })
    
}

listaUsuarios.addEventListener('click', (event) => {
    const id = event.target.dataset.id;

    if (!id) return;

    detalhes.innerHTML = '';

    const usuario = usuarios.find(user => user.id == id);

    if (!usuario) return;

    detalhes.innerHTML = `
        <li>Nome: ${usuario.name}</li>
        <li>Email: ${usuario.email}</li>
        <li>Telefone: ${usuario.phone}</li>
        <li>Empresa: ${usuario.company.name}</li>
    `;
    
});