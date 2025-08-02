var cloudtest = parseInt(prompt('Please enter a temperature'));

var content = document.getElementById("content");

if (cloudtest >= 40) {
  document.body.style.backgroundImage = "url('https://plus.unsplash.com/premium_photo-1749846961883-2b54af0fac1e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTJ8fG1vcm5pbmclMjBzZWElMjB2aWV3fGVufDB8fDB8fHww')";
  content.innerHTML = "<h1 style='font-size: 3em; color: #ffcc00; text-shadow: 2px 2px 5px black;'>🔥 Boht Garam Hai! 🔥</h1><p>Dhoop tez hai, pani zyada pee lo! ☀️🥵</p>";
} 
else if (cloudtest >= 30) {
  document.body.style.backgroundImage = "url('https://media.istockphoto.com/id/1317857006/photo/beautiful-sunset-at-the-sea.webp?a=1&b=1&s=612x612&w=0&k=20&c=p5rotTk9Nf3BuM0FoH9gg_odppMAAmQ1kYNmd6WeSFk=')";
  content.innerHTML = "<h1 style='font-size: 3em; color: lightblue; text-shadow: 2px 2px 5px black;'>🌤️ Thanda Mausam 🌤️</h1><p>Shaant mausam, halki dhoop ke saath! ☁️😊</p>";
} 
else if (cloudtest >= 20) {
  document.body.style.backgroundImage = "url('https://images.unsplash.com/photo-1638934074585-250f63ea90b4?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTl8fG1vdW50YWluJTIwcmFpbnxlbnwwfHwwfHx8MA%3D%3D')";
  content.innerHTML = "<h1 style='font-size: 3em; color: #66ffff; text-shadow: 2px 2px 5px black;'>☁️ Thanda aur Shaant ☁️</h1><p>Bahut hi shaant, thanda mausam. Perfect weather! ❄️🌊</p>";
} 
else if (cloudtest >= 10) {
  document.body.style.backgroundImage = "url('https://plus.unsplash.com/premium_photo-1675712213452-0e734763edc9?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')";
  content.innerHTML = "<h1 style='font-size: 3em; color: #00ccff; text-shadow: 2px 2px 5px black;'>🌧️ Thandi Baarish 🌧️</h1><p>Barish ho sakti hai, garam kapde pehn lo! ☔🌧️</p>";
} 
else {
  document.body.style.backgroundImage = "url('https://images.unsplash.com/photo-1639471243513-5ee004750a0a?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNvbGQlMjB3ZWF0aGVyJTIwd2l0aCUyMHRlYXxlbnwwfHwwfHx8MA%3D%3D')";
  content.innerHTML = "<h1 style='font-size: 3em; color: #ffffff; text-shadow: 2px 2px 5px black;'>❄️ Bohat Sardee Hai! ❄️</h1><p>Garam kapde aur chai ke saath maze karo! 🧣☕</p>";
}
 