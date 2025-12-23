const newman = require('newman');

// 1. Pega o nome da pasta que você digitou no terminal
// Ex: se rodar 'node runner.js Vehicles', a variável folderName será 'Vehicles'
const folderName = process.argv[2];

// Opções do Newman
const runOptions = {
    collection: require('./Inforlube 6 Testes.postman_collection.json'), // <--- ATENÇÃO: Coloque o nome exato do arquivo da sua collection exportada
    environment: require('./HML-Finders.postman_environment.json'), // <--- Seu environment
    reporters: ['htmlextra'],
    iterationCount: 1,
    reporter: {
        htmlextra: {
            // O nome do arquivo será dinâmico. Ex: "Relatorio_Vehicles.html"
            export: `./relatorios/Relatorio_${folderName ? folderName.replace(/\s/g, '') : 'COMPLETO'}.html`,
            title: `Relatório de Testes: ${folderName || 'Todos'}`,
            browserTitle: "Resultado QA",
            displayProgressBar: true
        }
    }
};

// 2. Se você digitou um nome de pasta, adicionamos essa configuração
if (folderName) {
    runOptions.folder = folderName;
    console.log(`📂 Configurando para rodar APENAS a pasta: "${folderName}"`);
} else {
    console.log(`📂 Nenhuma pasta especificada. Rodando a coleção INTEIRA.`);
}

// 3. Executa o Newman
newman.run(runOptions).on('start', function (err, args) {
    console.log('🚀 Iniciando execução...');
}).on('done', function (err, summary) {
    if (err || summary.error) {
        console.error('❌ Houve falhas na execução.');
    } else {
        console.log('✅ Execução finalizada com sucesso!');
    }
    console.log(`📄 Relatório gerado na pasta ./relatorios`);
});