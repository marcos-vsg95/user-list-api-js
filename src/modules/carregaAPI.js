
export default async function carregaAPI() {
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if(!response.ok) throw new Error('Erro: ' + response.status);

        const dados = await response.json();
        
        return dados;

    }catch(erro){
        console.error(erro);
        throw erro;
    }
}
