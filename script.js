const img = document.getElementById('random-image');

function showRandomImage() {
  // 1. Get random coordinates within the window
  const x = Math.random() * (window.innerWidth - img.width);
  const y = Math.random() * (window.innerHeight - img.height);
  
  // 2. Position the image
  img.style.left = `${x}px`;
  img.style.top = `${y}px`;
  
  // 3. Show the image
  img.style.display = 'block';
  
  // 4. Hide it after 2 seconds
  setTimeout(() => {
    img.style.display = 'none';
  }, 2000); 
}

// Trigger the function exactly every 5000 milliseconds (5 seconds)
setInterval(showRandomImage, 10000);
