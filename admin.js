const STORAGE_KEY = "trainerWebsiteContent";
const defaultContent = {
  title: "Welcome to Your Trainer Website",
  text: "Update this image and text from the admin panel.",
  image: "images/default-banner.svg"
};

const titleInput = document.getElementById("titleInput");
const textInput = document.getElementById("textInput");
const imageUrlInput = document.getElementById("imageUrlInput");
const imageFileInput = document.getElementById("imageFileInput");
const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");
const statusMsg = document.getElementById("statusMsg");

let uploadedImageDataUrl = "";

function getSavedContent() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return { ...defaultContent };

  try {
    return { ...defaultContent, ...JSON.parse(saved) };
  } catch {
    return { ...defaultContent };
  }
}

function loadForm() {
  const content = getSavedContent();
  titleInput.value = content.title;
  textInput.value = content.text;

  if (content.image && content.image !== defaultContent.image) {
    if (content.image.startsWith("data:image")) {
      uploadedImageDataUrl = content.image;
      imageUrlInput.value = "";
    } else {
      imageUrlInput.value = content.image;
    }
  }
}

function setStatus(message, isError = false) {
  statusMsg.textContent = message;
  statusMsg.style.color = isError ? "#dc2626" : "#16a34a";
}

imageFileInput.addEventListener("change", (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) {
    uploadedImageDataUrl = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    uploadedImageDataUrl = String(reader.result);
    setStatus("Image uploaded. Click Save Changes to apply.");
  };
  reader.onerror = () => {
    uploadedImageDataUrl = "";
    setStatus("Failed to read image file.", true);
  };
  reader.readAsDataURL(file);
});

saveBtn.addEventListener("click", () => {
  const title = titleInput.value.trim() || defaultContent.title;
  const text = textInput.value.trim() || defaultContent.text;
  const imageUrl = imageUrlInput.value.trim();

  const image = uploadedImageDataUrl || imageUrl || defaultContent.image;
  const payload = { title, text, image };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  setStatus("Changes saved successfully.");
});

resetBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  uploadedImageDataUrl = "";
  imageFileInput.value = "";
  imageUrlInput.value = "";
  titleInput.value = defaultContent.title;
  textInput.value = defaultContent.text;
  setStatus("Reset to default content.");
});

loadForm();
