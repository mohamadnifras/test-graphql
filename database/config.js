const dbConfig = {
    HOST: "localhost",
    USER: "postgres",
    PASSWORD: "nifras",
    DB: "mydb",
    dialect :"postgres",
    port:5432,
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle:10000
    },
};

module.exports = {dbConfig};