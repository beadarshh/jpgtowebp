import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

const DropZone = ({ onDrop }) => {
    const handleDrop = useCallback((acceptedFiles) => {
        onDrop(acceptedFiles);
    }, [onDrop]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop: handleDrop,
        accept: {
            'image/jpeg': [],
            'image/png': [],
            'image/jpg': []
        }
    });

    return (
        <div
            {...getRootProps()}
            style={{
                border: '2px dashed var(--border-color)',
                borderRadius: 'var(--radius)',
                padding: '60px 40px',
                textAlign: 'center',
                cursor: 'pointer',
                backgroundColor: isDragActive ? '#F3F4F6' : 'var(--card-bg)',
                transition: 'all 0.2s ease',
                marginBottom: '32px',
                boxShadow: isDragActive ? 'none' : 'var(--shadow-sm)'
            }}
        >
            <input {...getInputProps()} />
            {isDragActive ? (
                <p style={{ color: 'var(--primary)', fontWeight: 500 }}>Drop the images here ...</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        backgroundColor: '#EFF6FF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--primary)'
                    }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
                    </div>
                    <p style={{ color: 'var(--text-main)', fontWeight: 500, fontSize: '1.1rem' }}>Click to upload or drag and drop</p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>SVG, PNG, JPG or GIF (max. 800x400px)</p>
                </div>
            )}
        </div>
    );
};

export default DropZone;
