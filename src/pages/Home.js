import { useState } from 'react';
import doctors from '../data/doctors.json';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-container">
      <h2 className="home-title">Available Doctors</h2>

      <input
        type="text"
        placeholder="Search by name or specialization"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <div className="doctor-grid">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
            <Link to={`/doctor/${doc.id}`} key={doc.id} className="doctor-link">
              <div className="doctor-card">
                <img src={doc.image} alt={doc.name} className="doctor-image" />
                <h3>{doc.name}</h3>
                <p>{doc.specialization}</p>
                <p className={doc.availability ? 'available' : 'not-available'}>
                  {doc.availability ? 'Available' : 'Not Available'}
                </p>
              </div>
            </Link>
          ))
        ) : (
          <p className="no-results">No doctors found.</p>
        )}
      </div>
    </div>
  );
}

export default Home;
