const fs = require('fs');

const generatePackages = () => {
    let idCounter = 1;

    const countries = [
        {
            name: "India",
            destinations: [
                { city: "Kerala", titles: ["God's Own Country Retreat", "Backwaters Serenity", "Munnar Tea Gardens Escapade", "Ayurvedic Spa & Wellness Resort"], categories: ["Relaxation", "Nature", "Wellness"], img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80" },
                { city: "Rajasthan", titles: ["Royal Palaces of Jaipur", "Thar Desert Safari", "Udaipur Lake Views", "Jodhpur Blue City Walk", "Jaisalmer Heritage Tour"], categories: ["Heritage", "Culture"], img: "https://images.unsplash.com/photo-1473496169904-658ba260c6d7?auto=format&fit=crop&q=80" },
                { city: "Goa", titles: ["Sun, Sand & Sea", "South Goa Quiet Beaches", "Vibrant North Goa Vibe", "Portuguese Heritage Trail"], categories: ["Beach", "Party", "Heritage"], img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80" },
                { city: "Himalayas", titles: ["Leh Ladakh Motorbike Expedition", "Spiti Valley Roadtrip", "Shimla Snow Retreat", "Manali Adventure Trails", "Rishikesh Yoga & Rafting"], categories: ["Adventure", "Mountains", "Spiritual"], img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80" },
                { city: "Agra", titles: ["Taj Mahal Sunrise Tour", "Golden Triangle Explorer"], categories: ["History", "Romance"], img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80" },
                { city: "Andaman", titles: ["Havelock Island Scuba", "Neil Island Luxury Resort"], categories: ["Beach", "Water Sports"], img: "https://images.unsplash.com/photo-1589394815804-964ce0fa58f4?auto=format&fit=crop&q=80" },
            ]
        },
        {
            name: "Japan",
            destinations: [
                { city: "Kyoto", titles: ["Kyoto Cherry Blossoms", "Ancient Temples & Kimono", "Arashiyama Bamboo Forest"], categories: ["Culture"], img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80" },
                { city: "Tokyo", titles: ["Neon City Nights", "Tokyo Tech & Pop Culture", "Shibuya Crossing Tour"], categories: ["City", "Modern"], img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80" },
                { city: "Hokkaido", titles: ["Sapporo Snow Festival", "Niseko Skiing Elite", "Furano Flower Fields"], categories: ["Snow", "Nature"], img: "https://images.unsplash.com/photo-1542013892-ab6453da4432?auto=format&fit=crop&q=80" },
                { city: "Osaka", titles: ["Street Food Extravaganza", "Universal Studios VIP"], categories: ["Food", "Fun"], img: "https://images.unsplash.com/photo-1580495393437-01ef0722ccde?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "Switzerland",
            destinations: [
                { city: "Zermatt", titles: ["Swiss Alps Adventure", "Matterhorn View Chalet"], categories: ["Adventure", "Snow"], img: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80" },
                { city: "Lucerne", titles: ["Lake Lucerne Cruise", "Mount Pilatus Gondola"], categories: ["Nature", "Relaxation"], img: "https://images.unsplash.com/photo-1510255307525-2ab1e2f3d537?auto=format&fit=crop&q=80" },
                { city: "Interlaken", titles: ["Jungfraujoch Top of Europe", "Paragliding Interlaken", "Thun Lake Retreat"], categories: ["Mountains"], img: "https://images.unsplash.com/photo-1527668752968-14ce70a44275?auto=format&fit=crop&q=80" },
                { city: "Geneva", titles: ["Geneva Elegance", "Swiss Watch & Chocolate Tour"], categories: ["City", "Luxury"], img: "https://images.unsplash.com/photo-1601679093850-8b0abef2b5a6?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "Greece",
            destinations: [
                { city: "Santorini", titles: ["Santorini Sunset Bliss", "Oia White Villas", "Aegean Sea Yacht Tour", "Volcanic Hot Springs"], categories: ["Romance", "Luxury"], img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80" },
                { city: "Mykonos", titles: ["Mykonos Party VIP", "Super Paradise Beach", "Windmills and Waves"], categories: ["Party", "Beach"], img: "https://images.unsplash.com/photo-1605153322277-dd0d7f608b4d?auto=format&fit=crop&q=80" },
                { city: "Athens", titles: ["Acropolis History Tour", "Ancient Greek Mythology Walk"], categories: ["History"], img: "https://images.unsplash.com/photo-1555990204-7ea3a58eeb02?auto=format&fit=crop&q=80" },
                { city: "Crete", titles: ["Elafonissi Pink Sand Beach", "Minoan Palace Exploration"], categories: ["Beaches", "History"], img: "https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "Maldives",
            destinations: [
                { city: "Male Atoll", titles: ["Maldives Overwater Retreat", "Private Island Escape", "Luxury Reef Snorkeling", "Honeymoon Ocean Villa", "Sunset Dolphin Cruise"], categories: ["Luxury Beach", "Romance"], img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80" },
                { city: "Baa Atoll", titles: ["UNESCO Biosphere Reserve Dive", "Manta Ray Encounter"], categories: ["Diving", "Nature"], img: "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&q=80" },
                { city: "Ari Atoll", titles: ["Whale Shark Swim Tour", "Ultra Luxury Beach Residence"], categories: ["Wildlife", "Luxury"], img: "https://images.unsplash.com/photo-1549495094-1a2c4e365022?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "Italy",
            destinations: [
                { city: "Rome", titles: ["Colosseum VIP Access", "Vatican City Highlights", "Roman Culinary Tour", "Pantheon by Night"], categories: ["History", "Culture"], img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80" },
                { city: "Venice", titles: ["Grand Canal Gondola Ride", "Murano Glass Experience", "Carnival Mask Making"], categories: ["Romance", "Art"], img: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&q=80" },
                { city: "Amalfi Coast", titles: ["Positano Cliffside Retreat", "Sorrento Lemon Groves", "Capri Boat Tour"], categories: ["Coastal", "Romance"], img: "https://images.unsplash.com/photo-1520150917246-302a6aa49c8f?auto=format&fit=crop&q=80" },
                { city: "Tuscany", titles: ["Chianti Wine Tasting", "Florence Renaissance Art"], categories: ["Wine", "Art"], img: "https://images.unsplash.com/photo-1534015697262-d45df19fec38?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "France",
            destinations: [
                { city: "Paris", titles: ["Eiffel Tower Dining", "Louvre Masterpieces", "Montmartre Bohemian Walk", "Seine River Cruise"], categories: ["Romance", "City"], img: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80" },
                { city: "Nice", titles: ["French Riviera Glamour", "Monaco Day Trip"], categories: ["Luxury", "Coastal"], img: "https://images.unsplash.com/photo-1542616239-66c5d94ebd8d?auto=format&fit=crop&q=80" },
                { city: "Bordeaux", titles: ["Bordeaux Vineyard Estate", "Chateau Wine Pairing"], categories: ["Wine", "Relaxation"], img: "https://images.unsplash.com/photo-1493246318656-5bfd4cfb29b8?auto=format&fit=crop&q=80" },
                { city: "Chamonix", titles: ["Mont Blanc Summit Helitour", "Chamonix Ski Lodge"], categories: ["Snow", "Adventure"], img: "https://images.unsplash.com/photo-1515281239448-2abee6112e52?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "Thailand",
            destinations: [
                { city: "Phuket", titles: ["Phuket Island Hopping", "Phi Phi Islands VIP", "Patong Beach Party", "Luxury Spa Retreat"], categories: ["Beach", "Party"], img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80" },
                { city: "Bangkok", titles: ["Grand Palace & Temples", "Floating Market Tour", "Street Food Tuk-Tuk Safari"], categories: ["Culture", "Food"], img: "https://images.unsplash.com/photo-1508009603885-247a834160a0?auto=format&fit=crop&q=80" },
                { city: "Chiang Mai", titles: ["Elephant Sanctuary Care", "Doi Inthanon National Park", "Lanna Cooking Class"], categories: ["Nature", "Culture"], img: "https://images.unsplash.com/photo-1517593259838-8c1d560c5c36?auto=format&fit=crop&q=80" },
                { city: "Krabi", titles: ["Railay Beach Rock Climbing", "Emerald Pool & Hot Springs"], categories: ["Adventure", "Relaxation"], img: "https://images.unsplash.com/photo-1551061994-3701a09d3cd5?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "New Zealand",
            destinations: [
                { city: "Queenstown", titles: ["Bungee Jumping Capital", "Milford Sound Flightseeing", "Shotover Jet Adrenaline", "Remarkables Skiing"], categories: ["Extreme Adventure", "Nature"], img: "https://images.unsplash.com/photo-1582239634937-291db85303ca?auto=format&fit=crop&q=80" },
                { city: "Rotorua", titles: ["Geothermal Wonderland", "Maori Cultural Experience"], categories: ["Nature", "Culture"], img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&q=80" },
                { city: "Auckland", titles: ["Sky Tower Dining", "Waiheke Island Wineries"], categories: ["City", "Wine"], img: "https://images.unsplash.com/photo-1508216893699-2a9f4e2f5b8c?auto=format&fit=crop&q=80" },
                { city: "Waitomo", titles: ["Glowworm Cave Tour", "Black Water Rafting"], categories: ["Nature", "Adventure"], img: "https://images.unsplash.com/photo-1502422730623-ac74ab89cb81?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "USA",
            destinations: [
                { city: "New York", titles: ["Manhattan Broadway Experience", "Central Park Carriage Ride", "Helicopter Tour NYC", "Statue of Liberty Sunset"], categories: ["City", "Premium"], img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80" },
                { city: "Hawaii", titles: ["Maui Luau & Beach", "Waikiki Surf Lesson", "Volcanoes National Park"], categories: ["Beach", "Nature"], img: "https://images.unsplash.com/photo-1510484196160-50bfaaf3b1cf?auto=format&fit=crop&q=80" },
                { city: "Las Vegas", titles: ["Vegas Strip VIP Casino", "Grand Canyon Heli Tour"], categories: ["Entertainment", "Adventure"], img: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&q=80" },
                { city: "Orlando", titles: ["Disney World VIP Access", "Universal Studios Express"], categories: ["Family", "Theme Parks"], img: "https://images.unsplash.com/photo-1549420063-eec32d4dcad6?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "Australia",
            destinations: [
                { city: "Sydney", titles: ["Sydney Opera House Tour", "Bondi Beach Surfing", "Sydney Harbour Bridge Climb", "Blue Mountains Day Trip"], categories: ["City", "Beach"], img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80" },
                { city: "Cairns", titles: ["Great Barrier Reef Dive", "Daintree Rainforest Walk"], categories: ["Nature", "Diving"], img: "https://images.unsplash.com/photo-1631557018335-c0d26fb51db1?auto=format&fit=crop&q=80" },
                { city: "Melbourne", titles: ["Great Ocean Road Drive", "Coffee Culture Walk"], categories: ["Road Trip", "Culture"], img: "https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&q=80" },
                { city: "Uluru", titles: ["Uluru Outback Safari", "Aboriginal Rock Art Tour"], categories: ["Outback", "Heritage"], img: "https://images.unsplash.com/photo-1582033621419-5d3c6ddb1c31?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "Egypt",
            destinations: [
                { city: "Cairo", titles: ["Great Pyramids VIP Tour", "Egyptian Museum Highlights", "Khan el-Khalili Bazaar", "Nile Dinner Cruise"], categories: ["History", "Culture"], img: "https://images.unsplash.com/photo-1539650116574-8efeb43e2b50?auto=format&fit=crop&q=80" },
                { city: "Luxor", titles: ["Valley of the Kings", "Karnak Temple Wonder", "Hot Air Balloon over Luxor"], categories: ["History", "Adventure"], img: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&q=80" },
                { city: "Aswan", titles: ["Abu Simbel Excursion", "Felucca Ride on the Nile"], categories: ["Relaxation", "History"], img: "https://images.unsplash.com/photo-1605333580447-e1ee8cc5bb19?auto=format&fit=crop&q=80" },
                { city: "Sharm El Sheikh", titles: ["Red Sea Diving Resort", "Sinai Desert Safari"], categories: ["Beaches", "Diving"], img: "https://images.unsplash.com/photo-1587843828751-bed390f7a9af?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "Brazil",
            destinations: [
                { city: "Rio de Janeiro", titles: ["Christ the Redeemer Helitour", "Copacabana Beach Experience", "Sugarloaf Mountain Tram", "Carnival VIP Package"], categories: ["City", "Beach"], img: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80" },
                { city: "Amazon", titles: ["Amazon Rainforest Lodge", "Jungle Wildlife Safari"], categories: ["Nature", "Wildlife"], img: "https://images.unsplash.com/photo-1510008595568-d05ca4fa7166?auto=format&fit=crop&q=80" },
                { city: "Iguazu Falls", titles: ["Iguazu Falls Boat Thrill", "Bird Park Sanctuary"], categories: ["Nature", "Adventure"], img: "https://images.unsplash.com/photo-1518182170546-076616fd64bb?auto=format&fit=crop&q=80" },
                { city: "Salvador", titles: ["Afro-Brazilian Culture Tour", "Pelourinho Historical Walk"], categories: ["Culture", "History"], img: "https://images.unsplash.com/photo-1568285521876-b9a3dcbfb578?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "South Africa",
            destinations: [
                { city: "Cape Town", titles: ["Table Mountain Cableway", "Cape of Good Hope Drive", "Boulders Beach Penguins", "Robben Island History"], categories: ["City", "Nature"], img: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&q=80" },
                { city: "Kruger National Park", titles: ["Big Five Luxury Safari", "Private Bush Camp"], categories: ["Wildlife", "Safari"], img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80" },
                { city: "Stellenbosch", titles: ["Cape Winelands Tasting", "Vineyard Boutique Stay"], categories: ["Wine", "Romantic"], img: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80" },
                { city: "Johannesburg", titles: ["Apartheid Museum Tour", "Soweto Bicycle Tour"], categories: ["History", "Culture"], img: "https://images.unsplash.com/photo-1579728258287-17ed488c2f1f?auto=format&fit=crop&q=80" }
            ]
        },
        {
            name: "Peru",
            destinations: [
                { city: "Cusco", titles: ["Machu Picchu Expedition", "Sacred Valley Explorer", "Inca Trail 4-Day Trek", "Rainbow Mountain Hike"], categories: ["History", "Adventure"], img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80" },
                { city: "Lima", titles: ["Lima Gastronomy Tour", "Miraflores Coastal Walk"], categories: ["Food", "City"], img: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80" },
                { city: "Amazon", titles: ["Iquitos Jungle Reserve", "Amazon River Cruise"], categories: ["Nature", "Wildlife"], img: "https://images.unsplash.com/photo-1563212879-114af19de337?auto=format&fit=crop&q=80" },
                { city: "Lake Titicaca", titles: ["Uros Floraing Islands", "Taquile Island Homestay"], categories: ["Culture", "Nature"], img: "https://images.unsplash.com/photo-1563335559-0097aae8cc1f?auto=format&fit=crop&q=80" }
            ]
        }
    ];

    const packages = [];

    const getPrice = () => Math.floor(Math.random() * 2000) + 500;
    const getDuration = () => Math.floor(Math.random() * 10) + 3;
    const getRating = () => (Math.random() * (5.0 - 4.2) + 4.2).toFixed(1);
    const getSlots = () => Math.floor(Math.random() * 20) + 5;

    countries.forEach(country => {
        country.destinations.forEach(dest => {
            dest.titles.forEach(title => {
                const price = getPrice();
                const duration = getDuration();
                packages.push({
                    title: title,
                    country: country.name,
                    destination: dest.city + ", " + country.name,
                    description: "Experience an unforgettable journey to " + dest.city + ". Discover local culture, breathtaking sights, and luxurious comfort.",
                    price: price,
                    duration: duration,
                    category: dest.categories[Math.floor(Math.random() * dest.categories.length)],
                    rating: parseFloat(getRating()),
                    availableSlots: getSlots(),
                    images: [dest.img],
                    itinerary: [
                        "Day 1: Arrival and Welcome Drinks",
                        `Day 2: Guided Tour of ${dest.city} Highlights`,
                        "Day 3: Leisure and Shopping",
                        `Day ${duration}: Checkout and Departure`
                    ]
                });
            });
        });
    });

    fs.writeFileSync('packages.json', JSON.stringify(packages, null, 2));
    console.log(`Successfully generated ${packages.length} packages.`);
};

generatePackages();
