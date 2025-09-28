const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mock data setup
const MOCK_VIDEO_MAP = {
    'Cinematic Demo': { 
        id: 'mock-001',
        input: 'Theories.pdf', 
        title: 'The Grand Unifying Theory: A Cinematic Story', 
        thumbnail: 'https://images.pexels.com/photos/1366909/pexels-photo-1366909.jpeg?auto=compress&cs=tinysrgb&w=150&h=100&fit=crop',
        embedCode: '<iframe src="https://player.vimeo.com/video/1122487446?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" width="800" height="450" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" title="Eduwarder 80"></iframe>',
        voice: 'M',
        createdAt: new Date().toISOString()
    },
    'Space Exploration': {
        id: 'mock-002',
        input: 'space.pdf',
        title: 'The Wonders of Space: An Epic Journey',
        thumbnail: 'https://images.pexels.com/photos/816608/pexels-photo-816608.jpeg?auto=compress&cs=tinysrgb&w=150&h=100&fit=crop',
        embedCode: '<iframe src="https://player.vimeo.com/video/1122487446?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" width="800" height="450" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" title="Eduwarder 80"></iframe>',
        voice: 'F',
        createdAt: new Date(Date.now() - 86400000).toISOString()
    },
    'Default': {
        id: 'mock-003',
        input: 'Default.txt',
        title: 'Basic Concept Explained Visually',
        thumbnail: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=150&h=100&fit=crop',
        embedCode: '<iframe src="https://player.vimeo.com/video/1122487446?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" width="800" height="450" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" title="Eduwarder 80"></iframe>',
        voice: 'O',
        createdAt: new Date(Date.now() - 172800000).toISOString()
    },
};

// In-memory history storage
let historyData = [
    MOCK_VIDEO_MAP['Space Exploration'],
    MOCK_VIDEO_MAP['Default']
];

// Configure multer for file uploads
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB limit
    },
});

// API Endpoints

// Process document upload
app.post('/api/process-document', upload.single('document'), async (req, res) => {
    try {
        console.log('Processing document upload...');
        
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        let mockData;
        
        if (req.file) {
            const filename = req.file.originalname.toLowerCase();
            console.log('Uploaded file:', filename);
            
            // Determine which mock data to return based on filename
            if (filename.includes('theor') || filename.includes('unify') || filename.includes('grand')) {
                mockData = MOCK_VIDEO_MAP['Cinematic Demo'];
            } else if (filename.includes('space') || filename.includes('cosmos')) {
                mockData = MOCK_VIDEO_MAP['Space Exploration'];
            } else {
                mockData = MOCK_VIDEO_MAP['Default'];
            }
        } else {
            mockData = MOCK_VIDEO_MAP['Default'];
        }
        
        // Create new history entry
        const newHistoryItem = {
            ...mockData,
            id: `generated-${Date.now()}`,
            input: req.file ? req.file.originalname : 'Unknown file',
            createdAt: new Date().toISOString()
        };
        
        // Add to history (at the beginning)
        historyData.unshift(newHistoryItem);
        
        // Keep only last 20 items
        if (historyData.length > 20) {
            historyData = historyData.slice(0, 20);
        }
        
        res.json({
            success: true,
            data: newHistoryItem
        });
        
    } catch (error) {
        console.error('Error processing document:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to process document'
        });
    }
});

// Process link submission
app.post('/api/process-link', async (req, res) => {
    try {
        const { url } = req.body;
        console.log('Processing link:', url);
        
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        let mockData;
        
        // Determine mock data based on URL keywords
        const urlLower = url.toLowerCase();
        if (urlLower.includes('space') || urlLower.includes('cosmos') || urlLower.includes('astronomy')) {
            mockData = MOCK_VIDEO_MAP['Space Exploration'];
        } else if (urlLower.includes('theory') || urlLower.includes('physics') || urlLower.includes('science')) {
            mockData = MOCK_VIDEO_MAP['Cinematic Demo'];
        } else {
            mockData = MOCK_VIDEO_MAP['Default'];
        }
        
        // Create new history entry
        const newHistoryItem = {
            ...mockData,
            id: `link-generated-${Date.now()}`,
            input: url,
            title: `${mockData.title} (From Link)`,
            createdAt: new Date().toISOString()
        };
        
        // Add to history
        historyData.unshift(newHistoryItem);
        
        // Keep only last 20 items
        if (historyData.length > 20) {
            historyData = historyData.slice(0, 20);
        }
        
        res.json({
            success: true,
            data: newHistoryItem
        });
        
    } catch (error) {
        console.error('Error processing link:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to process link'
        });
    }
});

// Get all history
app.get('/api/history', (req, res) => {
    try {
        res.json({
            success: true,
            data: historyData
        });
    } catch (error) {
        console.error('Error fetching history:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch history'
        });
    }
});

// Load specific history item
app.get('/api/history/load/:id', (req, res) => {
    try {
        const { id } = req.params;
        const historyItem = historyData.find(item => item.id === id);
        
        if (!historyItem) {
            return res.status(404).json({
                success: false,
                error: 'History item not found'
            });
        }
        
        res.json({
            success: true,
            data: historyItem
        });
        
    } catch (error) {
        console.error('Error loading history item:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to load history item'
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`🚀 Eduwarder backend server running on port ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});