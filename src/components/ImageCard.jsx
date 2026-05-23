import React from 'react';

const ImageCard = ({ image }) => { // image: { id, originalFile, convertedBlob, status, previewUrl }
    const handleDownload = () => {
        if (!image.convertedBlob) return;
        const url = URL.createObjectURL(image.convertedBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = image.originalFile.name.replace(/\.[^/.]+$/, "") + ".webp";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const formatSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'var(--card-bg)',
            padding: '16px',
            borderRadius: 'var(--radius)',
            boxShadow: 'var(--shadow-sm)',
            marginBottom: '12px',
            border: '1px solid var(--border-color)'
        }}>
            <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '8px',
                backgroundImage: `url(${image.previewUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                marginRight: '16px',
                backgroundColor: '#f3f4f6'
            }}></div>

            <div style={{ flex: 1, overflow: 'hidden' }}>
                <h3 style={{
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    marginBottom: '4px'
                }}>
                    {image.originalFile.name}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <span>{formatSize(image.originalFile.size)}</span>
                    <span>→</span>
                    {image.status === 'done' ? (
                        <span style={{ color: '#059669', fontWeight: 500 }}>{formatSize(image.convertedBlob.size)} (WebP)</span>
                    ) : (
                        <span>Converting...</span>
                    )}
                </div>
            </div>

            <div>
                {image.status === 'done' ? (
                    <button
                        onClick={handleDownload}
                        style={{
                            padding: '8px 16px',
                            backgroundColor: 'var(--primary)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontWeight: 500,
                            fontSize: '0.9rem',
                            transition: 'background-color 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = 'var(--primary-hover)'}
                        onMouseOut={(e) => e.target.style.backgroundColor = 'var(--primary)'}
                    >
                        Download
                    </button>
                ) : (
                    <div style={{
                        width: '24px',
                        height: '24px',
                        border: '3px solid #E5E7EB',
                        borderTopColor: 'var(--primary)',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                    }}>
                        <style>{`
              @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            `}</style>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageCard;
