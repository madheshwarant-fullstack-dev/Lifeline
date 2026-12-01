export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const URGENCIES = [
  { value: 'LOW', label: 'Low', badgeClass: 'bg-secondary text-white' },
  { value: 'NORMAL', label: 'Normal', badgeClass: 'bg-info text-dark' },
  { value: 'HIGH', label: 'High', badgeClass: 'bg-warning text-dark' },
  { value: 'EMERGENCY', label: 'EMERGENCY', badgeClass: 'bg-danger text-white' }
];

export const REQUEST_STATUSES = [
  { key: 'PENDING', label: 'Pending', step: 1 },
  { key: 'APPROVED', label: 'Approved', step: 2 },
  { key: 'MATCHED', label: 'Donors Matched', step: 3 },
  { key: 'DONOR_CONTACTED', label: 'Donor Contacted', step: 4 },
  { key: 'ACCEPTED', label: 'Donor Accepted', step: 5 },
  { key: 'SCREENING_SUBMITTED', label: 'Screening Submitted – Awaiting Review', step: 6 },
  { key: 'SCHEDULED', label: 'Medically Approved & Scheduled', step: 7 },
  { key: 'FULFILLED', label: 'Fulfilled', step: 8 },
  { key: 'DONATION_COMPLETED', label: 'Donation Completed', step: 9 },
  { key: 'REJECTED', label: 'Rejected', step: 0 },
  { key: 'CLOSED', label: 'Request Closed', step: 10 },
  { key: 'CANCELLED', label: 'Cancelled', step: 0 }
];

