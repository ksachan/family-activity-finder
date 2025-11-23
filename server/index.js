const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Dummy recommendations data
const dummyRecommendations = [
  {
    emoji: "🚋",
    title: "Muni Heritage Weekend - Sunday 10am-4pm",
    description: "A special event where families can ride vintage transit vehicles that are rarely seen on San Francisco streets, including vintage buses and the Blackpool Boat Tram. All rides on these special streetcars are FREE all weekend.",
    location: "San Francisco Railway Museum",
    distance: "0.5 miles"
  },
  {
    emoji: "🇬🇷",
    title: "Greek Food Festival - Sunday 11am-8pm",
    description: "The annual Greek Food Festival features delicious traditional food like Spanakopita and Moussaka, plus desserts and Greek wine. Visitors can enjoy classic Greek music, watch award-winning folk dance groups perform, and browse unique gifts from local vendors.",
    location: "Mission District",
    distance: "1.2 miles"
  },
  {
    emoji: "🎨",
    title: "Sunday Funnies Exhibit - Sunday 10am-5pm",
    description: "The Cartoon Art Museum's 40th anniversary showcase features classic comic strips from the dawn of the comics medium to the present day, including works from legendary cartoonists like Charles M. Schulz (Peanuts) and contemporary classics like Phoebe and Her Unicorn.",
    location: "Cartoon Art Museum",
    distance: "2 miles"
  },
  {
    emoji: "💃",
    title: "Lindy in the Park Dance Party - Sunday 11am-2pm",
    description: "A weekly free swing dance event near the de Young Museum when the streets of Golden Gate Park are closed to traffic. Get ready to swing in Golden Gate Park every sunny Sunday at this family-friendly dance gathering.",
    location: "Golden Gate Park",
    distance: "3.5 miles"
  },
  {
    emoji: "🦁",
    title: "San Francisco Zoo - Open 10am-5pm",
    description: "Home to over 2,000 exotic, endangered, and rescued animals from around the world. Kids love the Little Puffer train ride, the playground, and the chance to see grizzly bears, penguins, and gorillas up close.",
    location: "San Francisco Zoo",
    distance: "4.8 miles"
  }
];

// POST endpoint for recommendations
app.post('/api/recommendations', (req, res) => {
  const { city, kidsAges, availability, maxDistance, preferences } = req.body;

  console.log('Received request:', { city, kidsAges, availability, maxDistance, preferences });

  // Return dummy data for now
  res.json({
    recommendations: dummyRecommendations
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
