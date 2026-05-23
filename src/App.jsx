import React, { useState } from 'react';
import DropZone from './components/DropZone';
import ImageCard from './components/ImageCard';
import { convertToWebP } from './utils/convert';

function App() {
    const [images, setImages] = useState([]);

    const handleDrop = async (acceptedFiles) => {
        const newImages = acceptedFiles.map(file => ({
            id: Math.random().toString(36).substr(2, 9),
            originalFile: file,
            previewUrl: URL.createObjectURL(file),
            status: 'converting',
            convertedBlob: null
        }));

        setImages(prev => [...newImages, ...prev]);

        // Process conversions
        for (const image of newImages) {
            try {
                const blob = await convertToWebP(image.originalFile);
                setImages(prev => prev.map(img => {
                    if (img.id === image.id) {
                        return { ...img, status: 'done', convertedBlob: blob };
                    }
                    return img;
                }));
            } catch (error) {
                console.error("Conversion failed", error);
                setImages(prev => prev.map(img => {
                    if (img.id === image.id) {
                        return { ...img, status: 'error' }; // Not fully handled in UI but good for state
                    }
                    return img;
                }));
            }
        }
    };

    return (
        <div className="App">
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '12px', background: 'linear-gradient(to right, #2563eb, #9333ea)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>
                    JPG to WebP Converter
                </h1>
                <p style={{ color: 'var(--text-secondary)' }}>
                    Convert your images locally with privacy and speed.
                </p>
            </div>

            <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '16px', boxShadow: 'var(--shadow-md)', border: '1px solid #f3f4f6' }}>
                <DropZone onDrop={handleDrop} />

                <div style={{ marginTop: '24px' }}>
                    {images.length > 0 && <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Converted Images</h3>}
                    {images.map(image => (
                        <ImageCard key={image.id} image={image} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default App;
