package com.tours.booking.seed;

import com.tours.booking.model.Role;
import com.tours.booking.model.TourPackage;
import com.tours.booking.model.User;
import com.tours.booking.repository.PackageRepository;
import com.tours.booking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Random;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PackageRepository packageRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            System.out.println("Seeding initial users...");
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@wanderluxe.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ROLE_ADMIN);
            admin.setPhone("1234567890");
            userRepository.save(admin);

            User user = new User();
            user.setName("Demo User");
            user.setEmail("user@wanderluxe.com");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setRole(Role.ROLE_USER);
            user.setPhone("0987654321");
            userRepository.save(user);
        }

        if (packageRepository.count() == 0) {
            System.out.println("Seeding massive initial packages...");
            List<TourPackage> packages = new ArrayList<>();
            Random random = new Random();

            String[][] countries = {
                {"India", "Kerala:God's Own Country Retreat:Relaxation:https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80|Kerala:Backwaters Serenity:Nature:https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80|Rajasthan:Royal Palaces of Jaipur:Heritage:https://images.unsplash.com/photo-1473496169904-658ba260c6d7?auto=format&fit=crop&q=80|Rajasthan:Thar Desert Safari:Culture:https://images.unsplash.com/photo-1473496169904-658ba260c6d7?auto=format&fit=crop&q=80|Goa:Sun, Sand & Sea:Beach:https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80|Goa:Portuguese Heritage Trail:Party:https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80|Himalayas:Leh Ladakh Expedition:Adventure:https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80|Himalayas:Spiti Valley Roadtrip:Mountains:https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80|Agra:Taj Mahal Sunrise Tour:History:https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80|Andaman:Havelock Island Scuba:Water Sports:https://images.unsplash.com/photo-1589394815804-964ce0fa58f4?auto=format&fit=crop&q=80|Varanasi:Ganges Spiritual Walk:Culture:https://images.unsplash.com/photo-1561359313-0639aad49ca6?auto=format&fit=crop&q=80|Rishikesh:Yoga & Rafting Retreat:Wellness:https://images.unsplash.com/photo-1600010619890-48a07f0f62e6?auto=format&fit=crop&q=80|Karnataka:Coorg Coffee Estates:Nature:https://images.unsplash.com/photo-1596483472095-2c8c9359e9c7?auto=format&fit=crop&q=80|Maharashtra:Ajanta Caves Explorer:History:https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&q=80|Sikkim:Gangtok Mountain Vista:Mountains:https://images.unsplash.com/photo-1574681657850-7176161c56ab?auto=format&fit=crop&q=80"},
                {"Japan", "Kyoto:Cherry Blossoms Walk:Culture:https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80|Kyoto:Arashiyama Bamboo Forest:Nature:https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80|Tokyo:Neon City Nights:City:https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80|Tokyo:Shibuya Crossing Tour:Modern:https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80|Hokkaido:Sapporo Snow Festival:Snow:https://images.unsplash.com/photo-1542013892-ab6453da4432?auto=format&fit=crop&q=80|Hokkaido:Niseko Skiing Elite:Adventure:https://images.unsplash.com/photo-1542013892-ab6453da4432?auto=format&fit=crop&q=80|Osaka:Street Food Extravaganza:Food:https://images.unsplash.com/photo-1580495393437-01ef0722ccde?auto=format&fit=crop&q=80|Nara:Deer Park Adventure:Nature:https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80|Okinawa:Tropical Isles Retreat:Beach:https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80"},
                {"Switzerland", "Zermatt:Matterhorn View Chalet:Snow:https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80|Lucerne:Lake Lucerne Cruise:Nature:https://images.unsplash.com/photo-1510255307525-2ab1e2f3d537?auto=format&fit=crop&q=80|Interlaken:Jungfraujoch Top of Europe:Mountains:https://images.unsplash.com/photo-1527668752968-14ce70a44275?auto=format&fit=crop&q=80|Geneva:Geneva Elegance:Luxury:https://images.unsplash.com/photo-1601679093850-8b0abef2b5a6?auto=format&fit=crop&q=80|Zurich:Swiss Finance & Culture:City:https://images.unsplash.com/photo-1510255307525-2ab1e2f3d537?auto=format&fit=crop&q=80|Grindelwald:Eiger Nordwand Climb:Adventure:https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80"},
                {"Greece", "Santorini:Santorini Sunset Bliss:Romance:https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80|Santorini:Oia White Villas:Luxury:https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80|Mykonos:Mykonos Party VIP:Party:https://images.unsplash.com/photo-1605153322277-dd0d7f608b4d?auto=format&fit=crop&q=80|Athens:Acropolis History Tour:History:https://images.unsplash.com/photo-1555990204-7ea3a58eeb02?auto=format&fit=crop&q=80|Crete:Elafonissi Pink Sand Beach:Beaches:https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80|Rhodes:Medieval Knights Castle:History:https://images.unsplash.com/photo-1555990204-7ea3a58eeb02?auto=format&fit=crop&q=80|Corfu:Ionian Sea Sailing:Adventure:https://images.unsplash.com/photo-1605153322277-dd0d7f608b4d?auto=format&fit=crop&q=80|Zakynthos:Navagio Shipwreck Tour:Nature:https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80"},
                {"Maldives", "Male Atoll:Overwater Bungalow:Luxury Beach:https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80|Baa Atoll:Manta Ray Encounter:Diving:https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&q=80|Ari Atoll:Whale Shark Swim:Wildlife:https://images.unsplash.com/photo-1549495094-1a2c4e365022?auto=format&fit=crop&q=80|Vaavu Atoll:Shipwreck Dive safari:Adventure:https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&q=80|North Atoll:Private Island Honeymoon:Romance:https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80"},
                {"Italy", "Rome:Colosseum VIP Access:History:https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80|Rome:Vatican Art Walk:Culture:https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80|Venice:Grand Canal Gondola:Romance:https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&q=80|Venice:Murano Glass Experience:Art:https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&q=80|Amalfi Coast:Positano Cliffside Retreat:Coastal:https://images.unsplash.com/photo-1520150917246-302a6aa49c8f?auto=format&fit=crop&q=80|Tuscany:Chianti Wine Tasting:Wine:https://images.unsplash.com/photo-1534015697262-d45df19fec38?auto=format&fit=crop&q=80|Florence:Renaissance Masterpieces:Art:https://images.unsplash.com/photo-1534015697262-d45df19fec38?auto=format&fit=crop&q=80|Milan:Fashion District Tour:Luxury:https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80"},
                {"France", "Paris:Eiffel Tower Dining:Romance:https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80|Paris:Louvre Private Tour:Culture:https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80|Nice:French Riviera Glamour:Luxury:https://images.unsplash.com/photo-1542616239-66c5d94ebd8d?auto=format&fit=crop&q=80|Bordeaux:Chateau Wine Pairing:Wine:https://images.unsplash.com/photo-1493246318656-5bfd4cfb29b8?auto=format&fit=crop&q=80|Chamonix:Mont Blanc Heli Tour:Snow:https://images.unsplash.com/photo-1515281239448-2abee6112e52?auto=format&fit=crop&q=80|Lyon:Gastronomic Delights:Food:https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80|Provence:Lavender Fields Safari:Nature:https://images.unsplash.com/photo-1493246318656-5bfd4cfb29b8?auto=format&fit=crop&q=80"},
                {"Thailand", "Phuket:Island Hopping Paradise:Beach:https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80|Phuket:Patong Nightlife Party:Party:https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80|Bangkok:Grand Palace & Food:Culture:https://images.unsplash.com/photo-1508009603885-247a834160a0?auto=format&fit=crop&q=80|Bangkok:Floating Market Boat:City:https://images.unsplash.com/photo-1508009603885-247a834160a0?auto=format&fit=crop&q=80|Chiang Mai:Elephant Sanctuary:Nature:https://images.unsplash.com/photo-1517593259838-8c1d560c5c36?auto=format&fit=crop&q=80|Krabi:Railay Rock Climbing:Adventure:https://images.unsplash.com/photo-1551061994-3701a09d3cd5?auto=format&fit=crop&q=80|Pattaya:Coral Island Tour:Beach:https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80"},
                {"New Zealand", "Queenstown:Bungee Extreme:Adventure:https://images.unsplash.com/photo-1582239634937-291db85303ca?auto=format&fit=crop&q=80|Queenstown:Milford Sound Flight:Nature:https://images.unsplash.com/photo-1582239634937-291db85303ca?auto=format&fit=crop&q=80|Rotorua:Geothermal Springs:Nature:https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&q=80|Auckland:Sky Tower Views:City:https://images.unsplash.com/photo-1508216893699-2a9f4e2f5b8c?auto=format&fit=crop&q=80|Waitomo:Glowworm Cave Dive:Adventure:https://images.unsplash.com/photo-1502422730623-ac74ab89cb81?auto=format&fit=crop&q=80|Wellington:Hobbiton Sets Walk:Culture:https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&q=80"},
                {"USA", "New York:Broadway Elite:City:https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80|New York:Helicopter City Tour:Premium:https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80|Hawaii:Waikiki Surf Camp:Beach:https://images.unsplash.com/photo-1510484196160-50bfaaf3b1cf?auto=format&fit=crop&q=80|Hawaii:Volcanoes National Park:Nature:https://images.unsplash.com/photo-1510484196160-50bfaaf3b1cf?auto=format&fit=crop&q=80|Las Vegas:Strip Casino VIP:Entertainment:https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&q=80|Las Vegas:Grand Canyon Dayflight:Adventure:https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&q=80|Orlando:Theme Park Express:Family:https://images.unsplash.com/photo-1549420063-eec32d4dcad6?auto=format&fit=crop&q=80|Miami:South Beach Yachts:Party:https://images.unsplash.com/photo-1510484196160-50bfaaf3b1cf?auto=format&fit=crop&q=80"},
                {"Australia", "Sydney:Opera House Walk:City:https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80|Sydney:Bondi Beach Surfing:Beach:https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80|Cairns:Barrier Reef Dive:Diving:https://images.unsplash.com/photo-1631557018335-c0d26fb51db1?auto=format&fit=crop&q=80|Cairns:Daintree Rainforest:Nature:https://images.unsplash.com/photo-1631557018335-c0d26fb51db1?auto=format&fit=crop&q=80|Melbourne:Ocean Road Drive:Road Trip:https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&q=80|Uluru:Outback Safari:Heritage:https://images.unsplash.com/photo-1582033621419-5d3c6ddb1c31?auto=format&fit=crop&q=80|Gold Coast:Surfer Paradise:Party:https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80"},
                {"Egypt", "Cairo:Great Pyramids VIP:History:https://images.unsplash.com/photo-1539650116574-8efeb43e2b50?auto=format&fit=crop&q=80|Cairo:Nile Dinner Cruise:Romance:https://images.unsplash.com/photo-1539650116574-8efeb43e2b50?auto=format&fit=crop&q=80|Luxor:Valley of Kings:History:https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&q=80|Luxor:Hot Air Balloon:Adventure:https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&q=80|Aswan:Abu Simbel Excursion:History:https://images.unsplash.com/photo-1605333580447-e1ee8cc5bb19?auto=format&fit=crop&q=80|Sharm El Sheikh:Red Sea Resort:Beaches:https://images.unsplash.com/photo-1587843828751-bed390f7a9af?auto=format&fit=crop&q=80"},
                {"Brazil", "Rio:Christ Redeemer Helitour:City:https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80|Rio:Carnival VIP Package:Party:https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80|Amazon:Jungle Wildlife Safari:Nature:https://images.unsplash.com/photo-1510008595568-d05ca4fa7166?auto=format&fit=crop&q=80|Amazon:River Luxury Lodge:Relaxation:https://images.unsplash.com/photo-1510008595568-d05ca4fa7166?auto=format&fit=crop&q=80|Iguazu Falls:Boat Thrill Ride:Adventure:https://images.unsplash.com/photo-1518182170546-076616fd64bb?auto=format&fit=crop&q=80|Salvador:Afro-Brazilian Heritage:Culture:https://images.unsplash.com/photo-1568285521876-b9a3dcbfb578?auto=format&fit=crop&q=80|Sao Paulo:Gastronomy Route:Food:https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80"},
                {"South Africa", "Cape Town:Table Mountain Cable:Nature:https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&q=80|Cape Town:Boulders Beach Penguins:Wildlife:https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&q=80|Kruger:Big Five Luxury Safari:Wildlife:https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80|Stellenbosch:Cape Winelands:Wine:https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80|Johannesburg:Apartheid Museum:History:https://images.unsplash.com/photo-1579728258287-17ed488c2f1f?auto=format&fit=crop&q=80|Durban:Shark Cage Diving:Adventure:https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80"},
                {"Peru", "Cusco:Machu Picchu Expedition:History:https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80|Cusco:Inca Trail 4-Day Trek:Adventure:https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80|Lima:Gastronomy Tour:Food:https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80|Lima:Miraflores Walk:City:https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80|Amazon:Iquitos Jungle Reserve:Nature:https://images.unsplash.com/photo-1563212879-114af19de337?auto=format&fit=crop&q=80|Lake Titicaca:Uros Islands:Culture:https://images.unsplash.com/photo-1563335559-0097aae8cc1f?auto=format&fit=crop&q=80"}
            };

            for (String[] countryData : countries) {
                String countryName = countryData[0];
                String rawDestinations = countryData[1];
                String[] items = rawDestinations.split("\\|");
                
                for (String item : items) {
                    String[] parts = item.split(":", 4);
                    if(parts.length == 4) {
                        String city = parts[0];
                        String title = parts[1];
                        String category = parts[2];
                        String safeCityName = city.replaceAll("\\s+", "").toLowerCase();
                        String imgUrl = "/pics/" + safeCityName + ".jpg";

                        int duration = random.nextInt(10) + 3;
                        double rawPrice = random.nextInt(2000) + 500;
                        double price = Math.round(rawPrice * 100.0) / 100.0;
                        double rating = Math.round((random.nextDouble() * 0.8 + 4.2) * 10.0) / 10.0;
                        int slots = random.nextInt(20) + 5;

                        TourPackage p = new TourPackage();
                        p.setCountry(countryName);
                        p.setTitle(title);
                        p.setDestination(city + ", " + countryName);
                        p.setDescription("Experience an unforgettable journey to " + city + ", " + countryName + ". Discover world-class natural beauty, iconic culture, and premium accommodations curated entirely for you.");
                        p.setCategory(category);
                        p.setPrice(price);
                        p.setDuration(duration);
                        p.setRating(rating);
                        p.setAvailableSlots(slots);
                        p.setImages(Collections.singletonList(imgUrl));
                        
                        List<String> itinerary = new ArrayList<>();
                        itinerary.add("Day 1: VIP Arrival & Private Transfer to Hotel");
                        itinerary.add("Day 2: Guided Exclusive Tour of " + city + " Landmarks");
                        if(duration > 3){
                            itinerary.add("Day 3: Full Day Leisure & Premium Spa Experience");
                        }
                        itinerary.add("Day " + duration + ": Farewell & Private Airport Transfer");
                        p.setItinerary(itinerary);

                        packages.add(p);
                    }
                }
            }

            packageRepository.saveAll(packages);
            System.out.println("Successfully seeded " + packages.size() + " amazing tour packages!");
        }
    }
}
