const express = require('express');
const router = express.Router();
const Stock = require('../models/Stock');

// GET all stocks
router.get('/', async (req, res) => {
    try {
        const stocks = await Stock.getAll();
        res.json({
            success: true,
            data: stocks
        });
    } catch (error) {
        console.error('Error fetching stocks:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching stocks',
            error: error.message
        });
    }
});

// GET stock by ID
router.get('/:id', async (req, res) => {
    try {
        const stock = await Stock.getById(req.params.id);

        if (!stock) {
            return res.status(404).json({
                success: false,
                message: 'Stock not found'
            });
        }

        res.json({
            success: true,
            data: stock
        });
    } catch (error) {
        console.error('Error fetching stock:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching stock',
            error: error.message
        });
    }
});

// POST create new stock
router.post('/', async (req, res) => {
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
        } = req.body;

        // Validation
        if (!symbol || !company_name || !current_price) {
            return res.status(400).json({
                success: false,
                message: 'Symbol, company name, and current price are required'
            });
        }

        // Check if symbol already exists
        const existingStock = await Stock.getBySymbol(symbol);
        if (existingStock) {
            return res.status(409).json({
                success: false,
                message: 'Stock with this symbol already exists'
            });
        }

        const newStock = await Stock.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Stock created successfully',
            data: newStock
        });
    } catch (error) {
        console.error('Error creating stock:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating stock',
            error: error.message
        });
    }
});

// PUT update stock
router.put('/:id', async (req, res) => {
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
        } = req.body;

        // Validation
        if (!symbol || !company_name || !current_price) {
            return res.status(400).json({
                success: false,
                message: 'Symbol, company name, and current price are required'
            });
        }

        // Check if stock exists
        const existingStock = await Stock.getById(req.params.id);
        if (!existingStock) {
            return res.status(404).json({
                success: false,
                message: 'Stock not found'
            });
        }

        // Check if symbol is being changed to an existing one
        if (symbol !== existingStock.symbol) {
            const symbolExists = await Stock.getBySymbol(symbol);
            if (symbolExists) {
                return res.status(409).json({
                    success: false,
                    message: 'Stock with this symbol already exists'
                });
            }
        }

        const updated = await Stock.update(req.params.id, req.body);

        if (updated) {
            res.json({
                success: true,
                message: 'Stock updated successfully'
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'Stock not found'
            });
        }
    } catch (error) {
        console.error('Error updating stock:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating stock',
            error: error.message
        });
    }
});

// DELETE stock
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Stock.delete(req.params.id);

        if (deleted) {
            res.json({
                success: true,
                message: 'Stock deleted successfully'
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'Stock not found'
            });
        }
    } catch (error) {
        console.error('Error deleting stock:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting stock',
            error: error.message
        });
    }
});

// GET search stocks
router.get('/search/:query', async (req, res) => {
    try {
        const stocks = await Stock.search(req.params.query);
        res.json({
            success: true,
            data: stocks
        });
    } catch (error) {
        console.error('Error searching stocks:', error);
        res.status(500).json({
            success: false,
            message: 'Error searching stocks',
            error: error.message
        });
    }
});

module.exports = router;