export const BLOOD_COMPATIBILITY_INFO = {
  'O-': {
    canDonateTo: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
    canReceiveFrom: ['O-'],
    type: 'Universal Red Cell Donor',
    description: 'Vital in acute trauma centers when patient blood type is unknown before surgery.'
  },
  'O+': {
    canDonateTo: ['O+', 'A+', 'B+', 'AB+'],
    canReceiveFrom: ['O+', 'O-'],
    type: 'Most Common Blood Type',
    description: 'Frequently requested for routine surgeries, trauma, and cancer treatments.'
  },
  'A-': {
    canDonateTo: ['A-', 'A+', 'AB-', 'AB+'],
    canReceiveFrom: ['A-', 'O-'],
    type: 'Specialized Donor',
    description: 'Crucial for A- and AB- patients undergoing surgical interventions.'
  },
  'A+': {
    canDonateTo: ['A+', 'AB+'],
    canReceiveFrom: ['A+', 'A-', 'O+', 'O-'],
    type: 'High Demand',
    description: 'One of the most widespread blood types in hospital blood bank reserves.'
  },
  'B-': {
    canDonateTo: ['B-', 'B+', 'AB-', 'AB+'],
    canReceiveFrom: ['B-', 'O-'],
    type: 'Rare Donor Type',
    description: 'Needed for pediatric and adult B- recipients with limited compatible sources.'
  },
  'B+': {
    canDonateTo: ['B+', 'AB+'],
    canReceiveFrom: ['B+', 'B-', 'O+', 'O-'],
    type: 'Critical Need',
    description: 'Widely used in medical blood therapies and surgical emergency reserves.'
  },
  'AB-': {
    canDonateTo: ['AB-', 'AB+'],
    canReceiveFrom: ['AB-', 'A-', 'B-', 'O-'],
    type: 'Rarest Blood Group',
    description: 'Special plasma and platelet utility across intensive care departments.'
  },
  'AB+': {
    canDonateTo: ['AB+'],
    canReceiveFrom: ['AB+', 'AB-', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-'],
    type: 'Universal Red Cell Recipient',
    description: 'Can receive red cells from all eight standard blood types safely.'
  }
};

export const INDIAN_STATES_AND_CITIES = {
  'Andaman and Nicobar Islands': ['Port Blair'],
  'Andhra Pradesh': [
    'Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool',
    'Tirupati', 'Kakinada', 'Rajahmundry', 'Kadapa', 'Anantapur',
    'Eluru', 'Vizianagaram', 'Ongole', 'Nandyal', 'Machilipatnam'
  ],
  'Arunachal Pradesh': ['Itanagar', 'Naharlagun', 'Pasighat', 'Tawang', 'Ziro'],
  'Assam': [
    'Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Nagaon',
    'Tinsukia', 'Tezpur', 'Bongaigaon', 'Karimganj', 'Sivasagar'
  ],
  'Bihar': [
    'Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Purnia',
    'Darbhanga', 'Bihar Sharif', 'Arrah', 'Begusarai', 'Katihar', 'Munger'
  ],
  'Chandigarh': ['Chandigarh'],
  'Chhattisgarh': [
    'Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Rajnandgaon',
    'Durg', 'Jagdalpur', 'Ambikapur', 'Raigarh'
  ],
  'Dadra and Nagar Haveli and Daman and Diu': ['Daman', 'Diu', 'Silvassa'],
  'Delhi': [
    'New Delhi', 'North Delhi', 'South Delhi', 'East Delhi',
    'West Delhi', 'Central Delhi', 'Dwarka', 'Rohini', 'Connaught Place'
  ],
  'Goa': ['Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Ponda'],
  'Gujarat': [
    'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar',
    'Jamnagar', 'Gandhinagar', 'Junagadh', 'Anand', 'Navsari', 'Morbi', 'Mehsana'
  ],
  'Haryana': [
    'Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Yamunanagar',
    'Rohtak', 'Hisar', 'Karnal', 'Sonipat', 'Panchkula', 'Sirsa'
  ],
  'Himachal Pradesh': ['Shimla', 'Dharamshala', 'Mandi', 'Solan', 'Kullu', 'Hamirpur', 'Bilaspur'],
  'Jammu and Kashmir': ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Udhampur', 'Kathua', 'Sopore'],
  'Jharkhand': [
    'Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro Steel City',
    'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh'
  ],
  'Karnataka': [
    'Bengaluru', 'Mysuru', 'Hubballi-Dharwad', 'Mangaluru', 'Belagavi',
    'Davangere', 'Ballari', 'Kalaburagi', 'Shivamogga', 'Tumakuru', 'Udupi', 'Bidar'
  ],
  'Kerala': [
    'Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Kollam', 'Thrissur',
    'Kannur', 'Alappuzha', 'Kottayam', 'Palakkad', 'Malappuram', 'Kasaragod'
  ],
  'Ladakh': ['Leh', 'Kargil'],
  'Lakshadweep': ['Kavaratti', 'Agatti'],
  'Madhya Pradesh': [
    'Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain',
    'Sagar', 'Dewas', 'Satna', 'Ratlam', 'Rewa', 'Singrauli'
  ],
  'Maharashtra': [
    'Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik',
    'Chhatrapati Sambhajinagar', 'Solapur', 'Kolhapur', 'Navi Mumbai',
    'Amravati', 'Nanded', 'Sangli', 'Jalgaon', 'Akola', 'Latur'
  ],
  'Manipur': ['Imphal', 'Churachandpur', 'Thoubal', 'Kakching'],
  'Meghalaya': ['Shillong', 'Tura', 'Jowai'],
  'Mizoram': ['Aizawl', 'Lunglei', 'Champhai'],
  'Nagaland': ['Kohima', 'Dimapur', 'Mokokchung'],
  'Odisha': [
    'Bhubaneswar', 'Cuttack', 'Rourkela', 'Berhampur', 'Sambalpur',
    'Puri', 'Balasore', 'Bhadrak', 'Baripada'
  ],
  'Puducherry': ['Puducherry', 'Karaikal', 'Ozhukarai'],
  'Punjab': [
    'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda',
    'Mohali', 'Hoshiarpur', 'Pathankot', 'Moga'
  ],
  'Rajasthan': [
    'Jaipur', 'Jodhpur', 'Kota', 'Bikaner', 'Ajmer',
    'Udaipur', 'Bhilwara', 'Alwar', 'Sikar', 'Sri Ganganagar', 'Bharatpur'
  ],
  'Sikkim': ['Gangtok', 'Namchi', 'Gyalshing'],
  'Tamil Nadu': [
    'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem',
    'Tirunelveli', 'Tiruppur', 'Erode', 'Vellore', 'Thoothukudi',
    'Dindigul', 'Thanjavur', 'Ranipet', 'Sivakasi', 'Karur',
    'Hosur', 'Nagercoil', 'Kanchipuram', 'Cuddalore', 'Kumbakonam'
  ],
  'Telangana': [
    'Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar',
    'Ramagundam', 'Secunderabad', 'Mahbubnagar', 'Nalgonda', 'Adilabad'
  ],
  'Tripura': ['Agartala', 'Udaipur', 'Dharmanagar'],
  'Uttar Pradesh': [
    'Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Noida',
    'Greater Noida', 'Prayagraj', 'Ghaziabad', 'Meerut', 'Bareilly',
    'Aligarh', 'Moradabad', 'Gorakhpur', 'Mathura', 'Ayodhya', 'Jhansi'
  ],
  'Uttarakhand': ['Dehradun', 'Haridwar', 'Roorkee', 'Haldwani', 'Rishikesh', 'Nainital'],
  'West Bengal': [
    'Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri',
    'Bardhaman', 'Malda', 'Kharagpur', 'Haldia', 'Darjeeling'
  ]
};

export const INDIAN_STATES = Object.keys(INDIAN_STATES_AND_CITIES).sort();

export const DEFAULT_STATE = 'Tamil Nadu';
export const DEFAULT_CITY = 'Chennai';

/* ==========================================================================
   INDIAN RURAL VILLAGES & GRAM PANCHAYATS DIRECTORY
   Enables switching location search to village-level rural healthcare matching.
   ========================================================================== */

export const INDIAN_STATES_AND_VILLAGES = {
  'Andaman and Nicobar Islands': ['Bamboo Flat', 'Garacharma', 'Prothrapur', 'Wimberlygunj', 'Ferrargunj', 'Hut Bay'],
  'Andhra Pradesh': [
    'Amaravati Rural', 'Mangalagiri Rural', 'Tadepalli Rural', 'Thullur', 'Tulluru',
    'Gannavaram Rural', 'Ponnur Rural', 'Sattenapalli Rural', 'Chilakaluripet Rural',
    'Nandigama Rural', 'Jaggayyapeta Rural', 'Vuyyuru Rural', 'Anakapalle Rural',
    'Bheemunipatnam Rural', 'Chodavaram', 'Narsipatnam Rural', 'Yelamanchili',
    'Bobbili Rural', 'Salur Rural', 'Parvathipuram Rural', 'Rajam Rural', 'Tekkali Rural',
    'Chandarlapadu', 'Kaikaluru Rural', 'Kothavalasa', 'Cheepurupalli', 'Palakonda', 'Narasannapeta'
  ],
  'Arunachal Pradesh': ['Naharlagun Rural', 'Doimukh', 'Banderdewa', 'Kimin', 'Yachuli', 'Sagalee', 'Namsai Rural'],
  'Assam': [
    'Dispur Rural', 'Sonapur', 'Hajo', 'Sualkuchi', 'Rangia Rural', 'Boko',
    'Palasbari', 'Mirza', 'Chaygaon', 'Mangaldai Rural', 'Dhekiajuli', 'Morigaon Rural'
  ],
  'Bihar': [
    'Danapur Rural', 'Phulwari Sharif Rural', 'Fatuha', 'Bakhtiarpur', 'Maner',
    'Bikram', 'Bihta', 'Paliganj', 'Masaurhi', 'Barh Rural', 'Rajgir Rural', 'Silao', 'Hilsa'
  ],
  'Chandigarh': ['Manimajra', 'Burail', 'Attawa', 'Badheri', 'Maloya', 'Dadu Majra', 'Kishangarh'],
  'Chhattisgarh': [
    'Abhanpur', 'Arang', 'Tilda Newra', 'Dharsiwa', 'Patan Rural', 'Dhamdha',
    'Bhilai Charoda', 'Kumhari', 'Simga', 'Bhatapara Rural', 'Kurud', 'Nagri'
  ],
  'Dadra and Nagar Haveli and Daman and Diu': ['Dadra', 'Naroli', 'Khanvel', 'Kachigam', 'Bhimpore', 'Varkund'],
  'Delhi': [
    'Alipur', 'Bawana', 'Kanjhawala', 'Narela Rural', 'Najafgarh Rural',
    'Mehrauli Rural', 'Chhatarpur Rural', 'Bijwasan', 'Kapashere', 'Burari Rural', 'Mundka'
  ],
  'Goa': ['Aldona', 'Calangute Rural', 'Candolim', 'Saligao', 'Siolim', 'Benaulim', 'Colva', 'Cavelossim', 'Curtorim'],
  'Gujarat': [
    'Sanand', 'Dholka', 'Viramgam', 'Bavla', 'Dhandhuka', 'Mandal', 'Detroj',
    'Bardoli', 'Mandvi Rural', 'Olpad', 'Kamrej', 'Mahuva Rural', 'Vyara Rural', 'Halol', 'Kalol Rural'
  ],
  'Haryana': [
    'Sohna', 'Pataudi', 'Farrukhnagar', 'Manesar', 'Badshahpur', 'Ballabgarh Rural',
    'Samalkha', 'Gharaunda', 'Assandh', 'Nilokheri', 'Indri', 'Gohana', 'Ganaur', 'Hansi', 'Tohana'
  ],
  'Himachal Pradesh': ['Theog', 'Kotkhai', 'Rampur Rural', 'Rohru', 'Jubbal', 'Chaupal', 'Kumarsain', 'Kasauli Rural', 'Nalagarh Rural'],
  'Jammu and Kashmir': ['Pampore', 'Tral', 'Awantipora', 'Pattan', 'Tangmarg', 'Uri Rural', 'Ganderbal Rural', 'Kangan', 'R.S. Pura', 'Bishnah'],
  'Jharkhand': [
    'Kanke', 'Ormanjhi', 'Namkum', 'Ratu', 'Angara', 'Mandir', 'Bundu',
    'Sonahatu', 'Silli', 'Tamar', 'Bermo', 'Gomia', 'Chas Rural', 'Baghmara'
  ],
  'Karnataka': [
    'Sriperumbudur Border', 'Nelamangala Rural', 'Magadi', 'Kanakapura Rural', 'Hoskote Rural',
    'Devanahalli Rural', 'Doddaballapura Rural', 'Anekal Rural', 'Malur Rural', 'Bangarapet Rural',
    'Channapatna Rural', 'Pandavapura', 'Srirangapatna Rural', 'Maddur Rural', 'Malavalli Rural',
    'Hunsur Rural', 'Nanjangud Rural', 'Tiptur Rural', 'Kunigal', 'Gubbi', 'Chikkanayakanahalli'
  ],
  'Kerala': [
    'Aluva Rural', 'Angamaly Rural', 'Kothamangalam Rural', 'Muvattupuzha Rural', 'Perumbavoor Rural',
    'Piravom', 'Chalakudy Rural', 'Kodungallur Rural', 'Irinjalakuda Rural', 'Cherthala Rural',
    'Mavelikkara Rural', 'Chengannur Rural', 'Adoor Rural', 'Thiruvalla Rural', 'Ranni', 'Kanjirappally', 'Pala Rural'
  ],
  'Ladakh': ['Chuchot', 'Thiksey', 'Shey', 'Spituk', 'Nimoo', 'Basgo', 'Sankoo', 'Drass'],
  'Lakshadweep': ['Andrott', 'Kalpeni', 'Minicoy', 'Amini', 'Kadmat', 'Kiltan', 'Chetlat'],
  'Madhya Pradesh': [
    'Mhow', 'Sanwer', 'Depalpur', 'Hatod', 'Berasia', 'Phanda', 'Sehore Rural',
    'Ashta', 'Ichhawar', 'Mandideep Rural', 'Raisen Rural', 'Gairatganj', 'Budhni'
  ],
  'Maharashtra': [
    'Baramati Rural', 'Shirur Rural', 'Junnar', 'Khed (Rajgurunagar)', 'Daund Rural',
    'Indapur Rural', 'Bhor', 'Velhe', 'Mulshi (Paud)', 'Maval (Vadgaon)', 'Karjat Rural',
    'Alibag Rural', 'Wai Rural', 'Khandala', 'Koregaon Rural', 'Patan Rural', 'Karad Rural',
    'Panhala', 'Shahuwadi', 'Kagal Rural', 'Sangamner Rural', 'Akole', 'Shrirampur Rural', 'Sinnar Rural'
  ],
  'Manipur': ['Nambol', 'Moirang', 'Lilong', 'Mayang Imphal', 'Samurou', 'Wangoi', 'Yairipok', 'Andro'],
  'Meghalaya': ['Cherrapunji (Sohra)', 'Mawsynram', 'Nongpoh Rural', 'Bhoirymbong', 'Umsning', 'Mairang'],
  'Mizoram': ['Saitual', 'Khawzawl', 'Hnahthial', 'Darlawn', 'Thingsulthliah', 'Aibawk'],
  'Nagaland': ['Chumukedima Rural', 'Medziphema', 'Niuland', 'Tseminyu', 'Pfutsero', 'Chiephobozou'],
  'Odisha': [
    'Jatni Rural', 'Khordha Rural', 'Balianta', 'Balipatna', 'Pipili Rural',
    'Nimapada', 'Delanga', 'Satyabadi', 'Brahmagiri', 'Choudwar Rural', 'Banki', 'Athagarh'
  ],
  'Puducherry': ['Villianur', 'Bahour', 'Ariyankuppam', 'Mannadipet', 'Nettapakkam', 'Madagadipet', 'Thirubuvanai'],
  'Punjab': [
    'Samrala', 'Khanna Rural', 'Jagraon Rural', 'Raikot', 'Payal', 'Mullanpur Dakha',
    'Khamanon', 'Bassi Pathana', 'Amloh', 'Sirhind Rural', 'Morinda', 'Chamkaur Sahib', 'Kharar Rural'
  ],
  'Rajasthan': [
    'Sanganer Rural', 'Amer Rural', 'Chaksu', 'Bassai', 'Jamwa Ramgarh',
    'Kotputli Rural', 'Shahpura Rural', 'Chomu Rural', 'Phulera', 'Dudu', 'Sambhar Lake', 'Lalsot'
  ],
  'Sikkim': ['Rangpo Rural', 'Singtam Rural', 'Melli', 'Majitar', 'Rongli', 'Rhenock'],
  'Tamil Nadu': [
    'Sriperumbudur', 'Uthiramerur', 'Thirukazhukundram', 'Walajabad', 'Nemili',
    'Alanganallur', 'Sholavandan', 'Thiruparankundram', 'Vadipatti', 'Melur Rural',
    'Avinashi', 'Palladam Rural', 'Sulur Rural', 'Kinathukadavu', 'Pollachi Rural',
    'Bhavani Rural', 'Gobichettipalayam Rural', 'Perundurai Rural', 'Sathyamangalam Rural', 'Kodumudi',
    'Gingee', 'Tindivanam Rural', 'Vanur', 'Ulundurpet Rural', 'Kallakurichi Rural',
    'Panruti Rural', 'Virudhachalam Rural', 'Kattumannarkoil', 'Sirkazhi Rural', 'Tharangambadi',
    'Nannilam', 'Needamangalam', 'Thiruthuraipoondi', 'Vedaranyam', 'Pattukkottai Rural',
    'Orathanadu', 'Kumbakonam Rural', 'Papanasam', 'Thiruvaiyaru', 'Musiri Rural',
    'Thuraiyur Rural', 'Lalgudi Rural', 'Manapparai Rural', 'Kulithalai Rural', 'Vedasandur',
    'Nilakkottai', 'Natham', 'Palani Rural', 'Usilampatti', 'Tirumangalam Rural',
    'Kariapatti', 'Tiruchuli', 'Aruppukkottai Rural', 'Sattur Rural', 'Srivilliputhur Rural',
    'Mudukulathur', 'Kamuthi', 'Rameswaram Rural', 'Ilayangudi', 'Manamadurai Rural',
    'Singampunari', 'Aranthangi Rural', 'Alangudi', 'Gandarvakottai', 'Viralimalai',
    'Ponnamaravathi', 'Sankarankovil Rural', 'Kadayanallur Rural', 'Sengottai Rural', 'Ambasamudram Rural',
    'Cheranmahadevi', 'Radhapuram', 'Nanguneri', 'Ottapidaram', 'Vilathikulam',
    'Srivaikuntam', 'Tiruchendur Rural', 'Sathankulam', 'Thuckalay Rural', 'Colachel Rural', 'Boothapandi'
  ],
  'Telangana': [
    'Ghatkesar', 'Medchal Rural', 'Shamshabad Rural', 'Shadnagar', 'Ibrahimpatnam',
    'Maheshwaram', 'Chevella', 'Moinabad', 'Shankarpally', 'Bhuvanagiri (Bhongir)',
    'Choutuppal', 'Alair', 'Yadagirigutta', 'Gajwel', 'Siddipet Rural', 'Dubbak', 'Jangaon Rural'
  ],
  'Tripura': ['Ranirbazar', 'Mohanpur Rural', 'Bishalgarh Rural', 'Melaghar', 'Sonamura', 'Teliamura'],
  'Uttar Pradesh': [
    'Mohanlalganj', 'Malihabad', 'Bakshi Ka Talab', 'Gosainganj', 'Sarojini Nagar',
    'Bilhaur', 'Ghatampur', 'Chaubepur', 'Shivrajpur', 'Modinagar Rural', 'Muradnagar',
    'Dadri Rural', 'Jewar Rural', 'Dankaur', 'Baghpat Rural', 'Baraut Rural', 'Khekra', 'Hapur Rural'
  ],
  'Uttarakhand': [
    'Vikasnagar', 'Doiwala', 'Rishikesh Rural', 'Chakrata', 'Laksar',
    'Bhagwanpur', 'Manglaur', 'Jhabrera', 'Kichha', 'Gadarpur', 'Sitarganj', 'Khatima'
  ],
  'West Bengal': [
    'Barasat Rural', 'Habra Rural', 'Basirhat Rural', 'Bangaon Rural', 'Deganga',
    'Amdanga', 'Rajarhat Rural', 'Bhangar', 'Canning Rural', 'Baruipur Rural', 'Sonarpur Rural',
    'Diamond Harbour Rural', 'Bishnupur Rural', 'Singur', 'Haripal', 'Tarakeswar Rural', 'Pandua'
  ]
};

/* Known coordinates for fast pinpointing on the Leaflet Radar Map */
export const VILLAGE_COORDINATES = {
  // Tamil Nadu
  'Sriperumbudur': { lat: 12.9675, lng: 79.9431 },
  'Uthiramerur': { lat: 12.6156, lng: 79.7567 },
  'Thirukazhukundram': { lat: 12.6108, lng: 80.0558 },
  'Walajabad': { lat: 12.7967, lng: 79.8164 },
  'Nemili': { lat: 13.0422, lng: 79.6231 },
  'Alanganallur': { lat: 10.0436, lng: 78.0934 },
  'Sholavandan': { lat: 10.0242, lng: 78.0089 },
  'Thiruparankundram': { lat: 9.8789, lng: 78.0722 },
  'Vadipatti': { lat: 10.0631, lng: 77.9622 },
  'Melur Rural': { lat: 10.0336, lng: 78.3364 },
  'Avinashi': { lat: 11.1932, lng: 77.2694 },
  'Palladam Rural': { lat: 10.9989, lng: 77.2881 },
  'Sulur Rural': { lat: 11.0267, lng: 77.1264 },
  'Kinathukadavu': { lat: 10.8208, lng: 77.0189 },
  'Pollachi Rural': { lat: 10.6608, lng: 77.0089 },
  'Bhavani Rural': { lat: 11.4489, lng: 77.6833 },
  'Gobichettipalayam Rural': { lat: 11.4542, lng: 77.4372 },
  'Perundurai Rural': { lat: 11.2753, lng: 77.5858 },
  'Sathyamangalam Rural': { lat: 11.5033, lng: 77.2433 },
  'Kodumudi': { lat: 11.0808, lng: 77.8833 },
  'Gingee': { lat: 12.2533, lng: 79.4184 },
  'Tindivanam Rural': { lat: 12.2272, lng: 79.6508 },
  'Vanur': { lat: 12.0167, lng: 79.7167 },
  'Ulundurpet Rural': { lat: 11.6889, lng: 79.2908 },
  'Kallakurichi Rural': { lat: 11.7375, lng: 78.9614 },
  'Panruti Rural': { lat: 11.7708, lng: 79.5528 },
  'Virudhachalam Rural': { lat: 11.5008, lng: 79.3242 },
  'Kattumannarkoil': { lat: 11.2758, lng: 79.5542 },
  'Sirkazhi Rural': { lat: 11.2389, lng: 79.7333 },
  'Tharangambadi': { lat: 11.0289, lng: 79.8514 },
  'Nannilam': { lat: 10.8808, lng: 79.6167 },
  'Needamangalam': { lat: 10.7708, lng: 79.4167 },
  'Thiruthuraipoondi': { lat: 10.5333, lng: 79.6500 },
  'Vedaranyam': { lat: 10.3708, lng: 79.8500 },
  'Pattukkottai Rural': { lat: 10.4289, lng: 79.3172 },
  'Orathanadu': { lat: 10.6272, lng: 79.2558 },
  'Kumbakonam Rural': { lat: 10.9602, lng: 79.3845 },
  'Papanasam': { lat: 10.9258, lng: 79.2889 },
  'Thiruvaiyaru': { lat: 10.8808, lng: 79.1008 },
  'Musiri Rural': { lat: 10.9575, lng: 78.4489 },
  'Thuraiyur Rural': { lat: 11.1442, lng: 78.5975 },
  'Lalgudi Rural': { lat: 10.8717, lng: 78.8158 },
  'Manapparai Rural': { lat: 10.6083, lng: 78.4167 },
  'Kulithalai Rural': { lat: 10.9333, lng: 78.4167 },
  'Vedasandur': { lat: 10.5289, lng: 77.9542 },
  'Nilakkottai': { lat: 10.1658, lng: 77.8608 },
  'Natham': { lat: 10.2242, lng: 78.2372 },
  'Palani Rural': { lat: 10.4508, lng: 77.5189 },
  'Usilampatti': { lat: 9.9675, lng: 77.7942 },
  'Tirumangalam Rural': { lat: 9.8242, lng: 77.9875 },
  'Kariapatti': { lat: 9.6808, lng: 78.1008 },
  'Tiruchuli': { lat: 9.5308, lng: 78.2167 },
  'Aruppukkottai Rural': { lat: 9.5108, lng: 78.0989 },
  'Sattur Rural': { lat: 9.3622, lng: 77.9258 },
  'Srivilliputhur Rural': { lat: 9.5108, lng: 77.6322 },
  'Mudukulathur': { lat: 9.3375, lng: 78.5108 },
  'Kamuthi': { lat: 9.4008, lng: 78.3667 },
  'Ilayangudi': { lat: 9.7708, lng: 78.6333 },
  'Manamadurai Rural': { lat: 9.6975, lng: 78.4542 },
  'Singampunari': { lat: 10.1808, lng: 78.4167 },
  'Aranthangi Rural': { lat: 10.1658, lng: 78.9975 },
  'Alangudi': { lat: 10.3608, lng: 78.9808 },
  'Gandarvakottai': { lat: 10.5008, lng: 79.0333 },
  'Viralimalai': { lat: 10.6008, lng: 78.5442 },
  'Ponnamaravathi': { lat: 10.3308, lng: 78.5667 },
  'Sankarankovil Rural': { lat: 9.1708, lng: 77.5333 },
  'Kadayanallur Rural': { lat: 9.0708, lng: 77.3442 },
  'Sengottai Rural': { lat: 8.9808, lng: 77.2442 },
  'Ambasamudram Rural': { lat: 8.7075, lng: 77.4572 },
  'Cheranmahadevi': { lat: 8.6808, lng: 77.5667 },
  'Radhapuram': { lat: 8.3075, lng: 77.6808 },
  'Nanguneri': { lat: 8.4875, lng: 77.6542 },
  'Ottapidaram': { lat: 8.9108, lng: 78.0167 },
  'Vilathikulam': { lat: 9.1308, lng: 78.1667 },
  'Srivaikuntam': { lat: 8.6272, lng: 77.9075 },
  'Tiruchendur Rural': { lat: 8.4958, lng: 78.1258 },
  'Sathankulam': { lat: 8.4408, lng: 77.9108 },
  'Thuckalay Rural': { lat: 8.2458, lng: 77.3208 },
  'Colachel Rural': { lat: 8.1808, lng: 77.2608 },
  'Boothapandi': { lat: 8.2608, lng: 77.4408 },

  // Karnataka
  'Nelamangala Rural': { lat: 13.0989, lng: 77.3894 },
  'Magadi': { lat: 12.9575, lng: 77.2275 },
  'Kanakapura Rural': { lat: 12.5489, lng: 77.4189 },
  'Hoskote Rural': { lat: 13.0708, lng: 77.7989 },
  'Devanahalli Rural': { lat: 13.2489, lng: 77.7128 },
  'Anekal Rural': { lat: 12.7108, lng: 77.6989 },

  // Andhra Pradesh & Telangana
  'Amaravati Rural': { lat: 16.5736, lng: 80.3575 },
  'Mangalagiri Rural': { lat: 16.4319, lng: 80.5608 },
  'Thullur': { lat: 16.5408, lng: 80.4675 },
  'Gannavaram Rural': { lat: 16.5389, lng: 80.8033 },
  'Ghatkesar': { lat: 17.4475, lng: 78.6833 },
  'Shamshabad Rural': { lat: 17.2508, lng: 78.4308 },

  // Maharashtra
  'Baramati Rural': { lat: 18.1508, lng: 74.5767 },
  'Shirur Rural': { lat: 18.8258, lng: 74.3758 },
  'Junnar': { lat: 19.2089, lng: 73.8789 },
  'Manesar': { lat: 28.3517, lng: 76.9419 }
};

export const getCitiesByState = (stateName) => {
  if (!stateName || !INDIAN_STATES_AND_CITIES[stateName]) {
    return INDIAN_STATES_AND_CITIES[DEFAULT_STATE] || [];
  }
  return INDIAN_STATES_AND_CITIES[stateName];
};

export const getVillagesByState = (stateName) => {
  if (!stateName || !INDIAN_STATES_AND_VILLAGES[stateName]) {
    return INDIAN_STATES_AND_VILLAGES[DEFAULT_STATE] || [];
  }
  return INDIAN_STATES_AND_VILLAGES[stateName];
};

export const getVillageCoordinates = (villageName) => {
  if (!villageName) return null;
  const match = Object.keys(VILLAGE_COORDINATES).find(
    k => k.toLowerCase() === villageName.trim().toLowerCase()
  );
  return match ? VILLAGE_COORDINATES[match] : null;
};

export const getStateForCity = (cityName) => {
  if (!cityName) return DEFAULT_STATE;
  for (const [state, cities] of Object.entries(INDIAN_STATES_AND_CITIES)) {
    if (cities.some(c => c.toLowerCase() === cityName.toLowerCase())) {
      return state;
    }
  }
  // Check villages too
  for (const [state, villages] of Object.entries(INDIAN_STATES_AND_VILLAGES)) {
    if (villages.some(v => v.toLowerCase() === cityName.toLowerCase())) {
      return state;
    }
  }
  return DEFAULT_STATE;
};

// Flattened list of all cities across all Indian states and UTs
export const CITIES = Array.from(
  new Set(Object.values(INDIAN_STATES_AND_CITIES).flat())
).sort();

// Flattened list of all villages across all Indian states and UTs
export const VILLAGES = Array.from(
  new Set(Object.values(INDIAN_STATES_AND_VILLAGES).flat())
).sort();

export const MEDICAL_DISCLAIMER = 
  "DISCLAIMER: Lifeline donor matching algorithms are designed solely as a software decision aid. " +
  "They do not replace medical crossmatching, antibody screening, or physician clinical oversight. " +
  "All transfusion protocols and compatibility verifications must be confirmed by certified hospital blood banks.";
