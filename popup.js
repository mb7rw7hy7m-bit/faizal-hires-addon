
const input = document.getElementById("imageInput");
const scale = document.getElementById("scale");
const canvas = document.getElementById("canvas");
const status = document.getElementById("status");
const download = document.getElementById("download");

let image = null;

input.addEventListener("change", () => {
  const file = input.files[0];

  if (!file) return;

  image = new Image();

  image.onload = () => {
    status.textContent =
      `Original: ${image.width} x ${image.height}`;

  };

  image.src = URL.createObjectURL(file);
});

document.getElementById("upscale")
.addEventListener("click", () => {

  if (!image) {
    status.textContent = "Please select an image first!";
    return;
  }

  const multiplier = Number(scale.value);

  canvas.width = image.width * multiplier;
  canvas.height = image.height * multiplier;

  const ctx = canvas.getContext("2d");

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  ctx.drawImage(
    image,
    0,
    0,
    canvas.width,
    canvas.height
  );

  canvas.style.display = "block";
  download.disabled = false;

  status.textContent =
    `Upscaled: ${canvas.width} x ${canvas.height}`;
});

download.addEventListener("click", () => {

  const link = document.createElement("a");

  link.download = "faizal-hires.png";
  link.href = canvas.toDataURL("image/png");

  link.click();
});
