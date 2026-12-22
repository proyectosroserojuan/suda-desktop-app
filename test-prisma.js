
require('dotenv').config();

const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL_PRISMA,
    ssl: {
        rejectUnauthorized: true
    },
    connectionTimeoutMillis: 15000,
    idleTimeoutMillis: 60000,
    max: 2
});

async function probarConexion() {
    try {
        const result = await pool.query(`
SELECT
    current_database() AS base_datos,
    current_schema() AS esquema,
    current_user AS usuario,
    current_setting('search_path') AS ruta_esquemas,
    pg_size_pretty(pg_database_size(current_database())) AS tamanio;
        `);

        console.log('CONEXIÓN EXITOSA');
        console.log(result.rows[0]);

    } catch (error) {
        console.error('ERROR DE CONEXIÓN:', error.message);

    } finally {
        await pool.end();
    }
}

probarConexion();
