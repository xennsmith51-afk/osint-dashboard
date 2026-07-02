async function scan() {
  const ip = document.getElementById("ip").value;

  const res = await fetch(`/ip/${ip}`);
  const data = await res.json();

  document.getElementById("out").textContent =
    JSON.stringify(data, null, 2);
}


tsParticles.load("tsparticles", {
  particles: {
    number: { value: 60 },
    color: { value: "#00ffff" },
    links: {
      enable: true,
      color: "#00ffff",
      distance: 150
    },
    move: {
      enable: true,
      speed: 1
    },
    size: { value: 2 }
  }
});