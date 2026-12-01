import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { donorService } from '../../services/donorService';
import { useAuth } from '../../context/AuthContext';
import { 
  BLOOD_GROUPS, 
  INDIAN_STATES, 
  getCitiesByState, 
  getVillagesByState, 
  getVillageCoordinates 
} from '../../utils/constants';
import DisclaimerAlert from '../../components/common/DisclaimerAlert';
import LiveDonorMap from '../../components/maps/LiveDonorMap';
import { SkeletonDonorCard } from '../../components/common/LoadingSkeleton';
import TiltCard from '../../components/3d/TiltCard';
import { 
  BsSearch, 
  BsDropletFill, 
  BsGeoAltFill, 
  BsCheckCircleFill, 
  BsLockFill, 
  BsTelephoneFill, 
  BsArrowCounterclockwise, 
  BsSendFill,
  BsMapFill,
  BsGridFill,
  BsLayoutSplit,
  BsBroadcast,
  BsHouseDoorFill,
  BsBuildingsFill
} from 'react-icons/bs';

const RADIUS_OPTIONS = [5, 10, 25, 50, 100];

const FindDonors = ({ defaultView = 'SPLIT' }) => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);

  // View Mode: 'SPLIT' | 'MAP' | 'GRID'
  const [viewMode, setViewMode] = useState(searchParams.get('view') || defaultView);

  // Filter States - Supports Switching between City and Village Search
  const initialBg = searchParams.get('bloodGroup') || '';
  const initialCity = searchParams.get('city') || '';
  const initialVillage = searchParams.get('village') || '';
  const initialState = searchParams.get('state') || '';
  const initialMode = initialVillage ? 'VILLAGE' : 'CITY';

  const [bloodGroup, setBloodGroup] = useState(initialBg);
  const [selectedState, setSelectedState] = useState(initialState);
  const [locationMode, setLocationMode] = useState(initialMode); // 'CITY' | 'VILLAGE'
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedVillage, setSelectedVillage] = useState(initialVillage);
  const [availabilityOnly, setAvailabilityOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [searchRadiusKm, setSearchRadiusKm] = useState(25);

  // User GPS for Map centering and distance calculation
  const [userLocation, setUserLocation] = useState(null);
  const [locatingUser, setLocatingUser] = useState(false);
  const [gpsError, setGpsError] = useState('');

  // Selected Donor Panel / Modal State
  const [selectedDonorDetail, setSelectedDonorDetail] = useState(null);
  const [contactDonorTarget, setContactDonorTarget] = useState(null);
  const [contactForm, setContactForm] = useState({
    patientName: '',
    hospitalName: '',
    contactPhone: user?.phone || '',
    urgency: 'HIGH',
    message: ''
  });
  const [contactSending, setContactSending] = useState(false);
  const [contactSuccess, setContactSuccess] = useState('');
  const [contactError, setContactError] = useState('');

  // Dynamic Cities & Villages for selected state
  const availableCities = selectedState ? getCitiesByState(selectedState) : [];
  const availableVillages = selectedState ? getVillagesByState(selectedState) : [];

  const handleSelectVillage = (villageName) => {
    setSelectedVillage(villageName);
    if (villageName) {
      const coords = getVillageCoordinates(villageName);
      if (coords) {
        setUserLocation(coords);
      }
    }
  };

  const handleSwitchLocationMode = (mode) => {
    setLocationMode(mode);
    if (mode === 'CITY') {
      setSelectedVillage('');
    } else {
      setSelectedCity('');
    }
  };

  const fetchDonors = async () => {
    setLoading(true);
    try {
      const params = {};
      if (bloodGroup) params.bloodGroup = bloodGroup;
      if (selectedState) params.state = selectedState;
      if (locationMode === 'CITY' && selectedCity) {
        params.city = selectedCity;
      }
      if (locationMode === 'VILLAGE' && selectedVillage) {
        params.village = selectedVillage;
      }
      if (availabilityOnly) params.availability = 'true';
      if (searchTerm) params.search = searchTerm;

      const res = await donorService.getDonors(params);
      if (res && res.data) {
        setDonors(res.data);
      }
    } catch (err) {
      console.error('Failed to load donors:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, [bloodGroup, selectedState, selectedCity, selectedVillage, locationMode, availabilityOnly]);

  const handleLocateMe = () => {
    setGpsError('');
    if (!navigator?.geolocation) {
      setGpsError('Browser Geolocation is not supported in this browser.');
      return;
    }
    setLocatingUser(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6))
        });
        setLocatingUser(false);
      },
      (err) => {
        setLocatingUser(false);
        setGpsError(err.message || 'Unable to access your browser location.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchDonors();
  };

  const handleResetFilters = () => {
    setBloodGroup('');
    setSelectedState('');
    setLocationMode('CITY');
    setSelectedCity('');
    setSelectedVillage('');
    setAvailabilityOnly(false);
    setSearchTerm('');
    setSearchRadiusKm(25);
    setLoading(true);
    donorService.getDonors({}).then((res) => {
      if (res && res.data) setDonors(res.data);
    }).catch((err) => {
      console.error('Failed to load donors:', err);
    }).finally(() => {
      setLoading(false);
    });
  };

  const openContactModal = (donor) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/find-donors' }, notice: 'Please sign in to contact donors.' } });
      return;
    }
    setContactDonorTarget(donor);
    setContactForm({
      patientName: '',
      hospitalName: '',
      contactPhone: user?.phone || '',
      urgency: 'HIGH',
      message: `Emergency request for ${donor.bloodGroup} blood at nearby hospital.`
    });
    setContactSuccess('');
    setContactError('');
  };

  const handleSendContact = async (e) => {
    e.preventDefault();
    if (!contactDonorTarget) return;

    setContactSending(true);
    setContactSuccess('');
    setContactError('');

    try {
      const res = await donorService.contactDonor(contactDonorTarget.id || contactDonorTarget._id, {
        patientName: contactForm.patientName,
        hospitalName: contactForm.hospitalName,
        bloodGroup: contactDonorTarget.bloodGroup,
        city: contactDonorTarget.city,
        urgency: contactForm.urgency,
        contactPhone: contactForm.contactPhone,
        message: contactForm.message
      });
      setContactSuccess(res.message || 'Notification sent to donor successfully!');
      setTimeout(() => {
        setContactDonorTarget(null);
        setContactSuccess('');
      }, 2000);
    } catch (err) {
      setContactError(err.response?.data?.message || 'Failed to send contact notification.');
    } finally {
      setContactSending(false);
    }
  };

  return (
    <div className="py-4 py-lg-5 bg-light min-vh-100">
      <div className="container-fluid px-3 px-lg-5" style={{ maxWidth: '1440px' }}>
        
        {/* Header with Title and Mode Switcher */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4 pb-2 border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <span className="badge badge-warm-crimson px-2.5 py-1 text-uppercase small" style={{ fontSize: '11px', letterSpacing: '0.04em' }}>
                Emergency Directory
              </span>
              <span className="badge badge-warm-sage px-2.5 py-1 small d-inline-flex align-items-center gap-1" style={{ fontSize: '11px' }}>
                <span className="rounded-circle bg-success d-inline-block" style={{ width: 6, height: 6 }} /> Live Radar
              </span>
            </div>
            <h1 className="fw-bold text-warm-dark mb-1 d-flex align-items-center gap-2" style={{ letterSpacing: '-0.02em', fontSize: '2rem' }}>
              <span>Find Blood <span style={{ color: 'var(--warm-crimson)' }}>Donors</span></span>
            </h1>
            <p className="text-warm-muted small mb-0">
              Verified community network connecting voluntary blood donors and hospitals across India in real-time.
            </p>
          </div>

          {/* View Mode Controls & Locate Me */}
          <div className="d-flex flex-wrap align-items-center gap-2">
            <button
              type="button"
              className="btn btn-warm-outline btn-sm px-3.5 py-1.5 d-flex align-items-center gap-1.5"
              onClick={handleLocateMe}
              disabled={locatingUser}
            >
              <BsGeoAltFill className={locatingUser ? 'spinner-grow spinner-grow-sm text-danger' : 'text-danger'} />
              <span>{locatingUser ? 'Acquiring GPS...' : 'Locate Me (GPS)'}</span>
            </button>

            <div className="d-flex align-items-center p-1 bg-white border rounded-pill shadow-xs" style={{ borderColor: 'var(--warm-border)' }} role="group">
              <button
                type="button"
                className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold transition-all ${viewMode === 'SPLIT' ? 'btn-warm-crimson' : 'btn-light text-warm-muted bg-transparent border-0'}`}
                style={{ fontSize: '12px' }}
                onClick={() => setViewMode('SPLIT')}
              >
                <BsLayoutSplit className="me-1" /> Split View
              </button>
              <button
                type="button"
                className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold transition-all ${viewMode === 'MAP' ? 'btn-warm-crimson' : 'btn-light text-warm-muted bg-transparent border-0'}`}
                style={{ fontSize: '12px' }}
                onClick={() => setViewMode('MAP')}
              >
                <BsMapFill className="me-1" /> Radar Map
              </button>
              <button
                type="button"
                className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold transition-all ${viewMode === 'GRID' ? 'btn-warm-crimson' : 'btn-light text-warm-muted bg-transparent border-0'}`}
                style={{ fontSize: '12px' }}
                onClick={() => setViewMode('GRID')}
              >
                <BsGridFill className="me-1" /> Cards Grid
              </button>
            </div>
          </div>
        </div>

        {gpsError && (
          <div className="alert alert-warning alert-dismissible fade show small py-2 px-3 mb-3 rounded-3" role="alert">
            <BsGeoAltFill className="me-2" /> {gpsError}
            <button type="button" className="btn-close py-2" onClick={() => setGpsError('')} />
          </div>
        )}

        {/* Unified Search & Blood Group Filter Panel */}
        <div className="warm-search-island p-3.5 p-md-4 mb-4">
          {/* 1-Click Blood Group Quick Filter Bar */}
          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2.5 pb-3 mb-3 border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
            <div className="d-flex flex-wrap align-items-center gap-1.5">
              <span className="small fw-bold text-warm-muted text-uppercase me-1" style={{ fontSize: '11px', letterSpacing: '0.05em' }}>
                Blood Group:
              </span>
              <button
                type="button"
                className={`warm-tab ${bloodGroup === '' ? 'active' : ''}`}
                style={{ fontSize: '12px' }}
                onClick={() => setBloodGroup('')}
              >
                ALL
              </button>
              {BLOOD_GROUPS.map((bg) => (
                <button
                  key={bg}
                  type="button"
                  className={`warm-tab ${bloodGroup === bg ? 'active' : ''}`}
                  style={{ fontSize: '12px', minWidth: '42px', justifyContent: 'center' }}
                  onClick={() => setBloodGroup(bg)}
                >
                  {bg}
                </button>
              ))}
            </div>

            <div className="d-flex align-items-center gap-2">
              <span className="small text-warm-muted fw-medium" style={{ fontSize: '12px' }}>Search Radius:</span>
              <div className="d-flex align-items-center p-0.5 bg-light rounded-pill border" style={{ borderColor: 'var(--warm-border)' }} role="group">
                {RADIUS_OPTIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`btn btn-xs rounded-pill px-2.5 py-0.5 fw-semibold border-0 ${searchRadiusKm === r ? 'btn-warm-crimson' : 'text-warm-muted bg-transparent'}`}
                    style={{ fontSize: '11px' }}
                    onClick={() => setSearchRadiusKm(r)}
                  >
                    {r}km
                  </button>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSearchSubmit}>
            <div className="row g-2.5">
              {/* Keyword Search */}
              <div className="col-md-4">
                <label className="form-label small fw-bold text-warm-dark mb-1">Search Keyword</label>
                <div className="input-group input-group-sm">
                  <span className="input-group-text bg-white text-muted border-end-0" style={{ borderColor: 'var(--warm-border)', borderRadius: '12px 0 0 12px' }}>
                    <BsSearch />
                  </span>
                  <input
                    type="text"
                    className="form-control input-warm border-start-0"
                    style={{ borderRadius: '0 12px 12px 0' }}
                    placeholder="Search village, city, state, or donor name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              {/* State */}
              <div className="col-sm-6 col-md-3">
                <label className="form-label small fw-bold text-warm-dark mb-1">State / UT</label>
                <select
                  className="form-select form-select-sm input-warm"
                  value={selectedState}
                  onChange={(e) => {
                    setSelectedState(e.target.value);
                    setSelectedCity('');
                    setSelectedVillage('');
                  }}
                >
                  <option value="">All Indian States</option>
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Location Selector: Switch between City and Village */}
              <div className="col-sm-6 col-md-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label className="form-label small fw-bold text-warm-dark mb-0">
                    {locationMode === 'VILLAGE' ? 'Village / Panchayat' : 'City / Town'}
                  </label>
                  <div className="btn-group btn-group-xs" role="group" aria-label="Switch between city and village search">
                    <button
                      type="button"
                      className={`btn btn-xs py-0 px-2 fw-semibold d-inline-flex align-items-center gap-1 ${
                        locationMode === 'CITY' 
                          ? 'btn-warm-crimson' 
                          : 'btn-outline-secondary bg-white text-secondary'
                      }`}
                      style={{ fontSize: '10px', height: '22px', borderRadius: '9999px 0 0 9999px' }}
                      onClick={() => handleSwitchLocationMode('CITY')}
                      title="Switch to City search"
                    >
                      <BsBuildingsFill size={9} /> City
                    </button>
                    <button
                      type="button"
                      className={`btn btn-xs py-0 px-2 fw-semibold d-inline-flex align-items-center gap-1 ${
                        locationMode === 'VILLAGE' 
                          ? 'btn-warm-crimson' 
                          : 'btn-outline-secondary bg-white text-secondary'
                      }`}
                      style={{ fontSize: '10px', height: '22px', borderRadius: '0 9999px 9999px 0' }}
                      onClick={() => handleSwitchLocationMode('VILLAGE')}
                      title="Switch to Village search"
                    >
                      <BsHouseDoorFill size={9} /> Village
                    </button>
                  </div>
                </div>

                {locationMode === 'CITY' ? (
                  <select
                    className="form-select form-select-sm input-warm"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    disabled={!selectedState}
                  >
                    <option value="">{selectedState ? 'All Cities in State' : 'Select State first'}</option>
                    {availableCities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                ) : (
                  <div className="position-relative">
                    <input
                      type="text"
                      className="form-control form-control-sm input-warm"
                      list="villages-datalist"
                      placeholder={selectedState ? "Select or type village..." : "Select State first"}
                      value={selectedVillage}
                      disabled={!selectedState}
                      onChange={(e) => handleSelectVillage(e.target.value)}
                    />
                    <datalist id="villages-datalist">
                      {availableVillages.map((v) => (
                        <option key={v} value={v} />
                      ))}
                    </datalist>
                  </div>
                )}
              </div>

              {/* Reset & Apply Actions */}
              <div className="col-md-2 d-flex align-items-end gap-1.5">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="btn btn-warm-outline btn-sm flex-grow-1"
                >
                  <BsArrowCounterclockwise size={10} /> Reset
                </button>
                <button
                  type="submit"
                  className="btn btn-warm-crimson btn-sm flex-grow-1"
                >
                  <BsSearch size={10} /> Filter
                </button>
              </div>
            </div>

            {/* Quick-Switch Village Chips when in Village Mode */}
            {locationMode === 'VILLAGE' && selectedState && availableVillages.length > 0 && (
              <div className="d-flex flex-wrap align-items-center gap-1.5 mt-2.5 pt-2 border-top" style={{ borderColor: 'var(--warm-border)' }}>
                <span className="small text-warm-muted fw-semibold d-inline-flex align-items-center gap-1" style={{ fontSize: '11px' }}>
                  <BsHouseDoorFill className="text-danger" size={11} /> Quick Switch Villages:
                </span>
                {availableVillages.slice(0, 10).map((vil) => (
                  <button
                    key={vil}
                    type="button"
                    className={`btn btn-xs rounded-pill px-2.5 py-0.5 fw-semibold transition-all ${
                      selectedVillage.toLowerCase() === vil.toLowerCase() 
                        ? 'btn-warm-crimson' 
                        : 'btn-outline-secondary bg-white text-dark'
                    }`}
                    style={{ fontSize: '10.5px' }}
                    onClick={() => handleSelectVillage(vil)}
                  >
                    🏡 {vil}
                  </button>
                ))}
              </div>
            )}

            <div className="d-flex justify-content-between align-items-center mt-3 pt-2.5 border-top" style={{ borderColor: 'var(--warm-border)' }}>
              <div className="form-check form-switch mb-0">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="availabilitySwitch"
                  checked={availabilityOnly}
                  onChange={(e) => setAvailabilityOnly(e.target.checked)}
                />
                <label className="form-check-label small fw-semibold text-warm-dark ms-1" htmlFor="availabilitySwitch">
                  Show Available Donors Only
                </label>
              </div>
              <div className="d-flex align-items-center gap-2">
                {locationMode === 'VILLAGE' && selectedVillage && (
                  <span className="badge badge-warm-crimson py-1 px-2.5 d-inline-flex align-items-center gap-1" style={{ fontSize: '11px' }}>
                    <BsHouseDoorFill size={10} /> Village: {selectedVillage}
                  </span>
                )}
                {locationMode === 'CITY' && selectedCity && (
                  <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill py-1 px-2.5 d-inline-flex align-items-center gap-1" style={{ fontSize: '11px' }}>
                    <BsBuildingsFill size={10} /> City: {selectedCity}
                  </span>
                )}
                <small className="text-warm-muted">
                  Showing <strong className="text-warm-dark">{donors.length}</strong> matching donor(s)
                </small>
              </div>
            </div>
          </form>
        </div>

        {/* VIEW CONTAINER */}
        {viewMode === 'MAP' && (
          <div className="mb-4">
            <LiveDonorMap
              hospitalLat={userLocation?.lat ?? 13.0633}
              hospitalLng={userLocation?.lng ?? 80.2519}
              hospitalName={userLocation ? 'Your Location (Requester)' : 'Chennai Health Command Center'}
              radiusKm={searchRadiusKm}
              donors={donors}
              height={580}
              onReviewDonor={(d) => setSelectedDonorDetail(d)}
            />
          </div>
        )}

        {viewMode === 'SPLIT' && (
          <div className="row g-4 mb-4">
            {/* Left Column: Interactive Map */}
            <div className="col-lg-6">
              <div className="sticky-top" style={{ top: '80px', zIndex: 10 }}>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="fw-bold mb-0 text-dark small text-uppercase">
                    <BsMapFill className="text-danger me-1.5" /> Live Radar Proximity Map
                  </h6>
                  <small className="text-muted" style={{ fontSize: '11px' }}>
                    Radius: {searchRadiusKm} km
                  </small>
                </div>
                <LiveDonorMap
                  hospitalLat={userLocation?.lat ?? 13.0633}
                  hospitalLng={userLocation?.lng ?? 80.2519}
                  hospitalName={userLocation ? 'Your Location (Requester)' : 'Chennai Health Command Center'}
                  radiusKm={searchRadiusKm}
                  donors={donors}
                  height={500}
                  onReviewDonor={(d) => setSelectedDonorDetail(d)}
                />
              </div>
            </div>

            {/* Right Column: Donor List */}
            <div className="col-lg-6">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h6 className="fw-bold mb-0 text-dark small text-uppercase">
                  Matching Donors Directory ({donors.length})
                </h6>
                <Link to="/requester/create-request" className="btn btn-outline-danger btn-xs rounded-pill fw-bold px-2.5 py-1">
                  Broadcast Request &rarr;
                </Link>
              </div>

              {loading ? (
                <div className="d-flex flex-column gap-2.5">
                  {[1, 2, 3, 4].map((i) => (
                    <SkeletonDonorCard key={i} />
                  ))}
                </div>
              ) : donors.length === 0 ? (
                <div className="card-warm-friendly p-4 text-center">
                  <BsDropletFill className="text-muted mb-2" size={32} />
                  <h6 className="fw-bold text-warm-dark mb-1">No Matching Donors Found</h6>
                  <small className="text-warm-muted d-block mb-3">Adjust your filters to expand the search radius.</small>
                  <button type="button" onClick={handleResetFilters} className="btn btn-warm-crimson btn-sm fw-bold">
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="d-flex flex-column gap-2.5" style={{ maxHeight: '520px', overflowY: 'auto' }}>
                  {donors.map((donor, idx) => {
                    const isAvailable = donor.availability;
                    return (
                      <TiltCard 
                        key={donor.id || donor._id} 
                        maxTilt={3} 
                        scale={1.01} 
                        className="w-100"
                        style={{ 
                          animation: 'fadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) both', 
                          animationDelay: `${idx * 30}ms` 
                        }}
                      >
                        <div className="card-warm-friendly p-3">
                          <div className="d-flex justify-content-between align-items-start gap-2">
                            <div className="d-flex align-items-center gap-2.5">
                              <span className="blood-badge-pill flex-shrink-0" style={{ width: '40px', height: '40px', fontSize: '1rem', backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)', border: '1.5px solid var(--warm-crimson-border)' }}>
                                {donor.bloodGroup}
                              </span>
                              <div>
                                <div className="d-flex align-items-center gap-1.5">
                                  <strong className="text-warm-dark small">{donor.name}</strong>
                                  {donor.verificationStatus === 'VERIFIED' && (
                                    <span className="badge badge-warm-sage px-2 py-0.5" style={{ fontSize: '9px' }}>
                                      Verified
                                    </span>
                                  )}
                                </div>
                                <small className="text-warm-muted d-flex align-items-center gap-1" style={{ fontSize: '11px' }}>
                                  <BsGeoAltFill className="text-danger flex-shrink-0" size={10} /> 
                                  {donor.village ? (
                                    <span className="badge badge-warm-crimson me-1 py-0 px-1.5" style={{ fontSize: '9.5px' }}>
                                      🏡 {donor.village}
                                    </span>
                                  ) : null}
                                  <span>{donor.city}{donor.state ? `, ${donor.state}` : ''}</span>
                                </small>
                              </div>
                            </div>

                            <div className="text-end">
                              <span className={`badge rounded-pill ${isAvailable ? 'badge-warm-sage' : 'badge-warm-muted'}`} style={{ fontSize: '10px' }}>
                                {isAvailable ? '● Available' : 'Paused'}
                              </span>
                              <div className="mt-1.5">
                                <button
                                  type="button"
                                  className="btn btn-warm-crimson btn-xs px-3 py-1"
                                  style={{ fontSize: '11px' }}
                                  onClick={() => openContactModal(donor)}
                                >
                                  Connect
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </TiltCard>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {viewMode === 'GRID' && (
          <div className="mb-4">
            {loading ? (
              <div className="row g-3">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="col-sm-6 col-lg-4 col-xl-3">
                    <SkeletonDonorCard />
                  </div>
                ))}
              </div>
            ) : donors.length === 0 ? (
              <div className="card-warm-friendly p-5 text-center">
                <BsDropletFill className="text-muted mb-3" size={40} />
                <h5 className="fw-bold text-warm-dark">No Matching Donors Found</h5>
                <p className="text-warm-muted small mb-3">
                  Try adjusting your blood group, state, or availability filter to widen the search scope.
                </p>
                <button type="button" onClick={handleResetFilters} className="btn btn-warm-crimson btn-sm fw-bold">
                  View All Registered Donors
                </button>
              </div>
            ) : (
              <div className="row g-3">
                {donors.map((donor, idx) => {
                  const isAvailable = donor.availability;
                  return (
                    <div key={donor.id || donor._id} className="col-sm-6 col-lg-4 col-xl-3">
                      <TiltCard 
                        maxTilt={6} 
                        scale={1.02} 
                        className="h-100"
                        style={{ 
                          animation: 'fadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) both', 
                          animationDelay: `${idx * 30}ms` 
                        }}
                      >
                        <div className="card-warm-friendly p-3.5 h-100 d-flex flex-column">
                          <div className="d-flex justify-content-between align-items-start mb-2.5">
                            <span className="blood-badge-pill" style={{ width: '42px', height: '42px', fontSize: '1.05rem', backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)', border: '1.5px solid var(--warm-crimson-border)' }}>
                              {donor.bloodGroup}
                            </span>
                            <span className={`badge rounded-pill px-2.5 py-1 ${isAvailable ? 'badge-warm-sage' : 'badge-warm-muted'}`} style={{ fontSize: '10px' }}>
                              {isAvailable ? '● Available' : 'Unavailable'}
                            </span>
                          </div>

                          <h6 className="fw-bold text-warm-dark mb-1 text-truncate" title={donor.name}>
                            {donor.name}
                          </h6>
                          <div className="text-warm-muted small mb-2 d-flex align-items-center gap-1">
                            <BsGeoAltFill className="text-danger flex-shrink-0" size={11} />
                            <span className="text-truncate">
                              {donor.village ? <span className="badge badge-warm-crimson me-1 py-0 px-1" style={{ fontSize: '9.5px' }}>🏡 {donor.village}</span> : null}
                              {donor.city}{donor.state ? `, ${donor.state}` : ''}
                            </span>
                          </div>

                          <div className="p-2.5 bg-light rounded-3 small text-muted mb-3 border" style={{ borderColor: 'var(--warm-border)' }}>
                            <div className="d-flex justify-content-between align-items-center mb-0.5">
                              <span style={{ fontSize: '10.5px' }} className="fw-semibold text-warm-muted">
                                <BsTelephoneFill className="me-1" size={10} /> Phone:
                              </span>
                              <span className="badge bg-white text-dark border font-monospace" style={{ fontSize: '10px', borderColor: 'var(--warm-border)' }}>
                                {donor.phone || '+91 98•••• •••••'}
                              </span>
                            </div>
                            <div className="d-flex align-items-center gap-1 text-secondary" style={{ fontSize: '9.5px' }}>
                              <BsLockFill size={8} className="text-muted flex-shrink-0" />
                              <span>Privacy protected. Direct 1-click request.</span>
                            </div>
                          </div>

                          <div className="mt-auto pt-2 border-top" style={{ borderColor: 'var(--warm-border)' }}>
                            <button
                              type="button"
                              className="btn btn-warm-crimson btn-sm w-100 d-flex align-items-center justify-content-center gap-1.5 py-2"
                              onClick={() => openContactModal(donor)}
                            >
                              <BsSendFill size={10} /> 1-Click Blood Request
                            </button>
                          </div>
                        </div>
                      </TiltCard>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Selected Donor Information Panel Modal */}
        {selectedDonorDetail && (
          <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(16, 24, 40, 0.65)', backdropFilter: 'blur(4px)', zIndex: 1060 }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden modal-pop-in" style={{ borderRadius: '20px' }}>
                <div className="modal-header bg-white py-3 px-4 border-bottom d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--warm-border)' }}>
                  <div className="d-flex align-items-center gap-2.5">
                    <span className="blood-badge-pill" style={{ width: '40px', height: '40px', fontSize: '1rem', backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)', border: '1.5px solid var(--warm-crimson-border)' }}>
                      {selectedDonorDetail.bloodGroup}
                    </span>
                    <div>
                      <h6 className="fw-bold mb-0 text-warm-dark">{selectedDonorDetail.name}</h6>
                      <small className="text-warm-muted">Verified Voluntary Blood Donor</small>
                    </div>
                  </div>
                  <button type="button" className="btn-close" onClick={() => setSelectedDonorDetail(null)} />
                </div>
                <div className="modal-body p-4 bg-light">
                  <div className="row g-2 mb-3 small">
                    <div className="col-6">
                      <div className="p-2.5 bg-white rounded-3 border" style={{ borderColor: 'var(--warm-border)' }}>
                        <small className="text-warm-muted d-block">Location</small>
                        <strong className="text-warm-dark">{selectedDonorDetail.city || 'Unspecified'}</strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="p-2.5 bg-white rounded-3 border" style={{ borderColor: 'var(--warm-border)' }}>
                        <small className="text-warm-muted d-block">Availability</small>
                        <strong className={selectedDonorDetail.availability ? 'text-success' : 'text-secondary'}>
                          {selectedDonorDetail.availability ? '● Available Now' : 'Unavailable'}
                        </strong>
                      </div>
                    </div>
                  </div>
                  <p className="small text-warm-muted mb-0">
                    Exact coordinates and personal phone numbers are shielded for privacy until a formal transfusion invitation is accepted.
                  </p>
                </div>
                <div className="modal-footer bg-white py-2.5 px-4 border-top" style={{ borderColor: 'var(--warm-border)' }}>
                  <button type="button" className="btn btn-warm-outline btn-sm px-3" onClick={() => setSelectedDonorDetail(null)}>
                    Close
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-warm-crimson btn-sm px-4"
                    onClick={() => {
                      const d = selectedDonorDetail;
                      setSelectedDonorDetail(null);
                      openContactModal(d);
                    }}
                  >
                    Send Blood Request
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contact Request Modal */}
        {contactDonorTarget && (
          <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(16, 24, 40, 0.65)', backdropFilter: 'blur(4px)', zIndex: 1060 }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg overflow-hidden modal-pop-in" style={{ borderRadius: '20px' }}>
                <div className="modal-header bg-white py-3 px-4 border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
                  <div className="d-flex align-items-center gap-2.5">
                    <span className="blood-badge-pill" style={{ width: '40px', height: '40px', fontSize: '1rem', backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)', border: '1.5px solid var(--warm-crimson-border)' }}>
                      {contactDonorTarget.bloodGroup}
                    </span>
                    <div>
                      <h6 className="modal-title fw-bold text-warm-dark">
                        Request Blood from {contactDonorTarget.name}
                      </h6>
                      <small className="text-warm-muted">
                        Sends priority in-app notification &amp; emergency alert
                      </small>
                    </div>
                  </div>
                  <button type="button" className="btn-close" onClick={() => setContactDonorTarget(null)} />
                </div>

                <form onSubmit={handleSendContact}>
                  <div className="modal-body p-4 bg-light">
                    {contactSuccess && (
                      <div className="alert alert-success small py-2 mb-3 d-flex align-items-center gap-2 rounded-3 border-0 bg-success-subtle text-success">
                        <BsCheckCircleFill className="text-success" /> {contactSuccess}
                      </div>
                    )}

                    {contactError && (
                      <div className="alert alert-danger small py-2 mb-3 rounded-3 border-0 bg-danger-subtle text-danger">
                        {contactError}
                      </div>
                    )}

                    <div className="mb-3">
                      <label className="form-label small fw-bold text-warm-dark mb-1">Patient Full Name *</label>
                      <input
                        type="text"
                        className="form-control input-warm form-control-sm"
                        placeholder="Patient Full Name"
                        required
                        value={contactForm.patientName}
                        onChange={(e) => setContactForm({ ...contactForm, patientName: e.target.value })}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label small fw-bold text-warm-dark mb-1">Hospital / Healthcare Facility *</label>
                      <input
                        type="text"
                        className="form-control input-warm form-control-sm"
                        placeholder="Hospital Name (e.g. Apollo Hospital, Greams Road)"
                        required
                        value={contactForm.hospitalName}
                        onChange={(e) => setContactForm({ ...contactForm, hospitalName: e.target.value })}
                      />
                    </div>

                    <div className="row g-2 mb-3">
                      <div className="col-6">
                        <label className="form-label small fw-bold text-warm-dark mb-1">Callback Phone *</label>
                        <input
                          type="text"
                          className="form-control input-warm form-control-sm"
                          placeholder="+91 98765 43210"
                          required
                          value={contactForm.contactPhone}
                          onChange={(e) => setContactForm({ ...contactForm, contactPhone: e.target.value })}
                        />
                      </div>
                      <div className="col-6">
                        <label className="form-label small fw-bold text-warm-dark mb-1">Urgency Level</label>
                        <select
                          className="form-select form-select-sm input-warm"
                          value={contactForm.urgency}
                          onChange={(e) => setContactForm({ ...contactForm, urgency: e.target.value })}
                        >
                          <option value="EMERGENCY">Emergency (Immediate)</option>
                          <option value="HIGH">High Priority</option>
                          <option value="NORMAL">Normal / Scheduled</option>
                        </select>
                      </div>
                    </div>

                    <div className="mb-2">
                      <label className="form-label small fw-bold text-warm-dark mb-1">Message to Donor</label>
                      <textarea
                        className="form-control input-warm form-control-sm"
                        rows="2"
                        placeholder="Brief emergency context (e.g. O- patient in surgery, required immediately)"
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="modal-footer bg-white py-2.5 px-4 border-top" style={{ borderColor: 'var(--warm-border)' }}>
                    <button
                      type="button"
                      className="btn btn-warm-outline btn-sm px-3"
                      onClick={() => setContactDonorTarget(null)}
                      disabled={contactSending}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-warm-crimson btn-sm px-4"
                      disabled={contactSending}
                    >
                      {contactSending ? 'Dispatching...' : 'Send Emergency Request'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        <div className="mt-4 text-center">
          <DisclaimerAlert />
        </div>
      </div>
    </div>
  );
};

export default FindDonors;
