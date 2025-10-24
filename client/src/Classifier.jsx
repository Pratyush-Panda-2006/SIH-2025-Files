import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './index.css';

const predictionDetails = {
    Cattle: { labelClass: 'label-cattle', tagClass: 'tag-cattle' },
    Buffalo: { labelClass: 'label-buffalo', tagClass: 'tag-buffalo' },
    Default: { labelClass: 'label-unknown', tagClass: '' },
};

// --- Helper function to generate a unique 7-character ID ---
const generateBreedId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 7; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};

function Classifier() {
    const [file, setFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [result, setResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [breedId, setBreedId] = useState(null); // State for the unique breed ID
    const navigate = useNavigate();

    useEffect(() => {
        if (!file) {
            setPreviewUrl(null);
            return;
        }
        const objectUrl = URL.createObjectURL(file);
        setPreviewUrl(objectUrl);
        return () => URL.revokeObjectURL(objectUrl);
    }, [file]);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setResult(null);
            setError('');
            setBreedId(null); // Reset ID on new file selection
        }
    };

    const handleClear = () => {
        setFile(null);
        setPreviewUrl(null);
        setResult(null);
        setError('');
        setBreedId(null); // Clear the breed ID
        document.getElementById('file').value = null;
    };

    const handleClassify = async () => {
        if (!file) return;

        setIsLoading(true);
        setResult(null);
        setError('');
        setBreedId(null); // Reset ID before classifying

        const formData = new FormData();
        formData.append('image', file);

        try {
            const response = await axios.post('http://localhost:3001/api/classify', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setResult(response.data);
            setBreedId(generateBreedId()); // Generate and set a new ID on successful classification
        } catch (err) {
            if (err.response && err.response.data && err.response.data.error) {
                setError(err.response.data.error);
            } else {
                setError('Classification failed. Is the server running?');
            }
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleViewDetails = () => {
        if (breedId) {
            navigate(`/details/${breedId}`);
        }
    };
    
    const details = predictionDetails[result?.prediction] || predictionDetails.Default;

    return (
        <div className="wrap">
            <div className="card" role="main">
                <div className="left">
                    <header>
                        <div>
                            <h1>Classifier — Cattle vs Buffalo</h1>
                            <p className="lead">SIH 2025 • Bhubaneswar • ITER • 2025</p>
                        </div>
                        <div className="meta">Thinkory</div>
                    </header>
                    <div className="dropzone" tabIndex="0">
                        <label className="btn" htmlFor="file">Choose photo</label>
                        <input id="file" type="file" accept="image/*" onChange={handleFileChange} />
                        <p className="muted">Supported: JPG, PNG.</p>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '14px', alignItems: 'center' }}>
                        <button onClick={handleClassify} className="btn" disabled={!file || isLoading}>
                            {isLoading ? 'Classifying...' : 'Classify'}
                        </button>
                        <button onClick={handleClear} className="btn" style={{ opacity: 0.85 }}>Clear</button>
                    </div>
                    {error && <p style={{ color: '#ff8a8a', marginTop: '10px', fontWeight: '600' }}>Error: {error}</p>}
                </div>

                <div className="preview-card">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ fontWeight: 700 }}>Preview</div>
                        <div className="meta">Secure • server-side</div>
                    </div>
                    <div className="img-wrap">
                        {previewUrl ? (
                            <img src={previewUrl} alt="Preview" />
                        ) : (
                            <div style={{ textAlign: 'center', color: 'var(--muted)' }}>No image selected</div>
                        )}
                    </div>
                    <div className="result">
                        <div id="resultLabel" className={`badge ${details.labelClass}`}>
                            {result?.prediction || 'No prediction'}
                        </div>
                        <div className="meta">
                            {result?.confidence ? `Confidence: ${(result.confidence * 100).toFixed(1)}%` : '—'}
                        </div>
                    </div>
                    
                    {breedId && (
                        <>
                            <div className="breed-id-container">
                                <strong>Breed ID:</strong>
                                <span className="breed-id">{breedId}</span>
                            </div>
                            
                            <button 
                                onClick={handleViewDetails} 
                                className="btn" 
                                style={{ width: '100%', marginTop: '10px' }}
                            >
                                Add Health / Diet Details
                            </button>
                        </>
                    )}

                    <div className="tags">
                        {result?.tags?.map((tag, index) => (
                            <span key={index} className={`tag ${details.tagClass}`}>{tag}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Classifier;