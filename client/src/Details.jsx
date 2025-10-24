import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './Details.css';

function DetailsPage() {
    // Get the breedId from the URL
    const { breedId } = useParams();
    
    // State for the form fields
    const [healthStatus, setHealthStatus] = useState('');
    const [dietPlan, setDietPlan] = useState('');
    const [isSaved, setIsSaved] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, you would send this data to your backend API
        console.log({
            breedId,
            healthStatus,
            dietPlan,
        });
        setIsSaved(true);
        // Reset the saved message after a few seconds
        setTimeout(() => setIsSaved(false), 3000); 
    };

    return (
        <div className="details-wrap">
            <div className="details-card">
                <div className="details-header">
                    <h1>Cattle & Buffalo Health Tracker</h1>
                    <p>Manage health and diet plans by Breed ID.</p>
                </div>
                
                <form onSubmit={handleSubmit} className="details-form">
                    <div className="form-group">
                        <label htmlFor="breedId">Breed ID</label>
                        <input 
                            type="text" 
                            id="breedId" 
                            value={breedId} 
                            readOnly 
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="healthStatus">Health Status</label>
                        <textarea 
                            id="healthStatus"
                            placeholder="e.g., vaccination, symptoms"
                            value={healthStatus}
                            onChange={(e) => setHealthStatus(e.target.value)}
                            rows="4"
                            required
                        ></textarea>
                    </div>
                    <div className="form-group">
                        <label htmlFor="dietPlan">Diet Plan</label>
                         <textarea 
                            id="dietPlan"
                            placeholder="Enter diet plan details"
                            value={dietPlan}
                            onChange={(e) => setDietPlan(e.target.value)}
                            rows="4"
                            required
                        ></textarea>
                    </div>
                    
                    <div className="form-actions">
                         <Link to="/" className="btn btn-secondary">Back to Classifier</Link>
                         <button type="submit" className="btn">
                            {isSaved ? 'Record Saved!' : 'Add Record'}
                         </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default DetailsPage;