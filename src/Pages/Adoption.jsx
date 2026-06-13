import React, { useState } from 'react';
import { PETS } from '../data/pets';

export default function Adoption() {
  const [selectedType, setSelectedType] = useState('all');
  const [adoptionMessage, setAdoptionMessage] = useState('');

  const types = ['all', ...new Set(PETS.map(p => p.type))];
  const filteredPets = selectedType === 'all' 
    ? PETS 
    : PETS.filter(p => p.type === selectedType);

  const handleAdopt = (petName) => {
    setAdoptionMessage(`Thank you for considering ${petName}! We'll contact you soon. 🐾`);
    setTimeout(() => setAdoptionMessage(''), 3000);
  };

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Find Your New Best Friend</h1>
          <p>Every adoption saves a life and brings joy to your home</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="text-center mb-5">
            {types.map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`chip ${selectedType === type ? 'active' : ''}`}
                style={{ textTransform: 'capitalize' }}
              >
                {type === 'all' ? 'All Pets' : type}
              </button>
            ))}
          </div>

          <div className="row g-4">
            {filteredPets.map(pet => (
              <div className="col-lg-3 col-md-4 col-sm-6 reveal" key={pet.id}>
                <div className="pet-card">
                  <img 
                    src={pet.img} 
                    alt={pet.name} 
                    style={{ width: '100%', height: '250px', objectFit: 'cover' }} 
                  />
                  <div className="card-body-pad">
                    <h5 className="text-moss">{pet.name}</h5>
                    <div className="pet-meta">
                      <span className="pet-tag">{pet.type}</span>
                      <span className="pet-tag">{pet.breed}</span>
                      <span className="pet-tag">{pet.age}</span>
                    </div>
                    <p className="text-muted small mt-2">{pet.desc}</p>
                    <button className="btn btn-apricot btn-sm mt-3 w-100" onClick={() => handleAdopt(pet.name)}>
                      Adopt {pet.name} →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {adoptionMessage && (
        <div className="toast-stack">
          <div className="toast-pop">{adoptionMessage}</div>
        </div>
      )}
    </>
  );
}