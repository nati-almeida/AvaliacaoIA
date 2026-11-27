import { Sequelize } from 'sequelize'

class Database {
    constructor() {
        this.init()
    }
    
    
    init() {
        const databaseUrl = process.env.DATABASE_URL
        if (!databaseUrl) {
            throw new Error("DATABASE_URL nao configurada.")
        }

        this.db = new Sequelize(databaseUrl, {
            dialect: 'postgres',
            dialectOptions: {
                ssl: {
                    require: true,
                    rejectUnauthorized: false
                }
            }
        })
    }
}

export default new Database()
