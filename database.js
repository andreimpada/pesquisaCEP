import knex from 'knex'

const db = knex({
    client: 'sqlite3',
    connection: { filename: './src/database/database.sqlite' },
    useNullAsDefault:true,
})

db.schema.hasTable('enderecos').then((exists) => {
  if (!exists) {
    return db.schema.createTable('enderecos', (table) => {
      table.string('cep').primary();
      table.string('logradouro');
      table.string('bairro');
      table.string('localidade');
      table.string('uf');
    });
  }
});



export default db