let n = 0;
document.getElementById("btn").onclick = () => {
  n++;
  document.getElementById("out").textContent = "عدد الضغطات: " + n;
};
