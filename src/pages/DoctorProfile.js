import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import doctors from '../data/doctors.json';
import './DoctorProfile.css';

function DoctorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctors.find((doc) => doc.id === id);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    datetime: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!doctor) return <p>Doctor not found.</p>;

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.datetime) newErrors.datetime = 'Date & Time is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Booking Submitted:', formData);
      const existing = JSON.parse(localStorage.getItem('appointments')) || [];
    const newAppointment = {
      ...formData,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialization: doctor.specialization,
    };
    const updated = [...existing, newAppointment];
    localStorage.setItem('appointments', JSON.stringify(updated));

      setSubmitted(true);
    }
  };

  const goBack = () => navigate('/');

  return (
    <div className="profile-container">
      <button onClick={goBack} className="back-button">← Back to Home</button>

      <img src={doctor.image} alt={doctor.name} className="profile-image" />
      <h2>{doctor.name}</h2>
      <p><strong>Specialization:</strong> {doctor.specialization}</p>
      <p className={doctor.availability ? 'available' : 'not-available'}>
        {doctor.availability ? 'Available' : 'Not Available'}
      </p>

      <h3 className="form-title">Book Appointment</h3>

      {!submitted ? (
        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className="error">{errors.name}</p>}

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <input
            type="datetime-local"
            name="datetime"
            value={formData.datetime}
            onChange={handleChange}
          />
          {errors.datetime && <p className="error">{errors.datetime}</p>}

          <button type="submit">Book Now</button>
        </form>
      ) : (
        <p className="success-msg">Appointment booked successfully!</p>
      )}
    </div>
  );
}

export default DoctorProfile;
