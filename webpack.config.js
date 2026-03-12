const path = require('path'); // O módulo path é do Node.js. Ele ajuda a lidar com caminhos de arquivos.

module.exports = { // Está exportando um objeto de configuração que o Webpack vai ler.
  // development	código mais legível
	// production	código otimizado
  mode: 'production',
  
  // Webpack começa por index.js e procura todos os import
  entry: './src/main.js',
  
  // Define ao path onde o bundle será gerado
  output: {
    path: path.resolve(__dirname, 'public', 'assets', 'js'),
    filename: 'bundle.js' //Nome do arquivo final
  },
  
  // Você define regras de transformação de arquivos
  module: {
  
  //Lista de regras
    rules: [{
      exclude: /node_modules/, // Evita que Babel processe bibliotecas externas.
      test: /\.js$/, // aplicar essa regra para arquivos .js
      use: {
        loader: 'babel-loader', // Aqui o Webpack usa o Babel para transformar o código.
        options: {
	        // O preset env converte algumas funcionalidades para código compatível com navegadores antigos
          presets: ['@babel/preset-env'] 
        }
      }
    }]
  },
  devtool: 'source-map' // Serve para debug no navegador.
};
