const db = require('../config/database');

class Stock {
    // Get all stocks
    static async getAll() {
        try {
            const [rows] = await db.query('SELECT * FROM stocks ORDER BY created_at DESC');
            return rows;
        } catch (error) {
            throw error;
        }
    }

    // Get stock by ID
    static async getById(id) {
        try {
            const [rows] = await db.query('SELECT * FROM stocks WHERE id = ?', [id]);
            return rows[0];
        } catch (error) {
            throw error;
        }
    }

    // Get stock by symbol
    static async getBySymbol(symbol) {
        try {
            const [rows] = await db.query('SELECT * FROM stocks WHERE symbol = ?', [symbol]);
            return rows[0];
        } catch (error) {
            throw error;
        }
    }

    // Create new stock
    static async create(stockData) {
        try {
            const {
                symbol,
                company_name,
                sector,
                current_price,
                market_cap,
                pe_ratio,
                dividend_yield,
                fifty_two_week_high,
                fifty_two_week_low,
                volume
            } = stockData;

            const [result] = await db.query(
                `INSERT INTO stocks 
        (symbol, company_name, sector, current_price, market_cap, pe_ratio, 
         dividend_yield, fifty_two_week_high, fifty_two_week_low, volume) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    symbol,
                    company_name,
                    sector,
                    current_price,
                    market_cap,
                    pe_ratio,
                    dividend_yield,
                    fifty_two_week_high,
                    fifty_two_week_low,
                    volume
                ]
            );

            return { id: result.insertId, ...stockData };
        } catch (error) {
            throw error;
        }
    }

    // Update stock
    static async update(id, stockData) {
        try {
            const {
                symbol,
                company_name,
                sector,
                current_price,
                market_cap,
                pe_ratio,
                dividend_yield,
                fifty_two_week_high,
                fifty_two_week_low,
                volume
            } = stockData;

            const [result] = await db.query(
                `UPDATE stocks 
        SET symbol = ?, company_name = ?, sector = ?, current_price = ?, 
            market_cap = ?, pe_ratio = ?, dividend_yield = ?, 
            fifty_two_week_high = ?, fifty_two_week_low = ?, volume = ?
        WHERE id = ?`,
                [
                    symbol,
                    company_name,
                    sector,
                    current_price,
                    market_cap,
                    pe_ratio,
                    dividend_yield,
                    fifty_two_week_high,
                    fifty_two_week_low,
                    volume,
                    id
                ]
            );

            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    }

    // Delete stock
    static async delete(id) {
        try {
            const [result] = await db.query('DELETE FROM stocks WHERE id = ?', [id]);
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    }

    // Search stocks by symbol or company name
    static async search(query) {
        try {
            const searchTerm = `%${query}%`;
            const [rows] = await db.query(
                'SELECT * FROM stocks WHERE symbol LIKE ? OR company_name LIKE ? ORDER BY symbol',
                [searchTerm, searchTerm]
            );
            return rows;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = Stock;
